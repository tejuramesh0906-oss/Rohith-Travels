"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import type { SettingsKeys } from "@/types/settings";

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

export function Hero({ settings }: { settings: SettingsKeys }) {
  const tagline = settings.tagline?.trim() || "Rohith Holidays Travel Explore Create Memories";
  const taglineParts = /^(.*?)\s+(Travel Explore Create Memories)$/i.exec(tagline);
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
    <section className="relative flex min-h-[calc(100svh-4.5rem)] items-start justify-center overflow-hidden bg-neutral-950 sm:min-h-screen sm:items-center" aria-labelledby="hero-title">
      <div className="absolute inset-0 z-0 bg-neutral-950">
        {heroVideoId ? (
          <>
            <div
              className="absolute inset-0 bg-cover bg-center sm:hidden"
              style={{ backgroundImage: `url(https://img.youtube.com/vi/${heroVideoId}/maxresdefault.jpg)` }}
              aria-hidden="true"
            />
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${heroVideoId}?${youtubeParams.toString()}`}
              title="Homepage background video"
              loading="eager"
              className="hero-youtube-frame pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 sm:block"
              allow="autoplay; encrypted-media; picture-in-picture"
              tabIndex={-1}
            />
          </>
        ) : heroVideoFileUrl ? (
          <video
            className="absolute inset-0 h-full w-full scale-[1.08] object-cover sm:scale-[1.15]"
            autoPlay
            muted
            loop={!hasVideoSegment}
            playsInline
            preload="auto"
            controls={false}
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
        <div className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-neutral-950/50 via-neutral-900/25 to-transparent sm:h-56 lg:h-64" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-neutral-950/60 via-neutral-900/30 to-transparent sm:h-80 lg:h-96" />
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-900/30 via-neutral-900/15 to-neutral-900/35" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-[9vh] pb-20 sm:px-6 sm:py-20 lg:px-8 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-7xl text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mb-5 inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-center text-xs font-medium text-white backdrop-blur-sm sm:mb-6 sm:px-4 sm:py-2 sm:text-body-sm"
          >
            <Sparkles className="w-4 h-4 text-yellow-300" aria-hidden="true" />
            <span className="sm:hidden">Handcrafted journeys • Local experts</span>
            <span className="hidden sm:inline">Handcrafted journeys • Local experts • Unforgettable memories</span>
          </motion.div>

          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mb-4 max-w-none text-balance font-heading text-[clamp(2.75rem,12vw,3.75rem)] font-bold leading-[0.98] text-white sm:mb-6 sm:text-[clamp(2.5rem,9vw,5rem)] sm:leading-tight"
          >
            {taglineParts?.[1].trim() ? (
              <>
                <span className="block">{taglineParts[1].trim()}</span>
                <span className="block text-[clamp(1.15rem,4.8vw,4rem)] leading-tight sm:text-[clamp(2rem,4.6vw,4rem)]">
                  {taglineParts[2]}
                </span>
              </>
            ) : (
              tagline
            )}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mx-auto mb-6 max-w-[34rem] text-sm leading-relaxed text-white/90 sm:mb-10 sm:text-body-lg"
          >
            Discover curated travel experiences designed around you. Private tours, hidden gems, and authentic encounters across breathtaking destinations.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-row items-center justify-center gap-3 sm:gap-4"
          >
            <Link
              href="/trips"
              className="group inline-flex w-auto items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-medium text-neutral-900 shadow-float transition-all duration-200 hover:bg-neutral-100 sm:px-8 sm:py-4 sm:text-body-lg"
            >
              Explore Trips
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex w-auto items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-medium text-white backdrop-blur-sm transition-all duration-200 hover:bg-white/20 sm:px-8 sm:py-4 sm:text-body-lg"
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
