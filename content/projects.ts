/**
 * Projects, in the order the work section shows them. Descriptions are
 * based on Akshay’s account of the work, the project repositories and live
 * sites, and his published case studies. Status labels are only shown where the sources agree.
 */
export type Shot = {
  /** Key in lib/image-manifest.json, e.g. /images/shots/jctsl/top */
  src: string;
  alt: string;
  /** Address shown in the browser bar. */
  url?: string;
  /** App screens sit in a plain frame instead of a browser window. */
  frame?: "browser" | "screen";
  /** Phone captures that already include the system status bar. */
  statusBar?: boolean;
};

export type GalleryItem = { device: "desktop" | "mobile"; shot: Shot; caption: string };

export type Section = { heading: string; body: string[] };

export type Demo = {
  src: string;
  preview: string;
  poster: string;
  captions: string;
  width: number;
  height: number;
  caption: string;
};

export type Project = {
  slug: string;
  /** ISO date this project joined the portfolio, independent of its display order. */
  added: string;
  name: string;
  tagline: string;
  /** Optional compact wording for the homepage pill. */
  shortTagline?: string;
  summary: string;
  kind: "product" | "tool" | "experiment" | "work";
  context?: string;
  status?: string;
  stack: string[];
  links: { label: string; href: string }[];
  /** Live site that may be shown in a frame (it sends no X-Frame-Options). */
  frameable?: string;
  shots?: { desktop?: Shot; mobile?: Shot };
  /** More screens for the project page. */
  gallery?: GalleryItem[];
  /** Detail page content. Projects without it link straight out. */
  page?: {
    demo?: Demo;
    overview: string[];
    flow?: { title: string; steps: { title: string; body: string }[] };
    features: string[];
    hard: { title: string; body: string }[];
    note?: string;
  };
};

