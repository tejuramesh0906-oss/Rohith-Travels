"use client";

import { useTrips } from "@/hooks/useTrips";
import { TripGrid } from "@/components/trips/TripGrid";
import { TripCardSkeleton } from "@/components/ui/Skeleton";

export default function TripsPage() {
  const { trips: upcomingTrips, loading: upcomingLoading, error: upcomingError } = useTrips({ status: "upcoming" });
  const { trips: completedTrips, loading: completedLoading, error: completedError } = useTrips({ status: "completed" });

  return (
    <div className="pt-8 pb-12 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mb-12">
          <h1 className="font-heading font-bold text-heading-lg text-neutral-900">
            Upcoming Trips
          </h1>
          <p className="text-body-lg text-neutral-500 mt-2">
            Browse our upcoming adventures and find your next journey
          </p>
        </header>

        {upcomingLoading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" role="status" aria-label="Loading trips">
            {Array.from({ length: 8 }).map((_, i) => (
              <TripCardSkeleton key={i} />
            ))}
          </div>
        ) : upcomingError ? (
          <div className="text-center py-16" role="alert">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-red-50 flex items-center justify-center">
              <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h2 className="font-heading font-semibold text-heading-md text-neutral-900 mb-2">Unable to load trips</h2>
            <p className="text-body text-neutral-500 mb-6">{upcomingError}</p>
            <button onClick={() => window.location.reload()} className="px-6 py-3 text-body font-medium text-white bg-primary-700 rounded-xl hover:bg-primary-800 transition-colors">
              Try Again
            </button>
          </div>
        ) : (
          <TripGrid trips={upcomingTrips} emptyMessage="No upcoming trips scheduled" />
        )}

        <section className="mt-16 sm:mt-24" aria-labelledby="completed-trips-heading">
          <header className="mb-12">
            <h2 id="completed-trips-heading" className="font-heading font-bold text-heading-lg text-neutral-900">
              Completed Trips
            </h2>
            <p className="text-body-lg text-neutral-500 mt-2">
              Explore some of the journeys we have already enjoyed together
            </p>
          </header>

          {completedLoading ? (
            <TripGrid trips={[]} loading />
          ) : completedError ? (
            <div className="text-center py-12" role="alert">
              <p className="text-body text-neutral-500">Unable to load completed trips: {completedError}</p>
            </div>
          ) : (
            <TripGrid
              trips={completedTrips}
              isCompleted
              emptyMessage="No completed trips to show yet"
            />
          )}
        </section>
      </div>
    </div>
  );
}
