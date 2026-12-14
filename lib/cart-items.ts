import type { CartItem, Tenis } from "./types";

export function tenisToCartItem(tenis: Tenis): CartItem {
  return {
    id: tenis.id,
    slug: tenis.slug,
    nombre: tenis.nombre,
    precio: tenis.precio,
    imagenUrl: tenis.imagenUrl,
  };
}
