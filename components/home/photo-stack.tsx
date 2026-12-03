"use client";

import { useState } from "react";

import { Picture } from "@/components/site/picture";
import { cn } from "@/lib/utils";

const photos = [
  { src: "/images/photos/skydiving-las-vegas", alt: "A tandem skydive above a field of clouds near Las Vegas, the horizon curving behind.", caption: "Skydiving, Las Vegas" },
  { src: "/images/photos/grand-canyon", alt: "A man in a wide-brimmed hat at the Grand Canyon rim, cliffs and pine forest behind.", caption: "Grand Canyon" },
  { src: "/images/photos/yosemite", alt: "Yosemite Valley at dusk: granite walls, a waterfall and a pink-lit peak in the distance.", caption: "Yosemite Valley" },
  { src: "/images/photos/sikkim", alt: "Making friends in Sikkim: sitting with young monks in maroon robes outside a monastery, everyone striking the same pose.", caption: "Sikkim" },
  { src: "/images/photos/rajasthan-drift", alt: "A black SUV drifting through dust on a dry, open track in Rajasthan.", caption: "Drifting in Rajasthan" },
];

/**
 * A fanned stack of travel photos. Hover or focus a photo to bring it
 * forward; on small screens it becomes a swipeable row.
 */
export function PhotoStack() {
  const [active, setActive] = useState(0);
  return (
    <ul className="-mx-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-6 pb-2 sm:mx-0 [scrollbar-width:none] sm:justify-center sm:overflow-visible sm:px-8 sm:pb-0 [&::-webkit-scrollbar]:hidden">
      {photos.map((p, i) => {
        const offset = i - active;
        return (
          <li
            key={p.src}
            className={cn(
              "relative shrink-0 snap-center transition-[transform,margin] duration-500 ease-[var(--ease)] sm:-mx-7",
              offset === 0 ? "z-10" : "z-0",
            )}
            style={{ transform: `rotate(${offset * 3.5}deg) translateY(${Math.abs(offset) * 6}px)` }}
          >
            <figure
              tabIndex={0}
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="w-[min(58vw,172px)] overflow-hidden rounded-2xl border-4 border-elevated bg-surface shadow-[var(--shadow-3)] outline-offset-4"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <Picture src={p.src} alt={p.alt} sizes="180px" className="size-full object-cover" />
              </div>
              <figcaption className="bg-elevated px-3 py-2 text-[12.5px] text-ink-2">{p.caption}</figcaption>
            </figure>
          </li>
        );
      })}
    </ul>
  );
}
