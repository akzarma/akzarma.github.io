"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";

import { ArrowRight } from "@/components/site/icons";
import { places, timeline, type Place, type TimelineEntry } from "@/content/experience";
import { cn, countInWords } from "@/lib/utils";

const Globe = dynamic(() => import("@/components/fx/globe").then((m) => m.Globe), {
  ssr: false,
  loading: () => <div className="mx-auto aspect-square w-full max-w-[520px]" />,
});

/**
 * `lead` is a milestone built at build time (this year's open-source count),
 * shown first; `years` is how long Akshay has been writing code, as of the build.
 */
export function Experience({ lead, years }: { lead?: TimelineEntry | null; years: number }) {
  const [active, setActive] = useState<string | null>(null);
  const list = useRef<HTMLOListElement>(null);
  const allPlaces = useMemo(() => Object.values(places), []);
  const shown = useMemo(() => (lead ? [lead, ...timeline] : timeline), [lead]);
  const focus: Place | null = shown.find((t) => t.id === active)?.place ?? null;

  // The entry crossing the middle of the viewport becomes the focus.
  useEffect(() => {
    const items = list.current?.querySelectorAll<HTMLElement>("[data-entry]");
    if (!items) return;
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setActive((hit.target as HTMLElement).dataset.entry ?? null);
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="experience" aria-labelledby="experience-title" className="section">
      <div className="page">
        <p className="eyebrow" data-reveal="fade">Experience</p>
        <h2 id="experience-title" className="display-md mt-5 max-w-[16ch]" data-reveal="rise">
          {countInWords(years, true)} years of code, newest first.
        </h2>
      </div>
      <div className="page mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <ol ref={list} className="relative border-l border-line">
            {shown.map((entry) => {
              const on = active === entry.id;
              return (
                <li
                  key={entry.id}
                  data-entry={entry.id}
                  className="relative pb-12 pl-7 last:pb-0 sm:pl-10"
                  onPointerEnter={() => setActive(entry.id)}
                  onFocusCapture={() => setActive(entry.id)}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "absolute -left-[5px] top-[0.55rem] size-[9px] rounded-full border transition-all duration-500",
                      entry.kind === "role" ? "border-ink bg-ink" : "border-ink-3 bg-paper",
                      on && "scale-[1.35] border-ink",
                    )}
                  />
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="mono text-[12.5px] text-ink-3">{entry.when}</span>
                    {entry.place && <span className="text-[12.5px] text-ink-3">{entry.place.name}</span>}
                  </div>
                  <h3 className="title mt-2">
                    {entry.title}
                    {entry.org && <span className="text-ink-3">, {entry.org}</span>}
                  </h3>
                  <p className="mt-2 max-w-[38rem] text-[15.5px] leading-relaxed text-ink-2">{entry.summary}</p>
                  {entry.points && (
                    <ul className="mt-4 max-w-[38rem] space-y-2 text-[15px] leading-relaxed text-ink-2">
                      {entry.points.map((pt) => (
                        <li key={pt} className="relative pl-5 before:absolute before:left-0 before:top-[0.8em] before:h-px before:w-2.5 before:bg-ink-3">
                          {pt}
                        </li>
                      ))}
                    </ul>
                  )}
                  {entry.links && (
                    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                      {entry.links.map((l) => (
                        <Link key={l.href} href={l.href} className="link-arrow text-[14.5px]">
                          {l.label}
                          <ArrowRight size={14} />
                        </Link>
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>

        <div className="order-first lg:order-none lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+40px)]">
            <div className="panel mx-auto max-w-[340px] p-5 sm:max-w-[460px] sm:p-6 lg:max-w-none lg:p-8">
              <Globe places={allPlaces} focus={focus} />
              {/* Two lines tall either way, so the panel keeps its height as the caption changes. */}
              <p className="mt-4 min-h-[2.75em] text-center text-[13.5px] leading-snug text-ink-3" aria-live="polite">
                {focus ? (
                  <>
                    <span className="text-ink">{focus.name}</span>, {shown.find((t) => t.id === active)?.when}
                  </>
                ) : (
                  "Bangalore today, Pune before that, and Jaipur, whose buses I track."
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
