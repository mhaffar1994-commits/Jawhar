import type { Metadata } from "next";
import "./globals.css";
import { organization, pageMetadata, siteUrl } from "./site-info";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  ...pageMetadata(
    "/",
    "Jawhar — Essence of Levant",
    "Promoting the natural fragrances, botanical resources, culture and heritage of the Levant.",
  ),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="motion-safe:scroll-smooth" data-scroll-behavior="smooth">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}

