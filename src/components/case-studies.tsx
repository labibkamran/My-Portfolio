"use client";

/*
  Case studies as a zig-zag bento grid on large screens: NAB Eye and
  INSIGHT-AI take two columns on alternating sides, ArenaOS spans the full
  row with its visual beside the text, and the smaller projects share the
  last row. grid-flow-dense backfills the cells beside the wide cards. Each card shows
  its picture from work-visuals.tsx and one line of text; a cursor-follow
  spotlight answers hover. The whole card opens the detail dialog (overview,
  what was built, outcomes, a link to the blog post when there is one, and
  any outside link). Client websites have their own section
  (clients.tsx).
*/
import type { PointerEvent } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { LayoutGrid } from "lucide-react";
import { Section, SectionHeading } from "@/components/section-heading";
import { StatusLamp } from "@/components/status-lamp";
import { workVisuals } from "@/components/work-visuals";
import { cn } from "@/lib/utils";
import { caseStudies, type CaseStudy } from "@/lib/data";

const span: Partial<Record<CaseStudy["id"], string>> = {
  "nab-eye": "md:col-span-2",
  "insight-ai": "md:col-span-2 lg:col-start-2",
  arenaos: "md:col-span-2 lg:col-span-3 lg:flex-row",
  tutoring: "md:col-span-2 lg:col-span-1",
};

/** Full-row cards: the picture sits beside the text on large screens. */
const wideCards = new Set<CaseStudy["id"]>(["arenaos"]);

function track(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
}

function DetailList({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <h3 className="mb-3 text-sm font-medium text-foreground">{label}</h3>
      <ul className="flex list-disc flex-col gap-2 pl-5 text-[15px] leading-relaxed text-muted-foreground marker:text-primary/60">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function CaseStudyCard({ cs }: { cs: CaseStudy }) {
  const Visual = workVisuals[cs.id];
  const wide = wideCards.has(cs.id);
  return (
    <Dialog>
      <article
        onPointerMove={track}
        className={cn(
          "spotlight group relative flex flex-col gap-2 rounded-[20px] border border-border bg-card p-2 transition-colors hover:border-primary/30",
          span[cs.id]
        )}
      >
        <div className={cn(wide && "lg:order-last lg:flex-[1.6]")}>
          <Visual />
        </div>
        <div className={cn("relative flex flex-1 flex-col px-4 pt-3 pb-4", wide && "lg:justify-center lg:px-6")}>
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <span className="text-[13px] text-subtle">{cs.kicker}</span>
            {cs.status && <StatusLamp tone={cs.status.tone} label={cs.status.label} />}
          </div>
          <div className="mt-2 flex items-start justify-between gap-4">
            <h3 className="font-heading text-xl leading-[1.25] font-medium tracking-[-0.01em] text-foreground">{cs.title}</h3>
            <DialogTrigger
              aria-label={`Open the ${cs.title} case study`}
              className="grid size-8 flex-none place-items-center rounded-full border border-border text-muted-foreground transition-colors after:absolute after:inset-0 after:rounded-[20px] group-hover:border-primary/40 group-hover:text-primary focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-ring"
            >
              <Plus className="size-4" strokeWidth={1.5} />
            </DialogTrigger>
          </div>
          <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-muted-foreground">{cs.short}</p>
        </div>
      </article>
      <DialogContent className="max-h-[85vh] max-w-[calc(100%-2rem)] gap-0 overflow-y-auto rounded-[24px] border border-border bg-card p-8 ring-0 sm:max-w-2xl sm:p-10">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="text-[13px] text-subtle">{cs.kicker}</span>
          {cs.status && <StatusLamp tone={cs.status.tone} label={cs.status.label} />}
        </div>
        <DialogTitle className="mt-3 font-heading text-[clamp(24px,3.5vw,32px)] leading-[1.15] font-medium tracking-[-0.015em] text-foreground">
          {cs.title}
        </DialogTitle>
        <DialogDescription className="mt-4 text-base leading-[1.7] text-muted-foreground">{cs.overview}</DialogDescription>
        <div className="mt-8 flex flex-col gap-8">
          <DetailList label="What I built" items={cs.built} />
          <DetailList label="Outcomes" items={cs.outcomes} />
          {(cs.post || cs.link) && (
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              {cs.post && (
                <Link
                  href={cs.post}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80"
                >
                  Read the full write-up
                  <ArrowRight className="size-4" strokeWidth={1.5} />
                </Link>
              )}
              {cs.link && (
                <a
                  href={cs.link.href}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80"
                >
                  {cs.link.label}
                  <ArrowUpRight className="size-4" strokeWidth={1.5} />
                </a>
              )}
            </div>
          )}
          <ul className="flex flex-wrap gap-2 border-t border-border pt-6">
            {cs.stack.map((t) => (
              <li key={t} className="rounded-full border border-border bg-background px-3 py-1 text-[13px] text-muted-foreground">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function CaseStudies() {
  return (
    <Section id="case-studies" label="Selected work">
        <SectionHeading
          icon={LayoutGrid}
          label="Selected work"
          title="Systems I've built"
          description="What each one solved, the number it moved, and what I owned."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-flow-dense lg:grid-cols-3">
          {caseStudies.map((cs) => (
            <CaseStudyCard key={cs.id} cs={cs} />
          ))}
        </div>
    </Section>
  );
}
