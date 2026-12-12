import { ImageResponse } from "next/og";
import { logoMark } from "@/lib/og-card";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#171b21",
        }}
      >
        {logoMark(120)}
      </div>
    ),
    size
  );
}
