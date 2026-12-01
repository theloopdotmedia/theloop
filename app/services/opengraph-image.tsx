import { ogContentType, ogSize, pageOgAlt, pageOgImage } from "@/lib/og";

export const alt = pageOgAlt("/services");
export const size = ogSize;
export const contentType = ogContentType;

/** Services share card, from the page in Contentful. */
export default function OpengraphImage() {
  return pageOgImage("services");
}
