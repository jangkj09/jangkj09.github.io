import { getPosts, postUrl } from "../lib/blog"
import { getConfig, fullName } from "../lib/config"
import type { APIRoute } from "astro"

const escape = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")

export const GET: APIRoute = async ({ site }) => {
  const name = fullName(getConfig())
  const base = site ?? new URL("https://kukjinjang.com")
  const items = (await getPosts())
    .filter((post) => !post.data.draft)
    .map((post) => {
      const link = new URL(postUrl(post), base).href
      return `    <item>
      <title>${escape(post.data.title)}</title>
      <link>${link}</link>
      <guid>${link}</guid>
      <pubDate>${post.data.date.toUTCString()}</pubDate>
      <description>${escape(post.data.summary)}</description>
    </item>`
    })
    .join("\n")

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escape(name)}: Blog</title>
    <link>${new URL("/blog", base).href}</link>
    <description>${escape(`Writing by ${name}.`)}</description>
    <language>en</language>
${items}
  </channel>
</rss>
`
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } })
}
