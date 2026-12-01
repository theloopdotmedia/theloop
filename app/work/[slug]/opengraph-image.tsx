import { notFound } from "next/navigation";

import { projectPage, workPage } from "@/config/projects";
import { siteConfig } from "@/config/site";
import { getProject } from "@/lib/content";
import { ogContentType, ogImage, ogSize } from "@/lib/og";

interface ImageProps {
  params: Promise<{ slug: string }>;
}

/** One card per case study, so the alt text can name the project. */
export async function generateImageMetadata({ params }: ImageProps) {
  const project = await getProject((await params).slug, false);
  if (!project) return [];

  return [
    {
      id: "cover",
      alt: `${projectPage.imageAlt(project)} — ${siteConfig.name}`,
      size: ogSize,
      contentType: ogContentType,
    },
  ];
}

/** Case-study share card. */
export default async function OpengraphImage({ params }: ImageProps) {
  const project = await getProject((await params).slug, false);
  if (!project) notFound();

  return ogImage({
    kicker: `${workPage.label} · ${project.client}`,
    title: [{ text: project.title }, { text: project.category, tone: "dim" }],
    body: project.summary,
  });
}
