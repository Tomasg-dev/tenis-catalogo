import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TenisImage from "@/components/TenisImage";
import ImageZoom from "@/components/ImageZoom";
import BackLink from "@/components/BackLink";
import WhatsAppButton from "@/components/WhatsAppButton";
import AddToCartButton from "@/components/AddToCartButton";
import TenisCard from "@/components/TenisCard";
import { getTenisBySlug, getAllTenisSlugs, getTenisPage } from "@/lib/tenis";
import { formatPrice, CATEGORIA_LABELS } from "@/lib/format";
import { tenisToCartItem } from "@/lib/cart-items";
import { etiquetaColor, MUESTRA_COLOR } from "@/lib/colores-tenis";
import { buildProductJsonLd, absoluteUrl } from "@/lib/seo";
import { SITE_URL, SITE_NAME } from "@/lib/config";

export async function generateStaticParams() {
  const tenis = await getAllTenisSlugs();
  return tenis.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/tenis/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const tenis = await getTenisBySlug(slug);

  if (!tenis) return { title: "Tenis no encontrado" };

  const title = `${tenis.nombre} | ${SITE_NAME}`;
  const description = `${tenis.nombre} — ${CATEGORIA_LABELS[tenis.categoria]}.`;
  const image = absoluteUrl(tenis.imagenUrl);

  return {
    title,
    description,
    alternates: { canonical: `/tenis/${tenis.slug}` },
    openGraph: {
      title,
      description,
      siteName: SITE_NAME,
      locale: "es_CO",
      type: "website",
      images: image ? [{ url: image }] : undefined,
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,
      images: image ? [image] : undefined,
    },
  };
}

export default async function TenisDetailPage({ params }: PageProps<"/tenis/[slug]">) {
  const { slug } = await params;
  const tenis = await getTenisBySlug(slug);

  if (!tenis) notFound();

  const relacionados = (await getTenisPage({ categoria: tenis.categoria, page: 1 })).items
    .filter((t) => t.id !== tenis.id)
    .slice(0, 4);

  const jsonLd = buildProductJsonLd({
    name: tenis.nombre,
    description: `${tenis.nombre} — ${CATEGORIA_LABELS[tenis.categoria]}.`,
    image: tenis.imagenUrl,
    price: tenis.precio,
    url: `${SITE_URL}/tenis/${tenis.slug}`,
  });

  const imagen = (
    <TenisImage
      imagenUrl={tenis.imagenUrl}
      nombre={tenis.nombre}
      priority
      sizes="(max-width: 1024px) 100vw, 520px"
      className="aspect-square rounded-[28px]"
    />
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-12">
        <BackLink
          fallbackHref="/#catalogo"
          className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--color-lilac)] px-5 text-[15px] font-semibold text-[var(--color-ink)]"
        >
          ← Volver al catálogo
        </BackLink>

        <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div className="rounded-[40px] bg-[var(--tint-1)] p-4">
            {tenis.imagenUrl ? (
              <ImageZoom src={tenis.imagenUrl} alt={tenis.nombre}>
                {imagen}
              </ImageZoom>
            ) : (
              imagen
            )}
          </div>

          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-[var(--color-lilac)] px-3 py-1.5 text-sm font-semibold">
                {CATEGORIA_LABELS[tenis.categoria]}
              </span>
              {tenis.color && (
                <span className="flex items-center gap-2 rounded-full bg-[var(--color-surface)] py-1 pl-1 pr-3 text-sm font-semibold ring-1 ring-[var(--color-line)]">
                  <span className="h-6 w-6 rounded-full ring-1 ring-[var(--color-muted)]/40" style={{ background: MUESTRA_COLOR[tenis.color] }} />
                  {etiquetaColor(tenis.color)}
                </span>
              )}
            </div>
            <h1 className="text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] text-[var(--color-ink)] sm:text-5xl">
              {tenis.nombre}
            </h1>
            <p className="text-2xl font-bold text-[var(--color-ink)]">{formatPrice(tenis.precio)}</p>
            <p className="max-w-md text-[var(--color-muted)]">
              Escríbenos para confirmar tallas disponibles y envío, o agrégalo a tu pedido y envía todo junto.
            </p>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <AddToCartButton item={tenisToCartItem(tenis)} />
              <WhatsAppButton producto={tenis} />
            </div>
          </div>
        </div>

        {relacionados.length > 0 && (
          <section className="mt-20">
            <h2 className="mb-6 text-2xl font-extrabold tracking-[-0.02em] sm:text-3xl">También te pueden gustar</h2>
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {relacionados.map((t, i) => (
                <TenisCard key={t.id} tenis={t} index={i + 1} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
