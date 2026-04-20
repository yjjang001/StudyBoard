'use client'

import useSWR from 'swr'
import type { Plan } from '@/lib/types'

const fetcher = (url: string) => fetch(url).then(r => r.json())

export function usePlans() {
  const { data, error, isLoading, mutate } = useSWR<Plan[]>('/api/plans', fetcher)

  async function addPlan(plan: Omit<Plan, 'id' | 'done'>) {
    await fetch('/api/plans', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(plan),
    })
    mutate()
  }

  async function togglePlan(id: string, done: boolean) {
    await fetch(`/api/plans/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ done }),
    })
    mutate()
  }

  async function deletePlan(id: string) {
    await fetch(`/api/plans/${id}`, { method: 'DELETE' })
    mutate()
  }

  return {
    plans: data ?? [],
    isLoading,
    error,
    addPlan,
    togglePlan,
    deletePlan,
  }
}
