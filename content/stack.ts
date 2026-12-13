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
  aircontrol: { label: "AirControl", href: "/projects/aircontrol/" },
  clinicatlas: { label: "ClinicAtlas", href: "/projects/clinicatlas/" },
  fieldatlas: { label: "FieldAtlas", href: "/projects/fieldatlas/" },
  threadboard: { label: "Threadboard", href: "https://threadboard-mac.vercel.app/" },
  jctsl: { label: "JCTSL bus tracker", href: "https://jctsl-unofficial.site/" },
  stockgpt: { label: "StockGPT", href: "/projects/stockgpt/" },
  inbox: { label: "Inbox AI", href: "/projects/inbox-ai/" },
  hellotag: { label: "Hello Tag", href: "/projects/hellotag/" },
  resume: { label: "CraftMyResume AI", href: "/projects/craftmyresume/" },
  executorch: { label: "ExecuTorch Mobile Kit", href: "/projects/executorch-mobile-kit/" },
  video: { label: "AI video editor (ngram)", href: "/projects/ai-video-editor/" },
  iphone: { label: "Ngram for iPhone", href: "/projects/ngram-iphone/" },
  studio: { label: "Ngram AI Studio", href: "/projects/ngram-ai-studio/" },
  exportDesk: { label: "Rivayat export workspace", href: "/projects/rivayat-export/" },
  rivayat: { label: "Rivayat.art", href: "/projects/rivayat-art/" },
  drape: { label: "Drape", href: "/projects/drape/" },
  tidelathe: { label: "Tidelathe", href: "/projects/tidelathe/" },
  langfree: { label: "LangFree", href: "/projects/langfree/" },
  plugin: { label: "find-conversation", href: "/blog/claude-find-conversation/" },
  logs: { label: "Debugging skill (ngram)", href: "/blog/from-log-chaos-to-clarity/" },
  overnight: { label: "Overnight agent workflow (ngram)", href: "/blog/i-sleep-my-agents-keep-working/" },
  blueshift: { label: "Blueshift", href: "/#experience" },
  deqode: { label: "Deqode", href: "/#experience" },
  gemini: { label: "Hacktoberfest 2025", href: "/#recognition" },
} satisfies Record<string, Evidence>;

export const skills: Skill[] = [
  { name: "TypeScript", category: "Languages", used: [p.iphone, p.studio, p.video, p.hellotag, p.clinicatlas, p.rivayat, p.jctsl, p.langfree] },
  { name: "Python", category: "Languages", used: [p.stockgpt, p.inbox, p.plugin] },
  { name: "JavaScript", category: "Languages", used: [p.aircontrol, p.fieldatlas, p.deqode] },
  { name: "PHP", category: "Languages", used: [p.fieldatlas, p.tidelathe], note: "Drupal 11 and WordPress" },
  { name: "Swift", category: "Languages", used: [p.aircontrol, p.threadboard], note: "SwiftUI" },
  { name: "Kotlin", category: "Languages", used: [p.executorch] },
  { name: "Ruby", category: "Languages", used: [p.blueshift], note: "Ruby on Rails" },
  { name: "Java", category: "Languages", used: [] },
  { name: "SQL", category: "Languages", used: [p.fieldatlas, p.exportDesk, p.stockgpt] },

  { name: "React", category: "Interfaces", used: [p.studio, p.video, p.rivayat, p.exportDesk, p.stockgpt, p.inbox, p.deqode] },
  { name: "Next.js", category: "Interfaces", used: [p.jctsl, p.drape, p.resume, p.langfree, p.clinicatlas] },
  { name: "SwiftUI", category: "Interfaces", used: [p.aircontrol, p.threadboard] },
  { name: "WebGL", category: "Interfaces", used: [p.video] },
  { name: "WebRTC", category: "Interfaces", used: [p.langfree], note: "Peer-to-peer calls, with LiveKit as the option for larger rooms" },
  { name: "MapLibre", category: "Interfaces", used: [p.jctsl] },
  { name: "Angular", category: "Interfaces", used: [p.blueshift] },
  { name: "Vue.js", category: "Interfaces", used: [p.blueshift] },
  { name: "Twig and SDC", category: "Interfaces", used: [p.fieldatlas], note: "Drupal theming with Single Directory Components" },

  { name: "React Native", category: "Mobile", used: [p.iphone, p.hellotag, p.drape] },
  { name: "Expo", category: "Mobile", used: [p.iphone, p.hellotag, p.drape] },
  { name: "iOS", category: "Mobile", used: [p.iphone], note: "Sign in with Apple, StoreKit, notifications" },
  { name: "Android", category: "Mobile", used: [p.executorch] },

  { name: "Drupal 11", category: "Backend", used: [p.fieldatlas] },
  { name: "Node.js", category: "Backend", used: [p.video, p.deqode] },
  { name: "FastAPI", category: "Backend", used: [p.stockgpt] },
  { name: "Ruby on Rails", category: "Backend", used: [p.blueshift] },
  { name: "Django", category: "Backend", used: [] },
  { name: "WordPress", category: "Backend", used: [p.tidelathe], note: "Custom blocks with the ACF Blocks API" },
  { name: "Supabase", category: "Backend", used: [p.hellotag, p.drape, p.exportDesk, p.stockgpt] },

  { name: "PostgreSQL", category: "Data", used: [p.fieldatlas, p.exportDesk, p.stockgpt, p.langfree, p.clinicatlas] },
  { name: "Redis", category: "Data", used: [p.fieldatlas] },
  { name: "Solr", category: "Data", used: [p.fieldatlas] },
  { name: "SQLite", category: "Data", used: [p.executorch, p.clinicatlas] },

  { name: "LLM apps", category: "AI", used: [p.inbox, p.resume], note: "Claude and GPT-4" },
  { name: "RAG", category: "AI", used: [p.inbox] },
  { name: "MCP", category: "AI", used: [p.video] },
  { name: "AI image and video generation", category: "AI", used: [p.studio, p.drape] },
  { name: "AI agents and skills", category: "AI", used: [p.overnight, p.logs, p.plugin, p.threadboard] },
  { name: "ExecuTorch", category: "AI", used: [p.executorch] },
  { name: "On-device inference", category: "AI", used: [p.executorch, p.langfree], note: "TinyLlama on Qualcomm QNN, and Whisper in the browser" },
  { name: "Gemini API", category: "AI", used: [p.gemini] },
  { name: "scikit-learn and LightGBM", category: "AI", used: [p.stockgpt] },

  { name: "Docker", category: "Quality and ops", used: [p.fieldatlas] },
  { name: "Playwright and axe", category: "Quality and ops", used: [p.fieldatlas] },
  { name: "Automated testing", category: "Quality and ops", used: [p.blueshift], note: "Production bugs down 30%" },
  { name: "Jest and Cypress", category: "Quality and ops", used: [] },
  { name: "FFmpeg", category: "Quality and ops", used: [p.video] },
  { name: "Git", category: "Quality and ops", used: [] },
];
