import { Counter } from "@/components/motion/counter";
import type { SectionProps } from "@/components/sections/page-sections";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionLabel } from "@/components/ui/section-label";
import { Stat } from "@/components/ui/stat";

/** Founder card with the studio's numbers below. */
export function Founder({
  section,
  index,
  total,
}: SectionProps<"SectionFounder">) {
  return (
    <Section aria-labelledby="founder-title">
      <Container>
        <SectionLabel index={index} total={total}>
          {section.label}
        </SectionLabel>
        <div className="mt-12 grid gap-10 card p-7 sm:p-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="founder-title" className="display-sm">
              {section.name}
              <span aria-hidden className="stop" />
            </h2>
            <p className="mt-4 label text-muted">{section.role}</p>
          </div>
          <div className="grid gap-6 lg:col-span-6 lg:col-start-7">
            <p className="text-lg text-pretty text-muted">{section.bio}</p>
            <a
              href={section.linkUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 label text-foreground transition-colors hover:text-accent"
            >
              {section.linkLabel}
            </a>
          </div>
        </div>
        <dl className="mt-4 hairline-grid grid-cols-2 lg:grid-cols-4">
          {section.stats.map((stat) => (
            <div
              key={stat.sys.id}
              className="flex flex-col gap-3 bg-background p-6 sm:p-8"
            >
              <Stat label={stat.label} size="sm">
                <Counter value={stat.value} suffix={stat.suffix ?? undefined} />
              </Stat>
            </div>
          ))}
        </dl>
      </Container>
    </Section>
  );
}
