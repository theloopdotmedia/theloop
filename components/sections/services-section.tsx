import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeader } from "@/components/ui/section";
import { services } from "@/config/services";

export function ServicesSection() {
  return (
    <Section className="border-t border-border">
      <SectionHeader
        eyebrow="What we do"
        title="Capabilities, end to end"
        description="From the first prototype to a system in production, we cover the full stack of building with AI."
      />

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <Reveal key={service.id} delay={index * 80}>
            <Card className="flex h-full flex-col">
              <span className="font-display text-3xl text-foreground/25">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-xl font-semibold tracking-tight">
                {service.title}
              </h3>
              <p className="mt-2 flex-1 text-pretty text-foreground/70">
                {service.summary}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {service.capabilities.map((capability) => (
                  <li
                    key={capability}
                    className="rounded-full border border-border px-3 py-1 text-xs text-foreground/60"
                  >
                    {capability}
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
