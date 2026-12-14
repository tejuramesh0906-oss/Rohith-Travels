"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { X, Loader2, CheckCircle } from "lucide-react";
import { bookingSchema, type BookingFormData } from "@/lib/validations";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { formatCurrency } from "@/lib/utils";
import { toast } from "@/components/ui/Toast";
import type { SettingsKeys } from "@/types/settings";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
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

export function BookingModal({ isOpen, onClose, onSuccess, trip, settings }: BookingModalProps) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema) as any,
    defaultValues: { seats: 1 },
  });

  const seatsValue = watch("seats");

  const onSubmit = async (data: BookingFormData) => {
    const whatsappWindow = window.open("about:blank", "_blank");
    if (whatsappWindow) whatsappWindow.opener = null;
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, trip_id: trip.id }),
      });
      const result = await response.json() as { error?: string; whatsappUrl?: string };
      if (!response.ok) throw new Error(result.error || "Your booking could not be saved");
      if (!result.whatsappUrl) throw new Error("The booking was saved, but WhatsApp could not be opened.");
      if (whatsappWindow) whatsappWindow.location.replace(result.whatsappUrl);
      else window.location.assign(result.whatsappUrl);
      onSuccess();
      reset();
    } catch (error) {
      whatsappWindow?.close();
      toast({ title: "Booking failed", message: error instanceof Error ? error.message : "Please try again.", type: "error" });
    }
  };

  if (!isOpen) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Book Your Trip"
      description={`${trip.title} • ${trip.seats_left} seats remaining`}
      size="lg"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div className="bg-primary-50 rounded-xl p-4 mb-2">
          <h4 className="font-heading font-semibold text-heading-sm text-neutral-900 mb-2">
            {trip.title}
          </h4>
          <div className="flex flex-wrap items-center gap-4 text-body-sm text-neutral-600">
            <span className="font-medium text-primary-700">
              {formatCurrency(trip.price, settings.currency, settings.currency_symbol)}/person
            </span>
            <span>{trip.seats_left} seats left</span>
          </div>
        </div>

        <Input
          label="Full Name"
          placeholder="John Doe"
          error={errors.name?.message}
          {...register("name")}
          required
          autoComplete="name"
        />

        <Input
          label="Phone Number (WhatsApp)"
          placeholder="+91 98765 43210"
          type="tel"
          error={errors.phone?.message}
          {...register("phone")}
          required
          autoComplete="tel"
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Number of Seats"
            type="number"
            min="1"
            max={trip.seats_left}
            error={errors.seats?.message}
            {...register("seats", { valueAsNumber: true })}
            required
          />

          <div className="sm:col-span-2">
            <label className="block text-body-sm font-medium text-neutral-700 mb-1.5">
              Trip Summary
            </label>
            <div className="bg-neutral-50 rounded-xl p-4 space-y-2 text-body-sm">
              <div className="flex justify-between">
                <span className="text-neutral-500">Price per person</span>
                <span className="font-medium text-neutral-900">{formatCurrency(trip.price, settings.currency, settings.currency_symbol)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Seats</span>
                <span className="font-medium text-neutral-900">{seatsValue || 1}</span>
              </div>
              <div className="flex justify-between border-t border-neutral-200 pt-2">
                <span className="text-neutral-500 font-medium">Total</span>
                <span className="font-heading font-bold text-heading-sm text-primary-700">
                  {formatCurrency(
                    trip.price * (seatsValue || 1),
                    settings.currency,
                    settings.currency_symbol
                  )}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-neutral-100">
          <Button type="button" variant="ghost" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" loading={isSubmitting} size="lg">
            {isSubmitting ? "Sending..." : "Confirm & Open WhatsApp"}
            <CheckCircle className="w-5 h-5" aria-hidden="true" />
          </Button>
        </div>
      </form>
    </Modal>
  );
}
