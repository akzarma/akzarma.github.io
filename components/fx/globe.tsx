"use client";

import { useEffect, useRef, useState } from "react";
import createGlobe from "cobe";

import type { Place } from "@/content/experience";
import { useInView } from "@/hooks/use-in-view";
import { useReducedMotion } from "@/hooks/use-media";
import { useTheme } from "@/lib/theme";

const TAU = Math.PI * 2;

/** Angles that put a lat/lng at the front of a cobe globe. */
function anglesFor(place: Place) {
  return {
    phi: Math.PI - ((place.lng * Math.PI) / 180 - Math.PI / 2),
    theta: (place.lat * Math.PI) / 180,
  };
}

/**
 * cobe (MIT): a WebGL globe with a marker per place in the timeline. It drifts
 * slowly and turns to the place of the entry in focus. Drag to spin.
 */
export function Globe({ places, focus }: { places: Place[]; focus: Place | null }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const seen = useInView(wrap, { rootMargin: "200px", once: true });
  const inView = useInView(wrap, { rootMargin: "150px" });
  const running = useRef(false);
  useEffect(() => {
    running.current = inView;
  }, [inView]);
  const reduce = useReducedMotion();
  const { theme } = useTheme();
  const [ready, setReady] = useState(false);
  const target = useRef<{ phi: number; theta: number } | null>(null);
  const drag = useRef<{ x: number; phi: number } | null>(null);

  useEffect(() => {
    target.current = focus ? anglesFor(focus) : null;
  }, [focus]);

  useEffect(() => {
    const el = canvas.current;
    if (!el || !seen) return;
    const dark = theme === "dark";
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = el.offsetWidth;
    // Start facing India, where most of this work happened.
    let phi = anglesFor({ name: "", lat: 22, lng: 78 }).phi;
    let theta = 0.3;
    let raf = 0;

    const globe = createGlobe(el, {
      devicePixelRatio: dpr,
      width: width * dpr,
      height: width * dpr,
      phi,
      theta,
      dark: dark ? 1 : 0,
      diffuse: dark ? 1.4 : 1.15,
      mapSamples: 16000,
      mapBrightness: dark ? 4.5 : 1.8,
      mapBaseBrightness: dark ? 0.02 : 0.08,
      baseColor: dark ? [0.22, 0.21, 0.2] : [0.97, 0.96, 0.94],
      markerColor: dark ? [0.66, 0.6, 1] : [0.36, 0.24, 0.96],
      glowColor: dark ? [0.12, 0.11, 0.1] : [0.96, 0.95, 0.93],
      markers: places.map((p) => ({ location: [p.lat, p.lng] as [number, number], size: 0.045 })),
      markerElevation: 0.01,
      opacity: dark ? 0.9 : 1,
    });

    const onResize = () => {
      width = el.offsetWidth;
      globe.update({ width: width * dpr, height: width * dpr });
    };
    window.addEventListener("resize", onResize);

    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!running.current) return; // off-screen: keep the context, skip the work
      const goal = target.current;
      if (drag.current) {
        // Pointer is driving phi directly.
      } else if (goal) {
        // Ease toward the focused place along the shortest way round.
        let d = (goal.phi - phi) % TAU;
        if (d > Math.PI) d -= TAU;
        if (d < -Math.PI) d += TAU;
        phi += d * 0.07;
        theta += (goal.theta * 0.85 - theta) * 0.07;
      } else if (!reduce) {
        phi += 0.0018;
        theta += (0.3 - theta) * 0.04;
      }
      globe.update({ phi, theta });
    };
    raf = requestAnimationFrame(frame);
    setReady(true);

    const onDown = (e: PointerEvent) => {
      drag.current = { x: e.clientX, phi };
      el.setPointerCapture(e.pointerId);
      el.style.cursor = "grabbing";
    };
    const onMove = (e: PointerEvent) => {
      if (!drag.current) return;
      phi = drag.current.phi + (e.clientX - drag.current.x) / 180;
    };
    const onUp = () => {
      drag.current = null;
      target.current = null;
      el.style.cursor = "grab";
    };
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      globe.destroy();
    };
  }, [seen, theme, places, reduce]);

  return (
    <div ref={wrap} className="relative mx-auto aspect-square w-full max-w-[520px]">
      <div
        aria-hidden
        className="absolute inset-[6%] rounded-full"
        style={{ background: "radial-gradient(circle at 50% 45%, var(--surface-2), transparent 70%)" }}
      />
      <canvas
        ref={canvas}
        aria-hidden
        className="relative size-full cursor-grab touch-pan-y transition-opacity duration-1000"
        style={{ opacity: ready ? 1 : 0, contain: "layout paint size" }}
      />
    </div>
  );
}
