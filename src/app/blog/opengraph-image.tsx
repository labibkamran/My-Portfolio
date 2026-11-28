/*
  Social card for /blog. Needed because the blog index sets its own
  openGraph metadata, which replaces the inherited site card.
*/
import { ogCard, ogSize } from "@/lib/og-card";
import { site } from "@/lib/data";

export const alt = `${site.name}'s blog: things I'm building and thinking about`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogCard({ eyebrow: `${site.name} · Blog`, title: "Things I'm building and thinking about", footer: site.role });
}
