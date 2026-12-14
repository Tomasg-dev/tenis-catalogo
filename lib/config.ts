// Número de WhatsApp de pedidos, formato internacional sin "+" ni espacios.
// Se define con NEXT_PUBLIC_WHATSAPP_NUMBER en .env.local (desarrollo) o en
// las variables de entorno de Vercel (producción). Sin fallback a propósito:
// nunca debe quedar un número real hardcodeado en el código.
export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";

// Nombre de la marca. Se puede cambiar con NEXT_PUBLIC_SITE_NAME sin tocar código.
export const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME || "Pisa";

// Dominio canónico, usado para sitemap, robots, canonical y OG/JSON-LD.
// Orden: NEXT_PUBLIC_SITE_URL si está definida; si no, el dominio de
// producción que Vercel expone solo (VERCEL_PROJECT_PRODUCTION_URL, sin
// "https://"); y en local, localhost. Así la vista previa al compartir un
// enlace nunca apunta a localhost en producción.
const vercelProductionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : undefined;

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  vercelProductionUrl ||
  "http://localhost:3001"
).replace(/\/+$/, "");
