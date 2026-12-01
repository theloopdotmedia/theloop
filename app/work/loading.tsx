import { LoadingHero } from "@/components/sections/loading-hero";
import { Container } from "@/components/ui/container";
import { Skeleton } from "@/components/ui/skeleton";

const ROWS = 4;
const FILTERS = 4;

/** Fallback for /work: hero, filter bar and project rows. */
export default function Loading() {
  return (
    <>
      <LoadingHero />
      <section className="pb-24 sm:pb-36">
        <Container>
          <div className="flex flex-wrap gap-2 border-y border-border py-4">
            {Array.from({ length: FILTERS }, (_, i) => (
              <Skeleton key={i} className="h-10 w-24 rounded-full" />
            ))}
          </div>
          <ul aria-hidden className="mt-10 border-b border-border">
            {Array.from({ length: ROWS }, (_, i) => (
              <li
                key={i}
                className="grid grid-cols-12 items-center gap-x-4 border-t border-border py-6 sm:py-9"
              >
                <Skeleton className="col-span-2 h-3 w-6 sm:col-span-1" />
                <div className="col-span-10 display-md sm:col-span-6">
                  <Skeleton className="h-[0.8em] w-[6ch]" />
                </div>
                <Skeleton className="col-span-3 h-3 w-28 max-sm:hidden" />
                <Skeleton className="col-span-2 ml-auto h-3 w-12 max-sm:hidden" />
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
