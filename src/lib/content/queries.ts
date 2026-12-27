import "server-only";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { hasSupabaseConfig } from "@/lib/env";
import type { ContentRecord } from "@/lib/content/schema";

export async function getPublishedContent(kind: ContentRecord["kind"]) {
  if (!hasSupabaseConfig()) return [];
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("content")
    .select("id, kind, title, slug, summary, body, featured_image, image_alt, category, tags, seo_title, seo_description, status, published_at")
    .eq("kind", kind)
    .eq("status", "published")
    .not("published_at", "is", null)
    .lte("published_at", new Date().toISOString())
    .order("published_at", { ascending: false })
    .order("created_at", { ascending: false });
  if (error) throw new Error("Unable to load published content.");
  return (data ?? []) as ContentRecord[];
}

export async function getPublishedBySlug(kind: ContentRecord["kind"], slug: string) {
  if (!hasSupabaseConfig()) return null;
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("content")
    .select("*")
    .eq("kind", kind)
    .eq("slug", slug)
    .eq("status", "published")
    .not("published_at", "is", null)
    .lte("published_at", new Date().toISOString())
    .maybeSingle();
  if (error) throw new Error("Unable to load content.");
  return data as ContentRecord | null;
}
