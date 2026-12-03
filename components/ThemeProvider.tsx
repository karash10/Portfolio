"use client";

import { createContext, useContext, useCallback, useSyncExternalStore } from "react";

type Theme = "dark" | "light";

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark",
  toggleTheme: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

/*
  The <html> class is the single source of truth (set before first paint by
  the inline script in layout.tsx). We subscribe to it with a MutationObserver
  so React state can never drift from the DOM, and the server snapshot is
  "dark" to match the server-rendered markup (no hydration mismatch).
*/
function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function getSnapshot(): Theme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function getServerSnapshot(): Theme {
  return "dark";
}

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggleTheme = useCallback(() => {
    const next: Theme = getSnapshot() === "dark" ? "light" : "dark";

    // Enable the transition class for smooth switching
    document.documentElement.classList.add("theme-transition");

    if (next === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    // Belt-and-suspenders: set background directly to defeat any CSS specificity issues
    const bg = next === "dark" ? "#000000" : "#f8fafc";
    document.documentElement.style.backgroundColor = bg;
    document.body.style.backgroundColor = bg;

    try {
      localStorage.setItem("theme", next);
    } catch {
      // storage unavailable (private mode) — theme still applies for this session
    }

    // Remove the transition class after animation completes to avoid
    // interfering with other transitions (e.g. hover effects)
    setTimeout(() => {
      document.documentElement.classList.remove("theme-transition");
    }, 450); // Matches 400ms transition + 50ms buffer
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
