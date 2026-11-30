import { ImageResponse } from "next/og";

import { siteConfig } from "@/config/site";
import {
  DOT,
  dotPosition,
  GLYPHS,
  RING_OFFSET_X,
  WORDMARK_VIEWBOX,
} from "@/lib/brand";

export const alt = `${siteConfig.name} — ${siteConfig.positioning}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const dot = dotPosition(DOT.restAngle, RING_OFFSET_X);

/** Brand share card: wordmark, positioning line and the Signal dot. */
export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#0a0a0b",
        color: "#f1efea",
        padding: 72,
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 22,
          letterSpacing: 2,
          color: "#8c8a87",
          textTransform: "uppercase",
        }}
      >
        <span>AI · Product · Brand</span>
        <span>{siteConfig.domain}</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
        <svg width="640" height="282" viewBox={WORDMARK_VIEWBOX}>
          {GLYPHS.map((glyph, i) => (
            <path key={i} d={glyph.d} fill="#f1efea" />
          ))}
          <circle cx={dot.x} cy={dot.y} r={DOT.knockout} fill="#0a0a0b" />
          <circle cx={dot.x} cy={dot.y} r={DOT.r} fill="#ff4f1f" />
        </svg>
        <div style={{ display: "flex", fontSize: 52, letterSpacing: -2 }}>
          <span>An AI studio that designs,&nbsp;</span>
          <span style={{ color: "#5e5c59" }}>builds &amp; brands</span>
          <span style={{ color: "#ff4f1f" }}>.</span>
        </div>
      </div>
    </div>,
    size,
  );
}
