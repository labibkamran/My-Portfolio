/*
  Sticky header in three zones: identity on the left (mark, name and role, so
  the first glance says who this is), the section links in a pill in the
  middle, and actions on the right (theme toggle, résumé). Below lg the links
  move into MobileMenu; the theme toggle stays in the bar.
*/
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { MobileMenu } from "@/components/mobile-menu";
import { NavLinks, type NavLink } from "@/components/nav-links";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";
import { site } from "@/lib/data";

export const navLinks: NavLink[] = [
  { href: "/#about", label: "About" },
  { href: "/#case-studies", label: "Work" },
  { href: "/#clients", label: "Clients" },
  { href: "/#experience", label: "Experience" },
  { href: "/blog", label: "Blog" },
  { href: "/#contact", label: "Contact" },
];

export function SiteNav() {
  return (
    <header id="top" className="sticky top-0 z-50 border-b border-border bg-background/75 backdrop-blur-xl backdrop-saturate-150">
      <nav aria-label="Main" className="relative mx-auto grid h-16 max-w-[1120px] grid-cols-[1fr_auto] items-center gap-4 px-6 sm:px-8 lg:grid-cols-[1fr_auto_1fr]">
        <Link href="/" className="flex items-center gap-3 justify-self-start rounded-[10px]">
          <span className="grid size-9 place-items-center rounded-[10px] bg-gradient-to-br from-primary to-ember font-heading text-[13px] font-semibold text-primary-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]">
            LK
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-heading text-[15px] font-medium text-foreground">{site.name}</span>
            <span className="hidden text-xs text-subtle sm:block lg:hidden xl:block">DevOps & full-stack engineer</span>
          </span>
        </Link>
        <NavLinks links={navLinks} />
        <div className="flex items-center gap-2 justify-self-end">
          <ThemeToggle />
          <a
            href={site.resume}
            target="_blank"
            rel="noopener"
            className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "hidden rounded-full px-4 sm:inline-flex")}
          >
            Résumé
            <ArrowUpRight strokeWidth={1.5} className="text-subtle" />
          </a>
          <MobileMenu links={navLinks} resume={site.resume} />
        </div>
      </nav>
    </header>
  );
}
