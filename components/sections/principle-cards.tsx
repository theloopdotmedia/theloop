import type { SectionProps } from "@/components/sections/page-sections";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionLabel } from "@/components/ui/section-label";

/** Principles as a three-up grid of cards, e.g. the studio's values. */
export function PrincipleCards({
  section,
  index,
  total,
}: SectionProps<"SectionPrinciples">) {
  const id = `${section.sys.id}-title`;

  return (
    <Section aria-labelledby={id}>
      <Container>
        <SectionLabel index={index} total={total} meta={section.meta}>
          {section.label}
        </SectionLabel>
        <h2 id={id} className="sr-only">
          {section.headline}
        </h2>
        <ul className="mt-12 hairline-grid md:grid-cols-3">
          {section.items.map((item) => (
            <li
              key={item.sys.id}
              className="flex min-h-64 flex-col justify-between gap-10 bg-background p-7 sm:p-9"
            >
              <h3 className="display-sm">
                {item.title}
                <span aria-hidden className="stop" />
              </h3>
              <p className="max-w-[36ch] text-pretty text-muted">{item.body}</p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
