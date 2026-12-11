import { Metadata } from "next";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { TripDetailClient } from "./TripDetailClient";
import type { Database } from "@/types/database";

type TripRow = Database["public"]["Tables"]["trips"]["Row"];
type TripPhotoRow = Database["public"]["Tables"]["trip_photos"]["Row"];
type TripVideoRow = Database["public"]["Tables"]["trip_videos"]["Row"];

interface TripWithRelations extends TripRow {
  photos: TripPhotoRow[];
  videos: TripVideoRow[];
  coverPhoto: TripPhotoRow | null;
}

interface TripDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: TripDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: trip } = await supabase
    .from("trips")
    .select("title, description, start_date, end_date, price, cover_photo_id")
    .eq("slug", slug)
    .single<TripRow>();

  if (!trip) {
    return { title: "Trip Not Found" };
  }

  // Fetch photos separately to get cover photo
  const { data: photos } = await supabase
    .from("trip_photos")
    .select("id, url, alt, is_cover")
    .eq("trip_id", trip.id)
    .returns<TripPhotoRow[]>();

  const coverPhoto = photos?.find((p) => p.id === trip.cover_photo_id) || photos?.[0] || null;

  return {
    title: trip.title,
    description: trip.description || `Join us for ${trip.title}. Book your adventure today!`,
    openGraph: {
      title: trip.title,
      description: trip.description || `Join us for ${trip.title}. Book your adventure today!`,
      type: "article",
      images: coverPhoto ? [{ url: coverPhoto.url, alt: coverPhoto.alt || trip.title }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: trip.title,
      description: trip.description || `Join us for ${trip.title}. Book your adventure today!`,
      images: coverPhoto ? [coverPhoto.url] : [],
    },
  };
}

export default async function TripDetailPage({ params }: TripDetailPageProps) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: trip, error } = await supabase
    .from("trips")
    .select("*")
    .eq("slug", slug)
    .single<TripRow>();

  if (error || !trip) {
    notFound();
  }

  const [photosRes, videosRes] = await Promise.all([
    supabase.from("trip_photos").select("*").eq("trip_id", trip.id).order("sort_order").returns<TripPhotoRow[]>(),
    supabase.from("trip_videos").select("*").eq("trip_id", trip.id).order("sort_order").returns<TripVideoRow[]>(),
  ]);

  const tripWithRelations: TripWithRelations = {
    ...trip,
    photos: photosRes.data || [],
    videos: videosRes.data || [],
    coverPhoto: photosRes.data?.find((p) => p.is_cover) || photosRes.data?.[0] || null,
  };

  return <TripDetailClient trip={tripWithRelations} />;
}