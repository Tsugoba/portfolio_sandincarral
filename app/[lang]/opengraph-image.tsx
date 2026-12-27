import { ImageResponse } from "next/og";
import { getContent } from "@/content";
import { defaultLocale, isLocale, type Locale } from "@/i18n/config";

const size = { width: 1200, height: 630 };

// Colores del tema oscuro (app/globals.css).
const colors = {
  bg: "#0D1024",
  text: "#E8EAF6",
  muted: "#A4AACB",
  accent: "#A5B4FC",
  line: "#2A3056",
};

function toLocale(lang: string): Locale {
  return isLocale(lang) ? lang : defaultLocale;
}

export async function generateImageMetadata({
  params,
}: {
  params: Promise<{ lang: string }> | { lang: string };
}) {
  const { lang } = await params;
  const { meta } = getContent(toLocale(lang));
  return [{ id: "card", alt: meta.ogImageAlt, size, contentType: "image/png" }];
}

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { hero } = getContent(toLocale((await params).lang));
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background: colors.bg,
        borderBottom: `12px solid ${colors.accent}`,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <div style={{ fontSize: 34, color: colors.accent }}>
          {hero.greeting}
        </div>
        <div
          style={{
            fontSize: 76,
            fontWeight: 700,
            color: colors.text,
            lineHeight: 1.1,
          }}
        >
          {hero.headline}
        </div>
        <div style={{ fontSize: 36, color: colors.muted }}>{hero.role}</div>
      </div>
      <div
        style={{
          display: "flex",
          paddingTop: 24,
          borderTop: `2px solid ${colors.line}`,
          fontSize: 30,
          color: colors.muted,
        }}
      >
        sandincarral.es
      </div>
    </div>,
    size,
  );
}
