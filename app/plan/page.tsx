'use client'

import { useState } from 'react'
import { usePlans } from '@/hooks/usePlans'
import { useToast } from '@/components/layout/ToastProvider'
import PlanStats from '@/components/plan/PlanStats'
import PlanForm from '@/components/plan/PlanForm'
import PlanItem from '@/components/plan/PlanItem'
import FilterChips from '@/components/ui/FilterChips'
import EmptyState from '@/components/ui/EmptyState'
import type { Category } from '@/lib/types'

export default function PlanPage() {
  const { plans, isLoading, addPlan, togglePlan, deletePlan } = usePlans()
  const { toast } = useToast()
  const [showForm, setShowForm] = useState(false)
  const [filter, setFilter] = useState<Category | 'all'>('all')

  const filtered = filter === 'all' ? plans : plans.filter(p => p.cat === filter)
  const done = plans.filter(p => p.done).length
  const totalMin = plans.reduce((s, p) => s + p.dur, 0)

  async function handleAdd(data: Parameters<typeof addPlan>[0]) {
    await addPlan(data)
    toast('플랜이 추가되었습니다!')
  }

  async function handleToggle(id: string, isDone: boolean) {
    await togglePlan(id, isDone)
    if (isDone) toast('완료했습니다! 🎉', '🎉')
  }

  async function handleDelete(id: string) {
    await deletePlan(id)
    toast('삭제되었습니다.', '🗑️')
  }

  if (isLoading) {
    return <div className="empty-state"><div className="empty-icon">⏳</div><p>불러오는 중...</p></div>
  }

  return (
    <div>
      <PlanStats total={plans.length} done={done} minutes={totalMin} />

      <div className="plan-toolbar">
        <FilterChips active={filter} onChange={setFilter} />
        <button className="btn btn-primary" onClick={() => setShowForm(s => !s)}>
          {showForm ? '✕ 닫기' : '+ 플랜 추가'}
        </button>
      </div>

      {showForm && (
        <PlanForm
          onAdd={handleAdd}
          onClose={() => setShowForm(false)}
        />
      )}

      {filtered.length === 0 ? (
        <EmptyState icon="📋" message="오늘의 플랜이 없습니다. 새로운 플랜을 추가해보세요!" />
      ) : (
        <div className="plan-list">
          {filtered.map(plan => (
            <PlanItem
              key={plan.id}
              plan={plan}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  )
}
