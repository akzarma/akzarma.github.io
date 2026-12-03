"use client";

import Link from "next/link";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { Liquid } from "liquid-gooey";
import { useLayoutEffect, useMemo, useRef, useState } from "react";

import { VoiceSearch } from "@/components/fx/voice-search";
import { ArrowRight, ArrowUpRight } from "@/components/site/icons";
import { categories, skills, type Category, type Skill } from "@/content/stack";
import { useReducedMotion } from "@/hooks/use-media";
import { cn } from "@/lib/utils";

type Filter = "All" | Category;
const FILTERS: Filter[] = ["All", ...categories];

function CategoryTabs({ value, onChange }: { value: Filter; onChange: (f: Filter) => void }) {
  const reduce = useReducedMotion();
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [thumb, setThumb] = useState({ x: 0, w: 0 });

  useLayoutEffect(() => {
    const measure = () => {
      const el = refs.current[value];
      if (el) setThumb({ x: el.offsetLeft, w: el.offsetWidth });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [value]);

  const indicator = (
    <div
      className="h-9 rounded-full"
      style={{
        width: thumb.w,
        transform: `translateX(${thumb.x - 4}px)`,
        transition: reduce ? "none" : "transform 0.55s cubic-bezier(0.34, 1.25, 0.64, 1), width 0.45s cubic-bezier(0.2, 0.7, 0.2, 1)",
      }}
    />
  );

  return (
    <div className="-mx-[var(--gutter)] overflow-x-auto px-[var(--gutter)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <div
        role="tablist"
        aria-label="Filter by area"
        className="relative inline-flex min-w-max gap-0.5 rounded-full border border-line bg-surface p-1"
        onKeyDown={(e) => {
          const i = FILTERS.indexOf(value);
          const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
          if (!step) return;
          e.preventDefault();
          const next = FILTERS[(i + step + FILTERS.length) % FILTERS.length];
          onChange(next);
          refs.current[next]?.focus();
        }}
      >
        <div className="pointer-events-none absolute inset-1" aria-hidden>
          {reduce ? (
            <div className="h-9 rounded-full bg-pill" style={{ width: thumb.w, transform: `translateX(${thumb.x - 4}px)` }} />
          ) : (
            <Liquid fill="var(--pill)" blur={6} contrast={18} shadow="0 6px 16px rgb(0 0 0 / 0.18)">
              <Liquid.Item effect="move" move={{ springiness: 0.5, wobble: 0.5, trail: 0.55 }}>
                {indicator}
              </Liquid.Item>
            </Liquid>
          )}
        </div>
        {FILTERS.map((f) => (
          <button
            key={f}
            ref={(el) => {
              refs.current[f] = el;
            }}
            type="button"
            role="tab"
            aria-selected={value === f}
            tabIndex={value === f ? 0 : -1}
            onClick={() => onChange(f)}
            className={cn(
              "relative z-10 h-9 rounded-full px-4 text-[14px] transition-colors duration-300",
              value === f ? "text-pill-ink" : "text-ink-2 hover:text-ink",
            )}
          >
            {f}
          </button>
        ))}
      </div>
    </div>
  );
}

function Evidence({ skill }: { skill: Skill }) {
  return (
    <div>
      <p className="eyebrow">Where I used it</p>
      <h3 className="display-sm mt-4">{skill.name}</h3>
      {skill.note && <p className="mt-2 text-[15px] text-ink-3">{skill.note}</p>}
      {skill.used.length ? (
        <ul className="mt-6 divide-y divide-line border-y border-line">
          {skill.used.map((u) => {
            const external = u.href.startsWith("http");
            const Icon = external ? ArrowUpRight : ArrowRight;
            return (
              <li key={u.label}>
                {external ? (
                  <a href={u.href} target="_blank" rel="noopener" className="group flex items-center justify-between py-3.5 text-[15.5px] text-ink">
                    {u.label}
                    <Icon size={16} className="text-ink-3 transition-transform group-hover:translate-x-0.5 group-hover:text-ink" />
                  </a>
                ) : (
                  <Link href={u.href} className="group flex items-center justify-between py-3.5 text-[15.5px] text-ink">
                    {u.label}
                    <Icon size={16} className="text-ink-3 transition-transform group-hover:translate-x-0.5 group-hover:text-ink" />
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="mt-6 text-[15px] text-ink-2">Part of my toolkit, without a public project to point to yet.</p>
      )}
    </div>
  );
}

export function Stack() {
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string>("TypeScript");
  const reduce = useReducedMotion();

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return skills.filter(
      (s) =>
        (filter === "All" || s.category === filter) &&
        (!q || s.name.toLowerCase().includes(q) || s.used.some((u) => u.label.toLowerCase().includes(q)) || s.note?.toLowerCase().includes(q)),
    );
  }, [filter, query]);

  const current = skills.find((s) => s.name === selected) ?? visible[0] ?? skills[0];
  const panel = useRef<HTMLDivElement>(null);

  const pick = (name: string) => {
    setSelected(name);
    // Below the large layout the panel sits under the list: bring it into view.
    if (window.matchMedia("(max-width: 1023px)").matches) {
      requestAnimationFrame(() => panel.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" }));
    }
  };

  return (
    <section id="stack" aria-labelledby="stack-title" className="section">
      <div className="page">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow" data-reveal="fade">Stack</p>
            <h2 id="stack-title" className="display-md mt-5" data-reveal="rise">
              Tools, and where I used them.
            </h2>
          </div>
          <p className="lede md:col-span-5" data-reveal="fade">
            Pick a tool to see the projects and roles behind it, or search for one.
          </p>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]" data-reveal="rise">
          <CategoryTabs value={filter} onChange={setFilter} />
          <VoiceSearch value={query} onChange={setQuery} label="Search the stack" placeholder="Search tools or projects" />
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <LayoutGroup>
              <motion.ul layout={!reduce} className="flex flex-wrap gap-2" aria-label="Tools">
                <AnimatePresence initial={false} mode="popLayout">
                  {visible.map((s) => {
                    const on = current?.name === s.name;
                    return (
                      <motion.li
                        key={s.name}
                        layout={!reduce}
                        initial={reduce ? false : { opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={reduce ? undefined : { opacity: 0, scale: 0.9 }}
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      >
                        <button
                          type="button"
                          aria-pressed={on}
                          onClick={() => pick(s.name)}
                          className={cn(
                            "flex h-11 items-center gap-2 rounded-full border px-4 text-[15px] transition-colors duration-300",
                            on ? "border-transparent bg-pill text-pill-ink" : "border-line bg-elevated text-ink hover:border-line-strong",
                          )}
                        >
                          {s.name}
                          <span className={cn("mono text-[11.5px]", on ? "text-pill-ink/70" : "text-ink-3")}>{s.used.length || "·"}</span>
                        </button>
                      </motion.li>
                    );
                  })}
                </AnimatePresence>
              </motion.ul>
            </LayoutGroup>
            {!visible.length && (
              <p className="mt-2 text-[15px] text-ink-2" role="status">
                Nothing matches “{query}”. Try a language, a framework or a project name.
              </p>
            )}
            <p className="mt-6 text-[13.5px] text-ink-3">The number on each tool is how many projects or roles used it.</p>
          </div>

          <div className="lg:col-span-5">
            <div ref={panel} className="panel scroll-mt-24 p-6 sm:p-8 lg:sticky lg:top-[calc(var(--header-h)+40px)]" aria-live="polite">
              {current && <Evidence skill={current} />}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
