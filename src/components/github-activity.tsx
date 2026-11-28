"use client";

/*
  Live GitHub activity: three figures (contributions, longest streak, public
  repos) above one contribution heatmap, which is the section's single
  chart, and a pointer to what is being built now. Current streak and
  follower counts are deliberately not shown.
  Tries our own /api/github-stats route first (server-side token, includes
  private-repo contributions); if that's not configured it falls back to the
  public GitHub REST API (repos/followers) and the github-contributions-api.jogruber.de
  proxy (public contributions only). Until real data arrives the figures show
  a dash, and if every source fails the panel says so; it never shows
  invented numbers. On narrow screens the heatmap starts scrolled to the
  most recent weeks.
*/
import { useEffect, useRef, useState } from "react";
import { Activity, ArrowUpRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/section-heading";
import { site } from "@/lib/data";

const MS = 86400000;
const LEVEL_COLORS = [
  "color-mix(in oklab, var(--foreground) 7%, transparent)",
  "color-mix(in oklab, var(--primary) 30%, transparent)",
  "color-mix(in oklab, var(--primary) 52%, transparent)",
  "color-mix(in oklab, var(--primary) 76%, transparent)",
  "var(--primary)",
];

type ByDate = Record<string, number>;
type Cell = { level: number; future: boolean };
type Stats = {
  total: number;
  current: number;
  longest: number;
  repos: number;
  followers: number;
};

function fmt(d: Date) {
  const m = d.getMonth() + 1;
  const day = d.getDate();
  return `${d.getFullYear()}-${m < 10 ? "0" + m : m}-${day < 10 ? "0" + day : day}`;
}

function today() {
  const t = new Date();
  t.setHours(0, 0, 0, 0);
  return t;
}

function levelFor(count: number) {
  return count === 0 ? 0 : count < 3 ? 1 : count < 6 ? 2 : count < 10 ? 3 : 4;
}

function buildWeeks(byDate: ByDate) {
  const t = today();
  const start = new Date(t);
  start.setDate(t.getDate() - t.getDay() - 52 * 7);
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const weeks: Cell[][] = [];
  const months: { index: number; label: string }[] = [];
  let prev = -1;
  const cur = new Date(start);
  for (let w = 0; w < 53; w++) {
    const col: Cell[] = [];
    for (let d = 0; d < 7; d++) {
      col.push({ level: levelFor(byDate[fmt(cur)] ?? 0), future: cur.getTime() > t.getTime() });
      cur.setTime(cur.getTime() + MS);
    }
    const first = new Date(start.getTime() + w * 7 * MS);
    if (first.getMonth() !== prev && first.getDate() <= 7) {
      months.push({ index: w, label: MON[first.getMonth()] });
      prev = first.getMonth();
    }
    weeks.push(col);
  }
  return { weeks, months };
}

function computeStats(byDate: ByDate) {
  const t = today();
  let total = 0;
  let longest = 0;
  let run = 0;
  for (let i = 364; i >= 0; i--) {
    const c = byDate[fmt(new Date(t.getTime() - i * MS))] ?? 0;
    total += c;
    if (c > 0) {
      run++;
      if (run > longest) longest = run;
    } else run = 0;
  }
  let current = 0;
  for (let i = 0; i < 400; i++) {
    const c = byDate[fmt(new Date(t.getTime() - i * MS))] ?? 0;
    if (c > 0) current++;
    else break;
  }
  return { total, longest, current };
}

function fnum(n: number) {
  return (n || 0).toLocaleString("en-US");
}

function Heatmap({ weeks, months }: { weeks: Cell[][]; months: { index: number; label: string }[] }) {
  const cols = weeks.length
    ? weeks
    : Array.from({ length: 53 }, () => Array.from({ length: 7 }, () => ({ level: 0, future: false })));
  const monthAt: Record<number, string> = {};
  months.forEach((m) => (monthAt[m.index] = m.label));
  const dayLabels = ["", "Mon", "", "Wed", "", "Fri", ""];
  return (
    <div className="inline-block">
      <div className="ml-[30px] flex h-[15px]">
        {cols.map((_, i) => (
          <div key={i} className="w-[15px] flex-none font-mono text-xs whitespace-nowrap text-subtle">
            {monthAt[i] || ""}
          </div>
        ))}
      </div>
      <div className="flex">
        <div className="mr-1.5 flex w-6 flex-col gap-[3px]">
          {dayLabels.map((l, i) => (
            <div key={i} className="h-3 text-right font-mono text-[11px] leading-3 text-subtle">
              {l}
            </div>
          ))}
        </div>
        <div className="flex gap-[3px]">
          {cols.map((col, ci) => (
            <div key={ci} className="flex flex-col gap-[3px]">
              {col.map((c, ri) => (
                <div
                  key={ri}
                  className="size-3 rounded-[3px]"
                  style={{ background: LEVEL_COLORS[c.level], opacity: c.future ? 0 : 1 }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function GithubActivity() {
  const [stats, setStats] = useState<Stats>({ total: 0, current: 0, longest: 0, repos: 0, followers: 0 });
  const [weeks, setWeeks] = useState<Cell[][]>([]);
  const [months, setMonths] = useState<{ index: number; label: string }[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const scroller = useRef<HTMLDivElement>(null);
  const targets = useRef<Stats>({ total: 0, current: 0, longest: 0, repos: 0, followers: 0 });
  const raf = useRef(0);

  useEffect(() => {
    const animate = (t: Stats) => {
      cancelAnimationFrame(raf.current);
      const from = { ...targets.current };
      targets.current = t;
      const dur = 950;
      const st = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - st) / dur);
        const e = 1 - Math.pow(1 - p, 3);
        setStats({
          total: Math.round(from.total + (t.total - from.total) * e),
          current: Math.round(from.current + (t.current - from.current) * e),
          longest: Math.round(from.longest + (t.longest - from.longest) * e),
          repos: Math.round(from.repos + (t.repos - from.repos) * e),
          followers: Math.round(from.followers + (t.followers - from.followers) * e),
        });
        if (p < 1) raf.current = requestAnimationFrame(tick);
      };
      raf.current = requestAnimationFrame(tick);
    };

    const apply = (byDate: ByDate, extra?: { repos: number; followers: number }) => {
      const built = buildWeeks(byDate);
      const s = computeStats(byDate);
      setWeeks(built.weeks);
      setMonths(built.months);
      setStatus("ready");
      animate({
        ...s,
        repos: extra?.repos ?? targets.current.repos,
        followers: extra?.followers ?? targets.current.followers,
      });
    };

    (async () => {
      try {
        const r = await fetch("/api/github-stats");
        if (r.ok) {
          const j = await r.json();
          if (j?.byDate) {
            apply(j.byDate, { repos: j.repos, followers: j.followers });
            return;
          }
        }
      } catch {}

      let extra: { repos: number; followers: number } | undefined;
      try {
        const r = await fetch(`https://api.github.com/users/${site.githubUser}`);
        if (r.ok) {
          const j = await r.json();
          extra = { repos: j.public_repos, followers: j.followers };
        }
      } catch {}
      try {
        const r = await fetch(`https://github-contributions-api.jogruber.de/v4/${site.githubUser}?y=last`);
        if (r.ok) {
          const j = await r.json();
          if (Array.isArray(j?.contributions)) {
            const byDate: ByDate = {};
            for (const c of j.contributions) byDate[c.date] = c.count;
            apply(byDate, extra);
            return;
          }
        }
      } catch {}
      if (extra) {
        animate({ ...targets.current, ...extra });
        setStatus("ready");
      } else setStatus("error");
    })();

    return () => cancelAnimationFrame(raf.current);
  }, []);

  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, [weeks]);

  const show = (n: number) => (status === "ready" ? fnum(n) : "—");
  const tiles = [
    { value: show(stats.total), label: "Contributions, last year" },
    { value: show(stats.longest), label: "Longest streak, days" },
    { value: show(stats.repos), label: "Public repositories" },
  ];

  return (
    <Section id="github" label="GitHub activity" band>
        <SectionHeading
          icon={Activity}
          label="GitHub activity"
          title="Building in the open"
          description="Live from GitHub, refreshed on every visit."
        />

        <div className="relative overflow-hidden rounded-[24px] border border-border bg-card p-6 sm:p-8">
          <div aria-hidden className="pointer-events-none absolute -top-24 right-0 h-64 w-2/3 bg-[radial-gradient(closest-side,rgba(233,180,76,0.12),transparent)]" />
          <dl className="relative grid grid-cols-3 gap-x-4 sm:gap-x-6">
            {tiles.map((t) => (
              <div key={t.label} className="flex flex-col-reverse gap-2">
                <dt className="text-[13px] text-subtle">{t.label}</dt>
                <dd className="font-heading text-[26px] leading-none font-medium text-foreground tabular-nums sm:text-[32px]">
                  {t.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 border-t border-border pt-6">
            <div className="mb-4 flex items-center justify-between gap-3">
              <span className="text-sm font-medium text-foreground">Contributions, last 12 months</span>
              <div aria-hidden className="hidden items-center gap-2 font-mono text-xs text-subtle sm:flex">
                <span>Less</span>
                {LEVEL_COLORS.map((c) => (
                  <span key={c} className="size-[11px] rounded-[3px]" style={{ background: c }} />
                ))}
                <span>More</span>
              </div>
            </div>
            {status === "error" ? (
              <p className="py-8 text-sm text-muted-foreground">
                GitHub didn&apos;t respond just now. The full history is on the profile.
              </p>
            ) : (
              <div ref={scroller} className="overflow-x-auto pb-1">
                <Heatmap weeks={weeks} months={months} />
              </div>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
            <a
              href={`${site.github}/mcpwarden`}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <span className="text-foreground">Now building:</span> mcpwarden, an MCP security scanner in Go
              <ArrowUpRight className="size-4 text-subtle" strokeWidth={1.5} />
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-1 text-sm font-medium text-foreground transition-colors hover:text-primary"
            >
              View profile
              <ArrowUpRight className="size-4 text-subtle" strokeWidth={1.5} />
            </a>
          </div>
        </div>
    </Section>
  );
}
