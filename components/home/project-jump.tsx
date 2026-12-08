"use client";

import type { ReactNode } from "react";

/** The element's top in the page, from layout alone (transforms don't count). */
function pageTop(el: HTMLElement) {
  let y = 0;
  for (let n: HTMLElement | null = el; n; n = n.offsetParent as HTMLElement | null) y += n.offsetTop;
  return y;
}

/**
 * A link from the hero's project index to that project's card in Work. It
 * scrolls the card to the middle of the screen, then rings it briefly
 * (.card-flash). Without JavaScript it is a plain link to the card.
 */
export function ProjectJump({ slug, className, children }: { slug: string; className?: string; children: ReactNode }) {
  const id = `project-${slug}`;
  return (
    <a
      href={`#${id}`}
      className={className}
      onClick={(e) => {
        const card = document.getElementById(id);
        if (!card || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        // Lenis listens on window for in-page links; this scroll replaces its own.
        e.stopPropagation();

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
      }}
    >
      {children}
    </a>
  );
}
