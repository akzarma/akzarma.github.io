import { readFileSync } from "node:fs";
import path from "node:path";

import type { TimelineEntry } from "@/content/experience";

/** One day of GitHub's contribution graph; level is GitHub's own 0-4 shading. */
export type ContributionDay = { date: string; level: 0 | 1 | 2 | 3 | 4; count: number };
export type ContributionCalendar = { total: number; days: ContributionDay[] };
export type OpenSource = { year: number; total: number; prsToOthers: number; otherProjects: number };

type GitHubData = { fetchedAt: string | null; calendar: ContributionCalendar | null; openSource: OpenSource | null };

const isNum = (n: unknown): n is number => typeof n === "number" && Number.isFinite(n);

function isCalendar(c: unknown): c is ContributionCalendar {
  const v = c as ContributionCalendar | null;
  return !!v && isNum(v.total) && Array.isArray(v.days) && v.days.length > 0 && v.days.every((d) => typeof d.date === "string" && isNum(d.level) && isNum(d.count));
}

function isOpenSource(o: unknown): o is OpenSource {
  const v = o as OpenSource | null;
  return !!v && isNum(v.year) && isNum(v.total) && isNum(v.prsToOthers) && isNum(v.otherProjects);
}

/**
 * What scripts/github-data.mjs fetched before this build. A part is null when
 * it was not available, and the page leaves out what depends on it.
 */
export function githubData(): GitHubData {
  try {
    const raw = JSON.parse(readFileSync(path.join(process.cwd(), ".data", "github.json"), "utf8"));
    return {
      fetchedAt: typeof raw.fetchedAt === "string" ? raw.fetchedAt : null,
      calendar: isCalendar(raw.calendar) ? raw.calendar : null,
      openSource: isOpenSource(raw.openSource) ? raw.openSource : null,
    };
  } catch {
    return { fetchedAt: null, calendar: null, openSource: null };
  }
}

/** A floor for display, so the figure stays true as it grows: 174 -> "170+", 93 -> "90+", 7 -> "7+". */
export function atLeast(n: number) {
  const step = n >= 1000 ? 100 : n >= 20 ? 10 : 1;
  return `${new Intl.NumberFormat("en-GB").format(Math.floor(n / step) * step)}+`;
}

/** The Experience milestone for this year's open-source work. */
export function openSourceMilestone(os: OpenSource): TimelineEntry {
  const others =
    os.prsToOthers > 0
      ? `, including ${atLeast(os.prsToOthers)} pull requests to ${atLeast(os.otherProjects)} projects run by other people`
      : "";
  return {
    id: "open-source",
    kind: "milestone",
    when: String(os.year),
    date: `${os.year}-12`,
    title: `${atLeast(os.total)} open-source contributions`,
    summary: `Commits, pull requests, issues and reviews in public repositories on GitHub${others}.`,
  };
}
