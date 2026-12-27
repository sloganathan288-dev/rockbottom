import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";
export const alt = "ROCK BOTTOM — Digital Creative Agency";

export default function OpengraphImage() {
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
          backgroundColor: "#1ab1fe",
          color: "#111820",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#ffffff",
            borderRadius: 48,
            width: 160,
            height: 160,
            fontSize: 72,
            fontWeight: 700,
          }}
        >
          RB
        </div>
        <div
          style={{
            marginTop: 40,
            fontSize: 96,
            fontWeight: 700,
            letterSpacing: -2,
          }}
        >
          ROCK BOTTOM
        </div>
        <div
          style={{
            marginTop: 20,
            fontSize: 36,
            color: "#111820",
            opacity: 0.8,
          }}
        >
          We Make Your Digital Ideas Rock.
        </div>
      </div>
    ),
    { ...size },
  );
}
