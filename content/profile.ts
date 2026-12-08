/**
 * Facts about Akshay. Everything here comes from the previous version of this
 * site (index.html, ai.txt, project pages), its unfinished drafts in git
 * history, or Akshay himself. Nothing is estimated or rounded up.
 */
export const profile = {
  name: "Akshay Kumar Sharma",
  shortName: "Akshay",
  handle: "akzarma",
  role: "Full-stack and AI engineer",
  email: "akzarma@gmail.com",
  /** Google Calendar booking page for a 30-minute call. */
  booking: "https://calendar.app.google/fq4A7R8FwtGom2PC6",
  /** First lines of code: class 11, in 2012 (from Akshay, December 2026). */
  codingSince: 2012,
  /** Lines of code tracked since 2014, as published on the previous site (Feb 2026). */
  lines: { since: 2014, work: 1_006_891, personal: 625_356, asOf: "February 2026" },
  quote: "English is the new programming language.",
  socials: [
    { label: "GitHub", href: "https://github.com/akzarma", handle: "akzarma" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/akzarma", handle: "in/akzarma" },
    { label: "X", href: "https://x.com/akzarma", handle: "@akzarma" },
  ],
} as const;

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://akzarma.github.io").replace(/\/$/, "");
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Absolute URL for metadata, sitemaps and structured data. */
export function absoluteUrl(path = "/") {
  return `${siteUrl}${basePath}${path === "/" ? "/" : path}`;
}

/** Path to a file in public/, with the base path applied (for plain hrefs). */
export function asset(path: string) {
  return `${basePath}${path}`;
}
