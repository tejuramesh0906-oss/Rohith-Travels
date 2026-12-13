"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const features = [
  {
    title: "Personalized Planning",
    description:
      "We don't do cookie-cutter tours. Every journey is crafted around your interests, pace, and travel style. Tell us your dream, we'll design the itinerary.",
    icon: "🎨",
  },
  {
    title: "Local Expertise",
    description:
      "Our team lives in the destinations we offer. We know the hidden trails, the best local restaurants, the perfect sunset spots, and the stories behind every place.",
    icon: "🗺️",
  },
  {
    title: "Responsible Travel",
    description:
      "We partner with local communities, support conservation efforts, and ensure tourism benefits the people and places you visit. Travel with purpose.",
    icon: "🌿",
  },
  {
    title: "Seamless Logistics",
    description:
      "From airport transfers to dietary requirements, we handle every detail. You just show up and experience. 24/7 support throughout your journey.",
    icon: "✈️",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-12 sm:py-16 lg:py-24" aria-labelledby="why-choose-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <h2 id="why-choose-heading" className="font-heading font-bold text-heading-lg text-neutral-900">
              The Rohith Holidays Difference
            </h2>
            <p className="text-body-lg text-neutral-500 mt-3 leading-relaxed sm:mt-4">
              We believe travel should transform you. Not just take you places, but change how you see the world.
            </p>

            <div className="mt-8 space-y-6 sm:mt-10 sm:space-y-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: index * 0.15, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="flex min-w-0 gap-3 sm:gap-4"
                >
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center flex-shrink-0 text-2xl">
                    {feature.icon}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-heading font-semibold text-heading-sm text-neutral-900 mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-body text-neutral-600 leading-relaxed">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="mt-8 sm:mt-12"
            >
              <a
                href="/about"
                className="inline-flex min-h-11 items-center justify-center gap-2 px-6 py-3 text-body font-medium text-primary-700 bg-primary-50 rounded-xl hover:bg-primary-100 transition-colors"
              >
                Learn More About Us
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: 0.3, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative min-w-0"
          >
            <div className="relative aspect-[7/5] rounded-2xl overflow-hidden shadow-float">
              <Image
                src="/why-choose.jpg"
                alt="Travelers enjoying a scenic view together"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                placeholder="blur"
                blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAn/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCwAB//2Q=="
              />
            </div>

            <div className="mt-4 grid gap-3 rounded-2xl bg-white p-4 shadow-float sm:grid-cols-3 sm:gap-2 sm:p-5 lg:mt-6">
              <div className="flex items-center gap-3 sm:flex-col sm:items-center sm:text-center">
                <div className="w-12 h-12 rounded-xl bg-green-100 text-green-700 flex items-center justify-center text-2xl">⭐</div>
                <div>
                  <div className="font-heading font-bold text-heading-md text-neutral-900">4.9/5</div>
                  <div className="text-body-sm text-neutral-500">Average Rating</div>
                </div>
              </div>
              <div className="flex items-center gap-3 sm:flex-col sm:items-center sm:text-center">
                <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center text-2xl">🔁</div>
                <div>
                  <div className="font-heading font-bold text-heading-md text-neutral-900">85%</div>
                  <div className="text-body-sm text-neutral-500">Repeat Travelers</div>
                </div>
              </div>
              <div className="flex items-center gap-3 sm:flex-col sm:items-center sm:text-center">
                <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-700 flex items-center justify-center text-2xl">🤝</div>
                <div>
                  <div className="font-heading font-bold text-heading-md text-neutral-900">100%</div>
                  <div className="text-body-sm text-neutral-500">Local Partnerships</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
