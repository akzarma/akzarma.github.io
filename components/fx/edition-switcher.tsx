"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import { DistortionWave } from "distortion-waves";

import { cn } from "@/lib/utils";

type View = { id: string; label: string; content: ReactNode };

/**
 * Two views of FieldAtlas, one per edition. Switching runs a distortion-waves
 * transition (libraries.dev, MIT) up from the tab that was pressed: the
 * library's own "carry one screen into the next" effect. It falls back to a
 * crossfade without WebGL 2 or with reduced motion.
 */
export function EditionSwitcher({ first, second, className }: { first: View; second: View; className?: string }) {
  const [revealed, setRevealed] = useState(false);
  const tabs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [source, setSource] = useState<HTMLButtonElement | null>(null);
  const base = useId();
  const views = [first, second];
  const activeIndex = revealed ? 1 : 0;

  const select = (index: number) => {
    const view = views[index];
    setSource(tabs.current[view.id]);
    setRevealed(index === 1);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const next = activeIndex === 0 ? 1 : 0;
    select(next);
    tabs.current[views[next].id]?.focus();
  };

  const panel = (view: View, index: number) => (
    <div
      id={`${base}-panel-${view.id}`}
      role="tabpanel"
      aria-labelledby={`${base}-tab-${view.id}`}
      aria-hidden={activeIndex !== index}
      inert={activeIndex !== index}
      className="bg-elevated"
    >
      {view.content}
    </div>
  );

  return (
    <div className={cn("relative", className)}>
      <DistortionWave
        revealed={revealed}
        source={source ?? undefined}
        type="vertical"
        palette="colorful"
        revealedContent={panel(second, 1)}
        className="overflow-hidden rounded-[18px]"
        overlay={
          <div className="pointer-events-none absolute inset-x-0 bottom-2.5 flex justify-center sm:bottom-5">
            <div
              role="tablist"
              aria-label="FieldAtlas editions"
              onKeyDown={onKeyDown}
              className="pointer-events-auto flex gap-1 rounded-full border border-line bg-[color-mix(in_oklab,var(--elevated)_86%,transparent)] p-1 shadow-[var(--shadow-3)] backdrop-blur-md"
            >
              {views.map((view, index) => (
                <button
                  key={view.id}
                  ref={(el) => {
                    tabs.current[view.id] = el;
                  }}
                  id={`${base}-tab-${view.id}`}
                  type="button"
                  role="tab"
                  aria-selected={activeIndex === index}
                  aria-controls={`${base}-panel-${view.id}`}
                  tabIndex={activeIndex === index ? 0 : -1}
                  onClick={() => select(index)}
                  className={cn(
                    "h-8 rounded-full px-3 text-[12.5px] font-medium transition-colors sm:h-9 sm:px-4 sm:text-[13.5px]",
                    activeIndex === index ? "bg-pill text-pill-ink" : "text-ink-2 hover:text-ink",
                  )}
                >
                  {view.label}
                </button>
              ))}
            </div>
          </div>
        }
      >
        {panel(first, 0)}
      </DistortionWave>
    </div>
  );
}
