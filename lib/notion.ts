import { Client } from '@notionhq/client'

export const notion = new Client({ auth: process.env.NOTION_TOKEN ?? '' })

export const DB = {
  plans:    process.env.NOTION_PLANS_DB!,
  timeline: process.env.NOTION_TIMELINE_DB!,
  cards:    process.env.NOTION_CARDS_DB!,
  specs:    process.env.NOTION_SPECS_DB!,
}
