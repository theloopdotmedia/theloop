import { Reveal } from "@/components/motion/reveal";
import { SplitText } from "@/components/motion/split-text";
import type { SectionProps } from "@/components/sections/page-sections";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionLabel } from "@/components/ui/section-label";
import { headlineSegments } from "@/lib/utils";

/** Ways to work together, as three cards. */
export function Engagements({
  section,
  index,
  total,
}: SectionProps<"SectionEngagements">) {
  return (
    <Section aria-labelledby="engage-title">
      <Container>
        <SectionLabel index={index} total={total} meta={section.meta}>
          {section.label}
        </SectionLabel>
        <SplitText
          as="h2"
          id="engage-title"
          stop
          text={headlineSegments(section)}
          className="mt-12 display-lg"
        />
        <ul className="mt-14 grid gap-4 md:grid-cols-3">
          {section.engagements.map((engagement, i) => (
            <Reveal
              as="li"
              key={engagement.sys.id}
              delay={i * 80}
              className="flex flex-col justify-between gap-12 card p-7 sm:p-9"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="display-sm">
                    {engagement.title}
                    <span aria-hidden className="stop" />
                  </h3>
                  <span className="label text-muted">
                    {engagement.duration}
                  </span>
                </div>
                <p className="mt-6 text-pretty text-muted">{engagement.body}</p>
              </div>
              <ul className="grid gap-2 border-t border-border pt-6">
                {engagement.includes.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span
                      aria-hidden
                      className="h-1 w-1 rounded-full bg-signal"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
