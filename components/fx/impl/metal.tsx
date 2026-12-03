"use client";

import type { ReactNode } from "react";
import { MetalFx, type MetalFxPreset } from "metal-fx";

export default function MetalImpl({ children, preset, theme, paused, className }: { children: ReactNode; preset: MetalFxPreset; theme: "light" | "dark"; paused: boolean; className?: string }) {
  return (
    <MetalFx variant="button" preset={preset} theme={theme} paused={paused} strength={0.9} className={className}>
      {children}
    </MetalFx>
  );
}
