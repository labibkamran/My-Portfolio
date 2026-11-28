/*
  Post cards shared by /blog and the home page's Writing section.
  FeaturedPost: the latest post as one wide card, cover flush on the left
  and category chip, title, description, byline and "Read article" on the
  right. PostCard: grid card with the cover on top (category chip over it),
  title, two-line description, then a divider and the byline. The whole card
  links to the post; covers are pre-sized WebP from public/, loaded eagerly
  only when the card is above the fold (priority). On wide screens the
  featured cover is never cropped: it sits whole on a #0e1216 panel, the
  background the post covers are drawn on, so the two blend.
*/
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { site } from "@/lib/data";
import type { PostMeta } from "@/lib/posts";

const category = (p: PostMeta) => p.category ?? p.tags[0];

function Chip({ label, onImage }: { label: string; onImage?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center rounded-full border px-3 py-1 text-xs font-medium",
        onImage
          ? "border-white/15 bg-black/55 text-white backdrop-blur-md"
          : "border-primary/30 bg-primary/10 text-primary"
      )}
    >
      {label}
    </span>
  );
}

function Byline({ p }: { p: PostMeta }) {
  return (
    <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-muted-foreground">
      <span className="font-medium text-foreground">{site.name}</span>
      <span aria-hidden className="text-subtle">·</span>
      <span className="inline-flex items-center gap-1.5">
        <CalendarDays className="size-3.5 text-subtle" strokeWidth={1.5} />
        <time dateTime={p.date}>{formatDate(p.date)}</time>
      </span>
      <span aria-hidden className="text-subtle">·</span>
      <span>{p.readingMinutes} min read</span>
    </p>
  );
}

function Cover({ p, className, priority }: { p: PostMeta; className?: string; priority?: boolean }) {
  if (!p.cover) return <div aria-hidden className={cn("dot-grid bg-secondary", className)} />;
  return (
    // eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP from public/
    <img
      src={p.cover.src}
      alt=""
      width={1600}
      height={900}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      className={cn("w-full object-cover", className)}
    />
  );
}

export function FeaturedPost({ p, priority }: { p: PostMeta; priority?: boolean }) {
  return (
    <article className="group relative grid overflow-hidden rounded-[24px] border border-border bg-card transition-colors hover:border-primary/40 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
      <Cover p={p} priority={priority} className="aspect-video h-full bg-[#0e1216] lg:aspect-auto lg:object-contain" />
      <div className="flex flex-col justify-center gap-4 p-7 sm:p-10">
        <Chip label={category(p)} />
        <h2 className="font-heading text-[clamp(26px,2.8vw,36px)] leading-[1.12] font-medium tracking-[-0.025em] text-foreground transition-colors group-hover:text-primary">
          <Link href={`/blog/${p.slug}`} className="after:absolute after:inset-0">
            {p.title}
          </Link>
        </h2>
        <p className="max-w-[52ch] text-[16px] leading-relaxed text-muted-foreground">{p.description}</p>
        <Byline p={p} />
        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary">
          Read article
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.5} />
        </span>
      </div>
    </article>
  );
}

export function PostCard({ p }: { p: PostMeta }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-[20px] border border-border bg-card transition-colors hover:border-primary/40">
      <div className="relative">
        <Cover p={p} className="aspect-video" />
        <span className="absolute top-4 left-4">
          <Chip label={category(p)} onImage />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-heading text-lg leading-snug font-medium text-foreground transition-colors group-hover:text-primary">
          <Link href={`/blog/${p.slug}`} className="after:absolute after:inset-0">
            {p.title}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
        <div className="mt-auto pt-6">
          <div className="border-t border-border pt-4">
            <Byline p={p} />
          </div>
        </div>
      </div>
    </article>
  );
}
