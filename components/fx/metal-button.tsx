"use client";

import type { ReactNode } from "react";
import { MetalFx, type MetalFxPreset } from "metal-fx";

import { useHydrated } from "@/hooks/use-hydrated";
import { useReducedMotion } from "@/hooks/use-media";
import { useTheme } from "@/lib/theme";

/**
 * metal-fx (libraries.dev, MIT): a WebGL liquid-metal ring around one pill.
 * It decides WebGL2 support on its first client render, so it is mounted
 * after hydration; until then (and without WebGL2) the plain pill shows.
 * Reduced motion freezes the shader.
 */
export function MetalButton({ children, preset = "silver", className }: { children: ReactNode; preset?: MetalFxPreset; className?: string }) {
  const { theme } = useTheme();
  const reduce = useReducedMotion();
  const mounted = useHydrated();

  // Before hydration, a pill that matches the metal one (white in light, charcoal in dark).
  if (!mounted) return <div className={`inline-flex rounded-full border border-line-strong bg-elevated text-ink ${className ?? ""}`}>{children}</div>;
  return (
    <MetalFx variant="button" preset={preset} theme={theme} paused={reduce} strength={0.9} className={className}>
      {children}
    </MetalFx>
  );
}
