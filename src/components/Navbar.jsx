import { useAuth } from '../context/AuthContext'

export default function Navbar({ onNavigate, currentScreen }) {
  const { user, logout } = useAuth()

  return (
    <nav className="navbar">
      <div className="navbar-brand" onClick={() => onNavigate('dashboard')}>
        <span className="navbar-icon">🎓</span>
        <span className="navbar-title">Exam Prep</span>
      </div>

      <div className="navbar-links">
        <button
          className={`nav-link ${currentScreen === 'dashboard' ? 'active' : ''}`}
          onClick={() => onNavigate('dashboard')}
        >
          Accueil
        </button>
        <button
          className={`nav-link ${currentScreen === 'history' ? 'active' : ''}`}
          onClick={() => onNavigate('history')}
        >
          Historique
        </button>
      </div>

      <div className="navbar-user">
        <span className="user-name">{user?.name}</span>
        <button className="logout-btn" onClick={logout}>
          Déconnexion
        </button>
      </div>
    </nav>
  )
}
