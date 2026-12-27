import { SiteLayout } from "@/components/site/site-layout";
import { getPublishedContent } from "@/lib/content/queries";
import { ContentList } from "@/components/content/content-list";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({ title: "Projects", description: "Published projects and case studies by ABX Digital Solutions.", path: "/projects" });

export default async function ProjectsPage() {
  const items = await getPublishedContent("project");
  return <SiteLayout><main className="page-main"><p className="eyebrow">SELECTED WORK</p><h1>Work with context.</h1><p className="page-intro">Only verified client, personal, or concept projects with clear labels will be shown.</p><ContentList items={items} basePath="/projects" /></main></SiteLayout>;
}
