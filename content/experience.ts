/**
 * Work history, newest first. Roles, dates and outcomes are taken (in
 * substance) from the experience section of the earlier portfolio drafts,
 * the project pages and Akshay’s published case studies. Places are only
 * given where Akshay or a source states them.
 */
export type Place = { name: string; lat: number; lng: number };

/** Marked on the globe: where the work happened, and the city whose buses I track. */
export const places = {
  bangalore: { name: "Bangalore", lat: 12.9716, lng: 77.5946 },
  pune: { name: "Pune", lat: 18.5204, lng: 73.8567 },
  jaipur: { name: "Jaipur", lat: 26.9124, lng: 75.7873 },
} satisfies Record<string, Place>;

export type Role = {
  id: string;
  org: string;
  title: string;
  when: string;
  current?: boolean;
  place?: Place;
  summary: string;
  points: string[];
  links?: { label: string; href: string }[];
};

export const roles: Role[] = [
  {
    id: "ngram",
    org: "ngram",
    title: "Founding engineer",
    when: "Mar 2025 – now",
    current: true,
    place: places.bangalore,
    summary: "Building AI-native creative tools from the first commit.",
    points: [
      "Built a web-based video editor with an AI companion that edits timelines, clips, effects and captions from plain-English requests.",
      "Worked on AI Studio’s source attachments, the reference frames used in generation, the path from preview to download, and keeping accepted script edits through regeneration.",
      "Contributed to the React Native and Expo iPhone app: attachments, chat and video states, Sign in with Apple, StoreKit purchases and notification entry points.",
      "Designed the AI chat and the MCP tool layer of a full web editor, so a new AI feature ships as one tool definition, and worked across its editing UX, rendering, state and performance.",
      "Set up an overnight workflow in which Codex agents pick up bug reports from Slack, trace them through browser evidence, saved state and logs, and leave a pull request or a clear next step to review in the morning.",
    ],
    links: [
      { label: "Ngram for iPhone", href: "/projects/ngram-iphone/" },
      { label: "AI Studio", href: "/projects/ngram-ai-studio/" },
      { label: "AI video editor", href: "/projects/ai-video-editor/" },
      { label: "The overnight workflow", href: "/blog/i-sleep-my-agents-keep-working/" },
    ],
  },
  {
    id: "blueshift",
    org: "Blueshift",
    title: "Software engineer, SDE1 to SDE2",
    when: "Apr 2021 – Oct 2022",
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
    org: "Deqode",
    title: "Software engineer, SDE1",
    when: "Jul 2019 – Mar 2021",
    place: places.pune,
    summary: "Full-stack web and mobile apps with React, Node.js and CSS.",
    points: [
      "Cut a React bundle by 60%, taking its Lighthouse score to 92.",
      "Mentored two engineers and worked with international clients across time zones.",
    ],
  },
];
