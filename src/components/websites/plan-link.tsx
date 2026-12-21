"use client";

/*
  "Get a quote" link on the pricing cards. Jumps to the quote section and
  selects the matching option in the form's "What do you need?" field
  (#q-need), so the visitor doesn't pick the plan twice. need must be one of
  needOptions in src/lib/websites.ts.
*/
import type { ReactNode } from "react";

export function PlanLink({ need, className, children }: { need: string; className?: string; children: ReactNode }) {
  return (
    <a
      href="#quote"
      onClick={() => {
        const select = document.getElementById("q-need") as HTMLSelectElement | null;
        if (select) select.value = need;
      }}
      className={className}
    >
      {children}
    </a>
  );
}
