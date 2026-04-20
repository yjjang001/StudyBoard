'use client'

import { useState } from 'react'
import Modal from '@/components/ui/Modal'
import type { Category, TimelineEntry } from '@/lib/types'

interface Props {
  onAdd: (entry: Omit<TimelineEntry, 'id'>) => Promise<void>
  onClose: () => void
}

export default function AddTimelineModal({ onAdd, onClose }: Props) {
  const today = new Date().toISOString().slice(0, 10)
  const [date, setDate] = useState(today)
  const [cat, setCat] = useState<Category>('prog')
  const [title, setTitle] = useState('')
  const [dur, setDur] = useState('')
  const [notes, setNotes] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim()) return
    setLoading(true)
    await onAdd({ date, cat, title: title.trim(), dur: Number(dur) || 0, notes })
    setLoading(false)
    onClose()
  }

  return (
    <Modal
      title="📅 학습 기록 추가"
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
        <div className="form-row">
          <div className="form-group" style={{ flex: 1 }}>
            <label className="form-label">날짜</label>
            <input className="form-input" type="date" value={date} onChange={e => setDate(e.target.value)} />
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
        </div>
        <div className="form-group">
          <label className="form-label">학습 제목</label>
          <input className="form-input" value={title} onChange={e => setTitle(e.target.value)} placeholder="예: JavaScript 비동기 처리" autoFocus />
        </div>
        <div className="form-group">
          <label className="form-label">학습 시간 (분)</label>
          <input className="form-input" type="number" value={dur} onChange={e => setDur(e.target.value)} placeholder="60" min="1" style={{ width: 120 }} />
        </div>
        <div className="form-group">
          <label className="form-label">학습 내용 메모</label>
          <textarea className="form-textarea" value={notes} onChange={e => setNotes(e.target.value)} placeholder="오늘 배운 내용을 간략히 정리해보세요..." />
        </div>
      </form>
    </Modal>
  )
}
