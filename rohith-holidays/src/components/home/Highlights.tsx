"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle, MapPin, Users, Heart, Star, Shield } from "lucide-react";
import { cn } from "@/lib/utils";

const highlights = [
  {
    icon: MapPin,
    title: "Curated Destinations",
    description: "Handpicked locations off the beaten path, verified by our local experts for authentic experiences.",
  },
  {
    icon: Users,
    title: "Small Group Sizes",
    description: "Intimate groups of 6-12 travelers ensure personal attention and genuine connections.",
  },
  {
    icon: Heart,
    title: "Local Guides",
    description: "Passionate locals who share their culture, stories, and hidden gems you won't find in guidebooks.",
  },
  {
    icon: Star,
    title: "Flexible Itineraries",
    description: "Adjust plans on the go based on weather, wildlife sightings, and group preferences.",
  },
  {
    icon: Shield,
    title: "Safety First",
    description: "Comprehensive safety protocols, experienced guides, and 24/7 support throughout your journey.",
  },
  {
    icon: CheckCircle,
    title: "All-Inclusive Pricing",
    description: "Transparent pricing with no hidden costs. Accommodation, meals, activities, and transfers included.",
  },
];

const stats = [
  { value: "200+", label: "Happy Travelers" },
  { value: "50+", label: "Destinations" },
  { value: "98%", label: "Satisfaction Rate" },
  { value: "10+", label: "Years Experience" },
];

export function Highlights() {
  return (
    <section className="py-12 sm:py-16 lg:py-24 bg-cream-50" aria-labelledby="highlights-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <h2 id="highlights-heading" className="font-heading font-bold text-heading-lg text-neutral-900">
            Why Travel With Us
          </h2>
          <p className="text-body-lg text-neutral-500 mt-3">
            Every detail considered so you can focus on the experience
          </p>
        </div>

        <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-12 sm:mb-16">
          {highlights.map((highlight, index) => (
            <motion.article
              key={highlight.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="group p-5 sm:p-6 bg-white rounded-2xl shadow-card hover:shadow-card-hover transition-shadow duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center mb-4 group-hover:bg-primary-700 group-hover:text-white transition-colors duration-300">
                <highlight.icon className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-heading font-semibold text-heading-sm text-neutral-900 mb-2">
                {highlight.title}
              </h3>
              <p className="text-body text-neutral-600 leading-relaxed">{highlight.description}</p>
            </motion.article>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-center p-4 sm:p-6 bg-white rounded-2xl shadow-card"
            >
              <div className="font-heading font-bold text-display-md text-primary-700 mb-1">{stat.value}</div>
              <div className="text-body text-neutral-500">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
