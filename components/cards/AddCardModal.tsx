'use client'

import { useState } from 'react'
import Modal from '@/components/ui/Modal'
import type { Card, Category } from '@/lib/types'

interface Props {
  onAdd: (card: Omit<Card, 'id'>) => Promise<void>
  onClose: () => void
}

export default function AddCardModal({ onAdd, onClose }: Props) {
  const [front, setFront] = useState('')
  const [back, setBack] = useState('')
  const [cat, setCat] = useState<Category>('prog')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!front.trim() || !back.trim()) return
    setLoading(true)
    await onAdd({ front: front.trim(), back: back.trim(), cat })
    setLoading(false)
    onClose()
  }

  return (
    <Modal
      title="🃏 복습 카드 추가"
      onClose={onClose}
      footer={
        <>
          <button className="btn btn-ghost" onClick={onClose}>취소</button>
          <button className="btn btn-primary" onClick={handleSubmit} disabled={loading}>
            {loading ? '추가 중...' : '추가하기'}
          </button>
        </>
      }
    >
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">카테고리</label>
          <select className="form-select" value={cat} onChange={e => setCat(e.target.value as Category)}>
            <option value="prog">💻 프로그래밍</option>
            <option value="cert">📜 자격증</option>
            <option value="lang">🌍 어학</option>
            <option value="etc">📌 기타</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">질문 (앞면)</label>
          <input className="form-input" value={front} onChange={e => setFront(e.target.value)} placeholder="예: Promise와 async/await의 차이점은?" autoFocus />
        </div>
        <div className="form-group">
          <label className="form-label">답변 (뒷면)</label>
          <textarea className="form-textarea" value={back} onChange={e => setBack(e.target.value)} placeholder="답변을 입력하세요..." />
        </div>
      </form>
    </Modal>
  )
}
