import { CAT } from '@/lib/categories'
import CategoryBadge from '@/components/ui/CategoryBadge'
import type { Spec } from '@/lib/types'

interface Props {
  spec: Spec
  onDelete: (id: string) => void
}

const DAYS = ['일', '월', '화', '수', '목', '금', '토']

function fmtDate(iso: string) {
  const d = new Date(iso + 'T00:00:00')
  return `${iso.replace(/-/g, '.')} (${DAYS[d.getDay()]})`
}

export default function SpecItem({ spec, onDelete }: Props) {
  return (
    <div className="spec-item">
      <div className={`spec-icon ${spec.cat}`}>{CAT[spec.cat].emoji}</div>
      <div className="spec-info">
        <div className="spec-title">{spec.title}</div>
        {spec.desc && <div className="spec-desc">{spec.desc}</div>}
        <div className="spec-meta">
          <CategoryBadge cat={spec.cat} />
          {spec.date && <span className="spec-date">{fmtDate(spec.date)}</span>}
        </div>
      </div>
      <button className="del-btn" onClick={() => onDelete(spec.id)} aria-label="삭제">×</button>
    </div>
  )
}
