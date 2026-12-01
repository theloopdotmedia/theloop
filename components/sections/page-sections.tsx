import { Engagements } from "@/components/sections/engagements";
import { FaqSection } from "@/components/sections/faq-section";
import { Founder } from "@/components/sections/founder";
import { Manifesto } from "@/components/sections/manifesto";
import { Numbers } from "@/components/sections/numbers";
import { PillarDetails } from "@/components/sections/pillar-details";
import { PillarStack } from "@/components/sections/pillar-stack";
import { PrincipleCards } from "@/components/sections/principle-cards";
import { PrincipleList } from "@/components/sections/principle-list";
import { ProcessGrid } from "@/components/sections/process-grid";
import { ProcessTimeline } from "@/components/sections/process-timeline";
import { SelectedWork } from "@/components/sections/selected-work";
import { Story } from "@/components/sections/story";
import type { SectionPosition } from "@/components/ui/section-label";
import type { Section, SectionOf } from "@/lib/content";

/** Props for a section component rendered from a Contentful entry. */
export type SectionProps<T extends Section["__typename"]> = {
  section: SectionOf<T>;
} & Partial<SectionPosition>;

function PageSection(props: { section: Section } & Partial<SectionPosition>) {
  const { section, ...position } = props;
  switch (section.__typename) {
    case "SectionManifesto":
      return <Manifesto section={section} {...position} />;
    case "SectionPillars":
      return section.layout === "stack" ? (
        <PillarStack section={section} {...position} />
      ) : (
        <PillarDetails section={section} />
      );
    case "SectionWork":
      return <SelectedWork section={section} {...position} />;
    case "SectionProcess":
      return section.layout === "timeline" ? (
        <ProcessTimeline section={section} {...position} />
      ) : (
        <ProcessGrid section={section} {...position} />
      );
    case "SectionStats":
      return <Numbers section={section} {...position} />;
    case "SectionStory":
      return <Story section={section} {...position} />;
    case "SectionPrinciples":
      return section.layout === "cards" ? (
        <PrincipleCards section={section} {...position} />
      ) : (
        <PrincipleList section={section} {...position} />
      );
    case "SectionFounder":
      return <Founder section={section} {...position} />;
    case "SectionEngagements":
      return <Engagements section={section} {...position} />;
    case "SectionFaq":
      return <FaqSection section={section} {...position} />;
  }
}

interface PageSectionsProps {
  sections: Section[];
  /** Number the sections out of this total (home counts the closing CTA). */
  total?: number;
}

/** A page's body, in the order editors arranged it in Contentful. */
export function PageSections({ sections, total }: PageSectionsProps) {
  return sections.map((section, i) => (
    <PageSection
      key={section.sys.id}
      section={section}
      {...(total ? { index: i + 1, total } : {})}
    />
  ));
}
