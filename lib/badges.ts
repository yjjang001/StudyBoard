import type { TimelineEntry } from './types'

export interface BadgeDef {
  id: string
  emoji: string
  name: string
  desc: string
}

export interface BadgeState extends BadgeDef {
  unlocked: boolean
}

export const BADGES_DEF: BadgeDef[] = [
  { id: 'first_plan',  emoji: '🌱', name: '첫 걸음',      desc: '첫 플랜 완료' },
  { id: 'plan_10',     emoji: '✅', name: '실천왕',        desc: '플랜 10개 완료' },
  { id: 'plan_50',     emoji: '🎯', name: '목표 달성',     desc: '플랜 50개 완료' },
  { id: 'first_tl',   emoji: '📖', name: '학습 시작',     desc: '첫 학습 기록' },
  { id: 'tl_10',      emoji: '🔥', name: '꾸준함',        desc: '학습 기록 10개' },
  { id: 'first_card', emoji: '🃏', name: '복습 시작',     desc: '첫 복습 카드' },
  { id: 'card_10',    emoji: '🧠', name: '복습왕',        desc: '복습 카드 10개' },
  { id: 'first_spec', emoji: '🏆', name: '스펙 관리',     desc: '첫 스펙 등록' },
  { id: 'h10',        emoji: '⏱', name: '10시간 달성',   desc: '누적 학습 10시간' },
  { id: 'h100',       emoji: '🎓', name: '100시간 달성',  desc: '누적 학습 100시간' },
]

export function computeBadges(
  donePlansCount: number,
  timelineEntries: Pick<TimelineEntry, 'dur'>[],
  cardsCount: number,
  specsCount: number,
): BadgeState[] {
  const totalMin = timelineEntries.reduce((s, e) => s + (e.dur ?? 0), 0)

  const conditions: Record<string, boolean> = {
    first_plan:  donePlansCount >= 1,
    plan_10:     donePlansCount >= 10,
    plan_50:     donePlansCount >= 50,
    first_tl:    timelineEntries.length >= 1,
    tl_10:       timelineEntries.length >= 10,
    first_card:  cardsCount >= 1,
    card_10:     cardsCount >= 10,
    first_spec:  specsCount >= 1,
    h10:         totalMin >= 600,
    h100:        totalMin >= 6000,
  }

  return BADGES_DEF.map(b => ({ ...b, unlocked: conditions[b.id] ?? false }))
}
