"use client";

import { forwardRef, lazy, Suspense, useCallback, useRef } from "react";

import { Search } from "@/components/site/icons";
import { useHydrated } from "@/hooks/use-hydrated";
import { useInView } from "@/hooks/use-in-view";
import { useReducedMotion } from "@/hooks/use-media";
import { useTheme } from "@/lib/theme";

const GlowImpl = lazy(() => import("@/components/fx/impl/voice-glow"));

/**
 * A search field wrapped in voice-glow (libraries.dev, MIT). There is no
 * microphone: each keystroke adds energy that decays, so the glow along the
 * bottom edge rises while you type and settles when you stop.
 */
export const VoiceSearch = forwardRef<
  HTMLInputElement,
  { value: string; onChange: (value: string) => void; label: string; placeholder: string }
>(function VoiceSearch({ value, onChange, label, placeholder }, ref) {
  const reduce = useReducedMotion();
  const { theme } = useTheme();
  const hydrated = useHydrated();
  const box = useRef<HTMLDivElement>(null);
  const near = useInView(box, { rootMargin: "500px", once: true });
  const energy = useRef({ value: 0, at: 0 });

  const level = useCallback(() => {
    const e = energy.current;
    const dt = (performance.now() - e.at) / 1000;
    return Math.max(0, e.value * Math.exp(-dt * 2.4));
  }, []);

  const bump = () => {
    const now = performance.now();
    const current = level();
    energy.current = { value: Math.min(1, current + 0.32), at: now };
  };

  const field = (
    <div className="relative flex h-14 items-center gap-3 rounded-2xl border border-line bg-elevated px-4 shadow-[var(--shadow-1)] focus-within:border-line-strong">
      <Search size={18} className="shrink-0 text-ink-3" />
      <label className="sr-only" htmlFor="stack-search">
        {label}
      </label>
      <input
        ref={ref}
        id="stack-search"
        type="search"
        value={value}
        placeholder={placeholder}
        autoComplete="off"
        spellCheck={false}
        onChange={(e) => {
          bump();
          onChange(e.target.value);
        }}
        className="h-full w-full bg-transparent text-[16px] text-ink outline-none placeholder:text-ink-3 [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button type="button" onClick={() => onChange("")} className="mono shrink-0 rounded-full px-2 py-1 text-[12px] text-ink-3 hover:bg-surface-2 hover:text-ink">
          Clear
        </button>
      )}
    </div>
  );

  // The glow is an overlay that loads when the field comes near, so the input
  // itself is never re-mounted (and never loses focus) when it arrives.
  return (
    <div ref={box} className="relative">
      {field}
      {hydrated && near && !reduce && (
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <Suspense fallback={null}>
            <GlowImpl level={level} theme={theme} />
          </Suspense>
        </div>
      )}
    </div>
  );
});
