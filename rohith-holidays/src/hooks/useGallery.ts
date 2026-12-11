"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Trip, TripPhoto, TripVideo } from "@/types/trip";

interface GalleryItem {
  id: string;
  trip_id: string;
  trip_title: string;
  trip_slug: string;
  type: "photo" | "video";
  url: string;
  alt: string | null;
  video_platform?: "youtube" | "instagram";
  video_title?: string | null;
  created_at: string;
}

interface TripPhotoWithTrip extends TripPhoto {
  trips: Pick<Trip, "id" | "title" | "slug">;
}

interface TripVideoWithTrip extends TripVideo {
  trips: Pick<Trip, "id" | "title" | "slug">;
}

export function useGallery() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [trips, setTrips] = useState<Pick<Trip, "id" | "title" | "slug">[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedTrip, setSelectedTrip] = useState<string>("all");

  const fetchGallery = useCallback(async () => {
    try {
      setLoading(true);
      const supabase = createClient();

      const [photosRes, videosRes, tripsRes] = await Promise.all([
        supabase
          .from("trip_photos")
          .select("*, trips!inner(id, title, slug)")
          .eq("trips.status", "completed")
          .order("created_at", { ascending: false }),
        supabase
          .from("trip_videos")
          .select("*, trips!inner(id, title, slug)")
          .eq("trips.status", "completed")
          .order("created_at", { ascending: false }),
        supabase
          .from("trips")
          .select("id, title, slug")
          .eq("status", "completed")
          .order("title"),
      ]);

      if (photosRes.error) throw photosRes.error;
      if (videosRes.error) throw videosRes.error;
      if (tripsRes.error) throw tripsRes.error;

      const photoItems: GalleryItem[] = (photosRes.data as TripPhotoWithTrip[] || []).map((p) => ({
        id: p.id,
        trip_id: p.trip_id,
        trip_title: p.trips.title,
        trip_slug: p.trips.slug,
        type: "photo" as const,
        url: p.url,
        alt: p.alt,
        created_at: p.created_at,
      }));

      const videoItems: GalleryItem[] = (videosRes.data as TripVideoWithTrip[] || []).map((v) => ({
        id: v.id,
        trip_id: v.trip_id,
        trip_title: v.trips.title,
        trip_slug: v.trips.slug,
        type: "video" as const,
        url: v.url,
        alt: v.title,
        video_platform: v.platform,
        video_title: v.title,
        created_at: v.created_at,
      }));

      const allItems = [...photoItems, ...videoItems].sort(
        (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );

      setItems(allItems);
      setTrips(tripsRes.data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch gallery");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchGallery();
  }, [fetchGallery]);

  const filteredItems = selectedTrip === "all"
    ? items
    : items.filter((item) => item.trip_slug === selectedTrip);

  return {
    items: filteredItems,
    allItems: items,
    trips,
    loading,
    error,
    selectedTrip,
    setSelectedTrip,
    refetch: fetchGallery,
  };
}