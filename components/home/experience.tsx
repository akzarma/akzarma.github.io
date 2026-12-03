"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useState, type CSSProperties } from "react";

import { ArrowRight, Plus } from "@/components/site/icons";
import { places, roles, type Role } from "@/content/experience";
import { cn } from "@/lib/utils";

const Globe = dynamic(() => import("@/components/fx/globe").then((m) => m.Globe), {
  ssr: false,
  loading: () => <div className="aspect-square w-full" />,
});

const allPlaces = Object.values(places);

/**
 * Work history for the hero, around the globe. Pointing at a role (or
 * focusing it) turns the globe to where that work happened. Each role's
 * highlights open with a native <details>, so they work without JavaScript.
 */
export function ExperiencePanel({ className, style }: { className?: string; style?: CSSProperties }) {
  const [active, setActive] = useState<string | null>(null);
  const role = roles.find((r) => r.id === active) ?? null;

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className={cn(
        "rounded-[24px] border border-line bg-[color-mix(in_oklab,var(--elevated)_84%,transparent)] p-5 shadow-[var(--shadow-2)] backdrop-blur-xl sm:rounded-[28px] sm:p-7",
        className,
      )}
      style={style}
    >
      <div className="flex items-center justify-between gap-4">
        <h2 id="experience-title" className="eyebrow">
          Experience
        </h2>
        <p className="mono text-[12px] text-ink-3">2019 – now</p>
      </div>

      <div className="mt-4 rounded-[18px] bg-surface px-4 pb-4 pt-2">
        <div className="mx-auto w-full max-w-[260px] sm:max-w-[290px]">
          <Globe places={allPlaces} focus={role?.place ?? null} />
        </div>
        <p className="mx-auto -mt-2 min-h-[2.6em] max-w-[24rem] text-center text-[13px] leading-snug text-ink-3" aria-live="polite">
          {role ? (
            <>
              <span className="text-ink">{role.place?.name ?? role.org}</span>, {role.when}
            </>
          ) : (
            "Pune and San Francisco, where this work happened, and Jaipur, whose buses I track."
          )}
        </p>
      </div>

      <ol className="mt-3" onPointerLeave={() => setActive(null)}>
        {roles.map((r) => (
          <RoleItem key={r.id} role={r} onActive={() => setActive(r.id)} />
        ))}
      </ol>
    </section>
  );
}

function RoleItem({ role, onActive }: { role: Role; onActive: () => void }) {
  return (
    <li className="border-t border-line" onPointerEnter={onActive} onFocusCapture={onActive}>
      <details className="xp-more group">
        <summary className="grid cursor-pointer list-none grid-cols-[20px_minmax(0,1fr)_auto] items-start gap-x-3 rounded-xl py-3.5 outline-offset-2 sm:gap-x-3.5">
          <span aria-hidden className="grid h-[1.6rem] place-items-center">
            {role.current ? <span className="status-dot" /> : <span className="size-[7px] rounded-full border border-ink-3" />}
          </span>
          <span className="min-w-0">
            <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
              <span className="title">{role.org}</span>
              <span className="mono text-[12px] text-ink-3">
                {role.current && <span className="sr-only">Current role, </span>}
                {role.when}
              </span>
            </span>
            <span className="mt-0.5 block text-[14px] text-ink-2">
              {role.title}
              {role.place && <span className="text-ink-3">, {role.place.name}</span>}
            </span>
          </span>
          <Plus size={16} aria-hidden className="mt-1.5 text-ink-3 transition-transform duration-300 ease-[var(--ease)] group-open:rotate-45" />
        </summary>
        <div className="pb-5 pl-[32px] sm:pl-[34px]">
          <p className="text-[14.5px] leading-relaxed text-ink">{role.summary}</p>
          <ul className="mt-3 space-y-2 text-[14px] leading-relaxed text-ink-2">
            {role.points.map((pt) => (
              <li key={pt} className="relative pl-4 before:absolute before:left-0 before:top-[0.78em] before:h-px before:w-2 before:bg-ink-3">
                {pt}
              </li>
            ))}
          </ul>
          {role.links && (
            <div className="flex flex-wrap gap-x-5 gap-y-2 pt-4">
              {role.links.map((l) => (
                <Link key={l.href} href={l.href} className="link-arrow text-[14px]">
                  {l.label}
                  <ArrowRight size={14} />
                </Link>
              ))}
            </div>
          )}
        </div>
      </details>
    </li>
  );
}
