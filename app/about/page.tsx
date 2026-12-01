import type { Metadata } from "next";

import { Counter } from "@/components/motion/counter";
import { Reveal } from "@/components/motion/reveal";
import { SplitText } from "@/components/motion/split-text";
import { Cta } from "@/components/sections/cta";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { Mark } from "@/components/ui/logo";
import { SectionLabel } from "@/components/ui/section-label";
import { siteConfig } from "@/config/site";
import { principles, stats } from "@/config/studio";
import { pad } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About",
  description:
    "Loop is a small AI studio in Bangalore that designs, builds and brands AI products for founders and teams who want them to run in production.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    title: "Minimal by design",
    body: "Fewer moving parts and clearer systems. We cut what doesn't earn its place.",
  },
  {
    title: "Smart by content",
    body: "The intelligence lives in the work: the retrieval, the evals, the interface.",
  },
  {
    title: "Always in the loop",
    body: "Short cycles, visible progress and full ownership handed back to you.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About"
        meta={`${siteConfig.location.city}, ${siteConfig.location.country}`}
        title={[{ text: "Small on" }, { text: "purpose", tone: "dim" }]}
        description="Loop is an AI studio that designs, builds and brands. Senior people on your problem, a short path from idea to shipped, and a team that stays close to the work."
      />

      {/* Story */}
      <section className="py-20 sm:py-28" aria-labelledby="story-title">
        <Container>
          <SectionLabel>Story</SectionLabel>
          <h2 id="story-title" className="sr-only">
            Our story
          </h2>
          <div className="mt-12 grid gap-12 lg:grid-cols-12">
            <div className="flex lg:col-span-4">
              <Mark orbit className="w-full max-w-[16rem] text-foreground" />
            </div>
            <Reveal className="grid gap-8 text-[clamp(1.25rem,2.1vw,1.75rem)] leading-[1.3] tracking-[-0.025em] text-pretty lg:col-span-7 lg:col-start-6">
              <p>
                Loop started as an AI media brand under one line: minimal by
                design, smart by content, always in the loop. Building it taught
                us how far most AI work falls short after the demo.
              </p>
              <p className="text-muted">
                So we turned the studio toward the part that comes after. We
                design agentic systems, build MCP servers, architect retrieval
                that stays grounded, and evaluate models so they hold up in
                production. Then we wrap the work in product design and a brand
                that make it feel considered.
              </p>
              <p className="text-muted">
                We&apos;re small on purpose. That means senior hands on your
                problem and a studio that hands everything back to you at the
                end: code, evals, design files and docs.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="py-20 sm:py-28" aria-labelledby="values-title">
        <Container>
          <SectionLabel meta="From the 2025 brand">Values</SectionLabel>
          <h2 id="values-title" className="sr-only">
            Values
          </h2>
          <ul className="mt-12 grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-3">
            {values.map((value) => (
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
      </section>

      {/* How we work */}
      <section className="py-20 sm:py-28" aria-labelledby="how-title">
        <Container>
          <SectionLabel meta={`${principles.length} principles`}>
            How we work
          </SectionLabel>
          <div className="mt-12 grid gap-12 lg:grid-cols-12">
            <SplitText
              as="h2"
              id="how-title"
              stop
              text={[{ text: "Rules we" }, { text: "keep", tone: "dim" }]}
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
      </section>

      {/* Founder */}
      <section className="py-20 sm:py-28" aria-labelledby="founder-title">
        <Container>
          <SectionLabel>Founder</SectionLabel>
          <div className="mt-12 grid gap-10 rounded-md border border-border bg-surface p-7 sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 id="founder-title" className="display-sm">
                Nithin Pradeep
                <span aria-hidden className="stop" />
              </h2>
              <p className="mt-4 label text-muted">
                Founder · Engineer &amp; designer
              </p>
            </div>
            <div className="grid gap-6 lg:col-span-6 lg:col-start-7">
              <p className="text-lg text-pretty text-muted">
                An engineer-designer who has shipped AI products and full-stack
                platforms across startups and enterprises. Loop pairs deep
                technical work with a designer&apos;s eye, so what we build is
                both capable and a pleasure to use.
              </p>
              <a
                href="https://portfolio-nithin.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 label text-foreground transition-colors hover:text-accent"
              >
                Portfolio ↗
              </a>
            </div>
          </div>
          <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border bg-border lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col gap-3 bg-background p-6 sm:p-8"
              >
                <dt className="order-2 label text-muted">{stat.label}</dt>
                <dd className="order-1 text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.9] font-medium tracking-[-0.055em]">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <Cta />
    </>
  );
}
