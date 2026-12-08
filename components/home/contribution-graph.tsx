"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import type { ContributionDay } from "@/lib/github";
import { cn } from "@/lib/utils";

const nf = new Intl.NumberFormat("en-GB");
const dayFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const monthFmt = new Intl.DateTimeFormat("en-GB", { month: "short", timeZone: "UTC" });
const monthYearFmt = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });

const DAY = 86_400_000;
const utc = (date: string) => new Date(`${date}T00:00:00Z`);
const describe = (d: ContributionDay) =>
  `${d.count === 0 ? "No" : nf.format(d.count)} contribution${d.count === 1 ? "" : "s"} on ${dayFmt.format(utc(d.date))}`;

/** Weeks run down the columns from Sunday, as on GitHub. */
function layout(days: ContributionDay[]) {
  const first = utc(days[0].date);
  const offset = first.getUTCDay();
  const cells = days.map((d) => {
    const i = Math.round((utc(d.date).getTime() - first.getTime()) / DAY) + offset;
    return { ...d, col: Math.floor(i / 7), row: i % 7 };
  });
  const weeks = cells[cells.length - 1].col + 1;

  // A month label sits over the first week that starts in that month, if there is room for it.
  const months: { col: number; label: string }[] = [];
  let prev = -1;
  for (const c of cells) {
    const m = utc(c.date).getUTCMonth();
    if (c.row !== 0 && c !== cells[0]) continue;
    if (m === prev) continue;
    prev = m;
    const last = months[months.length - 1];
    if (c.col > weeks - 3 || (last && c.col - last.col < 3)) continue;
    months.push({ col: c.col, label: monthFmt.format(utc(c.date)) });
  }

  const byMonth = new Map<string, number>();
  for (const d of days) byMonth.set(d.date.slice(0, 7), (byMonth.get(d.date.slice(0, 7)) ?? 0) + d.count);

  return { cells, weeks, months, byMonth: [...byMonth] };
}

export function ContributionGraph({ days, note }: { days: ContributionDay[]; note?: React.ReactNode }) {
  const { cells, weeks, months, byMonth } = useMemo(() => layout(days), [days]);
  const wrap = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const [tip, setTip] = useState<{ text: string; x: number; y: number; align: "left" | "center" | "right" } | null>(null);

  // On narrow screens the graph scrolls sideways; start at the latest weeks.
  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, []);

  function show(target: EventTarget) {
    const i = (target as HTMLElement).dataset?.i;
    if (i === undefined || !wrap.current) return setTip(null);
    const box = (target as HTMLElement).getBoundingClientRect();
    const outer = wrap.current.getBoundingClientRect();
    const x = box.left + box.width / 2 - outer.left;
    // Near either edge the tooltip grows inwards, so it is never cut off.
    const align = x < 110 ? "left" : x > outer.width - 110 ? "right" : "center";
    setTip({ text: describe(cells[Number(i)]), x, y: box.top - outer.top, align });
  }

  return (
    <div ref={wrap} className="relative">
      <div
        ref={scroller}
        tabIndex={0}
        role="region"
        aria-label="Contribution graph"
        className="-mx-1 overflow-x-auto overscroll-x-contain px-1 pb-2 pt-1"
        onScroll={() => setTip(null)}
      >
        <div
          aria-hidden
          className="grid gap-[3px]"
          style={{
            gridTemplateColumns: `1.75rem repeat(${weeks}, minmax(10px, 1fr))`,
            minWidth: `calc(1.75rem + ${weeks} * 13px)`,
          }}
          onPointerOver={(e) => show(e.target)}
          onPointerLeave={() => setTip(null)}
        >
          {months.map((m) => (
            <span key={m.col} className="pb-1 text-[11.5px] leading-none text-ink-3" style={{ gridColumn: `${m.col + 2} / span 3`, gridRow: 1 }}>
              {m.label}
            </span>
          ))}
          {["Mon", "Wed", "Fri"].map((d, i) => (
            <span key={d} className="self-center text-[11px] leading-none text-ink-3" style={{ gridColumn: 1, gridRow: i * 2 + 3 }}>
              {d}
            </span>
          ))}
          {cells.map((c, i) => (
            <span key={c.date} data-i={i} data-level={c.level} className="heat-cell" style={{ gridColumn: c.col + 2, gridRow: c.row + 2 }} />
          ))}
        </div>
      </div>

      {tip && (
        <span
          role="tooltip"
          className={cn(
            "pointer-events-none absolute z-10 -translate-y-full whitespace-nowrap rounded-md bg-ink px-2 py-1 text-[12px] text-paper shadow-[var(--shadow-2)]",
            tip.align === "center" && "-translate-x-1/2",
            tip.align === "right" && "-translate-x-full",
          )}
          style={{ left: tip.x + (tip.align === "left" ? -10 : tip.align === "right" ? 10 : 0), top: tip.y - 6 }}
        >
          {tip.text}
        </span>
      )}

      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-[12px] text-ink-3">
        <p>{note}</p>
        <div aria-hidden className="flex items-center gap-1.5 text-[11.5px]">
          <span className="mr-1">Less</span>
          {[0, 1, 2, 3, 4].map((l) => (
            <span key={l} data-level={l} className="heat-cell size-[11px]" />
          ))}
          <span className="ml-1">More</span>
        </div>
      </div>

      <table className="sr-only">
        <caption>Contributions by month</caption>
        <thead>
          <tr>
            <th scope="col">Month</th>
            <th scope="col">Contributions</th>
          </tr>
        </thead>
        <tbody>
          {byMonth.map(([ym, n]) => (
            <tr key={ym}>
              <th scope="row">{monthYearFmt.format(utc(`${ym}-01`))}</th>
              <td>{nf.format(n)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
