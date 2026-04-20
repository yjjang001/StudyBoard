'use client'

import { useState } from 'react'
import Modal from '@/components/ui/Modal'
import type { Category, Spec } from '@/lib/types'

interface Props {
  onAdd: (spec: Omit<Spec, 'id'>) => Promise<void>
  onClose: () => void
}

export default function AddSpecModal({ onAdd, onClose }: Props) {
  const today = new Date().toISOString().slice(0, 10)
  const [title, setTitle] = useState('')
  const [cat, setCat] = useState<Category>('cert')
  const [date, setDate] = useState(today)
  const [desc, setDesc] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim()) return
    setLoading(true)
    await onAdd({ title: title.trim(), cat, date, desc })
    setLoading(false)
    onClose()
  }

  return (
    <Modal
      title="🏆 스펙 추가"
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
            <label className="form-label">취득/완료일</label>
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
          <label className="form-label">스펙 이름</label>
          <input className="form-input" value={title} onChange={e => setTitle(e.target.value)} placeholder="예: 정보처리기사, TOEIC 900, Next.js 완강" autoFocus />
        </div>
        <div className="form-group">
          <label className="form-label">점수/상세 내용</label>
          <input className="form-input" value={desc} onChange={e => setDesc(e.target.value)} placeholder="예: 900점, A등급, 수료증 취득" />
        </div>
      </form>
    </Modal>
  )
}
