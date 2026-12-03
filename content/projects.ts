/**
 * Projects, in the order the work section shows them. Descriptions are
 * condensed from the project pages of the previous site (FieldAtlas: from its
 * repository and live site); nothing has been added that those sources do not
 * say. Status labels are only shown where the sources agree.
 */
export type Shot = {
  /** Key in lib/image-manifest.json, e.g. /images/shots/jctsl/top */
  src: string;
  alt: string;
  url?: string;
};

export type Section = { heading: string; body: string[] };

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  kind: "product" | "tool" | "experiment" | "work";
  context?: string;
  status?: string;
  stack: string[];
  links: { label: string; href: string }[];
  /** Live site that may be shown in a frame (it sends no X-Frame-Options). */
  frameable?: string;
  shots?: { desktop?: Shot; mobile?: Shot };
  /** Detail page content. Projects without it link straight out. */
  page?: {
    overview: string[];
    flow?: { title: string; steps: { title: string; body: string }[] };
    features: string[];
    hard: { title: string; body: string }[];
    note?: string;
  };
};

export const projects: Project[] = [
  {
    slug: "hellotag",
    name: "Hello Tag",
    tagline: "Secure your vehicle, stay connected",
    summary:
      "A QR code on the windscreen lets anyone message the owner, who gets a push notification. Nobody shares a phone number, and the sender needs no app.",
    kind: "product",
    stack: ["React Native", "Expo", "TypeScript", "Supabase"],
    links: [{ label: "Visit the live site", href: "https://hello-tag-seven.vercel.app/" }],
    frameable: "https://hello-tag-seven.vercel.app/",
    shots: {
      desktop: { src: "/images/shots/hellotag/top", alt: "Hello Tag website: “Reach the driver. Keep your number private.” beside a QR tag and a sample notification.", url: "hello-tag-seven.vercel.app" },
      mobile: { src: "/images/shots/hellotag/mobile", alt: "Hello Tag website on a phone." },
    },
    page: {
      overview: [
        "Someone’s car is blocking yours, the windows are up, and there is no way to reach them. Leaving a phone number on the dashboard costs privacy; asking security to make an announcement rarely works.",
        "Hello Tag gives each vehicle a QR code. A stranger scans it, writes a message or sends an urgent alert, and the owner gets a notification at once. A real-time chat opens so both sides can sort it out, without exchanging numbers.",
      ],
      flow: {
        title: "Scan to chat",
        steps: [
          { title: "Scan", body: "The code opens a lightweight web page. No app install, no account. It resolves an opaque vehicle ID, never a person." },
          { title: "Send", body: "The message is stored in Supabase, which pushes it to any open chat in real time." },
          { title: "Notify", body: "In parallel, an Edge Function sends a push notification through Expo to the owner’s phone." },
          { title: "Reply", body: "The owner taps through to the thread in the React Native app and answers straight away." },
        ],
      },
      features: [
        "One QR code per vehicle, designed for windscreens and outdoor scanning",
        "Urgent alerts with higher notification priority, for towing or accidents",
        "Several vehicles per account, each with its own code and history",
        "Row Level Security so people only ever read their own threads",
      ],
      hard: [
        {
          title: "Anonymous, but not abusable",
          body: "Both sides stay anonymous, yet spam still has to be stopped. Senders get short-lived sessions instead of accounts, with lightweight fingerprinting and server-side rate limits per vehicle: enough identity to throttle abuse, not enough to unmask anyone.",
        },
        {
          title: "Seconds, not minutes",
          body: "A towing alert is useless if it arrives late, and push delivery is never guaranteed. Messages travel three ways: Realtime in the app, high-priority push for urgent alerts, and a check for unread messages whenever the app opens.",
        },
        {
          title: "QR codes behind glass",
          body: "Early codes failed on older Android phones in bright light. The fix was high error correction, a minimum print size, strong contrast, a quiet zone that allows for reflections, and a short URL to keep the code simple.",
        },
      ],
    },
  },
  {
    slug: "ai-video-editor",
    name: "AI video editor",
    tagline: "Edit videos in plain English",
    summary:
      "The web video editor I built at ngram, with an AI companion. Ask it to “trim the intro to 3 seconds” or “add a fade between scenes 2 and 3”, and it edits the timeline.",
    kind: "work",
    stack: ["React", "TypeScript", "WebGL", "FFmpeg", "Node.js"],
    links: [],
    page: {
      overview: [
        "As founding engineer at ngram I built a browser-based video editor with AI capabilities competing tools did not have at the time. You can manage clips, apply effects and generate captions by describing what you want, instead of dragging clips and tweaking keyframes.",
        "It meant tying together browser rendering, AI inference and a state system that handles undo and redo across both AI-made and manual edits.",
      ],
      flow: {
        title: "Two inputs, one command bus",
        steps: [
          { title: "Ask or act", body: "The AI companion and the regular UI sit side by side as parallel inputs." },
          { title: "Normalise", body: "Both emit the same edit commands, so every change follows one path." },
          { title: "Record", body: "An immutable operation log gives full undo and redo, whoever made the edit." },
          { title: "Render", body: "WebGL handles real-time preview with effects; FFmpeg handles the final export." },
        ],
      },
      features: [
        "Frame-accurate cuts, splits, trims and rearrangements",
        "Automated captions with speaker detection and timing sync",
        "Transitions, filters, colour grading and motion graphics in real time",
        "Background export in several formats and resolutions",
      ],
      hard: [
        {
          title: "Ambiguous language, frame-exact edits",
          body: "An intermediate representation turns parsed intent into deterministic commands, and a context engine tracks clip positions, effects and selections so the AI can resolve “the last clip” or “the transition I just added”.",
        },
        {
          title: "Real-time video in a browser",
          body: "Rendering is tiered: a light canvas preview for scrubbing, a WebGL pipeline for playback with effects, and FFmpeg for exports. Texture pooling keeps long sessions from running out of GPU memory.",
        },
      ],
      note: "Built at ngram. There is no public link.",
    },
  },
  {
    slug: "web-editor",
    name: "AI-native web editor",
    tagline: "Every capability is a tool the AI can call",
    summary:
      "Core infrastructure for ngram’s web editor, AI-native from day one: an AI chat on top of an MCP tool layer, so a new AI feature is one tool definition.",
    kind: "work",
    stack: ["React", "TypeScript", "MCP", "AI chat"],
    links: [],
    page: {
      overview: [
        "Text formatting, layout and asset management were all exposed as Model Context Protocol tools, giving the assistant the same control as the manual UI. AI features could ship in hours instead of weeks, because the tool layer handled the plumbing between the model and the editor.",
        "I also worked on the editing experience, the rendering workflow that turns editor state into output, and the state management that keeps AI-made and manual changes in sync.",
      ],
      flow: {
        title: "Command-sourced by design",
        steps: [
          { title: "One bus", body: "Every change, from the UI or the AI, flows through a single command bus." },
          { title: "Typed tools", body: "The MCP layer wraps each capability as a tool with a typed schema the AI can discover and call." },
          { title: "Middleware", body: "Validation, normalisation and side effects run between the bus and the store." },
          { title: "Render", body: "The renderer subscribes to state and redraws only the regions that changed." },
        ],
      },
      features: [
        "Declarative tool registration with generated, AI-readable descriptions",
        "Undo and redo across AI and manual edits",
        "Collaborative editing with conflict resolution and presence",
        "Plugins through the same tool interface",
      ],
      hard: [
        {
          title: "A new feature in a single pull request",
          body: "Each tool declares its schema, validation and handler. The system generates the description the model reads, validates parameters, manages execution context and reports results back to the chat.",
        },
        {
          title: "A person and an AI editing the same document",
          body: "Manual edits apply instantly; AI operations, which are multi-step and asynchronous, go through a staging step and are rebased if the document changed meanwhile, so the AI never overwrites the person.",
        },
      ],
      note: "Built at ngram. There is no public link.",
    },
  },
  {
    slug: "jctsl",
    name: "JCTSL Unofficial",
    tagline: "A live bus tracker for Jaipur",
    summary:
      "An independent Hindi and English web app for Jaipur’s city buses: live bus locations, routes between stops, arrival estimates, schedules and fares.",
    kind: "product",
    status: "Beta",
    stack: ["Next.js", "TypeScript", "MapLibre"],
    links: [{ label: "Open the bus tracker", href: "https://jctsl-unofficial.site/" }],
    frameable: "https://jctsl-unofficial.site/",
    shots: {
      desktop: { src: "/images/shots/jctsl/top", alt: "JCTSL Unofficial in Hindi: a “find a bus” form with from and to stops, over a soft illustration of Jaipur.", url: "jctsl-unofficial.site" },
      mobile: { src: "/images/shots/jctsl/mobile", alt: "JCTSL Unofficial on a phone, showing the Hindi bus search form." },
    },
  },
  {
    slug: "threadboard",
    name: "Threadboard",
    tagline: "A local-first board for your coding sessions",
    summary:
      "A native SwiftUI app for macOS that follows your Codex and Claude Code sessions, shows what needs review, and reopens the original chat in one click.",
    kind: "tool",
    status: "Open source",
    stack: ["SwiftUI", "macOS", "Developer tools"],
    links: [{ label: "Try the browser demo", href: "https://threadboard-mac.vercel.app/#demo" }],
    shots: {
      desktop: { src: "/images/shots/threadboard/top", alt: "Threadboard website: “Your AI chats. One clear board.” above a kanban board of coding sessions.", url: "threadboard-mac.vercel.app" },
    },
  },
  {
    slug: "executorch-mobile-kit",
    name: "ExecuTorch Mobile Kit",
    tagline: "Private financial AI, fully on-device",
    summary:
      "An Android app that runs a small language model on the phone to pull transactions out of financial emails into a local database. Nothing leaves the device.",
    kind: "experiment",
    context: "Top 6 at GitHub HQ",
    status: "Open source",
    stack: ["Kotlin", "ExecuTorch", "TinyLlama", "Qualcomm QNN", "SQLite"],
    links: [{ label: "View on GitHub", href: "https://github.com/akzarma/executorch-mobile-kit" }],
    page: {
      overview: [
        "The app runs TinyLlama entirely on-device with Meta’s ExecuTorch runtime. It reads financial emails, extracts amounts, merchants, dates and categories, and stores them in SQLite for a spending dashboard. It works offline, with no API keys and no server.",
        "I built it as a team of one at the Edge Deployments & On-Device AI hackathon at GitHub HQ in San Francisco, hosted by Meta and Cerebral Valley with support from Qualcomm, and reached the top 6.",
      ],
      flow: {
        title: "On the phone, start to finish",
        steps: [
          { title: "Tokenise", body: "Email text is tokenised locally with a bundled tokenizer that matches the model’s vocabulary." },
          { title: "Infer", body: "ExecuTorch runs the model, offloading to Qualcomm’s QNN backend on Snapdragon devices." },
          { title: "Extract", body: "A structured extraction layer turns model output into transactions." },
          { title: "Store", body: "Records land in an indexed SQLite database that powers the analytics screens." },
        ],
      },
      features: [
        "Category breakdowns, trends, monthly summaries and subscription tracking",
        "Works fully offline after setup",
        "Hardware-accelerated inference on Snapdragon NPUs",
      ],
      hard: [
        {
          title: "Fitting a language model in a phone’s memory",
          body: "Even a 1.1B-parameter model needed INT8 and INT4 quantisation to leave room for Android and the app. The right level came from profiling accuracy against memory until extraction was good enough.",
        },
        {
          title: "From seconds per email to usable",
          body: "Unoptimised inference took several seconds per email. Offloading to the QNN backend made the biggest difference; batching, caching and a tuned execution plan that avoids copies between CPU and NPU did the rest.",
        },
        {
          title: "Accuracy from a small model",
          body: "Bank alerts, receipts and statements all look different. Instruction templates steer the model toward consistent structured output, with special handling for multi-currency charges and partial refunds.",
        },
      ],
    },
  },
  {
    slug: "craftmyresume",
    name: "CraftMyResume AI",
    tagline: "Build a polished resume through chat",
    summary:
      "A chat-first resume builder. Describe your experience, and it structures it, asks about thin sections, can clone a reference layout, and exports a clean PDF.",
    kind: "product",
    status: "Alpha",
    stack: ["Next.js", "LLMs", "PDF generation"],
    links: [{ label: "Try it live", href: "https://build-resume-ai.vercel.app/" }],
    frameable: "https://build-resume-ai.vercel.app/",
    shots: {
      desktop: { src: "/images/shots/craftmyresume/top", alt: "CraftMyResume AI website: “Build your next resume with chat.” beside a live demo prompt box.", url: "build-resume-ai.vercel.app" },
    },
    page: {
      overview: [
        "Instead of filling in a template, you talk about your work. The assistant pulls structured details out of the conversation, asks follow-up questions where a section is thin, and builds the resume as you go.",
        "It can also start from your GitHub profile, a LinkedIn export, or an existing resume whose layout you want to keep. A live preview updates during the conversation, and one click exports a PDF.",
      ],
      flow: {
        title: "From conversation to PDF",
        steps: [
          { title: "Understand", body: "Each message is classified as new information, an edit or a question, and details like titles, dates and skills go into a normalised resume schema." },
          { title: "Lay out", body: "A template engine maps that schema onto the chosen layout, and the preview re-renders on every change." },
          { title: "Export", body: "The PDF service reads the same schema and template to produce a print-ready file." },
        ],
      },
      features: [
        "Imports from GitHub, LinkedIn exports and existing resumes",
        "Clones the layout and section order of a reference resume",
        "Chronological, functional and hybrid formats",
        "Drag-and-drop section order in the live preview",
      ],
      hard: [
        {
          title: "Cloning a layout from a flat PDF",
          body: "Multi-column layouts, sidebars and unusual fonts all have to be inferred without the source file. When a layout is too complex to clone, the engine falls back to the closest default template.",
        },
        {
          title: "Better wording without inventing facts",
          body: "Casual descriptions need to become strong bullet points without inflated responsibilities or made-up numbers. Prompting is tuned for that, and people confirm or correct every bullet.",
        },
        {
          title: "The PDF has to match the preview",
          body: "Fonts are embedded, elements are absolutely positioned, and a validation pass compares positions against the template to catch drift before download.",
        },
      ],
    },
  },
  {
    slug: "inbox-ai",
    name: "Inbox AI",
    tagline: "Chat with all your emails",
    summary:
      "Upload a Gmail export and ask questions in plain English, like “How much did I spend on flights in 2024?”. Answers come from your own mail, with citations.",
    kind: "tool",
    status: "Open source",
    stack: ["Python", "RAG", "Claude", "GPT-4", "React"],
    links: [{ label: "View on GitHub", href: "https://github.com/akzarma/inbox-ai" }],
    page: {
      overview: [
        "Email search is fine for exact words and useless for questions. Inbox AI parses and indexes an entire Google Takeout archive, then answers questions about it: what you spent, where you flew, which subscriptions are still running.",
        "It doubles as an experiment in multi-model design: you can switch between Claude and GPT-4 and compare answer quality, latency and cost on the same question.",
      ],
      flow: {
        title: "Four stages from archive to answer",
        steps: [
          { title: "Parse", body: "Reads the mbox export, decodes MIME parts, strips HTML and normalises headers into clean documents." },
          { title: "Index", body: "Turns every email into embeddings in a local vector index." },
          { title: "Retrieve", body: "Encodes the question, runs a nearest-neighbour search and assembles the most relevant snippets." },
          { title: "Answer", body: "Sends that context to the chosen model, which answers with citations back to the source emails." },
        ],
      },
      features: [
        "Automatic categories: travel, finance, shopping, subscriptions and personal",
        "Structured extraction of flights, hotels and event bookings",
        "Spending breakdowns, recurring charges and trends",
        "Conversation history, and exports to CSV or JSON",
        "Parsing and indexing stay on your machine; only the snippets a question needs go to the model",
      ],
      hard: [
        {
          title: "Email is the least consistent format still in use",
          body: "One export mixes plain text, nested multipart messages, base64 attachments, HTML with inline CSS and mangled forwards. Clean text needed encoding detection, signature stripping and rebuilding forwarded threads into a timeline.",
        },
        {
          title: "Amounts and dates in a hundred formats",
          body: "A price can be “$1,234.56”, “USD 1234.56” or “1,234 dollars”. Extraction combines patterns for known templates with entity recognition for everything else, plus a validation pass that catches misparses.",
        },
        {
          title: "Two providers, two cost curves",
          body: "The same question can cost very different amounts on each model. Adaptive context windowing sizes the retrieved context to each provider’s limits and pricing, so quality holds without surprise bills.",
        },
      ],
    },
  },
  {
    slug: "fieldatlas",
    name: "FieldAtlas",
    tagline: "Evidence management for research and field teams",
    summary:
      "A Drupal 11 product in two editions: bilingual research publishing, and field jobs that end in a signed handover pack. Each organisation runs on its own isolated deployment.",
    kind: "product",
    stack: ["Drupal 11", "PHP 8.4", "PostgreSQL", "Solr", "Redis", "Docker"],
    links: [
      { label: "Visit the product site", href: "https://fieldatlas-app.vercel.app" },
      { label: "Try a live workspace", href: "https://fieldatlas-app.vercel.app/live" },
    ],
    shots: {
      desktop: {
        src: "/images/shots/fieldatlas/site-home",
        alt: "The FieldAtlas product site: “Evidence management for research and field teams”, with buttons to book a walkthrough or take the product tour, above a screenshot of the Field dashboard.",
        url: "fieldatlas-app.vercel.app",
      },
    },
    page: {
      overview: [
        "Field work produces evidence: photos of an installed inverter, readings from a string test, notes from a district visit, a dataset from several seasons of trials. It usually ends up spread across messaging groups, shared drives and spreadsheets.",
        "FieldAtlas keeps that evidence attached to its context from the moment it is captured, makes sure a second person reviews it, and delivers it to the right audience: as a published page they can search and cite, or as a signed handover pack they can file.",
        "One Drupal 11 codebase ships as two editions, chosen when a workspace is provisioned. Research and Programmes serves research institutes, foundations, NGOs and university centres, in English and French. Field serves field-service teams in India, starting with solar and electrical contractors, with Hindi screens for technicians.",
      ],
      flow: {
        title: "Capture, review and deliver",
        steps: [
          { title: "Capture", body: "Checklists with required photos and readings, field notes, documents and datasets. Field uploads retry on weak networks without creating duplicates." },
          { title: "Review", body: "Contributors cannot publish their own work and technicians cannot approve their own jobs. Reviewers approve or request changes." },
          { title: "Deliver", body: "A citable public page, or a handover pack sent by email or by an expiring link that can be revoked. Every delivery is recorded." },
        ],
      },
      features: [
        "Research library search with filters for type, theme, country, year and language",
        "Country and theme hubs that fill themselves from the records tagged with them",
        "Citable publication pages with RIS and BibTeX downloads",
        "A technician app with required photos and readings, and an optional Hindi interface",
        "Linked English and French versions, with a translation flagged as out of date when its source changes",
        "CSV exports at any time, and at exit a ZIP with every record, file and the full audit history",
      ],
      hard: [
        {
          title: "Approval that cannot be skipped",
          body: "Pending revisions never replace a live page until they are approved, and only approved revisions can be scheduled. Editing a job after approval creates a new version, and the approved one is kept exactly as it was.",
        },
        {
          title: "One deployment per organisation",
          body: "Each organisation runs as its own Docker Compose project on a private network, with its own PostgreSQL database, files, search index, cache, secrets and backup key, so a problem in one workspace cannot spill into another.",
        },
        {
          title: "Private evidence stays private",
          body: "Access is checked on every page, search result and export, and private files are only ever served through Drupal’s access checks, never directly by nginx. Publishing, approvals and rollbacks are recorded with who acted and when.",
        },
      ],
    },
  },
  {
    slug: "stockgpt",
    name: "StockGPT",
    tagline: "An AI trader that actually reads the market",
    summary:
      "An automated day-trading system. Each evening it turns news, analyst and fund-manager sentiment into a shortlist; each morning it buys at the open and squares off before the close.",
    kind: "experiment",
    stack: ["Python", "scikit-learn", "LightGBM", "FastAPI", "React", "Supabase"],
    links: [],
    page: {
      overview: [
        "StockGPT aggregates sentiment from as many sources as it can, picks a short list of stocks likely to rise the next day, buys at the open and sells before the close. No overnight holds and no manual work.",
        "A React dashboard shows the day’s picks, live positions, profit and loss, and which sources contributed to each pick, so the weights can be tuned against what is actually working.",
      ],
      flow: {
        title: "A daily cycle in three stages",
        steps: [
          {
            title: "Evening: collect",
            body: "After the close, scrapers read financial news, analyst columns, fund-manager picks and advisory portals. Each source is parsed into bullish, bearish or neutral signals per stock, weighted by that source’s track record.",
          },
          {
            title: "Night: score",
            body: "The scoring engine cross-references signals, looks for consensus across independent sources, and filters by market cap, volume and sector so no single bet dominates.",
          },
          {
            title: "Day: trade",
            body: "Buy orders go in at the open through the broker API. Positions are watched through the day, everything is squared off before the close, and every trade is logged to Supabase.",
          },
        ],
      },
      features: [
        "Live trading through the Shoonya (Finvasia) broker API, behind a unified order layer so brokers can be swapped",
        "Backtesting engine that replays historical sentiment against real outcomes",
        "Risk limits: position sizing, a daily loss limit and an automatic halt",
        "End-of-day reports with win rate and per-source performance",
        "Telegram alerts for entries, exits, picks and risk breaches",
      ],
      hard: [
        {
          title: "Sources that are unreliable in different ways",
          body: "Every source has its own format, schedule and quirks, and some change their markup without warning. A source health monitor tracks each scraper’s success rate and automatically downgrades or pauses the ones that misbehave.",
        },
        {
          title: "Broker APIs that report success and do nothing",
          body: "Orders sometimes returned success and never reached the book, and connections dropped during volatile opens. A reconciliation loop checks the order book after every placement, retries or falls back to market orders, and circuit breakers stop one bad call from cascading.",
        },
        {
          title: "Weights that drift with the market",
          body: "A source that works in a bull market can be useless in a sideways one. A rolling backtester tracks per-source accuracy over several windows and keeps adjusting the weights toward what is working now.",
        },
      ],
      note: "The source code is private.",
    },
  },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
export const projectsWithPages = projects.filter((p) => p.page);
