"use client";

import dynamic from "next/dynamic";

const placeholder = (
  <div className="grid grid-cols-4 gap-2 sm:gap-3" aria-hidden>
    {["Refactor", "Tests", "Docs", "Review"].map((t) => (
      <div key={t} className="flex flex-col items-center gap-2">
        <div className="aspect-square w-full rounded-2xl bg-elevated" />
        <span className="block text-[13px] text-ink">{t}</span>
        <span className="mono block text-[11px] text-ink-3">&nbsp;</span>
      </div>
    ))}
  </div>
);

// bot-avatars is ~60 KB gzipped and sits near the bottom of the page.
export const LazyParallelAgents = dynamic(() => import("@/components/fx/agents").then((m) => m.ParallelAgents), {
  ssr: false,
  loading: () => placeholder,
});
