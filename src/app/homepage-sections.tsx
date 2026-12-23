"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

const imageRoot = "/assets/images/";
const moments = [
  { name: "First Light", description: "A bright, green impression of orange blossom and the morning orchard.", image: "foundation-blossom.webp", alt: "White citrus blossom", position: "object-center" },
  { name: "Rose Hour", description: "A soft floral impression inspired by freshly gathered Damask roses.", image: "foundation-people-rose.webp", alt: "Rose held in a grower's hands", position: "object-[50%_75%]" },
  { name: "Under the Trees", description: "A leafy citrus impression, reminiscent of sunlit groves and warm earth.", image: "foundation-orchard.webp", alt: "Citrus orchard with a wooden ladder", position: "object-center" },
];

const focus = "focus-visible:outline-2 focus-visible:outline-offset-4";
const arrowButton = `grid size-12 shrink-0 place-items-center rounded-full border border-black/30 hover:bg-black/5 disabled:cursor-default disabled:opacity-30 disabled:hover:bg-transparent ${focus}`;

function Arrow({ direction }: { direction: "left" | "right" | "up" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="size-5">
      <path d={direction === "left" ? "M20 12H5m6-6-6 6 6 6" : direction === "right" ? "M4 12h15m-6-6 6 6-6 6" : "M12 20V5m-6 6 6-6 6 6"} />
    </svg>
  );
}

export function FoundationClosing() {
  return (
    <section aria-label="Foundation closing statement" className="relative isolate mt-20 grid items-center gap-10 md:mt-28 md:grid-cols-[1.13fr_1fr] md:gap-14 lg:mt-36 lg:gap-24">
      <div className="relative aspect-[5/3] overflow-hidden bg-[#d5ac8a]">
        <Image src={imageRoot + "foundation-orchard.webp"} alt="Citrus orchard in the Levant" fill sizes="(max-width: 767px) 100vw, 52vw" className="object-cover object-[50%_43%]" />
      </div>
      <figure className="relative isolate py-8 md:py-16">
        <svg aria-hidden="true" viewBox="0 0 100 140" fill="none" stroke="currentColor" strokeWidth="0.8" className="pointer-events-none absolute -right-1 -top-6 -z-10 h-40 w-32 rotate-12 text-[#955e62] opacity-[0.17] md:h-56 md:w-44">
          <path d="M50 8C38 30 12 57 12 84a38 38 0 0 0 76 0C88 57 62 30 50 8Z" />
          <path d="M26 85c0 13 7 23 18 27" />
        </svg>
        <blockquote className="font-serif text-[clamp(2.5rem,4.4vw,5rem)] font-normal italic leading-[1.12] tracking-[-0.035em]">
          <p>“What we draw from the land, we seek to give back through our craft.”</p>
        </blockquote>
        <figcaption className="mt-7 text-sm tracking-wide">— Jawhar</figcaption>
      </figure>
    </section>
  );
}

