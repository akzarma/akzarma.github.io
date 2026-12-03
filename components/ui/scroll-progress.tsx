"use client"

// Magic UI Scroll Progress (MIT, https://magicui.design), using the orb palette
// and sitting just under the sticky header.

import { motion, useScroll, type MotionProps } from "motion/react"

import { cn } from "@/lib/utils"

interface ScrollProgressProps extends Omit<
  React.HTMLAttributes<HTMLElement>,
  keyof MotionProps
> {
  ref?: React.Ref<HTMLDivElement>
}

export function ScrollProgress({
  className,
  ref,
  ...props
}: ScrollProgressProps) {
  const { scrollYProgress } = useScroll()

  return (
    <motion.div
      ref={ref}
      className={cn(
        "fixed inset-x-0 top-[var(--header-h)] z-40 h-[2px] origin-left bg-linear-to-r from-[var(--orb-1)] via-[var(--orb-2)] to-[var(--orb-3)]",
        className
      )}
      style={{
        scaleX: scrollYProgress,
      }}
      {...props}
    />
  )
}
