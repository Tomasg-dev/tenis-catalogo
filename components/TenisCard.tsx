import Link from "next/link";
import TenisImage from "./TenisImage";
import AddToCartButton from "./AddToCartButton";
import type { Tenis } from "@/lib/types";
import { CATEGORIA_LABELS, formatPrice } from "@/lib/format";
import { tenisToCartItem } from "@/lib/cart-items";
import { etiquetaColor, TINTES_TARJETA } from "@/lib/colores-tenis";

export default function TenisCard({
  tenis,
  index,
  sizes,
}: {
  tenis: Tenis;
  index: number;
  sizes?: string;
}) {
  const tinte = TINTES_TARJETA[index % TINTES_TARJETA.length];

  return (
    <article
      className="group relative flex flex-col gap-3 rounded-[28px] p-3 transition-transform duration-300 hover:-translate-y-1 sm:p-4"
      style={{ background: tinte }}
    >
      <Link href={`/tenis/${tenis.slug}`} className="block">
        <TenisImage imagenUrl={tenis.imagenUrl} nombre={tenis.nombre} sizes={sizes} />
      </Link>
      <span className="absolute left-5 top-5 rounded-full bg-[var(--color-surface)]/80 px-2.5 py-1 text-xs font-semibold text-[var(--color-ink)] sm:left-6 sm:top-6">
        {CATEGORIA_LABELS[tenis.categoria]}
      </span>
      <div className="flex flex-1 flex-col gap-2 px-1">
        <Link href={`/tenis/${tenis.slug}`} className="block">
          <h3 className="line-clamp-2 text-base font-extrabold leading-snug tracking-[-0.01em] text-[var(--color-ink)] sm:text-lg">
            {tenis.nombre}
          </h3>
          {tenis.color && (
            <p className="mt-0.5 text-sm text-[var(--color-muted)]">{etiquetaColor(tenis.color)}</p>
          )}
        </Link>
        <div className="mt-auto flex items-center justify-between gap-2 pt-1">
          <span className="rounded-full bg-[var(--color-ink)] px-3 py-1.5 text-sm font-semibold text-[var(--color-cream)]">
            {formatPrice(tenis.precio)}
          </span>
          <AddToCartButton item={tenisToCartItem(tenis)} variant="compact" />
        </div>
      </div>
    </article>
  );
}
