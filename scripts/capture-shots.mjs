// Captures the screenshots used on the site from each project's live website.
//
//   npm run shots                         capture everything into assets/shots/
//   npm run shots jctsl                   capture one project
//   npm run shots jctsl mobile            capture one image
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
 * { name, from, to } in page pixels, or { name, element } for one element
 * (a CSS selector), with an optional margin (pad) and trimTop/trimBottom.
 */
const jobs = {
  fieldatlas: [
    // The product site. Only its footer mentions the company behind it, and
    // every crop here stops well above the footer.
    { url: `${FA}/`, width: 1440, crops: [{ name: "site-home", viewport: true }] },
    { url: `${FA}/`, width: 390, height: 844, crops: [{ name: "mobile", viewport: true }] },
  ],
  "rivayat-art": [
    // Only the phone capture comes from here; the desktop images were supplied.
    { url: "https://www.rivayat.art/", width: 390, height: 844, crops: [{ name: "mobile", viewport: true }] },
  ],
  threadboard: [
    {
      url: "https://threadboard-mac.vercel.app/",
      width: 1440,
      crops: [{ name: "top", viewport: true }],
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
    { url: "https://hellotag.site/", width: 1440, crops: [{ name: "top", viewport: true }] },
    { url: "https://hellotag.site/", width: 390, height: 844, crops: [{ name: "mobile", viewport: true }] },
  ],
  langfree: [
    {
      url: "https://langfree.vercel.app/",
      width: 1440,
      crops: [
        { name: "home", viewport: true },
        // The scripted meeting on the landing page, down to the line that says it is scripted.
        { name: "demo", element: ".theme-call", pad: 48, trimBottom: -28 },
        { name: "routes", element: "#routes", trimTop: 56, trimBottom: 72 },
      ],
    },
    { url: "https://langfree.vercel.app/", width: 390, height: 844, crops: [{ name: "mobile", viewport: true }] },
  ],
};

const only = process.argv[2];
const onlyCrop = process.argv[3];
const browser = await chromium.launch();

async function shoot(project, job) {
  if (onlyCrop && !job.crops.some((c) => c.name === onlyCrop)) return;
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
    if (onlyCrop && crop.name !== onlyCrop) continue;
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
      const trim = crop.trimTop ?? 0;
      clip = { x: 0, y: Math.round(box.y) + trim, width: job.width, height: Math.round(box.height) - trim };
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
    } else if (crop.element) {
      const box = await page.evaluate((sel) => {
        const el = document.querySelector(sel);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { x: r.left, y: r.top + window.scrollY, width: r.width, height: r.height };
      }, crop.element);
      if (!box) throw new Error(`Element not found on ${job.url}: ${crop.element}`);
      const pad = crop.pad ?? 0;
      const x = Math.max(0, Math.round(box.x - pad));
      const y = Math.max(0, Math.round(box.y - pad + (crop.trimTop ?? 0)));
      clip = {
        x,
        y,
        width: Math.min(job.width - x, Math.round(box.width + pad * 2)),
        height: Math.round(box.height + pad * 2 - (crop.trimTop ?? 0) - (crop.trimBottom ?? 0)),
      };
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

await browser.close();
