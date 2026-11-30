import Link from "next/link";

import { Reveal, SplitText } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";
import { pillars } from "@/config/services";

/**
 * Three pillars as sticky stacked cards: each one pins below the header and
 * the next slides over it, offset so the stack stays readable.
 */
export function Capabilities({
  index,
  total,
}: {
  index: number;
  total: number;
}) {
  return (
    <section className="py-24 sm:py-36" aria-labelledby="capabilities-title">
      <Container>
        <SectionLabel
          index={index}
          total={total}
          meta={`${pillars.length} disciplines · 1 team`}
        >
          Capabilities
        </SectionLabel>
        <div className="mt-12 flex flex-wrap items-end justify-between gap-6">
          <SplitText
            as="h2"
            id="capabilities-title"
            stop
            text={[{ text: "What we" }, { text: "do", tone: "dim" }]}
            className="display-lg"
          />
          <Link
            href="/services"
            className="label text-muted transition-colors hover:text-foreground"
          >
            All services →
          </Link>
        </div>

        <ol className="mt-16 grid gap-6">
          {pillars.map((pillar, i) => (
            <li
              key={pillar.id}
              className="sticky"
              style={{ top: `calc(var(--header-h) + 1rem + ${i * 1.75}rem)` }}
            >
              <article className="grid gap-10 rounded-md border border-border bg-surface p-6 sm:p-10 lg:min-h-[68vh] lg:grid-cols-12 lg:gap-8 lg:p-14">
                <div className="flex flex-col justify-between gap-10 lg:col-span-6">
                  <div>
                    <p className="label text-accent">
                      {(i + 1).toString().padStart(2, "0")}
                    </p>
                    <h3 className="mt-6 display-md text-balance">
                      {pillar.lead}{" "}
                      <span className="text-dim">{pillar.rest}</span>
                      <span aria-hidden className="stop" />
                    </h3>
                  </div>
                  <p className="max-w-[44ch] text-lg text-pretty text-muted">
                    {pillar.summary}
                  </p>
                </div>
                <div className="flex flex-col justify-between gap-10 lg:col-span-5 lg:col-start-8">
                  <ul className="grid">
                    {pillar.services.map((service) => (
                      <li
                        key={service.id}
                        className="grid gap-1 border-t border-border py-4 last:border-b"
                      >
                        <span className="text-lg font-medium tracking-[-0.02em]">
                          {service.title}
                        </span>
                        <span className="text-[0.9375rem] text-pretty text-muted">
                          {service.summary}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <Reveal as="ul" className="flex flex-wrap gap-2">
                    {pillar.deliverables.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-border-strong px-3 py-1.5 label text-muted"
                      >
                        {item}
                      </li>
                    ))}
                  </Reveal>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
