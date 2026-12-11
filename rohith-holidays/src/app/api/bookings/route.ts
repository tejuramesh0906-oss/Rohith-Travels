import { createClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";
import { bookingRequestSchema } from "@/lib/validations";
import { prepareBookingWhatsAppData, createWhatsAppUrl, buildWhatsAppMessage } from "@/lib/whatsapp";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validation = bookingRequestSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: "Validation failed", details: validation.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    const { data: trip, error: tripError } = await supabase
      .from("trips")
      .select("*")
      .eq("id", validation.data.trip_id)
      .single();

    if (tripError || !trip) {
      return NextResponse.json({ error: "Trip not found" }, { status: 404 });
    }
    if (trip.status !== "upcoming" || trip.seats_left < validation.data.seats) {
      return NextResponse.json({ error: "This trip no longer has enough seats available" }, { status: 409 });
    }

    const { data: settingsData } = await supabase
      .from("settings")
      .select("*")
      .in("key", ["whatsapp_number", "whatsapp_template", "agency_name", "currency", "currency_symbol"]);

    const settings = settingsData?.reduce((acc: any, s: any) => {
      acc[s.key] = s.value;
      return acc;
    }, {}) || {};

    const whatsappData = prepareBookingWhatsAppData(
      { name: validation.data.name, phone: validation.data.phone, seats: validation.data.seats },
      trip,
      settings
    );

    const message = buildWhatsAppMessage(whatsappData, settings.whatsapp_template || "");
    const whatsappUrl = createWhatsAppUrl(settings.whatsapp_number || "", message);

    // @ts-ignore - Supabase type inference issue
    const { data: booking, error } = await supabase
      .from("bookings")
      .insert({
        trip_id: validation.data.trip_id,
        name: validation.data.name,
        phone: validation.data.phone,
        seats: validation.data.seats,
        status: "pending",
      } as any)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ booking, whatsappUrl });
  } catch (error) {
    console.error("Booking error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
