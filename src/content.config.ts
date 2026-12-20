import { file, glob, type Loader } from "astro/loaders"
import { z } from "astro/zod"
import { defineCollection } from "astro:content"
import YAML from "yaml"

const NEWS_DATE_PREFIX = /^\d{4}-\d{2}-\d{2}/ // YYYY-MM-DD

const parseIndexedYaml = (text: string) =>
  (YAML.parse(text) as Record<string, unknown>[]).map((item, index) => ({
    id: String(index).padStart(4, "0"), // zero-pad so string-sorted ids keep file order
    ...item,
  }))

const newsLoader = (): Loader => {
  const inner = glob({ base: "./src/content/news", pattern: "**/*.md" })

  return {
    name: "news-loader",
    load: async (ctx) => {
      const upstream = ctx.parseData

      ctx.parseData = (opts) => {
        const match = NEWS_DATE_PREFIX.exec(opts.id)
        const data = { ...opts.data }
        if (match) (data as Record<string, unknown>).date ??= match[0]
        return upstream({ ...opts, data })
      }

      return inner.load(ctx)
    },
  }
}

const news = defineCollection({
  loader: newsLoader(),
  schema: z.object({
    date: z.coerce.date(),
    title: z.string().optional(),
  }),
})

// Blog posts: src/content/blog/YYYY-MM-DD-slug.md. The date comes from the file name
// unless the front matter sets one; the URL is /blog/<slug> (the name without the date).
const blogLoader = (): Loader => {
  const inner = glob({ base: "./src/content/blog", pattern: "**/*.md" })

  return {
    name: "blog-loader",
    load: async (ctx) => {
      const upstream = ctx.parseData

      ctx.parseData = (opts) => {
        const match = NEWS_DATE_PREFIX.exec(opts.id)
        const data = { ...opts.data }
        if (match) (data as Record<string, unknown>).date ??= match[0]
        return upstream({ ...opts, data })
      }

      return inner.load(ctx)
    },
  }
}

const blog = defineCollection({
  loader: blogLoader(),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    // Drafts build only with `bun dev` or SHOW_DRAFTS=1; they never reach the live site.
    draft: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
  }),
})

const bio = defineCollection({
  loader: glob({ base: "./src/content", pattern: "bio.md" }),
})

const teaching = defineCollection({
  loader: file("src/content/teaching.yaml", { parser: parseIndexedYaml }),
  schema: z.object({
    course: z.string(),
    code: z.string(),
    role: z.string(),
    institution: z.string(),
    period: z.string(),
    highlights: z.array(z.string()).optional(),
  }),
})

const research = defineCollection({
  loader: file("src/content/research.yaml", { parser: parseIndexedYaml }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
  }),
})

export const collections = { news, blog, bio, teaching, research }
