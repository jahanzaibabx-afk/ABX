import { notFound } from "next/navigation";
import { SiteLayout } from "@/components/site/site-layout";
import { getPublishedBySlug } from "@/lib/content/queries";

export default async function InsightDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = await getPublishedBySlug("article", slug);
  if (!item) notFound();
  return <SiteLayout><article className="page-main"><p className="eyebrow">INSIGHT</p><h1>{item.title}</h1><p className="page-intro">{item.summary}</p><p className="content-note">Rich article content is stored as structured JSON and will be rendered through the approved rich-text renderer.</p></article></SiteLayout>;
}
