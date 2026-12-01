import type { Metadata } from "next";

import { Reveal } from "@/components/motion/reveal";
import { SplitText } from "@/components/motion/split-text";
import { Cta } from "@/components/sections/cta";
import { FaqList } from "@/components/sections/faq";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";
import { pillars } from "@/config/services";
import { engagements, faqs, process } from "@/config/studio";
import { pad } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description:
    "AI systems, product engineering and brand & experience from one team. Agentic systems, MCP servers, RAG, full-stack products, identity and websites.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        label="Services"
        meta={`${pillars.length} disciplines · 1 team`}
        title={[{ text: "Design, build" }, { text: "& brand", tone: "dim" }]}
        description="Most AI projects need more than a model. They need a product people can use and a brand they trust. We do all three, so nothing gets lost between agencies."
      >
        <nav aria-label="Disciplines" className="mt-14">
          <ul className="flex flex-wrap gap-2 label text-muted">
            {pillars.map((pillar, i) => (
              <li key={pillar.id}>
                <a
                  href={`#${pillar.id}`}
                  className="flex items-center gap-2 rounded-full border border-border-strong px-4 py-2.5 transition-colors hover:border-foreground hover:text-foreground"
                >
                  <span className="text-accent">{pad(i + 1)}</span>
                  {pillar.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      {pillars.map((pillar, i) => (
        <section
          key={pillar.id}
          id={pillar.id}
          aria-labelledby={`${pillar.id}-title`}
          className="scroll-mt-20 py-20 sm:py-28"
        >
          <Container>
            <SectionLabel
              index={i + 1}
              total={pillars.length}
              meta={`${pillar.services.length} services`}
            >
              {pillar.title}
            </SectionLabel>
            <div className="mt-12 grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <SplitText
                  as="h2"
                  id={`${pillar.id}-title`}
                  stop
                  text={[
                    { text: pillar.lead },
                    { text: pillar.rest, tone: "dim" },
                  ]}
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
                      key={service.id}
                      className="grid gap-2 border-t border-border py-6 last:border-b"
                    >
                      <h3 className="text-xl font-medium tracking-[-0.025em]">
                        {service.title}
                      </h3>
                      <p className="text-pretty text-muted">
                        {service.summary}
                      </p>
                      <p className="mt-2 label text-dim">
                        {service.capabilities.join(" · ")}
                      </p>
                    </Reveal>
                  ))}
                </ul>
                <div>
                  <p className="label text-muted">You get</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {pillar.deliverables.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-border-strong px-3 py-1.5 label text-muted"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Container>
        </section>
      ))}

      {/* Engagement models */}
      <section className="py-20 sm:py-28" aria-labelledby="engage-title">
        <Container>
          <SectionLabel meta="Fixed scope or ongoing">
            Ways to work together
          </SectionLabel>
          <SplitText
            as="h2"
            id="engage-title"
            stop
            text={[
              { text: "Start small," },
              { text: "then grow", tone: "dim" },
            ]}
            className="mt-12 display-lg"
          />
          <ul className="mt-14 grid gap-4 md:grid-cols-3">
            {engagements.map((engagement, i) => (
              <Reveal
                as="li"
                key={engagement.title}
                delay={i * 80}
                className="flex flex-col justify-between gap-12 rounded-md border border-border bg-surface p-7 sm:p-9"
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
                  <p className="mt-6 text-pretty text-muted">
                    {engagement.body}
                  </p>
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
      </section>

      {/* Process summary */}
      <section className="py-20 sm:py-28" aria-labelledby="steps-title">
        <Container>
          <SectionLabel meta={`${process.length} steps`}>Process</SectionLabel>
          <h2 id="steps-title" className="sr-only">
            Process
          </h2>
          <ol className="mt-12 grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step, i) => (
              <li
                key={step.title}
                className="flex flex-col gap-6 bg-background p-7"
              >
                <span className="label text-accent">
                  {pad(i + 1)} · {step.duration}
                </span>
                <h3 className="text-2xl font-medium tracking-[-0.03em]">
                  {step.title}
                  <span aria-hidden className="stop" />
                </h3>
                <p className="text-pretty text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* FAQ */}
      <section className="py-20 sm:py-28" aria-labelledby="faq-title">
        <Container>
          <SectionLabel meta={`${faqs.length} questions`}>FAQ</SectionLabel>
          <div className="mt-12 grid gap-12 lg:grid-cols-12">
            <SplitText
              as="h2"
              id="faq-title"
              stop
              text={[{ text: "Good" }, { text: "questions", tone: "dim" }]}
              className="display-md lg:col-span-4"
            />
            <div className="lg:col-span-8">
              <FaqList items={faqs} />
            </div>
          </div>
        </Container>
      </section>

      <Cta />
    </>
  );
}
