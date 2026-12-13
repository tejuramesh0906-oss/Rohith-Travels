"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Trip, TripWithRelations, TripPhoto, TripVideo } from "@/types/trip";
import type { Database } from "@/types/database";

interface UseTripsOptions {
  status?: "upcoming" | "completed";
  limit?: number;
  featured?: boolean;
}

export function useTrips(options: UseTripsOptions = {}) {
  const [trips, setTrips] = useState<TripWithRelations[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTrips = useCallback(async () => {
    try {
      setLoading(true);
      const supabase = createClient();

      let query = supabase
        .from("trips")
        .select(`
          *,
          photos:trip_photos(*),
          videos:trip_videos(*)
        `)
        .order("start_date", { ascending: options.status !== "completed" });

      if (options.status) {
        query = query.eq("status", options.status);
      }

      if (options.limit) {
        query = query.limit(options.limit);
      }

      const { data, error } = await query;

      if (error) throw error;

      const typedData = data as (Trip & { photos: TripPhoto[]; videos: TripVideo[] })[];
      const tripsWithCover = (typedData || []).map((trip) => ({
        ...trip,
        photos: trip.photos || [],
        videos: trip.videos || [],
        coverPhoto: trip.photos?.find((p) => p.is_cover) || trip.photos?.[0] || null,
      }));

      setTrips(tripsWithCover as TripWithRelations[]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch trips");
    } finally {
      setLoading(false);
    }
  }, [options.status, options.limit]);

  useEffect(() => {
    fetchTrips();
  }, [fetchTrips]);

  return { trips, loading, error, refetch: fetchTrips };
}

export function useTrip(slug: string) {
  const [trip, setTrip] = useState<TripWithRelations | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTrip = useCallback(async () => {
    if (!slug) return;

    try {
      setLoading(true);
      const supabase = createClient();

      const { data, error } = await supabase
        .from("trips")
        .select(`
          *,
          photos:trip_photos(*),
          videos:trip_videos(*)
        `)
        .eq("slug", slug)
        .single();

      if (error) throw error;

      if (data) {
        const typedData = data as Trip & { photos: TripPhoto[]; videos: TripVideo[] };
        const tripWithRelations: TripWithRelations = {
          ...typedData,
          photos: typedData.photos || [],
          videos: typedData.videos || [],
          coverPhoto: typedData.photos?.find((p) => p.is_cover) || typedData.photos?.[0] || null,
        };
        setTrip(tripWithRelations);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch trip");
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    fetchTrip();
  }, [fetchTrip]);

  return { trip, loading, error, refetch: fetchTrip };
}
