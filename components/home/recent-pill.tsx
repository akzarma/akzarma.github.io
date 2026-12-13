"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { Orb } from "@/components/fx/thinking-orb";
import { ArrowRight } from "@/components/site/icons";
import { useInView } from "@/hooks/use-in-view";
import { useReducedMotion } from "@/hooks/use-media";

type Item = { kind: string; title: string; detail: string; href: string };

export function RecentPill({ items }: { items: Item[] }) {
  const pill = useRef<HTMLAnchorElement>(null);
  const visible = useInView(pill, { rootMargin: "0px" });
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const current = items[index];

  useEffect(() => {
    if (reduced || !visible || hovered || focused || items.length < 2) return;
    let timer: number;
    function sync() {
      window.clearInterval(timer);
      if (!document.hidden) {
        timer = window.setInterval(() => setIndex((n) => (n + 1) % items.length), 3000);
      }
    }
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [reduced, visible, hovered, focused, items.length]);

  if (!current) return null;
  return (
    <Link
      ref={pill}
      href={current.href}
      className="hero-fade group inline-flex max-w-full items-center gap-2.5 rounded-full border border-line bg-[color-mix(in_oklab,var(--elevated)_70%,transparent)] py-1.5 pl-2 pr-3.5 text-[13.5px] text-ink-2 backdrop-blur transition-colors hover:border-line-strong hover:text-ink max-[350px]:gap-1.5 max-[350px]:text-[12.5px]"
      style={{ ["--d" as string]: "0ms" }}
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
      <ArrowRight size={14} className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5" />
    </Link>
  );
}
