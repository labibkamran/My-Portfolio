"use client";

/*
  External link that records a "visit_site" event with the site's domain
  before the browser follows it (opens in a new tab).
*/
import type { ReactNode } from "react";
import { track } from "@/lib/track";

export function TrackedLink({ href, site, className, children }: { href: string; site: string; className?: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener" onClick={() => track("visit_site", { site })} className={className}>
      {children}
    </a>
  );
}
