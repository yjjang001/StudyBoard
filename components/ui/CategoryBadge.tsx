import { CAT } from '@/lib/categories'
import type { Category } from '@/lib/types'

export default function CategoryBadge({ cat }: { cat: Category }) {
  const c = CAT[cat]
  return (
    <span className={`cat-badge ${c.cls}`}>
      {c.emoji} {c.label}
    </span>
  )
}
