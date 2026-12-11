"use client";

import { useState } from "react";
import { Play, Video, Camera } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface VideoEmbedProps {
  url: string;
  platform: "youtube" | "instagram";
  title?: string | null;
}

function getVideoId(url: string, platform: "youtube" | "instagram"): string | null {
  if (platform === "youtube") {
    const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
    const match = url.match(regex);
    return match ? match[1] : null;
  }
  if (platform === "instagram") {
    const regex = /instagram\.com\/(?:p|reel|tv)\/([^"\/\s?]+)/;
    const match = url.match(regex);
    return match ? match[1] : null;
  }
  return null;
}

function getThumbnailUrl(url: string, platform: "youtube" | "instagram"): string {
  if (platform === "youtube") {
    const id = getVideoId(url, "youtube");
    return id ? `https://img.youtube.com/vi/${id}/maxresdefault.jpg` : "";
  }
  return "";
}

export function VideoEmbed({ url, platform, title }: VideoEmbedProps) {
  const [playing, setPlaying] = useState(false);
  const videoId = getVideoId(url, platform);
  const thumbnailUrl = getThumbnailUrl(url, platform);

  if (!videoId) {
    return (
      <div className="aspect-video bg-neutral-100 rounded-2xl flex items-center justify-center">
        <div className="text-center p-4">
          <svg className="w-12 h-12 mx-auto text-neutral-300 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-body text-neutral-500">Unable to load video</p>
        </div>
      </div>
    );
  }

  if (platform === "youtube") {
    const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;

    return (
      <div className="relative aspect-video rounded-2xl overflow-hidden bg-neutral-100 group">
        {!playing && thumbnailUrl && (
          <img
            src={thumbnailUrl}
            alt={title || "Video thumbnail"}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        )}

        {!playing && (
          <button
            onClick={() => setPlaying(true)}
            className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/40 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-black"
            aria-label={`Play video: ${title || "Video"}`}
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="w-20 h-20 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-float hover:bg-white transition-colors"
            >
              <Play className="w-8 h-8 text-neutral-900 ml-1" aria-hidden="true" />
            </motion.div>
          </button>
        )}

        {playing && (
          <iframe
            src={embedUrl}
            title={title || "YouTube video"}
            className="absolute inset-0 w-full h-full"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        )}

        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-2 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-full text-white text-body-sm pointer-events-auto">
            <Video className="w-4 h-4" aria-hidden="true" />
            <span>{title || "YouTube"}</span>
          </div>
        </div>
      </div>
    );
  }

  if (platform === "instagram") {
    return (
      <div className="relative aspect-video rounded-2xl overflow-hidden bg-neutral-100">
        <div className="absolute inset-0 flex items-center justify-center bg-black/30">
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-20 h-20 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-float hover:bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-black"
            aria-label={`View on Instagram: ${title || "Video"}`}
          >
            <Play className="w-8 h-8 text-neutral-900 ml-1" aria-hidden="true" />
          </a>
        </div>
        <div className="absolute bottom-3 left-3 right-3">
          <div className="flex items-center gap-2 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-full text-white text-body-sm max-w-xs">
            <Camera className="w-4 h-4" aria-hidden="true" />
            <span className="truncate">{title || "Instagram Reel"}</span>
          </div>
        </div>
      </div>
    );
  }

  return null;
}