import type { Metadata } from "next";

import { Cta } from "@/components/sections/cta";
import { PageHeader } from "@/components/sections/page-header";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeader } from "@/components/ui/section";
import { services } from "@/config/services";

export const metadata: Metadata = {
  title: "About",
  description:
    "Loop is a small AI studio building products, agents, and infrastructure for founders and teams who want serious capability.",
};

const principles = [
  {
    title: "Minimal by design",
    body: "Less surface, fewer moving parts, clearer systems. We cut everything that doesn't earn its place.",
  },
  {
    title: "Smart by content",
    body: "The intelligence lives in the work — the retrieval, the evals, the prompts — not in the marketing.",
  },
  {
    title: "Always in the loop",
    body: "Tight cycles, visible progress, and full ownership handed back to you at the end.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="A studio for serious AI work"
        description="Loop builds AI-powered products and the systems behind them. We work with founders, product teams, and early-stage startups who want real capability — not a chatbot bolted onto a page."
      />

      <Section>
        <Reveal className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-6 text-lg text-pretty text-foreground/80">
            <p>
              Loop started from a simple frustration: most AI work stops at the
              demo. A flashy prototype, a wrapper around an API, and nothing
              that survives contact with real users or real data.
            </p>
            <p>
              We do the opposite. We design agentic systems, build MCP servers,
              architect retrieval that stays grounded, and fine-tune and
              evaluate models so they hold up in production. Then we wrap it in
              branding and product design that make it feel considered.
            </p>
            <p>
              We&apos;re small on purpose. That means senior hands on your
              problem, a short path from idea to shipped, and a studio that
              stays close to the work — always in the loop.
            </p>
          </div>

          <aside className="rounded-card border border-border bg-surface p-8">
            <h2 className="text-sm font-medium tracking-wide text-orange">
              Founder
            </h2>
            <p className="mt-4 text-xl font-semibold tracking-tight">
              Independent studio
            </p>
            <p className="mt-3 text-pretty text-foreground/70">
              Founded by an engineer-designer who&apos;s shipped AI products
              across startups and enterprises. Loop pairs deep technical work
              with a designer&apos;s eye — so what we build is both capable and
              a pleasure to use.
            </p>
          </aside>
        </Reveal>
      </Section>

      <Section className="border-t border-border">
        <SectionHeader eyebrow="How we think" title="Principles" />
        <Reveal className="mt-12 grid gap-px overflow-hidden rounded-card border border-border bg-border sm:grid-cols-3">
          {principles.map((principle) => (
            <div key={principle.title} className="bg-background p-7 sm:p-8">
              <h3 className="text-lg font-semibold tracking-tight">
                {principle.title}
              </h3>
              <p className="mt-2 text-pretty text-foreground/70">
                {principle.body}
              </p>
            </div>
          ))}
        </Reveal>
      </Section>

      <Section className="border-t border-border">
        <SectionHeader
          eyebrow="What we offer"
          title="Capabilities at a glance"
        />
        <Container className="mt-10 px-0">
          <Reveal as="ul" className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {services.map((service) => (
              <li
                key={service.id}
                className="flex items-baseline gap-3 border-b border-border py-4"
              >
                <span aria-hidden className="text-orange">
                  —
                </span>
                <span className="font-medium">{service.title}</span>
                <span className="text-foreground/50">{service.summary}</span>
              </li>
            ))}
          </Reveal>
        </Container>
      </Section>

      <Cta />
    </>
  );
}
