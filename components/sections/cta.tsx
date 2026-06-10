import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { LogoMark } from "@/components/ui/logo";
import { Reveal } from "@/components/ui/reveal";

interface CtaProps {
  title?: string;
  description?: string;
}

/** Full-width closing call to action, reused at the foot of most pages. */
export function Cta({
  title = "Have something in mind?",
  description = "Tell us what you're building. We'll tell you the sharpest way to build it with AI.",
}: CtaProps) {
  return (
    <section className="border-t border-border py-24 sm:py-32">
      <Container>
        <Reveal className="relative overflow-hidden rounded-card border border-border bg-foreground px-8 py-16 text-center text-background sm:px-16 sm:py-20">
          {/* Slow-spinning ring in the corner — "always in the loop". */}
          <LogoMark
            aria-hidden
            title=""
            className="animate-spin-slow pointer-events-none absolute -top-24 -right-24 h-72 w-72 text-background/5"
          />
          <LogoMark
            aria-hidden
            className="mx-auto h-10 w-10 text-background/80"
          />
          <h2 className="mx-auto mt-6 max-w-2xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-background/70">
            {description}
          </p>
          <div className="mt-8 flex justify-center">
            <Button href="/contact" size="lg">
              Start a project
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
