import { SiteLayout } from "@/components/site/site-layout";
import { getPublishedContent } from "@/lib/content/queries";
import { ContentList } from "@/components/content/content-list";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({ title: "Insights", description: "Articles and insights from ABX Digital Solutions.", path: "/insights" });

export default async function InsightsPage() {
  const items = await getPublishedContent("article");
  return <SiteLayout><main className="page-main"><p className="eyebrow">INSIGHTS</p><h1>Ideas, clearly explained.</h1><p className="page-intro">Articles will be published when reviewed and approved.</p><ContentList items={items} basePath="/insights" /></main></SiteLayout>;
}
