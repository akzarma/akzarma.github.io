"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";

import type { Step } from "@/content/posts/overnight-agents";
import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";

function Placeholder({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("min-h-[230px] rounded-[22px] sm:min-h-[300px]", className)}
      style={{ background: "linear-gradient(100deg, #0e1330 0%, #18183f 48%, #3a2753 78%, #7a4a52 100%)" }}
    />
  );
}

const NightShift = dynamic(() => import("@/components/fx/night-shift").then((m) => m.NightShift), {
  ssr: false,
  loading: () => <Placeholder />,
});

/** bot-avatars is ~60 KB gzipped, so it loads only once the card comes near. */
export function LazyNightShift(props: { steps: Step[]; caption: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { rootMargin: "600px", once: true });
  return <div ref={ref}>{near ? <NightShift {...props} /> : <Placeholder className={props.className} />}</div>;
}
