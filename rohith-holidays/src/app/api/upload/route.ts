import { createClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";
import { STORAGE_BUCKETS } from "@/lib/constants";
import type { Database } from "@/types/database";

type TripPhotoInsert = Database["public"]["Tables"]["trip_photos"]["Insert"];

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;
    const tripId = formData.get("tripId") as string;
    const isCover = formData.get("isCover") === "true";
    const alt = (formData.get("alt") as string) || file.name.replace(/\.[^/.]+$/, "");

    if (!file || !tripId) {
      return NextResponse.json({ error: "Missing file or tripId" }, { status: 400 });
    }

    if (!file.type.startsWith("image/")) {
      return NextResponse.json({ error: "File must be an image" }, { status: 400 });
    }

    const supabase = await createClient();
    const fileName = `${tripId}/${Date.now()}-${file.name.replace(/\.[^/.]+$/, "")}.webp`;

    const { error: uploadError } = await supabase.storage
      .from(STORAGE_BUCKETS.TRIP_PHOTOS)
      .upload(fileName, file, {
        cacheControl: "3600",
        upsert: false,
      });

    if (uploadError) {
      return NextResponse.json({ error: uploadError.message }, { status: 500 });
    }

    const { data: publicUrlData } = supabase.storage
      .from(STORAGE_BUCKETS.TRIP_PHOTOS)
      .getPublicUrl(fileName);

    // @ts-ignore - Supabase type inference issue
    const { data: photo, error: dbError } = await supabase
      .from("trip_photos")
      .insert({
        trip_id: tripId,
        url: publicUrlData.publicUrl,
        alt,
        sort_order: 0,
        is_cover: isCover,
      } as any)
      .select()
      .single();

    if (dbError) {
      return NextResponse.json({ error: dbError.message }, { status: 500 });
    }

    return NextResponse.json({ photo });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}