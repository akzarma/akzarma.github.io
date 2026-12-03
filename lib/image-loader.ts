import manifest from "./image-manifest.json";

type Entry = { widths: number[] };
const images = manifest as Record<string, Entry>;
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * next/image loader for the static export: maps a requested width to the
 * nearest pre-generated WebP (see scripts/optimize-images.mjs). Anything not
 * in the manifest (SVGs, external URLs) is returned unchanged.
 */
export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  if (/^https?:\/\//.test(src)) return src;
  const entry = images[src];
  if (!entry) return `${basePath}${src}`;
  const w = entry.widths.find((candidate) => candidate >= width) ?? entry.widths[entry.widths.length - 1];
  return `${basePath}${src}-${w}.webp`;
}
