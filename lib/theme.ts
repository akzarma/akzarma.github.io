"use client";

import { useSyncExternalStore } from "react";
import { PAPER, THEME_KEY as KEY } from "./theme-script";

export type ThemePreference = "system" | "light" | "dark";
export type Theme = "light" | "dark";

const EVENT = "akz:themechange";

function systemTheme(): Theme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function getPreference(): ThemePreference {
  try {
    const saved = localStorage.getItem(KEY);
    return saved === "light" || saved === "dark" ? saved : "system";
  } catch {
    return "system";
  }
}

export function resolveTheme(pref: ThemePreference = getPreference()): Theme {
  return pref === "system" ? systemTheme() : pref;
}

export function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", PAPER[theme]);
}

export function setPreference(pref: ThemePreference) {
  try {
    if (pref === "system") localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, pref);
  } catch {
    // Storage can be unavailable (private mode); the choice still applies now.
  }
  applyTheme(resolveTheme(pref));
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(onChange: () => void) {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const onSystem = () => {
    if (getPreference() === "system") applyTheme(systemTheme());
    onChange();
  };
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    applyTheme(resolveTheme());
    onChange();
  };
  media.addEventListener("change", onSystem);
  window.addEventListener("storage", onStorage);
  window.addEventListener(EVENT, onChange);
  return () => {
    media.removeEventListener("change", onSystem);
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(EVENT, onChange);
  };
}

const snapshot = () => `${getPreference()}:${document.documentElement.dataset.theme ?? resolveTheme()}`;
const serverSnapshot = () => "system:light";

/** Current preference and resolved theme. Server render assumes light; CSS
 *  (not this hook) decides what is visible, so there is no hydration flash. */
export function useTheme() {
  const value = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  const [preference, theme] = value.split(":") as [ThemePreference, Theme];
  return { preference, theme, setPreference };
}

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
