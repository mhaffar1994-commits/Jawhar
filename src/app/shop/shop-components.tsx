"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { QuantityControl, useBag } from "./bag";
import { type EditorialChapter, type EditorialImage, type Moment, momentHref, priceLabel, volumeLabel } from "./catalogue";

const focus = "focus-visible:outline-2 focus-visible:outline-offset-4";
const wrap = "mx-auto max-w-[1600px] px-6 md:px-12 lg:px-20";
const outline = `inline-flex min-h-14 items-center justify-center gap-7 border border-[#541039] px-6 py-3 text-sm text-[#541039] transition-colors hover:bg-[#541039] hover:text-[#dfcebc] motion-reduce:transition-none ${focus}`;
const filled = `inline-flex min-h-14 items-center justify-center gap-7 bg-[#541039] px-6 py-3 text-sm text-[#f3ebe2] transition-colors hover:bg-[#3b0927] motion-reduce:transition-none ${focus}`;

function Arrow() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M4 12h15m-6-6 6 6-6 6" /></svg>;
}

export function ShopHeader() {
  const { count, open } = useBag();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigation = [
    ["Foundation", "/#foundation"], ["Shop", "/shop"], ["Experience", "/#agriculture"], ["Support", "/#academia"],
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-[#dfcebc] text-black">
      <div className="relative mx-auto flex h-[88px] max-w-[1600px] items-center justify-between gap-3 px-6 md:px-12">
        <Link href="/" aria-label="Jawhar homepage" onClick={() => setMenuOpen(false)} className={`inline-flex shrink-0 ${focus}`}>
          <Image src="/assets/brand/jawhar-dark.svg" alt="Jawhar" width={144} height={30} unoptimized className="h-auto w-[118px] lg:w-[144px]" />
        </Link>
        <nav aria-label="Shop navigation" className="hidden items-center gap-7 text-sm font-medium md:flex lg:gap-11">
          {navigation.map(([label, href]) => <Link href={href} key={label} className={`${label === "Shop" ? "underline" : "hover:underline"} underline-offset-8 ${focus}`}>{label}</Link>)}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <button type="button" onClick={open} aria-label={`Open shopping bag, ${count} items`} className={`inline-flex min-h-11 items-center gap-2 px-2 text-sm ${focus}`}>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" className="size-5"><path d="M5 8h14l1 13H4L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></svg><span>Bag ({count})</span>
          </button>
          <button type="button" aria-expanded={menuOpen} aria-controls="shop-mobile-navigation" aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen(value => !value)} className={`grid size-11 place-items-center md:hidden ${focus}`}>
            {menuOpen ? <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="m5 5 14 14M19 5 5 19" /></svg> : <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M3 8h18M3 16h18" /></svg>}
          </button>
        </div>
      </div>
      {menuOpen && <nav id="shop-mobile-navigation" aria-label="Mobile navigation" className="border-t border-black/15 px-6 pb-9 pt-5 md:hidden">
        {navigation.map(([label, href]) => <Link href={href} key={label} onClick={() => setMenuOpen(false)} className={`block border-b border-black/10 py-4 font-serif text-3xl ${focus}`}>{label}</Link>)}
      </nav>}
    </header>
  );
}

function BotanicalPhoto({ image, sizes, className = "", eager = false }: { image: EditorialImage; sizes: string; className?: string; eager?: boolean }) {
  return <Image src={image.src} alt={image.alt} fill sizes={sizes} loading={eager ? "eager" : "lazy"} className={`object-cover ${className}`} style={{ objectPosition: image.position ?? "50% 50%" }} />;
}

function MomentPanel({ moment, related = false }: { moment: Moment; related?: boolean }) {
  return (
    <Link href={momentHref(moment.slug)} className={`shop-triptych-panel group relative isolate flex min-w-0 flex-col justify-end overflow-hidden bg-[#955e62] text-white ${related ? "min-h-[290px] md:min-h-[390px]" : "min-h-[330px] md:min-h-[min(68svh,740px)]"} ${focus}`}>
      <BotanicalPhoto image={moment.hero} sizes={related ? "(max-width: 767px) 100vw, 50vw" : "(max-width: 767px) 100vw, 38vw"} className="shop-panel-image" eager={!related} />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/12 to-transparent" />
      <div className="relative flex items-end justify-between gap-2 p-6 md:p-7 lg:p-9">
        <div>
          <p className="mb-2 text-xs tracking-[0.14em] uppercase">{moment.botanical}</p>
          <h2 className="font-serif text-[clamp(2.4rem,3.2vw,4rem)] font-normal leading-[1.03] tracking-[-0.035em]">{moment.name}</h2>
        </div>
        <span aria-hidden="true" className="mb-1 grid size-10 shrink-0 place-items-center rounded-full border border-white/70 transition-colors group-hover:bg-white/15"><Arrow /></span>
      </div>
    </Link>
  );
}

export function Triptych({ moments }: { moments: readonly Moment[] }) {
  return (
    <section aria-labelledby="shop-heading" className="bg-[#dfcebc]">
      <div className={`${wrap} pb-9 pt-12 text-center md:pb-12 md:pt-16`}>
        <h1 id="shop-heading" className="font-serif text-[clamp(3.5rem,7vw,7rem)] font-normal leading-[0.98] tracking-[-0.045em]">Jawhar <em>Moments</em></h1>
        <p className="mt-4 font-serif text-[clamp(1.25rem,2.3vw,2rem)] italic text-[#541039]">A moment in the life of a botanical.</p>
      </div>
      <div className="shop-triptych mx-auto flex max-w-[1800px] flex-col gap-1 md:flex-row md:px-1">
        {moments.map(moment => <MomentPanel key={moment.slug} moment={moment} />)}
      </div>
    </section>
  );
}

function ProductImage({ moment, sizes, className = "" }: { moment: Moment; sizes: string; className?: string }) {
  return <Image src={"/assets/images/" + moment.image} alt={`Illustrative bottle design for ${moment.name}`} width={480} height={640} sizes={sizes} className={`h-full w-full object-contain ${className}`} />;
}

export function ProductCard({ moment }: { moment: Moment }) {
  const { add } = useBag();
  return (
    <article className="min-w-0">
      <Link href={momentHref(moment.slug)} className={`group relative flex aspect-[4/5] items-center justify-center overflow-hidden bg-[#dfcebc] p-7 md:p-10 ${focus}`}>
        <ProductImage moment={moment} sizes="(max-width: 767px) 72vw, 30vw" className="max-h-[340px] max-w-[270px] drop-shadow-[8px_12px_10px_rgba(63,37,27,0.16)] transition-transform duration-500 group-hover:scale-[1.035] motion-reduce:transform-none motion-reduce:transition-none" />
        <span className="absolute bottom-3 left-3 text-xs text-black/65">Illustrative bottle</span>
      </Link>
      <div className="flex flex-col gap-3 pt-5">
        <Link href={momentHref(moment.slug)} className={`self-start font-serif text-3xl italic leading-tight tracking-[-0.02em] underline-offset-4 hover:underline ${focus}`}>{moment.name}</Link>
        <div className="flex flex-wrap justify-between gap-2 text-sm text-black/75"><span>{volumeLabel(moment)}</span><span>{priceLabel(moment)}</span></div>
        <button type="button" aria-label={`Add to Bag: ${moment.name}`} onClick={() => add(moment.slug)} className={outline}>Add to Bag <Arrow /></button>
      </div>
    </article>
  );
}

export function ShopTheMoments({ moments }: { moments: readonly Moment[] }) {
  return (
    <section id="shop-the-moments" aria-labelledby="product-grid-heading" className="scroll-mt-[88px] bg-[#f3ebe2]">
      <div className={`${wrap} py-16 md:py-24 lg:py-28`}>
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h2 id="product-grid-heading" className="font-serif text-[clamp(3rem,5.5vw,5.5rem)] font-normal leading-[1.03] tracking-[-0.04em]">Shop the <em>Moments.</em></h2>
          <p className="max-w-sm text-sm leading-relaxed text-[#541039]">Shop preview. Bottle designs, volumes and prices are provisional. No live orders or payments.</p>
        </div>
        <div className="mt-10 grid gap-x-7 gap-y-12 md:grid-cols-3 lg:mt-14 lg:gap-x-10">
          {moments.map(moment => <ProductCard key={moment.slug} moment={moment} />)}
        </div>
      </div>
    </section>
  );
}

export function BotanicalMaterialsEntry() {
  return (
    <section aria-labelledby="materials-heading" className={`${wrap} py-16 md:py-24 lg:py-28`}>
      <div className="grid items-center gap-10 md:grid-cols-[1.15fr_0.85fr] md:gap-14 lg:gap-24">
        <div className="relative aspect-[5/4] overflow-hidden bg-[#d5ac8a]">
          <BotanicalPhoto image={{ src: "/assets/images/shop-craft.webp", alt: "Illustrative perfumery workbench with botanical materials and glassware" }} sizes="(max-width: 767px) 100vw, 55vw" />
        </div>
        <div>
          <h2 id="materials-heading" className="font-serif text-[clamp(3.2rem,5.4vw,5.8rem)] font-normal leading-[1.02] tracking-[-0.04em]">Botanical <em>Materials</em></h2>
          <p className="mt-5 font-serif text-2xl italic text-[#541039]">For those who create.</p>
          <p className="mt-6 max-w-lg text-lg font-light leading-relaxed">An invitation to independent Attars and fragrance creators to explore the botanical materials behind our craft.</p>
          <Link href="/shop/botanical-materials" className={`mt-8 ${outline}`}>Explore Botanical Materials <Arrow /></Link>
        </div>
      </div>
    </section>
  );
}

export function ExpositionHero({ moment }: { moment: Moment }) {
  return (
    <section aria-labelledby="exposition-heading" className="relative isolate flex min-h-[65svh] items-end overflow-hidden bg-[#955e62] text-white md:min-h-[72svh]">
      <BotanicalPhoto image={moment.hero} sizes="100vw" className="shop-hero-image" eager />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
      <div className={`shop-hero-copy relative w-full ${wrap} pb-10 pt-28 md:pb-16 lg:pb-20`}>
        <Link href="/shop" className={`inline-flex min-h-11 items-center gap-2 text-sm underline-offset-4 hover:underline ${focus}`}>← All Moments</Link>
        <p className="mt-4 text-xs uppercase tracking-[0.18em]">{moment.botanical}</p>
        <h1 id="exposition-heading" className="mt-2 font-serif text-[clamp(3.8rem,10vw,10rem)] font-normal leading-[0.92] tracking-[-0.045em]">{moment.name}</h1>
        <p className="mt-5 max-w-2xl font-serif text-xl italic md:text-3xl">A moment in the life of a botanical.</p>
      </div>
    </section>
  );
}

export function EditorialSections({ chapters }: { chapters: readonly EditorialChapter[] }) {
  return (
    <div className={`${wrap} pb-16 md:pb-24 lg:pb-28`}>
      <p className="max-w-2xl border-b border-[#541039]/20 py-6 text-sm leading-relaxed text-[#541039]">Illustrative story and imagery. Botanical provenance, cultivation, extraction methods and product details are awaiting confirmation.</p>
      {chapters.map((chapter, index) => (
        <section key={chapter.title} aria-labelledby={`chapter-${index}`} className={`mt-14 grid items-center gap-8 md:mt-24 md:gap-14 lg:mt-32 lg:gap-24 ${index % 2 === 0 ? "md:grid-cols-[1.15fr_0.85fr]" : "md:grid-cols-[0.8fr_1.2fr]"}`}>
          <div className={`relative aspect-[4/5] overflow-hidden bg-[#d5ac8a] md:aspect-[5/4] ${index % 2 === 1 ? "md:order-2" : ""}`}>
            <BotanicalPhoto image={chapter.image} sizes="(max-width: 767px) 100vw, 55vw" />
          </div>
          <div className={index % 2 === 1 ? "md:order-1" : ""}>
            <p className="mb-5 text-xs uppercase tracking-[0.17em] text-[#541039]">{chapter.title}</p>
            <h2 id={`chapter-${index}`} className="font-serif text-[clamp(2.7rem,4.8vw,5rem)] italic leading-[1.05] tracking-[-0.04em]">{chapter.heading}</h2>
            <p className="mt-6 max-w-xl text-lg font-light leading-[1.8] md:text-xl">{chapter.copy}</p>
          </div>
        </section>
      ))}
    </div>
  );
}

export function PurchaseModule({ moment }: { moment: Moment }) {
  const { add } = useBag();
  const [quantity, setQuantity] = useState(1);
  return (
    <section id="purchase" aria-labelledby="purchase-heading" className="scroll-mt-[88px] bg-[#f3ebe2]">
      <div className={`${wrap} grid items-start gap-10 py-16 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-16 md:py-24 lg:gap-24`}>
        <div className="relative flex min-h-[320px] items-center justify-center overflow-hidden bg-[#dfcebc] p-8 md:min-h-[530px] md:p-12">
          <ProductImage moment={moment} sizes="(max-width: 767px) 80vw, 42vw" className="max-h-[450px] max-w-[350px] drop-shadow-[9px_14px_12px_rgba(63,37,27,0.16)]" />
          <p className="absolute bottom-4 left-4 text-xs text-black/65">Illustrative bottle design</p>
        </div>
        <div className="min-w-0 md:py-6">
          <p className="mb-4 text-xs uppercase tracking-[0.16em] text-[#541039]">The fragrance</p>
          <h2 id="purchase-heading" className="font-serif text-[clamp(3rem,5vw,5rem)] italic leading-none tracking-[-0.04em]">{moment.name}</h2>
          <p className="mt-6 max-w-lg text-lg font-light leading-relaxed">{moment.description} Conceived as a botanical essential oil in a carrier oil; exact formulation to be confirmed.</p>
          <div className="mt-8 flex flex-wrap justify-between gap-4 border-y border-[#541039]/20 py-5 text-sm"><span>{volumeLabel(moment)}</span><span>{priceLabel(moment)}</span></div>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <QuantityControl quantity={quantity} label={`${moment.name} quantity`} onChange={setQuantity} />
            <button type="button" aria-label={`Add to Bag: ${moment.name}`} onClick={() => add(moment.slug, quantity)} className={`min-w-[180px] flex-1 ${filled}`}>Add to Bag <Arrow /></button>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-[#541039]">Shop preview only; no orders or payments can be placed.</p>
          <div className="mt-8 border-t border-[#541039]/20">
            <details className="border-b border-[#541039]/20 py-4">
              <summary className={`cursor-pointer font-medium ${focus}`}>Ingredients &amp; application</summary>
              <p className="mt-4 text-sm leading-relaxed">The intended concept is a single botanical essential oil in a carrier oil. The botanical species, carrier, dilution, ingredient list, safety information and directions for application will be provided before launch. This is not yet an available product.</p>
            </details>
            <details className="border-b border-[#541039]/20 py-4">
              <summary className={`cursor-pointer font-medium ${focus}`}>Delivery &amp; returns</summary>
              <p className="mt-4 text-sm leading-relaxed">Delivery locations, costs, fulfilment timelines and returns policy are to be confirmed. No live orders or shipments are enabled in this preview.</p>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
}

export function RelatedMoments({ moments }: { moments: readonly Moment[] }) {
  return (
    <section aria-labelledby="related-heading" className={`${wrap} py-16 md:py-24`}>
      <h2 id="related-heading" className="font-serif text-[clamp(3rem,5.5vw,5.5rem)] leading-[1.03] tracking-[-0.04em]">Discover another <em>Moment.</em></h2>
      <div className="mt-10 grid gap-2 md:grid-cols-2">{moments.map(moment => <MomentPanel key={moment.slug} moment={moment} related />)}</div>
      <Link href="/shop#shop-the-moments" className={`mt-8 ${outline}`}>Shop all Moments <Arrow /></Link>
    </section>
  );
}
