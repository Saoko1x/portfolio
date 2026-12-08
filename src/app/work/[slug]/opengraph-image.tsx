import { og, OG_SIZE } from "@/components/og";
import { PROJECTS } from "@/data/site";

export const alt = "Saoko project case study";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug)!;
  return og(p.name, p.summary);
}
