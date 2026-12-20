---
title: How to write a post
summary: A template for new posts. It is a draft, so it never appears on the live site.
draft: true
---

This post is a template. Copy this file, rename it, and start writing. A post is a Markdown file in `src/content/blog/`, and its name sets the date and the address:

```
src/content/blog/2027-01-15-why-trust-matters.md  →  kukjinjang.com/blog/why-trust-matters
```

## The header

Every post starts with a short header between two `---` lines:

- `title`: shown on the list and at the top of the post.
- `summary`: one or two sentences for the list, link previews and the RSS feed.
- `draft: true` keeps the post off the live site while you work on it. Delete that line to publish.

## Writing

Use plain Markdown. Paragraphs are separated by a blank line. **Bold**, _italics_, [links](https://tria-lab.org) and `code` work as usual.

> Quotes look like this.

Put images in `public/blog/` and link them as `![description](/blog/figure.png)`.

## Publishing

Push the file to GitHub, then deploy the site on Sevalla. Drafts never go live, so you can push a draft safely.
