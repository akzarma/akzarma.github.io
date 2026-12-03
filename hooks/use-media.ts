"use client";

import { useSyncExternalStore } from "react";

function useMediaQuery(query: string, serverValue: boolean) {
  return useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => serverValue,
  );
}

/** True when the visitor asked for reduced motion. Assumed true on the server,
 *  so nothing animates before the client has checked. */
export function useReducedMotion() {
  return useMediaQuery("(prefers-reduced-motion: reduce)", true);
}

/** True on devices with a mouse or trackpad that can hover. */
export function useFinePointer() {
  return useMediaQuery("(hover: hover) and (pointer: fine)", false);
}

/** True at the given minimum width in CSS pixels. */
export function useMinWidth(px: number) {
  return useMediaQuery(`(min-width: ${px}px)`, true);
}
