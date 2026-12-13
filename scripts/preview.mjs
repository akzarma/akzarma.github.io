// Serves the static export in out/ the way GitHub Pages does:
//   /path/       -> out/path/index.html
//   /path        -> 301 to /path/ when out/path/ is a folder, else out/path.html
//   /path.html   -> out/path.html (redirect pages for the old site's URLs)
//   anything else that is missing -> out/404.html with status 404
//
//   npm run build && npm run preview          http://localhost:4173
//   PORT=5000 npm run preview
//   NEXT_PUBLIC_BASE_PATH=/portfolio ...      serves the build under that path
import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(fileURLToPath(new URL(".", import.meta.url)), "..", "out");
const port = Number(process.env.PORT ?? 4173);
const base = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".mp4": "video/mp4",
  ".vtt": "text/vtt; charset=utf-8",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".webmanifest": "application/manifest+json",
};

async function isFile(p) {
  try {
    return (await stat(p)).isFile();
  } catch {
    return false;
  }
}

async function isDir(p) {
  try {
    return (await stat(p)).isDirectory();
  } catch {
    return false;
  }
}

async function resolve(pathname) {
  const clean = normalize(decodeURIComponent(pathname)).replace(/^(\.\.[/\\])+/, "");
  const exact = join(root, clean);
  if (!exact.startsWith(root)) return null;
  if (await isFile(exact)) return { file: exact };
  if (await isDir(exact)) {
    if (!pathname.endsWith("/")) return { redirect: `${pathname}/` };
    const index = join(exact, "index.html");
    return (await isFile(index)) ? { file: index } : null;
  }
  const html = `${exact}.html`;
  return (await isFile(html)) ? { file: html } : null;
}

createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost");
  let pathname = url.pathname;
  if (base) {
    if (pathname === "/" || !pathname.startsWith(base)) {
      res.writeHead(302, { Location: `${base}/` }).end();
      return;
    }
    pathname = pathname.slice(base.length) || "/";
  }
  const found = await resolve(pathname);
  if (found?.redirect) {
    res.writeHead(301, { Location: `${base}${found.redirect}${url.search}` }).end();
    return;
  }
  if (found?.file) {
    // Safari probes the first two bytes before it will play a movie.
    if (extname(found.file) === ".mp4") {
      const { size } = await stat(found.file);
      const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range ?? "");
      const start = range ? Number(range[1]) : 0;
      const end = range?.[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
      if (start > end) {
        res.writeHead(416, { "Content-Range": `bytes */${size}` }).end();
        return;
      }
      if (range) res.setHeader("Content-Range", `bytes ${start}-${end}/${size}`);
      res.writeHead(range ? 206 : 200, {
        "Content-Type": types[".mp4"],
        "Accept-Ranges": "bytes",
        "Content-Length": end - start + 1,
      });
      if (req.method === "HEAD") res.end();
      else createReadStream(found.file, { start, end }).pipe(res);
      return;
    }
    res.writeHead(200, { "Content-Type": types[extname(found.file)] ?? "application/octet-stream" });
    res.end(await readFile(found.file));
    return;
  }
  const notFound = join(root, "404.html");
  res.writeHead(404, { "Content-Type": types[".html"] });
  res.end((await isFile(notFound)) ? await readFile(notFound) : "Not found");
}).listen(port, () => {
  console.log(`Serving out/ at http://localhost:${port}${base}/`);
});
