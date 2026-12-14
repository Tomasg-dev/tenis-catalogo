"use client";

import { useCart } from "@/lib/cart-context";
import type { CartItem } from "@/lib/types";

interface AddToCartButtonProps {
  item: CartItem;
  variant?: "primary" | "compact";
  className?: string;
}

export default function AddToCartButton({
  item,
  variant = "primary",
  className = "",
}: AddToCartButtonProps) {
  const { isInCart, toggleItem } = useCart();
  const enCarrito = isInCart(item.id);

  if (variant === "compact") {
    return (
      <button
        type="button"
        onClick={() => toggleItem(item)}
        aria-label={enCarrito ? `Quitar ${item.nombre} del carrito` : `Agregar ${item.nombre} al carrito`}
        aria-pressed={enCarrito}
        className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors ${
          enCarrito
            ? "bg-[var(--color-ink)] text-[var(--color-cream)]"
            : "bg-[var(--color-surface)]/80 text-[var(--color-ink)] hover:bg-[var(--color-surface)]"
        } ${className}`}
      >
        {enCarrito ? <CheckIcon /> : <PlusIcon />}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => toggleItem(item)}
      aria-pressed={enCarrito}
      className={`inline-flex h-[52px] items-center justify-center gap-2 whitespace-nowrap rounded-full px-7 text-[15px] font-semibold transition-colors ${
        enCarrito
          ? "bg-[var(--color-mint)] text-[var(--color-ink)]"
          : "bg-[var(--color-accent)] text-[var(--color-on-accent)] hover:brightness-105"
      } ${className}`}
    >
      {enCarrito ? <CheckIcon /> : <PlusIcon />}
      <span>{enCarrito ? "En tu pedido" : "Agregar al pedido"}</span>
    </button>
  );
}

function PlusIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}
