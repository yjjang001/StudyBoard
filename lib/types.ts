export type Category = 'prog' | 'cert' | 'lang' | 'etc'

export interface Plan {
  id: string
  date: string
  title: string
  cat: Category
  dur: number
  done: boolean
}

export interface TimelineEntry {
  id: string
  date: string
  cat: Category
  title: string
  dur: number
  notes: string
}

export interface Card {
  id: string
  cat: Category
  front: string
  back: string
}

export interface Spec {
  id: string
  cat: Category
  date: string
  title: string
  desc: string
}
