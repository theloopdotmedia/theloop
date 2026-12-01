import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { notFound, ui } from "@/config/ui";
import { DOT, dotPosition, MARK_PATH, MARK_VIEWBOX } from "@/lib/brand";

const rest = dotPosition(DOT.restAngle);

export default function NotFound() {
  return (
    <Container className="flex min-h-[85svh] flex-col justify-center pt-(--header-h) pb-16">
      <div className="grid items-end gap-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="label text-muted">{notFound.label}</p>
          <h1 className="mt-8 display-xl">
            {notFound.title.lead}{" "}
            <span className="text-dim">{notFound.title.rest}</span>
            <span aria-hidden className="stop" />
          </h1>
          <p className="mt-8 max-w-[40ch] text-lg text-pretty text-muted">
            {notFound.body}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/">{notFound.home}</Button>
            <Button href="/work" variant="secondary">
              {ui.seeWork}
            </Button>
          </div>
        </div>
        {/* The mark, with its dot falling out of the loop. */}
        <div className="hidden justify-end lg:col-span-4 lg:flex">
          <svg
            viewBox={MARK_VIEWBOX}
            aria-hidden
            className="w-full max-w-[16rem] overflow-visible text-foreground"
          >
            <path d={MARK_PATH} fill="currentColor" />
            <g transform={`translate(${rest.x} ${rest.y})`}>
              <circle r={DOT.r} className="dot-fall fill-signal" />
            </g>
          </svg>
        </div>
      </div>
    </Container>
  );
}
