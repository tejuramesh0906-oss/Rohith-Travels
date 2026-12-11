"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, Search, Filter } from "lucide-react";
import { useTrips } from "@/hooks/useTrips";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { TripCardSkeleton } from "@/components/ui/Skeleton";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { formatDate, formatCurrency } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";

const statusOptions = [
  { value: "", label: "All Status" },
  { value: "upcoming", label: "Upcoming" },
  { value: "completed", label: "Completed" },
];

export default function AdminTripsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const { trips, loading, refetch } = useTrips();

  const filteredTrips = trips.filter((trip) => {
    const matchesSearch = trip.title.toLowerCase().includes(search.toLowerCase()) ||
      trip.destination.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = !statusFilter || trip.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filteredTrips.length / itemsPerPage);
  const paginatedTrips = filteredTrips.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const deleteTrip = async (id: string) => {
    if (!confirm("Are you sure you want to delete this trip? This cannot be undone.")) return;
    const supabase = createClient();
    const { error } = await supabase.from("trips").delete().eq("id", id);
    if (error) alert("Failed to delete trip");
    else refetch();
  };

  const toggleStatus = async (tripId: string, currentStatus: "upcoming" | "completed") => {
    const newStatus = currentStatus === "upcoming" ? "completed" : "upcoming";
    const supabase = createClient();
    // @ts-ignore - Supabase type inference issue
    const { error } = await supabase.from("trips").update({ status: newStatus }).eq("id", tripId);
    if (error) alert("Failed to update status");
    else refetch();
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-heading font-bold text-display-sm text-neutral-900">Trips</h1>
            <p className="text-body text-neutral-500 mt-1">Manage your trips</p>
          </div>
          <Link href="/admin/dashboard/trips/new">
            <Button variant="primary" size="lg"><Plus className="w-5 h-5" /> New Trip</Button>
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => <TripCardSkeleton key={i} />)}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-bold text-display-sm text-neutral-900">Trips</h1>
          <p className="text-body text-neutral-500 mt-1">Manage your trips ({trips.length} total)</p>
        </div>
        <Link href="/admin/dashboard/trips/new">
          <Button variant="primary" size="lg"><Plus className="w-5 h-5" /> New Trip</Button>
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-card p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" aria-hidden="true" />
            <input
              type="text"
              placeholder="Search trips..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
              className="w-full pl-10 pr-4 py-3 border border-neutral-200 rounded-xl text-body focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <Select
            value={statusFilter}
            onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
            options={statusOptions}
            className="w-full sm:w-48"
          />
        </div>

        {filteredTrips.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-neutral-100 flex items-center justify-center">
              <svg className="w-8 h-8 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
            </div>
            <h3 className="font-heading font-semibold text-heading-sm text-neutral-900 mb-1">No trips found</h3>
            <p className="text-body text-neutral-500">Try adjusting your search or filters.</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full" role="table">
                <thead>
                  <tr className="border-b border-neutral-100">
                    <th className="px-4 py-3 text-left text-body-sm font-medium text-neutral-500">Trip</th>
                    <th className="px-4 py-3 text-left text-body-sm font-medium text-neutral-500">Destination</th>
                    <th className="px-4 py-3 text-left text-body-sm font-medium text-neutral-500">Dates</th>
                    <th className="px-4 py-3 text-left text-body-sm font-medium text-neutral-500">Price</th>
                    <th className="px-4 py-3 text-left text-body-sm font-medium text-neutral-500">Seats</th>
                    <th className="px-4 py-3 text-left text-body-sm font-medium text-neutral-500">Status</th>
                    <th className="px-4 py-3 text-right text-body-sm font-medium text-neutral-500">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {paginatedTrips.map((trip) => (
                    <tr key={trip.id} className="hover:bg-neutral-50">
                      <td className="px-4 py-4">
                        <div className="font-medium text-neutral-900">{trip.title}</div>
                        <div className="text-body-sm text-neutral-500">{trip.slug}</div>
                      </td>
                      <td className="px-4 py-4 text-neutral-600">{trip.destination}</td>
                      <td className="px-4 py-4 text-neutral-600">{formatDate(trip.start_date)} - {formatDate(trip.end_date)}</td>
                      <td className="px-4 py-4 font-medium text-neutral-900">{formatCurrency(trip.price)}</td>
                      <td className="px-4 py-4 text-neutral-600">{trip.seats_left} / {trip.seats_total}</td>
                      <td className="px-4 py-4">
                        <span className={cn(
                          "inline-flex px-2.5 py-1 rounded-full text-caption font-medium",
                          trip.status === "upcoming" ? "bg-green-100 text-green-800" : "bg-blue-100 text-blue-800"
                        )}>
                          {trip.status.charAt(0).toUpperCase() + trip.status.slice(1)}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link href={`/admin/dashboard/trips/${trip.id}/edit`} className="p-2 rounded-lg text-neutral-500 hover:text-primary-600 hover:bg-primary-50 transition-colors" aria-label="Edit trip">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                          </Link>
                          <button
                            onClick={() => toggleStatus(trip.id, trip.status)}
                            className="p-2 rounded-lg text-neutral-500 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                            aria-label={trip.status === "upcoming" ? "Mark as completed" : "Mark as upcoming"}
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                          </button>
                          <button
                            onClick={() => deleteTrip(trip.id)}
                            className="p-2 rounded-lg text-neutral-500 hover:text-red-600 hover:bg-red-50 transition-colors"
                            aria-label="Delete trip"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {totalPages > 1 && (
              <div className="mt-6 flex items-center justify-between">
                <p className="text-body-sm text-neutral-500">Page {currentPage} of {totalPages} • {filteredTrips.length} trips</p>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}><ChevronLeft className="w-4 h-4" /></Button>
                  <Button variant="ghost" size="sm" onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}><ChevronRight className="w-4 h-4" /></Button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

