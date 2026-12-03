import Link from "next/link";

import { ArrowRight, Plus } from "@/components/site/icons";
import { roles, type Role } from "@/content/experience";
import { cn } from "@/lib/utils";

/**
 * Work history for the hero. Each role shows its one-line summary; the
 * highlights open and close with a native <details>, so they work without
 * JavaScript. All start closed, so every employer is visible at a glance.
 */
export function ExperiencePanel({ className, style }: { className?: string; style?: React.CSSProperties }) {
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
      <ol className="mt-5">
        {roles.map((role) => (
          <RoleItem key={role.id} role={role} />
        ))}
      </ol>
    </section>
  );
}

function RoleItem({ role }: { role: Role }) {
  return (
    <li className="grid grid-cols-[20px_minmax(0,1fr)] gap-x-3.5 border-t border-line py-5 last:pb-0 sm:gap-x-4">
      <span aria-hidden className="grid h-[1.6rem] place-items-center">
        {role.current ? <span className="status-dot" /> : <span className="size-[7px] rounded-full border border-ink-3" />}
      </span>
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
          <h3 className="title">{role.org}</h3>
          <p className="mono text-[12px] text-ink-3">
            {role.current && <span className="sr-only">Current role, </span>}
            {role.when}
          </p>
        </div>
        <p className="mt-1 text-[14.5px] text-ink">
          {role.title}
          {role.place && <span className="text-ink-3">, {role.place}</span>}
        </p>
        <p className="mt-2 text-[14.5px] leading-relaxed text-ink-2">{role.summary}</p>

        <details className="xp-more group mt-3">
          <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 rounded-full py-1 pr-2 text-[13.5px] font-medium text-ink outline-offset-2">
            <Plus size={14} className="transition-transform duration-300 ease-[var(--ease)] group-open:rotate-45" />
            Highlights
          </summary>
          <ul className="space-y-2 pt-2 text-[14px] leading-relaxed text-ink-2">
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
        </details>
      </div>
    </li>
  );
}
