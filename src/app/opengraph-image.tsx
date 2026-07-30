import { ImageResponse } from "next/og";

import { siteConfig } from "@/lib/content";
import { confluenceMarkPaths } from "@/lib/brand";

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          background: "#0A0A0A",
          padding: "80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg
            width="48"
            height="48"
            viewBox="0 0 48 48"
            fill="none"
            stroke="#FAFAFA"
            strokeWidth={4}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {confluenceMarkPaths.map((d) => (
              <path key={d} d={d} />
            ))}
          </svg>
          <div style={{ color: "#FAFAFA", fontSize: 34, fontWeight: 600 }}>
            {siteConfig.name}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              color: "#FAFAFA",
              fontSize: 78,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: -2.5,
            }}
          >
            Modern Web Development.
          </div>
          <div
            style={{
              color: "#8B8B93",
              fontSize: 78,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: -2.5,
            }}
          >
            AI-Accelerated Delivery.
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 99,
              background: "#818CF8",
            }}
          />
          <div style={{ color: "#8B8B93", fontSize: 28 }}>
            connecting-solutions.com
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
