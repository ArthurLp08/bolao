"use client";

import { MoonIcon, SunIcon } from "./Icons";

export default function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const isDark =
      root.classList.contains("dark") ||
      (!root.classList.contains("light") &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);
    const nextDark = !isDark;

    root.classList.remove("light", "dark");
    root.classList.add(nextDark ? "dark" : "light");
    try {
      localStorage.setItem("placar-theme", nextDark ? "dark" : "light");
    } catch {
      return;
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Alternar tema"
      title="Alternar tema"
      className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-transparent text-muted transition-colors duration-150 hover:border-line hover:bg-hover hover:text-ink"
    >
      <SunIcon className="theme-icon-sun" />
      <MoonIcon className="theme-icon-moon" />
    </button>
  );
}
