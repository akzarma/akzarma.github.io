"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useState, type ReactNode } from "react";

import { Picture } from "@/components/site/picture";

/** The element's top in the page, from layout alone (transforms don't count). */
function pageTop(el: HTMLElement) {
  let y = 0;
  for (let n: HTMLElement | null = el; n; n = n.offsetParent as HTMLElement | null) y += n.offsetTop;
  return y;
}

/** Scrolls to a project's card in Work, then rings it briefly (.card-flash). */
function jumpTo(card: HTMLElement) {
  const flash = () => {
    const ring = () => {
      card.classList.remove("card-flash");
      void card.offsetWidth; // restart the animation on a repeat click
      card.classList.add("card-flash");
      card.addEventListener("animationend", () => card.classList.remove("card-flash"), { once: true });
    };
    // A card scrolled into view for the first time fades in first.
    if (card.hasAttribute("data-revealed")) ring();
    else window.setTimeout(ring, 450);
  };

  // Scroll to a number rather than the element: Lenis would add the page's
  // scroll padding, and the card's fade-in offset would skew its box.
  const top = pageTop(card) - Math.max(96, (window.innerHeight - card.offsetHeight) / 2);
  if (window.__lenis) {
    window.__lenis.scrollTo(top, { onComplete: flash });
    return;
  }
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  if (reduce) return flash();
  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    flash();
  };
  window.addEventListener("scrollend", finish, { once: true });
  window.setTimeout(finish, 1200);
}

/**
 * A project's name in running text. Clicking it jumps to the project's card
 * in Work; with a mouse, hovering shows a small preview of the product (after
 * Aceternity UI's Link Preview). Without JavaScript it is a plain link.
 */
export function ProjectJump({ slug, preview, children }: { slug: string; preview?: { src: string; alt: string }; children: ReactNode }) {
  const id = `project-${slug}`;
  const [open, setOpen] = useState(false);
  const x = useSpring(useMotionValue(0), { stiffness: 140, damping: 16 });

  return (
    <span
      className="relative inline-block"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={() => setOpen(false)}
      onPointerMove={(e) => {
        const box = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - box.left - box.width / 2) * 0.6);
      }}
    >
      <AnimatePresence>
        {open && preview && (
          <motion.span
            aria-hidden
            initial={{ opacity: 0, y: 14, scale: 0.9, rotate: -5 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: -2 }}
            exit={{ opacity: 0, y: 8, scale: 0.94, rotate: -4 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            style={{ x }}
            className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-3 block w-64 -translate-x-1/2 overflow-hidden rounded-[14px] border border-line bg-elevated p-1 shadow-[var(--shadow-3)]"
          >
            <Picture src={preview.src} alt="" sizes="256px" className="aspect-[16/10] w-full rounded-[10px] object-cover object-top" />
          </motion.span>
        )}
      </AnimatePresence>
      <a
        href={`#${id}`}
        className="font-medium text-link transition-colors hover:text-ink"
        onClick={(e) => {
          const card = document.getElementById(id);
          if (!card || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
          e.preventDefault();
          // Lenis listens on window for in-page links; this scroll replaces its own.
          e.stopPropagation();
          setOpen(false);
          jumpTo(card);
        }}
      >
        {children}
      </a>
    </span>
  );
}
