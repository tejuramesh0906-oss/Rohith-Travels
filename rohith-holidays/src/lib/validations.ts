import { z } from "zod";

export const bookingSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100, "Name is too long"),
  phone: z
    .string()
    .min(10, "Phone number must be at least 10 digits")
    .max(15, "Phone number is too long")
    .regex(/^[\d\s\-\+\(\)]+$/, "Invalid phone number format"),
  seats: z.number().min(1, "At least 1 seat required").max(10, "Maximum 10 seats per booking"),
});

export type BookingFormData = z.infer<typeof bookingSchema>;

export const bookingRequestSchema = bookingSchema.extend({
  trip_id: z.string().uuid("Invalid trip"),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().trim().email("Invalid email address").max(254),
  phone: z.string().trim().min(10, "Phone number must be at least 10 digits").max(20)
    .regex(/^[\d\s\-+()]+$/, "Invalid phone number format"),
  subject: z.string().trim().min(5, "Subject must be at least 5 characters").max(150),
  message: z.string().trim().min(20, "Message must be at least 20 characters").max(5000),
});

export const tripSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters").max(100, "Title is too long"),
  slug: z.string().min(3, "Slug must be at least 3 characters").max(100, "Slug is too long").regex(/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers, and hyphens"),
  destination: z.string().min(2, "Destination is required").max(100, "Destination is too long"),
  start_date: z.string().refine((date) => !isNaN(Date.parse(date)), "Invalid start date"),
  end_date: z.string().refine((date) => !isNaN(Date.parse(date)), "Invalid end date"),
  price: z.number().min(1, "Price must be at least 1"),
  seats_total: z.number().min(1, "At least 1 seat required"),
  seats_left: z.number().min(0, "Seats left cannot be negative"),
  description: z.string().optional(),
  itinerary: z.array(z.object({
    day: z.number(),
    title: z.string(),
    description: z.string(),
    activities: z.array(z.string()).optional(),
  })).optional(),
  inclusions: z.string().optional(),
  exclusions: z.string().optional(),
  pack_list: z.string().optional(),
  meeting_point: z.string().optional(),
  status: z.enum(["upcoming", "completed"]),
}).refine((data) => new Date(data.start_date) <= new Date(data.end_date), {
  message: "Start date must be before end date",
  path: ["end_date"],
}).refine((data) => data.seats_left <= data.seats_total, {
  message: "Seats left cannot exceed total seats",
  path: ["seats_left"],
});

export type TripFormData = z.infer<typeof tripSchema>;

const heroVideoTimestampSchema = z.string().regex(/^$|^\d+:[0-5]\d:[0-5]\d$/, "Use HH:MM:SS format");
const timestampSeconds = (value: string) => {
  if (!value) return 0;
  const [hours, minutes, seconds] = value.split(":").map(Number);
  return hours * 3600 + minutes * 60 + seconds;
};

export const settingsSchema = z.object({
  agency_name: z.string().min(1, "Agency name is required"),
  tagline: z.string().min(1, "Tagline is required"),
  whatsapp_number: z.string().min(10, "Valid WhatsApp number required"),
  whatsapp_template: z.string().min(1, "Template is required"),
  contact_email: z.string().email("Invalid email").min(1, "Email is required"),
  contact_phone: z.string().min(1, "Phone is required"),
  address: z.string().min(1, "Address is required"),
  instagram_url: z.string().url("Invalid URL").min(1, "URL is required"),
  facebook_url: z.union([z.string().url("Invalid URL"), z.literal("")]).nullable().optional(),
  youtube_url: z.union([z.string().url("Invalid URL"), z.literal("")]).nullable().optional(),
  hero_video_url: z.string().url("Invalid YouTube URL").or(z.literal("")).nullable().optional(),
  hero_video_file_url: z.string().url("Invalid video URL").or(z.literal("")).nullable().optional(),
  hero_video_start_time: heroVideoTimestampSchema.optional(),
  hero_video_end_time: heroVideoTimestampSchema.optional(),
  currency: z.string().min(1, "Currency is required").default("INR"),
  currency_symbol: z.string().min(1, "Currency symbol is required").default("₹"),
}).refine(
  (settings) => !settings.hero_video_end_time || timestampSeconds(settings.hero_video_end_time) > timestampSeconds(settings.hero_video_start_time || ""),
  { message: "End time must be after start time", path: ["hero_video_end_time"] }
);

export type SettingsFormData = z.infer<typeof settingsSchema>;

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export type LoginFormData = z.infer<typeof loginSchema>;
