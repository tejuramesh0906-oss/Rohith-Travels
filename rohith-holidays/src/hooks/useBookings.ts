"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import type { BookingStatus, BookingWithTrip, BookingInsert } from "@/types/booking";

export function useBookings() {
  const [bookings, setBookings] = useState<BookingWithTrip[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBookings = useCallback(async () => {
    try {
      setLoading(true);
      const supabase = createClient();

      const { data, error } = await supabase
        .from("bookings")
        .select(`
          *,
          trips:trip_id (id, title, slug, start_date, end_date, price, inclusions, exclusions, pack_list, meeting_point)
        `)
        .order("created_at", { ascending: false });

      if (error) throw error;

      setBookings(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch bookings");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  const createBooking = useCallback(async (bookingData: Omit<BookingInsert, "id" | "created_at">) => {
    const supabase = createClient();

    // @ts-ignore - Supabase type inference issue
    const { data, error } = await supabase
      .from("bookings")
      .insert({ ...bookingData, status: "pending" } as any)
      .select()
      .single();

    if (error) throw error;

    return data;
  }, []);

  const updateBookingStatus = useCallback(async (bookingId: string, status: BookingStatus) => {
    const response = await fetch(`/api/bookings/${bookingId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    const result = await response.json().catch(() => null) as {
      error?: string;
      booking?: { status: BookingStatus };
    } | null;

    if (!response.ok || !result?.booking) {
      throw new Error(result?.error || "Could not update the booking status.");
    }

    const updatedStatus = result.booking.status;
    setBookings((current) => current.map((booking) =>
      booking.id === bookingId ? { ...booking, status: updatedStatus } : booking
    ));
  }, []);

  return { bookings, loading, error, refetch: fetchBookings, createBooking, updateBookingStatus };
}
