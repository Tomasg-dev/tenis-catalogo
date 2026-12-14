import Link from "next/link";
import SneakerIcon from "@/components/SneakerIcon";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-5 px-6 py-28 text-center">
      <div className="flex h-28 w-40 items-center justify-center rounded-[32px] bg-[var(--color-accent-soft)]">
        <SneakerIcon className="w-24 text-[var(--color-ink)]" />
      </div>
      <h1 className="text-4xl font-extrabold tracking-[-0.03em]">Este par se fue a caminar</h1>
      <p className="text-[var(--color-muted)]">Puede que ya no esté disponible o que el enlace esté mal.</p>
      <Link
        href="/#catalogo"
        className="inline-flex h-[52px] items-center rounded-full bg-[var(--color-accent)] px-7 font-semibold text-[var(--color-on-accent)]"
      >
        Ver el catálogo
      </Link>
    </div>
  );
}
