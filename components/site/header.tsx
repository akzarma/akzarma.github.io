"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import { Calendar, Close, Menu, Mail } from "@/components/site/icons";
import { ThemeSwitch } from "@/components/site/theme-switch";
import { Mark } from "@/components/site/mark";
import { nav } from "@/components/site/nav";
import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";


export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    let settle: number | undefined;
    const onScroll = () => {
      window.clearTimeout(settle);
      if (window.scrollY > 8) setScrolled(true);
      // Back at the top, wait until scrolling (and the bounce) has settled:
      // iOS Safari drops a status-bar colour change made mid-bounce.
      else settle = window.setTimeout(() => setScrolled(window.scrollY > 8), 150);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(settle);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Close the menu after navigating.
  useEffect(() => {
    dialog.current?.close();
  }, [pathname]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[100] focus:rounded-full focus:bg-pill focus:px-4 focus:py-2 focus:text-sm focus:text-pill-ink"
      >
        Skip to content
      </a>
      <header
        data-scrolled={scrolled || undefined}
        className={cn(
          "sticky top-0 z-50 h-[var(--header-h)] border-b transition-[background-color,border-color,backdrop-filter] duration-500 max-sm:transition-none",
          // Solid and instant on phones, in step with the status-bar strip Safari paints above it.
          scrolled
            ? "border-line bg-paper sm:bg-[color-mix(in_oklab,var(--paper)_74%,transparent)] sm:backdrop-blur-xl sm:backdrop-saturate-150"
            : "border-transparent bg-transparent",
        )}
      >
        <span aria-hidden className="chrome-band" />
        <div className="page flex h-full items-center justify-between gap-6">
          <Link href="/" className="group flex items-center gap-2.5 rounded-full text-ink" aria-label={`${profile.name}, home`}>
            <Mark className="transition-transform duration-500 group-hover:rotate-[60deg]" />
            <span className="font-display text-[15px] font-medium tracking-[-0.01em]">{profile.name}</span>
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="rounded-full px-3 py-2 text-[14px] text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5">
            <AnimatedThemeToggler className="max-sm:hidden" />
            <a
              href={profile.booking}
              target="_blank"
              rel="noopener"
              className="btn btn-primary btn-sm ml-1 max-sm:px-3.5"
              aria-label="Book a call: 30 minutes with Akshay, opens Google Calendar"
              title="Book a 30-minute call (Google Calendar)"
            >
              <Calendar size={15} />
              <span className="sm:hidden">Book</span>
              <span className="max-sm:hidden">Book a call</span>
            </a>
            <button
              type="button"
              className="grid size-10 place-items-center rounded-full text-ink hover:bg-surface-2 lg:hidden"
              aria-haspopup="dialog"
              aria-controls="site-menu"
              onClick={() => dialog.current?.showModal()}
            >
              <Menu size={20} />
              <span className="sr-only">Open menu</span>
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={dialog}
        id="site-menu"
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none bg-paper p-0 text-ink backdrop:bg-black/30 open:flex open:flex-col"
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) dialog.current?.close();
        }}
      >
        <div className="page flex h-[var(--header-h)] shrink-0 items-center justify-between">
          <span className="flex items-center gap-2.5">
            <Mark />
            <span className="font-display text-[15px] font-medium">{profile.name}</span>
          </span>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full hover:bg-surface-2"
            onClick={() => dialog.current?.close()}
            autoFocus
          >
            <Close size={20} />
            <span className="sr-only">Close menu</span>
          </button>
        </div>
        <nav aria-label="Menu" className="page flex-1 overflow-y-auto pb-10 pt-6">
          <ul className="space-y-1">
            {nav.map((item, i) => (
              <li key={item.href} style={{ ["--i" as string]: i }}>
                <Link href={item.href} className="display-sm block py-2">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-line pt-8">
            <a href={profile.booking} target="_blank" rel="noopener" className="btn btn-primary">
              <Calendar size={16} />
              Book a 30-minute call
            </a>
            <a href={`mailto:${profile.email}`} className="btn btn-secondary">
              <Mail size={16} />
              {profile.email}
            </a>
          </div>
          <div className="mt-8">
            <ThemeSwitch />
          </div>
        </nav>
      </dialog>
    </>
  );
}
