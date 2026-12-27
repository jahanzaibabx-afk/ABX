import "server-only";

import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function requireAdmin() {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims?.sub) redirect("/admin/login");

  const userId = data.claims.sub;
  const { data: profile, error: profileError } = await supabase
    .from("admin_users")
    .select("user_id, role, is_active")
    .eq("user_id", userId)
    .eq("is_active", true)
    .single();

  if (profileError || !profile) redirect("/admin/login");

  return { supabase, userId, role: profile.role as "owner" | "editor" };
}
