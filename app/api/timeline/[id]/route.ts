import { NextResponse } from 'next/server'
import { notion } from '@/lib/notion'

export async function DELETE(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  await notion.pages.update({ page_id: id, archived: true })
  return NextResponse.json({ ok: true })
}
