import Link from "next/link";
import { requireAdmin } from "@/lib/auth/require-admin";
export default async function AdminDashboardPage() {
  const { supabase, role } = await requireAdmin();
  const { count: contentCount } = await supabase.from("content").select("*", { count: "exact", head: true });
  const { count: draftCount } = await supabase.from("content").select("*", { count: "exact", head: true }).eq("status", "draft");
  return <main className="admin-main"><p className="eyebrow">ADMINISTRATION</p><h1>Content dashboard</h1><p>Signed in with {role} permissions.</p><div className="admin-stats"><article><span>Total content</span><strong>{contentCount ?? 0}</strong></article><article><span>Draft items</span><strong>{draftCount ?? 0}</strong></article></div><nav className="admin-links"><Link href="/admin/content">Manage content ↗</Link><Link href="/admin/media">Media library ↗</Link></nav></main>;
}
