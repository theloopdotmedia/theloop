import { Counter } from "@/components/motion/counter";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Marquee } from "@/components/ui/marquee";
import { Section } from "@/components/ui/section";
import {
  SectionLabel,
  type SectionPosition,
} from "@/components/ui/section-label";
import { Stat } from "@/components/ui/stat";
import { numbers } from "@/config/home";
import { services } from "@/config/services";
import { stats } from "@/config/studio";

const marqueeItems = [
  ...services.map((service) => service.title),
  ...numbers.marqueeExtras,
];

export function Numbers({ index, total }: SectionPosition) {
  return (
    <Section size="lg" aria-labelledby="numbers-title">
      <Container>
        <SectionLabel index={index} total={total}>
          {numbers.label}
        </SectionLabel>
        <h2 id="numbers-title" className="sr-only">
          {numbers.title}
        </h2>
        <dl className="mt-12 grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 80}
              className="flex flex-col gap-4 border-border py-8 pr-6 odd:border-r max-lg:border-b lg:border-r lg:not-first:pl-8 lg:last:border-r-0"
            >
              <Stat label={stat.label} size="lg">
                <Counter value={stat.value} suffix={stat.suffix} />
              </Stat>
            </Reveal>
          ))}
        </dl>
      </Container>

      <div className="mt-24 border-y border-border py-8 sm:mt-32 sm:py-10">
        <Marquee
          label={numbers.marqueeLabel}
          controlClassName="right-4 -bottom-[4.25rem] sm:right-8 sm:-bottom-[5rem] lg:right-10"
          duration={45}
          items={marqueeItems.map((item) => (
            <span
              key={item}
              className="flex items-center gap-8 pr-8 text-[clamp(2rem,5vw,4.5rem)] leading-none font-medium tracking-[-0.05em] sm:gap-12 sm:pr-12"
            >
              {item}
              <span
                aria-hidden
                className="h-3 w-3 rounded-full bg-signal sm:h-4 sm:w-4"
              />
            </span>
          ))}
        />
      </div>
    </Section>
  );
}
