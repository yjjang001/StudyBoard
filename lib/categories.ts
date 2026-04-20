import type { Category } from './types'

export const CAT: Record<Category, { label: string; emoji: string; cls: string }> = {
  prog: { label: '프로그래밍', emoji: '💻', cls: 'cat-prog' },
  cert: { label: '자격증',    emoji: '📜', cls: 'cat-cert' },
  lang: { label: '어학',      emoji: '🌍', cls: 'cat-lang' },
  etc:  { label: '기타',      emoji: '📌', cls: 'cat-etc'  },
}

export const CAT_KEYS = Object.keys(CAT) as Category[]

export const CAT_COLORS: Record<Category, string> = {
  prog: '#6366f1',
  cert: '#d97706',
  lang: '#0d9488',
  etc:  '#64748b',
}
