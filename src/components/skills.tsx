/*
  Stack: one row per area (infrastructure first, for the DevOps read), each
  with its tools as chips. Real logos from simple-icons, monochrome with the
  brand color on hover; tools without a logo show the name only.
*/
import type { CSSProperties } from "react";
import { Boxes } from "lucide-react";
import {
  siCloudflare,
  siDjango,
  siDocker,
  siFirebase,
  siGithubactions,
  siGo,
  siGooglecloud,
  siGraphql,
  siKubernetes,
  siLangchain,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPython,
  siReact,
  siSupabase,
  siTypescript,
  type SimpleIcon,
} from "simple-icons";
import { Section, SectionHeading } from "@/components/section-heading";
import { skillGroups } from "@/lib/data";

const logos: Record<string, SimpleIcon> = {
  Kubernetes: siKubernetes,
  Docker: siDocker,
  "Google Cloud": siGooglecloud,
  Cloudflare: siCloudflare,
  "CI/CD": siGithubactions,
  Go: siGo,
  "Node.js": siNodedotjs,
  TypeScript: siTypescript,
  Python: siPython,
  Django: siDjango,
  GraphQL: siGraphql,
  PostgreSQL: siPostgresql,
  MongoDB: siMongodb,
  MySQL: siMysql,
  Supabase: siSupabase,
  Firebase: siFirebase,
  LangChain: siLangchain,
  "Next.js": siNextdotjs,
  React: siReact,
  "React Native": siReact,
};

function brand(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 70 ? `#${hex}` : "var(--foreground)";
}

function Chip({ name }: { name: string }) {
  const icon = logos[name];
  return (
    <li
      className="group/chip flex items-center gap-2.5 rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-foreground/20 hover:text-foreground"
      style={icon ? ({ "--brand": brand(icon.hex) } as CSSProperties) : undefined}
    >
      {icon && (
        <svg viewBox="0 0 24 24" className="size-4 fill-current transition-colors group-hover/chip:text-[var(--brand)]" aria-hidden>
          <path d={icon.path} />
        </svg>
      )}
      {name}
    </li>
  );
}

export function Skills() {
  return (
    <Section id="skills" label="Stack" band>
      <SectionHeading
        icon={Boxes}
        label="Stack"
        title="Tools I reach for"
        description="Go (Golang) on the backend, with Node.js and Python where they fit. Kubernetes, Docker and Google Cloud for infrastructure. Next.js on the front end."
      />
      <dl className="divide-y divide-border overflow-hidden rounded-[20px] border border-border bg-card/50">
        {skillGroups.map((g) => (
          <div key={g.area} className="grid gap-4 px-6 py-5 md:grid-cols-[200px_minmax(0,1fr)] md:items-center md:gap-8">
            <dt className="font-heading text-base font-medium text-foreground">{g.area}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((n) => (
                  <Chip key={n} name={n} />
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
