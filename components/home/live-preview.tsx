"use client";

import { useEffect, useRef, useState } from "react";

import { BrowserFrame } from "@/components/fx/browser-frame";
import { Close, Play } from "@/components/site/icons";
import { Picture, imageSize, imageTop } from "@/components/site/picture";
import { Iphone } from "@/components/ui/iphone";
import type { Shot } from "@/content/projects";
import { cn } from "@/lib/utils";

const DESKTOP = { w: 1280, h: 800 };
const MOBILE = { w: 390, h: 844 };
/** The status bar of an island iPhone, as a share of the screen's height (54 of 852 points). */
const STATUS_BAR = (54 / 852) * 100;

/** Dark glyphs on a light top edge, light glyphs on a dark one. */
function glyphColour(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.6 ? "#0a0a0a" : "#ffffff";
}

/**
 * The phone's status bar for captures that do not include one: the site's top
 * colour runs up behind the Dynamic Island, with the time and the usual icons,
 * so the page starts below the island the way it does on a real phone.
 */
function StatusBar({ colour }: { colour: string }) {
  const ink = glyphColour(colour);
  return (
    <div
      aria-hidden
      className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-[8%] font-sans font-semibold"
      style={{ height: `${STATUS_BAR}%`, background: colour, color: ink, fontSize: "4.1cqw" }}
    >
      <span className="w-[22%] text-center tracking-tight">9:41</span>
      <span className="flex w-[22%] items-center justify-center gap-[1.2cqw]">
        <svg viewBox="0 0 18 12" className="h-[2.9cqw] w-auto" fill="currentColor">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" />
        </svg>
        <svg viewBox="0 0 16 12" className="h-[2.9cqw] w-auto" fill="currentColor">
          <path d="M8 2.2c2.3 0 4.4.9 6 2.4l1.4-1.5A10.6 10.6 0 0 0 8 0 10.6 10.6 0 0 0 .6 3.1L2 4.6a8.5 8.5 0 0 1 6-2.4Zm0 3.6c1.3 0 2.5.5 3.4 1.3l1.4-1.5A7 7 0 0 0 8 3.7a7 7 0 0 0-4.8 1.9l1.4 1.5A5 5 0 0 1 8 5.8Zm0 3.5c.4 0 .8.2 1.1.4L8 12 6.9 9.7c.3-.2.7-.4 1.1-.4Z" />
        </svg>
        <svg viewBox="0 0 27 12" className="h-[2.9cqw] w-auto" fill="none">
          <rect x="0.5" y="0.5" width="23" height="11" rx="3.5" stroke="currentColor" opacity="0.4" />
          <rect x="2" y="2" width="20" height="8" rx="2.2" fill="currentColor" />
          <path d="M25 4v4c.8-.3 1.5-1.1 1.5-2s-.7-1.7-1.5-2Z" fill="currentColor" opacity="0.4" />
        </svg>
      </span>
    </div>
  );
}

/**
 * A project preview: a screenshot from the live product, and, for sites that
 * allow framing, a button that swaps in the real site, running, at desktop
 * or phone size. Nothing third-party loads until the visitor asks for it.
 * Browser shots fill a 16:10 window; app screens (frame: "screen") and
 * `natural` previews keep the screenshot's own proportions.
 */
export function LivePreview({
  shot,
  device = "desktop",
  live,
  name,
  sizes,
  natural,
  className,
  toggleClassName,
}: {
  shot: Shot;
  device?: "desktop" | "mobile";
  live?: string;
  name: string;
  sizes?: string;
  /** Keep the screenshot's own aspect ratio instead of a 16:10 window. */
  natural?: boolean;
  className?: string;
  /** Where the run-it-live button sits. Defaults to the frame's corner (desktop) or below the phone. */
  toggleClassName?: string;
}) {
  const [on, setOn] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const vp = device === "mobile" ? MOBILE : DESKTOP;
  const isScreen = device === "desktop" && shot.frame === "screen";
  const own = imageSize(shot.src);
  const aspect = device === "desktop" && (natural || isScreen) && own && !on ? `${own.width} / ${own.height}` : `${vp.w} / ${vp.h}`;
  const inset = device === "mobile" && !shot.statusBar;

  useEffect(() => {
    const el = box.current;
    if (!el || !on) return;
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / vp.w));
    ro.observe(el);
    return () => ro.disconnect();
  }, [on, vp.w]);

  const screen = (
    <div ref={box} className="relative w-full overflow-hidden [container-type:inline-size]" style={{ aspectRatio: aspect }}>
      {inset && <StatusBar colour={imageTop(shot.src) ?? "#ffffff"} />}
      <div className="absolute inset-x-0 bottom-0" style={{ top: inset ? `${STATUS_BAR}%` : 0 }}>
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

  if (isScreen) {
    return (
      <div className={cn("relative", className)}>
        <div className="overflow-hidden rounded-[14px] border border-line bg-elevated" style={{ boxShadow: "var(--frame-shadow)" }}>
          {screen}
        </div>
        {toggle}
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
