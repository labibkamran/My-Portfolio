/*
  One small picture per case study, built in code so it stays sharp and
  light. Each shows what the project does rather than decorating it:
  NAB Eye's sealed network, INSIGHT-AI's agents on one risk scale,
  Code Mode's token cut, CashPilot's shared ledger,
  Tadabbur's ask-and-point flow, mcpwarden's scan, ArenaOS's last-unit race,
  the tutoring pipeline.
  Mock values are illustrative UI, not claims; real figures come from data.ts.
*/
import type { ReactNode } from "react";
import { Calendar, CloudOff, Cpu, FileText, Globe, Lock, Navigation, Scale, ServerCog } from "lucide-react";
import { cn } from "@/lib/utils";
import type { CaseStudy } from "@/lib/data";

function Frame({ glow, className, children }: { glow: string; className?: string; children: ReactNode }) {
  return (
    <div
      aria-hidden
      className={cn("relative h-52 overflow-hidden rounded-[14px] border border-border bg-background/70", className)}
    >
      <div className="dot-grid absolute inset-0 opacity-60" />
      <div className="absolute inset-0" style={{ background: glow }} />
      <div className="relative h-full">{children}</div>
    </div>
  );
}

function Chip({ icon: Icon, label, tone = "text-primary" }: { icon: typeof Cpu; label: string; tone?: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-[10px] border border-border bg-card px-3 py-2 font-mono text-xs whitespace-nowrap text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
      <Icon className={cn("size-4", tone)} strokeWidth={1.5} />
      {label}
    </span>
  );
}

function Connector() {
  return <span className="hidden h-px w-4 flex-none bg-gradient-to-r from-primary/70 to-primary/20 sm:block sm:w-6" />;
}

function NabEye() {
  return (
    <Frame glow="radial-gradient(60% 80% at 30% 40%, rgba(233,180,76,0.16), transparent 70%)">
      <div className="flex h-full items-center justify-center gap-4 px-5">
        <div className="relative rounded-[14px] border border-dashed border-primary/50 bg-primary/[0.03] px-4 pt-7 pb-4">
          <span className="absolute top-2 left-3 inline-flex items-center gap-1.5 font-mono text-[11px] text-primary">
            <Lock className="size-3" strokeWidth={1.5} />
            NAB private network
          </span>
          <div className="flex flex-wrap items-center gap-2 sm:gap-x-0 lg:flex-nowrap">
            <Chip icon={FileText} label="Case files" />
            <Connector />
            <Chip icon={ServerCog} label="AI service" />
            <Connector />
            <Chip icon={Cpu} label="Local GPUs" />
          </div>
        </div>
        <div className="hidden items-center gap-2 xl:flex">
          <span className="h-px w-6 border-t border-dashed border-foreground/25" />
          <span className="font-mono text-sm text-[#e5484d]">✕</span>
          <span className="inline-flex items-center gap-2 rounded-[10px] border border-border px-3 py-2 font-mono text-xs whitespace-nowrap text-subtle line-through decoration-foreground/30">
            <CloudOff className="size-4" strokeWidth={1.5} />
            Outside AI
          </span>
        </div>
      </div>
    </Frame>
  );
}

