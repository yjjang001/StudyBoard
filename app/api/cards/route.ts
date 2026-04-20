import { NextResponse } from 'next/server'
import { notion, DB } from '@/lib/notion'
import { pageToCard } from '@/lib/notion-helpers'
import type { PageObjectResponse } from '@notionhq/client/build/src/api-endpoints'

export async function GET() {
  const res = await notion.databases.query({
    database_id: DB.cards,
    sorts: [{ timestamp: 'created_time', direction: 'descending' }],
  })
  return NextResponse.json(res.results.map(p => pageToCard(p as PageObjectResponse)))
}

export async function POST(req: Request) {
  const body = await req.json()
  const page = await notion.pages.create({
    parent: { database_id: DB.cards },
    properties: {
      Front:    { title: [{ text: { content: body.front } }] },
      Back:     { rich_text: [{ text: { content: body.back } }] },
      Category: { select: { name: body.cat } },
    },
  })
  return NextResponse.json(pageToCard(page as PageObjectResponse), { status: 201 })
}
