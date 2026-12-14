import { createClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const bookingStatusSchema = z.enum(["pending", "confirmed", "cancelled"]);
const updateSchema = z.object({ status: bookingStatusSchema });

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();

    if (authError || !user || !adminEmail || user.email?.toLowerCase() !== adminEmail) {
      return NextResponse.json({ error: "You are not authorized to update bookings." }, { status: 403 });
    }

    const { id } = await params;
    if (!z.string().uuid().safeParse(id).success) {
      return NextResponse.json({ error: "Invalid booking ID." }, { status: 400 });
    }

    const validation = updateSchema.safeParse(await request.json());
    if (!validation.success) {
      return NextResponse.json({ error: "Choose a valid booking status." }, { status: 400 });
    }

    const { data: booking, error } = await supabase
      .from("bookings")
      .update({ status: validation.data.status })
      .eq("id", id)
      .select("id, status")
      .single();

    if (error) {
      const status = error.code === "PGRST116" ? 404 : error.code === "42501" ? 403 : 500;
      return NextResponse.json({ error: status === 404 ? "Booking not found." : error.message }, { status });
    }

    return NextResponse.json({ booking });
  } catch {
    return NextResponse.json({ error: "Could not update the booking status." }, { status: 500 });
  }
}
