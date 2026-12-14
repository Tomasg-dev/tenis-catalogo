"use client";

import { useSyncExternalStore } from "react";
import { TEMA_EVENTO, TEMA_STORAGE_KEY, type Tema } from "@/lib/tema";

function leerTema(): Tema {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function suscribirse(callback: () => void) {
  window.addEventListener(TEMA_EVENTO, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(TEMA_EVENTO, callback);
    window.removeEventListener("storage", callback);
  };
}

export default function ThemeToggle() {
  const tema = useSyncExternalStore(suscribirse, leerTema, () => "light" as Tema);
  const oscuro = tema === "dark";

  function alternar() {
    const siguiente: Tema = oscuro ? "light" : "dark";
    if (siguiente === "dark") document.documentElement.dataset.theme = "dark";
    else delete document.documentElement.dataset.theme;
    try {
      localStorage.setItem(TEMA_STORAGE_KEY, siguiente);
    } catch {
      // Sin localStorage el cambio dura solo esta visita.
    }
    window.dispatchEvent(new Event(TEMA_EVENTO));
  }

  return (
    <button
      type="button"
      onClick={alternar}
      aria-label={oscuro ? "Cambiar a tema claro" : "Cambiar a tema oscuro"}
      aria-pressed={oscuro}
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-lilac)] text-[var(--color-ink)] transition-colors hover:bg-[var(--color-line)]"
    >
      {oscuro ? (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
        </svg>
      )}
    </button>
  );
}
