/*
  Blog index in three parts: a centered hero over the dot grid (label,
  heading, intro), a "Latest post" band with the newest post as a wide
  featured card, and an "All articles" grid of the older posts (shown once
  there is more than one post). Blog + Breadcrumb JSON-LD for search. While there are no posts the
  page is noindex (and left out of the sitemap) so a thin page never gets
  indexed. The RSS feed is advertised via <link rel="alternate">, not shown.
*/
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, LayoutGrid, PenLine, Sparkles } from "lucide-react";
import { getAllPosts } from "@/lib/posts";
import { site, rssFeed } from "@/lib/data";
import { JsonLd, personId, websiteId } from "@/lib/json-ld";
import { SectionLabel } from "@/components/section-heading";
import { FeaturedPost, PostCard } from "@/components/post-cards";

const description =
  "Notes on tech, AI, business and life by Labib Kamran. I look at every problem three ways: how it's built, what it's worth, and who it changes.";

export async function generateMetadata(): Promise<Metadata> {
  const posts = await getAllPosts();
  return {
    title: { absolute: `${site.name}'s Blog: Engineering, AI and Business` },
    description,
    alternates: { canonical: "/blog", types: rssFeed },
    openGraph: { title: `Blog · ${site.name}`, description, url: "/blog", siteName: site.name, locale: "en_US", type: "website" },
    twitter: { card: "summary_large_image", title: `Blog · ${site.name}`, description },
    ...(posts.length ? {} : { robots: { index: false, follow: true } }),
  };
}

export default async function BlogIndex() {
  const posts = await getAllPosts();
  const [latest, ...rest] = posts;
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Blog",
              "@id": `${site.url}/blog#blog`,
              url: `${site.url}/blog`,
              name: `${site.name}'s blog`,
              description,
              inLanguage: "en",
              isPartOf: { "@id": websiteId },
              author: { "@id": personId },
              blogPost: posts.map((p) => ({
                "@type": "BlogPosting",
                headline: p.title,
                description: p.description,
                url: `${site.url}/blog/${p.slug}`,
                datePublished: p.date,
                ...(p.cover ? { image: `${site.url}${p.cover.src}` } : {}),
                author: { "@id": personId },
              })),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: site.url },
                { "@type": "ListItem", position: 2, name: "Blog", item: `${site.url}/blog` },
              ],
            },
          ],
        }}
      />

      <section className="relative overflow-hidden">
        <div aria-hidden className="dot-grid pointer-events-none absolute inset-0" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-full bg-[radial-gradient(50%_70%_at_50%_0%,rgba(233,180,76,0.12),transparent_70%)]"
        />
        <div className="relative mx-auto flex max-w-[1120px] flex-col items-center px-6 pt-20 pb-20 text-center sm:px-8 sm:pt-28 sm:pb-24">
          <SectionLabel icon={PenLine} label="Writing" />
          <h1 className="mt-6 max-w-[18ch] font-heading text-[clamp(40px,5.8vw,72px)] leading-[1.02] font-medium tracking-[-0.04em] text-foreground">
            Things I&apos;m building and thinking about
          </h1>
          <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-muted-foreground">
            Notes on tech, AI, business and life. I look at every problem three ways: how it&apos;s built, what
            it&apos;s worth, and who it changes.
          </p>
        </div>
      </section>

      {latest ? (
        <>
          <section aria-label="Latest post" className="border-t border-border bg-band">
            <div className="mx-auto max-w-[1120px] px-6 py-16 sm:px-8 sm:py-20">
              <div className="mb-6">
                <SectionLabel icon={Sparkles} label="Latest post" />
              </div>
              <FeaturedPost p={latest} priority />
            </div>
          </section>
          {rest.length > 0 && (
            <section aria-label="All articles" className="border-t border-border">
              <div className="mx-auto max-w-[1120px] px-6 py-16 sm:px-8 sm:py-24">
                <SectionLabel icon={LayoutGrid} label="All articles" />
                <h2 className="mt-5 mb-10 font-heading text-[clamp(28px,4vw,44px)] leading-[1.05] font-medium tracking-[-0.03em] text-foreground">
                  Browse every post
                </h2>
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {rest.map((p) => (
                    <PostCard key={p.slug} p={p} />
                  ))}
                </div>
              </div>
            </section>
          )}
        </>
      ) : (
        <section aria-label="Posts" className="border-t border-border bg-band">
          <div className="mx-auto max-w-[1120px] px-6 py-16 sm:px-8 sm:py-24">
            <div className="relative overflow-hidden rounded-[24px] border border-border bg-card px-6 py-16 text-center sm:py-20">
              <div aria-hidden className="dot-grid absolute inset-0" />
              <div className="relative">
                <span className="mx-auto grid size-12 place-items-center rounded-[14px] bg-primary/10 text-primary">
                  <PenLine className="size-5" strokeWidth={1.5} />
                </span>
                <h2 className="mt-6 font-heading text-2xl font-medium text-foreground">The first post is on its way</h2>
                <p className="mx-auto mt-3 max-w-[44ch] text-muted-foreground">
                  Write-ups on the systems I ship, with the numbers behind them.
                </p>
                <Link
                  href="/#case-studies"
                  className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80"
                >
                  Meanwhile, see the work
                  <ArrowUpRight className="size-4" strokeWidth={1.5} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
