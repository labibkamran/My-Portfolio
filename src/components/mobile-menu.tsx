"use client";

/*
  Phone-width navigation: one menu button that opens the section links and
  the résumé link under the top bar. Closes on link tap, Escape, or tapping
  outside.
*/
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";

export function MobileMenu({ links, resume }: { links: { href: string; label: string }[]; resume: string }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const Icon = open ? X : Menu;

  return (
    <div ref={root} className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
        className="grid size-10 place-items-center rounded-[8px] border border-border bg-secondary text-foreground transition-colors hover:bg-foreground/[0.06]"
      >
        <Icon className="size-[18px]" strokeWidth={1.5} />
      </button>
      {open && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full border-b border-border bg-background px-6 pt-2 pb-6 sm:px-8"
        >
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex h-12 items-center border-b border-border text-base text-foreground"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={resume}
                target="_blank"
                rel="noopener"
                onClick={() => setOpen(false)}
                className="flex h-12 items-center gap-2 text-base text-foreground"
              >
                Résumé
                <ArrowUpRight className="size-4 text-subtle" strokeWidth={1.5} />
              </a>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
