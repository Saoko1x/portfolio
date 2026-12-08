import { og, OG_SIZE } from "@/components/og";

export const alt = "Saoko, solutions architect and full-stack engineer";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return og("Saoko.", "Solutions architect and full-stack engineer. I turn business problems into shipped products.");
}
