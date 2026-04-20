'use client'

import { Calendar, dateFnsLocalizer } from 'react-big-calendar'
import { format, parse, startOfWeek, getDay } from 'date-fns'
import { ko } from 'date-fns/locale'
import 'react-big-calendar/lib/css/react-big-calendar.css'
import { CAT_COLORS } from '@/lib/categories'
import type { TimelineEntry } from '@/lib/types'
import type { Category } from '@/lib/types'

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek: (d: Date) => startOfWeek(d, { weekStartsOn: 0 }),
  getDay,
  locales: { ko },
})

interface CalEvent {
  id: string
  title: string
  start: Date
  end: Date
  allDay: boolean
  resource: TimelineEntry
}

interface Props {
  entries: TimelineEntry[]
}

export default function TimelineCalendar({ entries }: Props) {
  const events: CalEvent[] = entries.map(e => {
    const d = new Date(e.date + 'T00:00:00')
    return {
      id:       e.id,
      title:    `${e.title}${e.dur > 0 ? ` (${e.dur}분)` : ''}`,
      start:    d,
      end:      d,
      allDay:   true,
      resource: e,
    }
  })

  return (
    <Calendar
      localizer={localizer}
      events={events}
      views={['month', 'week']}
      defaultView="month"
      style={{ height: 600 }}
      eventPropGetter={event => ({
        style: {
          backgroundColor: CAT_COLORS[event.resource.cat as Category] ?? '#64748b',
          borderRadius: '4px',
          border: 'none',
          fontSize: '12px',
          padding: '2px 6px',
        },
      })}
      messages={{
        month: '월',
        week:  '주',
        today: '오늘',
        previous: '이전',
        next: '다음',
        noEventsInRange: '이 기간에 학습 기록이 없습니다',
        showMore: (total: number) => `+${total}개 더`,
      }}
    />
  )
}
