import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "LaunchKit — AI-Native Next.js SaaS Starter";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Programmatic OG image that uses the LaunchKit keyhole mark.
 * No external assets needed — pure JSX rendered at the edge.
 */
export default function OGImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#09090b",
        fontFamily: "system-ui, sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle radial glow */}
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      />

      {/* Logo mark */}
      <svg
        width="104"
        height="104"
        viewBox="0 0 48 48"
        style={{ marginBottom: 40 }}
      >
        <rect width="48" height="48" rx="9" fill="#e5503b" />
        <g transform="translate(3.25 5.47) scale(0.82)">
          <g fill="#1a0905">
            <polygon points="12.60,34.24 38.23,11.86 33.97,7.34 10.13,31.62" />
            <polygon points="18.94,24.75 32.65,38.57 35.77,35.47 22.06,21.65" />
            <path d="M8 6H15V37H40V42H8Z" />
          </g>
          <circle cx="37.6" cy="8.2" r="5" fill="#fff1ea" />
        </g>
      </svg>

      {/* Title */}
      <div
        style={{
          fontSize: 72,
          fontWeight: 700,
          color: "#fafafa",
          letterSpacing: "-2px",
          lineHeight: 1,
        }}
      >
        LaunchKit
      </div>

      {/* Subtitle */}
      <div
        style={{
          fontSize: 24,
          color: "#a1a1aa",
          marginTop: 16,
          letterSpacing: "-0.5px",
        }}
      >
        The open-source, AI-native Next.js SaaS starter.
      </div>

      {/* Bottom tech badges */}
      <div
        style={{
          display: "flex",
          gap: 24,
          marginTop: 48,
          fontSize: 14,
          color: "#52525b",
          letterSpacing: "0.5px",
        }}
      >
        {[
          "Next.js",
          "TypeScript",
          "tRPC",
          "Prisma",
          "Better Auth",
          "Vercel AI SDK",
        ].map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </div>
    </div>,
    { ...size },
  );
}
