export type Json = string | number | boolean | null | { [key: string]: Json } | Json[];

export interface Database {
  public: {
    Tables: {
      trips: {
        Relationships: [];
        Row: {
          id: string;
          title: string;
          slug: string;
          destination: string;
          start_date: string;
          end_date: string;
          price: number;
          seats_total: number;
          seats_left: number;
          description: string | null;
          itinerary: Json | null;
          inclusions: string | null;
          exclusions: string | null;
          pack_list: string | null;
          meeting_point: string | null;
          status: "upcoming" | "completed";
          cover_photo_id: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["trips"]["Row"], "id" | "created_at" | "updated_at">;
        Update: Partial<Database["public"]["Tables"]["trips"]["Insert"]>;
      };
      trip_photos: {
        Relationships: [{ foreignKeyName: "trip_photos_trip_id_fkey"; columns: ["trip_id"]; isOneToOne: false; referencedRelation: "trips"; referencedColumns: ["id"] }];
        Row: {
          id: string;
          trip_id: string;
          url: string;
          alt: string | null;
          sort_order: number;
          is_cover: boolean;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["trip_photos"]["Row"], "id" | "created_at">;
        Update: Partial<Database["public"]["Tables"]["trip_photos"]["Insert"]>;
      };
      trip_videos: {
        Relationships: [{ foreignKeyName: "trip_videos_trip_id_fkey"; columns: ["trip_id"]; isOneToOne: false; referencedRelation: "trips"; referencedColumns: ["id"] }];
        Row: {
          id: string;
          trip_id: string;
          url: string;
          platform: "youtube" | "instagram";
          title: string | null;
          sort_order: number;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["trip_videos"]["Row"], "id" | "created_at">;
        Update: Partial<Database["public"]["Tables"]["trip_videos"]["Insert"]>;
      };
      bookings: {
        Relationships: [{ foreignKeyName: "bookings_trip_id_fkey"; columns: ["trip_id"]; isOneToOne: false; referencedRelation: "trips"; referencedColumns: ["id"] }];
        Row: {
          id: string;
          trip_id: string;
          name: string;
          phone: string;
          seats: number;
          message: string | null;
          status: "pending" | "confirmed" | "cancelled";
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["bookings"]["Row"], "id" | "created_at" | "status">;
        Update: Partial<Database["public"]["Tables"]["bookings"]["Insert"]> & { status?: "pending" | "confirmed" | "cancelled" };
      };
      settings: {
        Relationships: [];
        Row: {
          key: string;
          value: Json;
          updated_at: string;
        };
        Insert: Database["public"]["Tables"]["settings"]["Row"];
        Update: Partial<Database["public"]["Tables"]["settings"]["Insert"]>;
      };
      contact_messages: {
        Relationships: [];
        Row: {
          id: string;
          name: string;
          email: string;
          phone: string;
          subject: string;
          message: string;
          status: "unread" | "read" | "replied";
          created_at: string;
        };
        Insert: Pick<Database["public"]["Tables"]["contact_messages"]["Row"], "name" | "email" | "phone" | "subject" | "message">;
        Update: Partial<Database["public"]["Tables"]["contact_messages"]["Insert"]> & { status?: "unread" | "read" | "replied" };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      trip_status: "upcoming" | "completed";
      booking_status: "pending" | "confirmed" | "cancelled";
      video_platform: "youtube" | "instagram";
    };
  };
}
