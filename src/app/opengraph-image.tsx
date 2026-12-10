import { ImageResponse } from "next/og";

export const alt = "Saral Digital by Saral One — Manage your digital presence from one dashboard";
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
          backgroundColor: "#0f172a",
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(29, 78, 216, 0.35), transparent 45%), radial-gradient(circle at 15% 80%, rgba(15, 118, 110, 0.25), transparent 40%)",
          padding: "64px",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "12px",
              backgroundColor: "#1d4ed8",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: 700,
              color: "#ffffff",
            }}
          >
            S
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "20px", fontWeight: 700, color: "#ffffff" }}>
              Saral One
            </span>
            <span style={{ fontSize: "14px", color: "#93c5fd", letterSpacing: "0.08em" }}>
              SARAL DIGITAL
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "900px" }}>
          <div
            style={{
              fontSize: "56px",
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
              color: "#ffffff",
            }}
          >
            Manage your digital presence from one dashboard.
          </div>
          <div style={{ fontSize: "24px", lineHeight: 1.4, color: "#cbd5e1" }}>
            Google Business Profile, Instagram, Facebook, website and local SEO activities in one place.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(148, 163, 184, 0.25)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#94a3b8",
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
