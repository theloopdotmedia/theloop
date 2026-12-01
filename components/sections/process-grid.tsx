import type { SectionProps } from "@/components/sections/page-sections";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionLabel } from "@/components/ui/section-label";
import { sectionCopy } from "@/config/sections";
import { pad } from "@/lib/utils";

/** Compact four-up process summary. */
export function ProcessGrid({
  section,
  index,
  total,
}: SectionProps<"SectionProcess">) {
  const { steps } = section;

  return (
    <Section aria-labelledby="steps-title">
      <Container>
        <SectionLabel
          index={index}
          total={total}
          meta={sectionCopy.process.grid(steps.length)}
        >
          {section.label}
        </SectionLabel>
        <h2 id="steps-title" className="sr-only">
          {section.headline}
        </h2>
        <ol className="mt-12 hairline-grid sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li
              key={step.sys.id}
              className="flex flex-col gap-6 bg-background p-7"
            >
              <span className="label text-accent">
                {pad(i + 1)} · {step.duration}
              </span>
              <h3 className="text-2xl font-medium tracking-[-0.03em]">
                {step.title}
                <span aria-hidden className="stop" />
              </h3>
              <p className="text-pretty text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
