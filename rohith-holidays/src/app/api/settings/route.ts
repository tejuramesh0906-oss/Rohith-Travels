import { createClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";
import type { Database } from "@/types/database";

type SettingsInsert = Database["public"]["Tables"]["settings"]["Insert"];

export async function GET() {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.from("settings").select("*");

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ settings: data });
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as Record<string, unknown>;
    const supabase = await createClient();

    const updates = Object.entries(body).map(([key, value]) =>
      // @ts-ignore - Supabase type inference issue
      supabase.from("settings").upsert({
        key,
        value,
        updated_at: new Date().toISOString(),
      } as any)
    );

    const results = await Promise.all(updates);
    const errors = results.filter((r) => r.error);

    if (errors.length > 0) {
      return NextResponse.json({ error: errors[0].error?.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
