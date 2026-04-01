import { useState, useEffect } from 'react'
import { api } from '../api'

export default function AttemptDetail({ attemptId, onBack }) {
  const [data, setData] = useState(null)
  const [expandedId, setExpandedId] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.getAttempt(attemptId)
      .then(setData)
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [attemptId])

  if (loading || !data) {
    return (
      <div className="loading-screen">
        <div className="spinner" />
        <p>Chargement...</p>
      </div>
    )
  }

  const { attempt, details } = data

  const formatScore = (n) => {
    const rounded = Math.round(n * 100) / 100
    return rounded % 1 === 0 ? rounded.toFixed(0) : rounded.toFixed(2).replace(/0+$/, '').replace(/\.$/, '')
  }

  const scoreOutOf20 = attempt.score_out_of_20 || 0
  const scorePercent = attempt.score_percent || 0
  const totalPoints = attempt.total_points || 0
  const total = attempt.total_questions || 0
  const scoreClass = scoreOutOf20 >= 14 ? 'score-good' : scoreOutOf20 >= 10 ? 'score-ok' : 'score-bad'
  const circlePercent = Math.max(0, Math.min(100, (scoreOutOf20 / 20) * 100))

  return (
    <div className="results-screen">
      <button className="back-link" onClick={onBack} style={{ marginBottom: '1rem' }}>← Retour à l'historique</button>

      <div className="results-header">
        <h1>{attempt.profile_title}</h1>
        <p style={{ color: '#6b7280', marginBottom: '1rem' }}>
          {new Date(attempt.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
        </p>

        <div className="score-card">
          <div className={`score-circle ${scoreClass}`}>
            <svg viewBox="0 0 36 36">
              <path className="score-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              <path className="score-fill" strokeDasharray={`${circlePercent}, 100`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            </svg>
            <div className="score-text">
              <span className="score-number">{formatScore(scoreOutOf20)}</span>
              <span className="score-label">/ 20</span>
            </div>
          </div>

          <div className="score-summary">
            <div className="score-summary-line">
              <span>Total points</span>
              <strong>{formatScore(totalPoints)} / {total}</strong>
            </div>
            <div className="score-summary-line">
              <span>Pourcentage</span>
              <strong>{formatScore(scorePercent)}%</strong>
            </div>
          </div>

          <div className="score-details">
            <div className="detail correct"><span className="detail-count">{attempt.correct_count}</span><span className="detail-label">Correctes</span></div>
            <div className="detail partial"><span className="detail-count">{attempt.partial_count}</span><span className="detail-label">Partielles</span></div>
            <div className="detail wrong"><span className="detail-count">{attempt.wrong_count}</span><span className="detail-label">Fausses</span></div>
            <div className="detail negative"><span className="detail-count">{attempt.negative_count || 0}</span><span className="detail-label">Négatives</span></div>
            <div className="detail unanswered"><span className="detail-count">{attempt.unanswered_count}</span><span className="detail-label">Sans réponse</span></div>
          </div>
        </div>
      </div>

      <div className="results-list">
        {details.map((q, idx) => {
          const qScore = q.questionScore || 0
          const positive = q.positivePoints || 0
          const negative = q.negativePoints || 0
          const isUnanswered = q.selected.length === 0

          let status
          if (isUnanswered) {
            status = 'unanswered'
          } else if (qScore === 1) {
            status = 'correct'
          } else if (qScore < 0) {
            status = 'negative'
          } else if (positive > 0) {
            status = 'partial'
          } else {
            status = 'wrong'
          }

          const badge = status === 'correct' ? '✓'
            : status === 'partial' ? '◐'
            : status === 'unanswered' ? '—'
            : status === 'negative' ? '−'
            : '✗'

          const scoreColor = qScore > 0 ? '#16a34a' : qScore < 0 ? '#dc2626' : '#6b7280'

          return (
            <div key={q.id} className={`result-card ${status}`}>
              <div className="result-header" onClick={() => setExpandedId(expandedId === q.id ? null : q.id)}>
                <div className="result-title">
                  <span className="result-badge">{badge}</span>
                  <span>Question {idx + 1}</span>
                  <span className={`result-type ${q.type}`}>
                    {q.type === 'multiple' ? 'Choix multiples' : 'Choix unique'}
                  </span>
                </div>
                <div className="result-right">
                  <span className="result-qscore" style={{ color: scoreColor, fontWeight: 700 }}>
                    {formatScore(qScore)} / 1
                  </span>
                  <span className="expand-icon">{expandedId === q.id ? '▲' : '▼'}</span>
                </div>
              </div>

              {expandedId === q.id && (
                <div className="result-detail">
                  <div className="qscore-breakdown">
                    <span className="qscore-positive">+{formatScore(positive)}</span>
                    <span className="qscore-negative">−{formatScore(negative)}</span>
                    <span className="qscore-eq">=</span>
                    <span className="qscore-total" style={{ color: scoreColor }}>
                      {formatScore(qScore)}
                    </span>
                    <span className="qscore-info">
                      ({q.nbCorrect} correcte{q.nbCorrect > 1 ? 's' : ''} à {formatScore(1 / q.nbCorrect)} pt,{' '}
                      {q.nbWrong} fausse{q.nbWrong > 1 ? 's' : ''} à −{formatScore(1 / q.nbWrong)} pt)
                    </span>
                  </div>
                  <div className="context-block compact"><h4>Contexte :</h4><p>{q.context}</p></div>
                  <div className="question-text compact"><h4>Question :</h4><p>{q.question}</p></div>
                  <div className="options-review">
                    {q.options.map((opt) => {
                      const isUserSelected = q.selected.includes(opt.letter)
                      const isCorrectOpt = opt.is_correct === 1 || q.correctOptions.includes(opt.letter)
                      const isWrongOpt = !isCorrectOpt
                      let cls = 'option-review'
                      if (isCorrectOpt) cls += ' correct-option'
                      if (isUserSelected && isWrongOpt) cls += ' wrong-selection'
                      if (isUserSelected && isCorrectOpt) cls += ' correct-selection'

                      const optScore = isUserSelected
                        ? (isCorrectOpt ? `+${formatScore(1 / q.nbCorrect)}` : `−${formatScore(1 / q.nbWrong)}`)
                        : null

                      return (
                        <div key={opt.letter} className={cls}>
                          <span className="option-letter">{opt.letter}.</span>
                          <span className="option-text">{opt.text}</span>
                          <span className="option-indicators">
                            {isUserSelected && (
                              <span className={`indicator ${isCorrectOpt ? 'correct' : 'wrong'}`}>
                                {optScore}
                              </span>
                            )}
                            {isCorrectOpt && <span className="indicator correct">✓</span>}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                  <div className="analysis-block"><h4>Analyse technique :</h4><p>{q.analysis}</p></div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
