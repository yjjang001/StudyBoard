import { NextResponse } from 'next/server'
import { notion, DB } from '@/lib/notion'
import { pageToTimeline } from '@/lib/notion-helpers'
import type { PageObjectResponse } from '@notionhq/client/build/src/api-endpoints'

export async function GET() {
  const res = await notion.databases.query({
    database_id: DB.timeline,
    sorts: [{ property: 'Date', direction: 'descending' }],
  })
  return NextResponse.json(res.results.map(p => pageToTimeline(p as PageObjectResponse)))
}

export async function POST(req: Request) {
  const body = await req.json()
  const page = await notion.pages.create({
    parent: { database_id: DB.timeline },
    properties: {
      Title:    { title: [{ text: { content: body.title } }] },
      Date:     { date: { start: body.date } },
      Category: { select: { name: body.cat } },
      Duration: { number: body.dur },
      Notes:    { rich_text: [{ text: { content: body.notes ?? '' } }] },
    },
  })
  return NextResponse.json(pageToTimeline(page as PageObjectResponse), { status: 201 })
}
