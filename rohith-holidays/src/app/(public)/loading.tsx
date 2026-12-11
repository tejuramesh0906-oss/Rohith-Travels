import { TripCardSkeleton } from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <div className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="animate-pulse space-y-8">
          <div className="h-8 bg-neutral-200 rounded w-1/4 mx-auto" />
          <div className="h-12 bg-neutral-200 rounded w-1/2 mx-auto" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((i) => <TripCardSkeleton key={i} />)}
          </div>
        </div>
      </div>
    </div>
  );
}