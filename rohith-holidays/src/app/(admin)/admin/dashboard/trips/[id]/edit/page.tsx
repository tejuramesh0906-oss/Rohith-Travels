"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { TripForm } from "@/components/admin/TripForm";
import { createClient } from "@/lib/supabase/client";
import { toast } from "@/components/ui/Toast";
import { TripCardSkeleton } from "@/components/ui/Skeleton";
import type { Database } from "@/types/database";

type TripRow = Database["public"]["Tables"]["trips"]["Row"];
type TripPhotoRow = Database["public"]["Tables"]["trip_photos"]["Row"];
type TripVideoRow = Database["public"]["Tables"]["trip_videos"]["Row"];

interface TripWithRelations extends TripRow {
  photos: TripPhotoRow[];
  videos: TripVideoRow[];
}

export default function EditTripPage() {
  const params = useParams();
  const router = useRouter();
  const tripId = params.id as string;
  const [trip, setTrip] = useState<TripWithRelations | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    supabase
      .from("trips")
      .select("*")
      .eq("id", tripId)
      .single<TripRow>()
      .then(async ({ data, error }) => {
        if (error || !data) {
          toast({ title: "Not found", message: "Trip not found", type: "error" });
          router.push("/admin/dashboard/trips");
        } else {
          const [photosRes, videosRes] = await Promise.all([
            supabase.from("trip_photos").select("*").eq("trip_id", tripId).order("sort_order").returns<TripPhotoRow[]>(),
            supabase.from("trip_videos").select("*").eq("trip_id", tripId).order("sort_order").returns<TripVideoRow[]>(),
          ]);
          setTrip({
            ...data,
            photos: photosRes.data || [],
            videos: videosRes.data || [],
            itinerary: data.itinerary || [],
          });
        }
        setLoading(false);
      });
  }, [tripId, router]);

  const handleSubmit = async (data: any) => {
    setSaving(true);
    const supabase = createClient();

    const updateData = {
      title: data.title,
      slug: data.slug,
      destination: data.destination,
      start_date: data.start_date,
      end_date: data.end_date,
      price: data.price,
      seats_total: data.seats_total,
      seats_left: data.seats_left,
      description: data.description,
      itinerary: data.itinerary || [],
      inclusions: data.inclusions,
      exclusions: data.exclusions,
      pack_list: data.pack_list,
      meeting_point: data.meeting_point,
      status: data.status,
      updated_at: new Date().toISOString(),
    };

    const { error } = await supabase
      .from("trips")
      // @ts-ignore - Supabase type inference issue
      .update(updateData)
      .eq("id", tripId);

    if (error) {
      toast({ title: "Error", message: error.message, type: "error" });
    } else {
      toast({ title: "Success!", message: "Trip updated successfully", type: "success" });
    }
    setSaving(false);
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="font-heading font-bold text-display-sm text-neutral-900">Edit Trip</h1>
        </div>
        <TripCardSkeleton />
      </div>
    );
  }

  if (!trip) return null;

  const initialData = {
    ...trip,
    description: trip.description ?? undefined,
    inclusions: trip.inclusions ?? undefined,
    exclusions: trip.exclusions ?? undefined,
    pack_list: trip.pack_list ?? undefined,
    meeting_point: trip.meeting_point ?? undefined,
    itinerary: trip.itinerary as any,
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="font-heading font-bold text-display-sm text-neutral-900">Edit Trip</h1>
        <p className="text-body text-neutral-500 mt-1">{trip.title}</p>
      </div>
      <TripForm initialData={initialData} onSubmit={handleSubmit} loading={saving} isEditing />
    </div>
  );
}