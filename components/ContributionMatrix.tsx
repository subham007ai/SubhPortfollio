"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import { profile } from "@/content/profile";

type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

type GitHubStats = {
  username: string;
  totalLastYear: number;
  activeDays: number;
  longestStreak: number;
  currentStreak: number;
  bestWeekday: string | null;
  peakDay: { date: string; count: number } | null;
  contributions: ContributionDay[];
};

type MatrixMode = "pins" | "ascii";

const ASCII_GLYPHS = ["·", ":", "+", "#", "@"] as const;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTH_FULL = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

export default function ContributionMatrix() {
  const [stats, setStats] = useState<GitHubStats | null>(null);
  const [failed, setFailed] = useState(false);
  const [mode, setMode] = useState<MatrixMode>("pins");
  const [hovered, setHovered] = useState<ContributionDay | null>(null);
  const [selectedMonth, setSelectedMonth] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/github")
      .then(res => (res.ok ? res.json() : null))
      .then((data: GitHubStats | null) => {
        if (!active) return;
        if (data && Array.isArray(data.contributions) && data.contributions.length > 0) {
          setStats(data);
        } else {
          setFailed(true);
        }
      })
      .catch(() => {
        if (active) setFailed(true);
      });
    return () => {
      active = false;
    };
  }, []);

  // Group daily contributions into 7-day Sunday-to-Saturday columns
  const { weeks, monthLabels } = useMemo(() => {
    if (!stats?.contributions.length) {
      return {
        weeks: [] as (ContributionDay | null)[][],
        monthLabels: [] as { col: number; label: string; ym: string }[]
      };
    }

    const items = stats.contributions;
    const firstDate = new Date(items[0].date + "T00:00:00Z");
    const leadingPad = firstDate.getUTCDay();
    const padded: (ContributionDay | null)[] = [
      ...Array.from({ length: leadingPad }, () => null),
      ...items
    ];

    const cols: (ContributionDay | null)[][] = [];
    for (let i = 0; i < padded.length; i += 7) {
      const slice = padded.slice(i, i + 7);
      while (slice.length < 7) slice.push(null);
      cols.push(slice);
    }

    const labels: { col: number; label: string; ym: string }[] = [];
    let lastYm = "";
    cols.forEach((week, colIdx) => {
      const firstReal = week.find((d): d is ContributionDay => d !== null);
      if (!firstReal) return;
      const ym = firstReal.date.slice(0, 7);
      const month = Number(firstReal.date.slice(5, 7)) - 1;
      if (ym !== lastYm) {
        if (!labels.length || colIdx - labels[labels.length - 1].col >= 3) {
          labels.push({ col: colIdx, label: MONTHS[month], ym });
        }
        lastYm = ym;
      }
    });

    return { weeks: cols, monthLabels: labels };
  }, [stats]);

  const monthSummary = useMemo(() => {
    if (!selectedMonth || !stats?.contributions.length) return null;
    let total = 0;
    let active = 0;
    for (const day of stats.contributions) {
      if (day.date.startsWith(selectedMonth)) {
        total += day.count;
        if (day.count > 0) active += 1;
      }
    }
    const mIdx = Number(selectedMonth.slice(5, 7)) - 1;
    return {
      name: `${MONTH_FULL[mIdx]} ${selectedMonth.slice(0, 4)}`,
      total,
      active
    };
  }, [selectedMonth, stats]);

  // Scroll horizontal matrix to latest weeks on narrow screens once loaded
  useEffect(() => {
    const el = scrollRef.current;
    if (!el || !weeks.length) return;
    el.scrollLeft = el.scrollWidth;
  }, [weeks.length]);

  const githubUrl = profile.socials.github;

  return (
    <section id="open-source" className="band home-block" aria-labelledby="contrib-heading">
      <div className="inset">
        <div className="section-line">
          <div className="section-line-title">
            <span className="dot-matrix">04 · Open Source</span>
            <h2 id="contrib-heading">Contributions</h2>
          </div>
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              className="pressable"
            >
              <Github size={14} />
              <span>@{stats?.username ?? "subham007ai"}</span>
              <ArrowUpRight size={14} />
            </a>
          )}
        </div>

        <div className="contrib-card">
          <div className="contrib-head">
            <div className="contrib-readout tabular" aria-live="polite">
              {hovered ? (
                <>
                  <strong>{hovered.count}</strong>{" "}
                  <span>
                    {hovered.count === 1 ? "contribution" : "contributions"} on {hovered.date}
                  </span>
                </>
              ) : monthSummary ? (
                <>
                  <strong>{monthSummary.total}</strong>{" "}
                  <span>
                    in {monthSummary.name} · {monthSummary.active} active days
                  </span>
                </>
              ) : stats ? (
                <>
                  <strong>{stats.totalLastYear}</strong>{" "}
                  <span>contributions · {stats.activeDays} active days</span>
                </>
              ) : failed ? (
                <span>Live contribution graph unavailable right now.</span>
              ) : (
                <span>Loading live contribution matrix…</span>
              )}
            </div>

            <div className="contrib-mode-switch" role="group" aria-label="Heatmap visualization style">
              {(["pins", "ascii"] as MatrixMode[]).map(m => (
                <button
                  key={m}
                  type="button"
                  className="contrib-mode-btn pressable"
                  aria-pressed={mode === m}
                  onClick={() => setMode(m)}
                >
                  {m === "pins" ? "Pins" : "ASCII"}
                </button>
              ))}
            </div>
          </div>

          {weeks.length > 0 ? (
            <div
              ref={scrollRef}
              className="contrib-scroll no-scrollbar"
              onMouseLeave={() => setHovered(null)}
            >
              <div
                className="contrib-months"
                style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
              >
                {weeks.map((_, colIdx) => {
                  const found = monthLabels.find(m => m.col === colIdx);
                  return (
                    <span key={colIdx} className="contrib-month-cell">
                      {found ? (
                        <button
                          type="button"
                          className={selectedMonth === found.ym ? "contrib-month-btn contrib-month-active" : "contrib-month-btn"}
                          aria-pressed={selectedMonth === found.ym}
                          onClick={() => setSelectedMonth(prev => (prev === found.ym ? null : found.ym))}
                        >
                          {found.label}
                        </button>
                      ) : null}
                    </span>
                  );
                })}
              </div>

              <div
                className="contrib-grid"
                style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
                role="grid"
                aria-label="52-week GitHub contribution heatmap"
              >
                {weeks.map((week, wIdx) => (
                  <div key={wIdx} className="contrib-col">
                    {week.map((day, dIdx) => {
                      if (!day) {
                        return <span key={dIdx} className="contrib-empty" aria-hidden="true" />;
                      }

                      const dimmed = Boolean(selectedMonth && !day.date.startsWith(selectedMonth));

                      if (mode === "ascii") {
                        return (
                          <button
                            key={day.date}
                            type="button"
                            className={`contrib-cell contrib-ascii lvl-${day.level}${dimmed ? " contrib-dim" : ""}`}
                            aria-label={`${day.date}: ${day.count} contributions`}
                            onMouseEnter={() => setHovered(day)}
                            onFocus={() => setHovered(day)}
                            onClick={() => setHovered(day)}
                          >
                            {ASCII_GLYPHS[day.level]}
                          </button>
                        );
                      }

                      return (
                        <button
                          key={day.date}
                          type="button"
                          className={`contrib-cell contrib-pin lvl-${day.level}${dimmed ? " contrib-dim" : ""}`}
                          aria-label={`${day.date}: ${day.count} contributions`}
                          onMouseEnter={() => setHovered(day)}
                          onFocus={() => setHovered(day)}
                          onClick={() => setHovered(day)}
                        >
                          <span aria-hidden="true" />
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          ) : !failed ? (
            <div className="contrib-skeleton" aria-hidden="true" />
          ) : null}

          <div className="contrib-foot">
            <div className="contrib-telemetry dot-matrix tabular">
              {stats ? (
                <>
                  <span>Longest streak: {stats.longestStreak}d</span>
                  {stats.currentStreak > 0 && <span>Active: {stats.currentStreak}d</span>}
                  {stats.bestWeekday && <span>Most active: {stats.bestWeekday}</span>}
                  {stats.peakDay && <span>Peak: {stats.peakDay.count} ({stats.peakDay.date})</span>}
                </>
              ) : (
                <span>GitHub Public Activity</span>
              )}
            </div>
            <div className="contrib-legend" aria-hidden="true">
              <span>Less</span>
              {mode === "pins" ? (
                <>
                  <i className="contrib-pin lvl-0"><b /></i>
                  <i className="contrib-pin lvl-1"><b /></i>
                  <i className="contrib-pin lvl-2"><b /></i>
                  <i className="contrib-pin lvl-3"><b /></i>
                  <i className="contrib-pin lvl-4"><b /></i>
                </>
              ) : (
                ASCII_GLYPHS.map((g, i) => (
                  <span key={g} className={`contrib-ascii-legend lvl-${i}`}>
                    {g}
                  </span>
                ))
              )}
              <span>More</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
