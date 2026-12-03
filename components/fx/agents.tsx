"use client";

import { useEffect, useRef, useState } from "react";
import { BotAvatar, type BotAvatarState, type BotAvatarType } from "bot-avatars";

import { useInView } from "@/hooks/use-in-view";
import { useReducedMotion } from "@/hooks/use-media";

type Agent = { type: BotAvatarType; task: string };

const AGENTS: Agent[] = [
  { type: "clover", task: "Refactor" },
  { type: "drop", task: "Tests" },
  { type: "pebble", task: "Docs" },
  { type: "cat", task: "Review" },
];

// A loose schedule so the agents take turns: working, then done (idle), then resting.
const CYCLE: BotAvatarState[] = ["working", "working", "default", "sleeping"];

/**
 * bot-avatars (libraries.dev, MIT): four agents working in parallel, the way
 * the “40x engineer” post describes. States rotate on a staggered clock.
 */
export function ParallelAgents() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduce = useReducedMotion();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    const id = window.setInterval(() => setTick((t) => t + 1), 2600);
    return () => window.clearInterval(id);
  }, [inView, reduce]);

  return (
    <div ref={ref} className="grid grid-cols-4 gap-2 sm:gap-3">
      {AGENTS.map((agent, i) => {
        const state = reduce ? "working" : CYCLE[(tick + i * 3) % CYCLE.length];
        const label = state === "working" ? "working" : state === "sleeping" ? "resting" : "done";
        return (
          <figure key={agent.type} className="flex flex-col items-center gap-2">
            <div className="grid aspect-square w-full place-items-center rounded-2xl bg-elevated">
              <BotAvatar type={agent.type} state={state} size="72%" paused={reduce || !inView} aria-hidden role="presentation" />
            </div>
            <figcaption className="text-center">
              <span className="block text-[13px] text-ink">{agent.task}</span>
              <span className="mono block text-[11px] text-ink-3">{label}</span>
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}
