export const STORAGE_BUCKETS = {
  TRIP_PHOTOS: "trip-photos",
  HERO_IMAGES: "hero-images",
  HERO_VIDEOS: "hero-videos",
} as const;

export const TRIP_STATUS = {
  UPCOMING: "upcoming",
  COMPLETED: "completed",
} as const;

export const BOOKING_STATUS = {
  PENDING: "pending",
  CONFIRMED: "confirmed",
  CANCELLED: "cancelled",
} as const;

export const VIDEO_PLATFORMS = {
  YOUTUBE: "youtube",
  INSTAGRAM: "instagram",
} as const;

export const IMAGE_MAX_WIDTH = 1600;
export const IMAGE_QUALITY = 80;
export const IMAGE_FORMAT = "webp";

export const ADMIN_ROUTES = {
  LOGIN: "/admin/login",
  DASHBOARD: "/admin/dashboard",
  TRIPS: "/admin/dashboard/trips",
  TRIP_NEW: "/admin/dashboard/trips/new",
  TRIP_EDIT: (id: string) => `/admin/dashboard/trips/${id}/edit`,
  GALLERY: "/admin/dashboard/gallery",
  BOOKINGS: "/admin/dashboard/bookings",
  SETTINGS: "/admin/dashboard/settings",
} as const;

export const PUBLIC_ROUTES = {
  HOME: "/",
  TRIPS: "/trips",
  TRIP_DETAIL: (slug: string) => `/trips/${slug}`,
  GALLERY: "/gallery",
  ABOUT: "/about",
  CONTACT: "/contact",
} as const;

export const SEO_DEFAULTS = {
  siteName: "Rohith Holidays",
  title: "Rohith Holidays - Unforgettable Journeys, Crafted for You",
  description: "Discover curated travel experiences with Rohith Holidays. Private tours, custom itineraries, and unforgettable memories await.",
  ogImage: "/og-default.jpg",
  twitterHandle: "@rohithholidays",
} as const;

export const ANIMATION_DEFAULTS = {
  duration: 0.6,
  ease: [0.16, 1, 0.3, 1] as const,
  stagger: 0.1,
} as const;
