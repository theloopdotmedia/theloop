import { privacyPolicy } from "@/config/legal";
import { siteConfig } from "@/config/site";
import { ogContentType, ogImage, ogSize, segmentsText } from "@/lib/og";

export const alt = `${segmentsText(privacyPolicy.title)} — ${siteConfig.name}`;
export const size = ogSize;
export const contentType = ogContentType;

/** Privacy share card. */
export default function OpengraphImage() {
  return ogImage({
    kicker: privacyPolicy.label,
    title: privacyPolicy.title,
    body: privacyPolicy.description,
  });
}
