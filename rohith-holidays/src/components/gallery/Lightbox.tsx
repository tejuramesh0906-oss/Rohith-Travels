"use client";

import { useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, Expand } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface GalleryItem {
  id: string;
  type: "photo" | "video";
  url: string;
  alt: string | null;
  video_platform?: "youtube" | "instagram";
  video_title?: string | null;
  trip_title: string;
  trip_slug: string;
}

interface LightboxProps {
  isOpen: boolean;
  onClose: () => void;
  items: GalleryItem[];
  initialIndex: number;
}

export function Lightbox({ isOpen, onClose, items, initialIndex }: LightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex]);

  const goToPrevious = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  }, [items.length]);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  }, [items.length]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goToPrevious();
      if (e.key === "ArrowRight") goToNext();
      if (e.key === "Escape") onClose();
    },
    [goToPrevious, goToNext, onClose]
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleKeyDown]);

  if (!isOpen || items.length === 0) return null;

  const currentItem = items[currentIndex];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black flex items-center justify-center"
        role="dialog"
        aria-modal="true"
        aria-label={`${currentItem.trip_title} - ${currentItem.type === "photo" ? "Photo" : "Video"} ${currentIndex + 1} of ${items.length}`}
        onClick={onClose}
      >
        <button
          onClick={(e) => { e.stopPropagation(); onClose(); }}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-white z-10"
          aria-label="Close lightbox"
        >
          <X className="w-6 h-6" aria-hidden="true" />
        </button>

        <button
          onClick={(e) => { e.stopPropagation(); goToPrevious(); }}
          className="absolute left-4 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-white z-10 hidden sm:block"
          aria-label="Previous"
        >
          <ChevronLeft className="w-7 h-7" aria-hidden="true" />
        </button>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.2 }}
            className="relative max-h-[85vh] max-w-[90vw] z-10"
            onClick={(e) => e.stopPropagation()}
          >
            {currentItem.type === "photo" && (
              <Image
                src={currentItem.url}
                alt={currentItem.alt || `${currentItem.trip_title} - ${currentIndex + 1}`}
                width={1920}
                height={1080}
                className="max-h-[85vh] max-w-[90vw] object-contain"
                placeholder="blur"
                blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAn/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCwAB//2Q=="
                sizes="90vw"
              />
            )}

            {currentItem.type === "video" && currentItem.video_platform === "youtube" && (
              <iframe
                src={`https://www.youtube.com/embed/${new URL(currentItem.url).searchParams.get("v") || currentItem.url.split("/").pop()}?autoplay=1&rel=0`}
                title={currentItem.video_title || "YouTube video"}
                className="w-[90vw] h-[85vh] max-h-[85vh] max-w-[90vw]"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            )}

            {currentItem.type === "video" && currentItem.video_platform === "instagram" && (
              <div className="flex flex-col items-center justify-center h-[85vh] w-[90vw] max-h-[85vh] max-w-[90vw] text-white">
                <p className="mb-4 text-body-lg">Instagram videos open in a new tab</p>
                <a
                  href={currentItem.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-white text-black rounded-xl font-medium hover:bg-neutral-100 transition-colors"
                >
                  View on Instagram
                </a>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <button
          onClick={(e) => { e.stopPropagation(); goToNext(); }}
          className="absolute right-4 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-white z-10 hidden sm:block"
          aria-label="Next"
        >
          <ChevronRight className="w-7 h-7" aria-hidden="true" />
        </button>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-4 z-10">
          <div className="flex gap-1.5" role="tablist" aria-label="Image navigation">
            {items.map((_, index) => (
              <button
                key={index}
                onClick={(e) => { e.stopPropagation(); setCurrentIndex(index); }}
                className={cn(
                  "w-2 h-2 rounded-full transition-all duration-200",
                  "focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-black",
                  index === currentIndex
                    ? "bg-white w-6"
                    : "bg-white/50 hover:bg-white/75"
                )}
                role="tab"
                aria-selected={index === currentIndex}
                aria-label={`View ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-white text-center text-body z-10">
          <p>{currentIndex + 1} / {items.length}</p>
        </div>

        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 max-w-2xl px-4 text-center z-10">
          <p className="text-white text-body-lg font-medium">{currentItem.trip_title}</p>
          {currentItem.alt && <p className="text-white/70 text-body-sm mt-1">{currentItem.alt}</p>}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

import { useState } from "react";
