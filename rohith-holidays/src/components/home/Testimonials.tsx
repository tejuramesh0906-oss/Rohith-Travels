"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    name: "Ananya Rao",
    location: "Bengaluru",
    trip: "Udupi Coastal Trip",
    rating: 5,
    text: "Our Udupi trip was a lovely mix of temple visits, beach time, and local food. The schedule felt relaxed, and having transport arranged between stops made the whole trip easy to enjoy.",
    avatar: "AR",
  },
  {
    name: "Vikram Hegde",
    location: "Bengaluru",
    trip: "Shirdi Pilgrimage",
    rating: 5,
    text: "The Shirdi trip was peaceful and well organized. The travel arrangements and timings were clear, which helped us focus on our darshan and spend time together as a family.",
    avatar: "VH",
  },
  {
    name: "Meera Iyer",
    location: "Bengaluru",
    trip: "Kerala Holiday",
    rating: 5,
    text: "Kerala was beautiful, from the backwaters to the green hills. We appreciated the comfortable pace, helpful local guidance, and time to enjoy each place without feeling rushed.",
    avatar: "MI",
  },
  {
    name: "Arjun Shetty",
    location: "Bengaluru",
    trip: "Bombay City Trip",
    rating: 5,
    text: "The Bombay trip was full of energy and great sights. The city highlights were planned thoughtfully, and the transport between stops helped us make the most of our time.",
    avatar: "AS",
  },
];

export function Testimonials() {
  return (
    <section className="py-12 sm:py-16 lg:py-24 bg-neutral-50" aria-labelledby="testimonials-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <h2 id="testimonials-heading" className="font-heading font-bold text-heading-lg text-neutral-900">
            Traveler Stories
          </h2>
          <p className="text-body-lg text-neutral-500 mt-3">
            Sample traveler stories from Udupi, Shirdi, Kerala, and Bombay
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((testimonial, index) => (
            <motion.article
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white rounded-2xl p-5 sm:p-6 shadow-card hover:shadow-card-hover transition-shadow duration-300 h-full flex flex-col"
            >
              <div className="flex items-center gap-1 mb-4" aria-label={`${testimonial.rating} out of 5 stars`}>
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      "w-5 h-5",
                      i < testimonial.rating ? "fill-yellow-400 text-yellow-400" : "text-neutral-300"
                    )}
                    aria-hidden="true"
                  />
                ))}
              </div>

              <Quote className="w-8 h-8 text-primary-200 mb-4" aria-hidden="true" />

              <blockquote className="text-body text-neutral-600 leading-relaxed mb-6 flex-1">
                &ldquo;{testimonial.text}&rdquo;
              </blockquote>

              <div className="flex items-center gap-3 pt-4 border-t border-neutral-100">
                <div className="w-10 h-10 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-medium text-body-sm">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-medium text-body text-neutral-900">{testimonial.name}</div>
                  <div className="text-body-sm text-neutral-500">{testimonial.location} • {testimonial.trip}</div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
