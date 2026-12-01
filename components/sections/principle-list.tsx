import { Reveal } from "@/components/motion/reveal";
import { SplitText } from "@/components/motion/split-text";
import type { SectionProps } from "@/components/sections/page-sections";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionLabel } from "@/components/ui/section-label";
import { sectionCopy } from "@/config/sections";
import { headlineSegments, pad } from "@/lib/utils";

/** Principles as numbered rows beside a headline, e.g. how we work. */
export function PrincipleList({
  section,
  index,
  total,
}: SectionProps<"SectionPrinciples">) {
  const { items } = section;
  const id = `${section.sys.id}-title`;

  return (
    <Section aria-labelledby={id}>
      <Container>
        <SectionLabel
          index={index}
          total={total}
          meta={section.meta ?? sectionCopy.principles.meta(items.length)}
        >
          {section.label}
        </SectionLabel>
        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <SplitText
            as="h2"
            id={id}
            stop
            text={headlineSegments(section)}
            className="display-md lg:col-span-4"
          />
          <ol className="lg:col-span-8">
            {items.map((item, i) => (
              <Reveal
                as="li"
                key={item.sys.id}
                className="grid grid-cols-[3rem_1fr] gap-4 border-t border-border py-7 last:border-b sm:grid-cols-[4rem_1fr_1fr] sm:gap-8"
              >
                <span className="pt-1.5 label text-accent">{pad(i + 1)}</span>
                <h3 className="text-2xl font-medium tracking-[-0.03em]">
                  {item.title}
                </h3>
                <p className="col-start-2 text-pretty text-muted sm:col-start-auto">
                  {item.body}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
