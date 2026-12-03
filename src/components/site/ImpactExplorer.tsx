import { useState } from "react";
import { CountUp } from "@/components/site/Reveal";
import { cn } from "@/lib/utils";

export type ImpactTabItem = {
  id: string;
  label: string;
  eyebrow: string;
  heroValue: number;
  heroPrefix?: string;
  heroSuffix?: string;
  heroUnit: string;
  story: string;
  metrics: {
    label: string;
    value: string;
    detail?: string;
    /** Optional proportional fill (0..100) rendered as a minimalist editorial hairline bar. */
    barPct?: number;
  }[];
};

export type ImpactSummaryStat = {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
};

/**
 * Progressive-disclosure Impact Explorer.
 *
 * Replaces static multi-grid metric dumps with:
 * 1. A crisp 4-figure executive summary bar (scannable in 3 seconds).
 * 2. A minimalist editorial underline channel switcher revealing ONE channel
 *    at a time: 1 monumental hero metric + 1-sentence narrative on the left,
 *    and 2–3 clean supporting indicators with subtle proportional bars on the right.
 */
export function ImpactExplorer({
  summary,
  tabs,
}: {
  summary: ImpactSummaryStat[];
  tabs: ImpactTabItem[];
}) {
  const [activeId, setActiveId] = useState(tabs[0]?.id ?? "");
  const active = tabs.find((t) => t.id === activeId) ?? tabs[0];

  if (!active) return null;

  return (
    <div className="mt-14">
      {/* 1. Executive Summary Strip — 4 anchor numbers at a glance */}
      <div className="grid grid-cols-2 gap-x-8 gap-y-8 border-y border-white/20 py-10 lg:grid-cols-4">
        {summary.map((s) => (
          <div key={s.label}>
            <p className="text-4xl font-bold leading-none tracking-tight text-white tabular-nums md:text-5xl">
              <CountUp
                value={s.value}
                {...(s.prefix ? { prefix: s.prefix } : {})}
                {...(s.suffix ? { suffix: s.suffix } : {})}
              />
            </p>
            <p className="mt-2.5 text-sm leading-snug text-primary-foreground/85">{s.label}</p>
          </div>
        ))}
      </div>

      {/* 2. Interactive Channel Switcher (clean editorial underline tabs) */}
      <div className="mt-14">
        <p className="ds-eyebrow text-primary-foreground/75">
          Explore os resultados por frente
        </p>

        <div
          role="tablist"
          aria-label="Resultados por canal"
          className="mt-5 flex gap-6 overflow-x-auto border-b border-white/20 sm:gap-9"
        >
          {tabs.map((tab) => {
            const isSelected = tab.id === active.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`impact-tab-${tab.id}`}
                aria-selected={isSelected}
                aria-controls={`impact-panel-${tab.id}`}
                onClick={() => setActiveId(tab.id)}
                className={cn(
                  "relative shrink-0 pb-4 text-sm font-semibold tracking-wide transition-colors sm:text-base",
                  isSelected
                    ? "text-white"
                    : "text-primary-foreground/65 hover:text-primary-foreground/95",
                )}
              >
                {tab.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 bottom-0 h-0.5 transition-all duration-300",
                    isSelected ? "bg-accent-light opacity-100" : "bg-transparent opacity-0",
                  )}
                />
              </button>
            );
          })}
        </div>

        {/* 3. Dynamic Split Panel — ONE focused channel story at a time */}
        <div
          key={active.id}
          role="tabpanel"
          id={`impact-panel-${active.id}`}
          aria-labelledby={`impact-tab-${active.id}`}
          className="mt-12 grid items-center gap-12 animate-in fade-in slide-in-from-bottom-2 duration-300 lg:grid-cols-12"
        >
          {/* Left: Hero figure + narrative context */}
          <div className="lg:col-span-6">
            <p className="ds-eyebrow text-accent-light">
              {active.eyebrow}
            </p>
            <p className="mt-4 text-6xl font-bold leading-none tracking-[-0.025em] text-accent-light tabular-nums sm:text-7xl xl:text-[5.5rem]">
              {active.heroPrefix ?? ""}
              {active.heroValue.toLocaleString("pt-BR")}
              {active.heroSuffix ?? ""}
            </p>
            <p className="mt-3 text-xl font-semibold text-white">{active.heroUnit}</p>
            <p className="mt-5 max-w-lg text-base leading-[1.7] text-primary-foreground/90">
              {active.story}
            </p>
          </div>

          {/* Right: 2–3 clear supporting indicators with minimalist proportion lines */}
          <div className="lg:col-span-6 lg:border-l lg:border-white/15 lg:pl-12">
            <dl className="divide-y divide-white/15">
              {active.metrics.map((m) => (
                <div key={m.label} className="py-5 first:pt-0 last:pb-0">
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-base font-medium text-primary-foreground/95">{m.label}</dt>
                    <dd className="shrink-0 text-2xl font-bold tracking-tight text-white tabular-nums sm:text-3xl">
                      {m.value}
                    </dd>
                  </div>
                  {m.detail && (
                    <p className="mt-1 text-sm text-primary-foreground/75">{m.detail}</p>
                  )}
                  {typeof m.barPct === "number" && (
                    <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/15">
                      <div
                        className="h-full rounded-full bg-accent-light transition-all duration-500"
                        style={{ width: `${Math.max(4, Math.min(100, m.barPct))}%` }}
                      />
                    </div>
                  )}
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
