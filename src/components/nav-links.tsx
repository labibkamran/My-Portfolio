"use client";

/*
  Desktop navigation pill. On the home page the link for the section in view
  is highlighted (IntersectionObserver over the section ids); on /blog the
  Blog link is. aria-current marks the active link for screen readers.
*/
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export type NavLink = { href: string; label: string };

export function NavLinks({ links }: { links: NavLink[] }) {
  const pathname = usePathname();
  const [section, setSection] = useState("");

  useEffect(() => {
    if (pathname !== "/") return;
    const ids = links.map((l) => l.href.split("#")[1]).filter(Boolean);
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setSection(e.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname, links]);

  const isActive = (href: string) =>
    href.startsWith("/#") ? pathname === "/" && href === `/#${section}` : pathname.startsWith(href);

  return (
    <ul className="hidden items-center gap-1 rounded-full border border-border bg-card/70 p-1 md:flex">
      {links.map((l) => {
        const active = isActive(l.href);
        return (
          <li key={l.href}>
            <Link
              href={l.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "block rounded-full px-4 py-1.5 text-sm transition-colors",
                active
                  ? "bg-secondary text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {l.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
