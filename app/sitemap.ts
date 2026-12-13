import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/content/profile";
import { projectsWithPages } from "@/content/projects";
import { writing } from "@/content/writing";

export const dynamic = "force-static";

// Dates are when each page's content last changed, not build times.
const REVAMP = "2026-12-03";

export default function sitemap(): MetadataRoute.Sitemap {
  const latest = [REVAMP, ...projectsWithPages.map((p) => p.added), ...writing.map((post) => post.iso)].sort().at(-1);
  const pages: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), lastModified: latest, changeFrequency: "monthly", priority: 1 },
    ...projectsWithPages.map((p) => ({
      url: absoluteUrl(`/projects/${p.slug}/`),
      lastModified: p.added > REVAMP ? p.added : REVAMP,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
    // The ngram post is canonical on ngram.com, so only the original post is listed.
    ...writing
      .filter((post) => post.slug && !post.canonical)
      .map((post) => ({ url: absoluteUrl(post.href), lastModified: REVAMP, changeFrequency: "yearly" as const, priority: 0.7 })),
    { url: absoluteUrl("/colophon/"), lastModified: REVAMP, changeFrequency: "yearly", priority: 0.3 },
  ];
  return pages;
}
