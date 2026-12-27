import { SiteLayout } from "@/components/site/site-layout";
import { ContactForm } from "./contact-form";
import { createPageMetadata } from "@/lib/seo";
export const metadata = createPageMetadata({ title: "Contact", description: "Send a project enquiry to ABX Digital Solutions.", path: "/contact" });
export default function ContactPage() {
  return <SiteLayout><main className="page-main"><p className="eyebrow">CONTACT</p><h1>Start with a clear brief.</h1><p className="page-intro">Share the goals, scope, and constraints of your project. The enquiry form will be enabled when its email provider is configured.</p><ContactForm /></main></SiteLayout>;
}
