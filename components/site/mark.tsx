import { cn } from "@/lib/utils";

/** The site mark: a small gradient orb in the palette of the hero orbs. */
export function Mark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("relative inline-block size-[22px] rounded-full", className)}
      style={{
        background:
          "radial-gradient(circle at 32% 28%, #fff 0 8%, transparent 32%), conic-gradient(from 210deg, var(--orb-1), var(--orb-2), var(--orb-4), var(--orb-3), var(--orb-1))",
        boxShadow: "inset 0 0 0 1px rgb(0 0 0 / 0.06), 0 1px 3px rgb(0 0 0 / 0.12)",
      }}
    />
  );
}
