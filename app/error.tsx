"use client";

import Link from "next/link";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-5 px-6 py-28 text-center">
      <h1 className="text-4xl font-extrabold tracking-[-0.03em]">No pudimos cargar esta página</h1>
      <p className="text-[var(--color-muted)]">
        Intenta de nuevo en unos segundos. Si sigue fallando, escríbenos por WhatsApp.
      </p>
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex h-[52px] items-center rounded-full bg-[var(--color-ink)] px-7 font-semibold text-[var(--color-cream)]"
        >
          Reintentar
        </button>
        <Link href="/" className="inline-flex h-[52px] items-center rounded-full px-7 font-semibold text-[var(--color-ink)] hover:bg-[var(--color-lilac)]">
          Ir al inicio
        </Link>
      </div>
    </div>
  );
}
