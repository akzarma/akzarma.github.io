"use client";

import { useMemo, useState } from "react";
import { ImageGeneration } from "img-fx";

import { BrowserFrame } from "@/components/fx/browser-frame";
import { Picture } from "@/components/site/picture";
import { useReducedMotion } from "@/hooks/use-media";
import imageLoader from "@/lib/image-loader";
import { useTheme } from "@/lib/theme";

export type Screen = { src: string; alt: string; caption: string };

/**
 * img-fx (libraries.dev, MIT; uses three.js): a card that "generates" each
 * screenshot out of a pixel mosaic, then holds it, then moves to the next.
 * With reduced motion it is a plain, static gallery of the first screen.
 */
export function ScreenCycler({ screens }: { screens: Screen[] }) {
  const reduce = useReducedMotion();
  const { theme } = useTheme();
  const urls = useMemo(() => screens.map((s) => imageLoader({ src: s.src, width: 1600 })), [screens]);
  const [current, setCurrent] = useState<number | null>(null);

  const shown = current === null ? null : screens[current];

  return (
    <figure>
      <BrowserFrame url="fieldatlas demo workspace">
        <div className="relative aspect-[16/10]">
          {reduce ? (
            <Picture src={screens[0].src} alt={screens[0].alt} sizes="(min-width: 1024px) 1100px, 100vw" className="absolute inset-0 size-full object-cover object-top" />
          ) : (
            <ImageGeneration
              preset="pixels-organic"
              theme={theme}
              images={urls}
              autoReveal
              revealInitialDelay={[0.6, 1.2]}
              revealDelayRange={[1.2, 2]}
              revealHoldMs={[4200, 5200]}
              pixelScale={1.1}
              cardBg={theme === "dark" ? "#1a1917" : "#f3f1ed"}
              onCycle={(e) => {
                if (e.phase === "reveal" && e.src) setCurrent(urls.indexOf(e.src));
                if (e.phase === "idle") setCurrent(null);
              }}
              className="absolute inset-0"
              aria-hidden
            >
              <div className="size-full" />
            </ImageGeneration>
          )}
        </div>
      </BrowserFrame>
      <figcaption className="mt-4 min-h-[3rem] text-center text-[14px] text-ink-3" aria-live="polite">
        {reduce ? screens[0].caption : shown ? shown.caption : "Generating the next screen from the live demo workspace…"}
      </figcaption>
      {/* The screens, for anyone not seeing the canvas. */}
      <ul className="sr-only">
        {screens.map((s) => (
          <li key={s.src}>{s.alt}</li>
        ))}
      </ul>
    </figure>
  );
}
