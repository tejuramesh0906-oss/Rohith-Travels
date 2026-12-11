"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Package, Image as ImageIcon, MessageSquare, Users, TrendingUp, Clock } from "lucide-react";
import { useTrips } from "@/hooks/useTrips";
import { useBookings } from "@/hooks/useBookings";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { AdminTableSkeleton } from "@/components/ui/Skeleton";
import { formatCurrency, formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
  const { trips: allTrips, loading: tripsLoading } = useTrips();
  const { bookings, loading: bookingsLoading } = useBookings();

  const upcomingTrips = allTrips.filter((t) => t.status === "upcoming").length;
  const completedTrips = allTrips.filter((t) => t.status === "completed").length;
  const pendingBookings = bookings.filter((b) => b.status === "pending").length;
  const totalBookings = bookings.length;

  const stats = [
    { label: "Upcoming Trips", value: upcomingTrips, icon: Package, color: "bg-primary-100 text-primary-700", href: "/admin/dashboard/trips" },
    { label: "Completed Trips", value: completedTrips, icon: ImageIcon, color: "bg-green-100 text-green-700", href: "/admin/dashboard/gallery" },
    { label: "Pending Bookings", value: pendingBookings, icon: MessageSquare, color: "bg-yellow-100 text-yellow-700", href: "/admin/dashboard/bookings" },
    { label: "Total Enquiries", value: totalBookings, icon: Users, color: "bg-blue-100 text-blue-700", href: "/admin/dashboard/bookings" },
  ];

  const recentBookings = bookings.slice(0, 5);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading font-bold text-display-sm text-neutral-900">Dashboard</h1>
          <p className="text-body text-neutral-500 mt-1">Overview of your travel business</p>
        </div>
        <Link href="/admin/dashboard/trips/new">
          <Button variant="primary" size="lg">
            <Package className="w-5 h-5" /> New Trip
          </Button>
        </Link>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Link key={stat.label} href={stat.href} className="group">
            <Card variant="default" hover className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-body-sm text-neutral-500">{stat.label}</p>
                  <p className="font-heading font-bold text-display-sm text-neutral-900 mt-1">{stat.value}</p>
                </div>
                <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", stat.color)}>
                  <stat.icon className="w-6 h-6" aria-hidden="true" />
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <div className="px-6 py-4 border-b border-neutral-100 flex items-center justify-between">
            <h2 className="font-heading font-semibold text-heading-md text-neutral-900">Recent Bookings</h2>
            <Link href="/admin/dashboard/bookings" className="text-body-sm text-primary-600 hover:underline">View All</Link>
          </div>
          {bookingsLoading ? (
            <AdminTableSkeleton rows={3} />
          ) : recentBookings.length === 0 ? (
            <div className="p-6 text-center text-neutral-500">No bookings yet</div>
          ) : (
            <div className="divide-y divide-neutral-100">
              {recentBookings.map((booking) => (
                <Link key={booking.id} href={`/admin/dashboard/bookings`} className="block px-6 py-4 hover:bg-neutral-50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-neutral-900">{booking.name}</p>
                      <p className="text-body-sm text-neutral-500">{booking.trips.title} • {formatDate(booking.created_at)}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-primary-700">{formatCurrency(booking.trips.price)}</p>
                      <span className={cn(
                        "inline-flex px-2 py-1 rounded-full text-caption font-medium",
                        booking.status === "pending" && "bg-yellow-100 text-yellow-800",
                        booking.status === "confirmed" && "bg-green-100 text-green-800",
                        booking.status === "cancelled" && "bg-red-100 text-red-800"
                      )}>
                        {booking.status}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </Card>

        <Card>
          <div className="px-6 py-4 border-b border-neutral-100 flex items-center justify-between">
            <h2 className="font-heading font-semibold text-heading-md text-neutral-900">Quick Actions</h2>
          </div>
          <div className="p-6 space-y-3">
            <Link href="/admin/dashboard/trips/new" className="block">
              <Button variant="outline" className="w-full justify-start gap-3">
                <Package className="w-5 h-5" />
                <span>Create New Trip</span>
              </Button>
            </Link>
            <Link href="/admin/dashboard/trips" className="block">
              <Button variant="outline" className="w-full justify-start gap-3">
                <Package className="w-5 h-5" />
                <span>Manage Trips</span>
              </Button>
            </Link>
            <Link href="/admin/dashboard/gallery" className="block">
              <Button variant="outline" className="w-full justify-start gap-3">
                <ImageIcon className="w-5 h-5" />
                <span>Manage Gallery</span>
              </Button>
            </Link>
            <Link href="/admin/dashboard/bookings" className="block">
              <Button variant="outline" className="w-full justify-start gap-3">
                <MessageSquare className="w-5 h-5" />
                <span>View All Bookings</span>
              </Button>
            </Link>
            <Link href="/admin/dashboard/settings" className="block">
              <Button variant="outline" className="w-full justify-start gap-3">
                <TrendingUp className="w-5 h-5" />
                <span>Settings</span>
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}