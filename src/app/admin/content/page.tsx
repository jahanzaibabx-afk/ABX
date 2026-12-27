import { requireAdmin } from "@/lib/auth/require-admin";
export default async function AdminContentPage() {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from("content").select("id, kind, title, slug, status, updated_at").order("updated_at", { ascending: false }).limit(100);
  if (error) throw new Error("Unable to load CMS content.");
  return <main className="admin-main"><p className="eyebrow">CMS</p><h1>Content</h1><p>Structured content records. Editing and publishing controls are the next CMS phase.</p><ul className="admin-content-list">{(data ?? []).map((item) => <li key={item.id}><span>{item.kind} · {item.title}</span><span>{item.status}</span></li>)}</ul></main>;
}
