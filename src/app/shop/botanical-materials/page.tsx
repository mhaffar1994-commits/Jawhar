import { pageMetadata } from "../../site-info";
import Link from "next/link";
import Image from "next/image";

export const metadata = pageMetadata(
  "/shop/botanical-materials",
  "Botanical Materials — Jawhar",
  "A future catalogue for independent Attars and fragrance creators.",
  { url: "/assets/images/shop-craft.webp", alt: "Perfumery workbench and botanical materials" },
);

export default function BotanicalMaterialsPage() {
  return (
    <section className="mx-auto grid max-w-[1600px] items-center gap-10 px-6 py-16 md:grid-cols-2 md:gap-14 md:px-12 md:py-24 lg:gap-24 lg:px-20">
      <div>
        <Link href="/shop" className="inline-flex min-h-11 items-center text-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4">← Back to shop</Link>
        <h1 className="mt-6 font-serif text-[clamp(3.5rem,6vw,6.5rem)] font-normal leading-none tracking-[-0.04em]">Botanical <em>Materials.</em></h1>
        <p className="mt-5 font-serif text-2xl italic text-[#541039]">For those who create.</p>
        <p className="mt-6 max-w-xl text-lg leading-relaxed font-light">Our catalogue of botanical materials for independent Attars and fragrance creators is being prepared. The available materials, formats and specifications will be announced in a future release.</p>
        <p className="mt-7 text-sm text-[#541039]">Catalogue not yet available.</p>
        <Link href="/shop" className="mt-8 inline-flex min-h-14 items-center border border-[#541039] px-6 py-3 text-sm text-[#541039] hover:bg-[#541039] hover:text-[#dfcebc] focus-visible:outline-2 focus-visible:outline-offset-4">Discover Jawhar Moments →</Link>
      </div>
      <div className="relative aspect-[4/5] overflow-hidden bg-[#d5ac8a] md:aspect-[5/4]">
        <Image src="/assets/images/shop-craft.webp" alt="Illustrative perfumery workbench and botanical materials" fill sizes="(max-width: 767px) 100vw, 50vw" className="object-cover"/>
      </div>
    </section>
  );
}
