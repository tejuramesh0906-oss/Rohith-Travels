"use client";

import Link from "next/link";
import Image from "next/image";
import { Calendar, Users, MapPin, ArrowRight } from "lucide-react";
import { formatDateRange, formatCurrency } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface TripCardProps {
  isCompleted?: boolean;
  trip: {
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
  };
}

export function TripCard({ trip, isCompleted = false }: TripCardProps) {
  const coverPhoto = trip.photos.find((p) => p.is_cover) || trip.photos[0];
  const seatsPercentage = (trip.seats_left / trip.seats_total) * 100;
  const isLowAvailability = seatsPercentage <= 30;

  return (
    <Link href={`/trips/${trip.slug}`} className="group block">
      <article className="bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 h-full flex flex-col">
        <div className="relative aspect-[16/10] overflow-hidden bg-neutral-100 sm:aspect-[4/3]">
          {coverPhoto ? (
            <Image
              src={coverPhoto.url}
              alt={coverPhoto.alt || trip.title}
              fill
              className={cn(
                "object-cover transition-transform duration-500 group-hover:scale-105",
                isCompleted && "grayscale-[30%]"
              )}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              placeholder="blur"
              blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAn/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCwAB//2Q=="
            />
          ) : (
            <div className={cn("w-full h-full bg-gradient-to-br from-primary-100 to-secondary-100 flex items-center justify-center", isCompleted && "grayscale-[30%]")}>
              <svg className="w-12 h-12 text-neutral-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}

          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {isCompleted ? (
              <span className="px-2.5 py-1 text-caption font-medium text-white bg-neutral-700/90 backdrop-blur-sm rounded-full">
                Completed
              </span>
            ) : (
              <>
                <span className="px-2.5 py-1 text-caption font-medium text-white bg-neutral-900/80 backdrop-blur-sm rounded-full">
                  {trip.destination}
                </span>
                {isLowAvailability && trip.seats_left > 0 && (
                  <span className="px-2.5 py-1 text-caption font-medium text-white bg-red-500/90 backdrop-blur-sm rounded-full">
                    Only {trip.seats_left} seats left
                  </span>
                )}
                {trip.seats_left === 0 && (
                  <span className="px-2.5 py-1 text-caption font-medium text-white bg-neutral-500/90 backdrop-blur-sm rounded-full">
                    Fully Booked
                  </span>
                )}
              </>
            )}
          </div>
        </div>

        <div className="flex flex-1 flex-col p-4 sm:p-5">
          <h3 className="mb-2 line-clamp-1 font-heading text-base font-semibold text-neutral-900 transition-colors group-hover:text-primary-700 sm:mb-3 sm:text-heading-sm">
            {trip.title}
          </h3>

          <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-neutral-500 sm:mb-4 sm:text-body-sm">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
              {formatDateRange(trip.start_date, trip.end_date)}
            </span>
            {!isCompleted && (
              <span className="flex items-center gap-1.5">
                <Users className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                {trip.seats_left}/{trip.seats_total} seats
              </span>
            )}
          </div>

          {!isCompleted && <div className="mb-3 sm:mb-4">
            <div className="mb-1.5 flex items-center justify-between text-xs sm:text-body-sm">
              <span className="text-neutral-500">Availability</span>
              <span className={cn("font-medium", isLowAvailability ? "text-red-600" : "text-green-600")}>
                {Math.round(seatsPercentage)}%
              </span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-neutral-100 sm:h-2">
              <div
                className={cn(
                  "h-full rounded-full transition-all duration-500",
                  isLowAvailability ? "bg-red-500" : "bg-primary-600"
                )}
                style={{ width: `${seatsPercentage}%` }}
                role="progressbar"
                aria-valuenow={Math.round(seatsPercentage)}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Seat availability"
              />
            </div>
          </div>}

          <div className="mt-auto flex items-center justify-between border-t border-neutral-100 pt-3 sm:pt-4">
            {!isCompleted && (
              <span className="font-heading text-lg font-bold text-primary-700 sm:text-heading-md">
                {formatCurrency(trip.price)}
                <span className="font-normal text-body-sm text-neutral-500">/person</span>
              </span>
            )}
            {isCompleted ? (
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-neutral-100 px-3 py-1.5 text-xs font-medium text-neutral-700 transition-colors group-hover:bg-neutral-200 sm:px-4 sm:py-2 sm:text-body-sm">
                View Trip
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            ) : trip.seats_left > 0 ? (
              <span className="group inline-flex items-center gap-1.5 rounded-xl bg-primary-50 px-3 py-1.5 text-xs font-medium text-primary-700 transition-colors hover:bg-primary-100 sm:px-4 sm:py-2 sm:text-body-sm">
                Book Now
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            ) : (
              <span className="cursor-not-allowed rounded-xl bg-neutral-100 px-3 py-1.5 text-xs font-medium text-neutral-400 sm:px-4 sm:py-2 sm:text-body-sm">
                Fully Booked
              </span>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
}
