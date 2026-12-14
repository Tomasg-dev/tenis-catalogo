// Número de WhatsApp de pedidos, formato internacional sin "+" ni espacios.
// Se define con NEXT_PUBLIC_WHATSAPP_NUMBER en .env.local (desarrollo) o en
// las variables de entorno de Vercel (producción). Sin fallback a propósito:
// nunca debe quedar un número real hardcodeado en el código.
export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";

// Nombre de la marca. Se puede cambiar con NEXT_PUBLIC_SITE_NAME sin tocar código.
export const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME || "Pisa";

// Dominio canónico, usado para sitemap, robots, canonical y OG/JSON-LD.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3001";
