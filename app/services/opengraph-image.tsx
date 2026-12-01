import { servicesPage } from "@/config/services";
import { siteConfig } from "@/config/site";
import { ogContentType, ogImage, ogSize, segmentsText } from "@/lib/og";

export const alt = `${segmentsText(servicesPage.title)} — ${siteConfig.name}`;
export const size = ogSize;
export const contentType = ogContentType;

/** Services share card. */
export default function OpengraphImage() {
  return ogImage({
    kicker: servicesPage.label,
    title: servicesPage.title,
    body: servicesPage.description,
  });
}
