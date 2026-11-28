/*
  The site's one signature detail: a rack-style status lamp. Green means live
  or in production, amber means still being built. Used only for real status
  (availability in the hero, project state on case studies).
*/
import { cn } from "@/lib/utils";

export function StatusLamp({
  tone,
  label,
  className,
}: {
  tone: "live" | "building";
  label: string;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2 text-[13px] text-muted-foreground", className)}>
      <span
        aria-hidden
        className={cn("size-2 flex-none rounded-full", tone === "live" ? "bg-positive" : "bg-primary")}
      />
      {label}
    </span>
  );
}
