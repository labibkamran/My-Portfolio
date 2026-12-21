/*
  /websites: the sales page for small and medium business owners. One
  scroll from what I handle (website, social media, Meta ads) to a WhatsApp
  chat or a quote request: hero with a laptop and phone showing real client
  sites, proof bar, the three pillars and six website types, clients whose
  site and marketing I handled (large cards), other client sites, why work
  with me, the four-step process, pricing (each service alone, then
  combinations, then website sizes), FAQ, and the quote section, with a
  WhatsApp button fixed on every screen.
  Copy, prices and terms live in src/lib/websites.ts. Its own slim header
  and footer keep business owners on this page instead of the engineering
  portfolio. ProfessionalService, Breadcrumb and FAQPage JSON-LD (the FAQ
  mirrors the visible questions) for search and AI answers.
*/
import type { Metadata } from "next";
import Link from "next/link";
import { siInstagram } from "simple-icons";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  Check,
  Gauge,
  Globe,
  HelpCircle,
  ListChecks,
  Mail,
  Megaphone,
  Plus,
  Receipt,
  Share2,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Tag,
  Target,
  TrendingUp,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import { Section, SectionHeading, SectionLabel } from "@/components/section-heading";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { WhatsAppButton, WhatsAppGlyph } from "@/components/websites/whatsapp-button";
import { FloatingWhatsApp } from "@/components/websites/floating-whatsapp";
import { PlanLink } from "@/components/websites/plan-link";
import { QuoteForm } from "@/components/websites/quote-form";
import { TrackedLink } from "@/components/websites/tracked-link";
import { JsonLd, personId } from "@/lib/json-ld";
import { cn } from "@/lib/utils";
import { site } from "@/lib/data";
import {
  businessEmail,
  carePlan,
  comboPlans,
  faqs,
  growthWork,
  hero,
  pillars,
  proof,
  singlePlans,
  services,
  steps,
  waLink,
  websiteSizes,
  whatsappNumber,
  why,
  work,
  type Pillar,
  type Plan,
  type Service,
  type Work,
} from "@/lib/websites";

const title = "Websites, Meta Ads & Social Media for Business | Labib Kamran";
const description =
  "I build your website, run your Instagram and set up Meta ads that bring sales. One person for all of it. Clients in Pakistan, Dubai, Canada and the US.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/websites" },
  openGraph: { title, description, url: "/websites", type: "website", siteName: site.name },
  twitter: { card: "summary_large_image", title, description },
};

const serviceIcon: Record<Service["icon"], LucideIcon> = {
  globe: Globe,
  calendar: CalendarCheck,
  cart: ShoppingCart,
  target: Target,
  gauge: Gauge,
  shield: ShieldCheck,
};
const pillarIcon: Record<Pillar["icon"], LucideIcon> = {
  globe: Globe,
  social: Share2,
  ads: Megaphone,
};
const whyIcon: Record<(typeof why)[number]["icon"], LucideIcon> = {
  user: UserRound,
  target: Target,
  receipt: Receipt,
  shield: ShieldCheck,
};

const secondary =
  "inline-flex h-12 items-center justify-center gap-2 rounded-[10px] border border-border bg-secondary px-5 text-[15px] font-medium text-foreground transition-[background-color,transform] hover:bg-foreground/[0.06] active:scale-[0.98]";

function Header() {
  const links = [
    { href: "#services", label: "Services" },
    { href: "#work", label: "Work" },
    { href: "#pricing", label: "Pricing" },
    { href: "#faq", label: "FAQ" },
  ];
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl backdrop-saturate-150">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-[1120px] items-center justify-between gap-4 px-6 sm:px-8">
        <Link href="/websites" className="flex items-center gap-3">
          <Logo className="h-7" />
          <span className="flex flex-col leading-tight">
            <span className="font-heading text-[15px] font-medium text-foreground">{site.name}</span>
            <span className="hidden text-xs text-subtle sm:block">Websites, social and ads</span>
          </span>
        </Link>
        <ul className="hidden items-center gap-1 rounded-full border border-border bg-card/70 p-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="block rounded-full px-4 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <WhatsAppButton placement="header" className="h-9 rounded-full px-4 text-sm">
            <span className="hidden sm:inline">Chat on WhatsApp</span>
            <span className="sm:hidden">Chat</span>
          </WhatsAppButton>
        </div>
      </nav>
    </header>
  );
}

function DeviceMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[560px] pb-10 lg:mx-0">
      <div aria-hidden className="pointer-events-none absolute -inset-10 -z-10 bg-[radial-gradient(50%_55%_at_55%_45%,rgba(233,180,76,0.16),transparent_70%)] blur-2xl" />
      <div className="rounded-t-[16px] border border-b-0 border-foreground/15 bg-[#14181e] p-2 pb-0 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)]">
        <div className="flex h-6 items-center gap-1.5 px-2">
          <span className="size-2 rounded-full bg-[#e5484d]/70" />
          <span className="size-2 rounded-full bg-[#e9b44c]/70" />
          <span className="size-2 rounded-full bg-[#4cc38a]/70" />
          <span className="ml-3 truncate font-mono text-[10px] text-white/50">newgalaxyfurnitures.com</span>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP from public/ */}
        <img
          src="/clients/newgalaxy.webp"
          alt="newgalaxyfurnitures.com online furniture store on a laptop"
          width={1200}
          height={600}
          className="aspect-[2/1] w-full rounded-t-[6px] object-cover object-top"
        />
      </div>
      <div aria-hidden className="mx-[-4%] h-3 rounded-b-[12px] border border-foreground/15 bg-gradient-to-b from-[#2a2f37] to-[#14181e]" />
      <div className="absolute right-[-2%] bottom-0 w-[30%] rounded-[22px] border-[5px] border-[#14181e] bg-[#14181e] shadow-[0_24px_48px_-16px_rgba(0,0,0,0.75)] ring-1 ring-foreground/15">
        {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP from public/ */}
        <img
          src="/websites/sohointerior-phone.webp"
          alt="sohointerior.pk furniture store on a phone"
          width={390}
          height={630}
          className="aspect-[390/630] w-full rounded-[16px] object-cover object-top"
        />
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="dot-grid pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid max-w-[1120px] gap-14 px-6 pt-14 pb-16 sm:px-8 sm:pt-20 sm:pb-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-center">
        <div>
          <SectionLabel icon={Sparkles} label={hero.label} />
          <h1 className="mt-6 font-heading text-[clamp(38px,5.6vw,64px)] leading-[1.02] font-medium tracking-[-0.04em] text-foreground">
            {hero.headline}
          </h1>
          <p className="mt-6 max-w-[36rem] text-lg leading-[1.6] text-muted-foreground">{hero.sub}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <WhatsAppButton placement="hero" />
            <a href="#work" className={secondary}>
              See my work
              <ArrowRight className="size-4 text-subtle" strokeWidth={1.5} />
            </a>
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
            {hero.trust.map((t) => (
              <li key={t} className="inline-flex items-center gap-1.5">
                <Check className="size-4 text-positive" strokeWidth={2} />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <DeviceMockup />
      </div>
    </section>
  );
}

function ProofBar() {
  return (
    <div className="border-y border-border bg-band">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-3 px-6 py-5 text-sm sm:px-8 md:flex-row md:items-center md:justify-between">
        <p className="text-muted-foreground">{proof.line}</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 font-heading text-[15px] font-medium text-foreground/80">
          {proof.names.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Services() {
  return (
    <Section id="services" label="Services">
      <SectionHeading icon={ListChecks} label="Services" title="Everything your business needs online" description="Take all three, or just the part you're missing. They work best together: posts build trust, ads bring people in, and the website turns them into customers." />
      <ul className="grid gap-4 lg:grid-cols-3">
        {pillars.map((p) => {
          const Icon = pillarIcon[p.icon];
          return (
            <li key={p.title} className="flex flex-col rounded-[20px] border border-primary/30 bg-card p-7">
              <span className="grid size-12 place-items-center rounded-[14px] bg-primary/10 text-primary">
                <Icon className="size-6" strokeWidth={1.5} />
              </span>
              <h3 className="mt-6 font-heading text-2xl font-medium text-foreground">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{p.copy}</p>
              <ul className="mt-6 flex flex-col gap-2.5 border-t border-border pt-6 text-sm text-foreground/90">
                {p.includes.map((x) => (
                  <li key={x} className="flex gap-2.5">
                    <Check className="mt-0.5 size-4 flex-none text-positive" strokeWidth={2} />
                    {x}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
      <h3 className="mt-14 mb-6 font-heading text-2xl font-medium text-foreground">Websites I build</h3>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => {
          const Icon = serviceIcon[s.icon];
          return (
            <li key={s.title} className="flex flex-col rounded-[20px] border border-border bg-card p-6">
              <span className="grid size-11 place-items-center rounded-[12px] bg-primary/10 text-primary">
                <Icon className="size-5" strokeWidth={1.5} />
              </span>
              <h4 className="mt-5 font-heading text-lg font-medium text-foreground">{s.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.copy}</p>
              {s.example && (
                <TrackedLink
                  href={s.example.href}
                  site={s.example.label}
                  className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-medium text-primary hover:text-primary/80"
                >
                  Example: {s.example.label}
                  <ArrowUpRight className="size-4" strokeWidth={1.5} />
                </TrackedLink>
              )}
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

function GrowthCard({ w, flip }: { w: Work; flip: boolean }) {
  return (
    <li>
      <article
        className={cn(
          "grid overflow-hidden rounded-[24px] border border-border bg-card",
          flip ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]" : "lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]"
        )}
      >
        <div className={cn("relative flex items-end bg-secondary px-6 pt-6 sm:px-8 sm:pt-8", flip && "lg:order-last")}>
          {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP from public/ */}
          <img
            src={w.desktop}
            alt={`${w.domain} homepage on a desktop`}
            width={1200}
            height={600}
            loading="lazy"
            decoding="async"
            className="aspect-[2/1] w-full rounded-t-[12px] border border-b-0 border-border object-cover object-top lg:aspect-[8/5]"
          />
          {w.phone && (
            // eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP from public/
            <img
              src={w.phone}
              alt={`${w.domain} on a phone`}
              width={390}
              height={630}
              loading="lazy"
              decoding="async"
              className="absolute right-3 bottom-3 w-[22%] rounded-[14px] border-[4px] border-[#14181e] bg-[#14181e] shadow-[0_16px_32px_-12px_rgba(0,0,0,0.6)] sm:right-4 sm:bottom-4"
            />
          )}
        </div>
        <div className="flex flex-col p-7 sm:p-9">
          <p className="text-[13px] text-subtle">{w.business}</p>
          <h3 className="mt-1.5 font-heading text-[26px] leading-tight font-medium text-foreground">{w.name}</h3>
          <p className="mt-3 leading-relaxed text-muted-foreground">{w.line}</p>
          <ul aria-label="What I handled" className="mt-5 flex flex-wrap gap-2">
            {w.handled.map((h) => (
              <li key={h} className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[13px] text-primary">
                <Check className="size-3.5" strokeWidth={2} />
                {h}
              </li>
            ))}
          </ul>
          {w.result && (
            <p className="mt-6 flex gap-3 border-t border-border pt-6 font-heading text-lg leading-snug font-medium text-foreground">
              <TrendingUp className="mt-0.5 size-5 flex-none text-positive" strokeWidth={1.75} />
              {w.result}
            </p>
          )}
          <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-6 text-sm font-medium">
            <TrackedLink href={w.href} site={w.domain} className="inline-flex items-center gap-1.5 text-primary hover:text-primary/80">
              {w.domain}
              <ArrowUpRight className="size-4" strokeWidth={1.5} />
            </TrackedLink>
            {w.instagram && (
              <TrackedLink
                href={`https://www.instagram.com/${w.instagram}/`}
                site={`instagram/${w.instagram}`}
                className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground"
              >
                <svg viewBox="0 0 24 24" aria-hidden className="size-4 fill-current">
                  <path d={siInstagram.path} />
                </svg>
                <span className="sr-only">{w.name} on Instagram: </span>@{w.instagram}
              </TrackedLink>
            )}
          </div>
        </div>
      </article>
    </li>
  );
}

function RecentWork() {
  return (
    <Section id="work" label="Client results" band>
      <SectionHeading icon={TrendingUp} label="Client results" title="Businesses that sell more with Meta ads" description="For these three I built the website and ran the ads that send buyers to it." />
      <ul className="grid gap-5">
        {growthWork.map((w, i) => (
          <GrowthCard key={w.href} w={w} flip={i % 2 === 1} />
        ))}
      </ul>
      <h3 className="mt-14 mb-6 font-heading text-2xl font-medium text-foreground">More websites I&apos;ve built</h3>
      <ul className="grid gap-5 md:grid-cols-2">
        {work.map((w) => (
          <li key={w.href}>
            <article className="flex h-full flex-col overflow-hidden rounded-[20px] border border-border bg-card">
              <div className="relative bg-secondary px-5 pt-5">
                {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP from public/ */}
                <img
                  src={w.desktop}
                  alt={`${w.domain} homepage on a desktop`}
                  width={1200}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[2/1] w-full rounded-t-[10px] border border-b-0 border-border object-cover object-top"
                />
                {w.phone && (
                  // eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP from public/
                  <img
                    src={w.phone}
                    alt={`${w.domain} on a phone`}
                    width={390}
                    height={630}
                    loading="lazy"
                    decoding="async"
                    className="absolute right-4 bottom-0 w-[22%] translate-y-6 rounded-[14px] border-[4px] border-[#14181e] bg-[#14181e] shadow-[0_16px_32px_-12px_rgba(0,0,0,0.6)]"
                  />
                )}
              </div>
              <div className="flex flex-1 flex-col p-6 pt-9">
                <p className="text-[13px] text-subtle">{w.business}</p>
                <h4 className="mt-1 font-heading text-lg font-medium text-foreground">{w.domain}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{w.line}</p>
                <TrackedLink
                  href={w.href}
                  site={w.domain}
                  className="mt-auto inline-flex w-fit items-center gap-1.5 pt-5 text-sm font-medium text-primary hover:text-primary/80"
                >
                  Visit live site
                  <ArrowUpRight className="size-4" strokeWidth={1.5} />
                </TrackedLink>
              </div>
            </article>
          </li>
        ))}
      </ul>
      <p className="mt-10 text-center text-muted-foreground">
        Want to see more?{" "}
        <a href={waLink()} target="_blank" rel="noopener" className="font-medium text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground">
          Message me on WhatsApp
        </a>
        .
      </p>
    </Section>
  );
}

function WhyAndProcess() {
  return (
    <>
      <Section id="why" label="Why work with me">
        <SectionHeading icon={UserRound} label="Why work with me" title="One person who answers your messages" />
        <ul className="grid gap-4 sm:grid-cols-2">
          {why.map((w) => {
            const Icon = whyIcon[w.icon];
            return (
              <li key={w.title} className="flex gap-5 rounded-[20px] border border-border bg-card p-6">
                <span className="grid size-11 flex-none place-items-center rounded-[12px] bg-primary/10 text-primary">
                  <Icon className="size-5" strokeWidth={1.5} />
                </span>
                <div>
                  <h3 className="font-heading text-lg font-medium text-foreground">{w.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{w.copy}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </Section>
      <Section id="process" label="How it works" band>
        <SectionHeading icon={ListChecks} label="How it works" title="From first call to more customers" />
        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="relative flex flex-col rounded-[20px] border border-border bg-card p-6">
              <span className="font-heading text-[40px] leading-none font-medium text-primary/80 tabular-nums">{i + 1}</span>
              <h3 className="mt-5 font-heading text-lg font-medium text-foreground">{s.title}</h3>
              <p className="mt-1 font-mono text-xs text-subtle">{s.time}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.copy}</p>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}

const covered: { key: keyof Plan["covers"]; label: string; icon: LucideIcon }[] = [
  { key: "website", label: "Website", icon: Globe },
  { key: "social", label: "Instagram", icon: Share2 },
  { key: "ads", label: "Meta ads", icon: Megaphone },
];

function PlanCard({ p }: { p: Plan }) {
  return (
    <li
      className={cn(
        "relative flex flex-col rounded-[20px] border bg-card p-7",
        p.recommended ? "border-primary/50 shadow-[0_0_0_1px_var(--primary),0_24px_48px_-28px_rgba(233,180,76,0.35)]" : "border-border"
      )}
    >
      {p.recommended && (
        <span className="absolute -top-3 left-7 rounded-full bg-primary px-3 py-0.5 text-xs font-medium text-primary-foreground">
          Recommended
        </span>
      )}
      <ul aria-label="What it covers" className="grid grid-cols-3 gap-2">
        {covered.map(({ key, label, icon: Icon }) => {
          const on = p.covers[key];
          return (
            <li
              key={key}
              className={cn(
                "flex flex-col items-center gap-1.5 rounded-[12px] border px-1 py-3 text-xs",
                on ? "border-primary/30 bg-primary/10 font-medium text-primary" : "border-dashed border-border text-subtle"
              )}
            >
              <Icon className="size-5" strokeWidth={1.5} aria-hidden />
              {label}
              {!on && <span className="sr-only"> not included</span>}
            </li>
          );
        })}
      </ul>
      <h4 className="mt-6 font-heading text-xl leading-snug font-medium text-foreground">{p.name}</h4>
      <p className="mt-1.5 text-sm leading-snug text-muted-foreground lg:min-h-[3.75rem]">{p.bestFor}</p>
      <div className="mt-5 border-t border-border pt-5 font-heading text-foreground">
        {p.price === null ? (
          <p className="text-2xl font-medium">Fixed quote</p>
        ) : (
          <p>
            <span className="text-sm text-subtle">From </span>
            <span className="text-3xl font-medium tabular-nums">${p.price.toLocaleString("en-US")}</span>
          </p>
        )}
        <p className="mt-1 text-sm text-subtle">{p.billing}</p>
      </div>
      <ul className="mt-5 flex flex-col gap-2.5 text-sm text-foreground/90">
        {p.includes.map((x) => (
          <li key={x} className="flex gap-2.5">
            <Check className="mt-0.5 size-4 flex-none text-positive" strokeWidth={2} />
            {x}
          </li>
        ))}
      </ul>
      {p.example && <p className="mt-5 text-[13px] text-subtle">Done for: {p.example}</p>}
      <div className="mt-auto pt-7">
        <PlanLink
          need={p.name}
          className={cn(
            "inline-flex h-11 w-full items-center justify-center rounded-[10px] text-sm font-medium transition-colors",
            p.recommended
              ? "bg-primary text-primary-foreground hover:bg-primary/90"
              : "border border-border bg-secondary text-foreground hover:bg-foreground/[0.06]"
          )}
        >
          Get a quote<span className="sr-only"> for {p.name}</span>
        </PlanLink>
      </div>
    </li>
  );
}

function Pricing() {
  const groups = [
    { title: "Just one service", plans: singlePlans },
    { title: "Services together", plans: comboPlans },
  ];
  return (
    <Section id="pricing" label="Pricing">
      <SectionHeading icon={Tag} label="Pricing" title="Take one service or all three" description="Pick the option closest to what you need. You get the exact price in writing before any work starts. Ad budget is separate and goes to Meta." />
      {groups.map((g, i) => (
        <div key={g.title} className={cn(i > 0 && "mt-14")}>
          <h3 className="mb-6 font-heading text-2xl font-medium text-foreground">{g.title}</h3>
          <ul className="grid gap-5 lg:grid-cols-3">
            {g.plans.map((p) => (
              <PlanCard key={p.name} p={p} />
            ))}
          </ul>
        </div>
      ))}
      <div className="mt-14 rounded-[20px] border border-border bg-card p-7">
        <h3 className="font-heading text-xl font-medium text-foreground">Which website do you need?</h3>
        <p className="mt-1.5 text-sm text-muted-foreground">Any option with a website comes in one of these sizes.</p>
        <dl className="mt-6 grid gap-6 border-t border-border pt-6 md:grid-cols-3">
          {websiteSizes.map((w) => (
            <div key={w.name}>
              <dt className="font-heading text-lg font-medium text-foreground">{w.name}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{w.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="mt-5 flex flex-col gap-5 rounded-[20px] border border-border bg-card p-7 md:flex-row md:items-center md:justify-between">
        <div className="max-w-[40rem]">
          <h3 className="font-heading text-xl font-medium text-foreground">{carePlan.name}</h3>
          <p className="mt-1.5 text-sm text-muted-foreground">{carePlan.bestFor}</p>
          <p className="mt-3 text-sm text-foreground/90">{carePlan.includes.join(" · ")}</p>
        </div>
        <PlanLink need={carePlan.name} className={cn(secondary, "h-11 flex-none text-sm")}>
          Ask about care
        </PlanLink>
      </div>
      <p className="mt-8 text-center text-muted-foreground">
        Not sure which one fits?{" "}
        <PlanLink need="Not sure yet" className="font-medium text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground">
          Tell me about your business and I&apos;ll suggest one
        </PlanLink>
        .
      </p>
    </Section>
  );
}

function Faq() {
  return (
    <Section id="faq" label="FAQ" band>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div>
          <SectionLabel icon={HelpCircle} label="FAQ" />
          <h2 className="mt-5 font-heading text-[clamp(32px,4.6vw,52px)] leading-[1.04] font-medium tracking-[-0.035em] text-foreground">
            Questions business owners ask
          </h2>
          <p className="mt-5 text-muted-foreground">
            Something else on your mind?{" "}
            <a href={waLink()} target="_blank" rel="noopener" className="font-medium text-foreground underline decoration-foreground/30 underline-offset-4">
              Ask me on WhatsApp
            </a>
            .
          </p>
        </div>
        <div className="divide-y divide-border overflow-hidden rounded-[20px] border border-border bg-card">
          {faqs.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 font-heading text-[17px] font-medium text-foreground marker:hidden [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus className="size-5 flex-none text-subtle transition-transform duration-200 group-open:rotate-45" strokeWidth={1.5} />
              </summary>
              <p className="-mt-1 px-6 pb-5 text-[15px] leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}

function QuoteSection() {
  return (
    <Section id="quote" label="Get a quote">
      <div className="relative overflow-hidden rounded-[32px] border border-border bg-band px-6 py-12 sm:px-12 sm:py-16">
        <div aria-hidden className="dot-grid absolute inset-0" />
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(45%_60%_at_15%_100%,rgba(240,122,58,0.16),transparent_70%)]" />
        <div className="relative grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-14">
          <div>
            <SectionLabel icon={Mail} label="Get a quote" />
            <h2 className="mt-5 font-heading text-[clamp(36px,5vw,60px)] leading-[1.02] font-medium tracking-[-0.04em] text-foreground">
              Let&apos;s bring you more customers
            </h2>
            <p className="mt-5 max-w-[30rem] text-lg leading-relaxed text-muted-foreground">
              Tell me about your business and what you need: website, social media, ads or all three. I&apos;ll reply with a plan and a quote.
            </p>
            <WhatsAppButton placement="final" className="mt-8 h-14 px-7 text-base" />
            <p className="mt-5 text-sm text-muted-foreground">
              Prefer email?{" "}
              <a href={`mailto:${businessEmail}`} className="font-medium text-foreground underline decoration-foreground/30 underline-offset-4">
                {businessEmail}
              </a>
            </p>
          </div>
          <QuoteForm />
        </div>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-6 px-6 py-10 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="flex items-center gap-3 font-heading text-lg font-medium text-foreground">
            <Logo className="h-6" />
            {site.name}
          </p>
          <p className="mt-1 max-w-[28rem] text-sm text-muted-foreground">
            Websites, social media and Meta ads for businesses. Based in Islamabad, Pakistan, working with clients worldwide.
          </p>
          <p className="mt-4 text-[13px] text-subtle">© {new Date().getFullYear()} {site.name}</p>
        </div>
        <ul className="flex flex-col gap-2.5 text-sm">
          <li>
            <a href={`mailto:${businessEmail}`} className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground">
              <Mail className="size-4 text-subtle" strokeWidth={1.5} />
              {businessEmail}
            </a>
          </li>
          <li>
            <a href={waLink()} target="_blank" rel="noopener" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground">
              <WhatsAppGlyph className="size-4 text-subtle" />
              +{whatsappNumber.slice(0, 2)} {whatsappNumber.slice(2, 5)} {whatsappNumber.slice(5)}
            </a>
          </li>
          <li>
            <a href={site.linkedin} target="_blank" rel="noopener" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground">
              <ArrowUpRight className="size-4 text-subtle" strokeWidth={1.5} />
              LinkedIn
            </a>
          </li>
          <li>
            <Link href="/" className="inline-flex items-center gap-1.5 font-medium text-primary hover:text-primary/80">
              My engineering work
              <ArrowRight className="size-4" strokeWidth={1.5} />
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}

export default function WebsitesPage() {
  const url = `${site.url}/websites`;
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "ProfessionalService",
              "@id": `${url}#service`,
              name: `${site.name}, Websites and Digital Marketing`,
              url,
              description,
              email: businessEmail,
              telephone: `+${whatsappNumber}`,
              areaServed: "Worldwide",
              knowsAbout: ["Web development", "E-commerce websites", "Meta ads", "Facebook ads", "Instagram ads", "Instagram management", "Social media marketing", "Lead generation"],
              address: { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "PK" },
              founder: { "@id": personId },
              logo: `${site.url}/icon`,
              sameAs: [site.linkedin, site.github],
              image: `${url}/opengraph-image`,
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Websites, social media and Meta ads",
                itemListElement: [...pillars, ...services].map((s) => ({
                  "@type": "Offer",
                  itemOffered: { "@type": "Service", name: s.title, description: s.copy },
                })),
              },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: site.url },
                { "@type": "ListItem", position: 2, name: "Websites and marketing", item: url },
              ],
            },
            {
              "@type": "FAQPage",
              "@id": `${url}#faq`,
              mainEntity: faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ],
        }}
      />
      <Header />
      <main>
        <Hero />
        <ProofBar />
        <Services />
        <RecentWork />
        <WhyAndProcess />
        <Pricing />
        <Faq />
        <QuoteSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
