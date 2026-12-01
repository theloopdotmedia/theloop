import { Magnetic } from "@/components/motion/magnetic";
import { type Segment, SplitText } from "@/components/motion/split-text";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { CopyEmail } from "@/components/ui/copy-email";
import { Mark } from "@/components/ui/logo";
import { Section } from "@/components/ui/section";
import {
  SectionLabel,
  type SectionPosition,
} from "@/components/ui/section-label";
import { StatusDot } from "@/components/ui/status-dot";
import { siteConfig } from "@/config/site";

interface CtaProps extends Partial<SectionPosition> {
  title?: Segment[];
}

const defaultTitle: Segment[] = [
  { text: "Got an idea?" },
  { text: "Let's close the loop", tone: "dim" },
];

/** Closing call to action, shared by every page. */
export function Cta({ index, total, title = defaultTitle }: CtaProps) {
  return (
    <Section size="lg" aria-labelledby="cta-title">
      <Container>
        <SectionLabel
          index={index}
          total={total}
          meta={<StatusDot>{siteConfig.status}</StatusDot>}
        >
          Next step
        </SectionLabel>
        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-end">
          <SplitText
            as="h2"
            id="cta-title"
            stop
            text={title}
            className="display-xl text-balance lg:col-span-9"
          />
          <div className="hidden justify-end lg:col-span-3 lg:flex">
            <Mark
              orbit
              period={6000}
              className="w-full max-w-[12rem] text-foreground"
            />
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-8 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <Magnetic strength={0.4}>
            <Button href="/contact" size="lg">
              Start a project
            </Button>
          </Magnetic>
          <div className="grid gap-2 sm:justify-items-end">
            <span className="label text-muted">Or write to us</span>
            <CopyEmail linkClassName="text-xl font-medium tracking-[-0.02em]" />
          </div>
        </div>
      </Container>
    </Section>
  );
}
