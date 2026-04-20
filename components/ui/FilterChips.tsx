import { CAT, CAT_KEYS } from '@/lib/categories'
import type { Category } from '@/lib/types'

interface Props {
  active: Category | 'all'
  onChange: (cat: Category | 'all') => void
}

export default function FilterChips({ active, onChange }: Props) {
  return (
    <div className="filter-chips">
      <button className={`chip${active === 'all' ? ' active' : ''}`} onClick={() => onChange('all')}>
        전체
      </button>
      {CAT_KEYS.map(cat => (
        <button
          key={cat}
          className={`chip${active === cat ? ' active' : ''}`}
          onClick={() => onChange(cat)}
        >
          {CAT[cat].emoji} {CAT[cat].label}
        </button>
      ))}
    </div>
  )
}
