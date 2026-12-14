import { Suspense } from "react";
import type { Metadata } from "next";
import TenisExplorer from "@/components/TenisExplorer";
import TenisCard from "@/components/TenisCard";
import TenisImage from "@/components/TenisImage";
import Paginacion from "@/components/Paginacion";
import Marquee from "@/components/Marquee";
import WhatsAppButton from "@/components/WhatsAppButton";
import { getTenisPage, type OrdenTenis } from "@/lib/tenis";
import { esColorTenis } from "@/lib/colores-tenis";
import type { Tenis } from "@/lib/types";

export const metadata: Metadata = {
  // Las variantes filtradas/paginadas canonicalizan a la vista base para no
  // crear contenido duplicado por cada combinación de filtros.
  alternates: { canonical: "/" },
};

const ORDENES: OrdenTenis[] = ["destacados", "precio-asc", "precio-desc"];
const BLOBS = [
  "left-[4%] top-[8%] h-[70%] w-[52%] bg-[var(--blob-1)] animate-float-a",
  "right-[2%] top-0 h-[70%] w-[52%] bg-[var(--blob-2)] animate-float-b",
];

export default async function Home({ searchParams }: PageProps<"/">) {
  const sp = await searchParams;

  const categoriaRaw = typeof sp.categoria === "string" ? sp.categoria : undefined;
  const categoria =
    categoriaRaw === "hombre" || categoriaRaw === "mujer" || categoriaRaw === "unisex"
      ? categoriaRaw
      : undefined;
  const colorRaw = typeof sp.color === "string" ? sp.color : undefined;
  const color = esColorTenis(colorRaw) ? colorRaw : undefined;
  const q = typeof sp.q === "string" ? sp.q : "";
  const ordenRaw = typeof sp.orden === "string" ? sp.orden : undefined;
  const orden = ORDENES.includes(ordenRaw as OrdenTenis) ? (ordenRaw as OrdenTenis) : "destacados";
  const page = Number(sp.page) || 1;
  const filtrado = !!(categoria || color || q || orden !== "destacados" || page > 1);

  const [resultado, portada] = await Promise.all([
    getTenisPage({ categoria, color, q, orden, page }),
    filtrado ? getTenisPage({ page: 1 }) : null,
  ]);
  const { items, total, totalPages } = resultado;
  const destacados: Tenis[] = (portada ?? resultado).items.filter((t) => t.imagenUrl).slice(0, 3);

  return (
    <div>
      <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 pb-14 pt-8 sm:px-8 lg:grid-cols-2 lg:pt-12">
        <div className="flex flex-col gap-6">
          <h1 className="text-[44px] font-extrabold leading-[0.98] tracking-[-0.04em] text-[var(--color-ink)] sm:text-6xl lg:text-[72px]">
            Tenis con sabor a <span className="text-[var(--color-accent-ink)]">fresa</span>, menta y nube.
          </h1>
          <p className="max-w-md text-lg leading-relaxed text-[var(--color-muted)]">
            Elige por color, guarda en tu pedido y envíalo todo en un solo mensaje de WhatsApp.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#catalogo"
              className="inline-flex h-[52px] items-center justify-center rounded-full bg-[var(--color-accent)] px-7 text-[15px] font-semibold text-[var(--color-on-accent)] transition-transform hover:-translate-y-0.5"
            >
              Explorar tenis
            </a>
            <WhatsAppButton className="!bg-[var(--color-surface)] !text-[var(--color-ink)] ring-1 ring-[var(--color-line)]" />
          </div>
        </div>

        <div className="relative mx-auto aspect-[5/4] w-full max-w-[520px]" aria-hidden="true">
          {BLOBS.map((cls, i) => (
            <div key={cls} className={`absolute overflow-hidden rounded-[40px] ${cls}`}>
              {destacados[i + 1] && (
                <div className="h-full w-full opacity-90">
                  <TenisImage
                    imagenUrl={destacados[i + 1].imagenUrl}
                    nombre=""
                    sizes="260px"
                    className="h-full rounded-none"
                  />
                </div>
              )}
            </div>
          ))}
          <div className="absolute bottom-0 left-1/2 h-[74%] w-[60%] -translate-x-1/2 overflow-hidden rounded-[40px] bg-[var(--blob-3)] p-3 shadow-[0_20px_50px_-20px_rgba(36,27,61,0.35)]">
            <TenisImage
              imagenUrl={destacados[0]?.imagenUrl ?? null}
              nombre=""
              priority
              sizes="320px"
              className="h-full rounded-[30px]"
            />
          </div>
        </div>
      </section>

      <Marquee />

      <section id="catalogo" className="mx-auto max-w-6xl scroll-mt-24 px-5 pt-12 sm:px-8">
        <div className="mb-6 flex items-end justify-between gap-4">
          <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-[var(--color-ink)] sm:text-4xl">
            El catálogo
          </h2>
          <p className="text-[var(--color-muted)]">
            {total} {total === 1 ? "par" : "pares"}
          </p>
        </div>

        <Suspense>
          <TenisExplorer />
        </Suspense>

        {items.length === 0 ? (
          <div className="mt-8 flex flex-col items-center gap-3 rounded-[32px] bg-[var(--color-lilac)] px-6 py-20 text-center">
            <p className="text-lg font-semibold text-[var(--color-ink)]">No encontramos tenis con esos filtros.</p>
            <p className="text-[var(--color-muted)]">Prueba con otro color o categoría.</p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
            {items.map((tenis, i) => (
              <TenisCard key={tenis.id} tenis={tenis} index={i} />
            ))}
          </div>
        )}

        <Paginacion
          page={page}
          totalPages={totalPages}
          hrefForPage={(p) => {
            const params = new URLSearchParams();
            if (categoria) params.set("categoria", categoria);
            if (color) params.set("color", color);
            if (q) params.set("q", q);
            if (orden !== "destacados") params.set("orden", orden);
            if (p > 1) params.set("page", String(p));
            const qs = params.toString();
            return qs ? `/?${qs}#catalogo` : "/#catalogo";
          }}
        />
      </section>
    </div>
  );
}
