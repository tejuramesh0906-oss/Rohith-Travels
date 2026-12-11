"use client";

import { motion } from "framer-motion";
import { Check, Package, Sun, Cloud, Snowflake, Droplets, Zap, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

interface PackListProps {
  packList: string | null;
}

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  clothing: Package,
  warm: Sun,
  cold: Snowflake,
  rain: Cloud,
  water: Droplets,
  electronics: Zap,
  documents: MapPin,
  medical: Package,
  toiletries: Package,
  optional: Package,
};

function getCategoryIcon(item: string): React.ComponentType<{ className?: string }> {
  const lower = item.toLowerCase();
  for (const [keyword, Icon] of Object.entries(categoryIcons)) {
    if (lower.includes(keyword)) return Icon;
  }
  return Package;
}

function parsePackList(text: string | null): string[] {
  if (!text) return [];
  return text
    .split(/[,;]\s*|\n/)
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
}

export function PackList({ packList }: PackListProps) {
  const items = parsePackList(packList);

  if (items.length === 0) return null;

  return (
    <section className="py-16 lg:py-24" aria-labelledby="packlist-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-12">
          <h2 id="packlist-heading" className="font-heading font-bold text-heading-lg text-neutral-900">
            What to Pack
          </h2>
          <p className="text-body-lg text-neutral-500 mt-2">Essentials for a comfortable journey</p>
        </header>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => {
            const Icon = getCategoryIcon(item);
            return (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.05, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="group bg-white rounded-2xl p-5 shadow-card hover:shadow-card-hover transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-300",
                    "bg-primary-100 text-primary-700 group-hover:bg-primary-600 group-hover:text-white"
                  )}>
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="flex-1">
                    <p className="text-body font-medium text-neutral-900 group-hover:text-primary-700 transition-colors">
                      {item}
                    </p>
                  </div>
                  <Check className={cn(
                    "w-5 h-5 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity",
                    "text-primary-600"
                  )} aria-hidden="true" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}