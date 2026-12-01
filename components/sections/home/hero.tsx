import { Magnetic } from "@/components/motion/magnetic";
import { SplitText } from "@/components/motion/split-text";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { LiveClock } from "@/components/ui/live-clock";
import { Mark } from "@/components/ui/logo";
import { StatusDot } from "@/components/ui/status-dot";
import { siteConfig } from "@/config/site";

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col pt-[calc(var(--header-h)+1.5rem)] pb-10 sm:pb-14">
      <Container className="flex flex-1 flex-col">
        {/* Meta bar */}
        <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-border pt-4 label text-muted sm:grid-cols-3 lg:grid-cols-4">
          <div className="grid gap-1.5">
            <dt className="text-dim">Studio</dt>
            <dd className="text-foreground">AI, product &amp; brand</dd>
          </div>
          <div className="grid gap-1.5">
            <dt className="text-dim">Based in</dt>
            <dd className="text-foreground">
              {siteConfig.location.city} · <LiveClock />
            </dd>
          </div>
          <div className="grid gap-1.5">
            <dt className="text-dim">Status</dt>
            <dd className="text-foreground">
              <StatusDot>{siteConfig.status}</StatusDot>
            </dd>
          </div>
          <div className="hidden gap-1.5 lg:grid lg:justify-items-end">
            <dt className="text-dim">Index</dt>
            <dd className="text-foreground">Est. 2025 · v2.1</dd>
          </div>
        </dl>

        {/* Headline + mark */}
        <div className="grid flex-1 items-center gap-10 py-14 sm:py-20 lg:grid-cols-12 lg:gap-6">
          <SplitText
            as="h1"
            immediate
            delay={150}
            stop
            text={[
              { text: "AI studio that designs," },
              { text: "builds & brands", tone: "dim" },
            ]}
            className="text-[clamp(3rem,8.4vw,10rem)] leading-[0.9] font-medium tracking-[-0.06em] text-balance lg:col-span-9"
          />
          <div className="order-first flex justify-end lg:order-none lg:col-span-3">
            <Mark
              draw
              orbit
              title="Loop mark"
              className="h-auto w-20 text-foreground sm:w-28 lg:w-full lg:max-w-[19rem]"
            />
          </div>
        </div>

        {/* Lead + CTAs */}
        <div className="grid items-end gap-8 border-t border-border pt-6 lg:grid-cols-12">
          <p
            className="fade-in max-w-[46ch] text-lg text-pretty text-muted sm:text-xl lg:col-span-6"
            style={{ "--delay": "0.7s" } as React.CSSProperties}
          >
            We design, build and ship AI that runs in production, plus the
            products and brands around it. One team, from first prototype to
            launch.
          </p>
          <div
            className="fade-in flex flex-wrap items-center gap-3 lg:col-span-6 lg:justify-end"
            style={{ "--delay": "0.85s" } as React.CSSProperties}
          >
            <Magnetic>
              <Button href="/contact" size="lg">
                Start a project
              </Button>
            </Magnetic>
            <Button href="#work" variant="secondary" size="lg" arrow="down">
              See work
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
