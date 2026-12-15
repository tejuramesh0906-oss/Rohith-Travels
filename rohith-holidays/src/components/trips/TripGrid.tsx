"use client";

import { TripCard } from "./TripCard";
import { TripCardSkeleton } from "@/components/ui/Skeleton";

interface TripGridProps {
  trips: {
    id: string;
    title: string;
    slug: string;
    destination: string;
    start_date: string;
    end_date: string;
    price: number;
    seats_left: number;
    seats_total: number;
    photos: { url: string; alt: string | null; is_cover: boolean }[];
  }[];
  loading?: boolean;
  emptyMessage?: string;
  isCompleted?: boolean;
}

export function TripGrid({ trips, loading = false, emptyMessage = "No trips found", isCompleted = false }: TripGridProps) {
  if (loading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4" role="status" aria-label="Loading trips">
        {Array.from({ length: 8 }).map((_, i) => (
          <TripCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (trips.length === 0) {
    return (
      <div className="text-center py-16 lg:py-24" role="status">
        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-neutral-100 flex items-center justify-center">
          <svg className="w-8 h-8 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <h3 className="font-heading font-semibold text-heading-md text-neutral-900 mb-2">{emptyMessage}</h3>
        <p className="text-body text-neutral-500">Try adjusting your filters or check back later.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4" role="list" aria-label="Trip listings">
      {trips.map((trip) => (
        <TripCard key={trip.id} trip={trip} isCompleted={isCompleted} />
      ))}
    </div>
  );
}
