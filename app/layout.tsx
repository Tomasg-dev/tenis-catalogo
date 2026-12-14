import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import SiteChrome from "@/components/SiteChrome";
import { CartProvider } from "@/lib/cart-context";
import { SITE_NAME, SITE_URL } from "@/lib/config";
import { buildOrganizationJsonLd } from "@/lib/seo";
import { TEMA_INIT_SCRIPT } from "@/lib/tema";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const title = `${SITE_NAME} | Catálogo de tenis`;
const description =
  "Tenis para hombre, mujer y unisex. Elige por color, arma tu pedido y envíalo por WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  openGraph: { title, description, siteName: SITE_NAME, locale: "es_CO", type: "website" },
  twitter: { card: "summary", title, description },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      data-scroll-behavior="smooth"
      className={`${bricolage.variable} h-full antialiased`}
      // El script de tema puede poner data-theme antes de hidratar.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: TEMA_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildOrganizationJsonLd()) }}
        />
        <CartProvider>
          <SiteChrome>{children}</SiteChrome>
        </CartProvider>
      </body>
    </html>
  );
}
