import { ogImage } from "./og";

export const alt = "Faried, full-stack web apps and AI experiments";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return ogImage();
}
