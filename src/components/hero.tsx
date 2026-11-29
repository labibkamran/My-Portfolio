/*
  Hero: the H1 is the name with the role beneath it (matching the page title,
  so search engines and assistants tie "Labib Kamran" to the role), then the
  value line ("I ship AI systems to production", same as the LinkedIn
  headline), a description with its key facts highlighted, where the work
  runs today, availability and two actions, over a dot grid. Below it the
  page's signature: a live deploy pipeline (git push to production). An
  amber pulse travels each link in turn and every stage lights up as the
  pulse reaches it; the cycle is 4.8s, links start 0.8s apart (see
  .flow-line / .node-pulse in globals.css). Horizontal from md, vertical on
  phones; static under reduced motion. Text paints immediately so it can be
  the LCP; only the pipeline animates in.
*/
import Link from "next/link";
import { Box, Cpu, GitCommitHorizontal, Radio, ShipWheel, Workflow, type LucideIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { StatusLamp } from "@/components/status-lamp";
import { cn } from "@/lib/utils";
import { site } from "@/lib/data";

const stages: { label: string; icon: LucideIcon }[] = [
  { label: "git push", icon: GitCommitHorizontal },
  { label: "go build", icon: Workflow },
  { label: "Container", icon: Box },
  { label: "Kubernetes", icon: ShipWheel },
  { label: "LLM service", icon: Cpu },
  { label: "Production", icon: Radio },
];

const STEP = 0.8;

function Pipeline() {
  return (
    <div className="relative">
      <div aria-hidden className="pointer-events-none absolute -inset-x-10 -inset-y-16 -z-10 bg-[radial-gradient(50%_60%_at_85%_50%,rgba(240,122,58,0.18),transparent_70%),radial-gradient(40%_50%_at_60%_40%,rgba(233,180,76,0.12),transparent_70%)] blur-2xl" />
      <ol
        aria-label="How I ship: git push, go build, container, Kubernetes, LLM service, production"
        className="flex flex-col items-stretch rounded-[24px] border border-border bg-card/70 p-4 backdrop-blur-md md:flex-row md:items-center md:p-5"
      >
        {stages.map((s, i) => {
          const Icon = s.icon;
          const last = i === stages.length - 1;
          return (
            <li key={s.label} className="contents">
              <div
                className="node-pulse flex items-center gap-3 rounded-[14px] border border-border bg-background/80 px-4 py-3 md:flex-col md:gap-2 md:px-3 md:py-4 md:text-center lg:min-w-[120px]"
                style={{ animationDelay: `${i * STEP}s` }}
              >
                <Icon className={cn("size-5 flex-none", last ? "text-positive" : "text-primary")} strokeWidth={1.5} />
                <span className="font-mono text-[13px] text-foreground">{s.label}</span>
                {last && <span aria-hidden className="ml-auto size-2 rounded-full bg-positive shadow-[0_0_12px_rgba(76,195,138,0.8)] md:ml-0" />}
              </div>
              {!last && (
                <span aria-hidden className="relative mx-auto h-6 w-px flex-none bg-border md:mx-0 md:h-px md:w-auto md:flex-1">
                  <span
                    className="flow-line absolute -inset-x-px inset-y-0 md:-inset-y-px md:inset-x-0"
                    style={{ animationDelay: `${i * STEP}s` }}
                  />
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function Hero() {
  return (
    <header className="relative overflow-hidden">
      <div aria-hidden className="dot-grid pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-[1120px] px-6 pt-16 pb-20 sm:px-8 sm:pt-28 sm:pb-28">
        <h1 className="font-heading tracking-[-0.045em]">
          <span className="block text-[clamp(52px,9.4vw,116px)] leading-[0.95] font-medium text-foreground">
            {site.name}
          </span>{" "}
          <span className="mt-3 block text-[clamp(28px,4.6vw,58px)] leading-[1.05] font-normal tracking-[-0.035em] text-muted-foreground">
            {site.role}
          </span>
        </h1>
        <div className="mt-8 grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <div>
            <p className="font-heading text-[clamp(22px,2.4vw,28px)] leading-tight font-medium tracking-[-0.02em] text-foreground">
              {site.tagline}
            </p>
            <p className="mt-4 max-w-[36rem] text-lg leading-[1.6] text-muted-foreground">
              I build the backend and LLM layer of <strong className="font-medium text-foreground">NAB Eye</strong>,
              the AI investigation system Pakistan&apos;s National Accountability Bureau runs inside its own network.
              I write backend services in <strong className="font-medium text-foreground">Go</strong>, including
              mcpwarden, an <strong className="font-medium text-foreground">MCP security scanner</strong>, and run{" "}
              <strong className="font-medium text-foreground">cloud infrastructure on Kubernetes and Google Cloud</strong>.
            </p>
            <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-subtle">
              Currently at
              {["NCAI", "PlutoSec"].map((c) => (
                <span key={c} className="rounded-full border border-border px-3 py-1 text-foreground">
                  {c}
                </span>
              ))}
              <span className="rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-foreground">
                100% Job Success on Upwork
              </span>
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 md:items-end">
            <StatusLamp tone="live" label="Open to remote Go backend and DevOps work" />
            <div className="flex flex-wrap gap-3">
              <Link href="/#case-studies" className={cn(buttonVariants({ size: "hero" }), "font-medium")}>
                View my work
              </Link>
              <Link href="/#contact" className={cn(buttonVariants({ variant: "secondary", size: "hero" }), "font-medium")}>
                Get in touch
              </Link>
            </div>
          </div>
        </div>
        <div className="rise mt-16 sm:mt-20" style={{ animationDelay: "300ms" }}>
          <Pipeline />
        </div>
      </div>
    </header>
  );
}
