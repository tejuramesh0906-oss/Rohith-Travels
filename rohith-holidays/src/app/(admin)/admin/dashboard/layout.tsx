import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function ProtectedDashboardLayout({ children }: { children: ReactNode }) {
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (!adminEmail) redirect("/admin/login?error=unauthorized");

  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user || user.email?.trim().toLowerCase() !== adminEmail) {
    redirect("/admin/login?error=unauthorized");
  }

  return children;
}
