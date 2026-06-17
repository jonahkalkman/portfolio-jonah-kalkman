"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { useState } from "react";

type Theme = "light" | "dark";

const THEME_KEY = "theme";

function readTheme(): Theme {
  const stored = localStorage.getItem(THEME_KEY);
  if (stored === "dark" || stored === "light") return stored;
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  localStorage.setItem(THEME_KEY, theme);
}

export default function ColorModeSwitch() {
  const [theme, setTheme] = useState<Theme>(() =>
    typeof window === "undefined" ? "light" : readTheme(),
  );

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    applyTheme(next);
    setTheme(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle color mode"
      className="text-foreground hover:opacity-50 transition-opacity duration-300 hover:cursor-pointer"
    >
      {theme === "dark" ? (
        <SunIcon className="size-6" aria-hidden />
      ) : (
        <MoonIcon className="size-6" aria-hidden />
      )}
    </button>
  );
}
