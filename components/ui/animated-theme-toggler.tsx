"use client";

// Adapted from Magic UI's Animated Theme Toggler (MIT, https://magicui.design).
// Changes: drives this site's theme store (data-theme + saved preference)
// instead of a `dark` class, uses the site's icons, skips the View Transition
// for visitors who prefer reduced motion, and only implements the circle shape.

import { useCallback, useRef } from "react";
import { flushSync } from "react-dom";

import { Moon, Sun } from "@/components/site/icons";
import { prefersReducedMotion, resolveTheme, setPreference } from "@/lib/theme";
import { cn } from "@/lib/utils";

type Props = React.ComponentPropsWithoutRef<"button"> & { duration?: number };

export function AnimatedThemeToggler({ className, duration = 520, ...props }: Props) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const busy = useRef(false);

  const toggle = useCallback(() => {
    const button = buttonRef.current;
    if (!button || busy.current) return;
    const next = resolveTheme() === "dark" ? "light" : "dark";
    const apply = () => setPreference(next);

    if (typeof document.startViewTransition !== "function" || prefersReducedMotion()) {
      apply();
      return;
    }

    const { top, left, width, height } = button.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const x = left + width / 2;
    const y = top + height / 2;
    const radius = Math.hypot(Math.max(x, vw - x), Math.max(y, vh - y));
    // Percentages of the snapshot box (see Magic UI #989 for why not px).
    const at = `${(x / vw) * 100}% ${(y / vh) * 100}%`;
    const r = `${(radius / (Math.hypot(vw, vh) / Math.SQRT2)) * 100}%`;

    busy.current = true;
    const transition = document.startViewTransition(() => flushSync(apply));
    transition.ready
      .then(() =>
        document.documentElement.animate(
          { clipPath: [`circle(0% at ${at})`, `circle(${r} at ${at})`] },
          { duration, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)", pseudoElement: "::view-transition-new(root)" },
        ),
      )
      .catch(() => {});
    transition.finished.finally(() => {
      busy.current = false;
    });
  }, [duration]);

  return (
    <button
      type="button"
      ref={buttonRef}
      onClick={toggle}
      className={cn(
        "group relative grid size-10 place-items-center rounded-full text-ink transition-colors hover:bg-surface-2",
        className,
      )}
      {...props}
    >
      {/* CSS picks the icon from data-theme, so the server render is always right. */}
      <Sun size={18} className="hidden dark:block" />
      <Moon size={18} className="block dark:hidden" />
      <span className="sr-only">Switch to the other colour theme</span>
    </button>
  );
}
