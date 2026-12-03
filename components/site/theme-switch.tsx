"use client";

import { Liquid } from "liquid-gooey";

import { Monitor, Moon, Sun } from "@/components/site/icons";
import { useHydrated } from "@/hooks/use-hydrated";
import { useReducedMotion } from "@/hooks/use-media";
import { useTheme, type ThemePreference } from "@/lib/theme";
import { cn } from "@/lib/utils";

const OPTIONS: { value: ThemePreference; label: string; Icon: typeof Sun }[] = [
  { value: "system", label: "Match system", Icon: Monitor },
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
];

const SEG = 36;

/**
 * Three-way theme control (system, light, dark). The selection indicator is a
 * liquid-gooey "move" surface: it trails the thumb like a drop of liquid.
 */
export function ThemeSwitch({ className }: { className?: string }) {
  const { preference, setPreference } = useTheme();
  const reduce = useReducedMotion();
  // The saved preference is only known on the client; render "system" first.
  const mounted = useHydrated();
  const active = mounted ? preference : "system";
  const index = OPTIONS.findIndex((o) => o.value === active);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = OPTIONS[(index + step + OPTIONS.length) % OPTIONS.length];
    setPreference(next.value);
    (e.currentTarget.querySelector(`[data-value="${next.value}"]`) as HTMLButtonElement | null)?.focus();
  };

  const thumb = (
    <div
      className="rounded-full"
      style={{
        width: SEG,
        height: SEG,
        transform: `translateX(${index * SEG}px)`,
        transition: reduce ? "none" : "transform 0.5s cubic-bezier(0.34, 1.3, 0.64, 1)",
      }}
    />
  );

  return (
    <div
      role="radiogroup"
      aria-label="Colour theme"
      onKeyDown={onKeyDown}
      className={cn("relative inline-flex rounded-full border border-line bg-surface p-[3px]", className)}
    >
      <div className="pointer-events-none absolute inset-[3px]" aria-hidden>
        {reduce ? (
          <div className="rounded-full bg-elevated shadow-[var(--shadow-1)]" style={{ width: SEG, height: SEG, transform: `translateX(${index * SEG}px)` }} />
        ) : (
          <Liquid fill="var(--elevated)" shadow="0 1px 2px rgb(0 0 0 / 0.12)" blur={5} contrast={16}>
            <Liquid.Item effect="move" move={{ springiness: 0.55, wobble: 0.45, trail: 0.5 }}>
              {thumb}
            </Liquid.Item>
          </Liquid>
        )}
      </div>
      {OPTIONS.map(({ value, label, Icon }) => {
        const checked = active === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={checked}
            aria-label={label}
            title={label}
            data-value={value}
            tabIndex={checked ? 0 : -1}
            onClick={() => setPreference(value)}
            className={cn(
              "relative z-10 grid place-items-center rounded-full transition-colors",
              checked ? "text-ink" : "text-ink-3 hover:text-ink",
            )}
            style={{ width: SEG, height: SEG }}
          >
            <Icon size={16} />
          </button>
        );
      })}
    </div>
  );
}
