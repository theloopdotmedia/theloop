"use client";

import {
  m,
  type MotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef } from "react";

import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import {
  SectionLabel,
  type SectionPosition,
} from "@/components/ui/section-label";

const MANIFESTO =
  "Most AI work stops at the demo. We build what comes after: agents that run in production, products people trust, and brands that make them feel considered";

const KEYWORDS = [
  "Agentic systems",
  "MCP servers",
  "RAG pipelines",
  "Full-stack products",
  "Brand systems",
];

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return <m.span style={{ opacity }}>{children}</m.span>;
}

/** Scroll-scrubbed statement: words light up as you read down the page. */
export function Manifesto({ index, total }: SectionPosition) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.5"],
  });
  const words = MANIFESTO.split(" ");

  return (
    <Section size="lg" aria-labelledby="manifesto-title">
      <Container>
        <SectionLabel index={index} total={total}>
          Manifesto
        </SectionLabel>
        <h2 id="manifesto-title" className="sr-only">
          Manifesto
        </h2>
        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <p
            ref={ref}
            className="text-[clamp(1.875rem,4.4vw,4.5rem)] leading-[1.02] font-medium tracking-[-0.045em] text-balance lg:col-span-10"
          >
            {words.map((word, i) => (
              <span key={i}>
                {reduce ? (
                  word
                ) : (
                  <Word
                    progress={scrollYProgress}
                    range={[i / words.length, (i + 1) / words.length]}
                  >
                    {word}
                  </Word>
                )}
                {i === words.length - 1 ? (
                  <span aria-hidden className="stop" />
                ) : (
                  " "
                )}
              </span>
            ))}
          </p>
        </div>
        <Reveal
          as="ul"
          className="mt-14 flex flex-wrap gap-2 label text-muted lg:ml-[calc(100%/12*2)]"
        >
          {KEYWORDS.map((keyword) => (
            <li
              key={keyword}
              className="rounded-full border border-border px-3.5 py-2"
            >
              {keyword}
            </li>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
