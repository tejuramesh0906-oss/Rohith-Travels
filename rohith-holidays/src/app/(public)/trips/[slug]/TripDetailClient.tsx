"use client";

import { PhotoCarousel } from "@/components/trips/PhotoCarousel";
import { Itinerary } from "@/components/trips/Itinerary";
import { InclusionsExclusions } from "@/components/trips/InclusionsExclusions";
import { VideoEmbed } from "@/components/gallery/VideoEmbed";
import { PackList } from "@/components/trips/PackList";
import { BookNowSticky } from "@/components/trips/BookNowSticky";
import { usePublicSettings } from "@/hooks/useSettings";
import { formatDateRange } from "@/lib/utils";

interface TripDetailClientProps {
  trip: {
    id: string;
    title: string;
    slug: string;
    status: "upcoming" | "completed";
    destination: string;
    start_date: string;
    end_date: string;
    price: number;
    seats_left: number;
    seats_total: number;
    description: string | null;
    itinerary: any;
    inclusions: string | null;
    exclusions: string | null;
    pack_list: string | null;
    meeting_point: string | null;
    photos: { url: string; alt: string | null; is_cover: boolean }[];
    videos: { url: string; platform: string; title: string | null }[];
    coverPhoto: { url: string; alt: string | null } | null;
  };
}

export function TripDetailClient({ trip }: TripDetailClientProps) {
  const { settings } = usePublicSettings();

  return (
    <article className="pt-8 pb-12 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mb-10">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-2 text-body-sm text-neutral-500">
              <li><a href="/" className="hover:text-primary-700 transition-colors">Home</a></li>
              <li aria-hidden="true">/</li>
              <li><a href="/trips" className="hover:text-primary-700 transition-colors">Trips</a></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="min-w-0 break-words font-medium text-neutral-900">{trip.title}</li>
            </ol>
          </nav>

          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 text-caption font-medium text-white bg-primary-700 rounded-full">
              {trip.destination}
            </span>
            <span className="px-3 py-1 text-caption font-medium text-neutral-600 bg-neutral-100 rounded-full">
              {trip.seats_left} / {trip.seats_total} seats left
            </span>
          </div>

          <h1 className="font-heading font-bold text-display-md text-neutral-900 mt-4">
            {trip.title}
          </h1>

          <p className="text-body-lg text-neutral-600 mt-3 max-w-3xl">{trip.description || "An unforgettable adventure awaits."}</p>

          <div className="flex flex-wrap items-center gap-6 mt-6 text-body text-neutral-600">
            <span className="flex items-center gap-1.5">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
              {formatDateRange(trip.start_date, trip.end_date)}
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
              {trip.seats_left} seats left
            </span>
          </div>
        </header>

        <PhotoCarousel photos={trip.photos} tripTitle={trip.title} />

        {trip.itinerary && <Itinerary itinerary={trip.itinerary} />}
        <InclusionsExclusions inclusions={trip.inclusions} exclusions={trip.exclusions} />
        {trip.videos.length > 0 && (
          <section className="mt-12" aria-labelledby="trip-videos-heading">
            <h2 id="trip-videos-heading" className="font-heading font-bold text-heading-lg text-neutral-900 mb-6">
              Trip Videos
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {trip.videos.map((video, index) => (
                <VideoEmbed
                  key={`${video.url}-${index}`}
                  url={video.url}
                  platform={video.platform === "instagram" ? "instagram" : "youtube"}
                  title={video.title || `Trip video ${index + 1}`}
                />
              ))}
            </div>
          </section>
        )}
        <PackList packList={trip.pack_list} />

        {trip.status === "upcoming" && <BookNowSticky trip={trip} settings={settings} />}
      </div>
    </article>
  );
}
