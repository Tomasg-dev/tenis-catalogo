"use client";

import { useCart } from "@/lib/cart-context";

export default function CartButton() {
  const { itemCount, isHydrated, openCart } = useCart();
  const count = isHydrated ? itemCount : 0;

  return (
    <button
      type="button"
      onClick={openCart}
      aria-label={`Ver pedido${count > 0 ? ` (${count} pares)` : ""}`}
      className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--color-ink)] px-5 text-[15px] font-semibold text-[var(--color-cream)] transition-transform hover:-translate-y-0.5"
    >
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 8h14l-1.2 11.1a2 2 0 0 1-2 1.9H8.2a2 2 0 0 1-2-1.9L5 8Z" />
        <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
      </svg>
      <span>Pedido</span>
      {count > 0 && (
        <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-[var(--color-accent)] px-1.5 text-xs font-bold text-[var(--color-on-accent)]">
          {count}
        </span>
      )}
    </button>
  );
}
