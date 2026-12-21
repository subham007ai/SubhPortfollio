import { NextResponse } from "next/server";

const USERNAME = "subham007ai";
const WEEKDAYS = ["Sundays", "Mondays", "Tuesdays", "Wednesdays", "Thursdays", "Fridays", "Saturdays"];

export type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

export type GitHubStats = {
  username: string;
  totalLastYear: number;
  activeDays: number;
  longestStreak: number;
  currentStreak: number;
  bestWeekday: string | null;
  peakDay: { date: string; count: number } | null;
  contributions: ContributionDay[];
};

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`,
      {
        next: { revalidate: 1800 },
        headers: { Accept: "application/json" }
      }
    );

    if (!res.ok) {
      return NextResponse.json({ error: "Upstream unavailable" }, { status: 502 });
    }

    const raw = (await res.json()) as {
      total?: { lastYear?: number };
      contributions?: ContributionDay[];
    };

    const list = Array.isArray(raw.contributions) ? raw.contributions : [];
    const totalLastYear =
      typeof raw.total?.lastYear === "number"
        ? raw.total.lastYear
        : list.reduce((sum, d) => sum + (d.count || 0), 0);

    let activeDays = 0;
    let longestStreak = 0;
    let runningStreak = 0;
    let peakDay: { date: string; count: number } | null = null;
    const weekdayTotals = [0, 0, 0, 0, 0, 0, 0];

    for (const day of list) {
      if (day.count > 0) {
        activeDays += 1;
        runningStreak += 1;
        if (runningStreak > longestStreak) longestStreak = runningStreak;
        const dow = new Date(day.date + "T00:00:00Z").getUTCDay();
        weekdayTotals[dow] += day.count;
      } else {
        runningStreak = 0;
      }
      if (!peakDay || day.count > peakDay.count) {
        if (day.count > 0) peakDay = { date: day.date, count: day.count };
      }
    }

    // Current trailing streak (allow today = 0 if yesterday was active)
    let currentStreak = 0;
    if (list.length > 0) {
      let idx = list.length - 1;
      if (list[idx].count === 0 && idx > 0) idx -= 1;
      while (idx >= 0 && list[idx].count > 0) {
        currentStreak += 1;
        idx -= 1;
      }
    }

    const maxWeekdayCount = Math.max(...weekdayTotals);
    const bestWeekday =
      maxWeekdayCount > 0 ? WEEKDAYS[weekdayTotals.indexOf(maxWeekdayCount)] : null;

    const payload: GitHubStats = {
      username: USERNAME,
      totalLastYear,
      activeDays,
      longestStreak,
      currentStreak,
      bestWeekday,
      peakDay,
      contributions: list
    };

    return NextResponse.json(payload, {
      headers: {
        "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=3600"
      }
    });
  } catch {
    return NextResponse.json({ error: "Failed to fetch GitHub contributions" }, { status: 500 });
  }
}
