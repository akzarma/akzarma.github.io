// Reviews the static export: every page at 1440px and 390px, in light and
// dark, checking for horizontal overflow, console errors, failed requests and
// axe accessibility violations (WCAG 2.2 AA, including colour contrast).
// Full-page screenshots land in review/ for a visual pass.
//
//   npm run build && npm run review            all pages
//   npm run review -- / /projects/hellotag      specific pages
//   REVIEW_SHOTS=0 npm run review              checks only
import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import { spawn } from "node:child_process";
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "out");
const reviewDir = join(root, "review");
const port = 4199;
const origin = `http://localhost:${port}`;
const shots = process.env.REVIEW_SHOTS !== "0";

const viewports = [
  { name: "1440", width: 1440, height: 900 },
  { name: "390", width: 390, height: 844, mobile: true },
];
const themes = ["light", "dark"];

async function pagesFromExport() {
  const found = [];
  async function walk(dir) {
    for (const e of await readdir(dir, { withFileTypes: true })) {
      const p = join(dir, e.name);
      if (e.isDirectory()) {
        if (e.name === "_next") continue;
        await walk(p);
      } else if (e.name.endsWith(".html")) {
        const html = await readFile(p, "utf8");
        if (html.includes('http-equiv="refresh"')) continue; // redirect stubs
        if (/(^|\/)(404|_not-found)(\/index)?\.html$/.test(relative(outDir, p))) {
          if (relative(outDir, p) === "404.html") found.push("/404.html");
          continue;
        }
        const rel = "/" + relative(outDir, p).replace(/\.html$/, "").replace(/(^|\/)index$/, "$1");
        found.push(rel);
      }
    }
  }
  await walk(outDir);
  return found.sort();
}

const args = process.argv.slice(2);
const pages = args.length ? args : await pagesFromExport();

const server = spawn(process.execPath, [join(root, "scripts", "preview.mjs")], {
  env: { ...process.env, PORT: String(port) },
  stdio: "ignore",
});
await new Promise((r) => setTimeout(r, 600));

if (shots) {
  await rm(reviewDir, { recursive: true, force: true });
  await mkdir(reviewDir, { recursive: true });
}

const browser = await chromium.launch();
const report = [];
let problems = 0;

for (const path of pages) {
  for (const vp of viewports) {
    for (const theme of themes) {
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        deviceScaleFactor: 1,
        colorScheme: theme,
        isMobile: !!vp.mobile,
        hasTouch: !!vp.mobile,
      });
      // The "Ask me anything" API is a separate service that only accepts the live site's origin.
      // Answer its health check here as closed, so the review stays offline and the bar stays hidden.
      await context.route(/akzarma-chat\.vercel\.app\/api\/chat/, (route) =>
        route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: '{"ok":true,"open":false}' }),
      );
      const page = await context.newPage();
      const errors = [];
      page.on("console", (msg) => {
        // Live sites running in project previews log from their own origins; only this site's errors count.
        const where = msg.location()?.url ?? "";
        if (msg.type() === "error" && (!where || where.startsWith(origin))) errors.push(`console: ${msg.text()}`);
      });
      page.on("pageerror", (err) => errors.push(`pageerror: ${err.message}`));
      page.on("response", (res) => {
        const url = res.url();
        if (url.startsWith(origin) && res.status() >= 400 && !url.endsWith("/favicon.ico")) errors.push(`HTTP ${res.status()}: ${url.replace(origin, "")}`);
      });
      page.on("requestfailed", (req) => {
        if (req.url().startsWith(origin)) errors.push(`failed: ${req.url().replace(origin, "")} ${req.failure()?.errorText}`);
      });

      const res = await page.goto(origin + path, { waitUntil: "networkidle", timeout: 60_000 });
      if (!res || (path !== "/404.html" && res.status() >= 400)) errors.push(`page status ${res?.status()}`);

      // Scroll through so reveals, lazy images and in-view effects all run.
      await page.evaluate(async () => {
        const step = Math.round(window.innerHeight * 0.7);
        for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 120));
        }
        window.scrollTo(0, 0);
      });
      await page.waitForTimeout(900);

      const state = await page.evaluate(() => {
        const vw = document.documentElement.clientWidth;
        const overflow = document.documentElement.scrollWidth - vw;
        const offenders = [];
        if (overflow > 0) {
          for (const el of document.querySelectorAll("body *")) {
            const r = el.getBoundingClientRect();
            if (r.width && r.right > vw + 1) {
              const style = getComputedStyle(el);
              if (style.position === "fixed") continue;
              offenders.push(`${el.tagName.toLowerCase()}.${String(el.className).slice(0, 60)} right=${Math.round(r.right)}`);
              if (offenders.length > 6) break;
            }
          }
        }
        return { overflow, offenders, theme: document.documentElement.dataset.theme };
      });
      if (state.overflow > 0) errors.push(`horizontal overflow ${state.overflow}px: ${state.offenders.join(" | ")}`);
      if (state.theme !== theme) errors.push(`theme is ${state.theme}, expected ${theme} from prefers-color-scheme`);

      // axe: run once per page/theme at desktop to keep it quick, and at mobile for the home page.
      if (vp.name === "1440" || path === "/") {
        const axe = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
          .exclude("iframe")
          .analyze();
        for (const v of axe.violations) {
          errors.push(`axe ${v.id} (${v.impact}): ${v.nodes.length} node(s), e.g. ${v.nodes[0]?.target?.join(" ")} ${v.nodes[0]?.failureSummary?.split("\n")[1]?.trim() ?? ""}`);
        }
      }

      if (shots) {
        const name = `${path === "/" ? "home" : path.slice(1).replace(/\/$/, "").replace(/[/.]/g, "_")}-${vp.name}-${theme}.jpg`;
        await page.screenshot({ path: join(reviewDir, name), fullPage: true, type: "jpeg", quality: 70 });
      }

      report.push({ path, viewport: vp.name, theme, errors });
      problems += errors.length;
      console.log(`${errors.length ? "✗" : "✓"} ${path} @${vp.name} ${theme}${errors.length ? "\n    " + errors.join("\n    ") : ""}`);
      await context.close();
    }
  }
}

await browser.close();
server.kill();
if (shots) await writeFile(join(reviewDir, "report.json"), JSON.stringify(report, null, 2));
console.log(`\n${pages.length} pages × ${viewports.length} viewports × ${themes.length} themes: ${problems ? `${problems} problem(s)` : "no problems"}`);
process.exit(problems ? 1 : 0);
