"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";

import { useInView } from "@/hooks/use-in-view";
import { useFinePointer, useReducedMotion } from "@/hooks/use-media";
import { useTheme } from "@/lib/theme";

const VoiceRing = dynamic(() => import("voice-ring").then((m) => m.VoiceRing), { ssr: false });

/**
 * voice-ring (libraries.dev, MIT) as the hero's centrepiece. There is no
 * microphone: while `speaking` is true the ring is driven by a synthetic
 * speech envelope, otherwise it idles and bends toward a nearby cursor.
 */
export function HeroVoiceRing({ speaking }: { speaking: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box, { rootMargin: "0px" });
  const reduce = useReducedMotion();
  const fine = useFinePointer();
  const { theme } = useTheme();
  const [size, setSize] = useState(0);
  const speakingRef = useRef(speaking);
  useEffect(() => {
    speakingRef.current = speaking;
  }, [speaking]);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setSize(Math.round(entry.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // A plausible speech envelope: syllable-rate wobble under a slower phrase swell.
  const level = useCallback(() => {
    if (!speakingRef.current) return 0;
    const t = performance.now() / 1000;
    const syllables = Math.abs(Math.sin(t * 8.3) * Math.sin(t * 3.1 + 1.2));
    const phrase = 0.55 + 0.45 * Math.sin(t * 1.4);
    return Math.min(1, 0.12 + syllables * phrase * 0.85);
  }, []);

  return (
    <div ref={box} className="relative aspect-square w-full" aria-hidden>
      {/* Still fallback while the canvas loads, and for reduced motion. */}
      <div
        className="absolute inset-[14%] rounded-full opacity-70"
        style={{
          background:
            "conic-gradient(from 200deg, var(--orb-1), var(--orb-2), var(--orb-4), var(--orb-3), var(--orb-1))",
          mask: "radial-gradient(closest-side, transparent 86%, #000 88%, #000 96%, transparent 98%)",
          WebkitMask: "radial-gradient(closest-side, transparent 86%, #000 88%, #000 96%, transparent 98%)",
          filter: "blur(1px)",
        }}
      />
      {size > 0 && (
        <div className="absolute inset-0 grid place-items-center">
          <VoiceRing
            size={size}
            state={speaking ? "speaking" : "idle"}
            level={level}
            theme={theme}
            hoverBend={fine && !reduce ? 0.6 : false}
            paused={reduce || !inView}
            aria-hidden
            role="presentation"
          />
        </div>
      )}
    </div>
  );
}
