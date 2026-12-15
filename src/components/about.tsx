/*
  About: two columns on desktop. Left: label, statement heading, the bio (its
  first sentence matches the LinkedIn About, so assistants connect the two),
  then a headshot with name, role and location. Right: the four working
  principles stacked as icon rows, each backed by a real example. Stacks into one column on smaller screens.
*/
import { Crosshair, Gauge, Layers, Server, UserRound, type LucideIcon } from "lucide-react";
import { Section, SectionLabel } from "@/components/section-heading";
import { site } from "@/lib/data";

const principles: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Crosshair,
    title: "Start with the people who'll use it",
    text: "Understand the real problem before writing code. On NAB Eye, that meant sitting down with the officers who would use it.",
  },
  {
    icon: Layers,
    title: "Keep it simple",
    text: "Complexity is a cost you pay forever. Code Mode replaced 121 tool definitions with 2.",
  },
  {
    icon: Gauge,
    title: "Measure it",
    text: "A number beats an opinion in a design review. At PlutoSec I cut cloud costs by 50%.",
  },
  {
    icon: Server,
    title: "Deploy where it has to run",
    text: "On the client's network, on their hardware, under their rules. NAB Eye runs entirely on local GPUs inside NAB's private network.",
  },
];

export function About() {
  return (
    <Section id="about" label="About" band>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
        <div>
          <SectionLabel icon={UserRound} label="About" />
          <h2 className="mt-5 max-w-[16ch] font-heading text-[clamp(32px,4.6vw,56px)] leading-[1.02] font-medium tracking-[-0.035em] text-foreground">
            From a rough idea to running in production
          </h2>
          <p className="mt-8 max-w-[56ch] text-lg leading-[1.7] text-muted-foreground">
            I&apos;m <span className="text-foreground">Labib Kamran</span>, a DevOps and full-stack engineer. I build NAB Eye at NCAI end to end, from the LLM backend and infrastructure to the portal, own cloud infrastructure at
            PlutoSec, and take freelance work for international clients. Go is my backend language, and Kubernetes
            on Google Cloud is where my services run. I&apos;ve been shipping production software
            for 3+ years and finish my BS in Computer Science at NUST in 2027.
          </p>
          <div className="mt-8 flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized 640px WebP from public/ */}
            <img
              src={site.photo}
              alt={`${site.name}, ${site.role}`}
              width={80}
              height={80}
              loading="lazy"
              className="size-20 flex-none rounded-[20px] border border-border object-cover"
            />
            <p className="text-sm leading-snug">
              <span className="block font-heading text-lg font-medium text-foreground">{site.name}</span>
              <span className="block text-muted-foreground">{site.role}</span>
              <span className="block text-subtle">{site.location}</span>
            </p>
          </div>
        </div>
        <ul className="flex flex-col gap-4">
          {principles.map((p) => {
            const Icon = p.icon;
            return (
              <li key={p.title} className="flex gap-5 rounded-[20px] border border-border bg-card p-6">
                <span className="grid size-11 flex-none place-items-center rounded-[12px] bg-primary/10 text-primary">
                  <Icon className="size-5" strokeWidth={1.5} />
                </span>
                <div>
                  <h3 className="font-heading text-lg font-medium text-foreground">{p.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
