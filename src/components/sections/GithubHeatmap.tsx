"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, GitCommitHorizontal } from "lucide-react";
import { PenUnderline } from "@/components/ui/notebook-elements";
import type {
  ContributionDay,
  GithubHeatmapPayload,
} from "@/app/api/github-contributions/route";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const LEVEL_COLORS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-[#ece4d6] border-[#1f1b16]/10",
  1: "bg-[#efdfbf] border-[#c99a45]/35",
  2: "bg-[#f6c462] border-[#c99a45]/45",
  3: "bg-[#ffae21] border-[#a27b54]/50",
  4: "bg-[#1f1b16] border-[#1f1b16]",
};

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function formatDateLabel(dateStr: string) {
  const [y, m, d] = dateStr.split("-").map(Number);
  if (!y || !m || !d) return dateStr;
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function GithubHeatmap() {
  const [data, setData] = useState<GithubHeatmapPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [hovered, setHovered] = useState<ContributionDay | null>(null);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const res = await fetch("/api/github-contributions");
        if (res.ok) {
          const json = (await res.json()) as GithubHeatmapPayload;
          if (active && Array.isArray(json.contributions)) {
            setData(json);
            setLoading(false);
            return;
          }
        }
      } catch {
        // Fallback below
      }

      try {
        const fallback = await fetch(
          "https://github-contributions-api.jogruber.de/v4/abhinaycoding?y=last"
        );
        if (fallback.ok) {
          const raw = (await fallback.json()) as {
            total?: { lastYear?: number };
            contributions?: ContributionDay[];
          };
          const list = raw.contributions ?? [];
          if (active && list.length > 0) {
            let activeDays = 0;
            let longestStreak = 0;
            let run = 0;
            for (const c of list) {
              if (c.count > 0) {
                activeDays += 1;
                run += 1;
                if (run > longestStreak) longestStreak = run;
              } else {
                run = 0;
              }
            }
            let currentStreak = 0;
            for (let i = list.length - 1; i >= 0; i--) {
              if (list[i].count > 0) currentStreak += 1;
              else if (i === list.length - 1) continue;
              else break;
            }
            setData({
              username: "abhinaycoding",
              totalLastYear:
                raw.total?.lastYear ?? list.reduce((s, d) => s + d.count, 0),
              activeDays,
              longestStreak,
              currentStreak,
              contributions: list,
            });
          }
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, []);

  // Group into Sunday-to-Saturday week columns
  const { weeks, monthLabels } = useMemo(() => {
    if (!data?.contributions.length) {
      return {
        weeks: [] as (ContributionDay | null)[][],
        monthLabels: [] as { col: number; label: string }[],
      };
    }

    const list = data.contributions;
    const firstDate = new Date(`${list[0].date}T00:00:00Z`);
    const leadingEmpty = firstDate.getUTCDay(); // 0 = Sun

    const padded: (ContributionDay | null)[] = [
      ...Array.from({ length: leadingEmpty }, () => null),
      ...list,
    ];

    const cols: (ContributionDay | null)[][] = [];
    for (let i = 0; i < padded.length; i += 7) {
      const slice = padded.slice(i, i + 7);
      while (slice.length < 7) slice.push(null);
      cols.push(slice);
    }

    const labels: { col: number; label: string }[] = [];
    let lastMonth = -1;
    cols.forEach((col, colIdx) => {
      const firstReal = col.find((c): c is ContributionDay => c !== null);
      if (!firstReal) return;
      const monthIdx = Number(firstReal.date.slice(5, 7)) - 1;
      if (monthIdx !== lastMonth) {
        if (labels.length === 0 || colIdx - labels[labels.length - 1].col >= 3) {
          labels.push({ col: colIdx, label: MONTHS[monthIdx] ?? "" });
        }
        lastMonth = monthIdx;
      }
    });

    return { weeks: cols, monthLabels: labels };
  }, [data]);

  return (
    <section
      id="github"
      aria-label="GitHub Contribution Heatmap"
      className="nb-page-gutter relative z-10 pb-10 pt-2 md:pb-14"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: EASE_OUT }}
        className="nb-card p-5 sm:p-7 md:p-8"
      >
        {/* Header */}
        <div className="mb-5 flex flex-col gap-3 border-b border-[#cbc1b2] pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-[#a27b54]">
              <GitCommitHorizontal className="h-3.5 w-3.5" strokeWidth={1.8} />
              <span>COMMIT LOG • @abhinaycoding</span>
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-lg font-bold text-[#1f1b16] sm:text-xl">
                {loading
                  ? "Loading GitHub activity..."
                  : data
                    ? `${data.totalLastYear.toLocaleString()} contributions in the last year`
                    : "GitHub contribution log"}
              </h3>
              <span className="inline-flex items-center gap-1.5 rounded-[2px] bg-[#efdfbf] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1f1b16]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#5a9a4e]" />
                Live
              </span>
            </div>
          </div>

          <a
            href="https://github.com/abhinaycoding"
            target="_blank"
            rel="noopener noreferrer"
            className="nb-pen-link self-start text-xs uppercase tracking-wider sm:self-auto"
          >
            github.com/abhinaycoding
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
            <PenUnderline className="nb-pen-underline" />
          </a>
        </div>

        {/* Heatmap Grid */}
        {loading ? (
          <div className="flex h-36 items-center justify-center rounded-[2px] border border-dashed border-[#cbc1b2] bg-[#f1ebe1]/60 text-xs uppercase tracking-widest text-[#a27b54]">
            Fetching commit ledger...
          </div>
        ) : weeks.length > 0 ? (
          <div className="overflow-x-auto pb-2">
            <div className="w-full min-w-[680px]">
              {/* Month row aligned to grid columns */}
              <div className="mb-1.5 flex items-center gap-2 text-[10px] uppercase tracking-wider text-[#a27b54] sm:gap-3">
                <span className="w-7 shrink-0" aria-hidden />
                <div
                  className="grid flex-1 gap-[3px] sm:gap-[4px]"
                  style={{
                    gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
                  }}
                >
                  {monthLabels.map((m) => (
                    <span
                      key={`${m.col}-${m.label}`}
                      style={{ gridColumnStart: m.col + 1 }}
                      className="whitespace-nowrap"
                    >
                      {m.label}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-stretch gap-2 sm:gap-3">
                {/* Day labels */}
                <div className="grid w-7 shrink-0 grid-rows-7 items-center gap-[3px] text-[10px] text-[#a27b54] sm:gap-[4px]">
                  <span />
                  <span>Mon</span>
                  <span />
                  <span>Wed</span>
                  <span />
                  <span>Fri</span>
                  <span />
                </div>

                {/* Week columns filling full width */}
                <div
                  className="grid flex-1 gap-[3px] sm:gap-[4px]"
                  style={{
                    gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
                  }}
                >
                  {weeks.map((week, wIdx) => (
                    <div
                      key={wIdx}
                      className="grid grid-rows-7 gap-[3px] sm:gap-[4px]"
                    >
                      {week.map((day, dIdx) =>
                        day ? (
                          <button
                            key={day.date}
                            type="button"
                            onMouseEnter={() => setHovered(day)}
                            onFocus={() => setHovered(day)}
                            onMouseLeave={() =>
                              setHovered((curr) =>
                                curr?.date === day.date ? null : curr
                              )
                            }
                            onClick={() => setHovered(day)}
                            aria-label={`${day.count} contributions on ${formatDateLabel(day.date)}`}
                            className={`aspect-square w-full rounded-[2px] border transition-transform duration-150 hover:scale-125 focus-visible:outline-1 focus-visible:outline-[#1f1b16] ${
                              LEVEL_COLORS[day.level]
                            }`}
                          />
                        ) : (
                          <span
                            key={`empty-${wIdx}-${dIdx}`}
                            aria-hidden
                            className="aspect-square w-full"
                          />
                        )
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex h-28 items-center justify-center rounded-[2px] border border-[#cbc1b2] bg-[#f1ebe1]/60 text-xs text-[#4b433a]">
            Could not load live contribution data right now.{" "}
            <a
              href="https://github.com/abhinaycoding"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1.5 font-bold underline"
            >
              View on GitHub ↗
            </a>
          </div>
        )}

        {/* Footer: Interactive Readout + Stats + Legend */}
        <div className="mt-4 flex flex-col gap-3 border-t border-[#cbc1b2] pt-4 text-xs text-[#4b433a] lg:flex-row lg:items-center lg:justify-between">
          <div className="min-h-[1.25rem] text-xs">
            {hovered ? (
              <span>
                <strong className="text-[#1f1b16]">
                  {hovered.count === 0
                    ? "No contributions"
                    : `${hovered.count} contribution${hovered.count === 1 ? "" : "s"}`}
                </strong>{" "}
                on {formatDateLabel(hovered.date)}
              </span>
            ) : (
              <span className="text-[#a27b54]">
                Hover or tap any square to inspect daily commit count.
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {data && (
              <div className="flex flex-wrap items-center gap-4 text-[11px] uppercase tracking-wider">
                <span>
                  Active:{" "}
                  <strong className="text-[#1f1b16]">{data.activeDays}d</strong>
                </span>
                <span>
                  Best Streak:{" "}
                  <strong className="text-[#1f1b16]">
                    {data.longestStreak}d
                  </strong>
                </span>
                <span>
                  Current:{" "}
                  <strong className="text-[#1f1b16]">
                    {data.currentStreak}d
                  </strong>
                </span>
              </div>
            )}

            <div className="flex items-center gap-1.5 text-[11px] text-[#a27b54]">
              <span>Less</span>
              {([0, 1, 2, 3, 4] as const).map((lvl) => (
                <span
                  key={lvl}
                  className={`h-[10px] w-[10px] rounded-[1.5px] border ${LEVEL_COLORS[lvl]}`}
                />
              ))}
              <span>More</span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
