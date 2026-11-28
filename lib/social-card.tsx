import { ImageResponse } from "next/og";
import { readBrandFont } from "@/lib/brand-font";
import { wordmarkLetters } from "@/lib/wordmark";

export const socialSize = { width: 1200, height: 630 };
export const socialContentType = "image/png";
export const socialAlt = "SOVRGN. God is. We are not.";

export async function SocialCard() {
  const [cinzel, archivo] = await Promise.all([
    readBrandFont("Cinzel-Bold.ttf"),
    readBrandFont("Archivo-Medium.ttf"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#0A0A0A",
          color: "#EDE8DF",
        }}
      >
        <div
          style={{
            display: "flex",
            fontFamily: "Cinzel",
            fontSize: 92,
            fontWeight: 700,
            letterSpacing: 2,
            lineHeight: 1,
          }}
        >
          {wordmarkLetters.map((letter, index) => (
            <div
              key={`${letter.char}-${index}`}
              style={{
                display: "flex",
                color: letter.ghost ? "rgba(237,232,223,0.065)" : "#EDE8DF",
              }}
            >
              {letter.char}
            </div>
          ))}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 36,
            fontFamily: "Archivo",
            fontSize: 36,
            fontWeight: 500,
            letterSpacing: -0.5,
          }}
        >
          God is. We are not.
        </div>
        <div
          style={{
            display: "flex",
            position: "relative",
            width: 18,
            height: 28,
            marginTop: 42,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 8,
              top: 0,
              width: 2,
              height: 28,
              background: "#C9A24B",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 8,
              width: 18,
              height: 2,
              background: "#C9A24B",
            }}
          />
        </div>
      </div>
    ),
    {
      ...socialSize,
      fonts: [
        { name: "Cinzel", data: cinzel, weight: 700, style: "normal" },
        { name: "Archivo", data: archivo, weight: 500, style: "normal" },
      ],
    },
  );
}
