import { NextResponse } from "next/server";

export const revalidate = 3600;

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GithubHeatmapPayload {
  username: string;
  totalLastYear: number;
  activeDays: number;
  longestStreak: number;
  currentStreak: number;
  contributions: ContributionDay[];
}

const USERNAME = "abhinaycoding";

function computeStats(contributions: ContributionDay[]) {
  let activeDays = 0;
  let longestStreak = 0;
  let running = 0;

  for (const day of contributions) {
    if (day.count > 0) {
      activeDays += 1;
      running += 1;
      if (running > longestStreak) longestStreak = running;
    } else {
      running = 0;
    }
  }

  // Current streak (allowing today to be 0 if not committed yet today)
  let currentStreak = 0;
  for (let i = contributions.length - 1; i >= 0; i--) {
    const day = contributions[i];
    if (day.count > 0) {
      currentStreak += 1;
    } else if (i === contributions.length - 1) {
      continue;
    } else {
      break;
    }
  }

  return { activeDays, longestStreak, currentStreak };
}

async function fetchFromPrimary(): Promise<GithubHeatmapPayload | null> {
  const res = await fetch(
    `https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`,
    { next: { revalidate: 3600 } }
  );
  if (!res.ok) return null;
  const data = (await res.json()) as {
    total?: { lastYear?: number };
    contributions?: ContributionDay[];
  };
  const contributions = Array.isArray(data.contributions) ? data.contributions : [];
  if (contributions.length === 0) return null;

  const totalLastYear =
    data.total?.lastYear ?? contributions.reduce((sum, d) => sum + d.count, 0);
  const { activeDays, longestStreak, currentStreak } = computeStats(contributions);

  return {
    username: USERNAME,
    totalLastYear,
    activeDays,
    longestStreak,
    currentStreak,
    contributions,
  };
}

async function fetchFromGithubHtml(): Promise<GithubHeatmapPayload | null> {
  const res = await fetch(`https://github.com/users/${USERNAME}/contributions`, {
    headers: { "User-Agent": "portfolio-heatmap" },
    next: { revalidate: 3600 },
  });
  if (!res.ok) return null;
  const html = await res.text();

  const dayRegex =
    /data-date="(\d{4}-\d{2}-\d{2})"[^>]*data-level="([0-4])"[^>]*>(?:<span[^>]*>([^<]*)<\/span>)?/g;
  const parsed: ContributionDay[] = [];
  let match: RegExpExecArray | null;

  while ((match = dayRegex.exec(html)) !== null) {
    const date = match[1];
    const level = Number(match[2]) as 0 | 1 | 2 | 3 | 4;
    const text = match[3] ?? "";
    const countMatch = text.match(/(\d+)\s+contribution/);
    const count = countMatch ? Number(countMatch[1]) : level === 0 ? 0 : level * 2;
    parsed.push({ date, count, level });
  }

  if (parsed.length === 0) return null;
  parsed.sort((a, b) => a.date.localeCompare(b.date));

  const totalMatch = html.match(/([\d,]+)\s+contributions?\s+in the last year/i);
  const totalLastYear = totalMatch
    ? Number(totalMatch[1].replace(/,/g, ""))
    : parsed.reduce((sum, d) => sum + d.count, 0);

  const { activeDays, longestStreak, currentStreak } = computeStats(parsed);

  return {
    username: USERNAME,
    totalLastYear,
    activeDays,
    longestStreak,
    currentStreak,
    contributions: parsed,
  };
}

export async function GET() {
  try {
    const payload = (await fetchFromPrimary()) ?? (await fetchFromGithubHtml());
    if (!payload) {
      return NextResponse.json(
        { error: "Unable to load GitHub contributions" },
        { status: 502 }
      );
    }
    return NextResponse.json(payload);
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch GitHub contributions" },
      { status: 500 }
    );
  }
}
