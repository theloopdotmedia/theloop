import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { LogoMark } from "@/components/ui/logo";
import { Display, Lead } from "@/components/ui/typography";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Soft beige glow anchored to the brand mark. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-beige/5 blur-3xl"
      />
      <Container className="relative py-28 sm:py-36">
        <div className="reveal mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-sm text-beige/70">
            <LogoMark className="h-4 w-4 text-orange" />
            An AI studio
          </span>

          <Display className="mt-8">
            We build AI that
            <br />
            <span className="text-orange">earns its place</span>
          </Display>

          <Lead className="mx-auto mt-6 max-w-xl">
            Loop designs and ships AI-powered products, agentic systems, and the
            infrastructure behind them — for founders and teams who want real
            capability, not a chatbot bolted onto a page.
          </Lead>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href="/contact" size="lg">
              Start a project
            </Button>
            <Button href="/work" size="lg" variant="secondary">
              See our work
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
