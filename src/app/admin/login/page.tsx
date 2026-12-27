import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { hasSupabaseConfig } from "@/lib/env";
import { LoginForm } from "./login-form";
export const metadata = { title: "Admin login", robots: { index: false, follow: false } };
export default async function AdminLoginPage() {
  if (!hasSupabaseConfig()) return <main className="admin-login"><h1>CMS setup required</h1><p>Configure Supabase environment variables and apply the database migrations before enabling administrator sign-in.</p></main>;
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase.auth.getClaims();
  if (data?.claims?.sub) redirect("/admin");
  return <main className="admin-login"><h1>Administrator sign in</h1><LoginForm /></main>;
}
