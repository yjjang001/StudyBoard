'use client'

import { useState } from 'react'

interface Props {
  front: string
  back: string
}

export default function Flashcard({ front, back }: Props) {
  const [flipped, setFlipped] = useState(false)

  return (
    <div className="flashcard-wrap" onClick={() => setFlipped(f => !f)}>
      <div className={`flashcard${flipped ? ' flipped' : ''}`}>
        <div className="card-face card-front">
          <div className="card-face-label">QUESTION</div>
          <div className="card-face-text">{front}</div>
          <div className="card-hint">클릭하여 뒤집기</div>
        </div>
        <div className="card-face card-back">
          <div className="card-face-label">ANSWER</div>
          <div className="card-face-text">{back}</div>
        </div>
      </div>
    </div>
  )
}
