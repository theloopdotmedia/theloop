import Image from "next/image";

import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";
import { projectPage } from "@/config/projects";
import type { ContentImage } from "@/lib/content";
import { assetUrl, cn, pad } from "@/lib/utils";

/**
 * Case-study screenshots, each on a surface panel so light and dark UIs both
 * sit well in either theme. The first runs wide, the rest pair up, and an
 * odd one out at the end runs wide too. Captions are the asset descriptions.
 */
export function ProjectGallery({ images }: { images: ContentImage[] }) {
  const isWide = (i: number) =>
    i === 0 || (i === images.length - 1 && images.length % 2 === 0);

  return (
    <section className="pb-20 sm:pb-32">
      <Container>
        <SectionLabel meta={pad(images.length)}>
          {projectPage.gallery}
        </SectionLabel>
        <div className="mt-10 grid gap-x-4 gap-y-10 md:grid-cols-2">
          {images.map((image, i) => (
            <Reveal
              key={image.url}
              as="figure"
              className={cn("grid gap-4", isWide(i) && "md:col-span-2")}
            >
              <div className="rounded-md bg-surface p-[4%]">
                <Image
                  src={assetUrl(image.url)}
                  alt={image.description ?? ""}
                  width={image.width}
                  height={image.height}
                  sizes={isWide(i) ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
                  className="h-auto w-full rounded-sm drop-shadow-xl"
                />
              </div>
              {image.description ? (
                <figcaption className="flex gap-3 label text-muted">
                  <span className="text-dim">{pad(i + 1)}</span>
                  {image.description}
                </figcaption>
              ) : null}
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
