/**
 * Work history and milestones, newest first. Roles, dates and outcomes are
 * taken verbatim (in substance) from the experience section of the earlier
 * portfolio drafts and the project pages. Locations are only given where the
 * source states them unambiguously.
 */
export type Place = { name: string; lat: number; lng: number };

export const places = {
  pune: { name: "Pune", lat: 18.5204, lng: 73.8567 },
  sanFrancisco: { name: "San Francisco", lat: 37.7749, lng: -122.4194 },
  jaipur: { name: "Jaipur", lat: 26.9124, lng: 75.7873 },
} satisfies Record<string, Place>;

export type TimelineEntry = {
  id: string;
  kind: "role" | "milestone";
  when: string;
  /** Sort key, YYYY-MM. */
  date: string;
  title: string;
  org?: string;
  place?: Place;
  summary: string;
  points?: string[];
  links?: { label: string; href: string }[];
};

export const timeline: TimelineEntry[] = [
  {
    id: "fieldatlas",
    kind: "milestone",
    when: "Dec 2026",
    date: "2026-12",
    title: "Shipped FieldAtlas 1.0",
    summary: "A Drupal 11 product in two editions: bilingual research publishing, and field jobs that end in a signed handover pack.",
    links: [{ label: "Read the case study", href: "/projects/fieldatlas/" }],
  },
  {
    id: "find-conversation",
    kind: "milestone",
    when: "Mar 2026",
    date: "2026-03",
    title: "Open-sourced a search plugin for Claude Code",
    summary: "find-conversation searches every past Claude Code session and hands back the command to resume it. Pure Python, no dependencies.",
    links: [{ label: "Read the write-up", href: "/blog/claude-find-conversation/" }],
  },
  {
    id: "hackathons",
    kind: "milestone",
    when: "Oct 2025",
    date: "2025-10",
    title: "Two hackathon results in one month",
    place: places.sanFrancisco,
    summary: "Top 6 finalist at the Edge Deployments & On-Device AI hackathon at GitHub HQ, and 3rd place for Best Use of the Gemini API at Hacktoberfest 2025, both in San Francisco.",
    links: [{ label: "See the details", href: "/#recognition" }],
  },
  {
    id: "ngram",
    kind: "role",
    when: "Mar 2025 – now",
    date: "2025-03",
    title: "Founding engineer",
    org: "ngram",
    summary: "Building AI-native creative tools from the first commit.",
    points: [
      "Built a web-based video editor with an AI companion that edits timelines, clips, effects and captions from plain-English requests.",
      "Designed the AI chat and the MCP tool layer of a full web editor, so a new AI feature ships as one tool definition.",
      "Worked across that editor’s editing UX, rendering workflow, state management and performance.",
      "Set up an overnight workflow in which Codex agents pick up bug reports from Slack, trace them through browser evidence, saved state and logs, and leave a pull request or a clear next step to review in the morning.",
    ],
    links: [
      { label: "AI video editor", href: "/projects/ai-video-editor/" },
      { label: "Web editor", href: "/projects/web-editor/" },
      { label: "The overnight workflow", href: "/blog/i-sleep-my-agents-keep-working/" },
    ],
  },
  {
    id: "blueshift",
    kind: "role",
    when: "Apr 2021 – Oct 2022",
    date: "2021-04",
    title: "Software engineer, SDE1 to SDE2",
    org: "Blueshift",
    place: places.pune,
    summary: "Full-stack product work across Angular, Vue.js and Ruby on Rails.",
    points: [
      "Created an Angular–Vue interoperability library.",
      "Set up automated testing that cut production bugs by 30%.",
      "Earned three Outstanding Performance badges.",
    ],
  },
  {
    id: "deqode",
    kind: "role",
    when: "Jul 2019 – Mar 2021",
    date: "2019-07",
    title: "Software engineer, SDE1",
    org: "Deqode",
    place: places.pune,
    summary: "Full-stack web and mobile apps with React, Node.js and CSS.",
    points: [
      "Cut a React bundle by 60%, taking its Lighthouse score to 92.",
      "Mentored two engineers and worked with international clients across time zones.",
    ],
  },
  {
    id: "first-code",
    kind: "milestone",
    when: "2014",
    date: "2014-01",
    title: "First lines of code",
    summary: "The start of a count that passed a million lines at work by early 2026.",
  },
];
