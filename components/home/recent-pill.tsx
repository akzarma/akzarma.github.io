"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { Orb } from "@/components/fx/thinking-orb";
import { ArrowRight } from "@/components/site/icons";
import { useInView } from "@/hooks/use-in-view";
import { useReducedMotion } from "@/hooks/use-media";

type Item = { kind: string; title: string; detail: string; href: string };

export function RecentPill({ items }: { items: Item[] }) {
  const pill = useRef<HTMLDivElement>(null);
  const visible = useInView(pill, { rootMargin: "0px" });
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState<boolean>();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const rotate = playing ?? !reduced;
  const current = items[index];

  useEffect(() => {
    if (!rotate || !visible || hovered || focused || items.length < 2) return;
    let timer: number;
    function sync() {
      window.clearInterval(timer);
      if (!document.hidden) {
        timer = window.setInterval(() => setIndex((n) => (n + 1) % items.length), 4500);
      }
    }
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [rotate, visible, hovered, focused, items.length]);

  if (!current) return null;
  return (
    <div
      ref={pill}
      className="hero-fade inline-flex max-w-full items-center rounded-full border border-line bg-[color-mix(in_oklab,var(--elevated)_70%,transparent)] pr-1 text-[13.5px] max-[375px]:text-[12px] text-ink-2 backdrop-blur transition-colors hover:border-line-strong"
      style={{ ["--d" as string]: "0ms" }}
    >
      <Link
        href={current.href}
        className="group flex min-w-0 items-center gap-2.5 rounded-full py-2 pl-2 pr-3 max-[390px]:gap-1.5 max-[390px]:pr-1.5 hover:text-ink"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      >
        <Orb state="working" size={20} />
        {/* One grid cell reserves the longest title's width so the controls stay put. */}
        <span className="grid min-w-0 max-w-[21rem] overflow-hidden">
          {items.map((item, i) => (
            <span
              key={item.href}
              aria-hidden={i !== index}
              className="recent-item truncate [grid-area:1/1]"
            >
              <span className={item.detail ? "sr-only" : "max-sm:sr-only"}>{item.kind} · </span>
              <span className="text-ink">{item.title}</span>
              {item.detail && <span> · {item.detail}</span>}
            </span>
          ))}
        </span>
        <ArrowRight size={14} className="shrink-0 max-[350px]:hidden transition-transform duration-300 group-hover:translate-x-0.5" />
      </Link>
      {items.length > 1 && (
        <>
          <span aria-hidden className="h-4 w-px shrink-0 bg-line" />
          <button
            type="button"
            aria-label={rotate ? "Pause recent updates" : "Play recent updates"}
            onClick={() => setPlaying(!rotate)}
            className="ml-1 grid size-8 shrink-0 cursor-pointer place-items-center rounded-full text-ink-3 transition-colors hover:bg-surface-2 hover:text-ink"
          >
            <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
              {rotate ? <path d="M4 3h3v10H4zm5 0h3v10H9z" /> : <path d="M4 2.5v11l9-5.5z" />}
            </svg>
          </button>
        </>
      )}
    </div>
  );
}
