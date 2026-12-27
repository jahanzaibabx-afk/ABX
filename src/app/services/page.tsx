import { SiteLayout } from "@/components/site/site-layout";
import { getPublishedContent } from "@/lib/content/queries";
import { ContentList } from "@/components/content/content-list";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({ title: "Services", description: "Explore published services from ABX Digital Solutions.", path: "/services" });

export default async function ServicesPage() {
  const items = await getPublishedContent("service");
  return <SiteLayout><main className="page-main"><p className="eyebrow">SERVICES</p><h1>Digital services.</h1><p className="page-intro">Only confirmed services are published. Service information will appear here when approved and ready.</p><ContentList items={items} basePath="/services" /></main></SiteLayout>;
}
