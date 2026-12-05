"use client";

import { useEffect, useRef, useState } from "react";

import { BrowserFrame } from "@/components/fx/browser-frame";
import { Picture, imageSize, imageTop } from "@/components/site/picture";
import { Iphone } from "@/components/ui/iphone";
import type { Shot } from "@/content/projects";
import { useInView } from "@/hooks/use-in-view";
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
 * A project preview: a screenshot from the live product and, for sites that
 * allow framing, the real site running over it at desktop or phone size. The
 * site loads as the preview nears the viewport and fades in once it has
 * loaded. It plays like a video: it takes no clicks, focus or scrolling, so
 * the page scrolls as usual. With Save-Data on, the screenshot stays.
 * Browser shots fill a 16:10 window; app screens (frame: "screen") and
 * `natural` previews keep the screenshot's own proportions and never run live.
 */
export function LivePreview({
  shot,
  device = "desktop",
  live,
  name,
  sizes,
  natural,
  className,
}: {
  shot: Shot;
  device?: "desktop" | "mobile";
  live?: string;
  name: string;
  sizes?: string;
  /** Keep the screenshot's own aspect ratio instead of a 16:10 window. */
  natural?: boolean;
  className?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const near = useInView(box, { rootMargin: "400px", once: true });
  const [loaded, setLoaded] = useState(false);
  const [scale, setScale] = useState(1);
  const vp = device === "mobile" ? MOBILE : DESKTOP;
  const isScreen = device === "desktop" && shot.frame === "screen";
  const own = imageSize(shot.src);
  const ownAspect = device === "desktop" && (natural || isScreen) && own;
  const aspect = ownAspect ? `${own.width} / ${own.height}` : `${vp.w} / ${vp.h}`;
  const inset = device === "mobile" && !shot.statusBar;
  // `near` is false on the server and on the first render, so reading navigator here cannot change hydration.
  const saveData = typeof navigator !== "undefined" && Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);
  const run = Boolean(live) && !ownAspect && near && !saveData;

  useEffect(() => {
    const el = box.current;
    if (!el || !run) return;
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / vp.w));
    ro.observe(el);
    return () => ro.disconnect();
  }, [run, vp.w]);

  const screen = (
    <div ref={box} className="relative w-full overflow-hidden [container-type:inline-size]" style={{ aspectRatio: aspect }}>
      {inset && <StatusBar colour={imageTop(shot.src) ?? "#ffffff"} />}
      <div className="absolute inset-x-0 bottom-0" style={{ top: inset ? `${STATUS_BAR}%` : 0 }}>
        <Picture src={shot.src} alt={shot.alt} sizes={sizes ?? "(min-width: 1024px) 640px, 100vw"} className="absolute inset-0 size-full object-cover object-top" />
        {run && (
          <iframe
            src={live}
            title={`${name}, running live`}
            inert
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            referrerPolicy="no-referrer"
            onLoad={() => setLoaded(true)}
            className={cn(
              "pointer-events-none absolute left-0 top-0 origin-top-left border-0 bg-white transition-opacity duration-500 ease-[var(--ease)]",
              loaded ? "opacity-100" : "opacity-0",
            )}
            style={{ width: vp.w, height: vp.h, transform: `scale(${scale})` }}
          />
        )}
      </div>
    </div>
  );

  if (device === "mobile") {
    return (
      <div className={cn("relative mx-auto w-full max-w-[260px]", className)}>
        <Iphone>{screen}</Iphone>
      </div>
    );
  }

  if (isScreen) {
    return (
      <div className={cn("relative", className)}>
        <div className="overflow-hidden rounded-[14px] border border-line bg-elevated" style={{ boxShadow: "var(--frame-shadow)" }}>
          {screen}
        </div>
      </div>
    );
  }

  return (
    <div className={cn("relative", className)}>
      <BrowserFrame url={shot.url}>{screen}</BrowserFrame>
    </div>
  );
}
