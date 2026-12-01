import { LoadingHero } from "@/components/sections/loading-hero";
import { Container } from "@/components/ui/container";
import { Skeleton } from "@/components/ui/skeleton";

const META_ITEMS = 4;

/** Fallback for a case study: title, summary, cover and project facts. */
export default function Loading() {
  return (
    <>
      <LoadingHero>
        <div className="mt-8 grid max-w-[34ch] gap-[0.3em] display-sm">
          <Skeleton className="h-[0.9em] w-full" />
          <Skeleton className="h-[0.9em] w-2/3" />
        </div>
      </LoadingHero>
      <Container>
        <Skeleton className="aspect-[8/5] w-full" />
        <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-b border-border pb-10 lg:grid-cols-4">
          {Array.from({ length: META_ITEMS }, (_, i) => (
            <div key={i} className="grid gap-3">
              <Skeleton className="h-3 w-16" />
              <Skeleton className="h-5 w-32" />
            </div>
          ))}
        </div>
      </Container>
    </>
  );
}
