import { type Segment, SplitText } from "@/components/motion/split-text";
import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";

interface PageHeroProps {
  label: string;
  title: Segment[];
  description?: React.ReactNode;
  meta?: React.ReactNode;
  children?: React.ReactNode;
}

/** Opening block for inner pages: label row, two-tone title, lead. */
export function PageHero({
  label,
  title,
  description,
  meta,
  children,
}: PageHeroProps) {
  return (
    <section className="pt-[calc(var(--header-h)+2.5rem)] pb-16 sm:pt-[calc(var(--header-h)+4rem)] sm:pb-24">
      <Container>
        <SectionLabel meta={meta}>{label}</SectionLabel>
        <SplitText
          as="h1"
          immediate
          delay={100}
          stop
          text={title}
          className="mt-12 max-w-[14ch] display-xl text-balance sm:mt-16"
        />
        {description ? (
          <div
            className="fade-in mt-12 grid gap-8 lg:grid-cols-12"
            style={{ "--delay": "0.5s" } as React.CSSProperties}
          >
            <div className="text-lg text-pretty text-muted sm:text-xl lg:col-span-6 lg:col-start-7">
              {description}
            </div>
          </div>
        ) : null}
        {children}
      </Container>
    </section>
  );
}
