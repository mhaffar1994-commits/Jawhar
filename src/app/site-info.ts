import type { Metadata } from "next";

export const siteUrl = "https://jawhar.foundation";
export const foundationEmail = "foundation@jawhar.foundation";
export const instagramUrl = "https://www.instagram.com/jawhar.levant/";
export const linkedinUrl = "https://linkedin.com/company/jawhar-eol";

const defaultImage = {
  url: "/assets/video/jawhar-hero-poster.webp",
  alt: "Jawhar — Essence of Levant",
};

export function pageMetadata(
  path: string,
  title: string,
  description: string,
  image = defaultImage,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "Jawhar",
      url: path,
      title,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": siteUrl + "/#organization",
  name: "Jawhar",
  url: siteUrl,
  email: foundationEmail,
  logo: siteUrl + "/assets/brand/jawhar-full-dark.svg",
  sameAs: [instagramUrl, linkedinUrl],
};
