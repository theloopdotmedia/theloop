import { Container } from "@/components/ui/container";
import { Mark } from "@/components/ui/logo";
import { SectionLabel } from "@/components/ui/section-label";
import { Skeleton } from "@/components/ui/skeleton";
import { ui } from "@/config/ui";

/**
 * Loading stand-in for a page's opening block: the label row announces the
 * state while the mark draws itself (the brand's load motion), and the title
 * is two dim bars at display size. Children fill the space under the title.
 */
export function LoadingHero({ children }: { children?: React.ReactNode }) {
  return (
    <section className="hero-offset pb-16 sm:pb-24">
      <Container>
        <div role="status">
          <SectionLabel
            meta={
              <Mark draw orbit className="ml-auto h-4 w-4 text-foreground" />
            }
          >
            {ui.loading}
          </SectionLabel>
        </div>
        <div className="mt-12 grid max-w-[14ch] gap-[0.15em] display-xl sm:mt-16">
          <Skeleton className="h-[0.75em] w-[7ch]" />
          <Skeleton className="h-[0.75em] w-[10ch]" />
        </div>
        {children}
      </Container>
    </section>
  );
}
