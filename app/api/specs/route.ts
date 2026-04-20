import { NextResponse } from 'next/server'
import { notion, DB } from '@/lib/notion'
import { pageToSpec } from '@/lib/notion-helpers'
import type { PageObjectResponse } from '@notionhq/client/build/src/api-endpoints'

export async function GET() {
  const res = await notion.databases.query({
    database_id: DB.specs,
    sorts: [{ property: 'Date', direction: 'descending' }],
  })
  return NextResponse.json(res.results.map(p => pageToSpec(p as PageObjectResponse)))
}

export async function POST(req: Request) {
  const body = await req.json()
  const page = await notion.pages.create({
    parent: { database_id: DB.specs },
    properties: {
      Title:       { title: [{ text: { content: body.title } }] },
      Date:        { date: { start: body.date } },
      Category:    { select: { name: body.cat } },
      Description: { rich_text: [{ text: { content: body.desc ?? '' } }] },
    },
  })
  return NextResponse.json(pageToSpec(page as PageObjectResponse), { status: 201 })
}
