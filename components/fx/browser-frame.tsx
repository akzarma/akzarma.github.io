import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * A quiet browser window for screenshots and live previews. Chrome drawn in
 * CSS (no image), so it takes the site's theme. Inspired by Magic UI's Safari
 * mockup, simplified to the parts that matter at small sizes.
 */
export function BrowserFrame({ url, children, className }: { url?: string; children: ReactNode; className?: string }) {
  return (
    <div
      className={cn("overflow-hidden rounded-[14px] border border-line bg-elevated", className)}
      style={{ boxShadow: "var(--frame-shadow)" }}
    >
      <div className="flex h-9 items-center gap-3 border-b border-line bg-surface px-3.5">
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-surface-3" />
          <span className="size-2.5 rounded-full bg-surface-3" />
          <span className="size-2.5 rounded-full bg-surface-3" />
        </div>
        {url && (
          <div className="mx-auto flex h-6 min-w-0 max-w-[60%] flex-1 items-center justify-center rounded-md bg-surface-2 px-3">
            <span className="mono truncate text-[11px] text-ink-3">{url}</span>
          </div>
        )}
        <div className="w-[46px]" aria-hidden />
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
