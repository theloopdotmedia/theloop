import { aboutPage } from "@/config/about";
import { siteConfig } from "@/config/site";
import { ogContentType, ogImage, ogSize, segmentsText } from "@/lib/og";

export const alt = `${segmentsText(aboutPage.title)} — ${siteConfig.name}`;
export const size = ogSize;
export const contentType = ogContentType;

/** About share card. */
export default function OpengraphImage() {
  return ogImage({
    kicker: aboutPage.label,
    title: aboutPage.title,
    body: aboutPage.description,
  });
}
