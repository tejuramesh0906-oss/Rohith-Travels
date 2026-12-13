import { updateSession } from "@/lib/supabase/middleware";
import { NextRequest, NextResponse } from "next/server";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/admin")) {
    if (pathname === "/admin/login") {
      const { supabaseResponse } = await updateSession(request);
      return supabaseResponse;
    }

    const { supabaseResponse, supabase } = await updateSession(request);

    const { data: { user } } = await supabase.auth.getUser();
    const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();

    // Fail closed when ADMIN_EMAIL is missing; otherwise any signed-in
    // Supabase account would be able to enter the admin area.
    if (!adminEmail || !user || user.email?.toLowerCase() !== adminEmail) {
      const url = request.nextUrl.clone();
      url.pathname = "/admin/login";
      url.searchParams.set("redirect", pathname);
      if (user || !adminEmail) url.searchParams.set("error", "unauthorized");
      return NextResponse.redirect(url);
    }

    return supabaseResponse;
  }

  const { supabaseResponse } = await updateSession(request);
  return supabaseResponse;
}

export const config = {
  matcher: ["/admin/:path*"],
};
