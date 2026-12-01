import { termsOfUse } from "@/config/legal";
import { siteConfig } from "@/config/site";
import { ogContentType, ogImage, ogSize, segmentsText } from "@/lib/og";

export const alt = `${segmentsText(termsOfUse.title)} — ${siteConfig.name}`;
export const size = ogSize;
export const contentType = ogContentType;

/** Terms share card. */
export default function OpengraphImage() {
  return ogImage({
    kicker: termsOfUse.label,
    title: termsOfUse.title,
    body: termsOfUse.description,
  });
}
