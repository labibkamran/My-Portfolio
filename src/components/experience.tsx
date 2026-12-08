/*
  Experience: one compact row per role in a single panel. Period, role and
  organisation, plus the role's headline achievement. A note (e.g. part-time)
  sits under the dates; roles that run to "Now" carry the live lamp. Full detail lives in the résumé.
*/
import { Briefcase } from "lucide-react";
import { Section, SectionHeading } from "@/components/section-heading";
import { StatusLamp } from "@/components/status-lamp";
import { experience, site } from "@/lib/data";

export function Experience() {
  return (
    <Section id="experience" label="Experience" band>
        <SectionHeading
          icon={Briefcase}
          label="Experience"
          title="Where I've worked"
          description="Since 2024, across government AI, startups and freelance work for international clients."
        />
        <ol className="divide-y divide-border overflow-hidden rounded-[20px] border border-border bg-card">
          {experience.map((e) => (
            <li
              key={e.role + e.org}
              className="grid gap-2 px-6 py-5 transition-colors hover:bg-foreground/[0.02] md:grid-cols-[150px_minmax(0,1fr)_auto] md:items-baseline md:gap-8"
            >
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 md:flex-col">
                <span className="font-mono text-xs whitespace-nowrap text-subtle">{e.period.replace(" - ", " – ")}</span>
                {e.note && <span className="text-xs text-muted-foreground">{e.note}</span>}
              </div>
              <div>
                <h3 className="font-heading text-lg leading-snug font-medium text-foreground">
                  {e.role} <span className="text-muted-foreground">at {e.org.split(" · ")[0]}</span>
                </h3>
                <p className="mt-1 max-w-[70ch] text-sm leading-relaxed text-muted-foreground">{e.points[0]}</p>
              </div>
              {e.period.endsWith("Now") && <StatusLamp tone="live" label="Current" className="md:justify-self-end" />}
            </li>
          ))}
        </ol>
        <a
          href={site.resume}
          target="_blank"
          rel="noopener"
          className="mt-6 inline-flex text-sm font-medium text-primary hover:text-primary/80"
        >
          Full history in the résumé
        </a>
    </Section>
  );
}
