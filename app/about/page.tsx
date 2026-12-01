import type { Metadata } from "next";

import { Counter } from "@/components/motion/counter";
import { Reveal } from "@/components/motion/reveal";
import { SplitText } from "@/components/motion/split-text";
import { Cta } from "@/components/sections/cta";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { Mark } from "@/components/ui/logo";
import { Section } from "@/components/ui/section";
import { SectionLabel } from "@/components/ui/section-label";
import { Stat } from "@/components/ui/stat";
import { aboutPage, founder, howWeWork, story, values } from "@/config/about";
import { siteConfig } from "@/config/site";
import { principles, stats } from "@/config/studio";
import { pageMetadata } from "@/lib/seo";
import { pad } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: aboutPage.label,
  description: aboutPage.metaDescription,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        label={aboutPage.label}
        meta={`${siteConfig.location.city}, ${siteConfig.location.country}`}
        title={aboutPage.title}
        description={aboutPage.description}
      />

      {/* Story */}
      <Section aria-labelledby="story-title">
        <Container>
          <SectionLabel>{story.label}</SectionLabel>
          <h2 id="story-title" className="sr-only">
            {story.title}
          </h2>
          <div className="mt-12 grid gap-12 lg:grid-cols-12">
            <div className="flex lg:col-span-4">
              <Mark orbit className="w-full max-w-[16rem] text-foreground" />
            </div>
            <Reveal className="grid gap-8 text-[clamp(1.25rem,2.1vw,1.75rem)] leading-[1.3] tracking-[-0.025em] text-pretty lg:col-span-7 lg:col-start-6">
              {story.paragraphs.map((paragraph, i) => (
                <p key={i} className={i > 0 ? "text-muted" : undefined}>
                  {paragraph}
                </p>
              ))}
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Values */}
      <Section aria-labelledby="values-title">
        <Container>
          <SectionLabel meta={values.meta}>{values.label}</SectionLabel>
          <h2 id="values-title" className="sr-only">
            {values.label}
          </h2>
          <ul className="mt-12 hairline-grid md:grid-cols-3">
            {values.items.map((value) => (
              <li
                key={value.title}
                className="flex min-h-64 flex-col justify-between gap-10 bg-background p-7 sm:p-9"
              >
                <h3 className="display-sm">
                  {value.title}
                  <span aria-hidden className="stop" />
                </h3>
                <p className="max-w-[36ch] text-pretty text-muted">
                  {value.body}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* How we work */}
      <Section aria-labelledby="how-title">
        <Container>
          <SectionLabel meta={howWeWork.meta(principles.length)}>
            {howWeWork.label}
          </SectionLabel>
          <div className="mt-12 grid gap-12 lg:grid-cols-12">
            <SplitText
              as="h2"
              id="how-title"
              stop
              text={howWeWork.title}
              className="display-md lg:col-span-4"
            />
            <ol className="lg:col-span-8">
              {principles.map((principle, i) => (
                <Reveal
                  as="li"
                  key={principle.title}
                  className="grid grid-cols-[3rem_1fr] gap-4 border-t border-border py-7 last:border-b sm:grid-cols-[4rem_1fr_1fr] sm:gap-8"
                >
                  <span className="pt-1.5 label text-accent">{pad(i + 1)}</span>
                  <h3 className="text-2xl font-medium tracking-[-0.03em]">
                    {principle.title}
                  </h3>
                  <p className="col-start-2 text-pretty text-muted sm:col-start-auto">
                    {principle.body}
                  </p>
                </Reveal>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      {/* Founder */}
      <Section aria-labelledby="founder-title">
        <Container>
          <SectionLabel>{founder.label}</SectionLabel>
          <div className="mt-12 grid gap-10 card p-7 sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 id="founder-title" className="display-sm">
                {founder.name}
                <span aria-hidden className="stop" />
              </h2>
              <p className="mt-4 label text-muted">{founder.role}</p>
            </div>
            <div className="grid gap-6 lg:col-span-6 lg:col-start-7">
              <p className="text-lg text-pretty text-muted">{founder.bio}</p>
              <a
                href={founder.link.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 label text-foreground transition-colors hover:text-accent"
              >
                {founder.link.label}
              </a>
            </div>
          </div>
          <dl className="mt-4 hairline-grid grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col gap-3 bg-background p-6 sm:p-8"
              >
                <Stat label={stat.label} size="sm">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </Stat>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

      <Cta />
    </>
  );
}
