import { SplitText } from "@/components/motion/split-text";
import { WorkList } from "@/components/sections/work-list";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import {
  SectionLabel,
  type SectionPosition,
} from "@/components/ui/section-label";
import { projects } from "@/config/projects";
import { pad } from "@/lib/utils";

export function SelectedWork({ index, total }: SectionPosition) {
  const years = projects.map((project) => Number(project.year));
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
          meta={`${pad(projects.length)} projects · ${range}`}
        >
          Selected work
        </SectionLabel>
        <div className="mt-12 mb-14 flex flex-wrap items-end justify-between gap-6">
          <SplitText
            as="h2"
            id="work-title"
            stop
            text={[{ text: "Work that" }, { text: "ships", tone: "dim" }]}
            className="display-lg"
          />
          <Button href="/work" variant="secondary">
            All work
          </Button>
        </div>
        <WorkList projects={projects} />
        <p className="mt-6 label text-dim">
          Names and details are illustrative.
        </p>
      </Container>
    </Section>
  );
}
