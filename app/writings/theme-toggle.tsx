"use client";

import { useSyncExternalStore } from "react";

const STORAGE_KEY = "anqi-reading-theme";
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

function getSnapshot() {
  return document.documentElement.dataset.wrTheme === "dark";
}

function getServerSnapshot() {
  return false;
}

export function ReadingThemeToggle() {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function toggleTheme() {
    const nextIsDark = !isDark;
    document.documentElement.dataset.wrTheme = nextIsDark ? "dark" : "light";
    listeners.forEach((listener) => listener());
    try {
      window.localStorage.setItem(STORAGE_KEY, nextIsDark ? "dark" : "light");
    } catch {
      // The toggle still works when storage is unavailable.
    }
  }

  return (
    <button
      type="button"
      className="wr-theme-toggle"
      role="switch"
      aria-label="Dark reading mode"
      aria-checked={isDark}
      title="Toggle light/dark mode"
      onClick={toggleTheme}
    >
      <svg className="wr-theme-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <g className="wr-theme-sun" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M6.35 17.65l-1.42 1.42M19.07 4.93l-1.42 1.42" />
        </g>
        <path
          className="wr-theme-moon"
          d="M20.985 12.486A9 9 0 0 1 11.514 3.015a9 9 0 1 0 9.47 9.47Z"
          fill="currentColor"
        />
      </svg>
    </button>
  );
}
