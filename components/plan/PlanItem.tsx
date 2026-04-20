import CategoryBadge from '@/components/ui/CategoryBadge'
import type { Plan } from '@/lib/types'

interface Props {
  plan: Plan
  onToggle: (id: string, done: boolean) => void
  onDelete: (id: string) => void
}

export default function PlanItem({ plan, onToggle, onDelete }: Props) {
  return (
    <div className={`plan-item${plan.done ? ' done' : ''}`}>
      <button
        className="plan-check"
        onClick={() => onToggle(plan.id, !plan.done)}
        aria-label={plan.done ? '완료 취소' : '완료'}
      >
        {plan.done ? '✓' : ''}
      </button>
      <span className="plan-title">{plan.title}</span>
      <CategoryBadge cat={plan.cat} />
      {plan.dur > 0 && <span className="plan-duration">{plan.dur}분</span>}
      <button className="del-btn" onClick={() => onDelete(plan.id)} aria-label="삭제">×</button>
    </div>
  )
}
