"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { getCartWhatsAppLink } from "@/lib/whatsapp";
import { formatPrice } from "@/lib/format";
import { TINTES_TARJETA } from "@/lib/colores-tenis";
import TenisImage from "./TenisImage";

export default function CartDrawer() {
  const { items, isOpen, total, pendingPriceCount, removeItem, clear, closeCart } = useCart();

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") closeCart();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeCart]);

  return (
    <div className={`fixed inset-0 z-50 ${isOpen ? "" : "pointer-events-none"}`} aria-hidden={!isOpen}>
      <div
        onClick={closeCart}
        className={`absolute inset-0 bg-[var(--color-ink)]/30 backdrop-blur-[2px] transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      <aside
        role="dialog"
        aria-label="Tu pedido"
        className={`absolute bottom-2 right-2 top-2 flex w-[calc(100%-1rem)] max-w-sm flex-col overflow-hidden rounded-[32px] bg-[var(--color-cream)] shadow-2xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-[110%]"
        }`}
      >
        <div className="flex items-center justify-between px-6 pb-4 pt-6">
          <h2 className="text-2xl font-extrabold tracking-[-0.02em] text-[var(--color-ink)]">
            Tu pedido {items.length > 0 && <span className="text-[var(--color-muted)]">({items.length})</span>}
          </h2>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Cerrar pedido"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-lilac)] text-[var(--color-ink)] transition-colors hover:bg-[var(--color-line)]"
          >
            <CloseIcon />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <p className="text-[var(--color-muted)]">Todavía no has elegido ningún par.</p>
            <Link
              href="/#catalogo"
              onClick={closeCart}
              className="rounded-full bg-[var(--color-accent)] px-6 py-3 text-sm font-semibold text-[var(--color-on-accent)]"
            >
              Ver tenis
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex flex-1 flex-col gap-3 overflow-y-auto px-4 py-2">
              {items.map((item, i) => (
                <li
                  key={item.id}
                  className="flex items-center gap-3 rounded-[22px] p-2.5"
                  style={{ background: TINTES_TARJETA[i % TINTES_TARJETA.length] }}
                >
                  <div className="w-16 shrink-0">
                    <TenisImage
                      imagenUrl={item.imagenUrl}
                      nombre={item.nombre}
                      sizes="64px"
                      className="aspect-square rounded-2xl"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-bold text-[var(--color-ink)]">{item.nombre}</p>
                    <p className="mt-0.5 text-sm text-[var(--color-muted)]">{formatPrice(item.precio)}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    aria-label={`Quitar ${item.nombre} del pedido`}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[var(--color-ink)] transition-colors hover:bg-[var(--color-surface)]/70"
                  >
                    <CloseIcon small />
                  </button>
                </li>
              ))}
            </ul>

            <div className="px-6 pb-6 pt-4">
              <div className="mb-4">
                {pendingPriceCount === items.length ? (
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--color-muted)]">Total</span>
                    <span className="font-semibold text-[var(--color-ink)]">Precios por confirmar</span>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="text-[var(--color-muted)]">Total</span>
                      <span className="text-xl font-extrabold text-[var(--color-ink)]">{formatPrice(total)}</span>
                    </div>
                    {pendingPriceCount > 0 && (
                      <p className="mt-1 text-xs text-[var(--color-muted)]">
                        + {pendingPriceCount} {pendingPriceCount === 1 ? "par" : "pares"} con precio por
                        confirmar por WhatsApp
                      </p>
                    )}
                  </>
                )}
              </div>
              <a
                href={getCartWhatsAppLink(items)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-[52px] w-full items-center justify-center rounded-full bg-[var(--color-ink)] text-[15px] font-semibold text-[var(--color-cream)] transition-transform hover:-translate-y-0.5"
              >
                Enviar pedido por WhatsApp
              </a>
              <button
                type="button"
                onClick={clear}
                className="mt-2 h-11 w-full text-center text-sm text-[var(--color-muted)] hover:text-[var(--color-ink)]"
              >
                Vaciar pedido
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

function CloseIcon({ small = false }: { small?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={small ? "h-4 w-4" : "h-5 w-5"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}
