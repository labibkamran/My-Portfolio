/*
  Shared 1200x630 social card used by the site Open Graph images, plus the
  logo mark (the same path as components/logo.tsx) for the generated
  favicon and Apple touch icon.
*/
import { ImageResponse } from "next/og";
import { site } from "@/lib/data";

export const ogSize = { width: 1200, height: 630 };

export function logoMark(width: number) {
  return (
    <svg width={width} height={Math.round((width * 1408) / 1922)} viewBox="112 176 1922 1408">
      <path
        fill="#F07A3A"
        d="M112 224H240C322 224 368 270 368 352V1100C368 1222 426 1280 545 1280H1215V1536H476C234 1536 112 1418 112 1180ZM1672 176H2034L1237 880L2034 1584H1672L982 974C949 945 936 914 936 880C936 846 949 815 982 786Z"
      />
    </svg>
  );
}

export function ogCard({ eyebrow, title, footer }: { eyebrow: string; title: string; footer: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background:
            "radial-gradient(900px 520px at 0% 0%, rgba(233,180,76,0.22), transparent 60%), radial-gradient(700px 500px at 100% 100%, rgba(95,159,224,0.16), transparent 60%), #0f1216",
          color: "#ece9e3",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {logoMark(72)}
          <div style={{ fontSize: 26, letterSpacing: 4, textTransform: "uppercase", color: "#e9b44c" }}>
            {eyebrow}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: title.length > 60 ? 58 : 70, fontWeight: 700, lineHeight: 1.08, maxWidth: 1000 }}>
          {title}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#9aa1ac" }}>
          <span>{footer}</span>
          <span>{site.url.replace(/^https?:\/\//, "")}</span>
        </div>
      </div>
    ),
    ogSize
  );
}
