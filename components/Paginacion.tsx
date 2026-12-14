import Link from "next/link";

interface PaginacionProps {
  page: number;
  totalPages: number;
  hrefForPage: (page: number) => string;
}

function getPageItems(page: number, totalPages: number): (number | "ellipsis")[] {
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);

  const start = Math.max(2, page - 1);
  const end = Math.min(totalPages - 1, page + 1);

  const items: (number | "ellipsis")[] = [1];
  if (start > 2) items.push("ellipsis");
  for (let i = start; i <= end; i++) items.push(i);
  if (end < totalPages - 1) items.push("ellipsis");
  items.push(totalPages);
  return items;
}

const NAV_ACTIVO =
  "rounded-full px-4 py-2.5 font-semibold text-[var(--color-ink)] hover:bg-[var(--color-lilac)]";
const NAV_INACTIVO = "px-4 py-2.5 text-[var(--color-muted)]/50";

export default function Paginacion({ page, totalPages, hrefForPage }: PaginacionProps) {
  if (totalPages <= 1) return null;

  return (
    <nav aria-label="Páginas" className="flex items-center justify-center gap-1 py-12 text-[15px]">
      {page > 1 ? (
        <Link href={hrefForPage(page - 1)} className={NAV_ACTIVO}>
          ← Anterior
        </Link>
      ) : (
        <span className={NAV_INACTIVO}>← Anterior</span>
      )}

      <div className="mx-1 flex items-center gap-1">
        {getPageItems(page, totalPages).map((item, i) =>
          item === "ellipsis" ? (
            <span key={`e-${i}`} className="px-1 text-[var(--color-muted)]">
              …
            </span>
          ) : (
            <Link
              key={item}
              href={hrefForPage(item)}
              aria-current={item === page ? "page" : undefined}
              className={`flex h-11 min-w-11 items-center justify-center rounded-full px-3 font-semibold transition-colors ${
                item === page
                  ? "bg-[var(--color-ink)] text-[var(--color-cream)]"
                  : "text-[var(--color-ink)] hover:bg-[var(--color-lilac)]"
              }`}
            >
              {item}
            </Link>
          )
        )}
      </div>

      {page < totalPages ? (
        <Link href={hrefForPage(page + 1)} className={NAV_ACTIVO}>
          Siguiente →
        </Link>
      ) : (
        <span className={NAV_INACTIVO}>Siguiente →</span>
      )}
    </nav>
  );
}
