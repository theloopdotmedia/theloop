import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";

interface StatusPageProps {
  label: string;
  meta?: React.ReactNode;
  title: { lead: string; rest: string };
  body: string;
  /** Buttons under the body copy. */
  actions: React.ReactNode;
  /** Decorative mark artwork, shown beside the headline on large screens. */
  art: React.ReactNode;
  /** Extra content under the headline block, e.g. suggested links. */
  children?: React.ReactNode;
}

/** Full-height layout shared by the 404 and error pages. */
export function StatusPage({
  label,
  meta,
  title,
  body,
  actions,
  art,
  children,
}: StatusPageProps) {
  return (
    <Container className="flex min-h-[85svh] flex-col justify-center gap-16 hero-offset pb-20">
      <div>
        <SectionLabel meta={meta}>{label}</SectionLabel>
        <div className="mt-12 grid items-end gap-12 sm:mt-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="display-xl text-balance">
              {title.lead} <span className="text-dim">{title.rest}</span>
              <span aria-hidden className="stop" />
            </h1>
            <p className="mt-8 max-w-[44ch] text-lg text-pretty text-muted sm:text-xl">
              {body}
            </p>
            <div className="mt-10 flex flex-wrap gap-3">{actions}</div>
          </div>
          <div
            aria-hidden
            className="order-first flex justify-end lg:order-none lg:col-span-5"
          >
            {art}
          </div>
        </div>
      </div>
      {children}
    </Container>
  );
}
