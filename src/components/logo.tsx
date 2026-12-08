/*
  The LK logo mark: an L with rounded corners beside a K chevron, drawn as
  one SVG path in the brand orange (#F07A3A, the same as the --ember token). It keeps that color in both
  themes; size it with a height class (width follows the 1922x1408 shape).
  A copy is served as /logo.svg for anywhere that needs a file.
*/
import { cn } from "@/lib/utils";

export function Logo({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="112 176 1922 1408"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      className={cn("h-7 w-auto flex-none", className)}
    >
      <path
        fill="#F07A3A"
        d="M112 224H240C322 224 368 270 368 352V1100C368 1222 426 1280 545 1280H1215V1536H476C234 1536 112 1418 112 1180ZM1672 176H2034L1237 880L2034 1584H1672L982 974C949 945 936 914 936 880C936 846 949 815 982 786Z"
      />
    </svg>
  );
}
