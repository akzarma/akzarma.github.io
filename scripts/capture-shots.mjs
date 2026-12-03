// Captures the screenshots used on the site from each project's live website.
//
//   npm run shots            capture everything into assets/shots/
//   npm run shots fieldatlas capture one project
//
// Pages are rendered in headless Chromium with reduced motion, so scroll
// reveals are already settled. Crops are chosen per section so that only
// product content is shown (no third-party branding, footers or cookie bars).
// Output: JPEG at 2x density in assets/shots/<project>/<name>.jpg, which
// `npm run images` then converts to responsive WebP in public/.
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = (project, name) => join(root, "assets", "shots", project, `${name}.jpg`);

const FA = "https://fieldatlas-app.vercel.app";

/**
 * Each job: url, viewport width, and one or more crops. A crop is either
 * { name, viewport: true } for the first screen, or { name, section } where
 * section is the heading text of a <section> to capture whole, or
 * { name, from, to } in page pixels.
 */
const jobs = {
  fieldatlas: [
    {
      url: `${FA}/`,
      width: 1440,
      crops: [
        // The hero starts below its small eyebrow line, so the crop starts there.
        { name: "home-hero", fromSelector: ".hero h1", pad: 6, to: 900 },
        { name: "home-editions", section: "Different fields. The same promise about evidence." },
        { name: "home-flow", section: "Capture. Review. Deliver. In that order, every time." },
        { name: "home-details", section: "The unglamorous details, done properly." },
        { name: "home-platform", section: "Your own workspace. Not a slice of someone else’s." },
      ],
    },
    {
      url: `${FA}/research`,
      width: 1440,
      crops: [
        { name: "research-top", viewport: true },
        { name: "research-states", section: "Clear states. Clear rules. No surprises on the live site." },
        { name: "research-editors", section: "Everything editors and translators need, in one place." },
      ],
    },
    {
      url: `${FA}/field`,
      width: 1440,
      crops: [
        { name: "field-top", viewport: true },
        { name: "field-job", section: "One job, followed all the way through." },
        { name: "field-handover", section: "The document your customer actually keeps." },
      ],
    },
    { url: `${FA}/field`, width: 390, height: 844, crops: [{ name: "field-mobile", viewport: true }] },
    { url: `${FA}/research`, width: 390, height: 844, crops: [{ name: "research-mobile", viewport: true }] },
  ],
  threadboard: [
    {
      url: "https://threadboard-mac.vercel.app/",
      width: 1440,
      crops: [
        { name: "top", viewport: true },
        { name: "demo", section: "A little clarity, live." },
      ],
    },
  ],
  jctsl: [
    { url: "https://jctsl-unofficial.site/", width: 1440, crops: [{ name: "top", viewport: true }] },
    { url: "https://jctsl-unofficial.site/", width: 390, height: 844, crops: [{ name: "mobile", viewport: true }] },
  ],
  craftmyresume: [
    { url: "https://build-resume-ai.vercel.app/", width: 1440, crops: [{ name: "top", viewport: true }] },
  ],
  hellotag: [
    { url: "https://hello-tag-seven.vercel.app/", width: 1440, crops: [{ name: "top", viewport: true }] },
    { url: "https://hello-tag-seven.vercel.app/", width: 390, height: 844, crops: [{ name: "mobile", viewport: true }] },
  ],
};

/**
 * The running FieldAtlas product. Its demo workspaces get a new public address
 * each time they start; the product website reads the current one from this
 * gist, and so does this script. Only public pages of the Research edition
 * are captured (the Field edition is sign-in only).
 */
const LIVE_GIST = "https://api.github.com/gists/9f4d215d23caffe0dc43474d83060f5c";

