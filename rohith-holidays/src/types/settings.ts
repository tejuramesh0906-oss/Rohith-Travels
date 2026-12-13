import type { Database } from "./database";

export type Settings = Database["public"]["Tables"]["settings"]["Row"];

export interface SettingsKeys {
  agency_name: string;
  tagline: string;
  whatsapp_number: string;
  whatsapp_template: string;
  contact_email: string;
  contact_phone: string;
  address: string;
  instagram_url: string;
  facebook_url: string | null;
  youtube_url: string | null;
  hero_image: string | null;
  hero_video_url: string | null;
  hero_video_file_url: string | null;
  hero_video_start_time: string;
  hero_video_end_time: string;
  currency: string;
  currency_symbol: string;
}

export const DEFAULT_SETTINGS: SettingsKeys = {
  agency_name: "Rohith Holidays",
  tagline: "Rohith Holidays Travel Explore Create Memories",
  whatsapp_number: "+919945888552",
  whatsapp_template:
    "Hi {name}! Thanks for your interest in {trip_title} ({dates}). Price: {price} per person. Included: {inclusions}. Excluded: {exclusions}. Please pack: {pack_list}. Meeting point: {meeting_point}. Seats requested: {seats}. We'll confirm your booking shortly. View trip: {trip_url}",
  contact_email: "info@rohithholidays.com",
  contact_phone: "+91 99458 88552",
  address: "#144, Ground Floor, Janatha Colony, Hosur Main Road, Bommsandra Industrial Area, Anekal Taluk, Bangalore-560099",
  instagram_url: "https://www.instagram.com/rohith_holidays__official?cnvx=NmR3cWRudnVkcDho",
  facebook_url: null,
  youtube_url: null,
  hero_image: null,
  hero_video_url: null,
  hero_video_file_url: null,
  hero_video_start_time: "",
  hero_video_end_time: "",
  currency: "INR",
  currency_symbol: "₹",
};

export function getSetting<T>(settings: Settings[], key: string, fallback: T): T {
  const setting = settings.find((s) => s.key === key);
  if (!setting) return fallback;
  return setting.value as T;
}

export function getSettingsObject(settings: Settings[]): SettingsKeys {
  return {
    agency_name: getSetting(settings, "agency_name", DEFAULT_SETTINGS.agency_name),
    tagline: getSetting(settings, "tagline", DEFAULT_SETTINGS.tagline),
    whatsapp_number: getSetting(settings, "whatsapp_number", DEFAULT_SETTINGS.whatsapp_number),
    whatsapp_template: getSetting(settings, "whatsapp_template", DEFAULT_SETTINGS.whatsapp_template),
    contact_email: getSetting(settings, "contact_email", DEFAULT_SETTINGS.contact_email),
    contact_phone: getSetting(settings, "contact_phone", DEFAULT_SETTINGS.contact_phone),
    address: getSetting(settings, "address", DEFAULT_SETTINGS.address),
    instagram_url: getSetting(settings, "instagram_url", DEFAULT_SETTINGS.instagram_url),
    facebook_url: getSetting(settings, "facebook_url", DEFAULT_SETTINGS.facebook_url),
    youtube_url: getSetting(settings, "youtube_url", DEFAULT_SETTINGS.youtube_url),
    hero_image: getSetting(settings, "hero_image", DEFAULT_SETTINGS.hero_image),
    hero_video_url: getSetting(settings, "hero_video_url", DEFAULT_SETTINGS.hero_video_url),
    hero_video_file_url: getSetting(settings, "hero_video_file_url", DEFAULT_SETTINGS.hero_video_file_url),
    hero_video_start_time: getSetting(settings, "hero_video_start_time", DEFAULT_SETTINGS.hero_video_start_time),
    hero_video_end_time: getSetting(settings, "hero_video_end_time", DEFAULT_SETTINGS.hero_video_end_time),
    currency: getSetting(settings, "currency", DEFAULT_SETTINGS.currency),
    currency_symbol: getSetting(settings, "currency_symbol", DEFAULT_SETTINGS.currency_symbol),
  };
}
