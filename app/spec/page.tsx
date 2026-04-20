'use client'

import { useState } from 'react'
import { usePlans } from '@/hooks/usePlans'
import { useTimeline } from '@/hooks/useTimeline'
import { useCards } from '@/hooks/useCards'
import { useSpecs } from '@/hooks/useSpecs'
import { useToast } from '@/components/layout/ToastProvider'
import { computeBadges } from '@/lib/badges'
import SpecItem from '@/components/spec/SpecItem'
import BadgesGrid from '@/components/spec/BadgesGrid'
import GlobalStats from '@/components/spec/GlobalStats'
import AddSpecModal from '@/components/spec/AddSpecModal'
import FilterChips from '@/components/ui/FilterChips'
import EmptyState from '@/components/ui/EmptyState'
import type { Category } from '@/lib/types'

export default function SpecPage() {
  const { plans, isLoading: l1 } = usePlans()
  const { entries, isLoading: l2 } = useTimeline()
  const { cards, isLoading: l3 } = useCards()
  const { specs, isLoading: l4, addSpec, deleteSpec } = useSpecs()
  const { toast } = useToast()
  const [showModal, setShowModal] = useState(false)
  const [filter, setFilter] = useState<Category | 'all'>('all')

  const isLoading = l1 || l2 || l3 || l4

  const filtered = filter === 'all' ? specs : specs.filter(s => s.cat === filter)
  const donePlans = plans.filter(p => p.done).length
  const totalHours = Math.round(entries.reduce((s, e) => s + e.dur, 0) / 60 * 10) / 10
  const badges = computeBadges(donePlans, entries, cards.length, specs.length)

  async function handleAdd(data: Parameters<typeof addSpec>[0]) {
    await addSpec(data)
    toast('스펙이 등록되었습니다!')
  }

  async function handleDelete(id: string) {
    await deleteSpec(id)
    toast('삭제되었습니다.', '🗑️')
  }

  if (isLoading) {
    return <div className="empty-state"><div className="empty-icon">⏳</div><p>불러오는 중...</p></div>
  }

  return (
    <div className="spec-layout">
      <div>
        <div className="timeline-toolbar">
          <h1 className="section-title">스펙 & 뱃지</h1>
          <div style={{ flex: 1 }} />
          <FilterChips active={filter} onChange={setFilter} />
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ 스펙 추가</button>
        </div>

        {filtered.length === 0 ? (
          <EmptyState icon="🏆" message="등록된 스펙이 없습니다. 자격증, 수료증 등을 추가해보세요!" />
        ) : (
          <div>
            {filtered.map(spec => (
              <SpecItem key={spec.id} spec={spec} onDelete={handleDelete} />
            ))}
          </div>
        )}
      </div>

      <div>
        <GlobalStats
          plansCount={plans.length}
          donePlans={donePlans}
          timelineCount={entries.length}
          cardsCount={cards.length}
          totalHours={totalHours}
        />
        <BadgesGrid badges={badges} />
      </div>

      {showModal && (
        <AddSpecModal onAdd={handleAdd} onClose={() => setShowModal(false)} />
      )}
    </div>
  )
}
