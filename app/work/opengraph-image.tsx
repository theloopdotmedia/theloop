import { ogContentType, ogSize, pageOgAlt, pageOgImage } from "@/lib/og";

export const alt = pageOgAlt("/work");
export const size = ogSize;
export const contentType = ogContentType;

/** Work share card, from the page in Contentful. */
export default function OpengraphImage() {
  return pageOgImage("work");
}
