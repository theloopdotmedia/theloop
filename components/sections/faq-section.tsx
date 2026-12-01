import { SplitText } from "@/components/motion/split-text";
import { FaqList } from "@/components/sections/faq";
import type { SectionProps } from "@/components/sections/page-sections";
import { Container } from "@/components/ui/container";
import { JsonLd } from "@/components/ui/json-ld";
import { Section } from "@/components/ui/section";
import { SectionLabel } from "@/components/ui/section-label";
import { sectionCopy } from "@/config/sections";
import { faqJsonLd } from "@/lib/seo";
import { headlineSegments } from "@/lib/utils";

/** FAQ beside its headline, published as FAQPage structured data too. */
export function FaqSection({
  section,
  index,
  total,
}: SectionProps<"SectionFaq">) {
  const { faqs } = section;

  return (
    <Section aria-labelledby="faq-title">
      <JsonLd data={faqJsonLd(faqs)} />
      <Container>
        <SectionLabel
          index={index}
          total={total}
          meta={sectionCopy.faq.meta(faqs.length)}
        >
          {section.label}
        </SectionLabel>
        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <SplitText
            as="h2"
            id="faq-title"
            stop
            text={headlineSegments(section)}
            className="display-md lg:col-span-4"
          />
          <div className="lg:col-span-8">
            <FaqList items={faqs} />
          </div>
        </div>
      </Container>
    </Section>
  );
}
