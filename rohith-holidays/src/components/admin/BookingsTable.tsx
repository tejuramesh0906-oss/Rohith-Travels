"use client";

import { useState } from "react";
import { Download, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { AdminTableSkeleton } from "@/components/ui/Skeleton";
import { formatCurrency, formatDate, formatDateRange } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { toast } from "@/components/ui/Toast";
import type { BookingStatus, BookingWithTrip } from "@/types/booking";

interface BookingsTableProps {
  bookings: BookingWithTrip[];
  loading?: boolean;
  onStatusChange: (bookingId: string, status: BookingStatus) => Promise<void>;
  settings: {
    currency: string;
    currency_symbol: string;
  };
}

export function BookingsTable({ bookings, loading = false, settings, onStatusChange }: BookingsTableProps) {
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: "asc" | "desc" }>({
    key: "created_at",
    direction: "desc",
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [savingStatus, setSavingStatus] = useState<Record<string, boolean>>({});
  const itemsPerPage = 10;

  const handleSort = (key: string) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  const handleStatusChange = async (bookingId: string, status: BookingStatus) => {
    setSavingStatus((current) => ({ ...current, [bookingId]: true }));
    try {
      await onStatusChange(bookingId, status);
      toast({ title: "Booking status updated", message: "The new status has been saved.", type: "success" });
    } catch (error) {
      toast({
        title: "Could not update booking status",
        message: error instanceof Error ? error.message : "Please try again.",
        type: "error",
      });
    } finally {
      setSavingStatus((current) => ({ ...current, [bookingId]: false }));
    }
  };

  const sortedBookings = [...bookings].sort((a, b) => {
    let aVal: any = a;
    let bVal: any = b;

    if (sortConfig.key === "trip") {
      aVal = a.trips?.title || "";
      bVal = b.trips?.title || "";
    } else if (sortConfig.key === "dates" && a.trips && b.trips) {
      aVal = a.trips.start_date;
      bVal = b.trips.start_date;
    } else if (sortConfig.key === "price" && a.trips && b.trips) {
      aVal = a.trips.price;
      bVal = b.trips.price;
    } else {
      aVal = a[sortConfig.key as keyof typeof a];
      bVal = b[sortConfig.key as keyof typeof b];
    }

    if (aVal < bVal) return sortConfig.direction === "asc" ? -1 : 1;
    if (aVal > bVal) return sortConfig.direction === "asc" ? 1 : -1;
    return 0;
  });

  const totalPages = Math.ceil(sortedBookings.length / itemsPerPage);
  const paginatedBookings = sortedBookings.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const exportCSV = () => {
    const headers = ["Name", "Phone", "Seats", "Trip", "Dates", "Price", "Status", "Booking Date"];
    const rows = bookings.map((b) => [
      b.name,
      b.phone,
      b.seats.toString(),
      b.trips.title,
      formatDateRange(b.trips.start_date, b.trips.end_date),
      formatCurrency(b.trips.price, settings.currency, settings.currency_symbol),
      b.status,
      formatDate(b.created_at),
    ]);

    const csvContent = [headers, ...rows].map((row) => row.map((cell) => `"${cell}"`).join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `bookings-${new Date().toISOString().split("T")[0]}.csv`;
    link.click();
  };

  const statusColors = {
    pending: "bg-yellow-100 text-yellow-800",
    confirmed: "bg-green-100 text-green-800",
    cancelled: "bg-red-100 text-red-800",
  };

  if (loading) {
    return <AdminTableSkeleton rows={5} />;
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h3 className="font-heading font-semibold text-heading-md text-neutral-900">
          Booking Enquiries ({bookings.length})
        </h3>
        <Button variant="outline" size="sm" onClick={exportCSV}>
          <Download className="w-4 h-4" /> Export CSV
        </Button>
      </div>

      {bookings.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-2xl border border-neutral-200">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-neutral-100 flex items-center justify-center">
            <svg className="w-8 h-8 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <h4 className="font-heading font-semibold text-heading-sm text-neutral-900 mb-1">No bookings yet</h4>
          <p className="text-body text-neutral-500">Booking enquiries will appear here.</p>
        </div>
      ) : (
        <>
          <div className="bg-white rounded-2xl border border-neutral-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full" role="table">
                <thead>
                  <tr className="bg-neutral-50 border-b border-neutral-100">
                    {[
                      { key: "name", label: "Name" },
                      { key: "phone", label: "Phone" },
                      { key: "seats", label: "Seats" },
                      { key: "trip", label: "Trip" },
                      { key: "dates", label: "Dates" },
                      { key: "price", label: "Price" },
                      { key: "status", label: "Status" },
                      { key: "created_at", label: "Booked" },
                    ].map((col) => (
                      <th
                        key={col.key}
                        scope="col"
                        className="px-4 py-3 text-left text-body-sm font-medium text-neutral-500 cursor-pointer hover:text-neutral-700 select-none"
                        onClick={() => handleSort(col.key)}
                      >
                        <div className="flex items-center gap-1.5">
                          {col.label}
                          {sortConfig.key === col.key && (
                            sortConfig.direction === "asc" ? (
                              <ChevronLeft className="w-4 h-4 text-primary-600" />
                            ) : (
                              <ChevronRight className="w-4 h-4 text-primary-600" />
                            )
                          )}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {paginatedBookings.map((booking) => (
                    <tr key={booking.id} className="hover:bg-neutral-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="font-medium text-neutral-900">{booking.name}</div>
                      </td>
                      <td className="px-4 py-3 text-neutral-600">{booking.phone}</td>
                      <td className="px-4 py-3 text-neutral-600">{booking.seats}</td>
                      <td className="px-4 py-3">
                        <a href={`/trips/${booking.trips.slug}`} target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline font-medium">
                          {booking.trips.title}
                        </a>
                      </td>
                      <td className="px-4 py-3 text-neutral-600">{formatDateRange(booking.trips.start_date, booking.trips.end_date)}</td>
                      <td className="px-4 py-3 font-medium text-neutral-900">
                        {formatCurrency(booking.trips.price, settings.currency, settings.currency_symbol)}
                      </td>
                      <td className="px-4 py-3">
                        <select
                          aria-label={`Booking status for ${booking.name}`}
                          value={booking.status}
                          disabled={Boolean(savingStatus[booking.id])}
                          onChange={(event) => void handleStatusChange(booking.id, event.currentTarget.value as BookingStatus)}
                          className={cn(
                            "min-w-28 cursor-pointer rounded-full border border-transparent px-3 py-1 text-caption font-medium focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200 disabled:cursor-wait disabled:opacity-70",
                            statusColors[booking.status]
                          )}
                        >
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>
                      <td className="px-4 py-3 text-neutral-500">{formatDate(booking.created_at)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {totalPages > 1 && (
              <div className="px-4 py-3 border-t border-neutral-100 flex items-center justify-between">
                <p className="text-body-sm text-neutral-500">
                  Page {currentPage} of {totalPages} • {bookings.length} total
                </p>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

