import { useState, useRef, useEffect } from 'react'
import { api } from '../api'
import Timer from './Timer'
import Question from './Question'

export default function Quiz({ profileId, duration, onFinish }) {
  const [questions, setQuestions] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [showConfirmFinish, setShowConfirmFinish] = useState(false)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const elapsedRef = useRef(0)

  useEffect(() => {
    api.getQuestions(profileId)
      .then((data) => setQuestions(data.questions))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [profileId])

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner" />
        <p>Chargement des questions...</p>
      </div>
    )
  }

  const totalQuestions = questions.length

  const handleSelect = (questionId, optionLetter) => {
    const question = questions.find((q) => q.id === questionId)
    if (question.type === 'multiple') {
      const current = answers[questionId] || []
      const updated = current.includes(optionLetter)
        ? current.filter((l) => l !== optionLetter)
        : [...current, optionLetter]
      setAnswers({ ...answers, [questionId]: updated })
    } else {
      setAnswers({ ...answers, [questionId]: [optionLetter] })
    }
  }

  const handleTimeUp = () => doSubmit()
  const handleTick = (elapsed) => { elapsedRef.current = elapsed }

  const doSubmit = async (forced = false) => {
    if (submitting) return
    setSubmitting(true)
    setShowConfirmFinish(false)
    try {
      const result = await api.submitExam(profileId, answers, elapsedRef.current, duration)
      onFinish({ ...result, questions })
    } catch (err) {
      console.error(err)
      setSubmitting(false)
    }
  }

  const goTo = (index) => {
    if (index >= 0 && index < totalQuestions) setCurrentIndex(index)
  }

  const answeredCount = Object.keys(answers).filter(
    (key) => answers[key] && answers[key].length > 0
  ).length

  const currentQuestion = questions[currentIndex]
  if (!currentQuestion) return null

  return (
    <div className="quiz-layout">
      <aside className="quiz-sidebar">
        <Timer durationMinutes={duration} onTimeUp={handleTimeUp} onTick={handleTick} />

        <div className="progress-info">
          <div className="progress-text">
            <span>{answeredCount}</span> / {totalQuestions} répondues
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${(answeredCount / totalQuestions) * 100}%` }} />
          </div>
        </div>

        <div className="question-nav">
          <h3>Navigation</h3>
          <div className="nav-grid">
            {questions.map((q, i) => {
              const isAnswered = answers[q.id] && answers[q.id].length > 0
              const isCurrent = i === currentIndex
              let cls = 'nav-btn'
              if (isCurrent) cls += ' current'
              if (isAnswered) cls += ' answered'
              return (
                <button key={q.id} className={cls} onClick={() => goTo(i)}>
                  {i + 1}
                </button>
              )
            })}
          </div>
        </div>

        <button className="finish-btn" onClick={() => setShowConfirmFinish(true)} disabled={submitting}>
          {submitting ? 'Soumission...' : "Terminer l'examen"}
        </button>
      </aside>

      <main className="quiz-main">
        <div className="question-header">
          <span className="question-counter">Question {currentIndex + 1} / {totalQuestions}</span>
          <span className={`question-type ${currentQuestion.type}`}>
            {currentQuestion.type === 'multiple' ? '☑ Choix multiples' : '○ Choix unique'}
          </span>
        </div>

        <Question
          question={currentQuestion}
          selected={answers[currentQuestion.id] || []}
          onSelect={handleSelect}
        />

        <div className="question-actions">
          <button className="action-btn prev" disabled={currentIndex === 0} onClick={() => goTo(currentIndex - 1)}>
            ← Précédente
          </button>
          <button className="action-btn next" disabled={currentIndex === totalQuestions - 1} onClick={() => goTo(currentIndex + 1)}>
            Suivante →
          </button>
        </div>
      </main>

      {showConfirmFinish && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Confirmer la soumission</h3>
            <p>Vous avez répondu à <strong>{answeredCount}</strong> questions sur <strong>{totalQuestions}</strong>.</p>
            {answeredCount < totalQuestions && (
              <p className="modal-warning">⚠ Il reste {totalQuestions - answeredCount} question(s) sans réponse.</p>
            )}
            <div className="modal-actions">
              <button className="modal-btn cancel" onClick={() => setShowConfirmFinish(false)}>Continuer</button>
              <button className="modal-btn confirm" onClick={() => doSubmit(false)}>Soumettre</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
