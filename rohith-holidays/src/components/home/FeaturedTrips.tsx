"use client";

import Link from "next/link";
import Image from "next/image";
import { MapPin, Calendar, Users, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { useTrips } from "@/hooks/useTrips";
import { TripCardSkeleton } from "@/components/ui/Skeleton";
import { formatDateRange, formatCurrency } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface TripCardProps {
  trip: {
    id: string;
    title: string;
    slug: string;
    destination: string;
    start_date: string;
    end_date: string;
    price: number;
    seats_left: number;
    photos: { url: string; alt: string | null; is_cover: boolean }[];
  };
  index: number;
}

function TripCard({ trip, index }: TripCardProps) {
  const coverPhoto = trip.photos.find((p) => p.is_cover) || trip.photos[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link href={`/trips/${trip.slug}`} className="group block">
        <Card variant="default" hover className="h-full flex flex-col overflow-hidden">
          <div className="relative aspect-[16/10] overflow-hidden bg-neutral-100 sm:aspect-[4/3]">
            {coverPhoto ? (
              <Image
                src={coverPhoto.url}
                alt={coverPhoto.alt || trip.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                placeholder="blur"
                blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAn/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCwAB//2Q=="
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-primary-100 to-secondary-100 flex items-center justify-center">
                <svg className="w-12 h-12 text-neutral-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            )}
            <div className="absolute top-3 left-3">
              <span className="px-2.5 py-1 text-caption font-medium text-white bg-neutral-900/80 backdrop-blur-sm rounded-full">
                {trip.destination}
              </span>
            </div>
            {trip.seats_left <= 3 && trip.seats_left > 0 && (
              <div className="absolute top-3 right-3">
                <span className="px-2.5 py-1 text-caption font-medium text-white bg-red-500/90 backdrop-blur-sm rounded-full">
                  Only {trip.seats_left} left
                </span>
              </div>
            )}
          </div>

          <div className="flex flex-1 flex-col p-3.5 sm:p-5">
            <h3 className="mb-2 line-clamp-1 font-heading text-base font-semibold text-neutral-900 transition-colors group-hover:text-primary-700 sm:text-heading-sm">
              {trip.title}
            </h3>

            <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-neutral-500 sm:mb-4 sm:text-body-sm">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                {formatDateRange(trip.start_date, trip.end_date)}
              </span>
              <span className="flex items-center gap-1.5">
                <Users className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                {trip.seats_left} seats left
              </span>
            </div>

            <div className="mt-auto flex items-center justify-between border-t border-neutral-100 pt-3 sm:pt-4">
              <span className="font-heading text-lg font-bold text-primary-700 sm:text-heading-md">
                {formatCurrency(trip.price)}
              </span>
              <Button variant="outline" size="sm" className="group-hover:bg-primary-50 group-hover:border-primary-600 group-hover:text-primary-700">
                View Details
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Card>
      </Link>
    </motion.div>
  );
}

export function FeaturedTrips() {
  const { trips, loading, error } = useTrips({ status: "upcoming", limit: 3 });

  if (loading) {
    return (
      <section className="py-12 sm:py-16 lg:py-24" aria-label="Featured trips">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <TripCardSkeleton key={i} />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error || trips.length === 0) {
    return (
      <section className="py-12 sm:py-16 lg:py-24" aria-label="Featured trips">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-neutral-100 flex items-center justify-center">
            <svg className="w-8 h-8 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 className="font-heading font-semibold text-heading-md text-neutral-900 mb-2">No upcoming trips yet</h3>
          <p className="text-body text-neutral-500 mb-6">Check back soon for new adventures!</p>
          <Link href="/admin/dashboard/trips/new" className="inline-flex items-center gap-2 px-6 py-3 text-body font-medium text-white bg-primary-700 rounded-xl hover:bg-primary-800 transition-colors">
            Add Your First Trip
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 sm:py-16 lg:py-24" aria-labelledby="featured-trips-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <h2 id="featured-trips-heading" className="font-heading font-bold text-heading-lg text-neutral-900">
              Upcoming Trips
            </h2>
            <p className="text-body text-neutral-500 mt-1">Handpicked adventures starting soon</p>
          </div>
          <Link
            href="/trips"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-body font-medium text-primary-700 bg-primary-50 rounded-xl hover:bg-primary-100 transition-colors"
          >
            View All Trips
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trips.map((trip, index) => (
            <TripCard key={trip.id} trip={trip} index={index} />
          ))}
        </div>

        <div className="text-center mt-10 sm:hidden">
          <Link
            href="/trips"
            className="inline-flex items-center gap-2 px-6 py-3 text-body font-medium text-primary-700 bg-primary-50 rounded-xl hover:bg-primary-100 transition-colors"
          >
            View All Trips
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
