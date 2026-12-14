const ITEMS = ["Hombre", "Mujer", "Unisex", "Pedido por WhatsApp", "Nuevos cada semana"];

export default function Marquee() {
  const fila = [...ITEMS, ...ITEMS];
  return (
    <div className="overflow-hidden bg-[var(--color-ink)] py-4 text-[var(--color-cream)]" aria-hidden="true">
      <div className="animate-marquee flex w-max gap-10 whitespace-nowrap text-lg font-semibold">
        {[...fila, ...fila].map((t, i) => (
          <span key={i} className="flex items-center gap-10">
            {t}
            <span className="text-[var(--color-accent)]">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
