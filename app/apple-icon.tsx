import { markImage } from "@/lib/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** iOS home-screen icon; also the raster logo in structured data. */
export default function AppleIcon() {
  return markImage(size.width);
}
