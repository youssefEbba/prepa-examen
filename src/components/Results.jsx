import { useState } from 'react'

export default function Results({ result, onRestart }) {
  const [expandedId, setExpandedId] = useState(null)

  const {
    totalPoints, scorePercent, scoreOutOf20,
    correctCount, partialCount, wrongCount, unansweredCount, negativeCount,
    total, results
  } = result

  const formatScore = (n) => {
    const rounded = Math.round(n * 100) / 100
    return rounded % 1 === 0 ? rounded.toFixed(0) : rounded.toFixed(2).replace(/0+$/, '').replace(/\.$/, '')
  }

  const scoreClass = scoreOutOf20 >= 14 ? 'score-good' : scoreOutOf20 >= 10 ? 'score-ok' : 'score-bad'
  const circlePercent = Math.max(0, Math.min(100, (scoreOutOf20 / 20) * 100))

  return (
    <div className="results-screen">
      <div className="results-header">
        <h1>Résultats de l'examen</h1>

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
            <div className="detail correct">
              <span className="detail-count">{correctCount}</span>
              <span className="detail-label">Correctes</span>
            </div>
            <div className="detail partial">
              <span className="detail-count">{partialCount}</span>
              <span className="detail-label">Partielles</span>
            </div>
            <div className="detail wrong">
              <span className="detail-count">{wrongCount}</span>
              <span className="detail-label">Fausses</span>
            </div>
            <div className="detail negative">
              <span className="detail-count">{negativeCount}</span>
              <span className="detail-label">Négatives</span>
            </div>
            <div className="detail unanswered">
              <span className="detail-count">{unansweredCount}</span>
              <span className="detail-label">Sans réponse</span>
            </div>
          </div>
        </div>
      </div>

      <div className="results-list">
        {results.map((r, idx) => {
          const statusClass = r.status
          const badge = r.status === 'correct' ? '✓'
            : r.status === 'partial' ? '◐'
            : r.status === 'unanswered' ? '—'
            : r.status === 'negative' ? '−'
            : '✗'

          const qScore = r.questionScore
          const scoreColor = qScore > 0 ? '#16a34a' : qScore < 0 ? '#dc2626' : '#6b7280'

          return (
            <div key={r.questionId} className={`result-card ${statusClass}`}>
              <div className="result-header" onClick={() => setExpandedId(expandedId === r.questionId ? null : r.questionId)}>
                <div className="result-title">
                  <span className="result-badge">{badge}</span>
                  <span>Question {idx + 1}</span>
                  <span className={`result-type ${r.type}`}>
                    {r.type === 'multiple' ? 'Choix multiples' : 'Choix unique'}
                  </span>
                </div>
                <div className="result-right">
                  <span className="result-qscore" style={{ color: scoreColor, fontWeight: 700 }}>
                    {formatScore(qScore)} / 1
                  </span>
                  <span className="expand-icon">{expandedId === r.questionId ? '▲' : '▼'}</span>
                </div>
              </div>

              {expandedId === r.questionId && (
                <div className="result-detail">
                  <div className="qscore-breakdown">
                    <span className="qscore-positive">+{formatScore(r.positivePoints)}</span>
                    <span className="qscore-negative">−{formatScore(r.negativePoints)}</span>
                    <span className="qscore-eq">=</span>
                    <span className="qscore-total" style={{ color: scoreColor }}>
                      {formatScore(qScore)}
                    </span>
                    <span className="qscore-info">
                      ({r.nbCorrect} correcte{r.nbCorrect > 1 ? 's' : ''} à {formatScore(1 / r.nbCorrect)} pt,{' '}
                      {r.nbWrong} fausse{r.nbWrong > 1 ? 's' : ''} à −{formatScore(1 / r.nbWrong)} pt)
                    </span>
                  </div>
                  <div className="context-block compact">
                    <h4>Contexte :</h4>
                    <p>{r.context}</p>
                  </div>
                  <div className="question-text compact">
                    <h4>Question :</h4>
                    <p>{r.question}</p>
                  </div>
                  <div className="options-review">
                    {r.options.map((opt) => {
                      const letter = opt.letter
                      const isUserSelected = r.userAnswer.includes(letter)
                      const isCorrectOption = r.correctOptions.includes(letter)
                      const isWrongOption = r.wrongOptions.includes(letter)
                      let cls = 'option-review'
                      if (isCorrectOption) cls += ' correct-option'
                      if (isUserSelected && isWrongOption) cls += ' wrong-selection'
                      if (isUserSelected && isCorrectOption) cls += ' correct-selection'

                      const optScore = isUserSelected
                        ? (isCorrectOption ? `+${formatScore(1 / r.nbCorrect)}` : `−${formatScore(1 / r.nbWrong)}`)
                        : null

                      return (
                        <div key={letter} className={cls}>
                          <span className="option-letter">{letter}.</span>
                          <span className="option-text">{opt.text}</span>
                          <span className="option-indicators">
                            {isUserSelected && (
                              <span className={`indicator ${isCorrectOption ? 'correct' : 'wrong'}`}>
                                {optScore}
                              </span>
                            )}
                            {isCorrectOption && <span className="indicator correct">✓</span>}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                  <div className="analysis-block">
                    <h4>Analyse technique :</h4>
                    <p>{r.analysis}</p>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className="results-footer">
        <button className="restart-btn" onClick={onRestart}>
          Retour au tableau de bord
        </button>
      </div>
    </div>
  )
}
