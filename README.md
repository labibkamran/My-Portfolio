<p align="center">
  <a href="https://labibkamran.com">
    <img src=".github/assets/readme-banner.png" alt="labibkamran.com: personal site and blog of Labib Kamran, DevOps and full-stack engineer. Content in MDX, built with next build to static HTML, shipped as a container to Google Cloud Run." width="100%">
  </a>
</p>

<p align="center">
  <a href="https://labibkamran.com"><img src="https://img.shields.io/badge/live-labibkamran.com-e9b44c?style=flat-square&labelColor=171b21" alt="Live at labibkamran.com"></a>
  <img src="https://img.shields.io/badge/Next.js-16-1e232b?style=flat-square&logo=nextdotjs&logoColor=e9b44c&labelColor=0f1216" alt="Next.js 16">
  <img src="https://img.shields.io/badge/React-19-1e232b?style=flat-square&logo=react&logoColor=e9b44c&labelColor=0f1216" alt="React 19">
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-1e232b?style=flat-square&logo=tailwindcss&logoColor=e9b44c&labelColor=0f1216" alt="Tailwind CSS 4">
  <img src="https://img.shields.io/badge/TypeScript-5-1e232b?style=flat-square&logo=typescript&logoColor=e9b44c&labelColor=0f1216" alt="TypeScript 5">
  <img src="https://img.shields.io/badge/MDX-blog-1e232b?style=flat-square&logo=mdx&logoColor=e9b44c&labelColor=0f1216" alt="MDX blog">
  <img src="https://img.shields.io/badge/Cloud_Run-deployed-1e232b?style=flat-square&logo=googlecloud&logoColor=e9b44c&labelColor=0f1216" alt="Deployed on Google Cloud Run">
</p>

<p align="center">
  <a href="https://labibkamran.com"><b>Website</b></a>
  &nbsp;·&nbsp;
  <a href="https://labibkamran.com/blog"><b>Blog</b></a>
  &nbsp;·&nbsp;
  <a href="https://www.linkedin.com/in/labibkamran/"><b>LinkedIn</b></a>
  &nbsp;·&nbsp;
  <a href="https://x.com/LabibKamra6962"><b>X</b></a>
  &nbsp;·&nbsp;
  <a href="https://labibkamran.com/rss.xml"><b>RSS</b></a>
</p>

<br>

Personal site and blog of Labib Kamran. Next.js 16 (App Router), Tailwind CSS 4, shadcn/ui. Deployed on Google Cloud Run.

## Run it locally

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

## Project layout

```text
content/blog/          MDX posts, one file per post
public/blog/<slug>/    post images (WebP)
src/app/               routes, metadata, SEO files and generated images
src/components/        page sections (hero, case studies, experience, blog cards)
src/lib/data.ts        all site copy
src/lib/posts.ts       MDX loading and front matter
src/app/globals.css    theme tokens for light and dark
```

## Theme

The site has a light theme (warm paper, deep amber) and a dark theme (warm near-black, signal amber). Both are defined as CSS variables in `src/app/globals.css`; the dark theme is the `.dark` class on `<html>`. This README, its banner and the site's Open Graph card use the dark palette.

| | Token | Dark | Light | Used for |
| --- | --- | --- | --- | --- |
| <img src="https://img.shields.io/badge/%20-%20-0f1216?style=flat-square" alt=""> | `--background` | `#0f1216` | `#f6f4ef` | Page background |
| <img src="https://img.shields.io/badge/%20-%20-171b21?style=flat-square" alt=""> | `--card` | `#171b21` | `#ffffff` | Cards, panels |
| <img src="https://img.shields.io/badge/%20-%20-ece9e3?style=flat-square" alt=""> | `--foreground` | `#ece9e3` | `#16191e` | Body text, headings |
| <img src="https://img.shields.io/badge/%20-%20-9aa1ac?style=flat-square" alt=""> | `--muted-foreground` | `#9aa1ac` | `#4f5561` | Secondary text |
| <img src="https://img.shields.io/badge/%20-%20-e9b44c?style=flat-square" alt=""> | `--primary` | `#e9b44c` | `#8f5806` | Actions and key figures |
| <img src="https://img.shields.io/badge/%20-%20-4cc38a?style=flat-square" alt=""> | `--positive` | `#4cc38a` | `#15803d` | "Live" status lamp |
| <img src="https://img.shields.io/badge/%20-%20-f07a3a?style=flat-square" alt=""> | `--ember` | `#f07a3a` | `#f07a3a` | Glows inside visuals |
| <img src="https://img.shields.io/badge/%20-%20-5f9fe0?style=flat-square" alt=""> | `--steel` | `#5f9fe0` | `#5f9fe0` | Diagrams inside visuals |

Type: Space Grotesk for headings, Manrope for body text, JetBrains Mono for labels and code.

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

<br>

<p align="center">
  <sub>Built and run by <a href="https://labibkamran.com">Labib Kamran</a> · Islamabad, Pakistan</sub>
</p>
