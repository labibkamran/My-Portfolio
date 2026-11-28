"use client";

/*
  Light/dark switch. Flips the "dark" class on <html> and saves the choice in
  localStorage ("theme"), which the inline script in layout.tsx reads before
  first paint. The visible icon is chosen by CSS (dark: variants), so server
  and client render the same markup.
*/
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  return (
    <button
      type="button"
      aria-label="Switch between light and dark theme"
      onClick={() => {
        const dark = document.documentElement.classList.toggle("dark");
        try {
          localStorage.setItem("theme", dark ? "dark" : "light");
        } catch {}
      }}
      className={cn(
        "grid size-9 place-items-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:text-foreground",
        className
      )}
    >
      <Sun className="hidden size-4 dark:block" strokeWidth={1.5} />
      <Moon className="size-4 dark:hidden" strokeWidth={1.5} />
    </button>
  );
}
