import { siteConfig } from "@/config/site";
import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = `${siteConfig.name} — ${siteConfig.positioning}`;
export const size = ogSize;
export const contentType = ogContentType;

/** Home share card. */
export default function OpengraphImage() {
  return ogImage({
    kicker: siteConfig.og.kicker,
    title: [
      { text: siteConfig.og.lead },
      { text: siteConfig.og.rest, tone: "dim" },
    ],
  });
}
