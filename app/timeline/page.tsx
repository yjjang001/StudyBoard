'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import { useTimeline } from '@/hooks/useTimeline'
import { useToast } from '@/components/layout/ToastProvider'
import TimelineList from '@/components/timeline/TimelineList'
import AddTimelineModal from '@/components/timeline/AddTimelineModal'
import FilterChips from '@/components/ui/FilterChips'
import EmptyState from '@/components/ui/EmptyState'
import type { Category } from '@/lib/types'

const TimelineCalendar = dynamic(
  () => import('@/components/timeline/TimelineCalendar'),
  { ssr: false, loading: () => <div className="empty-state"><div className="empty-icon">📅</div><p>달력 로딩 중...</p></div> }
)

export default function TimelinePage() {
  const { entries, isLoading, addEntry, deleteEntry } = useTimeline()
  const { toast } = useToast()
  const [showModal, setShowModal] = useState(false)
  const [filter, setFilter] = useState<Category | 'all'>('all')
  const [view, setView] = useState<'list' | 'calendar'>('list')

  const filtered = filter === 'all' ? entries : entries.filter(e => e.cat === filter)
  const totalHours = Math.round(entries.reduce((s, e) => s + e.dur, 0) / 60 * 10) / 10

  async function handleAdd(data: Parameters<typeof addEntry>[0]) {
    await addEntry(data)
    toast('학습 기록이 추가되었습니다!')
  }

  async function handleDelete(id: string) {
    await deleteEntry(id)
    toast('삭제되었습니다.', '🗑️')
  }

  if (isLoading) {
    return <div className="empty-state"><div className="empty-icon">⏳</div><p>불러오는 중...</p></div>
  }

  return (
    <div>
      <div className="timeline-toolbar">
        <h1 className="section-title">학습 타임라인</h1>
        <span style={{ fontSize: 13, color: 'var(--text3)', marginLeft: 8 }}>
          누적 {totalHours}시간
        </span>
        <div style={{ flex: 1 }} />
        <button
          className={`btn${view === 'list' ? ' btn-primary' : ' btn-ghost'}`}
          onClick={() => setView('list')}
        >
          📋 리스트
        </button>
        <button
          className={`btn${view === 'calendar' ? ' btn-primary' : ' btn-ghost'}`}
          onClick={() => setView('calendar')}
        >
          📅 달력
        </button>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          + 기록 추가
        </button>
      </div>

      <div style={{ marginBottom: 16 }}>
        <FilterChips active={filter} onChange={setFilter} />
      </div>

      {view === 'calendar' ? (
        <TimelineCalendar entries={filtered} />
      ) : filtered.length === 0 ? (
        <EmptyState icon="📅" message="학습 기록이 없습니다. 첫 기록을 추가해보세요!" />
      ) : (
        <TimelineList entries={filtered} onDelete={handleDelete} />
      )}

      {showModal && (
        <AddTimelineModal onAdd={handleAdd} onClose={() => setShowModal(false)} />
      )}
    </div>
  )
}
