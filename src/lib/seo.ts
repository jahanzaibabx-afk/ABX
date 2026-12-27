import type { Metadata } from "next";
import { publicEnv } from "@/lib/env";

const siteUrl = publicEnv.NEXT_PUBLIC_SITE_URL;

export function createPageMetadata(input: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const canonical = siteUrl ? new URL(input.path, siteUrl).toString() : undefined;

  return {
    title: input.title,
    description: input.description,
    alternates: canonical ? { canonical } : undefined,
    openGraph: {
      type: "website",
      title: input.title,
      description: input.description,
      url: canonical,
      siteName: "ABX Digital Solutions",
    },
  };
}
