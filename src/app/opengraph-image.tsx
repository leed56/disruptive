import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/lib/site";

export const runtime = "edge";
export const alt = `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#091120",
          padding: "72px 84px",
          color: "#FAF9F6",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: 26,
            fontWeight: 600,
            letterSpacing: "-0.02em",
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 8,
              border: "2px solid rgba(255,255,255,0.22)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "#13213B",
              color: "#38BDF8",
              fontSize: 20,
              fontWeight: 700,
            }}
          >
            D
          </div>
          <span>{SITE_CONFIG.name}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Intelligent software.</span>
            <span style={{ color: "#38BDF8" }}>Real business impact.</span>
          </div>
          <div
            style={{
              fontSize: 26,
              color: "#CBD5E1",
              maxWidth: 880,
              lineHeight: 1.45,
            }}
          >
            {SITE_CONFIG.description}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: "24px",
            fontSize: 18,
            color: "#94A3B8",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          <span>AI Applications &bull; Custom Software &bull; Business Automation</span>
          <span>{SITE_CONFIG.domain}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
