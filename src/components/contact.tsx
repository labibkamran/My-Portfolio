/*
  Contact: the closing moment. An oversized line over a warm ember glow and
  the dot grid, the email action with a copy button beside it, and profile
  links.
*/
import { ArrowUpRight, Mail } from "lucide-react";
import { Section, SectionLabel } from "@/components/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { CopyEmail } from "@/components/copy-email";
import { cn } from "@/lib/utils";
import { site } from "@/lib/data";

const profiles = [
  { href: site.github, label: "GitHub" },
  { href: site.linkedin, label: "LinkedIn" },
  { href: site.x, label: "X" },
  { href: site.resume, label: "Résumé" },
];

export function Contact() {
  return (
    <Section id="contact" label="Contact" band>
        <div className="relative overflow-hidden rounded-[32px] border border-border bg-card px-6 py-20 text-center sm:px-12 sm:py-28">
          <div aria-hidden className="dot-grid absolute inset-0" />
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(50%_60%_at_50%_100%,rgba(240,122,58,0.22),transparent_70%),radial-gradient(40%_50%_at_50%_80%,rgba(233,180,76,0.16),transparent_70%)]"
          />
          <div className="relative">
            <SectionLabel icon={Mail} label="Contact" />
            <h2 className="mx-auto mt-6 max-w-[14ch] font-heading text-[clamp(40px,7vw,88px)] leading-[0.98] font-medium tracking-[-0.045em] text-foreground">
              Let&apos;s build something that lasts
            </h2>
            <p className="mx-auto mt-6 max-w-[46ch] text-lg leading-relaxed text-muted-foreground">
              Open to Go backend, DevOps and AI infrastructure work. I work remotely
              from Islamabad (UTC+5). Tell me what you&apos;re building.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <a href={`mailto:${site.email}`} className={cn(buttonVariants({ size: "hero" }), "font-medium")}>
                Email me
              </a>
              <CopyEmail email={site.email} />
            </div>
            <ul className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm">
              {profiles.map((p) => (
                <li key={p.label}>
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {p.label}
                    <ArrowUpRight className="size-4 text-subtle" strokeWidth={1.5} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
    </Section>
  );
}
