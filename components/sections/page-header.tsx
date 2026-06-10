import { Container } from "@/components/ui/container";
import { Display, Eyebrow, Lead } from "@/components/ui/typography";

interface PageHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
}

/** Consistent hero band for interior pages (work, about, contact). */
export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="border-b border-border">
      <Container className="py-20 sm:py-28">
        <div className="reveal max-w-3xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <Display as="h1" className="mt-4 text-5xl sm:text-6xl lg:text-7xl">
            {title}
          </Display>
          {description ? (
            <Lead className="mt-6 max-w-2xl">{description}</Lead>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
