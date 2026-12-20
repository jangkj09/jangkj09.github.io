import { getCollection, type CollectionEntry } from "astro:content"

export type Post = CollectionEntry<"blog">

const DATE_PREFIX = /^\d{4}-\d{2}-\d{2}-/

// Drafts show in `bun dev` and in preview builds made with SHOW_DRAFTS=1, never in a normal build.
const showDrafts = import.meta.env.DEV || process.env.SHOW_DRAFTS === "1"

export const postDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
})

/** URL slug: the file name without its date prefix. */
export const postSlug = (post: Post) => post.id.replace(DATE_PREFIX, "")

export const postUrl = (post: Post) => `/blog/${postSlug(post)}/`

/** Published posts (plus drafts when previewing), newest first. */
export async function getPosts() {
  return (await getCollection("blog", ({ data }) => showDrafts || !data.draft)).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime(),
  )
}

/** Rough reading time at 230 words a minute. */
export function readingMinutes(post: Post) {
  const words = (post.body ?? "").trim().split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 230))
}
