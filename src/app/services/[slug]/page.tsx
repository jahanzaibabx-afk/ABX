import { notFound } from "next/navigation";
import { SiteLayout } from "@/components/site/site-layout";
import { getPublishedBySlug } from "@/lib/content/queries";

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = await getPublishedBySlug("service", slug);
  if (!item) notFound();
  return <SiteLayout><main className="page-main"><p className="eyebrow">SERVICE</p><h1>{item.title}</h1><p className="page-intro">{item.summary}</p></main></SiteLayout>;
}
