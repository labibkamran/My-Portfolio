# labibkamran.com

Personal site and blog of Labib Kamran. Next.js 16 (App Router), Tailwind CSS 4, shadcn/ui. Deployed on Google Cloud Run.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Configuration

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public URL used for canonicals, sitemap, RSS, JSON-LD and social cards. Defaults to `https://labibkamran.com`; only set it to override that. |
| `GITHUB_TOKEN` | Optional. Lets `/api/github-stats` include private contributions in the GitHub section. |

Site copy (roles, case studies, skills, experience) lives in `src/lib/data.ts`.

## Writing a blog post

1. Add `content/blog/<slug>.mdx`. The file name becomes the URL: `/blog/<slug>`.
2. Start it with this header:

   ```yaml
   ---
   title: "Post title, under 60 characters"
   description: "One or two sentences for search results and link previews. Under 155 characters."
   date: 2026-12-01            # the day it goes live, never a future date
   updated: 2026-12-20         # optional
   tags: [mcp, go, kubernetes]
   cover: /blog/<slug>/cover.webp   # optional, 1600x900
   coverAlt: "What the cover shows"  # required with cover
   draft: true                 # optional: visible in `npm run dev`, hidden in production
   ---
   ```

3. Write Markdown below it. Code blocks get syntax highlighting (` ```go title="main.go" {2,4-6} `). Put images in `public/blog/<slug>/` as WebP and add them with `<Figure src="/blog/<slug>/chart.webp" alt="..." width="1200" height="600" caption="..." />`. Pass `width` and `height` as strings: MDX strips `{1200}`-style expressions. `<Callout title="Note">...</Callout>` is also available.

Posts follow the site's light and dark theme (text, tables and code blocks; raster images stay as drawn). They are prerendered to static HTML at build time, so search engines and AI crawlers get plain HTML. Each post automatically gets an Open Graph image, BlogPosting JSON-LD, and entries in `/sitemap.xml`, `/rss.xml`, `/llms.txt` and `/llms-full.txt`. After publishing, request indexing in Google Search Console and submit the URL in Bing Webmaster Tools.

## SEO files

| Path | Source |
| --- | --- |
| `/sitemap.xml` | `src/app/sitemap.ts` |
| `/robots.txt` | `src/app/robots.ts` (search and AI crawlers allowed) |
| `/rss.xml` | `src/app/rss.xml/route.ts` |
| `/llms.txt` | `src/app/llms.txt/route.ts` |
| `/llms-full.txt` | `src/app/llms-full.txt/route.ts` (full profile and every post as plain text) |
| Open Graph image | `src/app/opengraph-image.tsx` |
| JSON-LD | `src/lib/json-ld.tsx` (Person + WebSite on every page) |
