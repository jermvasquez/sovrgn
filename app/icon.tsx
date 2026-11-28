import { ImageResponse } from "next/og";
import { readBrandFont } from "@/lib/brand-font";
import { plainWordmark } from "@/lib/wordmark";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default async function Icon() {
  const cinzel = await readBrandFont("Cinzel-Bold.ttf");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0A0A0A",
          color: "#EDE8DF",
          fontFamily: "Cinzel",
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: -0.4,
        }}
      >
        {plainWordmark}
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Cinzel", data: cinzel, weight: 700, style: "normal" }],
    },
  );
}
