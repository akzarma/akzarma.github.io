/**
 * The stack section. Each entry lists where it was actually used, so the
 * section doubles as an index of evidence. Entries without evidence come
 * from the skills list on the previous site.
 */
export const categories = ["Languages", "Interfaces", "Mobile", "Backend", "Data", "AI", "Quality and ops"] as const;
export type Category = (typeof categories)[number];

export type Evidence = { label: string; href: string };

export type Skill = { name: string; category: Category; used: Evidence[]; note?: string };

const p = {
  fieldatlas: { label: "FieldAtlas", href: "/projects/fieldatlas/" },
  threadboard: { label: "Threadboard", href: "https://threadboard-mac.vercel.app/" },
  jctsl: { label: "JCTSL bus tracker", href: "https://jctsl-unofficial.site/" },
  stockgpt: { label: "StockGPT", href: "/projects/stockgpt/" },
  inbox: { label: "Inbox AI", href: "/projects/inbox-ai/" },
  hellotag: { label: "Hello Tag", href: "/projects/hellotag/" },
  resume: { label: "CraftMyResume AI", href: "/projects/craftmyresume/" },
  executorch: { label: "ExecuTorch Mobile Kit", href: "/projects/executorch-mobile-kit/" },
  video: { label: "AI video editor (ngram)", href: "/projects/ai-video-editor/" },
  editor: { label: "Web editor (ngram)", href: "/projects/web-editor/" },
  plugin: { label: "find-conversation", href: "/blog/claude-find-conversation/" },
  logs: { label: "Debugging skill (ngram)", href: "/blog/from-log-chaos-to-clarity/" },
  overnight: { label: "Overnight agent workflow (ngram)", href: "/blog/i-sleep-my-agents-keep-working/" },
  blueshift: { label: "Blueshift", href: "/#experience" },
  deqode: { label: "Deqode", href: "/#experience" },
  gemini: { label: "Hacktoberfest 2025", href: "/#recognition" },
} satisfies Record<string, Evidence>;

export const skills: Skill[] = [
  { name: "TypeScript", category: "Languages", used: [p.jctsl, p.hellotag, p.video, p.editor] },
  { name: "Python", category: "Languages", used: [p.stockgpt, p.inbox, p.plugin] },
  { name: "JavaScript", category: "Languages", used: [p.fieldatlas, p.deqode] },
  { name: "PHP", category: "Languages", used: [p.fieldatlas], note: "Drupal 11 on PHP 8.4" },
  { name: "Swift", category: "Languages", used: [p.threadboard], note: "SwiftUI" },
  { name: "Kotlin", category: "Languages", used: [p.executorch] },
  { name: "Ruby", category: "Languages", used: [p.blueshift], note: "Ruby on Rails" },
  { name: "Java", category: "Languages", used: [] },
  { name: "SQL", category: "Languages", used: [p.fieldatlas, p.stockgpt] },

  { name: "React", category: "Interfaces", used: [p.stockgpt, p.inbox, p.video, p.editor, p.deqode] },
  { name: "Next.js", category: "Interfaces", used: [p.jctsl, p.resume] },
  { name: "SwiftUI", category: "Interfaces", used: [p.threadboard] },
  { name: "WebGL", category: "Interfaces", used: [p.video] },
  { name: "MapLibre", category: "Interfaces", used: [p.jctsl] },
  { name: "Angular", category: "Interfaces", used: [p.blueshift] },
  { name: "Vue.js", category: "Interfaces", used: [p.blueshift] },
  { name: "Twig and SDC", category: "Interfaces", used: [p.fieldatlas], note: "Drupal theming with Single Directory Components" },

  { name: "React Native", category: "Mobile", used: [p.hellotag] },
  { name: "Expo", category: "Mobile", used: [p.hellotag] },
  { name: "Android", category: "Mobile", used: [p.executorch] },

  { name: "Drupal 11", category: "Backend", used: [p.fieldatlas] },
  { name: "Node.js", category: "Backend", used: [p.video, p.deqode] },
  { name: "FastAPI", category: "Backend", used: [p.stockgpt] },
  { name: "Ruby on Rails", category: "Backend", used: [p.blueshift] },
  { name: "Django", category: "Backend", used: [] },
  { name: "Supabase", category: "Backend", used: [p.hellotag, p.stockgpt] },

  { name: "PostgreSQL", category: "Data", used: [p.fieldatlas, p.stockgpt] },
  { name: "Redis", category: "Data", used: [p.fieldatlas] },
  { name: "Solr", category: "Data", used: [p.fieldatlas] },
  { name: "SQLite", category: "Data", used: [p.executorch] },

  { name: "LLM apps", category: "AI", used: [p.inbox, p.resume], note: "Claude and GPT-4" },
  { name: "RAG", category: "AI", used: [p.inbox] },
  { name: "MCP", category: "AI", used: [p.editor] },
  { name: "AI agents and skills", category: "AI", used: [p.overnight, p.logs, p.plugin, p.threadboard] },
  { name: "ExecuTorch", category: "AI", used: [p.executorch] },
  { name: "On-device inference", category: "AI", used: [p.executorch], note: "TinyLlama on Qualcomm QNN" },
  { name: "Gemini API", category: "AI", used: [p.gemini] },
  { name: "scikit-learn and LightGBM", category: "AI", used: [p.stockgpt] },

  { name: "Docker", category: "Quality and ops", used: [p.fieldatlas] },
  { name: "Playwright and axe", category: "Quality and ops", used: [p.fieldatlas] },
  { name: "Automated testing", category: "Quality and ops", used: [p.blueshift], note: "Production bugs down 30%" },
  { name: "Jest and Cypress", category: "Quality and ops", used: [] },
  { name: "FFmpeg", category: "Quality and ops", used: [p.video] },
  { name: "Git", category: "Quality and ops", used: [] },
];
