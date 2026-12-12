import { ImageResponse } from "next/og";
import { logoMark } from "@/lib/og-card";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 14,
          background: "#171b21",
        }}
      >
        {logoMark(44)}
      </div>
    ),
    size
  );
}
