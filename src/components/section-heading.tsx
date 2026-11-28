/*
  Section scaffolding shared by every block below the hero.
  Section: a full-width band with a hairline top edge; `band` alternates the
  surface tone so each section reads as its own block. One vertical rhythm
  (96px, 128px from sm) and one content width for all.
  SectionLabel: the icon chip naming the section.
  SectionHeading: label chip, large heading, optional one-line description.
*/
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function Section({
  id,
  label,
  band,
  children,
}: {
  id: string;
  label: string;
  band?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-label={label} className={cn("border-t border-border", band && "bg-band")}>
      <div className="mx-auto max-w-[1120px] px-6 py-24 sm:px-8 sm:py-32">{children}</div>
    </section>
  );
}

export function SectionLabel({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-[13px] text-muted-foreground">
      <Icon className="size-3.5 text-primary" strokeWidth={1.75} />
      {label}
    </span>
  );
}

export function SectionHeading({
  icon,
  label,
  title,
  description,
  className,
}: {
  icon: LucideIcon;
  label: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div className={cn("mb-12 sm:mb-16", className)}>
      <SectionLabel icon={icon} label={label} />
      <div className="mt-5 flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-12">
        <h2 className="max-w-[18ch] font-heading text-[clamp(32px,4.6vw,56px)] leading-[1.02] font-medium tracking-[-0.035em] text-foreground">
          {title}
        </h2>
        {description && (
          <p className="max-w-[26rem] text-base leading-relaxed text-muted-foreground md:text-right">{description}</p>
        )}
      </div>
    </div>
  );
}
