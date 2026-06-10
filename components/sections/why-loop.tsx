import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeader } from "@/components/ui/section";

const reasons = [
  {
    title: "We ship, not slideware",
    body: "You get working software in production, with the evals and guardrails that keep it trustworthy — not a deck and a demo.",
  },
  {
    title: "Depth, not a wrapper",
    body: "Agents, MCP servers, fine-tuning, retrieval. We work at the layer most teams outsource and treat reliability as a feature.",
  },
  {
    title: "Designed to be lived with",
    body: "AI products are still products. We bring branding and product design so the result feels considered, not bolted on.",
  },
  {
    title: "Always in the loop",
    body: "Clear communication and tight feedback cycles. You see progress every week and own everything we build.",
  },
];

export function WhyLoop() {
  return (
    <Section className="border-t border-border">
      <SectionHeader
        eyebrow="Why Loop"
        title="Serious AI capability, minimal overhead"
        description="We're a small studio by design. That means senior hands on your problem and a short path from idea to shipped."
      />

      <Reveal className="mt-14 grid gap-px overflow-hidden rounded-card border border-border bg-border sm:grid-cols-2">
        {reasons.map((reason) => (
          <div key={reason.title} className="bg-background p-7 sm:p-8">
            <h3 className="text-lg font-semibold tracking-tight">
              {reason.title}
            </h3>
            <p className="mt-2 text-pretty text-foreground/70">{reason.body}</p>
          </div>
        ))}
      </Reveal>
    </Section>
  );
}
