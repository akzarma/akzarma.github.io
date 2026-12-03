/**
 * Work history, newest first. Roles, dates and outcomes are taken (in
 * substance) from the experience section of the earlier portfolio drafts and
 * the project pages. Places are only given where the source states them.
 */
export type Role = {
  id: string;
  org: string;
  title: string;
  when: string;
  current?: boolean;
  place?: string;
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
    org: "Blueshift",
    title: "Software engineer, SDE1 to SDE2",
    when: "Apr 2021 – Oct 2022",
    place: "Pune",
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
    place: "Pune",
    summary: "Full-stack web and mobile apps with React, Node.js and CSS.",
    points: [
      "Cut a React bundle by 60%, taking its Lighthouse score to 92.",
      "Mentored two engineers and worked with international clients across time zones.",
    ],
  },
];
