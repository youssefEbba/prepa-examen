export default function Question({ question, selected, onSelect }) {
  const isMultiple = question.type === 'multiple'

  return (
    <div className="question-card">
      <div className="context-block">
        <h4>Contexte :</h4>
        <p>{question.context}</p>
      </div>

      <div className="question-text">
        <h4>Question :</h4>
        <p>{question.question}</p>
      </div>

      {isMultiple && (
        <div className="multi-hint">
          Plusieurs réponses possibles — cochez toutes les réponses correctes
        </div>
      )}

      <div className="options-list">
        {question.options.map((opt) => {
          const letter = opt.letter || opt.id
          const isSelected = selected.includes(letter)
          return (
            <button
              key={letter}
              className={`option-btn ${isSelected ? 'selected' : ''}`}
              onClick={() => onSelect(question.id, letter)}
            >
              <span className="option-marker">
                {isMultiple ? (
                  <span className={`checkbox ${isSelected ? 'checked' : ''}`}>
                    {isSelected ? '✓' : ''}
                  </span>
                ) : (
                  <span className={`radio ${isSelected ? 'checked' : ''}`} />
                )}
              </span>
              <span className="option-letter">{letter}.</span>
              <span className="option-text">{opt.text}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
