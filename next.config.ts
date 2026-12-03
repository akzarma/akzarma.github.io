import type { NextConfig } from "next";

/**
 * Static export for GitHub Pages.
 *
 * akzarma.github.io is a user site, so it is served from the domain root and
 * the base path is empty. NEXT_PUBLIC_BASE_PATH exists so the same build can
 * be served from a sub-path (for example a project page at /portfolio) without
 * code changes: the deploy workflow passes the value GitHub Pages reports.
 */
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

const nextConfig: NextConfig = {
  output: "export",
  basePath: basePath || undefined,
  // /projects/fieldatlas/ -> out/projects/fieldatlas/index.html. Next also
  // writes per-route data files into that folder, so without trailing slashes
  // GitHub Pages would find a folder named like the page and return 404.
  // URLs from the previous site (/projects/stockgpt.html and friends) are kept
  // alive by small redirect pages in public/.
  trailingSlash: true,
  reactStrictMode: true,
  images: {
    // Images are pre-optimised by scripts/optimize-images.mjs into WebP files
    // at these widths; the custom loader maps each request to one of them.
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    deviceSizes: [640, 1080, 1600],
    imageSizes: [256, 384],
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
