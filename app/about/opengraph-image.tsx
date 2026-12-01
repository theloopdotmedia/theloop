import { ogContentType, ogSize, pageOgAlt, pageOgImage } from "@/lib/og";

export const alt = pageOgAlt("/about");
export const size = ogSize;
export const contentType = ogContentType;

/** About share card, from the page in Contentful. */
export default function OpengraphImage() {
  return pageOgImage("about");
}
