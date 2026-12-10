import { ImageResponse } from "next/og";

export const alt =
  "Saral Digital by Saral One — Manage your digital presence from one dashboard";
export const size = { width: 1200, height: 630 };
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
          backgroundColor: "#0A1F4D",
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(16, 44, 104, 0.9), transparent 50%), radial-gradient(circle at 15% 80%, rgba(99, 102, 241, 0.25), transparent 45%)",
          padding: "64px",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              padding: "10px 18px",
              borderRadius: "12px",
              backgroundColor: "#FFFFFF",
              color: "#0A1F4D",
              fontSize: "22px",
              fontWeight: 700,
            }}
          >
            Saral One
          </div>
          <span
            style={{
              fontSize: "16px",
              color: "#CBD5E1",
              letterSpacing: "0.08em",
              fontWeight: 600,
            }}
          >
            SARAL DIGITAL
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "920px",
          }}
        >
          <div
            style={{
              fontSize: "54px",
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
              color: "#FFFFFF",
            }}
          >
            Your entire digital presence. One intelligent dashboard.
          </div>
          <div style={{ fontSize: "24px", lineHeight: 1.4, color: "#CBD5E1" }}>
            Google Business Profile, Instagram, Facebook, website and local SEO
            activities in one place.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255, 255, 255, 0.2)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#CBD5E1",
          }}
        >
          <span>digital.saralone.com</span>
          <span>Standalone SaaS Product by Saral One</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
