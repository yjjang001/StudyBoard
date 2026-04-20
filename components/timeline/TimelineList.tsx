import TimelineEntryItem from './TimelineEntry'
import type { TimelineEntry } from '@/lib/types'

const DAYS = ['일', '월', '화', '수', '목', '금', '토']

function fmtDate(iso: string) {
  const d = new Date(iso + 'T00:00:00')
  return `${iso.replace(/-/g, '.')} (${DAYS[d.getDay()]})`
}

interface Props {
  entries: TimelineEntry[]
  onDelete: (id: string) => void
}

export default function TimelineList({ entries, onDelete }: Props) {
  const grouped = entries.reduce<Record<string, TimelineEntry[]>>((acc, e) => {
    ;(acc[e.date] ??= []).push(e)
    return acc
  }, {})

  const dates = Object.keys(grouped).sort((a, b) => b.localeCompare(a))

  return (
    <div className="timeline-wrap">
      <div className="timeline-line" />
      {dates.map(date => (
        <div key={date} className="timeline-group">
          <div className="timeline-date-label">
            <div className="timeline-dot" />
            {fmtDate(date)}
          </div>
          {grouped[date].map(entry => (
            <TimelineEntryItem key={entry.id} entry={entry} onDelete={onDelete} />
          ))}
        </div>
      ))}
    </div>
  )
}
