import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "ABX Digital Solutions",
    template: "%s | ABX Digital Solutions",
  },
  description:
    "Jahanzaib ABX | ABX Digital Solutions. Building Digital Experiences That Drive Business Growth.",
  applicationName: "ABX Digital Solutions",
  openGraph: {
    type: "website",
    siteName: "ABX Digital Solutions",
    title: "ABX Digital Solutions",
    description:
      "Building Digital Experiences That Drive Business Growth.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f7f7f4",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Suspense
          fallback={
            <main role="status" aria-live="polite">
              Loading page…
            </main>
          }
        >
          {children}
        </Suspense>
      </body>
    </html>
  );
}
