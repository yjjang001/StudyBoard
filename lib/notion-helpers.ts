import type { PageObjectResponse } from '@notionhq/client/build/src/api-endpoints'
import type { Card, Category, Plan, Spec, TimelineEntry } from './types'

type Props = PageObjectResponse['properties']

function getTitle(props: Props, key: string): string {
  const p = props[key]
  if (p?.type === 'title') return p.title[0]?.plain_text ?? ''
  return ''
}

function getRichText(props: Props, key: string): string {
  const p = props[key]
  if (p?.type === 'rich_text') return p.rich_text.map((r: { plain_text: string }) => r.plain_text).join('')
  return ''
}

function getDate(props: Props, key: string): string {
  const p = props[key]
  if (p?.type === 'date') return p.date?.start ?? ''
  return ''
}

function getNumber(props: Props, key: string): number {
  const p = props[key]
  if (p?.type === 'number') return p.number ?? 0
  return 0
}

function getCheckbox(props: Props, key: string): boolean {
  const p = props[key]
  if (p?.type === 'checkbox') return p.checkbox
  return false
}

function getSelect(props: Props, key: string): string {
  const p = props[key]
  if (p?.type === 'select') return p.select?.name ?? ''
  return ''
}

export function pageToPlan(page: PageObjectResponse): Plan {
  const p = page.properties
  return {
    id:    page.id,
    title: getTitle(p, 'Title'),
    date:  getDate(p, 'Date'),
    cat:   (getSelect(p, 'Category') || 'etc') as Category,
    dur:   getNumber(p, 'Duration'),
    done:  getCheckbox(p, 'Done'),
  }
}

export function pageToTimeline(page: PageObjectResponse): TimelineEntry {
  const p = page.properties
  return {
    id:    page.id,
    title: getTitle(p, 'Title'),
    date:  getDate(p, 'Date'),
    cat:   (getSelect(p, 'Category') || 'etc') as Category,
    dur:   getNumber(p, 'Duration'),
    notes: getRichText(p, 'Notes'),
  }
}

export function pageToCard(page: PageObjectResponse): Card {
  const p = page.properties
  return {
    id:    page.id,
    front: getTitle(p, 'Front'),
    back:  getRichText(p, 'Back'),
    cat:   (getSelect(p, 'Category') || 'etc') as Category,
  }
}

export function pageToSpec(page: PageObjectResponse): Spec {
  const p = page.properties
  return {
    id:    page.id,
    title: getTitle(p, 'Title'),
    date:  getDate(p, 'Date'),
    cat:   (getSelect(p, 'Category') || 'etc') as Category,
    desc:  getRichText(p, 'Description'),
  }
}
