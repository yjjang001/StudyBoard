'use client'

import { useState } from 'react'
import { useCards } from '@/hooks/useCards'
import { useToast } from '@/components/layout/ToastProvider'
import Flashcard from '@/components/cards/Flashcard'
import AddCardModal from '@/components/cards/AddCardModal'
import FilterChips from '@/components/ui/FilterChips'
import CategoryBadge from '@/components/ui/CategoryBadge'
import EmptyState from '@/components/ui/EmptyState'
import type { Category } from '@/lib/types'

export default function CardsPage() {
  const { cards, isLoading, addCard, deleteCard } = useCards()
  const { toast } = useToast()
  const [showModal, setShowModal] = useState(false)
  const [filter, setFilter] = useState<Category | 'all'>('all')
  const [idx, setIdx] = useState(0)

  const filtered = filter === 'all' ? cards : cards.filter(c => c.cat === filter)
  const current = filtered[idx]

  function prev() { setIdx(i => Math.max(0, i - 1)) }
  function next() { setIdx(i => Math.min(filtered.length - 1, i + 1)) }

  async function handleAdd(data: Parameters<typeof addCard>[0]) {
    await addCard(data)
    toast('복습 카드가 추가되었습니다!')
    setIdx(0)
  }

  async function handleDelete(id: string) {
    await deleteCard(id)
    toast('삭제되었습니다.', '🗑️')
    setIdx(i => Math.max(0, i - 1))
  }

  if (isLoading) {
    return <div className="empty-state"><div className="empty-icon">⏳</div><p>불러오는 중...</p></div>
  }

  return (
    <div>
      <div className="timeline-toolbar">
        <h1 className="section-title">복습 카드</h1>
        <div style={{ flex: 1 }} />
        <FilterChips active={filter} onChange={cat => { setFilter(cat); setIdx(0) }} />
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ 카드 추가</button>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon="🃏" message="복습 카드가 없습니다. 첫 카드를 추가해보세요!" />
      ) : (
        <div className="cards-layout">
          <div>
            <Flashcard front={current.front} back={current.back} />
            <div className="card-nav">
              <button className="btn btn-ghost btn-icon" onClick={prev} disabled={idx === 0}>‹</button>
              <span className="card-counter">{idx + 1} / {filtered.length}</span>
              <button className="btn btn-ghost btn-icon" onClick={next} disabled={idx === filtered.length - 1}>›</button>
            </div>
          </div>

          <div className="card-list-panel">
            <div className="card-list-header">
              <span style={{ fontSize: 13, fontWeight: 600 }}>전체 카드 ({filtered.length})</span>
            </div>
            <div className="card-list-items">
              {filtered.map((card, i) => (
                <div
                  key={card.id}
                  className={`card-list-item${i === idx ? ' active' : ''}`}
                  onClick={() => setIdx(i)}
                >
                  <CategoryBadge cat={card.cat} />
                  <span className="card-list-item-q">{card.front}</span>
                  <button className="del-btn" onClick={e => { e.stopPropagation(); handleDelete(card.id) }} aria-label="삭제">×</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {showModal && (
        <AddCardModal onAdd={handleAdd} onClose={() => setShowModal(false)} />
      )}
    </div>
  )
}
