'use client'

import useSWR from 'swr'
import type { Spec } from '@/lib/types'

const fetcher = (url: string) => fetch(url).then(r => r.json())

export function useSpecs() {
  const { data, error, isLoading, mutate } = useSWR<Spec[]>('/api/specs', fetcher)

  async function addSpec(spec: Omit<Spec, 'id'>) {
    await fetch('/api/specs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(spec),
    })
    mutate()
  }

  async function deleteSpec(id: string) {
    await fetch(`/api/specs/${id}`, { method: 'DELETE' })
    mutate()
  }

  return {
    specs: data ?? [],
    isLoading,
    error,
    addSpec,
    deleteSpec,
  }
}
