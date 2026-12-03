"use client";

import { useRef, type ReactNode } from "react";
import { BorderBeam, type BorderBeamColorVariant, type BorderBeamSize } from "border-beam";

import { useInView } from "@/hooks/use-in-view";
import { useReducedMotion } from "@/hooks/use-media";
import { useTheme } from "@/lib/theme";

/**
 * border-beam (libraries.dev, MIT): a soft glow that rides the border of the
 * wrapped element. Paused off-screen; a still hairline for reduced motion.
 */
export function Beam({
  children,
  variant = "colorful",
  size = "md",
  strength = 0.85,
  duration = 7,
  radius,
  className,
}: {
  children: ReactNode;
  variant?: BorderBeamColorVariant;
  size?: BorderBeamSize;
  strength?: number;
  duration?: number;
  radius?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { rootMargin: "100px" });
  const reduce = useReducedMotion();
  const { theme } = useTheme();

  return (
    <div ref={ref} className={className}>
      <BorderBeam
        theme={theme}
        colorVariant={variant}
        size={size}
        strength={strength}
        duration={duration}
        borderRadius={radius}
        active={inView && !reduce}
      >
        {children}
      </BorderBeam>
    </div>
  );
}
