import type { ColorTenis } from "./colores-tenis";

export type CategoriaTenis = "hombre" | "mujer" | "unisex";

export interface Tenis {
  id: string;
  slug: string;
  nombre: string;
  categoria: CategoriaTenis;
  color: ColorTenis | null;
  precio: number | null;
  imagenUrl: string | null;
  destacado: boolean;
}

export type TenisAdmin = Tenis & { activo: boolean };

export interface CartItem {
  id: string;
  slug: string;
  nombre: string;
  precio: number | null;
  imagenUrl: string | null;
}
