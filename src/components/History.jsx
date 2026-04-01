import { useState, useEffect } from 'react'
import { api } from '../api'

export default function History({ onViewAttempt, onBack }) {
  const [attempts, setAttempts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.getHistory()
      .then((data) => setAttempts(data.attempts))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('fr-FR', {
      day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit'
    })
  }

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m}m ${s}s`
  }

  const formatScore = (n) => {
    const rounded = Math.round(n * 100) / 100
    return rounded % 1 === 0 ? rounded.toFixed(0) : rounded.toFixed(2).replace(/0+$/, '').replace(/\.$/, '')
  }

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner" />
        <p>Chargement de l'historique...</p>
      </div>
    )
  }

  return (
    <div className="history-screen">
      <div className="history-header">
        <h1>Historique des examens</h1>
        <p>{attempts.length} examen(s) passé(s)</p>
      </div>

      {attempts.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📊</div>
          <h2>Aucun examen passé</h2>
          <p>Commencez votre premier examen depuis le tableau de bord !</p>
          <button className="start-btn" onClick={onBack}>Aller au tableau de bord</button>
        </div>
      ) : (
        <div className="history-list">
          {attempts.map((a) => {
            const score20 = a.score_out_of_20 || 0
            const scoreClass = score20 >= 14 ? 'good' : score20 >= 10 ? 'ok' : 'bad'
            return (
              <div key={a.id} className="history-card" onClick={() => onViewAttempt(a.id)}>
                <div className="history-left">
                  <span className="history-icon">{a.profile_icon}</span>
                  <div className="history-info">
                    <h3>{a.profile_title}</h3>
                    <span className="history-date">{formatDate(a.created_at)}</span>
                  </div>
                </div>

                <div className="history-stats">
                  <div className="history-stat">
                    <span className={`history-score ${scoreClass}`}>{formatScore(score20)}/20</span>
                  </div>
                  <div className="history-stat">
                    <span className="stat-mini">{formatScore(a.total_points || 0)}/{a.total_questions}</span>
                    <span className="stat-mini-label">points</span>
                  </div>
                  <div className="history-stat">
                    <span className="stat-mini">{formatTime(a.time_spent)}</span>
                    <span className="stat-mini-label">durée</span>
                  </div>
                  <span className="history-arrow">→</span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
