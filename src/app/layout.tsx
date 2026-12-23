import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jawhar — Essence of Levant",
  description:
    "Promoting the natural fragrances, botanical resources, culture and heritage of the Levant.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

