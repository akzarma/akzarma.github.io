"use client";

import { ThinkingOrb, type OrbState } from "thinking-orbs";

import { useReducedMotion } from "@/hooks/use-media";
import { cn } from "@/lib/utils";

/**
 * A thinking-orbs dot sphere (libraries.dev, MIT), used as a small living
 * status glyph next to text. Decorative: the adjacent text carries the meaning.
 * Theme follows <html data-theme> automatically.
 */
export function Orb({ state = "working", size = 20, className }: { state?: OrbState; size?: 20 | 32 | 64; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <span aria-hidden className={cn("inline-grid shrink-0 place-items-center", className)} style={{ width: size, height: size }}>
      <ThinkingOrb state={state} size={size} theme="auto" paused={reduce} aria-hidden role="presentation" />
    </span>
  );
}
