const express = require('express');
const db = require('../db.cjs');
const { authMiddleware } = require('../middleware/auth.cjs');

const router = express.Router();

/**
 * Calcul de la note QCM officiel :
 * - Chaque question vaut 1 point maximum
 * - Note positive par réponse correcte cochée = 1 / nb_réponses_correctes
 * - Note négative par réponse fausse cochée  = -1 / nb_réponses_fausses
 * - Le score par question peut être négatif
 * 
 * Exemple : 5 options, 2 correctes, 3 fausses
 *   - Cocher 1 correcte        → +0.5
 *   - Cocher 1 correcte + 1 fausse → +0.5 - 0.33 = +0.17
 *   - Cocher 2 fausses          → -0.67
 *   - Ne rien cocher            → 0
 */
function computeQuestionScore(userAnswer, allOptions) {
  const correctLetters = allOptions.filter(o => o.is_correct).map(o => o.letter);
  const wrongLetters = allOptions.filter(o => !o.is_correct).map(o => o.letter);
  const nbCorrect = correctLetters.length;
  const nbWrong = wrongLetters.length;

  if (userAnswer.length === 0) {
    return { score: 0, positive: 0, negative: 0, status: 'unanswered' };
  }

  const pointPerCorrect = nbCorrect > 0 ? 1 / nbCorrect : 0;
  const penaltyPerWrong = nbWrong > 0 ? 1 / nbWrong : 0;

  let positive = 0;
  let negative = 0;

  for (const letter of userAnswer) {
    if (correctLetters.includes(letter)) {
      positive += pointPerCorrect;
    } else {
      negative += penaltyPerWrong;
    }
  }

  positive = Math.round(positive * 10000) / 10000;
  negative = Math.round(negative * 10000) / 10000;
  const score = Math.round((positive - negative) * 10000) / 10000;

  const allCorrectSelected = correctLetters.every(l => userAnswer.includes(l));
  const noWrongSelected = !userAnswer.some(l => wrongLetters.includes(l));

  let status;
  if (allCorrectSelected && noWrongSelected) {
    status = 'correct';
  } else if (score < 0) {
    status = 'negative';
  } else if (positive > 0 && negative > 0) {
    status = 'partial';
  } else if (positive > 0) {
    status = 'partial';
  } else {
    status = 'wrong';
  }

  return { score, positive, negative, status };
}

