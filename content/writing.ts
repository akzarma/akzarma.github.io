export type Post = {
  slug?: string;
  title: string;
  summary: string;
  date: string;
  /** ISO date for metadata and sorting. */
  iso: string;
  where: string;
  href: string;
  external?: boolean;
  /** Original location when the post first appeared elsewhere. */
  canonical?: string;
};

export const writing: Post[] = [
  {
    slug: "i-sleep-my-agents-keep-working",
    title: "I sleep. My agents keep working.",
    summary:
      "How I built an overnight engineering workflow at ngram with Slack and Codex, and what made its bug investigations useful by morning.",
    date: "Dec 2026",
    iso: "2026-12-01",
    where: "Engineering notes",
    href: "/blog/i-sleep-my-agents-keep-working/",
  },
  {
    slug: "claude-find-conversation",
    title: "I built a search plugin for Claude Code",
    summary:
      "Finding an old Claude Code session meant grepping encoded folder names. find-conversation searches every session and gives you the command to resume it.",
    date: "Mar 2026",
    iso: "2026-03",
    where: "This site",
    href: "/blog/claude-find-conversation/",
  },
  {
    slug: "from-log-chaos-to-clarity",
    title: "From log chaos to clarity: debugging at scale",
    summary:
      "How a single markdown skill file turned a 15-minute log hunt into a 30-second slash command for ngram’s engineers.",
    date: "Feb 2026",
    iso: "2026-02-05",
    where: "ngram blog",
    href: "/blog/from-log-chaos-to-clarity/",
    canonical: "https://www.ngram.com/blog/company-news/from-log-chaos-to-clarity-debugging-at-scale",
  },
  {
    title: "How to become a 40x engineer with AI",
    summary: "The case for running several AI agents in parallel, each on its own task, and orchestrating them instead of waiting on one.",
    date: "Aug 2025",
    iso: "2025-08",
    where: "LinkedIn",
    href: "https://www.linkedin.com/posts/activity-7375431512470650880-rzto",
    external: true,
  },
];

export type Award = {
  id: string;
  result: string;
  event: string;
  detail: string;
  date: string;
  place: string;
  photo: { src: string; alt: string };
  href: string;
};

export const awards: Award[] = [
  {
    id: "github-hq",
    result: "Top 6 finalist",
    event: "Edge Deployments & On-Device AI Hackathon",
    detail:
      "Hosted by Meta and Cerebral Valley at GitHub HQ, with support from Qualcomm. As a team of one, I built an Android app that runs a language model entirely on the phone with ExecuTorch.",
    date: "Oct 2025",
    place: "GitHub HQ, San Francisco",
    photo: { src: "/images/photos/hackathon-github-hq", alt: "Akshay presenting on stage at GitHub HQ, holding a microphone, with a QR code on the screen behind him." },
    href: "https://www.linkedin.com/posts/activity-7390101692341583872-1aeh",
  },
  {
    id: "hacktoberfest",
    result: "3rd place, Best Use of Google Gemini API",
    event: "Hacktoberfest 2025, Tech Week SF",
    detail:
      "Our team built Gemini Nano Banana, an app that uses the Gemini API to deliver the news in an engaging, scrollable format.",
    date: "Oct 2025",
    place: "Frontier Tower, San Francisco",
    photo: { src: "/images/photos/hacktoberfest-2025", alt: "Akshay presenting to a seated audience in a brick-walled event space, a slide projected behind him." },
    href: "https://www.linkedin.com/posts/neha-sharma335_techweeksf-hacktoberfest-hackathon-ugcPost-7383755795525591040-m-pW",
  },
];