export function Atarier() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [shopNotice, setShopNotice] = useState(false);

  const goTo = (index: number) => {
    const element = track.current;
    if (!element) return;
    const next = Math.max(0, Math.min(moments.length - 1, index));
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollTo({ left: next * element.clientWidth, behavior: motion ? "auto" : "smooth" });
  };

  return (
    <section id="atarier" aria-labelledby="moments-heading" className="mx-auto max-w-[1600px] scroll-mt-[88px] border-t border-black/15 px-6 py-20 md:px-12 md:py-28 lg:px-20">
      <div className="flex flex-wrap items-end justify-between gap-7">
        <div>
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.18em]">Atarier</p>
          <h2 id="moments-heading" className="max-w-4xl font-serif text-[clamp(3rem,6.5vw,6.8rem)] font-normal leading-[0.98] tracking-[-0.04em]">Discover <em>Jawhar Moments</em></h2>
        </div>
        <div className="flex items-center gap-3">
          <button type="button" className={arrowButton} aria-label="Previous fragrance moment" disabled={active === 0} onClick={() => goTo(active - 1)}><Arrow direction="left" /></button>
          <button type="button" className={arrowButton} aria-label="Next fragrance moment" disabled={active === moments.length - 1} onClick={() => goTo(active + 1)}><Arrow direction="right" /></button>
        </div>
      </div>
      <div role="region" aria-label="Fragrance moments carousel" aria-roledescription="carousel" className="mt-10 md:mt-16">
        <div ref={track} tabIndex={0} aria-label="Swipe or use arrow keys to explore fragrance moments"
          onScroll={(e) => { const el = e.currentTarget; setActive(Math.max(0, Math.min(moments.length - 1, Math.round(el.scrollLeft / Math.max(1, el.clientWidth))))); }}
          onKeyDown={(e) => { if (["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) { e.preventDefault(); goTo(e.key === "Home" ? 0 : e.key === "End" ? moments.length - 1 : active + (e.key === "ArrowRight" ? 1 : -1)); } }}
          className={`flex w-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${focus}`}>
          {moments.map((moment, index) => (
            <article key={moment.name} aria-roledescription="slide" aria-label={`${index + 1} of ${moments.length}: ${moment.name}`} className="grid w-full shrink-0 snap-start snap-always items-center gap-8 md:grid-cols-[1.15fr_1fr] md:gap-14 lg:gap-24">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#d5ac8a] md:aspect-[5/4]">
                <Image src={imageRoot + moment.image} alt={moment.alt} fill sizes="(max-width: 767px) 100vw, 55vw" className={`object-cover ${moment.position}`} />
              </div>
              <div className="max-w-md pb-4 md:py-10">
                <p className="mb-5 text-xs uppercase tracking-[0.15em] text-black/65">Fragrance concept</p>
                <h3 className="font-serif text-[clamp(2.5rem,4.3vw,4.8rem)] italic leading-tight tracking-[-0.035em]">{moment.name}</h3>
                <p className="mt-5 text-lg font-light leading-relaxed md:text-xl">{moment.description}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-6 flex gap-3" aria-label="Choose a fragrance moment">
          {moments.map((moment, index) => (
            <button key={moment.name} type="button" aria-label={`Show ${moment.name}`} aria-current={index === active ? "true" : undefined} onClick={() => goTo(index)} className={`group flex min-h-11 flex-1 items-center ${focus}`}><span className={`h-[2px] w-full ${index === active ? "bg-[#541039]" : "bg-black/20 group-hover:bg-black/50"}`} /></button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">Moment {active + 1} of {moments.length}: {moments[active].name}</p>
      </div>
      <div className="mt-8 flex flex-col items-start gap-4 md:mt-12 md:items-center">
        <button type="button" onClick={() => setShopNotice(true)} className={`inline-flex min-h-14 items-center justify-center gap-8 border border-black px-7 py-3 text-sm hover:bg-black/5 ${focus}`}>Shop the selection <Arrow direction="right" /></button>
        {shopNotice && <p role="status" className="text-sm text-black/70">Our selection is being prepared. Shopping is not yet available.</p>}
      </div>
    </section>
  );
}

export function Newsletter() {
  const [preview, setPreview] = useState(false);
  return (
    <section id="newsletter" aria-labelledby="newsletter-heading" className="border-t border-black/15 bg-[#dfcebc] px-6 py-20 md:px-12 md:py-28 lg:px-20">
      <div className="mx-auto grid max-w-[1440px] gap-10 md:grid-cols-2 md:items-center md:gap-16">
        <div>
          <h2 id="newsletter-heading" className="font-serif text-[clamp(3rem,6vw,6rem)] font-normal leading-[0.98] tracking-[-0.045em]">Stay in <em>essence.</em></h2>
          <p className="mt-6 max-w-md text-lg font-light leading-relaxed">Notes from the Levant, stories of scent, and news from Jawhar.</p>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); setPreview(true); }} className="min-w-0">
          <label htmlFor="newsletter-email" className="mb-3 block text-sm">Email address</label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input id="newsletter-email" name="email" type="email" autoComplete="email" required placeholder="Your email address" aria-describedby="newsletter-privacy" onChange={() => setPreview(false)} className={`min-h-14 min-w-0 flex-1 border border-black/45 bg-transparent px-4 text-base placeholder:text-black/55 ${focus}`} />
            <button type="submit" className={`min-h-14 shrink-0 bg-[#541039] px-7 text-[#dfcebc] hover:bg-[#541039]/90 ${focus}`}>Subscribe</button>
          </div>
          <p id="newsletter-privacy" className="mt-4 text-xs leading-relaxed text-black/70">Newsletter preview only. Your email address is not collected or sent. Privacy policy to be confirmed.</p>
          {preview && <p role="status" className="mt-4 text-sm">Thank you for your interest. Subscription will be available when our newsletter launches; no email was saved.</p>}
        </form>
      </div>
    </section>
  );
}

const footerNavigation = [
  ["Foundation", "#foundation"],
  ["Shop", "#atarier"],
  ["Experience", "#agriculture"],
  ["Support", "#academia"],
];

export function Footer() {
  return (
    <footer role="contentinfo" className="bg-[#541039] px-6 pb-8 pt-16 text-[#dfcebc] md:px-12 md:pt-24 lg:px-20">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.45fr_0.8fr_0.9fr_1fr]">
          <div>
            <Link href="/" aria-label="Jawhar homepage" className={`inline-block max-w-full ${focus}`}>
              <span aria-hidden="true" className="block h-[52px] w-[250px] max-w-full bg-[#dfcebc] [mask-image:url('/assets/brand/jawhar-white.svg')] [mask-position:left_center] [mask-repeat:no-repeat] [mask-size:contain]" />
            </Link>
            <p className="mt-3 font-serif text-2xl italic">Essence of Levant</p>
          </div>
          <nav aria-label="Footer navigation">
            <h2 className="mb-5 text-xs font-medium uppercase tracking-[0.16em]">Explore</h2>
            <ul className="space-y-3 text-base">{footerNavigation.map(([label, href]) => <li key={href}><a href={href} className={`underline-offset-4 hover:underline ${focus}`}>{label}</a></li>)}</ul>
          </nav>
          <div>
            <h2 className="mb-5 text-xs font-medium uppercase tracking-[0.16em]">Connect</h2>
            <ul className="space-y-3 text-base">
              {["Contact", "Instagram", "Facebook"].map(label => <li key={label}><span aria-disabled="true">{label} <span className="text-xs opacity-75">— coming soon</span></span></li>)}
            </ul>
          </div>
          <div>
            <h2 className="mb-5 text-xs font-medium uppercase tracking-[0.16em]">Information</h2>
            <ul className="space-y-3 text-base">{["Shipping & Returns", "Privacy Policy", "Terms & Conditions"].map(label => <li key={label}><span aria-disabled="true">{label} <span className="text-xs opacity-75">— coming soon</span></span></li>)}</ul>
          </div>
        </div>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-5 border-t border-[#dfcebc]/30 pt-7 text-xs md:mt-24">
          <p>© {new Date().getFullYear()} Jawhar. All rights reserved.</p>
          <a href="#top" className={`inline-flex min-h-11 items-center gap-3 underline-offset-4 hover:underline ${focus}`}>Back to top <Arrow direction="up" /></a>
        </div>
      </div>
    </footer>
  );
}