router.post('/submit', authMiddleware, (req, res) => {
  const { profileId, answers, timeSpent, durationChosen } = req.body;
  const userId = req.user.id;

  const questions = db.prepare('SELECT * FROM questions WHERE profile_id = ? ORDER BY order_num').all(profileId);
  if (!questions.length) return res.status(404).json({ error: 'Aucune question trouvée' });

  let correctCount = 0;
  let partialCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;
  let negativeCount = 0;
  let totalPoints = 0;

  const results = questions.map((q) => {
    const allOptions = db.prepare('SELECT letter, text, is_correct FROM options WHERE question_id = ? ORDER BY letter').all(q.id);
    const correctOptions = allOptions.filter(o => o.is_correct).map(o => o.letter);
    const wrongOptions = allOptions.filter(o => !o.is_correct).map(o => o.letter);
    const userAnswer = answers[q.id] || [];

    const { score, positive, negative, status } = computeQuestionScore(userAnswer, allOptions);
    totalPoints += score;

    switch (status) {
      case 'correct': correctCount++; break;
      case 'partial': partialCount++; break;
      case 'negative': negativeCount++; break;
      case 'unanswered': unansweredCount++; break;
      default: wrongCount++; break;
    }

    return {
      questionId: q.id,
      orderNum: q.order_num,
      type: q.type,
      context: q.context,
      question: q.question,
      analysis: q.analysis,
      options: allOptions.map(o => ({ letter: o.letter, text: o.text })),
      userAnswer,
      correctOptions,
      wrongOptions,
      nbCorrect: correctOptions.length,
      nbWrong: wrongOptions.length,
      questionScore: score,
      positivePoints: positive,
      negativePoints: negative,
      status,
    };
  });

  const total = questions.length;
  totalPoints = Math.round(totalPoints * 100) / 100;
  const scorePercent = Math.round((Math.max(0, totalPoints) / total) * 100 * 100) / 100;
  const scoreOutOf20 = Math.round((Math.max(0, totalPoints) / total) * 20 * 100) / 100;

  const attempt = db.prepare(`
    INSERT INTO attempts (user_id, profile_id, total_points, total_questions, score_percent, score_out_of_20, correct_count, partial_count, wrong_count, unanswered_count, negative_count, time_spent, duration_chosen)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(userId, profileId, totalPoints, total, scorePercent, scoreOutOf20, correctCount, partialCount, wrongCount, unansweredCount, negativeCount, timeSpent, durationChosen || 90);

  const insertAnswer = db.prepare('INSERT INTO user_answers (attempt_id, question_id, selected_options, question_score, positive_points, negative_points) VALUES (?, ?, ?, ?, ?, ?)');
  for (const r of results) {
    insertAnswer.run(attempt.lastInsertRowid, r.questionId, JSON.stringify(r.userAnswer), r.questionScore, r.positivePoints, r.negativePoints);
  }

  res.json({
    attemptId: attempt.lastInsertRowid,
    totalPoints,
    scorePercent,
    scoreOutOf20,
    correctCount,
    partialCount,
    wrongCount,
    unansweredCount,
    negativeCount,
    total,
    results
  });
});

router.get('/attempt/:id', authMiddleware, (req, res) => {
  const attempt = db.prepare(`
    SELECT a.*, p.title as profile_title 
    FROM attempts a JOIN profiles p ON a.profile_id = p.id 
    WHERE a.id = ? AND a.user_id = ?
  `).get(req.params.id, req.user.id);

  if (!attempt) return res.status(404).json({ error: 'Tentative non trouvée' });

  const userAnswers = db.prepare('SELECT * FROM user_answers WHERE attempt_id = ?').all(attempt.id);
  const questions = db.prepare('SELECT * FROM questions WHERE profile_id = ? ORDER BY order_num').all(attempt.profile_id);

  const details = questions.map((q) => {
    const options = db.prepare('SELECT letter, text, is_correct FROM options WHERE question_id = ? ORDER BY letter').all(q.id);
    const ua = userAnswers.find(a => a.question_id === q.id);
    const selected = ua ? JSON.parse(ua.selected_options) : [];
    const correctOptions = options.filter(o => o.is_correct).map(o => o.letter);
    const wrongOptions = options.filter(o => !o.is_correct).map(o => o.letter);

    return {
      ...q,
      options,
      selected,
      correctOptions,
      wrongOptions,
      nbCorrect: correctOptions.length,
      nbWrong: wrongOptions.length,
      questionScore: ua ? ua.question_score : 0,
      positivePoints: ua ? ua.positive_points : 0,
      negativePoints: ua ? ua.negative_points : 0,
    };
  });

  res.json({ attempt, details });
});

router.get('/history', authMiddleware, (req, res) => {
  const attempts = db.prepare(`
    SELECT a.*, p.title as profile_title, p.icon as profile_icon
    FROM attempts a 
    JOIN profiles p ON a.profile_id = p.id
    WHERE a.user_id = ?
    ORDER BY a.created_at DESC
    LIMIT 50
  `).all(req.user.id);

  res.json({ attempts });
});

router.get('/stats', authMiddleware, (req, res) => {
  const userId = req.user.id;

  const global = db.prepare(`
    SELECT COUNT(*) as total_attempts, 
           ROUND(AVG(score_percent), 1) as avg_score, 
           MAX(score_percent) as best_score,
           ROUND(AVG(score_out_of_20), 2) as avg_out_of_20,
           MAX(score_out_of_20) as best_out_of_20,
           SUM(time_spent) as total_time
    FROM attempts WHERE user_id = ?
  `).get(userId);

  const byProfile = db.prepare(`
    SELECT p.id, p.title, p.icon, COUNT(a.id) as attempts, 
           ROUND(AVG(a.score_out_of_20), 2) as avg_score, MAX(a.score_out_of_20) as best_score
    FROM profiles p LEFT JOIN attempts a ON a.profile_id = p.id AND a.user_id = ?
    GROUP BY p.id ORDER BY p.id
  `).all(userId);

  res.json({ global, byProfile });
});

module.exports = router;
