/*
  Footer: the logo (linking home), copyright with location and build credit
  (linking the public source), links to /websites and the blog, back-to-top.
*/
import Link from "next/link";
import { Logo } from "@/components/logo";
import { site } from "@/lib/data";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-3 px-6 py-6 text-[13px] sm:px-8">
        <div className="flex items-center gap-3">
          <Link href="/" aria-label={`${site.name}, home`} className="rounded-[6px]">
            <Logo className="h-6" />
          </Link>
          <p className="text-subtle">
          © {new Date().getFullYear()} {site.name} · Islamabad, Pakistan · Built with Next.js ·{" "}
          <a
            href="https://github.com/labibkamran/My-Portfolio"
            target="_blank"
            rel="noopener"
            className="text-muted-foreground underline decoration-foreground/20 underline-offset-4 transition-colors hover:text-foreground"
          >
            Source on GitHub
          </a>
          </p>
        </div>
        <div className="flex items-center gap-5">
          <Link href="/websites" className="text-muted-foreground transition-colors hover:text-foreground">
            Websites for businesses
          </Link>
          <Link href="/blog" className="text-muted-foreground transition-colors hover:text-foreground">
            Blog
          </Link>
          <a href="#top" className="text-muted-foreground transition-colors hover:text-foreground">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
