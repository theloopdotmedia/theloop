"use client";

import {
  m,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState } from "react";

import { SplitText } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";
import { process, type Step } from "@/config/studio";
import { cn } from "@/lib/utils";

function StepCard({ step, index }: { step: Step; index: number }) {
  return (
    <article className="flex h-full flex-col justify-between gap-12 rounded-md border border-border bg-surface p-7 sm:p-10">
      <div className="flex items-start justify-between gap-6">
        <span className="text-[clamp(4rem,8vw,8rem)] leading-[0.8] font-medium tracking-[-0.06em] text-dim">
          {(index + 1).toString().padStart(2, "0")}
        </span>
        <span className="rounded-full border border-border-strong px-3 py-1.5 label text-muted">
          {step.duration}
        </span>
      </div>
      <div className="grid gap-5">
        <h3 className="display-sm">
          {step.title}
          <span aria-hidden className="stop" />
        </h3>
        <p className="max-w-[40ch] text-lg text-pretty text-muted">
          {step.body}
        </p>
        <ul className="flex flex-wrap gap-x-4 gap-y-2 label text-muted">
          {step.outputs.map((output) => (
            <li key={output} className="flex items-center gap-2">
              <span aria-hidden className="h-1 w-1 rounded-full bg-signal" />
              {output}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

/**
 * On large, tall-enough screens the section pins and the steps travel sideways as you
 * scroll, with the Signal dot tracking progress along a rail. Other
 * screens and reduced-motion visitors get a plain vertical list.
 */
export function Process({ index, total }: { index: number; total: number }) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0.05, 0.95], [0, -distance]);
  const dotLeft = useTransform(scrollYProgress, [0.05, 0.95], ["0%", "100%"]);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const step = Math.min(
      process.length - 1,
      Math.max(0, Math.floor(((value - 0.05) / 0.9) * process.length)),
    );
    setActiveStep(step);
  });

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const header = (id: string) => (
    <>
      <SectionLabel
        index={index}
        total={total}
        meta={`${process.length} steps · Discovery to handover`}
      >
        Process
      </SectionLabel>
      <SplitText
        as="h2"
        id={id}
        stop
        text={[{ text: "How we" }, { text: "work", tone: "dim" }]}
        className="mt-12 display-lg"
      />
    </>
  );

  return (
    <>
      {/* Vertical layout */}
      <section
        aria-labelledby="process-title"
        className={cn("py-24 sm:py-36", reduce ? "block" : "pin:hidden")}
      >
        <Container>
          {header("process-title")}
          <ol className="mt-14 grid gap-4 md:grid-cols-2">
            {process.map((step, i) => (
              <li key={step.title}>
                <StepCard step={step} index={i} />
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Pinned horizontal layout */}
      {reduce ? null : (
        <section
          ref={sectionRef}
          aria-labelledby="process-title-pinned"
          className="relative hidden h-[320vh] pin:block"
        >
          <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-(--header-h)">
            <Container>{header("process-title-pinned")}</Container>
            <m.div
              ref={trackRef}
              style={{ x }}
              className="mt-14 flex w-max gap-6 pr-10 pl-[max(2.5rem,calc((100vw-var(--container-page))/2+2.5rem))]"
            >
              {process.map((step, i) => (
                <div
                  key={step.title}
                  className={cn(
                    "h-[52vh] w-[38vw] max-w-[36rem] transition-opacity duration-500",
                    i === activeStep ? "opacity-100" : "opacity-55",
                  )}
                >
                  <StepCard step={step} index={i} />
                </div>
              ))}
            </m.div>
            <Container className="mt-10">
              <div className="relative h-px bg-border">
                <m.span
                  style={{ left: dotLeft }}
                  className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal"
                />
              </div>
            </Container>
          </div>
        </section>
      )}
    </>
  );
}
