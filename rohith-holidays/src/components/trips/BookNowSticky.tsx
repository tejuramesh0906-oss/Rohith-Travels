"use client";

import { useState } from "react";
import { Calendar, Users, IndianRupee, ArrowRight, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { BookingModal } from "@/components/forms/BookingModal";
import { formatDateRange, formatCurrency } from "@/lib/utils";
import { cn } from "@/lib/utils";
import type { SettingsKeys } from "@/types/settings";

interface BookNowStickyProps {
  trip: {
    id: string;
    title: string;
    slug: string;
    start_date: string;
    end_date: string;
    price: number;
    seats_left: number;
    seats_total: number;
    inclusions: string | null;
    exclusions: string | null;
    pack_list: string | null;
    meeting_point: string | null;
  };
  settings: SettingsKeys;
}

export function BookNowSticky({ trip, settings }: BookNowStickyProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const handleBookingComplete = () => {
    setBookingSuccess(true);
    setModalOpen(false);
    setTimeout(() => setBookingSuccess(false), 3000);
  };

  const handleBookingCancel = () => {
    setModalOpen(false);
  };

  return (
    <>
      <div className="sticky bottom-0 left-0 right-0 z-40 border-t border-neutral-200 bg-white shadow-lg">
        <div className="mx-auto max-w-7xl px-4 py-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] sm:px-6 sm:py-4 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4 text-center sm:text-left w-full sm:w-auto">
              <div className="flex items-center gap-2 text-body-sm text-neutral-600">
                <Calendar className="w-4 h-4 text-neutral-400" aria-hidden="true" />
                <span>{formatDateRange(trip.start_date, trip.end_date)}</span>
              </div>
              <div className="flex items-center gap-2 text-body-sm text-neutral-600">
                <Users className="w-4 h-4 text-neutral-400" aria-hidden="true" />
                <span>{trip.seats_left} of {trip.seats_total} seats left</span>
              </div>
              <div className="flex items-center gap-1 text-heading-md font-heading font-bold text-primary-700">
                <IndianRupee className="text-body-lg font-normal" aria-hidden="true" />
                {formatCurrency(trip.price, settings.currency, "").replace(settings.currency_symbol, "")}
                <span className="font-normal text-body text-neutral-500">/person</span>
              </div>
            </div>

            <Button
              size="xl"
              onClick={() => setModalOpen(true)}
              disabled={trip.seats_left === 0}
              className="w-full sm:w-auto"
            >
              {trip.seats_left === 0 ? "Fully Booked" : "Book Now"}
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {modalOpen && (
          <BookingModal
            isOpen={modalOpen}
            onClose={handleBookingCancel}
            onSuccess={handleBookingComplete}
            trip={trip}
            settings={settings}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {bookingSuccess && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed bottom-28 left-1/2 -translate-x-1/2 z-50 bg-green-600 text-white px-6 py-4 rounded-xl shadow-float flex items-center gap-3"
            role="alert"
            aria-live="polite"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="font-medium">Booking request sent! Check WhatsApp for confirmation.</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
