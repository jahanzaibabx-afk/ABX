import Link from "next/link";
import { SiteLayout } from "@/components/site/site-layout";
export default function NotFound() {
  return <SiteLayout><main className="page-main"><p className="eyebrow">404 · NOT FOUND</p><h1>This page is unavailable.</h1><p className="page-intro">The page may have moved or may not be published.</p><Link className="text-link" href="/">Return home ↗</Link></main></SiteLayout>;
}
