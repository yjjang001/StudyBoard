'use client'

import useSWR from 'swr'
import type { Card } from '@/lib/types'

const fetcher = (url: string) => fetch(url).then(r => r.json())

export function useCards() {
  const { data, error, isLoading, mutate } = useSWR<Card[]>('/api/cards', fetcher)

  async function addCard(card: Omit<Card, 'id'>) {
    await fetch('/api/cards', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(card),
    })
    mutate()
  }

  async function deleteCard(id: string) {
    await fetch(`/api/cards/${id}`, { method: 'DELETE' })
    mutate()
  }

  return {
    cards: data ?? [],
    isLoading,
    error,
    addCard,
    deleteCard,
  }
}
