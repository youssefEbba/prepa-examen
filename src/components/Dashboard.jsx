import { useState, useEffect } from 'react'
import { api } from '../api'
import { useAuth } from '../context/AuthContext'

export default function Dashboard({ onSelectProfile }) {
  const { user } = useAuth()
  const [profiles, setProfiles] = useState([])
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([api.getProfiles(), api.getStats()])
      .then(([pData, sData]) => {
        setProfiles(pData.profiles)
        setStats(sData)
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  const formatScore = (n) => {
    if (n == null) return '—'
    const rounded = Math.round(n * 100) / 100
    return rounded % 1 === 0 ? rounded.toFixed(0) : rounded.toFixed(2).replace(/0+$/, '').replace(/\.$/, '')
  }

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner" />
        <p>Chargement des profils...</p>
      </div>
    )
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Bienvenue, {user?.name} !</h1>
        <p>Choisissez un profil de préparation pour commencer</p>
      </div>

      {stats && stats.global.total_attempts > 0 && (
        <div className="stats-bar">
          <div className="stat-item">
            <span className="stat-value">{stats.global.total_attempts}</span>
            <span className="stat-label">Examens passés</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{formatScore(stats.global.avg_out_of_20)}/20</span>
            <span className="stat-label">Score moyen</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{formatScore(stats.global.best_out_of_20)}/20</span>
            <span className="stat-label">Meilleur score</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">
              {Math.round((stats.global.total_time || 0) / 60)}m
            </span>
            <span className="stat-label">Temps total</span>
          </div>
        </div>
      )}

      <div className="profiles-grid">
        {profiles.map((profile) => (
          <div
            key={profile.id}
            className="profile-card"
            onClick={() => onSelectProfile(profile)}
          >
            <div className="profile-icon">{profile.icon}</div>
            <h2>{profile.title}</h2>
            {profile.subtitle && (
              <p className="profile-subtitle">{profile.subtitle}</p>
            )}
            <p className="profile-desc">{profile.description}</p>

            <div className="profile-meta">
              <span className="meta-item">
                📋 {profile.question_count} questions
              </span>
              <span className="meta-item">
                ⏱ {profile.duration_default} min
              </span>
            </div>

            {profile.tags && profile.tags.length > 0 && (
              <div className="profile-tags">
                {profile.tags.map((tag) => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
            )}

            {profile.attempts > 0 && (
              <div className="profile-stats">
                <span>{profile.attempts} tentative(s)</span>
                <span>Meilleur : {formatScore(profile.bestScore)}/20</span>
                <span>Moyenne : {formatScore(profile.avgScore)}/20</span>
              </div>
            )}

            <button className="profile-start-btn">
              Commencer la préparation →
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
