import { Reveal } from "@/components/motion/reveal";
import { SplitText } from "@/components/motion/split-text";
import type { SectionProps } from "@/components/sections/page-sections";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionLabel } from "@/components/ui/section-label";
import { Tag } from "@/components/ui/tag";
import { sectionCopy } from "@/config/sections";
import { headlineSegments } from "@/lib/utils";

/** One full section per pillar, anchored at #key for the services nav. */
export function PillarDetails({ section }: SectionProps<"SectionPillars">) {
  const { pillars } = section;

  return pillars.map((pillar, i) => (
    <Section
      key={pillar.sys.id}
      id={pillar.key}
      aria-labelledby={`${pillar.key}-title`}
      className="scroll-mt-20"
    >
      <Container>
        <SectionLabel
          index={i + 1}
          total={pillars.length}
          meta={sectionCopy.pillars.services(pillar.services.length)}
        >
          {pillar.title}
        </SectionLabel>
        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SplitText
              as="h2"
              id={`${pillar.key}-title`}
              stop
              text={headlineSegments(pillar)}
              className="display-md text-balance"
            />
            <p className="mt-8 max-w-[44ch] text-lg text-pretty text-muted">
              {pillar.summary}
            </p>
          </div>
          <div className="grid content-start gap-10 lg:col-span-5 lg:col-start-8">
            <ul>
              {pillar.services.map((service) => (
                <Reveal
                  as="li"
                  key={service.sys.id}
                  className="grid gap-2 border-t border-border py-6 last:border-b"
                >
                  <h3 className="text-xl font-medium tracking-[-0.025em]">
                    {service.title}
                  </h3>
                  <p className="text-pretty text-muted">{service.summary}</p>
                  <p className="mt-2 label text-dim">
                    {service.capabilities.join(" · ")}
                  </p>
                </Reveal>
              ))}
            </ul>
            <div>
              <p className="label text-muted">
                {sectionCopy.pillars.deliverables}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {pillar.deliverables.map((item) => (
                  <Tag as="li" key={item}>
                    {item}
                  </Tag>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  ));
}
