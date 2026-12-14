"use client";

import { BookingsTable } from "@/components/admin/BookingsTable";
import { useBookings } from "@/hooks/useBookings";
import { usePublicSettings } from "@/hooks/useSettings";

export default function AdminBookingsPage() {
  const { bookings, loading, updateBookingStatus } = useBookings();
  const { settings } = usePublicSettings();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading font-bold text-display-sm text-neutral-900">Bookings</h1>
          <p className="text-body text-neutral-500 mt-1">Manage booking enquiries</p>
        </div>
      </div>

      <BookingsTable
        bookings={bookings}
        loading={loading}
        settings={settings}
        onStatusChange={updateBookingStatus}
      />
    </div>
  );
}
