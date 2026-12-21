/*
  Clients on the home page: three client sites in one row (homeClients in
  data.ts: New Galaxy Furniture, Bridgewater, Fix Cheetah); /websites shows the full
  set. Each card is a browser window (title bar with the domain, then a
  homepage screenshot from public/clients/) above the business name, a kind
  chip, one line on what the site does, and where the client is; the whole
  card opens the live site in a new tab. Screenshots are lazy-loaded
  1200x600 WebP. A banner under the row sends business owners to /websites.
*/
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Globe, MapPin } from "lucide-react";
import { Section, SectionHeading } from "@/components/section-heading";
import { homeClients, type ClientSite } from "@/lib/data";

function ClientCard({ c }: { c: ClientSite }) {
  return (
    <li>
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
    <Section id="clients" label="Clients">
      <SectionHeading
        icon={Globe}
        label="Clients"
        title="Websites, social media and ads for clients"
        description="I build the site, then help bring people to it. Clients in Pakistan, Dubai, Canada and the US."
      />
      <ul className="grid gap-5 md:grid-cols-3">
        {homeClients.map((c) => (
          <ClientCard key={c.href} c={c} />
        ))}
      </ul>
      <Link
        href="/websites"
        className="group mt-8 flex flex-col gap-4 rounded-[20px] border border-primary/30 bg-primary/[0.06] px-6 py-5 transition-colors hover:border-primary/60 sm:flex-row sm:items-center sm:justify-between"
      >
        <span>
          <span className="block font-heading text-lg font-medium text-foreground">Want more customers online?</span>
          <span className="mt-1 block text-sm text-muted-foreground">Website, Instagram and Meta ads, handled by one person.</span>
        </span>
        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary">
          See what I handle
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.5} />
        </span>
      </Link>
    </Section>
  );
}
