"use client";

import { useEffect, useState } from "react";

type Theme = "dark" | "light";

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    sessionStorage.setItem("theme", theme);
  } catch {}
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "light" ? "#ffffff" : "#061423");
  window.dispatchEvent(new Event("themechange"));
}

const Sun = () => (
  <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);
const Moon = () => (
  <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
  </svg>
);

/**
 * variant "icon": one button that flips the theme (desktop header).
 * variant "segmented": Dark / Light choice (mobile menu).
 * Which option looks active is driven by CSS on html[data-theme], so there is no flash before hydration.
 */
export default function ThemeToggle({ variant = "icon" }: { variant?: "icon" | "segmented" }) {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const sync = () => setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
    sync();
    window.addEventListener("themechange", sync);
    return () => window.removeEventListener("themechange", sync);
  }, []);

  if (variant === "segmented") {
    return (
      <div className="theme-segmented" role="group" aria-label="Colour theme">
        <span className="theme-segmented-label">Theme</span>
        <button type="button" className="theme-option theme-option-dark" aria-pressed={theme === "dark"} onClick={() => applyTheme("dark")}>
          <Moon /> Dark
        </button>
        <button type="button" className="theme-option theme-option-light" aria-pressed={theme === "light"} onClick={() => applyTheme("light")}>
          <Sun /> Light
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
      title="Change theme"
      onClick={() => applyTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light")}
    >
      <span className="show-dark"><Sun /></span>
      <span className="show-light"><Moon /></span>
    </button>
  );
}
