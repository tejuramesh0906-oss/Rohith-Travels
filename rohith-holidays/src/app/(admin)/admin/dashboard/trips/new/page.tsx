"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { TripForm } from "@/components/admin/TripForm";
import { createClient } from "@/lib/supabase/client";
import { toast } from "@/components/ui/Toast";
import type { Database } from "@/types/database";

type TripRow = Database["public"]["Tables"]["trips"]["Row"];

export default function NewTripPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (data: any) => {
    setLoading(true);
    const supabase = createClient();

    const { data: trip, error } = await supabase
      .from("trips")
      .insert({
        ...data,
        itinerary: data.itinerary || [],
      })
      .select()
      .single();

    if (error) {
      toast({ title: "Error", message: error.message, type: "error" });
      setLoading(false);
      return;
    }

    const typedTrip = trip as TripRow;
    toast({ title: "Success!", message: "Trip created successfully", type: "success" });
    router.push(`/admin/dashboard/trips/${typedTrip.id}/edit`);
    router.refresh();
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="font-heading font-bold text-display-sm text-neutral-900">Create New Trip</h1>
        <p className="text-body text-neutral-500 mt-1">Fill in the details to create a new trip</p>
      </div>
      <TripForm onSubmit={handleSubmit} loading={loading} />
    </div>
  );
}