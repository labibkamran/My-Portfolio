/*
  Home page: composes all portfolio sections; marks the page as the
  ProfilePage for the Person entity defined in the root layout.
*/
import { SiteNav } from "@/components/site-nav";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { CaseStudies } from "@/components/case-studies";
import { Clients } from "@/components/clients";
import { GithubActivity } from "@/components/github-activity";
import { Skills } from "@/components/skills";
import { Experience } from "@/components/experience";
import { Contact } from "@/components/contact";
import { LatestPosts } from "@/components/latest-posts";
import { SiteFooter } from "@/components/site-footer";
import type { Metadata } from "next";
import { site, rssFeed } from "@/lib/data";
import { JsonLd, personId } from "@/lib/json-ld";

export const metadata: Metadata = {
  alternates: { canonical: "/", types: rssFeed },
};

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          "@id": `${site.url}/#profile`,
          url: site.url,
          name: `${site.name} — ${site.role}`,
          mainEntity: { "@id": personId },
        }}
      />
      <div>
        <SiteNav />
        <main>
          <Hero />
          <About />
          <CaseStudies />
          <Experience />
          <Clients />
          <Skills />
          <GithubActivity />
          <LatestPosts />
          <Contact />
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
