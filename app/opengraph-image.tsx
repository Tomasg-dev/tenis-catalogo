import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/lib/config";

export const alt = `${SITE_NAME} — Catálogo de tenis`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#241b3d";
const CREAM = "#fdfaf5";
const CORAL = "#ff8f73";
const CORAL_INK = "#c94a28";

// Bricolage Grotesque desde Google Fonts. El User-Agent antiguo hace que
// Google entregue TTF estático (el generador de imágenes no lee WOFF2 ni
// fuentes variables). Si falla la descarga, se usa la fuente por defecto.
async function cargarFuente(peso: number): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@96,${peso}`,
      {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Macintosh; U; Intel Mac OS X 10_6_8; de-at) AppleWebKit/533.21.1 (KHTML, like Gecko) Version/5.0.5 Safari/533.21.1",
        },
      }
    ).then((r) => r.text());
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    return await fetch(url).then((r) => r.arrayBuffer());
  } catch {
    return null;
  }
}

// El dibujo va como imagen SVG en data URI: el generador lo interpreta de
// forma más fiable que un <svg> en línea.
function tenisSvg(color: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="230" height="115" viewBox="0 0 120 60" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M6 44 C6 36 10 30 16 28 L40 22 L52 10 L64 14 L62 24 C74 30 92 32 108 36 C114 38 116 42 116 46 L116 50 L6 50 Z"/><path d="M6 44 L116 44"/><path d="M44 24 L50 30 M52 20 L58 26"/></svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

function Tarjeta({ fondo, giro, x, y }: { fondo: string; giro: number; x: number; y: number }) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 300,
        height: 250,
        borderRadius: 48,
        background: fondo,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `rotate(${giro}deg)`,
      }}
    >
      <img src={tenisSvg(INK)} width={230} height={115} alt="" />
    </div>
  );
}

export default async function Image() {
  const [extraBold, medium] = await Promise.all([cargarFuente(800), cargarFuente(500)]);
  const fonts = [
    extraBold && { name: "Bricolage", data: extraBold, weight: 800 as const, style: "normal" as const },
    medium && { name: "Bricolage", data: medium, weight: 500 as const, style: "normal" as const },
  ].filter((f): f is NonNullable<typeof f> => Boolean(f));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: CREAM,
          fontFamily: "Bricolage",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            paddingLeft: 80,
            width: 640,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              fontSize: 96,
              fontWeight: 800,
              color: INK,
              letterSpacing: -4,
            }}
          >
            {SITE_NAME.toLowerCase()}
            <div
              style={{
                width: 22,
                height: 22,
                borderRadius: 22,
                background: CORAL,
                marginBottom: 22,
                marginLeft: 6,
              }}
            />
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 18,
              fontSize: 58,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: -2,
              color: INK,
            }}
          >
            <div style={{ display: "flex" }}>Tenis con sabor a</div>
            <div style={{ display: "flex" }}>
              <span style={{ color: CORAL_INK }}>fresa</span>
              <span>, menta y nube.</span>
            </div>
          </div>
          <div style={{ display: "flex", marginTop: 34 }}>
            <div
              style={{
                display: "flex",
                padding: "14px 28px",
                borderRadius: 999,
                background: INK,
                color: CREAM,
                fontSize: 26,
                fontWeight: 500,
              }}
            >
              Pedidos por WhatsApp
            </div>
          </div>
        </div>

        <Tarjeta fondo="#d9f0e4" giro={-8} x={690} y={40} />
        <Tarjeta fondo="#ebe2fa" giro={7} x={860} y={150} />
        <Tarjeta fondo="#ffd9c7" giro={-3} x={720} y={330} />
      </div>
    ),
    { ...size, fonts: fonts.length ? fonts : undefined }
  );
}
