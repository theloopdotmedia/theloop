import { notFound } from "next/navigation";
import { ImageResponse } from "next/og";

import type { Segment } from "@/components/motion/split-text";
import { mainNav } from "@/config/nav";
import { siteConfig } from "@/config/site";
import {
  DOT,
  dotPosition,
  GLYPHS,
  MARK_PATH,
  MARK_VIEWBOX,
  RING_OFFSET_X,
  WORDMARK_VIEWBOX,
} from "@/lib/brand";
import { getPage } from "@/lib/content";
import { headlineSegments } from "@/lib/utils";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

/** Brand colors as hex: generated images can't read the CSS tokens. */
export const brandHex = {
  ink: "#0a0a0b",
  paper: "#f1efea",
  signal: "#ff4f1f",
  muted: "#8c8a87",
  dim: "#5e5c59",
} as const;

/** Plain text of a two-tone headline, for alt text and titles. */
export function segmentsText(segments: Segment[]) {
  return segments.map((segment) => segment.text).join(" ");
}

/**
 * Geist subset for the given text. Satori needs raw font data and
 * next/font doesn't expose it, so fetch it; fall back to the default
 * font rather than fail the build when offline.
 */
async function loadGeist(text: string) {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=Geist:wght@500&text=${encodeURIComponent(text)}`,
    ).then((res) => res.text());
    const url = css.match(/src: url\((.+?)\) format/)?.[1];
    if (!url) return undefined;
    const data = await fetch(url).then((res) => res.arrayBuffer());
    return [
      { name: "Geist", data, weight: 500 as const, style: "normal" as const },
    ];
  } catch {
    return undefined;
  }
}

interface OgCardProps {
  kicker: string;
  title: Segment[];
  body?: string;
}

const dot = dotPosition(DOT.restAngle, RING_OFFSET_X);

/** Brand share card: wordmark, kicker, two-tone headline on the Signal stop. */
export async function ogImage({ kicker, title, body }: OgCardProps) {
  const text = [kicker, siteConfig.domain, segmentsText(title), body, "."].join(
    " ",
  );

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: brandHex.ink,
        color: brandHex.paper,
        padding: 72,
        fontFamily: "Geist, sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <svg width="182" height="80" viewBox={WORDMARK_VIEWBOX}>
          {GLYPHS.map((glyph, i) => (
            <path key={i} d={glyph.d} fill={brandHex.paper} />
          ))}
          <circle cx={dot.x} cy={dot.y} r={DOT.knockout} fill={brandHex.ink} />
          <circle cx={dot.x} cy={dot.y} r={DOT.r} fill={brandHex.signal} />
        </svg>
        <span
          style={{
            fontSize: 22,
            letterSpacing: 2,
            color: brandHex.muted,
            textTransform: "uppercase",
          }}
        >
          {siteConfig.domain}
        </span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <span
          style={{
            fontSize: 22,
            letterSpacing: 2,
            color: brandHex.muted,
            textTransform: "uppercase",
          }}
        >
          {kicker}
        </span>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            fontSize: 76,
            lineHeight: 1.05,
            letterSpacing: -3,
          }}
        >
          {title.map((segment, i) => (
            <span
              key={i}
              style={{
                color: segment.tone === "dim" ? brandHex.dim : brandHex.paper,
              }}
            >
              {segment.text}
              {i < title.length - 1 ? " " : ""}
            </span>
          ))}
          <span style={{ color: brandHex.signal }}>.</span>
        </div>
        {body ? (
          <p
            style={{
              margin: 0,
              maxWidth: 920,
              fontSize: 28,
              lineHeight: 1.35,
              color: brandHex.muted,
            }}
          >
            {body}
          </p>
        ) : null}
      </div>
    </div>,
    { ...ogSize, fonts: await loadGeist(text) },
  );
}

/** The standalone mark on Ink, for app and touch icons. */
export function markImage(size: number) {
  const restDot = dotPosition(DOT.restAngle);
  // Same padding as app/icon.svg (676 of 836 units).
  const markSize = Math.round(size * 0.81);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: brandHex.ink,
      }}
    >
      <svg width={markSize} height={markSize} viewBox={MARK_VIEWBOX}>
        <path d={MARK_PATH} fill={brandHex.paper} />
        <circle
          cx={restDot.x}
          cy={restDot.y}
          r={DOT.knockout}
          fill={brandHex.ink}
        />
        <circle
          cx={restDot.x}
          cy={restDot.y}
          r={DOT.r}
          fill={brandHex.signal}
        />
      </svg>
    </div>,
    { width: size, height: size },
  );
}

/** Alt text for a page's share card, from its nav label. */
export function pageOgAlt(href: string) {
  const label = mainNav.find((item) => item.href === href)?.label;
  return label ? `${label} — ${siteConfig.name}` : siteConfig.name;
}

/** Share card for a Contentful page: its title, headline and intro. */
export async function pageOgImage(slug: string) {
  const page = await getPage(slug);
  if (!page) notFound();

  return ogImage({
    kicker: page.title,
    title: headlineSegments(page),
    body: page.intro ?? undefined,
  });
}
