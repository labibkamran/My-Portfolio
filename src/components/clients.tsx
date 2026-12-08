/*
  Clients: live websites built for businesses abroad. Each card is a browser
  window (title bar with the domain, then a homepage screenshot from
  public/clients/) above the business name, a kind chip, one line on what
  the site does, and where the client is. The whole card opens the live site
  in a new tab. On desktop the first two cards run wide and the rest sit
  three to a row; screenshots are lazy-loaded 1200x600 WebP.
*/
import { ArrowUpRight, Globe, MapPin } from "lucide-react";
import { Section, SectionHeading } from "@/components/section-heading";
import { cn } from "@/lib/utils";
import { clientSites, type ClientSite } from "@/lib/data";

function ClientCard({ c, wide }: { c: ClientSite; wide: boolean }) {
  return (
    <li className={cn(wide ? "lg:col-span-3" : "lg:col-span-2", "md:last:odd:col-span-2")}>
      <a
        href={c.href}
        target="_blank"
        rel="noopener"
        className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-border bg-card transition-colors hover:border-primary/40"
      >
        <div className="flex h-10 items-center gap-3 border-b border-border bg-secondary px-4">
          <span aria-hidden className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-[#e5484d]/70" />
            <span className="size-2.5 rounded-full bg-primary/70" />
            <span className="size-2.5 rounded-full bg-positive/70" />
          </span>
          <span className="mx-auto max-w-[70%] truncate rounded-full bg-background/70 px-3 py-0.5 font-mono text-[11px] text-muted-foreground">
            {c.domain}
          </span>
          <ArrowUpRight
            aria-hidden
            className="size-4 text-subtle transition-colors group-hover:text-primary"
            strokeWidth={1.5}
          />
        </div>
        <div className="overflow-hidden border-b border-border">
          {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP from public/ */}
          <img
            src={c.image}
            alt={`Homepage of ${c.domain}`}
            width={1200}
            height={600}
            loading="lazy"
            decoding="async"
            className="aspect-[2/1] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </div>
        <div className="flex flex-1 flex-col p-6">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <h3 className="font-heading text-lg leading-snug font-medium text-foreground transition-colors group-hover:text-primary">
              {c.name}
            </h3>
            <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-xs text-primary">
              {c.kind}
            </span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.what}</p>
          <div className="mt-auto flex items-center justify-between gap-4 pt-5 text-[13px]">
            <span className="inline-flex items-center gap-1.5 text-subtle">
              <MapPin className="size-3.5" strokeWidth={1.5} aria-hidden />
              {c.region}
            </span>
            <span className="inline-flex items-center gap-1 font-medium text-foreground transition-colors group-hover:text-primary">
              Visit site
              <ArrowUpRight className="size-4" strokeWidth={1.5} aria-hidden />
              <span className="sr-only">(opens in a new tab)</span>
            </span>
          </div>
        </div>
      </a>
    </li>
  );
}

export function Clients() {
  return (
    <Section id="clients" label="Clients" band>
      <SectionHeading
        icon={Globe}
        label="Clients"
        title="Websites I've built for clients"
        description="Live sites I built and shipped for businesses in Canada, the US and Dubai."
      />
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
        {clientSites.map((c, i) => (
          <ClientCard key={c.href} c={c} wide={i < 2} />
        ))}
      </ul>
    </Section>
  );
}
