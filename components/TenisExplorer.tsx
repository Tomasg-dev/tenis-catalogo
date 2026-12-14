"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { OrdenTenis } from "@/lib/tenis";
import { CATEGORIA_LABELS } from "@/lib/format";
import { COLORES_TENIS, MUESTRA_COLOR, etiquetaColor } from "@/lib/colores-tenis";

const CATEGORIAS = ["todos", "hombre", "mujer", "unisex"] as const;

const CHEVRON =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='none' stroke='%238a80a3' stroke-width='2' stroke-linecap='round'%3E%3Cpath d='M5 7.5 10 12.5 15 7.5'/%3E%3C/svg%3E\")";

export default function TenisExplorer() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const categoria = searchParams.get("categoria") ?? "todos";
  const color = searchParams.get("color") ?? "";
  const orden = (searchParams.get("orden") as OrdenTenis) ?? "destacados";
  const q = searchParams.get("q") ?? "";

  function pushParams(updates: Record<string, string | null>) {
    const params = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(updates)) {
      if (!value || value === "todos" || value === "destacados") params.delete(key);
      else params.set(key, value);
    }
    params.delete("page");
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Categoría">
          {CATEGORIAS.map((c) => {
            const activo = categoria === c;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={activo}
                onClick={() => pushParams({ categoria: c })}
                className={`h-11 rounded-full px-5 text-[15px] font-semibold transition-colors ${
                  activo
                    ? "bg-[var(--color-ink)] text-[var(--color-cream)]"
                    : "bg-[var(--color-surface)] text-[var(--color-ink)] ring-1 ring-[var(--color-line)] hover:bg-[var(--color-lilac)]"
                }`}
              >
                {c === "todos" ? "Todos" : CATEGORIA_LABELS[c]}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <form
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              const fd = new FormData(e.currentTarget);
              pushParams({ q: String(fd.get("q") ?? "").trim() });
            }}
            className="flex h-11 items-center gap-2 rounded-full bg-[var(--color-lilac)] px-4 text-[var(--color-muted)] focus-within:ring-2 focus-within:ring-[var(--color-ink)]/20"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-4-4" />
            </svg>
            <label htmlFor="buscar-tenis" className="sr-only">
              Buscar por nombre
            </label>
            <input
              id="buscar-tenis"
              key={q}
              type="search"
              name="q"
              defaultValue={q}
              placeholder="Busca un modelo…"
              className="min-w-0 flex-1 bg-transparent text-[15px] text-[var(--color-ink)] outline-none placeholder:text-[var(--color-muted)] sm:w-48"
            />
          </form>
          <label htmlFor="orden-tenis" className="sr-only">
            Ordenar
          </label>
          <select
            id="orden-tenis"
            value={orden}
            onChange={(e) => pushParams({ orden: e.target.value })}
            className="h-11 appearance-none rounded-full bg-[var(--color-surface)] bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pl-5 pr-10 text-[15px] font-semibold text-[var(--color-ink)] outline-none ring-1 ring-[var(--color-line)] focus:ring-2 focus:ring-[var(--color-ink)]/30"
            style={{ backgroundImage: CHEVRON }}
          >
            <option value="destacados">Destacados</option>
            <option value="precio-asc">Precio: menor a mayor</option>
            <option value="precio-desc">Precio: mayor a menor</option>
          </select>
        </div>
      </div>

      <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Color">
        {COLORES_TENIS.map((c) => {
          const activo = color === c;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={activo}
              onClick={() => pushParams({ color: activo ? null : c })}
              className={`flex h-11 shrink-0 items-center gap-2 rounded-full pl-1.5 pr-4 text-sm font-semibold transition-colors ${
                activo
                  ? "bg-[var(--color-ink)] text-[var(--color-cream)]"
                  : "bg-[var(--color-surface)] text-[var(--color-ink)] ring-1 ring-[var(--color-line)] hover:bg-[var(--color-lilac)]"
              }`}
            >
              <span
                aria-hidden="true"
                className="h-8 w-8 rounded-full ring-1 ring-[var(--color-muted)]/40"
                style={{ background: MUESTRA_COLOR[c] }}
              />
              {etiquetaColor(c)}
            </button>
          );
        })}
      </div>
    </div>
  );
}
