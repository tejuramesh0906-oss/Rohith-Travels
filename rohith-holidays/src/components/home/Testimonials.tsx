"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    name: "Priya Sharma",
    location: "Bangalore",
    trip: "Kashmir Great Lakes Trek",
    rating: 5,
    text: "Absolutely magical experience! The team took care of every detail - from comfortable camping to delicious local meals. Our guide knew the mountains like the back of his hand. The views at each lake were more stunning than the last.",
    avatar: "PS",
  },
  {
    name: "Rajesh & Family",
    location: "Mumbai",
    trip: "Kerala Backwaters & Munnar",
    rating: 5,
    text: "Perfect family vacation! The houseboat stay was incredible, and the kids loved the tea plantation visit. Rohith Holidays customized everything for our multi-generational group. Stress-free planning, unforgettable memories.",
    avatar: "RF",
  },
  {
    name: "Amit Singh",
    location: "Delhi",
    trip: "Spiti Valley Expedition",
    rating: 5,
    text: "Spiti had been on my bucket list for years. The itinerary was perfectly paced - challenging enough to be rewarding, with enough rest days. The homestays were authentic and the local food was amazing. Highly recommend!",
    avatar: "AS",
  },
  {
    name: "Sarah & David",
    location: "London, UK",
    trip: "Rajasthan Royal Heritage",
    rating: 5,
    text: "From the moment we landed, everything was seamless. The palace hotels were breathtaking, our driver was knowledgeable and safe, and the cultural experiences were authentic. Best trip we've ever taken!",
    avatar: "SD",
  },
];

export function Testimonials() {
  return (
    <section className="py-16 lg:py-24 bg-neutral-50" aria-labelledby="testimonials-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 id="testimonials-heading" className="font-heading font-bold text-heading-lg text-neutral-900">
            Traveler Stories
          </h2>
          <p className="text-body-lg text-neutral-500 mt-3">
            Real experiences from real travelers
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
              className="bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-shadow duration-300 h-full flex flex-col"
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