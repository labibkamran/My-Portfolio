/*
  1200x630 sharing image for /websites, so the link looks right when pasted
  into WhatsApp or LinkedIn: the headline on the left and a New Galaxy
  Furniture screenshot (public/websites/og-newgalaxy.jpg) on the right. Rendered at
  build time.
*/
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { hero } from "@/lib/websites";
import { site } from "@/lib/data";

export const alt = `${hero.headline}. ${site.name}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const shot = await readFile(path.join(process.cwd(), "public/websites/og-newgalaxy.jpg"));
  const src = `data:image/jpeg;base64,${shot.toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 48,
          padding: "0 0 0 72px",
          background:
            "radial-gradient(800px 500px at 0% 0%, rgba(233,180,76,0.22), transparent 60%), radial-gradient(700px 500px at 100% 100%, rgba(240,122,58,0.18), transparent 60%), #0f1216",
          color: "#ece9e3",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 540, gap: 28 }}>
          <div style={{ display: "flex", fontSize: 24, color: "#e9b44c" }}>{hero.label}</div>
          <div style={{ display: "flex", fontSize: 62, fontWeight: 700, lineHeight: 1.05 }}>{hero.headline}</div>
          <div style={{ display: "flex", fontSize: 26, color: "#9aa1ac" }}>
            {site.name} · labibkamran.com/websites
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flex: 1,
            height: 440,
            borderRadius: "18px 0 0 18px",
            overflow: "hidden",
            border: "1px solid rgba(255,255,255,0.16)",
            borderRight: "none",
          }}
        >
          <img src={src} width={540} height={440} style={{ objectFit: "cover", borderRadius: "17px 0 0 17px" }} alt="" />
        </div>
      </div>
    ),
    size
  );
}
