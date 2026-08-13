import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = "Zappify — Turn product signal into booked revenue";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#ffffff",
          padding: 72,
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            backgroundImage:
              "linear-gradient(to right, rgba(15,23,42,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.05) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: -160,
            right: -160,
            width: 520,
            height: 520,
            borderRadius: "50%",
            background: "rgba(0,136,255,0.16)",
          }}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            position: "relative",
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 14,
              background:
                "linear-gradient(135deg,#ff7902 0%,#ff7800 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#ffffff",
              fontSize: 30,
              fontWeight: 800,
            }}
          >
            Z
          </div>
          <div style={{ fontSize: 36, fontWeight: 700, color: "#0f172a" }}>
            {site.name}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
            position: "relative",
            maxWidth: 900,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 88,
              fontWeight: 800,
              color: "#0f172a",
              lineHeight: 1.02,
            }}
          >
            <span>Signal in.</span>
            <span style={{ color: "#0088ff" }}>Revenue out.</span>
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "#475569", lineHeight: 1.4 }}>
            The customer activation engine for modern SaaS. Detect churn
            risk, automate lifecycle plays, and book revenue on autopilot.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          <div style={{ fontSize: 22, color: "#94a3b8", letterSpacing: 4 }}>
            EARLY ACCESS · JOIN THE WAITLIST
          </div>
          <div
            style={{
              fontSize: 22,
              color: "#0088ff",
              fontWeight: 600,
            }}
          >
            zappify.dev
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
