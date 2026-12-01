import { Reveal } from "@/components/motion/reveal";
import type { SectionProps } from "@/components/sections/page-sections";
import { Container } from "@/components/ui/container";
import { Mark } from "@/components/ui/logo";
import { Section } from "@/components/ui/section";
import { SectionLabel } from "@/components/ui/section-label";

/** Paragraphs beside the mark; the first at full strength, the rest muted. */
export function Story({ section, index, total }: SectionProps<"SectionStory">) {
  // Editors separate paragraphs with a blank line.
  const paragraphs = section.body.split(/\n\s*\n/).filter(Boolean);

  return (
    <Section aria-labelledby="story-title">
      <Container>
        <SectionLabel index={index} total={total}>
          {section.label}
        </SectionLabel>
        <h2 id="story-title" className="sr-only">
          {section.headline}
        </h2>
        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <div className="flex lg:col-span-4">
            <Mark orbit className="w-full max-w-[16rem] text-foreground" />
          </div>
          <Reveal className="grid gap-8 text-[clamp(1.25rem,2.1vw,1.75rem)] leading-[1.3] tracking-[-0.025em] text-pretty lg:col-span-7 lg:col-start-6">
            {paragraphs.map((paragraph, i) => (
              <p key={i} className={i > 0 ? "text-muted" : undefined}>
                {paragraph}
              </p>
            ))}
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
