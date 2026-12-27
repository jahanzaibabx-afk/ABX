import { SiteLayout } from "@/components/site/site-layout";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({ title: "About", description: "About Jahanzaib ABX and ABX Digital Solutions.", path: "/about" });

export default function AboutPage() {
  return <SiteLayout><main className="page-main"><p className="eyebrow">ABOUT</p><h1>Independent digital practice.</h1><p className="page-intro">ABX Digital Solutions is led by Jahanzaib ABX. This page will be expanded with verified background and working principles before publication.</p></main></SiteLayout>;
}
