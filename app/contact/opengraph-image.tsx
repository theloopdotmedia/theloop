import { contactPage } from "@/config/contact";
import { siteConfig } from "@/config/site";
import { ogContentType, ogImage, ogSize, segmentsText } from "@/lib/og";

export const alt = `${segmentsText(contactPage.title)} — ${siteConfig.name}`;
export const size = ogSize;
export const contentType = ogContentType;

/** Contact share card. */
export default function OpengraphImage() {
  return ogImage({
    kicker: contactPage.label,
    title: contactPage.title,
    body: contactPage.metaDescription(siteConfig.replyTime),
  });
}
