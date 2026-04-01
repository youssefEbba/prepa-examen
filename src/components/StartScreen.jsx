import { useState } from 'react'

export default function StartScreen({ profile, onStart, onBack }) {
  const [duration, setDuration] = useState(profile.duration_default || 90)

  return (
    <div className="start-screen">
      <div className="start-card">
        <button className="back-link" onClick={onBack}>← Retour aux profils</button>
        <div className="start-icon">{profile.icon}</div>
        <h1>{profile.title}</h1>
        {profile.subtitle && <h2>{profile.subtitle}</h2>}
        <p className="start-subtitle">{profile.description}</p>

        <div className="exam-info">
          <div className="info-item">
            <span className="info-label">Questions</span>
            <span className="info-value">{profile.question_count}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Type</span>
            <span className="info-value">QCM</span>
          </div>
        </div>

        <div className="duration-selector">
          <label>Durée de l'examen :</label>
          <div className="duration-options">
            {[30, 45, 60, 90, 120].map((min) => (
              <button
                key={min}
                className={`duration-btn ${duration === min ? 'active' : ''}`}
                onClick={() => setDuration(min)}
              >
                {min} min
              </button>
            ))}
          </div>
        </div>

        {profile.tags && profile.tags.length > 0 && (
          <div className="topics-grid">
            {profile.tags.map((tag) => (
              <span key={tag} className="topic-tag">{tag}</span>
            ))}
          </div>
        )}

        <button className="start-btn" onClick={() => onStart(duration)}>
          Commencer l'examen
        </button>
      </div>
    </div>
  )
}
