import Link from "next/link";
import CartButton from "./CartButton";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";

const LINKS = [
  { href: "/?categoria=hombre#catalogo", label: "Hombre" },
  { href: "/?categoria=mujer#catalogo", label: "Mujer" },
  { href: "/?categoria=unisex#catalogo", label: "Unisex" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-line)]/70 bg-[var(--color-cream)]/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <Link href="/" aria-label="Inicio" className="text-[26px] leading-none text-[var(--color-ink)]">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-1 sm:flex" aria-label="Categorías">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-4 py-2.5 text-[15px] font-semibold text-[var(--color-ink)] transition-colors hover:bg-[var(--color-lilac)]"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <CartButton />
        </div>
      </div>
    </header>
  );
}
