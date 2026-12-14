import WhatsAppButton from "./WhatsAppButton";
import Logo from "./Logo";
import { SITE_NAME } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="mt-24 px-5 pb-8 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 rounded-[40px] bg-[var(--color-lilac)] px-6 py-16 text-center">
        <h2 className="max-w-lg text-3xl font-extrabold leading-tight tracking-[-0.03em] text-[var(--color-ink)] sm:text-4xl">
          ¿Dudas con la talla o el color?
        </h2>
        <p className="max-w-md text-[var(--color-muted)]">
          Escríbenos por WhatsApp y te ayudamos a encontrar tu par.
        </p>
        <WhatsAppButton />
      </div>
      <div className="mx-auto mt-8 flex max-w-6xl flex-col items-center justify-between gap-3 text-sm text-[var(--color-muted)] sm:flex-row">
        <Logo className="text-xl text-[var(--color-ink)]" />
        <p>
          © {new Date().getFullYear()} {SITE_NAME}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
