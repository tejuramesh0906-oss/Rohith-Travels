"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Play, Image as ImageIcon, Video, Camera, Expand } from "lucide-react";
import { GallerySkeleton } from "@/components/ui/Skeleton";
import { VideoEmbed } from "./VideoEmbed";
import { cn } from "@/lib/utils";

interface GalleryItem {
  id: string;
  trip_id: string;
  trip_title: string;
  trip_slug: string;
  type: "photo" | "video";
  url: string;
  alt: string | null;
  video_platform?: "youtube" | "instagram";
  video_title?: string | null;
  created_at: string;
}

interface GalleryGridProps {
  items: GalleryItem[];
  onOpenLightbox: (items: GalleryItem[], index: number) => void;
  loading?: boolean;
}

export function GalleryGrid({ items, onOpenLightbox, loading = false }: GalleryGridProps) {
  if (loading) {
    return <GallerySkeleton />;
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-16 lg:py-24" role="status">
        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-neutral-100 flex items-center justify-center">
          <ImageIcon className="w-8 h-8 text-neutral-400" aria-hidden="true" />
        </div>
        <h3 className="font-heading font-semibold text-heading-md text-neutral-900 mb-2">No photos or videos yet</h3>
        <p className="text-body text-neutral-500">Completed trips will appear here automatically.</p>
      </div>
    );
  }

  return (
    <div
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      role="list"
      aria-label="Gallery"
    >
      {items.map((item, index) => (
        <motion.article
          key={item.id}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: index * 0.03, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="group relative rounded-2xl overflow-hidden bg-neutral-100"
          role="listitem"
        >
          {item.type === "photo" ? (
            <>
              <button
                onClick={() => onOpenLightbox(items, index)}
                className="absolute inset-0 w-full h-full focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-black"
                aria-label={`View ${item.alt || "photo"} from ${item.trip_title} in fullscreen`}
              >
                <Image
                  src={item.url}
                  alt={item.alt || `${item.trip_title} photo`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  placeholder="blur"
                  blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAn/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCwAB//2Q=="
                />
              </button>

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <div className="w-full text-white">
                  <p className="font-medium text-body-sm truncate">{item.trip_title}</p>
                  {item.alt && <p className="text-body-sm opacity-80 truncate">{item.alt}</p>}
                </div>
              </div>

              <div className="absolute top-3 left-3 flex gap-1.5">
                <span className="px-2 py-1 text-caption font-medium text-white bg-black/60 backdrop-blur-sm rounded-full">
                  {item.trip_title}
                </span>
              </div>
            </>
          ) : (
            <VideoEmbed url={item.url} platform={item.video_platform!} title={item.video_title} />
          )}

          <div className="absolute bottom-3 right-3 flex gap-1.5">
            {item.type === "photo" && (
              <button
                onClick={(e) => { e.stopPropagation(); onOpenLightbox(items, index); }}
                className="p-2 rounded-full bg-white/90 backdrop-blur-sm text-neutral-700 hover:bg-white hover:text-neutral-900 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
                aria-label={`Expand ${item.alt || "photo"}`}
              >
                <Expand className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
            {item.type === "video" && (
              <span className={cn(
                "px-2 py-1 text-caption font-medium rounded-full flex items-center gap-1",
                item.video_platform === "youtube"
                  ? "bg-red-500 text-white"
                  : "bg-pink-500 text-white"
              )}>
                {item.video_platform === "youtube" ? <Video className="w-3 h-3" /> : <Camera className="w-3 h-3" />}
                <Play className="w-3 h-3" aria-hidden="true" />
              </span>
            )}
          </div>
        </motion.article>
      ))}
    </div>
  );
}