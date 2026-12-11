"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

interface PhotoCarouselProps {
  photos: { url: string; alt: string | null }[];
  tripTitle: string;
}

export function PhotoCarousel({ photos, tripTitle }: PhotoCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);

  const goToPrevious = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
  }, [photos.length]);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
  }, [photos.length]);

  const goToIndex = useCallback((index: number) => {
    setCurrentIndex(index);
  }, []);

  if (photos.length === 0) {
    return (
      <div className="aspect-video bg-neutral-100 rounded-2xl flex items-center justify-center">
        <svg className="w-16 h-16 text-neutral-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </div>
    );
  }

  const currentPhoto = photos[currentIndex];

  return (
    <div className="relative">
      <div className="relative aspect-video rounded-2xl overflow-hidden bg-neutral-100">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={currentPhoto.url}
              alt={currentPhoto.alt || `${tripTitle} - Photo ${currentIndex + 1}`}
              fill
              className="object-cover"
              priority={currentIndex === 0}
              sizes="100vw"
              placeholder="blur"
              blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAn/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCwAB//2Q=="
            />
          </motion.div>
        </AnimatePresence>

        {photos.length > 1 && (
          <>
            <button
              onClick={goToPrevious}
              className={cn(
                "absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full",
                "bg-white/90 backdrop-blur-sm text-neutral-700",
                "hover:bg-white hover:text-neutral-900",
                "transition-all duration-200",
                "focus:outline-none focus:ring-2 focus:ring-primary-500",
                fullscreen && "hidden"
              )}
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-6 h-6" aria-hidden="true" />
            </button>
            <button
              onClick={goToNext}
              className={cn(
                "absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full",
                "bg-white/90 backdrop-blur-sm text-neutral-700",
                "hover:bg-white hover:text-neutral-900",
                "transition-all duration-200",
                "focus:outline-none focus:ring-2 focus:ring-primary-500",
                fullscreen && "hidden"
              )}
              aria-label="Next photo"
            >
              <ChevronRight className="w-6 h-6" aria-hidden="true" />
            </button>
          </>
        )}

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2" role="tablist" aria-label="Photo navigation">
          {photos.map((_, index) => (
            <button
              key={index}
              onClick={() => goToIndex(index)}
              className={cn(
                "w-2.5 h-2.5 rounded-full transition-all duration-200",
                "focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2",
                index === currentIndex
                  ? "bg-white w-6"
                  : "bg-white/50 hover:bg-white/75"
              )}
              role="tab"
              aria-selected={index === currentIndex}
              aria-label={`View photo ${index + 1}`}
            />
          ))}
        </div>

        {photos.length > 1 && (
          <button
            onClick={() => setFullscreen(true)}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/90 backdrop-blur-sm text-neutral-700 hover:bg-white hover:text-neutral-900 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
            aria-label="View fullscreen"
          >
            <Expand className="w-5 h-5" aria-hidden="true" />
          </button>
        )}
      </div>

      <AnimatePresence>
        {fullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black flex items-center justify-center"
            role="dialog"
            aria-modal="true"
            aria-label={`${tripTitle} - Photo ${currentIndex + 1} of ${photos.length}`}
          >
            <button
              onClick={() => setFullscreen(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-white"
              aria-label="Close fullscreen"
            >
              <ChevronRight className="w-6 h-6 rotate-45" aria-hidden="true" />
            </button>

            <button
              onClick={goToPrevious}
              className="absolute left-4 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-white"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-7 h-7" aria-hidden="true" />
            </button>

            <motion.img
              key={currentIndex}
              src={currentPhoto.url}
              alt={currentPhoto.alt || `${tripTitle} - Photo ${currentIndex + 1}`}
              className="max-h-[85vh] max-w-[90vw] object-contain"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.2 }}
            />

            <button
              onClick={goToNext}
              className="absolute right-4 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-white"
              aria-label="Next photo"
            >
              <ChevronRight className="w-7 h-7" aria-hidden="true" />
            </button>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2" role="tablist" aria-label="Photo navigation">
              {photos.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToIndex(index)}
                  className={cn(
                    "w-2.5 h-2.5 rounded-full transition-all duration-200",
                    "focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-black",
                    index === currentIndex
                      ? "bg-white w-6"
                      : "bg-white/50 hover:bg-white/75"
                  )}
                  role="tab"
                  aria-selected={index === currentIndex}
                  aria-label={`View photo ${index + 1}`}
                />
              ))}
            </div>

            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-white text-center text-body">
              <p>{currentIndex + 1} / {photos.length}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}