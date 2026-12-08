"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

import { ProjectJump } from "@/components/home/project-jump";
import { Picture } from "@/components/site/picture";
import { cn } from "@/lib/utils";

/** `top` is the colour of the capture's top edge. Captures without a status bar sit below one in that colour. */
export type XrayScreen = { slug: string; name: string; src: string; alt: string; top: string; statusBar: boolean };
/** A loose part on the bench: `depth` is how far it shifts with the pointer, in pixels. */
export type XrayPart = { src: string; className: string; depth: number; rotate?: number; seconds?: number };

const clamp = (n: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, n));

/**
 * A phone showing real app screens, with a lens that shows the phone's insides
 * wherever it goes. The lens follows the pointer or a finger and drifts on its
 * own otherwise. The idea of a lens comes from Magic UI's and Aceternity UI's
 * Lens components; this one cuts a hole in the front instead of zooming.
 *
 * The styles are the "x-ray phone" block in globals.css. The script only sets
 * four custom properties: --lx/--ly (the lens) and --px/--py (the pointer).
 */
export function XrayPhone({ screens, parts, caption }: { screens: XrayScreen[]; parts: XrayPart[]; caption: string }) {
  const root = useRef<HTMLElement>(null);
  const phone = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(0);
  // Counts the visitor's own picks, so the timer starts again from each one.
  const [picks, setPicks] = useState(0);

  useEffect(() => {
    const el = root.current;
    const box = phone.current;
    if (!el || !box) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lens = { x: 0.68, y: 0.3 };
    const aim = { ...lens };
    const lean = { x: 0, y: 0 };
    const leanAim = { x: 0, y: 0 };
    let frame = 0;
    let visible = false;
    let steering = false;
    let letGo = 0;

    const paint = () => {
      el.style.setProperty("--lx", `${(lens.x * 100).toFixed(2)}%`);
      el.style.setProperty("--ly", `${(lens.y * 100).toFixed(2)}%`);
      el.style.setProperty("--px", lean.x.toFixed(3));
      el.style.setProperty("--py", lean.y.toFixed(3));
    };

    const tick = (now: number) => {
      frame = 0;
      if (!steering) {
        // A slow wander over the cameras, the logic board and the coil.
        aim.x = 0.52 + 0.2 * Math.sin(now / 2200);
        aim.y = 0.36 + 0.24 * Math.sin(now / 3200 + 1.2);
      }
      const ease = steering ? 0.2 : 0.05;
      lens.x += (aim.x - lens.x) * ease;
      lens.y += (aim.y - lens.y) * ease;
      lean.x += (leanAim.x - lean.x) * 0.08;
      lean.y += (leanAim.y - lean.y) * 0.08;
      paint();
      if (visible) frame = requestAnimationFrame(tick);
    };
    const run = () => {
      if (!frame && visible && !reduce) frame = requestAnimationFrame(tick);
    };

    const steer = (e: PointerEvent) => {
      const p = box.getBoundingClientRect();
      const s = el.getBoundingClientRect();
      aim.x = clamp((e.clientX - p.left) / p.width, 0.14, 0.86);
      aim.y = clamp((e.clientY - p.top) / p.height, 0.07, 0.93);
      leanAim.x = clamp(((e.clientX - s.left) / s.width) * 2 - 1, -1, 1);
      leanAim.y = clamp(((e.clientY - s.top) / s.height) * 2 - 1, -1, 1);
      steering = true;
      window.clearTimeout(letGo);
      if (reduce) {
        // No animation loop: the lens goes straight to the pointer.
        Object.assign(lens, aim);
        paint();
      } else run();
    };
    const release = () => {
      window.clearTimeout(letGo);
      letGo = window.setTimeout(() => {
        steering = false;
        leanAim.x = leanAim.y = 0;
      }, 900);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      run();
    });
    io.observe(el);
    el.addEventListener("pointermove", steer);
    el.addEventListener("pointerdown", steer);
    el.addEventListener("pointerleave", release);
    el.addEventListener("pointerup", release);
    el.addEventListener("pointercancel", release);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      window.clearTimeout(letGo);
      el.removeEventListener("pointermove", steer);
      el.removeEventListener("pointerdown", steer);
      el.removeEventListener("pointerleave", release);
      el.removeEventListener("pointerup", release);
      el.removeEventListener("pointercancel", release);
    };
  }, []);

  // The screen moves on to the next app every few seconds.
  useEffect(() => {
    if (screens.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setShown((n) => (n + 1) % screens.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [screens.length, picks]);

  return (
    <figure ref={root} className="xray">
      <div className="xray-stage">
        {parts.map((part) => (
          <span
            key={part.src}
            aria-hidden
            className={cn("xray-part", part.className)}
            style={{ ["--depth" as string]: part.depth, ["--seconds" as string]: `${part.seconds ?? 9}s`, rotate: `${part.rotate ?? 0}deg` } as CSSProperties}
          >
            <Picture src={part.src} alt="" blur={false} sizes="160px" className="h-auto w-full" />
          </span>
        ))}

        <div ref={phone} className="xray-phone">
          <Picture
            src="/images/art/phone-internals"
            alt="An illustration of the inside of the phone: battery, charging coil, logic board with chips, and cameras."
            blur={false}
            sizes="280px"
            className="absolute inset-0 size-full"
          />
          <div className="xray-front">
            <div className="xray-screen">
              {screens.map((screen, i) => (
                <div
                  key={screen.src}
                  aria-hidden={i !== shown}
                  className={cn("absolute inset-0 transition-opacity duration-700", i === shown ? "opacity-100" : "opacity-0")}
                  style={{ background: screen.top }}
                >
                  <Picture
                    src={screen.src}
                    alt={screen.alt}
                    sizes="280px"
                    loading={i === 0 ? "eager" : "lazy"}
                    className={cn("absolute inset-x-0 bottom-0 w-full object-cover object-top", screen.statusBar ? "top-0 h-full" : "xray-below-bar")}
                  />
                </div>
              ))}
              <span className="xray-island" aria-hidden />
            </div>
          </div>
          <span className="xray-lens" aria-hidden />
        </div>
      </div>

      {/* Which project is on the screen: its name jumps to its card, the dots switch project. */}
      <div className="mt-5 flex items-center justify-center gap-3 text-[14px]">
        <span className="text-ink-2">On screen:</span>
        <ProjectJump slug={screens[shown].slug}>{screens[shown].name}</ProjectJump>
        <span className="flex items-center" role="group" aria-label="Project on the phone">
          {screens.map((screen, i) => (
            <button
              key={screen.slug}
              type="button"
              aria-label={`Show ${screen.name}`}
              aria-current={i === shown}
              onClick={() => {
                setShown(i);
                setPicks((n) => n + 1);
              }}
              className="grid size-6 place-items-center"
            >
              <span className={cn("block h-1.5 rounded-full transition-all duration-300", i === shown ? "w-4 bg-ink" : "w-1.5 bg-ink-2 opacity-60")} />
            </button>
          ))}
        </span>
      </div>

      <figcaption className="mx-auto mt-4 max-w-[19.5rem] text-center text-[13.5px] leading-snug text-ink-3">
        <span className="text-ink-2">
          <span className="xray-hint-mouse">Move over</span>
          <span className="xray-hint-touch">Touch</span> the phone to look inside.
        </span>{" "}
        {caption}
      </figcaption>
    </figure>
  );
}
