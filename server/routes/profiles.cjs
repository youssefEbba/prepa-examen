const express = require('express');
const db = require('../db.cjs');
const { authMiddleware } = require('../middleware/auth.cjs');

const router = express.Router();

router.get('/', authMiddleware, (req, res) => {
  const profiles = db.prepare(`
    SELECT p.*, COUNT(q.id) as question_count 
    FROM profiles p 
    LEFT JOIN questions q ON q.profile_id = p.id 
    GROUP BY p.id 
    ORDER BY p.id
  `).all();

  const userId = req.user.id;
  const enriched = profiles.map((p) => {
    const stats = db.prepare(`
      SELECT COUNT(*) as attempt_count, MAX(score_out_of_20) as best_score, ROUND(AVG(score_out_of_20), 2) as avg_score
      FROM attempts WHERE user_id = ? AND profile_id = ?
    `).get(userId, p.id);

    return {
      ...p,
      tags: p.tags ? JSON.parse(p.tags) : [],
      attempts: stats.attempt_count || 0,
      bestScore: stats.best_score || null,
      avgScore: stats.avg_score || null
    };
  });

  res.json({ profiles: enriched });
});

router.get('/:id/questions', authMiddleware, (req, res) => {
  const profileId = req.params.id;

  const profile = db.prepare('SELECT * FROM profiles WHERE id = ?').get(profileId);
  if (!profile) return res.status(404).json({ error: 'Profil non trouvé' });

  const questions = db.prepare('SELECT * FROM questions WHERE profile_id = ? ORDER BY order_num').all(profileId);

  const full = questions.map((q) => {
    const options = db.prepare('SELECT letter, text FROM options WHERE question_id = ? ORDER BY letter').all(q.id);
    return { ...q, options };
  });

  res.json({ profile: { ...profile, tags: profile.tags ? JSON.parse(profile.tags) : [] }, questions: full });
});

module.exports = router;
