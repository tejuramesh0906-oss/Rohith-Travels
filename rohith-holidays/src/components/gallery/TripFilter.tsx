"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface TripFilterProps {
  trips: { id: string; title: string; slug: string }[];
  selectedTrip: string;
  onSelectTrip: (slug: string) => void;
}

export function TripFilter({ trips, selectedTrip, onSelectTrip }: TripFilterProps) {
  return (
    <div className="mb-8" role="group" aria-label="Filter by trip">
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Select trip">
        <motion.button
          onClick={() => onSelectTrip("all")}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className={cn(
            "px-4 py-2 rounded-full text-body-sm font-medium transition-all duration-200",
            "focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2",
            selectedTrip === "all"
              ? "bg-primary-700 text-white shadow-card"
              : "bg-white text-neutral-600 hover:bg-neutral-100 border border-neutral-200"
          )}
          role="radio"
          aria-checked={selectedTrip === "all"}
        >
          All Trips
        </motion.button>

        {trips.map((trip, index) => (
          <motion.button
            key={trip.id}
            onClick={() => onSelectTrip(trip.slug)}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05, duration: 0.3 }}
            className={cn(
              "px-4 py-2 rounded-full text-body-sm font-medium transition-all duration-200 whitespace-nowrap",
              "focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2",
              selectedTrip === trip.slug
                ? "bg-primary-700 text-white shadow-card"
                : "bg-white text-neutral-600 hover:bg-neutral-100 border border-neutral-200"
            )}
            role="radio"
            aria-checked={selectedTrip === trip.slug}
          >
            {trip.title}
          </motion.button>
        ))}
      </div>
    </div>
  );
}