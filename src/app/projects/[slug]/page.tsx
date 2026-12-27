import { notFound } from "next/navigation";
import { SiteLayout } from "@/components/site/site-layout";
import { getPublishedBySlug } from "@/lib/content/queries";

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = await getPublishedBySlug("project", slug);
  if (!item) notFound();
  return <SiteLayout><main className="page-main"><p className="eyebrow">{item.category ?? "PROJECT"}</p><h1>{item.title}</h1><p className="page-intro">{item.summary}</p><p className="content-note">Project details will be rendered from the approved structured content record.</p></main></SiteLayout>;
}
