'use client'

import { useState } from 'react'
import type { Category } from '@/lib/types'

interface Props {
  onAdd: (plan: { title: string; cat: Category; dur: number; date: string }) => Promise<void>
  onClose: () => void
}

export default function PlanForm({ onAdd, onClose }: Props) {
  const today = new Date().toISOString().slice(0, 10)
  const [title, setTitle] = useState('')
  const [cat, setCat] = useState<Category>('prog')
  const [dur, setDur] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim()) return
    setLoading(true)
    await onAdd({ title: title.trim(), cat, dur: Number(dur) || 0, date: today })
    setTitle('')
    setDur('')
    setLoading(false)
    onClose()
  }

  return (
    <form className="add-plan-form" onSubmit={handleSubmit}>
      <div className="form-row" style={{ marginBottom: 10 }}>
        <div className="form-group" style={{ flex: 1 }}>
          <label className="form-label">학습 제목</label>
          <input
            className="form-input"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="예: React 컴포넌트 패턴 학습"
            autoFocus
          />
        </div>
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
          <label className="form-label">시간(분)</label>
          <input
            className="form-input"
            type="number"
            value={dur}
            onChange={e => setDur(e.target.value)}
            placeholder="60"
            min="0"
            style={{ width: 90 }}
          />
        </div>
      </div>
      <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
        <button type="button" className="btn btn-ghost" onClick={onClose}>취소</button>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? '추가 중...' : '+ 추가하기'}
        </button>
      </div>
    </form>
  )
}
