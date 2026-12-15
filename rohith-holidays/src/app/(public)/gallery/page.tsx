"use client";

import { useState } from "react";
import { useGallery } from "@/hooks/useGallery";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { TripFilter } from "@/components/gallery/TripFilter";
import { Lightbox } from "@/components/gallery/Lightbox";
import { GallerySkeleton } from "@/components/ui/Skeleton";

export default function GalleryPage() {
  const { items, trips, loading, selectedTrip, setSelectedTrip } = useGallery();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const handleOpenLightbox = (allItems: typeof items, index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="pt-8 pb-12 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mb-10">
          <h1 className="font-heading font-bold text-heading-lg text-neutral-900">
            Gallery
          </h1>
          <p className="text-body-lg text-neutral-500 mt-2">
            Memories from our completed adventures
          </p>
        </header>

        <TripFilter trips={trips} selectedTrip={selectedTrip} onSelectTrip={setSelectedTrip} />

        <GalleryGrid
          items={items}
          onOpenLightbox={handleOpenLightbox}
          loading={loading}
        />

        <Lightbox
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          items={items}
          initialIndex={lightboxIndex}
        />
      </div>
    </div>
  );
}
