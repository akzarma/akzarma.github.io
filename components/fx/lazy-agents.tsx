"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";

import { useInView } from "@/hooks/use-in-view";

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

const ParallelAgents = dynamic(() => import("@/components/fx/agents").then((m) => m.ParallelAgents), {
  ssr: false,
  loading: () => placeholder,
});

/** bot-avatars is ~60 KB gzipped, so it loads only once the card comes near. */
export function LazyParallelAgents() {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { rootMargin: "600px", once: true });
  return <div ref={ref}>{near ? <ParallelAgents /> : placeholder}</div>;
}
