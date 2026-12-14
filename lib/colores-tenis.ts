export const COLORES_TENIS = [
  "blanco",
  "negro",
  "gris",
  "azul",
  "rojo",
  "verde",
  "amarillo",
  "café",
  "multicolor",
] as const;

export type ColorTenis = (typeof COLORES_TENIS)[number];

export function esColorTenis(valor: string | undefined | null): valor is ColorTenis {
  return !!valor && (COLORES_TENIS as readonly string[]).includes(valor);
}

export function etiquetaColor(color: ColorTenis): string {
  return color[0].toUpperCase() + color.slice(1);
}

// Muestra visual de cada color para los filtros (no es el color exacto del
// producto, solo una pista amable dentro de la paleta pastel del sitio).
export const MUESTRA_COLOR: Record<ColorTenis, string> = {
  blanco: "#f7f4ee",
  negro: "#241b3d",
  gris: "#b9b4c4",
  azul: "#a9c4f0",
  rojo: "#f2a3a0",
  verde: "#a7dcc3",
  amarillo: "#f6dc85",
  café: "#c9a284",
  multicolor:
    "conic-gradient(#ffb59e, #f6dc85, #a7dcc3, #a9c4f0, #d3bff5, #ffb59e)",
};

// Fondo pastel de cada tarjeta: rota por posición para que la grilla se
// sienta como una vitrina de sorbetes.
// Son variables CSS para que cambien solas con el tema claro/oscuro.
export const TINTES_TARJETA = [
  "var(--tint-1)",
  "var(--tint-2)",
  "var(--tint-3)",
  "var(--tint-4)",
  "var(--tint-5)",
];