function InsightAI() {
  const agents = [
    { icon: Globe, name: "Political", level: "HIGH", tone: "bg-primary/15 text-primary" },
    { icon: Scale, name: "Regulatory", level: "MEDIUM", tone: "bg-foreground/10 text-muted-foreground" },
    { icon: Navigation, name: "Logistics", level: "CRITICAL", tone: "bg-[#e5484d]/15 text-[#e5484d]" },
    { icon: Calendar, name: "Schedule", level: "LOW", tone: "bg-positive/15 text-positive" },
  ];
  return (
    <Frame glow="radial-gradient(70% 80% at 70% 30%, rgba(233,180,76,0.14), transparent 70%)">
      <div className="flex h-full flex-col justify-center gap-2 px-5">
        <span className="mb-1 font-mono text-[11px] text-subtle">4 agents · running in parallel</span>
        {agents.map((a) => (
          <div
            key={a.name}
            className="flex items-center gap-3 rounded-[10px] border border-border bg-card px-3 py-1.5 font-mono text-xs text-foreground"
          >
            <a.icon className="size-4 text-primary" strokeWidth={1.5} />
            {a.name}
            <span className="ml-auto text-[11px] text-positive">done</span>
            <span className={cn("w-16 rounded-full py-0.5 text-center text-[10px]", a.tone)}>{a.level}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

function CodeMode() {
  const rows = [
    { name: "Classic MCP", tools: "121 tools", value: "7,775", width: "100%", bar: "bg-foreground/20" },
    { name: "Code Mode", tools: "2 tools", value: "1,322", width: "17%", bar: "bg-gradient-to-r from-primary to-ember" },
  ];
  return (
    <Frame glow="radial-gradient(70% 70% at 80% 20%, rgba(95,159,224,0.14), transparent 70%)">
      <div className="flex h-full flex-col justify-center gap-5 px-5">
        {rows.map((r) => (
          <div key={r.name}>
            <div className="mb-2 flex items-baseline justify-between font-mono text-xs">
              <span className="text-foreground">
                {r.name} <span className="text-subtle">· {r.tools}</span>
              </span>
              <span className="text-foreground tabular-nums">{r.value}</span>
            </div>
            <div className="h-2 rounded-full bg-foreground/[0.06]">
              <div className={cn("h-full rounded-full", r.bar)} style={{ width: r.width }} />
            </div>
          </div>
        ))}
        <span className="self-end rounded-full bg-primary/10 px-2.5 py-1 font-mono text-xs text-primary">−83% tokens per request</span>
      </div>
    </Frame>
  );
}

function Phone({ children }: { children: ReactNode }) {
  return (
    <div className="absolute top-6 left-1/2 w-[188px] -translate-x-1/2 rounded-[26px] border border-foreground/15 bg-secondary p-2 shadow-[0_24px_48px_-20px_rgba(0,0,0,0.8)]">
      <div className="mx-auto mb-2 h-1 w-10 rounded-full bg-foreground/15" />
      <div className="rounded-[18px] bg-background px-3 pt-3 pb-8">{children}</div>
    </div>
  );
}

function CashPilot() {
  const people = [
    { i: "A", c: "bg-primary text-primary-foreground" },
    { i: "S", c: "bg-steel text-background" },
    { i: "L", c: "bg-positive text-background" },
  ];
  return (
    <Frame glow="radial-gradient(60% 70% at 50% 100%, rgba(76,195,138,0.16), transparent 70%)">
      <Phone>
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-medium text-foreground">Flat 4B</span>
          <span className="flex -space-x-1.5">
            {people.map((p) => (
              <span key={p.i} className={cn("grid size-4 place-items-center rounded-full text-[11px] font-semibold ring-2 ring-background", p.c)}>
                {p.i}
              </span>
            ))}
          </span>
        </div>
        <p className="mt-3 text-[11px] text-subtle">You&apos;re owed</p>
        <p className="font-heading text-xl font-medium text-positive tabular-nums">Rs 3,200</p>
        <div className="mt-3 space-y-1.5">
          {[
            ["Groceries", "2,400"],
            ["Internet", "1,800"],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between rounded-[8px] bg-card px-2 py-1.5 text-[11px]">
              <span className="text-muted-foreground">{k} ÷ 3</span>
              <span className="text-foreground tabular-nums">{v}</span>
            </div>
          ))}
        </div>
      </Phone>
    </Frame>
  );
}

function Tadabbur() {
  return (
    <Frame glow="radial-gradient(60% 70% at 50% 100%, rgba(233,180,76,0.14), transparent 70%)">
      <Phone>
        <p className="ml-auto w-fit max-w-[132px] rounded-[12px] rounded-br-[4px] bg-primary/15 px-2.5 py-1.5 text-[11px] leading-snug text-foreground">
          What does the Qur&apos;an say about patience?
        </p>
        <p className="mt-3 text-[11px] text-subtle">Read these verses</p>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {["2:153", "39:10", "103:3"].map((v) => (
            <span key={v} className="rounded-[6px] border border-border bg-card px-1.5 py-0.5 font-mono text-[11px] text-primary">
              {v}
            </span>
          ))}
        </div>
      </Phone>
    </Frame>
  );
}

function McpWarden() {
  const lines = [
    { k: "auth", v: "OAuth 2.1 + PKCE", s: "pass", c: "text-positive" },
    { k: "stdio", v: "shell in tool args", s: "warn", c: "text-primary" },
    { k: "output", v: "results.sarif", s: "", c: "" },
  ];
  return (
    <Frame glow="radial-gradient(70% 70% at 20% 0%, rgba(95,159,224,0.14), transparent 70%)">
      <div className="dark absolute inset-x-4 top-5 rounded-[12px] border border-border bg-background font-mono text-xs text-foreground">
        <div className="flex items-center gap-1.5 border-b border-border px-3 py-2">
          {["bg-[#e5484d]/70", "bg-primary/70", "bg-positive/70"].map((c) => (
            <span key={c} className={cn("size-2 rounded-full", c)} />
          ))}
          <span className="ml-auto text-[11px] text-subtle">planned checks</span>
        </div>
        <div className="space-y-1.5 px-3 py-3">
          <p className="text-foreground">
            <span className="text-subtle">$</span> mcpwarden scan ./server
          </p>
          {lines.map((l) => (
            <p key={l.k} className="flex gap-3">
              <span className="w-12 flex-none text-subtle">{l.k}</span>
              <span className="truncate text-muted-foreground">{l.v}</span>
              {l.s && <span className={cn("ml-auto", l.c)}>{l.s}</span>}
            </p>
          ))}
        </div>
      </div>
    </Frame>
  );
}

function ArenaOS() {
  // The last-unit race from ArenaOS's test suite: 20 buyers, one 201.
  const cells = Array.from({ length: 20 }, (_, i) => i === 6);
  return (
    <Frame glow="radial-gradient(60% 90% at 30% 50%, rgba(233,180,76,0.14), transparent 70%)" className="h-full min-h-52">
      <div className="flex h-full flex-col justify-center gap-4 px-5 py-6">
        <div className="grid grid-cols-10 gap-1.5">
          {cells.map((won, i) => (
            <span
              key={i}
              className={cn(
                "grid h-7 place-items-center rounded-[7px] border font-mono text-[10px]",
                won ? "border-primary/60 bg-primary/10 text-primary" : "border-dashed border-foreground/20 text-subtle"
              )}
            >
              {won ? "201" : "409"}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-[10px] border border-border bg-card px-3 py-2 font-mono text-xs text-foreground">CHECK (stock &gt;= 0)</span>
          <span className="rounded-full bg-primary/10 px-2.5 py-1 font-mono text-xs text-primary">20 buyers · 1 order · stock 0</span>
        </div>
      </div>
    </Frame>
  );
}

function Tutoring() {
  const steps = ["Recording", "Transcript", "Topics", "Quiz", "Report"];
  return (
    <Frame glow="radial-gradient(60% 90% at 70% 50%, rgba(240,122,58,0.14), transparent 70%)">
      <div className="flex h-full flex-wrap content-center items-center justify-center gap-2 px-5 sm:gap-x-0 sm:gap-y-3">
        {steps.map((s, i) => (
          <span key={s} className="flex items-center">
            <span
              className={cn(
                "rounded-[10px] border px-3 py-2 font-mono text-xs",
                i === steps.length - 1 ? "border-primary/50 bg-primary/10 text-primary" : "border-border bg-card text-foreground"
              )}
            >
              {s}
            </span>
            {i < steps.length - 1 && <Connector />}
          </span>
        ))}
      </div>
    </Frame>
  );
}

export const workVisuals: Record<CaseStudy["id"], () => ReactNode> = {
  "nab-eye": NabEye,
  "insight-ai": InsightAI,
  "code-mode": CodeMode,
  cashpilot: CashPilot,
  tadabbur: Tadabbur,
  mcpwarden: McpWarden,
  arenaos: ArenaOS,
  tutoring: Tutoring,
};
