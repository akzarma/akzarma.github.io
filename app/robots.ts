import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/content/profile";

export const dynamic = "force-static";

// Same policy as the previous site: search engines and AI crawlers welcome.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      {
        userAgent: ["GPTBot", "ChatGPT-User", "Google-Extended", "CCBot", "anthropic-ai", "ClaudeBot", "Claude-Web", "PerplexityBot", "Applebot-Extended"],
        allow: "/",
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
