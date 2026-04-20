import { NextResponse } from 'next/server'
import { notion, DB } from '@/lib/notion'
import { pageToPlan } from '@/lib/notion-helpers'
import type { PageObjectResponse } from '@notionhq/client/build/src/api-endpoints'

export async function GET() {
  const today = new Date().toISOString().slice(0, 10)
  const res = await notion.databases.query({
    database_id: DB.plans,
    filter: { property: 'Date', date: { equals: today } },
    sorts: [{ property: 'Done', direction: 'ascending' }],
  })
  return NextResponse.json(res.results.map(p => pageToPlan(p as PageObjectResponse)))
}

export async function POST(req: Request) {
  const body = await req.json()
  const page = await notion.pages.create({
    parent: { database_id: DB.plans },
    properties: {
      Title:    { title: [{ text: { content: body.title } }] },
      Date:     { date: { start: body.date } },
      Category: { select: { name: body.cat } },
      Duration: { number: body.dur },
      Done:     { checkbox: false },
    },
  })
  return NextResponse.json(pageToPlan(page as PageObjectResponse), { status: 201 })
}
