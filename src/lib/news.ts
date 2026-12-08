import { getCollection, render } from "astro:content"

export const HOME_NEWS_LIMIT = 5

export const newsDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "2-digit",
  year: "numeric",
  timeZone: "UTC",
})

/** All news entries, newest first, with their rendered Markdown. */
export async function getNewsItems(limit?: number) {
  const entries = (await getCollection("news")).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime(),
  )
  const selected = limit === undefined ? entries : entries.slice(0, limit)
  return Promise.all(
    selected.map(async (entry) => {
      const { Content } = await render(entry)
      return { entry, Content }
    }),
  )
}

export async function getNewsCount() {
  return (await getCollection("news")).length
}
