"use client";

import { useEffect, useRef, useState } from "react";

import { BrowserFrame } from "@/components/fx/browser-frame";
import { Close, Play } from "@/components/site/icons";
import { Picture } from "@/components/site/picture";
import { Iphone } from "@/components/ui/iphone";
import type { Shot } from "@/content/projects";
import { cn } from "@/lib/utils";

const DESKTOP = { w: 1280, h: 800 };
const MOBILE = { w: 390, h: 844 };

/**
 * A project preview: a screenshot from the live site, and, for sites that
 * allow framing, a button that swaps in the real site, running, at desktop
 * or phone size. Nothing third-party loads until the visitor asks for it.
 */
export function LivePreview({
  shot,
  device = "desktop",
  live,
  name,
  sizes,
  className,
  toggleClassName,
}: {
  shot: Shot;
  device?: "desktop" | "mobile";
  live?: string;
  name: string;
  sizes?: string;
  className?: string;
  /** Where the run-it-live button sits. Defaults to the frame's corner (desktop) or below the phone. */
  toggleClassName?: string;
}) {
  const [on, setOn] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const vp = device === "mobile" ? MOBILE : DESKTOP;

  useEffect(() => {
    const el = box.current;
    if (!el || !on) return;
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / vp.w));
    ro.observe(el);
    return () => ro.disconnect();
  }, [on, vp.w]);

  const screen = (
    <div ref={box} className="relative w-full overflow-hidden" style={{ aspectRatio: `${vp.w} / ${vp.h}` }}>
      {on && live ? (
        <iframe
          src={live}
          title={`${name}, live`}
          loading="lazy"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
          referrerPolicy="no-referrer"
          className="absolute left-0 top-0 origin-top-left border-0 bg-white"
          style={{ width: vp.w, height: vp.h, transform: `scale(${scale})` }}
        />
      ) : (
        <Picture src={shot.src} alt={shot.alt} sizes={sizes ?? "(min-width: 1024px) 640px, 100vw"} className="absolute inset-0 size-full object-cover object-top" />
      )}
    </div>
  );

  const toggle = live ? (
    <button
      type="button"
      onClick={() => setOn((v) => !v)}
      aria-pressed={on}
      className={cn(
        "btn btn-sm z-10 border border-line shadow-[var(--shadow-2)] backdrop-blur-md",
        toggleClassName ?? (device === "mobile" ? undefined : "absolute bottom-3 right-3"),
        on ? "bg-pill text-pill-ink" : "bg-[color-mix(in_oklab,var(--elevated)_88%,transparent)] text-ink",
      )}
    >
      {on ? <Close size={14} /> : <Play size={13} />}
      {on ? "Back to screenshot" : "Run it live"}
    </button>
  ) : null;

  if (device === "mobile") {
    return (
      <div className={cn("relative mx-auto w-full max-w-[260px]", className)}>
        <Iphone>{screen}</Iphone>
        {toggle && (toggleClassName ? toggle : <div className="mt-4 flex justify-center">{toggle}</div>)}
      </div>
    );
  }

  return (
    <div className={cn("relative", className)}>
      <BrowserFrame url={shot.url}>{screen}</BrowserFrame>
      {toggle}
    </div>
  );
}
