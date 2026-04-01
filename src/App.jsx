import { useState } from 'react'
import { AuthProvider, useAuth } from './context/AuthContext'
import AuthScreen from './components/AuthScreen'
import Navbar from './components/Navbar'
import Dashboard from './components/Dashboard'
import StartScreen from './components/StartScreen'
import Quiz from './components/Quiz'
import Results from './components/Results'
import History from './components/History'
import AttemptDetail from './components/AttemptDetail'
import './App.css'

function AppContent() {
  const { user } = useAuth()
  const [screen, setScreen] = useState('dashboard')
  const [selectedProfile, setSelectedProfile] = useState(null)
  const [examData, setExamData] = useState(null)
  const [examResult, setExamResult] = useState(null)
  const [viewAttemptId, setViewAttemptId] = useState(null)

  if (!user) return <AuthScreen />

  const handleSelectProfile = (profile) => {
    setSelectedProfile(profile)
    setScreen('start')
  }

  const handleStartExam = (duration) => {
    setExamData({ profileId: selectedProfile.id, duration })
    setScreen('quiz')
  }

  const handleFinishExam = (result) => {
    setExamResult(result)
    setScreen('results')
  }

  const handleViewAttempt = (attemptId) => {
    setViewAttemptId(attemptId)
    setScreen('attempt-detail')
  }

  const goToDashboard = () => {
    setScreen('dashboard')
    setSelectedProfile(null)
    setExamData(null)
    setExamResult(null)
    setViewAttemptId(null)
  }

  return (
    <div className="app">
      <Navbar
        onNavigate={(s) => {
          if (s === 'dashboard') goToDashboard()
          else setScreen(s)
        }}
        currentScreen={screen}
      />
      <div className="app-content">
        {screen === 'dashboard' && (
          <Dashboard onSelectProfile={handleSelectProfile} />
        )}
        {screen === 'start' && selectedProfile && (
          <StartScreen
            profile={selectedProfile}
            onStart={handleStartExam}
            onBack={goToDashboard}
          />
        )}
        {screen === 'quiz' && examData && (
          <Quiz
            profileId={examData.profileId}
            duration={examData.duration}
            onFinish={handleFinishExam}
          />
        )}
        {screen === 'results' && examResult && (
          <Results result={examResult} onRestart={goToDashboard} />
        )}
        {screen === 'history' && (
          <History onViewAttempt={handleViewAttempt} onBack={goToDashboard} />
        )}
        {screen === 'attempt-detail' && viewAttemptId && (
          <AttemptDetail attemptId={viewAttemptId} onBack={() => setScreen('history')} />
        )}
      </div>
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}
