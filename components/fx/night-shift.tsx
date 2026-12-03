"use client";

import { useEffect, useRef, useState } from "react";
import { BotAvatar, type BotAvatarType } from "bot-avatars";

import { Moon, Sun } from "@/components/site/icons";
import { Picture } from "@/components/site/picture";
import type { Step } from "@/content/posts/overnight-agents";
import { useInView } from "@/hooks/use-in-view";
import { useReducedMotion } from "@/hooks/use-media";
import { cn } from "@/lib/utils";

const AGENTS: BotAvatarType[] = ["droid", "mech", "alien"];
const HOURS = ["23:00", "02:00", "05:00", "07:00"];

/**
 * The overnight workflow from "I sleep. My agents keep working.": three agents
 * take the report through the night (bot-avatars, libraries.dev, MIT), then I
 * wake up to review the handoff. The clock advances one step at a time.
 */
export function NightShift({ steps, caption, className }: { steps: Step[]; caption: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduce = useReducedMotion();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    const id = window.setInterval(() => setTick((t) => t + 1), 2400);
    return () => window.clearInterval(id);
  }, [inView, reduce]);

  // 0-2: an agent is on its step while I sleep. 3: morning, my turn.
  const phase = reduce ? 3 : tick % 4;
  const morning = phase === 3;
  const progress = ((phase + 1) / 4) * 100;

  return (
    <div ref={ref} className={cn("relative overflow-hidden rounded-[22px] p-5 sm:p-6", className)}>
      {/* Night that turns to dawn on the right, where the review happens. */}
      <div
        aria-hidden
        className="absolute inset-0 transition-opacity duration-1000"
        style={{ background: "linear-gradient(100deg, #0e1330 0%, #18183f 48%, #3a2753 78%, #7a4a52 100%)" }}
      />
      <div
        aria-hidden
        className="absolute inset-0 transition-opacity duration-1000"
        style={{
          background: "radial-gradient(60% 90% at 100% 100%, rgb(255 190 140 / 0.55), transparent 70%)",
          opacity: morning ? 1 : 0.35,
        }}
      />

      <div className="relative" aria-hidden>
        <div className="mono flex justify-between text-[11px] text-white/70">
          {HOURS.map((h, i) => (
            <span key={h} className={cn("transition-colors duration-500", i === phase && "text-white")}>
              {h}
            </span>
          ))}
        </div>
        <div className="mt-2.5 h-[3px] overflow-hidden rounded-full bg-white/15">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#a3b6ff] to-[#ffc6a5] transition-[width] duration-700 ease-[var(--ease)]"
            style={{ width: `${progress}%` }}
          />
        </div>

        <ol className="mt-6 grid grid-cols-4 gap-2.5 sm:gap-4">
          {steps.map((step, i) => {
            const active = i === phase;
            return (
              <li key={step.title} className="flex flex-col items-center gap-2.5 text-center">
                <div
                  className={cn(
                    "relative grid aspect-square w-full place-items-center rounded-2xl transition-[background-color,box-shadow] duration-500",
                    active ? "bg-white/14 shadow-[0_0_0_1px_rgb(255_255_255/0.25)]" : "bg-white/6",
                  )}
                >
                  {i < 3 ? (
                    <BotAvatar
                      type={AGENTS[i]}
                      state={active ? "working" : "default"}
                      size="68%"
                      paused={reduce || !inView}
                      aria-hidden
                      role="presentation"
                    />
                  ) : (
                    <div className="relative size-[62%]">
                      <Picture
                        src="/images/photos/profile"
                        alt=""
                        sizes="96px"
                        blur={false}
                        className={cn(
                          "size-full rounded-full object-cover transition-[filter,opacity] duration-700",
                          morning ? "opacity-100" : "opacity-60 grayscale",
                        )}
                      />
                      <span
                        className={cn(
                          "absolute -right-1 -top-1 grid size-6 place-items-center rounded-full text-[12px] shadow-md transition-colors duration-700",
                          morning ? "bg-[#ffd9a8] text-[#5a3b12]" : "bg-[#1f2554] text-[#c9d4ff]",
                        )}
                      >
                        {morning ? <Sun size={13} /> : <Moon size={12} />}
                      </span>
                    </div>
                  )}
                </div>
                <span className={cn("text-[12px] leading-tight transition-colors duration-500 sm:text-[13px]", active ? "text-white" : "text-white/65")}>
                  {step.title}
                </span>
              </li>
            );
          })}
        </ol>

        <p className="mt-5 text-[12.5px] text-white/70">{morning ? "07:00. Evidence and a pull request, ready to review." : `${caption}.`}</p>
      </div>

      {/* The same workflow, for screen readers. */}
      <ol className="sr-only">
        {steps.map((step) => (
          <li key={step.title}>
            {step.title}: {step.detail}
          </li>
        ))}
      </ol>
    </div>
  );
}
