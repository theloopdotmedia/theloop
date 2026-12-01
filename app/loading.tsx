import { LoadingHero } from "@/components/sections/loading-hero";
import { Skeleton } from "@/components/ui/skeleton";

/** Fallback while any inner page loads: hero title and lead. */
export default function Loading() {
  return (
    <LoadingHero>
      <div className="mt-12 grid gap-8 lg:grid-cols-12">
        <div className="grid gap-[0.45em] text-lg sm:text-xl lg:col-span-6 lg:col-start-7">
          <Skeleton className="h-[1em] w-full" />
          <Skeleton className="h-[1em] w-11/12" />
          <Skeleton className="h-[1em] w-3/5" />
        </div>
      </div>
    </LoadingHero>
  );
}
