import type { MetadataRoute } from "next";

import { basePath, profile } from "@/content/profile";
import { PAPER } from "@/lib/theme-script";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: profile.name,
    short_name: profile.shortName,
    description: `${profile.name}, ${profile.role.toLowerCase()}.`,
    start_url: `${basePath}/`,
    display: "browser",
    background_color: PAPER.light,
    theme_color: PAPER.light,
    icons: [
      { src: `${basePath}/icon.svg`, type: "image/svg+xml", sizes: "any" },
      { src: `${basePath}/apple-icon.png`, type: "image/png", sizes: "180x180" },
    ],
  };
}
