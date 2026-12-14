import type { Database } from "./database";

export type Booking = Database["public"]["Tables"]["bookings"]["Row"];
export type BookingStatus = Booking["status"];
export type BookingInsert = Database["public"]["Tables"]["bookings"]["Insert"];
export type BookingUpdate = Database["public"]["Tables"]["bookings"]["Update"];

export interface BookingWithTrip extends Booking {
  trips: Pick<Database["public"]["Tables"]["trips"]["Row"], "id" | "title" | "slug" | "start_date" | "end_date" | "price" | "inclusions" | "exclusions" | "pack_list" | "meeting_point">;
}

export interface BookingFormData {
  name: string;
  phone: string;
  seats: number;
}

export interface WhatsAppTemplateData {
  name: string;
  phone: string;
  seats: number;
  trip_title: string;
  dates: string;
  price: string;
  inclusions: string;
  exclusions: string;
  pack_list: string;
  meeting_point: string;
  trip_url: string;
}
