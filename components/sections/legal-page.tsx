import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";
import { type LegalDocument, legalPage } from "@/config/legal";
import { pad } from "@/lib/utils";

/** A legal document: page hero, then numbered sections of plain text. */
export function LegalPage({ content }: { content: LegalDocument }) {
  return (
    <>
      <PageHero
        label={content.label}
        meta={legalPage.updated(content.updated)}
        title={content.title}
        description={content.description}
      />
      <section className="pb-20 sm:pb-28">
        <Container>
          <SectionLabel meta={legalPage.sections(content.sections.length)}>
            {legalPage.contents}
          </SectionLabel>
          <ol className="mt-12">
            {content.sections.map((section, i) => (
              <li
                key={section.title}
                className="grid gap-4 border-t border-border py-8 first:border-t-0 first:pt-0 lg:grid-cols-12 lg:gap-8"
              >
                <h2 className="flex items-baseline gap-4 text-xl font-medium tracking-[-0.025em] lg:col-span-4">
                  <span className="label text-accent">{pad(i + 1)}</span>
                  {section.title}
                </h2>
                <div className="grid max-w-[62ch] gap-4 text-pretty text-muted lg:col-span-7 lg:col-start-6">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </>
  );
}
