'use client'

import useSWR from 'swr'
import type { TimelineEntry } from '@/lib/types'

const fetcher = (url: string) => fetch(url).then(r => r.json())

export function useTimeline() {
  const { data, error, isLoading, mutate } = useSWR<TimelineEntry[]>('/api/timeline', fetcher)

  async function addEntry(entry: Omit<TimelineEntry, 'id'>) {
    await fetch('/api/timeline', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(entry),
    })
    mutate()
  }

  async function deleteEntry(id: string) {
    await fetch(`/api/timeline/${id}`, { method: 'DELETE' })
    mutate()
  }

  return {
    entries: data ?? [],
    isLoading,
    error,
    addEntry,
    deleteEntry,
  }
}
