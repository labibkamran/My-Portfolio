/*
  Components available inside blog MDX. Plain markdown maps to the HTML
  elements below; <Callout> and <Figure> can be used directly in a post.
  Colors come from the theme tokens, so posts follow light and dark mode.
  Figure takes width/height as strings because the MDX compiler strips JS
  expressions like {1200}; they reserve space so images never shift layout.
*/
import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

function A({ href = "", ...props }: ComponentPropsWithoutRef<"a">) {
  if (href.startsWith("/") || href.startsWith("#")) {
    return <Link href={href} {...props} />;
  }
  return <a href={href} target="_blank" rel="noopener" {...props} />;
}

function Table(props: ComponentPropsWithoutRef<"table">) {
  return (
    <div className="not-prose my-8 overflow-x-auto rounded-xl border border-border bg-card">
      <table
        className="w-full border-collapse text-left text-[15px] [&_td]:border-t [&_td]:border-border [&_td]:px-4 [&_td]:py-3 [&_td]:text-muted-foreground [&_th]:bg-secondary [&_th]:px-4 [&_th]:py-3 [&_th]:text-sm [&_th]:font-medium [&_th]:text-foreground"
        {...props}
      />
    </div>
  );
}

export function Callout({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <aside className="not-prose my-8 rounded-2xl border border-primary/25 bg-primary/[0.06] px-6 py-5">
      {title && <p className="mb-2 text-sm font-medium text-primary">{title}</p>}
      <div className="text-[16px] leading-relaxed text-foreground/90 [&_p+p]:mt-3">{children}</div>
    </aside>
  );
}

export function Figure({
  src,
  alt,
  caption,
  width,
  height,
}: {
  src: string;
  alt: string;
  caption?: string;
  width: number | string;
  height: number | string;
}) {
  return (
    <figure className="not-prose my-10">
      {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP from public/ */}
      <img
        src={src}
        alt={alt}
        width={Number(width)}
        height={Number(height)}
        loading="lazy"
        decoding="async"
        className="h-auto w-full rounded-2xl border border-border"
      />
      {caption && <figcaption className="mt-3 text-[14px] leading-relaxed text-subtle">{caption}</figcaption>}
    </figure>
  );
}

export const mdxComponents = { a: A, table: Table, Callout, Figure };
