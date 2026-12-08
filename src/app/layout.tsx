/*
  Root layout: self-hosted fonts, site-wide SEO metadata, WebSite + Person
  JSON-LD on every page, and theme setup. The server renders dark; the
  inline head script swaps to the saved theme (or the OS setting) before the
  first paint, which is why <html> has suppressHydrationWarning.
  JetBrains Mono only styles small labels, so it is not preloaded and never
  competes with the hero text for bandwidth.
*/
import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { site, rssFeed } from "@/lib/data";
import { JsonLd, person, websiteId } from "@/lib/json-ld";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  preload: false,
});

const description = site.description;
const title = `${site.name} — ${site.role}, Go & Kubernetes`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: `%s · ${site.name}`,
  },
  description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [
    "Labib Kamran",
    "DevOps Engineer",
    "Full-Stack Engineer",
    "Go backend engineer",
    "Golang developer",
    "Go",
    "Golang",
    "Kubernetes",
    "Google Cloud",
    "MCP server",
    "AI systems",
    "NAB Eye",
    "Islamabad",
  ],
  openGraph: {
    title,
    description,
    url: "/",
    siteName: site.name,
    locale: "en_US",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  alternates: { types: rssFeed },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0f1216" },
    { media: "(prefers-color-scheme: light)", color: "#f6f4ef" },
  ],
};

const themeScript = `(function(){try{var t=localStorage.getItem("theme");var d=t?t==="dark":!matchMedia("(prefers-color-scheme: light)").matches;document.documentElement.classList.toggle("dark",d)}catch(e){}})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`dark ${spaceGrotesk.variable} ${manrope.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebSite",
                "@id": websiteId,
                url: site.url,
                name: site.name,
                description,
                inLanguage: "en",
                publisher: { "@id": person["@id"] },
              },
              person,
            ],
          }}
        />
        {children}
      </body>
    </html>
  );
}
