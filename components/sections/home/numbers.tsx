import { Counter } from "@/components/motion/counter";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Marquee } from "@/components/ui/marquee";
import { SectionLabel } from "@/components/ui/section-label";
import { services } from "@/config/services";
import { stats } from "@/config/studio";

const marqueeItems = [
  ...services.map((service) => service.title),
  "Evals & guardrails",
  "Websites",
];

export function Numbers({ index, total }: { index: number; total: number }) {
  return (
    <section className="py-24 sm:py-36" aria-labelledby="numbers-title">
      <Container>
        <SectionLabel index={index} total={total}>
          In numbers
        </SectionLabel>
        <h2 id="numbers-title" className="sr-only">
          Loop in numbers
        </h2>
        <dl className="mt-12 grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 80}
              className="flex flex-col gap-4 border-border py-8 pr-6 odd:border-r max-lg:border-b lg:border-r lg:not-first:pl-8 lg:last:border-r-0"
            >
              <dt className="order-2 label text-muted">{stat.label}</dt>
              <dd className="order-1 text-[clamp(3.5rem,8vw,8rem)] leading-[0.85] font-medium tracking-[-0.06em]">
                <Counter value={stat.value} suffix={stat.suffix} />
              </dd>
            </Reveal>
          ))}
        </dl>
      </Container>

      <div className="mt-24 border-y border-border py-8 sm:mt-32 sm:py-10">
        <Marquee
          label="What we do"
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
    </section>
  );
}
