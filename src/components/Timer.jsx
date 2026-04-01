import { useState, useEffect, useCallback } from 'react'

export default function Timer({ durationMinutes, onTimeUp, onTick }) {
  const [remaining, setRemaining] = useState(durationMinutes * 60)

  useEffect(() => {
    setRemaining(durationMinutes * 60)
  }, [durationMinutes])

  useEffect(() => {
    if (remaining <= 0) {
      onTimeUp()
      return
    }

    const interval = setInterval(() => {
      setRemaining((prev) => {
        const next = prev - 1
        if (onTick) onTick(durationMinutes * 60 - next)
        if (next <= 0) {
          clearInterval(interval)
          onTimeUp()
          return 0
        }
        return next
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [remaining <= 0])

  const hours = Math.floor(remaining / 3600)
  const minutes = Math.floor((remaining % 3600) / 60)
  const seconds = remaining % 60

  const pad = (n) => n.toString().padStart(2, '0')

  const totalSeconds = durationMinutes * 60
  const progress = ((totalSeconds - remaining) / totalSeconds) * 100
  const isWarning = remaining < 300 && remaining > 60
  const isDanger = remaining <= 60

  const timerClass = isDanger ? 'timer danger' : isWarning ? 'timer warning' : 'timer'

  return (
    <div className={timerClass}>
      <div className="timer-display">
        <svg className="timer-ring" viewBox="0 0 36 36">
          <path
            className="timer-ring-bg"
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          />
          <path
            className="timer-ring-fill"
            strokeDasharray={`${100 - progress}, 100`}
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          />
        </svg>
        <div className="timer-text">
          {hours > 0 && <span className="timer-segment">{pad(hours)}:</span>}
          <span className="timer-segment">{pad(minutes)}</span>
          <span className="timer-colon">:</span>
          <span className="timer-segment">{pad(seconds)}</span>
        </div>
      </div>
      {isDanger && <span className="timer-alert">⚠ Temps presque écoulé !</span>}
    </div>
  )
}
