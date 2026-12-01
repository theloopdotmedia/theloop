import { workPage } from "@/config/projects";
import { siteConfig } from "@/config/site";
import { ogContentType, ogImage, ogSize, segmentsText } from "@/lib/og";

export const alt = `${segmentsText(workPage.title)} — ${siteConfig.name}`;
export const size = ogSize;
export const contentType = ogContentType;

/** Work share card. */
export default function OpengraphImage() {
  return ogImage({
    kicker: workPage.label,
    title: workPage.title,
    body: workPage.description,
  });
}
