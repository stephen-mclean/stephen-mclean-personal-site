"use client";

import { motion } from "motion/react";
import { useSyncExternalStore } from "react";

type Theme = "system" | "light" | "dark";

const OPTIONS: { value: Theme; label: string }[] = [
  { value: "system", label: "Auto" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

const STORAGE_KEY = "theme";
const CHANGE_EVENT = "themechange";

function readStored(): Theme {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === "light" || stored === "dark" ? stored : "system";
  } catch {
    return "system";
  }
}

function apply(theme: Theme) {
  const root = document.documentElement;
  if (theme === "system") delete root.dataset.theme;
  else root.dataset.theme = theme;
}

function setTheme(theme: Theme) {
  apply(theme);
  try {
    if (theme === "system") localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Storage can be unavailable (private mode); the choice still applies to this visit.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange: () => void) {
  // Keep other open tabs in step with a change made here.
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    apply(readStored());
    onChange();
  };
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onStorage);
  };
}

function getTheme(): Theme {
  const theme = document.documentElement.dataset.theme;
  return theme === "light" || theme === "dark" ? theme : "system";
}

const subscribeNever = () => () => {};

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getTheme, () => "system" as const);
  // The indicator waits for hydration so it doesn't slide from "Auto" to a saved choice on load.
  const hydrated = useSyncExternalStore(subscribeNever, () => true, () => false);

  return (
    <div role="group" aria-label="Colour theme" className="-mr-2.5 flex">
      {OPTIONS.map((option) => {
        const selected = hydrated && theme === option.value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={selected}
            onClick={() => setTheme(option.value)}
            className={`relative flex min-h-11 items-center px-2.5 font-mono text-xs uppercase tracking-[0.12em] transition-colors duration-300 ${
              selected ? "text-ink" : "text-faint hover:text-ink"
            }`}
          >
            {option.label}
            {selected && (
              <motion.span
                layoutId="theme-indicator"
                aria-hidden="true"
                className="absolute inset-x-2.5 bottom-2.5 h-px bg-ink"
                transition={{ type: "spring", stiffness: 420, damping: 38 }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