export const projects: Project[] = [
  {
    slug: "aircontrol",
    added: "2026-12-13",
    name: "AirControl",
    tagline: "Vibe code on your Mac from your iPhone",
    shortTagline: "Vibe code by voice",
    summary:
      "I speak into my iPhone and Wispr Flow types into the app I’m using on my Mac. Even on a walk, I can send a prompt to Codex, review changes or reply to a message.",
    kind: "tool",
    context: "Open source",
    stack: ["Swift", "SwiftUI", "JavaScript", "WebSockets", "Tailscale"],
    links: [
      { label: "Download for Mac", href: "https://github.com/akzarma/AirControl/releases/latest/download/AirControl.dmg" },
      { label: "GitHub", href: "https://github.com/akzarma/AirControl" },
    ],
    shots: {
      mobile: {
        src: "/images/shots/aircontrol/remote",
        alt: "The iPhone remote with a large trackpad above playback, volume and brightness controls.",
      },
    },
    gallery: [
      {
        device: "mobile",
        shot: {
          src: "/images/shots/aircontrol/voice",
          alt: "AirControl listening for dictation with Wispr Flow.",
        },
        caption: "Speak into the phone to type on the Mac.",
      },
      {
        device: "mobile",
        shot: {
          src: "/images/shots/aircontrol/keyboard",
          alt: "A message in the keyboard sheet, ready to send to the Mac.",
        },
        caption: "Check the text and its destination before sending.",
      },
      {
        device: "mobile",
        shot: {
          src: "/images/shots/aircontrol/away",
          alt: "The Away from Home connection check shows Ready anywhere.",
        },
        caption: "Check the Tailscale connection before leaving home.",
      },
    ],
    page: {
      demo: {
        src: "/work/videos/aircontrol.mp4",
        preview: "/work/videos/aircontrol-preview.mp4",
        poster: "/work/videos/aircontrol.webp",
        captions: "/work/videos/aircontrol.vtt",
        width: 1080,
        height: 1350,
        caption: "A sample dictation with Wispr Flow, shown in an illustrated Mac note.",
      },
      note: "macOS 14 or later. The preview build isn’t notarized by Apple.",
      overview: [
        "Say I’m testing a form and the keyboard covers the Save button. I open Screen View on my iPhone, click into Codex on my Mac and tap the mic. “Keep the Save button above the keyboard.” I can check what Wispr Flow typed, hit Return and see the updated preview without going back to my desk.",
        "I use the same mic to draft a reply in Messages or jot down an idea in Notes. For a link or a line of code, I paste it on my phone, check which Mac app will receive it and tap Send.",
        "AirControl runs in the Mac menu bar. I scan its QR code on trusted Wi-Fi and save the remote to my iPhone Home Screen. The phone remembers my Mac and reconnects if Wi-Fi drops. When I’m out, I use Tailscale and leave my Mac awake.",
        "Nearby devices can connect automatically by default. Anyone on that network can control the Mac and, with screen recording allowed, see its unlocked display. On a shared network, turn off auto-connect in the Mac app to review new devices.",
      ],
      features: [
        "Dictate into the selected text field with Wispr Flow on the Mac. This experimental feature requires macOS 15 or later.",
        "Turn the phone sideways in Screen View to see the Mac display and use the whole picture as a trackpad.",
        "Move the pointer with one finger, scroll with two and tap with both to right-click.",
        "Pause the music, skip a song or switch a movie to full screen. Scrub through supported videos during playback.",
        "Swipe directly on Volume or Brightness, or tap either one for a larger slider.",
      ],
      hard: [
        {
          title: "Keeping the pointer under my finger",
          body: "A normal button can wait for a response. A trackpad feels sluggish if each move waits for the last one. I send movement over a persistent WebSocket and combine small deltas so a swipe stays continuous.",
        },
        {
          title: "Knowing when the mic stops",
          body: "The secure web app streams phone audio to a virtual microphone on the Mac. AirControl switches Wispr Flow to that input while I speak, then tries to restore the previous mic. If the stream cuts out, two falling notes tell me to stop talking.",
        },
        {
          title: "Leaving the house",
          body: "At home the phone talks directly to the Mac over Wi-Fi. Away from Home checks a private Tailscale connection with a real round trip. I can test it on cellular while the Mac is still in front of me, then leave the Mac awake and use the same controls from outside.",
        },
      ],
    },
  },
  {
    slug: "ngram-iphone",
    added: "2026-12-04",
    name: "Ngram for iPhone",
    tagline: "Start, review and share an AI video from the phone",
    summary:
      "Ngram’s native iPhone app, which I helped build at ngram. Describe a video with attachments from Photos, the camera or Files, approve the plan in chat, then watch the result and share it.",
    kind: "work",
    stack: ["React Native", "Expo", "TypeScript", "iOS"],
    links: [],
    shots: {
      mobile: {
        src: "/images/shots/ngram-iphone/welcome",
        alt: "Ngram’s iPhone welcome screen: “Your ideas. In motion.”, with sign-in by email, Apple or Google.",
        statusBar: true,
      },
    },
    gallery: [
      {
        device: "mobile",
        shot: { src: "/images/shots/ngram-iphone/home", alt: "The signed-in home: creation modes, style presets and the prompt composer.", statusBar: true },
        caption: "Start from the home screen: pick a mode and a style, then describe the video.",
      },
      {
        device: "mobile",
        shot: { src: "/images/shots/ngram-iphone/conversation", alt: "Ngram’s chat: the brief for a website video, the agent’s reply, and the finished video card.", statusBar: true },
        caption: "In the same conversation, Ngram reads the brief, explains the result and hands back the video.",
      },
      {
        device: "mobile",
        shot: { src: "/images/shots/ngram-iphone/playback", alt: "The finished video in the iPhone player, with captions, Share and Save to Photos.", statusBar: true },
        caption: "Watch the finished video on the phone, then share it or save it to Photos.",
      },
    ],
    page: {
      overview: [
        "A first draft often starts away from a desk: a photo of a product taken at an event, or a reference document in Files. The iPhone composer puts written instructions and attachments from Photos, the camera or Files in the same starting flow, so the job does not have to move to a laptop first.",
        "The conversation brings the plan to the point where it needs approval: a teammate can check the proposed narration and the order of scenes before asking Ngram to build the first cut. Render progress, a notification when the result is ready, playback and the iOS share sheet close the loop on the same device.",
        "As a founding engineer at ngram I contributed to the React Native and Expo app: mobile attachments, chat and video states, and native account integrations.",
      ],
      features: [
        "One composer for written instructions and attachments from Photos, the camera or Files",
        "Creation settings, and a saved brand identity when starting a new video",
        "Plan review in the conversation before the first cut is built",
        "Render progress, and notifications that bring you back when a result is ready",
        "Playback with Share and Save to Photos",
        "Explore: public examples to start from",
      ],
      hard: [
        {
          title: "Work that takes time",
          body: "Rendering is not instant. Progress gives people a reason to wait or to leave and come back, and a notification brings them back when the video is ready, instead of a frozen screen.",
        },
        {
          title: "Fitting iOS, not just the workflow",
          body: "Sign in with Apple, StoreKit in-app purchases and notification entry points sit beside the video flow, so signing in, paying and returning to a result work the way they do in other iPhone apps.",
        },
        {
          title: "Each device for its job",
          body: "The full timeline stays on desktop. The phone is for starting, reviewing and sharing, so the app is built around those steps rather than a small-screen editor.",
        },
      ],
      note: "Built at ngram. Screens are simulator captures with account details hidden.",
    },
  },
  {
    slug: "hellotag",
    added: "2026-12-03",
    name: "Hello Tag",
    tagline: "Secure your vehicle, stay connected",
    summary:
      "A QR code on the windscreen lets anyone message the owner, who gets a push notification. Nobody shares a phone number, and the sender needs no app.",
    kind: "product",
    status: "On Google Play",
    stack: ["React Native", "Expo", "TypeScript", "Supabase"],
    links: [
      { label: "Visit the site", href: "https://hellotag.site/" },
      { label: "Get it on Google Play", href: "https://play.google.com/store/apps/details?id=com.hellotag.app" },
    ],
    frameable: "https://hellotag.site/",
    shots: {
      desktop: { src: "/images/shots/hellotag/top", alt: "Hello Tag website: “Reach the driver. Keep your number private.” beside a QR tag and a sample notification.", url: "hellotag.site" },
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
    slug: "clinicatlas",
    added: "2026-12-12",
    name: "ClinicAtlas",
    tagline: "From a walk-in’s queue token to the final bill",
    shortTagline: "Outpatient visits",
    summary:
      "A clinic in Kerala and a doctor in Tamil Nadu reached out to us at Launchr Space. We built ClinicAtlas so reception, doctors and accounts can follow the same outpatient visit. The front desk can still issue tokens when the internet drops.",
    kind: "work",
    context: "Client project at Launchr Space",
    stack: ["Next.js", "TypeScript", "SQLite", "PostgreSQL", "IndexedDB"],
    links: [{ label: "Visit ClinicAtlas", href: "https://clinicatlas.site/" }],
    shots: {
      desktop: {
        src: "/images/shots/clinicatlas/product-site",
        alt: "ClinicAtlas’s visit walkthrough shows A-10 on the waiting-room display and A-12 on a sample patient’s ticket.",
        url: "clinicatlas.site",
      },
    },
    gallery: [
      {
        device: "desktop",
        shot: { src: "/images/shots/clinicatlas/today", alt: "Asha Family Clinic’s Today screen shows each doctor’s current token, waiting count and completed visits.", frame: "screen" },
        caption: "Reception’s view across the consulting rooms. The people and figures are from the fictional Asha Family Clinic.",
      },
      {
        device: "mobile",
        shot: { src: "/images/shots/clinicatlas/queue", alt: "The phone queue shows 14 waiting and offers buttons to issue a token and call the next patient." },
        caption: "Reception can issue a token or call the next patient from a phone.",
      },
      {
        device: "desktop",
        shot: { src: "/images/shots/clinicatlas/billing", alt: "An itemised sample bill shows a consultation, a procedure, medicine, a recorded payment and a zero balance.", frame: "screen" },
        caption: "The paid bill keeps the charges, payment and receipt together.",
      },
    ],
    page: {
      overview: [
        "ClinicAtlas began with a clinic in Kerala and a doctor in Tamil Nadu who approached our team at Launchr Space. One ordinary walk-in gave us a way to think through the build. Reception needs to know whose turn it is, the doctor needs the patient’s history, and the cashier needs to know what to charge.",
        "We built the app around the visit. Reception opens it by issuing a token. The doctor picks it up from the queue and writes the prescription. Completing the consultation opens a draft bill for accounts to check and settle.",
      ],
      flow: {
        title: "What each desk sees",
        steps: [
          { title: "Reception", body: "Find a returning patient or register a walk-in, assign a doctor and issue a queue token. The waiting-room screen shows the token being called." },
          { title: "Consultation", body: "Open the next visit, review the patient’s earlier notes and write a prescription that can be printed on clinic letterhead." },
          { title: "Accounts", body: "Review the draft charges, record the payment and print a receipt. The bill keeps the outstanding balance visible." },
        ],
      },
      features: [
        "A shared queue with a waiting-room display and a phone view for staff",
        "Prescription and invoice PDFs that the clinic can print",
        "An installable web app with a local clinic-PC or hosted database option",
      ],
      hard: [
        { title: "Registering a walk-in with the server offline", body: "The browser stores the registration and token together with the changes it still needs to send. In the project’s offline test, both survived the interruption and synced after the server restarted." },
        { title: "Two devices editing the same note", body: "A clinician might edit a note on one device before another has synced. The sync engine preserves both versions and flags the conflict so staff can review the difference." },
      ],
    },
  },
  {
    slug: "fieldatlas",
    added: "2026-12-03",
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
    slug: "langfree",
    added: "2026-12-05",
    name: "LangFree",
    tagline: "Browser meetings with live translation",
    summary:
      "A browser meeting with one extra button: Translate. Each speaker’s language is detected line by line, and every listener follows the call in their own language, as captions or a natural voice.",
    kind: "product",
    status: "Private pilot",
    stack: ["Next.js", "TypeScript", "WebRTC", "On-device Whisper", "PostgreSQL"],
    links: [{ label: "Visit the site", href: "https://langfree.vercel.app/" }],
    frameable: "https://langfree.vercel.app/",
    shots: {
      desktop: {
        src: "/images/shots/langfree/home",
        alt: "The LangFree homepage: “Meetings without the language gap.” above a dark meeting window that is translating to English.",
        url: "langfree.vercel.app",
      },
    },
    gallery: [
      {
        device: "desktop",
        shot: {
          src: "/images/shots/langfree/demo",
          alt: "A meeting window with four participants. Claire’s line, detected as French, is shown in English with the French original below it.",
          url: "langfree.vercel.app",
        },
        caption: "The scripted meeting on the landing page: Claire’s French is detected and shown in English, with the original underneath.",
      },
      {
        device: "desktop",
        shot: {
          src: "/images/shots/langfree/routes",
          alt: "Tabs for on this device, hosted, my API key and local models, above a path from the browser through the meeting and a translation worker to the model provider.",
          url: "langfree.vercel.app",
        },
        caption: "The workspace owner chooses where translation runs: on the device, hosted, on their own API key or on local models.",
      },
    ],
    page: {
      overview: [
        "LangFree is a browser meeting, with camera, microphone, screen sharing and a lobby, plus one extra button: Translate. Nobody says which language they speak. Each speaker’s language is detected line by line, and each listener picks the language they want to follow, as captions or a translated voice, so one call can be followed in English, Spanish and Japanese at once.",
        "Guests join from a link by typing a name, with no account and nothing to install. Calls are peer-to-peer WebRTC by default, with LiveKit as the option for larger rooms. Recognition runs on the speaker’s device and translation on the listener’s, wherever the browser supports it.",
      ],
      flow: {
        title: "From one speaker to every listener",
        steps: [
          { title: "Detect", body: "The speaker’s browser runs Whisper, splits speech into utterances, identifies each one’s language and transcribes it. Only the text is shared with the call." },
          { title: "Translate", body: "Each line is translated for each listener with Chrome’s on-device Translator API, or through the workspace’s route when that isn’t available. A line is translated once per language and shared." },
          { title: "Speak", body: "Listeners who turn on voice hear a natural neural voice, one line at a time. The original stays underneath, low or off, and one tap switches back." },
        ],
      },
      features: [
        "Automatic language detection, with no language settings for anyone",
        "Captions or a translated voice, chosen by each listener",
        "Guests join from a link with just a name: no account, no install",
        "Lobby, lock and remove controls for the host",
        "Passkey sign-in for hosts, with no password to remember",
        "No recording and no transcript archive: captions live in memory while the room is open",
      ],
      hard: [
        {
          title: "Nobody picks a language",
          body: "Whisper runs in the speaker’s browser through transformers.js, on WebGPU where it can and WASM where it can’t. Voice-activity detection splits speech into utterances, each one is identified and transcribed on its own, and very short ones reuse the speaker’s last language. Phones and low-memory devices fall back to their own speech service.",
        },
        {
          title: "A voice that doesn’t caption itself",
          body: "Each speaker keeps one distinct voice, and each line is generated once for everyone who needs it. While a translated voice plays, transcripts that repeat it are treated as microphone echo and never captioned as the listener’s own speech.",
        },
        {
          title: "Cheap to run, private by default",
          body: "Browsers connect directly, with signalling over a Postgres long-poll that doubles as the presence heartbeat, so a small call needs nothing beyond the app and its database. Provider keys are envelope-encrypted and never reach the browser, and invites are short-lived signed tokens.",
        },
      ],
      note: "On-device translation needs desktop Chrome; other browsers use the workspace’s translation route.",
    },
  },
  {
    slug: "ngram-ai-studio",
    added: "2026-12-04",
    name: "Ngram AI Studio",
    tagline: "Product videos from the material a team already has",
    summary:
      "Ngram’s Studio turns release notes, product pages and recordings into a video plan the team approves before it renders, then a draft they can still change. I worked on it as a founding engineer at ngram.",
    kind: "work",
    stack: ["React", "TypeScript", "AI orchestration", "Video rendering"],
    links: [{ label: "See it on ngram.com", href: "https://ngram.com/features/ai-video-generation" }],
    shots: {
      desktop: {
        src: "/images/shots/ngram-ai-studio/studio",
        alt: "Ngram Studio: the agent’s progress in a chat on the left, a storyboard of four scenes, and the rendered video preview.",
      },
    },
    gallery: [
      {
        device: "desktop",
        shot: { src: "/images/shots/ngram-ai-studio/plan", alt: "The plan review dialog: format, tone, speakers and the first scene’s picture, line and timing." },
        caption: "The plan, reviewed before production: narration, scenes and timing. The presenters in this example are fictional.",
      },
    ],
    page: {
      overview: [
        "A team announcing a feature already has material: release notes, a product page, screenshots or a rough recording. Ngram brings it into one project. People describe the audience and message, attach the sources, and choose the duration and aspect ratio. A saved Brand Kit can supply approved colours, fonts and terminology.",
        "In the plan-first workflow the team reviews the narration and intended scenes before approving production, while a claim that needs qualifying or a demo step out of order is still easy to fix. The rendered preview then sits beside the conversation and storyboard, and a reviewer can ask for a change to one scene or use the script, canvas and timeline tools for precise control.",
        "As part of ngram’s engineering team I worked on source attachment handling, the visual reference frames used in generation, the connection between preview and download, and keeping accepted script and narration edits through regeneration.",
      ],
      flow: {
        title: "Plan first, then render",
        steps: [
          { title: "Brief", body: "Describe the audience and message, attach release notes, a product link or a recording, and pick the duration and aspect ratio." },
          { title: "Plan", body: "Review the narration and scenes before production, while the story is still easy to correct." },
          { title: "Draft", body: "The preview sits beside the conversation and storyboard, with imagery, motion graphics, narration, captions and music." },
          { title: "Revise", body: "Ask for a change to one scene, or open the script, canvas and timeline. The MP4 is an output of an editable project." },
        ],
      },
      features: [
        "Launch videos, product walkthroughs and animated explainers from existing material",
        "Brand Kit: approved colours, fonts and terminology as a common starting point",
        "Plan review before rendering",
        "Scene-by-scene revision in chat, plus script, canvas and timeline tools",
        "Preview and download of the finished MP4",
      ],
      hard: [
        {
          title: "Revisions that keep earlier decisions",
          body: "When a reviewer changes one scene after approving others, regeneration has to carry the accepted script and narration edits forward instead of asking the team to repeat them.",
        },
        {
          title: "Sources not written for a viewer",
          body: "Release notes, product pages and rough recordings are raw material. Source attachments and visual reference frames carry that material into generation.",
        },
        {
          title: "From preview to download",
          body: "Reviewers watch the rendered preview beside the conversation and storyboard, and the MP4 they download is an output of that same editable project, not the only copy of the work.",
        },
      ],
      note: "Built at ngram. Screens come from ngram’s public walkthrough and documentation.",
    },
  },
  {
    slug: "rivayat-art",
    added: "2026-12-04",
    name: "Rivayat.art",
    tagline: "Online ordering, payments and store admin",
    summary:
      "An online shop for handcrafted pieces from Rajasthan: a catalog by material and collection, prices in four currencies, guest checkout with Cashfree payments, and an admin panel for products, prices and orders.",
    kind: "product",
    stack: ["React", "TypeScript", "Cashfree", "Regional pricing"],
    links: [{ label: "Visit the store", href: "https://www.rivayat.art/" }],
    frameable: "https://www.rivayat.art/",
    shots: {
      desktop: {
        src: "/images/shots/rivayat-art/home",
        alt: "The Rivayat storefront: a terracotta header above photographs of blue pottery, marble and terracotta pieces.",
        url: "rivayat.art",
      },
    },
    gallery: [
      {
        device: "desktop",
        shot: { src: "/images/shots/rivayat-art/catalogue", alt: "The Rivayat catalogue: a grid of blue pottery plates, platters and vases.", url: "rivayat.art/products" },
        caption: "The catalogue, organised by material and collection.",
      },
      {
        device: "desktop",
        shot: { src: "/images/shots/rivayat-art/product", alt: "A product page for a blue pottery wall plate, with photographs, the price in rupees and product details.", url: "rivayat.art" },
        caption: "Each piece has its own page, priced for the selected region.",
      },
    ],
    page: {
      overview: [
        "Rivayat sells handcrafted pieces from Rajasthan. Blue pottery, marble, terracotta and ceramics have different uses and care needs, so the storefront organises them by material and collection and gives each piece its own page with photographs, product information and the price for the selected region.",
        "I built the storefront and its commerce workflows. The catalog, product pages, care guide and cart are parts of one React and TypeScript web app, and product pages are rendered to static HTML at build time for search and sharing.",
      ],
      features: [
        "A catalog by material and collection, with a care guide",
        "A country selection that sets the currency: INR, USD, GBP or EUR",
        "Guest checkout, with delivery, discounts and tax depending on the region and the store’s rules",
        "Cashfree payment sessions, created on the server where supported",
        "An admin panel for item details, images, regional prices and incoming orders",
      ],
      hard: [
        {
          title: "A price that carries through",
          body: "The price a buyer sees while browsing has to carry through to the cart and checkout, where delivery, discounts and tax treatment depend on the region and the configured rules.",
        },
        {
          title: "Payment you can trust",
          body: "The server validates checkout information before it creates a Cashfree payment session, and a payment is confirmed against the provider’s order status, not by trusting the browser’s return.",
        },
        {
          title: "Content apart from checkout",
          body: "Catalog presentation is separate from checkout rules, so staff can change a description, images or prices in the admin without touching how payments work.",
        },
      ],
      note: "Delivery and payment options depend on the buyer’s location and the store’s configuration.",
    },
  },
  {
    slug: "tidelathe",
    added: "2026-12-04",
    name: "Tidelathe",
    tagline: "Custom WordPress theme and HTML email",
    summary:
      "A build sample for a fictional coastal ceramics studio: a WordPress site whose hero, card grid and testimonials are Gutenberg blocks editors can change, a six-article journal, and a matching announcement email.",
    kind: "experiment",
    stack: ["WordPress", "PHP", "Gutenberg", "ACF Blocks API", "HTML email"],
    links: [],
    shots: {
      desktop: {
        src: "/images/shots/tidelathe/desktop",
        alt: "The Tidelathe homepage: “Clay with a tidal pull.” beside a cobalt cup and a lichen-green dish.",
      },
    },
    gallery: [
      {
        device: "desktop",
        shot: { src: "/images/shots/tidelathe/editor", alt: "The WordPress block editor with the Tidelathe hero block selected and its editable fields in the sidebar." },
        caption: "The hero block in Gutenberg, with the fields editors can change.",
      },
      {
        device: "desktop",
        shot: { src: "/images/shots/tidelathe/email", alt: "The Shoal Collection announcement email: a photo of the cup and dish, a short introduction and one button.", frame: "screen" },
        caption: "The matching announcement email.",
      },
    ],
    page: {
      overview: [
        "Tidelathe is a fictional coastal ceramics studio, made up for this build. Its Shoal Collection gets a collection site with Collection, Studio and Care pages, a six-article journal, and a matching announcement email.",
        "The site is a custom WordPress theme. The hero, card grid and testimonials are server-rendered blocks defined with block metadata and the ACF Blocks API, so editors change text, replace media and reorder rows in Gutenberg. The journal uses regular posts, categories and featured images.",
      ],
      features: [
        "Custom blocks with editable fields for the hero, card grid and testimonials",
        "Field definitions shipped with the theme as local JSON",
        "Tested in WordPress with Secure Custom Fields, with ACF PRO documented as the alternative",
        "A six-article journal on standard WordPress posts",
        "A 600 px announcement email with a plain-text alternative",
      ],
      hard: [
        {
          title: "Editable without code",
          body: "Editors change text, replace media and reorder card or testimonial rows in Gutenberg, inside blocks whose fields the theme defines.",
        },
        {
          title: "Email that survives Outlook",
          body: "The announcement uses presentation tables, live text, one main action and a separate VML button for Word-based Outlook, with descriptive image text and documented campaign placeholders.",
        },
        {
          title: "Checked, and honest about it",
          body: "Local checks covered narrow widths, the dark palette and a missing hero image. Rendering in classic Outlook is recorded as unverified rather than assumed.",
        },
      ],
      note: "Tidelathe, its products and its journal are fictional.",
    },
  },
  {
    slug: "rivayat-export",
    added: "2026-12-04",
    name: "Rivayat export workspace",
    tagline: "Export program eligibility and annual reporting",
    summary:
      "A private workspace beside Rivayat’s craft storefront. The owner can see which companies qualified for each export program and why, and trace every annual total back to the shipment behind it.",
    kind: "product",
    status: "Deployed",
    stack: ["React", "TypeScript", "PostgreSQL", "Supabase"],
    links: [],
    shots: {
      desktop: {
        src: "/images/shots/rivayat-export/workspace",
        alt: "The export workspace: a 2027 eligibility report with two pending, two eligible and two ineligible decisions for fictional companies.",
      },
    },
    gallery: [
      {
        device: "desktop",
        shot: { src: "/images/shots/rivayat-export/shipments", alt: "The 2026 expense register: three shipments with their costs, requested and approved amounts, and review decisions." },
        caption: "The 2026 register: ₹16,000 in costs, ₹8,000 requested and ₹4,750 approved, with the reason for each decision.",
      },
    ],
    page: {
      overview: [
        "Which companies qualified for an export program last year, and why? How much of their sample freight was approved? The workspace answers both from the underlying records, beside Rivayat’s existing public catalog, cart and checkout.",
        "Each year keeps its own eligibility decision and reason, so a company can qualify one year and fall outside a program’s scope the next without losing the history. The annual report counts company and program decisions, filters by program and exports the matching rows.",
        "Expense records keep the requested and approved amounts side by side with the reviewer’s reason, so an annual total adds up from the shipments behind it and a partial approval or a denial can be explained at year end.",
      ],
      features: [
        "Eligibility decisions per company, program and year, each with its reason and history",
        "An annual report with filters and CSV export",
        "An expense register that keeps requested and approved amounts apart",
        "An hourly check of each approved program record against its published guide entry",
        "Access limited to the verified owner",
      ],
      hard: [
        {
          title: "Catching an outdated fee",
          body: "An hourly check compares the fee, deadline and next step on each approved program record with the published guide. The review screen shows the field that differs and both values, and the owner decides when new guidance takes effect.",
        },
        {
          title: "Extending a live storefront safely",
          body: "The export records live in a private database schema, and the workspace and its data requests are limited to the verified owner. Release checks covered the existing catalog, cart and checkout, and confirmed that signed-out requests cannot read the registers.",
        },
        {
          title: "Two tabs, one decision",
          body: "If two browser tabs open the same decision and one saves a newer revision first, the other has to reload before it can overwrite that work.",
        },
      ],
      note: "Screens show the deployed workspace with fictional companies and shipments.",
    },
  },
  {
    slug: "drape",
    added: "2026-12-04",
    name: "Drape",
    tagline: "AI virtual try-on for tailoring stores",
    summary:
      "An in-store prototype that shows a tailoring shop’s fabrics as finished garments on the shopper’s own photo, so the cloth and cut can be chosen before anything is made.",
    kind: "product",
    status: "Prototype",
    stack: ["React Native", "Expo", "Next.js", "Supabase", "AI image generation"],
    links: [{ label: "Try the configurator", href: "https://drape-two.vercel.app/" }],
    shots: {
      desktop: {
        src: "/images/shots/drape/looks",
        alt: "Drape’s trial room on the shop tablet: three AI-previewed suits side by side, with suggestions such as “Something blue” and “Double-breasted”.",
        frame: "screen",
      },
    },
    gallery: [
      {
        device: "desktop",
        shot: { src: "/images/shots/drape/viewer", alt: "One look in detail: a navy pinstripe two-button suit, its fabric code and cut, with Save, Try another fabric and Send to tailor.", frame: "screen" },
        caption: "One look in detail: the fabric and cut, then save it, try another fabric or send it to the tailor.",
      },
      {
        device: "desktop",
        shot: { src: "/images/shots/drape/configurator", alt: "The public configurator: an illustrated model in a navy pinstripe two-button suit, with cloth and cut options.", frame: "screen" },
        caption: "The public configurator changes the cloth and cut on an illustrated model, with no photo upload.",
      },
    ],
    page: {
      overview: [
        "At a made-to-measure counter, the shopper has to choose the cloth and cut before there is a garment to try on. A navy pinstripe can look understated in the swatch book and much bolder on a double-breasted jacket. Drape shows that specific fabric and cut on the shopper.",
        "The shop tablet is the main screen. The shopper scans a QR code and sends a photo from their phone’s browser, with no app or account, or uses the tablet’s camera. Looks appear as they finish, and the shopper can compare them, ask for changes in plain language and save favourites for the conversation with staff.",
        "I built it as an in-store prototype. The looks are style previews: the tailor still checks the physical colour and texture, takes the measurements and does the fitting.",
      ],
      flow: {
        title: "From swatch counter to tailor",
        steps: [
          { title: "Photo", body: "Scan a QR code and send a photo from the phone’s browser, or use the shop tablet’s camera. No app and no account." },
          { title: "Looks", body: "The shopper’s photo, the shop’s own fabrics and a structured garment specification produce looks to compare in a grid." },
          { title: "Refine", body: "Ask for a colour, a cut or another fabric in plain language, and save favourites." },
          { title: "Hand off", body: "Send a look card to the tailor with the fabric code, cut and size notes, but not the shopper’s photo." },
        ],
      },
      features: [
        "A staff app to add fabrics, find them by name or code, and pin top picks",
        "Optional height, weight and waist notes by voice or text",
        "Live updates on the tablet as photos arrive and previews finish",
        "A public configurator that changes fabric and cut on an illustrated model",
      ],
      hard: [
        {
          title: "Temporary by design",
          body: "Shopper sessions expire after an hour, and the kiosk offers an explicit end-and-delete. The look card that remains keeps garment and size details, never the shopper’s photo.",
        },
        {
          title: "One app on both sides of the counter",
          body: "One Expo and React Native app serves the kiosk and the staff, a Next.js page handles the QR upload, and Supabase stores sessions and private media and pushes updates, so nobody refreshes the tablet.",
        },
        {
          title: "A preview, not a promise",
          body: "The looks help a shopper commit to a cloth and cut. They are not a fitting, and a look card is not a sale. It is a prototype, and no sales lift or better fit is claimed.",
        },
      ],
      note: "Screens show the running app with fictional shop data and sample illustrations.",
    },
  },
  {
    slug: "ai-video-editor",
    added: "2026-12-03",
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
    slug: "jctsl",
    added: "2026-12-03",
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
    added: "2026-12-03",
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
    added: "2026-12-03",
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
    added: "2026-12-03",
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
    added: "2026-12-03",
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
    slug: "stockgpt",
    added: "2026-12-03",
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
