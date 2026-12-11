"use client";

import { motion } from "framer-motion";
import { MapPin, Sunrise, Sunset, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  activities?: string[];
}

interface ItineraryProps {
  itinerary: ItineraryDay[] | null;
}

export function Itinerary({ itinerary }: ItineraryProps) {
  if (!itinerary || itinerary.length === 0) return null;

  return (
    <section className="py-16 lg:py-24" aria-labelledby="itinerary-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mb-12">
          <h2 id="itinerary-heading" className="font-heading font-bold text-heading-lg text-neutral-900">
            Day-by-Day Itinerary
          </h2>
          <p className="text-body-lg text-neutral-500 mt-2">Your adventure, day by day</p>
        </header>

        <div className="space-y-6">
          {itinerary.map((day, index) => (
            <motion.article
              key={day.day}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative group"
            >
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-neutral-200" aria-hidden="true">
                <div className="absolute left-0 top-0 w-1 h-1 -translate-x-1/2 rounded-full bg-primary-600" />
              </div>

              <div className="flex gap-6 pl-14 relative">
                <div className="flex-shrink-0 w-16 text-right pt-1">
                  <span className="font-heading font-bold text-heading-lg text-primary-700">Day {day.day}</span>
                </div>

                <div className="flex-1 bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-shadow duration-300">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center flex-shrink-0">
                      <Sunrise className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-heading font-semibold text-heading-sm text-neutral-900 mb-2">
                        {day.title}
                      </h3>
                      <p className="text-body text-neutral-600 leading-relaxed mb-4">{day.description}</p>

                      {day.activities && day.activities.length > 0 && (
                        <ul className="space-y-2" role="list">
                          {day.activities.map((activity, i) => (
                            <li key={i} className="flex items-center gap-3 text-body-sm text-neutral-600">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary-500 flex-shrink-0 mt-1.5" aria-hidden="true" />
                              <span>{activity}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}