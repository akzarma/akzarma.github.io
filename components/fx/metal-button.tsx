"use client";

import { lazy, Suspense, useRef, type ReactNode } from "react";
import type { MetalFxPreset } from "metal-fx";

import { useHydrated } from "@/hooks/use-hydrated";
import { useInView } from "@/hooks/use-in-view";
import { useReducedMotion } from "@/hooks/use-media";
import { useTheme } from "@/lib/theme";

const MetalImpl = lazy(() => import("@/components/fx/impl/metal"));

/**
 * metal-fx (libraries.dev, MIT): a WebGL liquid-metal ring around one pill.
 * The library (and its shader) only loads once the pill is near the viewport;
 * until then, and without WebGL2, a matching plain pill shows. Reduced motion
 * freezes the shader.
 */
export function MetalButton({ children, preset = "silver", className }: { children: ReactNode; preset?: MetalFxPreset; className?: string }) {
  const { theme } = useTheme();
  const reduce = useReducedMotion();
  const hydrated = useHydrated();
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { rootMargin: "600px", once: true });

  const plain = <div className={`inline-flex rounded-full border border-line-strong bg-elevated text-ink ${className ?? ""}`}>{children}</div>;
  return (
    <div ref={ref} className="inline-flex">
      {hydrated && near ? (
        <Suspense fallback={plain}>
          <MetalImpl preset={preset} theme={theme} paused={reduce} className={className}>
            {children}
          </MetalImpl>
        </Suspense>
      ) : (
        plain
      )}
    </div>
  );
}
