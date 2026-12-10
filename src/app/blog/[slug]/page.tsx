/*
  A single post: a 680px reading column (header, cover, article, author box),
  a quiet table of contents in the right margin on wide screens, and
  BlogPosting + Breadcrumb JSON-LD. All colors are theme tokens (article
  text via .prose in globals.css), so posts follow light and dark mode.
  Titles that would pass 60 characters with the " · Labib Kamran" suffix
  are used on their own so search results don't truncate them.
*/
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/logo";
import { getAllPosts, getPost } from "@/lib/posts";
import { formatDate } from "@/lib/format";
import { site, rssFeed } from "@/lib/data";
import { JsonLd, personId } from "@/lib/json-ld";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getAllPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { meta } = await getPost(slug);
  return {
    title: `${meta.title} · ${site.name}`.length > 60 ? { absolute: meta.title } : meta.title,
    description: meta.description,
    keywords: meta.tags,
    alternates: { canonical: `/blog/${slug}`, types: rssFeed },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: `/blog/${slug}`,
      siteName: site.name,
      type: "article",
      publishedTime: meta.date,
      modifiedTime: meta.updated ?? meta.date,
      authors: [site.url],
      tags: meta.tags,
    },
    twitter: { card: "summary_large_image", title: meta.title, description: meta.description },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const { meta, content, headings } = await getPost(slug);
  const url = `${site.url}/blog/${slug}`;

  return (
    <div className="mx-auto max-w-[1120px] px-6 pt-14 pb-24 sm:px-8">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BlogPosting",
              "@id": `${url}#article`,
              mainEntityOfPage: url,
              url,
              headline: meta.title,
              description: meta.description,
              image: meta.cover ? `${site.url}${meta.cover.src}` : `${url}/opengraph-image`,
              datePublished: meta.date,
              dateModified: meta.updated ?? meta.date,
              keywords: meta.tags.join(", "),
              inLanguage: "en",
              author: { "@id": personId },
              publisher: { "@id": personId },
              isPartOf: { "@id": `${site.url}/blog#blog` },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: site.url },
                { "@type": "ListItem", position: 2, name: "Blog", item: `${site.url}/blog` },
                { "@type": "ListItem", position: 3, name: meta.title, item: url },
              ],
            },
          ],
        }}
      />

      <div className="grid grid-cols-[minmax(0,1fr)] justify-center gap-16 xl:grid-cols-[minmax(0,680px)_200px]">
        <div className="mx-auto w-full max-w-[680px] min-w-0">
          <nav aria-label="Breadcrumb" className="text-sm">
            <Link href="/blog" className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground">
              <ArrowLeft className="size-4" strokeWidth={1.5} />
              All posts
            </Link>
          </nav>

          <header className="mt-10">
            <p className="flex flex-wrap items-center gap-x-2.5 font-mono text-xs text-subtle">
              <time dateTime={meta.date}>{formatDate(meta.date)}</time>
              {meta.updated && (
                <>
                  <span aria-hidden>·</span>
                  <span>
                    Updated <time dateTime={meta.updated}>{formatDate(meta.updated)}</time>
                  </span>
                </>
              )}
              <span aria-hidden>·</span>
              <span>{meta.readingMinutes} min read</span>
            </p>
            <h1 className="mt-4 font-heading text-[clamp(32px,5vw,48px)] leading-[1.06] font-medium tracking-[-0.03em] text-foreground">
              {meta.title}
            </h1>
            <p className="mt-4 text-[19px] leading-[1.6] text-muted-foreground">{meta.description}</p>
            <div className="mt-6 flex items-center gap-3">
              <Logo className="h-7" />
              <p className="text-sm leading-snug">
                <Link href="/" className="font-medium text-foreground hover:text-primary">
                  {site.name}
                </Link>
                <span className="block text-subtle">{site.role}</span>
              </p>
            </div>
          </header>

          {meta.cover && (
            // eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP from public/, no runtime optimizer needed
            <img
              src={meta.cover.src}
              alt={meta.cover.alt}
              width={1600}
              height={900}
              fetchPriority="high"
              className="mt-10 aspect-video w-full rounded-2xl border border-border object-cover"
            />
          )}

          <article className="prose prose-lg mt-12 max-w-none prose-headings:font-heading prose-headings:font-medium prose-headings:tracking-[-0.015em] prose-headings:scroll-mt-24 prose-h2:mt-16 prose-h2:mb-5 prose-h2:text-[28px] prose-h3:text-[21px] prose-p:text-foreground/[0.86] prose-li:text-foreground/[0.86] prose-a:underline-offset-4 prose-a:no-underline hover:prose-a:underline prose-headings:prose-a:text-foreground prose-code:rounded-md prose-code:bg-secondary prose-code:px-1.5 prose-code:py-0.5 prose-code:font-normal prose-code:text-[0.86em] prose-code:before:content-none prose-code:after:content-none prose-pre:bg-transparent prose-pre:p-0 prose-blockquote:font-normal prose-blockquote:not-italic">
            {content}
          </article>

          <section aria-label="About the author" className="mt-20 rounded-[24px] border border-border bg-card p-7">
            <div className="flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized 640px WebP from public/ */}
              <img
                src={site.photo}
                alt={`${site.name}, ${site.role}`}
                width={64}
                height={64}
                loading="lazy"
                className="size-16 flex-none rounded-full border border-border object-cover"
              />
              <div>
                <p className="text-sm text-subtle">Written by</p>
                <p className="mt-0.5 font-heading text-xl font-medium text-foreground">{site.name}</p>
              </div>
            </div>
            <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{site.description}</p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {[
                { href: site.linkedin, label: "LinkedIn" },
                { href: site.github, label: "GitHub" },
                { href: site.x, label: "X" },
              ].map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
                >
                  {l.label}
                  <ArrowUpRight className="size-4 text-subtle" strokeWidth={1.5} />
                </a>
              ))}
              <Link href="/blog" className="text-primary hover:text-primary/80">
                More posts
              </Link>
            </div>
          </section>
        </div>

        {headings.length > 1 && (
          <aside aria-label="On this page" className="hidden xl:block">
            <div className="sticky top-28">
              <p className="mb-3 text-sm font-medium text-foreground">On this page</p>
              <ul className="flex flex-col gap-2.5 border-l border-border text-[13.5px] leading-snug">
                {headings.map((h) => (
                  <li key={h.id}>
                    <a
                      href={`#${h.id}`}
                      className="-ml-px block border-l border-transparent pl-4 text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
                    >
                      {h.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
