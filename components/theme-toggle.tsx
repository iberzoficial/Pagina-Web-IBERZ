"use client";

import { useSyncExternalStore } from "react";
import { FaMoon, FaSun } from "react-icons/fa";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["class"] });
  return () => observer.disconnect();
}

export default function ThemeToggle() {
  // null en el servidor: el icono queda oculto hasta conocer el tema real.
  const isDark = useSyncExternalStore<boolean | null>(
    subscribe,
    () => document.documentElement.classList.contains("dark"),
    () => null,
  );

  function toggleTheme() {
    const next = !isDark;
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      /* silencio si localStorage no está disponible */
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-rule text-ink transition-colors hover:bg-paper-2"
    >
      {isDark === null ? (
        <FaMoon className="opacity-0" aria-hidden />
      ) : isDark ? (
        <FaSun aria-hidden />
      ) : (
        <FaMoon aria-hidden />
      )}
    </button>
  );
}
