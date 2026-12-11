import type { Database } from "./database";

export type Trip = Database["public"]["Tables"]["trips"]["Row"];
export type TripInsert = Database["public"]["Tables"]["trips"]["Insert"];
export type TripUpdate = Database["public"]["Tables"]["trips"]["Update"];

export type TripPhoto = Database["public"]["Tables"]["trip_photos"]["Row"];
export type TripPhotoInsert = Database["public"]["Tables"]["trip_photos"]["Insert"];

export type TripVideo = Database["public"]["Tables"]["trip_videos"]["Row"];
export type TripVideoInsert = Database["public"]["Tables"]["trip_videos"]["Insert"];

export interface TripWithRelations extends Trip {
  photos: TripPhoto[];
  videos: TripVideo[];
  coverPhoto: TripPhoto | null;
}

export interface TripCardProps {
  trip: Trip;
  coverPhoto?: TripPhoto;
}

export interface TripFormData {
  title: string;
  slug: string;
  destination: string;
  start_date: string;
  end_date: string;
  price: number;
  seats_total: number;
  seats_left: number;
  description: string;
  itinerary: ItineraryDay[];
  inclusions: string;
  exclusions: string;
  pack_list: string;
  meeting_point: string;
  status: "upcoming" | "completed";
}

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  activities?: string[];
}

export interface PhotoUpload {
  file: File;
  preview: string;
  alt: string;
}