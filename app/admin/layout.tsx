import type { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "./actions";
import ThemeToggle from "@/components/ThemeToggle";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: LayoutProps<"/admin">) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return children;

  return (
    <div>
      <header className="border-b border-[var(--color-line)] bg-[var(--color-lilac)]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <nav className="flex items-center gap-6 font-semibold text-sm tracking-wide text-[var(--color-ink)]">
            <Link href="/admin/tenis" className="hover:text-[var(--color-accent-ink)]">
              Tenis
            </Link>
            <Link href="/admin/tenis/subir" className="hover:text-[var(--color-accent-ink)]">
              Subir imágenes
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <form action={signOut}>
              <button
                type="submit"
                className="text-sm text-[var(--color-muted)] hover:text-[var(--color-accent-ink)]"
              >
                Cerrar sesión
              </button>
            </form>
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-6 py-10">{children}</div>
    </div>
  );
}
