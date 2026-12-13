"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useSettings } from "@/hooks/useSettings";

function getYouTubeVideoId(url: string | null): string | null {
  if (!url) return null;

  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, "");
    let id: string | null = null;

    if (host === "youtu.be") {
      id = parsed.pathname.split("/").filter(Boolean)[0] || null;
    } else if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
      id = parsed.searchParams.get("v") || parsed.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1] || null;
    }

    return id && /^[\w-]{11}$/.test(id) ? id : null;
  } catch {
    return null;
  }
}

function parseTimestamp(value: string | null): number | null {
  if (!value) return null;
  const parts = value.split(":").map(Number);
  if (parts.length !== 3 || parts.some((part) => !Number.isFinite(part))) return null;
  return parts[0] * 3600 + parts[1] * 60 + parts[2];
}

export function Hero() {
  const { settings, loading } = useSettings();

  if (loading) {
    return (
      <section className="relative min-h-screen flex items-center justify-center bg-neutral-100">
        <div className="animate-pulse space-y-6 max-w-3xl mx-auto px-4 text-center">
          <div className="h-8 bg-neutral-200 rounded w-1/2 mx-auto" />
          <div className="h-12 bg-neutral-200 rounded w-3/4 mx-auto" />
          <div className="h-6 bg-neutral-200 rounded w-1/3 mx-auto" />
          <div className="h-12 w-48 bg-neutral-200 rounded-xl mx-auto mt-4" />
        </div>
      </section>
    );
  }

  const heroImage = settings.hero_image || "/placeholder-trip.jpg";
  const heroVideoId = getYouTubeVideoId(settings.hero_video_url);
  const heroVideoFileUrl = settings.hero_video_file_url;
  const configuredStartTime = parseTimestamp(settings.hero_video_start_time) ?? 0;
  const configuredEndTime = parseTimestamp(settings.hero_video_end_time);
  const hasValidEndTime = configuredEndTime !== null && configuredEndTime > configuredStartTime;
  const hasVideoSegment = configuredStartTime > 0 || hasValidEndTime;
  const youtubeParams = new URLSearchParams({
    autoplay: "1",
    mute: "1",
    controls: "0",
    loop: "1",
    playlist: heroVideoId || "",
    playsinline: "1",
    rel: "0",
    modestbranding: "1",
    iv_load_policy: "3",
  });
  if (configuredStartTime > 0) youtubeParams.set("start", String(Math.floor(configuredStartTime)));
  if (hasValidEndTime && configuredEndTime !== null) youtubeParams.set("end", String(Math.floor(configuredEndTime)));

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" aria-labelledby="hero-title">
      <div className="absolute inset-0 z-0">
        {!heroVideoId && !heroVideoFileUrl && <Image
          src={heroImage}
          alt=""
          fill
          className="object-cover"
          priority
          sizes="100vw"
          placeholder="blur"
          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAn/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCwAB//2Q=="
        />}
        {heroVideoId ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${heroVideoId}?${youtubeParams.toString()}`}
            title="Homepage background video"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{ width: "max(100vw, 177.78vh)", height: "max(56.25vw, 100vh)" }}
            allow="autoplay; encrypted-media; picture-in-picture"
            tabIndex={-1}
          />
        ) : heroVideoFileUrl ? (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop={!hasVideoSegment}
            playsInline
            preload="metadata"
            poster={heroImage}
            aria-hidden="true"
            onLoadedMetadata={(event) => {
              const video = event.currentTarget;
              const startTime = configuredStartTime < video.duration ? configuredStartTime : 0;
              if (startTime > 0) {
                video.currentTime = startTime;
                void video.play().catch(() => {});
              }
            }}
            onTimeUpdate={(event) => {
              const video = event.currentTarget;
              if (hasValidEndTime && configuredEndTime !== null && video.currentTime >= configuredEndTime) {
                video.currentTime = configuredStartTime < video.duration ? configuredStartTime : 0;
                void video.play().catch(() => {});
              }
            }}
            onEnded={(event) => {
              if (!hasVideoSegment) return;
              const video = event.currentTarget;
              video.currentTime = configuredStartTime < video.duration ? configuredStartTime : 0;
              void video.play().catch(() => {});
            }}
          >
            <source src={heroVideoFileUrl} />
          </video>
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-900/60 via-neutral-900/40 to-neutral-900/70" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-4xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white text-body-sm font-medium mb-6"
          >
            <Sparkles className="w-4 h-4 text-yellow-300" aria-hidden="true" />
            <span>Handcrafted journeys • Local experts • Unforgettable memories</span>
          </motion.div>

          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="font-heading font-bold text-display-xl text-white mb-6 leading-tight"
          >
            {settings.tagline || "Rohith Holidays Travel Explore Create Memories"}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-body-lg text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Discover curated travel experiences designed around you. Private tours, hidden gems, and authentic encounters across breathtaking destinations.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/trips"
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 text-body-lg font-medium text-neutral-900 bg-white rounded-xl hover:bg-neutral-100 transition-all duration-200 shadow-float"
            >
              Explore Trips
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-body-lg font-medium text-white bg-white/10 backdrop-blur-sm border border-white/30 rounded-xl hover:bg-white/20 transition-all duration-200"
            >
              Get in Touch
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce"
          aria-hidden="true"
        >
          <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
