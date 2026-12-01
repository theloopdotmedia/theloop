import { SplitText } from "@/components/motion/split-text";
import type { SectionProps } from "@/components/sections/page-sections";
import { WorkList } from "@/components/sections/work-list";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionLabel } from "@/components/ui/section-label";
import { sectionCopy } from "@/config/sections";
import { ui } from "@/config/ui";
import { headlineSegments, pad } from "@/lib/utils";

/** Curated, numbered project list with a link to the full index. */
export function SelectedWork({
  section,
  index,
  total,
}: SectionProps<"SectionWork">) {
  const { projects } = section;
  const years = projects.map((project) => project.year);
  const range = `${Math.min(...years)}–${Math.max(...years)}`;

  return (
    <Section
      size="lg"
      id="work"
      className="scroll-mt-20"
      aria-labelledby="work-title"
    >
      <Container>
        <SectionLabel
          index={index}
          total={total}
          meta={sectionCopy.work.meta(pad(projects.length), range)}
        >
          {section.label}
        </SectionLabel>
        <div className="mt-12 mb-14 flex flex-wrap items-end justify-between gap-6">
          <SplitText
            as="h2"
            id="work-title"
            stop
            text={headlineSegments(section)}
            className="display-lg"
          />
          <Button href="/work" variant="secondary">
            {ui.allWork}
          </Button>
        </div>
        <WorkList projects={projects} />
        <p className="mt-6 label text-dim">{ui.illustrative}</p>
      </Container>
    </Section>
  );
}
