/*
  404 page: says the page doesn't exist and offers the main destinations
  (home, website services, blog) so a broken or old link still leads
  somewhere useful. Next serves it with a 404 status.
*/
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";

const links = [
  { href: "/", label: "Home", text: "Engineering work, experience and contact" },
  { href: "/websites", label: "Websites & marketing", text: "Websites, social media and Meta ads for businesses" },
  { href: "/blog", label: "Blog", text: "Write-ups from systems I build" },
];

export default function NotFound() {
  return (
    <>
      <SiteNav />
      <main className="relative overflow-hidden">
        <div aria-hidden className="dot-grid pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-[720px] px-6 py-24 sm:px-8 sm:py-32">
          <p className="font-mono text-sm text-subtle">404</p>
          <h1 className="mt-3 font-heading text-[clamp(36px,6vw,64px)] leading-[1.02] font-medium tracking-[-0.04em] text-foreground">
            This page doesn&apos;t exist
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">The link may be old or mistyped. These will get you back on track.</p>
          <ul className="mt-10 divide-y divide-border overflow-hidden rounded-[20px] border border-border bg-card">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="group flex items-center justify-between gap-4 px-6 py-5 transition-colors hover:bg-foreground/[0.02]">
                  <span>
                    <span className="block font-heading text-lg font-medium text-foreground group-hover:text-primary">{l.label}</span>
                    <span className="mt-0.5 block text-sm text-muted-foreground">{l.text}</span>
                  </span>
                  <ArrowRight className="size-5 text-subtle transition-transform group-hover:translate-x-0.5" strokeWidth={1.5} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
