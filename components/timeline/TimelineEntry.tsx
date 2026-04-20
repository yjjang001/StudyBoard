import CategoryBadge from '@/components/ui/CategoryBadge'
import type { TimelineEntry as TEntry } from '@/lib/types'

interface Props {
  entry: TEntry
  onDelete: (id: string) => void
}

export default function TimelineEntryItem({ entry, onDelete }: Props) {
  return (
    <div className="timeline-entry">
      <div className="timeline-entry-header">
        <CategoryBadge cat={entry.cat} />
        <span className="timeline-entry-title">{entry.title}</span>
        <button className="del-btn" onClick={() => onDelete(entry.id)} aria-label="삭제">×</button>
      </div>
      {entry.notes && <p className="timeline-entry-notes">{entry.notes}</p>}
      <div className="timeline-entry-meta">
        {entry.dur > 0 && <span className="meta-tag">⏱ {entry.dur}분</span>}
      </div>
    </div>
  )
}