async function liveWorkspaceJobs() {
  const res = await fetch(LIVE_GIST, { headers: { Accept: "application/vnd.github+json" } });
  if (!res.ok) throw new Error(`Live links gist: HTTP ${res.status}`);
  const gist = await res.json();
  const live = JSON.parse(gist.files["fieldatlas-live.json"].content);
  if (live.status !== "online") throw new Error("FieldAtlas demo workspaces are offline; run ./demo up in the fieldatlas repo.");
  const app = live.workspaces.research.url.replace(/\/$/, "");
  return [
    {
      url: `${app}/`,
      width: 1440,
      crops: [
        { name: "app-research-home", viewport: true },
        { name: "app-research-home-tall", from: 0, to: 2600 },
      ],
    },
    { url: `${app}/search?q=milk`, width: 1440, crops: [{ name: "app-research-search", viewport: true }] },
    { url: `${app}/countries/india`, width: 1440, crops: [{ name: "app-research-hub", viewport: true }] },
    { url: `${app}/fr/home`, width: 1440, crops: [{ name: "app-research-fr", viewport: true }] },
    {
      url: `${app}/research/fixing-last-mile-animal-health-services-india-lessons-telangana-and-andhra-pradesh-state-livestock`,
      width: 1440,
      crops: [{ name: "app-research-publication", viewport: true }],
    },
    { url: `${app}/`, width: 390, height: 844, crops: [{ name: "app-research-mobile", viewport: true }] },
    { url: `${app}/search?q=milk`, width: 390, height: 844, crops: [{ name: "app-research-search-mobile", viewport: true }] },
  ];
}

const only = process.argv[2];
const browser = await chromium.launch();

async function shoot(project, job) {
  const height = job.height ?? 900;
  const context = await browser.newContext({
    viewport: { width: job.width, height },
    deviceScaleFactor: 2,
    reducedMotion: "reduce",
    colorScheme: "light",
    isMobile: job.width < 600,
    hasTouch: job.width < 600,
  });
  const page = await context.newPage();
  await page.goto(job.url, { waitUntil: "networkidle", timeout: 90_000 });
  await page.evaluate(() => document.fonts.ready);
  // Scroll through once so lazy images and in-view effects settle.
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(800);

  for (const crop of job.crops) {
    let clip;
    if (crop.viewport) {
      clip = { x: 0, y: 0, width: job.width, height };
    } else if (crop.section) {
      const box = await page.evaluate((heading) => {
        const h = [...document.querySelectorAll("section h1, section h2")].find(
          (el) => el.textContent.replace(/\s+/g, " ").trim() === heading,
        );
        const s = h?.closest("section");
        if (!s) return null;
        const r = s.getBoundingClientRect();
        return { y: r.top + window.scrollY, height: r.height };
      }, crop.section);
      if (!box) throw new Error(`Section not found on ${job.url}: ${crop.section}`);
      clip = { x: 0, y: Math.round(box.y), width: job.width, height: Math.round(box.height) };
    } else if (crop.to != null && crop.from != null) {
      const total = await page.evaluate(() => document.documentElement.scrollHeight);
      clip = { x: 0, y: crop.from, width: job.width, height: Math.min(crop.to, total) - crop.from };
    } else if (crop.fromSelector) {
      const top = await page.evaluate((sel) => {
        const el = document.querySelector(sel);
        return el ? el.getBoundingClientRect().top + window.scrollY : null;
      }, crop.fromSelector);
      if (top == null) throw new Error(`Selector not found on ${job.url}: ${crop.fromSelector}`);
      const y = Math.max(0, Math.round(top - (crop.pad ?? 0)));
      clip = { x: 0, y, width: job.width, height: crop.to - y };
    }
    const file = out(project, crop.name);
    await mkdir(dirname(file), { recursive: true });
    await page.screenshot({ path: file, type: "jpeg", quality: 88, clip, fullPage: true });
    console.log(`  ${project}/${crop.name}.jpg  ${clip.width}x${clip.height}`);
  }
  await context.close();
}

for (const [project, list] of Object.entries(jobs)) {
  if (only && only !== project) continue;
  console.log(project);
  for (const job of list) await shoot(project, job);
}

if (!only || only === "fieldatlas" || only === "fieldatlas-app") {
  console.log("fieldatlas live workspace");
  for (const job of await liveWorkspaceJobs()) await shoot("fieldatlas", job);
}

await browser.close();
