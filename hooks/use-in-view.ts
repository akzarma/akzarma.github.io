"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Whether an element is near the viewport. Used to mount heavy visual
 * islands (WebGL, canvas) only when they are about to be seen, and to pause
 * them when they scroll away.
 */
export function useInView<T extends Element>(ref: RefObject<T | null>, { rootMargin = "200px", once = false } = {}) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting && once) io.disconnect();
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin, once]);
  return inView;
}
