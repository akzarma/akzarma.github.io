// Converts source images in assets/ into responsive WebP files in public/images
// and writes lib/image-manifest.json (sizes, available widths, blur placeholder).
//
//   npm run images
//
// GitHub Pages has no image optimiser, so next/image uses a custom loader
// (lib/image-loader.ts) that picks the nearest pre-generated width.
import sharp from "sharp";
import { readdir, mkdir, writeFile, stat } from "node:fs/promises";
import { dirname, join, relative, extname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const SOURCES = [
  { dir: "assets/photos", out: "images/photos", widths: [384, 640, 1080, 1600, 2048], quality: 78 },
  { dir: "assets/shots", out: "images/shots", widths: [640, 1080, 1600, 2048], quality: 80 },
  // Illustrations with transparent backgrounds, generated with Codex.
  { dir: "assets/art", out: "images/art", widths: [384, 640, 1080], quality: 84 },
];

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(p);
    else if (/\.(jpe?g|png|webp)$/i.test(entry.name)) yield p;
  }
}

const manifest = {};
let written = 0;
let bytes = 0;

for (const source of SOURCES) {
  const srcDir = join(root, source.dir);
  for await (const file of walk(srcDir)) {
    const rel = relative(srcDir, file).replace(extname(file), "");
    const key = `/${source.out}/${rel}`;
    const image = sharp(file).rotate();
    const meta = await image.metadata();
    const width = meta.autoOrient?.width ?? meta.width;
    const height = meta.autoOrient?.height ?? meta.height;
    const widths = source.widths.filter((w) => w < width);
    if (!widths.length || widths[widths.length - 1] < Math.min(width, source.widths.at(-1))) {
      widths.push(Math.min(width, source.widths.at(-1)));
    }
    for (const w of widths) {
      const target = join(root, "public", `${key}-${w}.webp`);
      await mkdir(dirname(target), { recursive: true });
      const buf = await sharp(file).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: source.quality, effort: 5 }).toBuffer();
      await writeFile(target, buf);
      written += 1;
      bytes += buf.length;
    }
    const blur = await sharp(file).rotate().resize({ width: 16 }).webp({ quality: 40 }).toBuffer();
    // The colour along the top edge. Phone mockups paint it behind the status
    // bar, so a site's header runs up under the notch the way it does on a phone.
    const edge = Math.max(2, Math.round(height * 0.004));
    const { data: top } = await sharp(file).rotate().extract({ left: 0, top: 0, width, height: edge }).resize(1, 1).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    manifest[key] = {
      width,
      height,
      widths,
      top: `#${[...top].map((v) => v.toString(16).padStart(2, "0")).join("")}`,
      blur: `data:image/webp;base64,${blur.toString("base64")}`,
    };
  }
}

const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
await writeFile(join(root, "lib", "image-manifest.json"), `${JSON.stringify(sorted, null, 2)}\n`);
const total = (await stat(join(root, "lib", "image-manifest.json"))).size;
console.log(`${Object.keys(manifest).length} images, ${written} files, ${(bytes / 1024 / 1024).toFixed(1)} MB of WebP; manifest ${(total / 1024).toFixed(1)} KB`);
