"use client";

import { motion } from "framer-motion";
import { CheckCircle, XCircle, Package, Utensils, Bed, Car, Shield, Heart, MapPin, Camera } from "lucide-react";
import { cn } from "@/lib/utils";

interface InclusionsExclusionsProps {
  inclusions: string | null;
  exclusions: string | null;
}

const inclusionIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  accommodation: Bed,
  meals: Utensils,
  transport: Car,
  guide: MapPin,
  activities: Camera,
  insurance: Shield,
  permits: Shield,
  equipment: Package,
};

const exclusionIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  flights: Camera,
  visa: Shield,
  insurance: Shield,
  personal: Heart,
  tips: Heart,
  alcohol: Heart,
  optional: Camera,
};

function getIconForItem(text: string, isInclusion: boolean): React.ComponentType<{ className?: string }> {
  const lowerText = text.toLowerCase();
  const icons = isInclusion ? inclusionIcons : exclusionIcons;

  for (const [keyword, Icon] of Object.entries(icons)) {
    if (lowerText.includes(keyword)) return Icon;
  }

  return isInclusion ? CheckCircle : XCircle;
}

function parseItems(text: string | null): string[] {
  if (!text) return [];
  return text
    .split(/[,;]\s*|\n/)
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
}

function renderItems(items: string[], isInclusion: boolean) {
  const IconComponent = isInclusion ? CheckCircle : XCircle;
  const baseColor = isInclusion ? "text-green-600 bg-green-50" : "text-red-600 bg-red-50";
  const hoverColor = isInclusion ? "hover:bg-green-100" : "hover:bg-red-100";

  return items.map((item, index) => {
    const DynamicIcon = getIconForItem(item, isInclusion);
    return (
      <motion.li
        key={`${isInclusion}-${index}`}
        initial={{ opacity: 0, x: isInclusion ? -20 : 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ delay: index * 0.05, duration: 0.4 }}
        className={cn(
          "flex items-center gap-3 p-3 rounded-xl transition-colors",
          baseColor,
          hoverColor
        )}
      >
        <DynamicIcon className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
        <span className="text-body text-neutral-700">{item}</span>
      </motion.li>
    );
  });
}

export function InclusionsExclusions({ inclusions, exclusions }: InclusionsExclusionsProps) {
  const inclusionItems = parseItems(inclusions);
  const exclusionItems = parseItems(exclusions);

  if (inclusionItems.length === 0 && exclusionItems.length === 0) return null;

  return (
    <section className="py-16 lg:py-24 bg-neutral-50" aria-labelledby="inclusions-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-12">
          <h2 id="inclusions-heading" className="font-heading font-bold text-heading-lg text-neutral-900">
            What's Included & What's Not
          </h2>
          <p className="text-body-lg text-neutral-500 mt-2">Transparent pricing - no hidden surprises</p>
        </header>

        <div className="grid gap-8 lg:grid-cols-2">
          {inclusionItems.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl p-6 shadow-card"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-green-100 text-green-700 flex items-center justify-center">
                  <CheckCircle className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-heading font-semibold text-heading-md text-neutral-900">Inclusions</h3>
              </div>
              <ul className="space-y-2" role="list">
                {renderItems(inclusionItems, true)}
              </ul>
            </motion.div>
          )}

          {exclusionItems.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-card"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-red-100 text-red-700 flex items-center justify-center">
                  <XCircle className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-heading font-semibold text-heading-md text-neutral-900">Exclusions</h3>
              </div>
              <ul className="space-y-2" role="list">
                {renderItems(exclusionItems, false)}
              </ul>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}