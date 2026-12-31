"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { moments, momentHref } from "./shop/catalogue";
import { foundationEmail, instagramUrl, linkedinUrl } from "./site-info";

const imageRoot = "/assets/images/";


const focus = "focus-visible:outline-2 focus-visible:outline-offset-4";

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
        <Image src={imageRoot + "foundation-orchard-soft.webp"} alt="Citrus orchard in the Levant" fill sizes="(max-width: 767px) 100vw, 52vw" className="object-cover object-[50%_43%]" />
      </div>
      <figure className="relative isolate py-8 md:py-16">
        <svg aria-hidden="true" viewBox="0 0 100 140" fill="none" stroke="currentColor" strokeWidth="0.8" className="pointer-events-none absolute -right-1 -top-6 -z-10 h-40 w-32 rotate-12 text-[#955e62] opacity-[0.17] md:h-56 md:w-44">
          <path d="M50 8C38 30 12 57 12 84a38 38 0 0 0 76 0C88 57 62 30 50 8Z" />
          <path d="M26 85c0 13 7 23 18 27" />
        </svg>
        <blockquote className="foundation-quote text-[clamp(2.5rem,4.4vw,5rem)] font-normal italic leading-[1.12] tracking-[-0.025em]">
          <p>“What we draw from the land, we seek to give back through our craft.”</p>
        </blockquote>
        <figcaption className="mt-7 text-sm tracking-wide">— Zouhair Jawhar</figcaption>
      </figure>
    </section>
  );
}

function MomentHeading() {
  const band = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const region = band.current;
    const text = heading.current;
    if (!region || !text) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const update = () => {
      frame = 0;
      if (motion.matches) {
        text.style.removeProperty("--moment-offset");
        return;
      }
      const top = region.getBoundingClientRect().top;
      const viewport = window.innerHeight;
      // The heading enters at the right and reaches the left gutter as
      // the editorial band approaches the top of the viewport.
      const progress = Math.min(1, Math.max(0, (viewport * 0.96 - top) / (viewport * 0.68)));
      text.style.setProperty("--moment-offset", `${(1 - progress) * region.clientWidth}px`);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={band} className="moment-heading-band overflow-clip bg-[#dfcebc]">
      <div className="mx-auto max-w-[1600px] px-6 pb-12 pt-5 md:px-12 md:pb-20 md:pt-10 lg:px-20">
        <h2 ref={heading} id="moments-heading" className="moment-heading font-serif text-[clamp(2.65rem,6.5vw,6.8rem)] font-normal leading-[1.08] tracking-[-0.045em]">
          <em>Discover</em> <span className="underline decoration-[0.035em] underline-offset-[0.13em]">Jawhar Moments</span>
        </h2>
      </div>
    </div>
  );
}

function MomentInformation({ moment, active }: { moment: (typeof moments)[number]; active: boolean }) {
  return (
    <>
      <h3 className="font-serif text-[clamp(1.3rem,2.2vw,2.25rem)] italic leading-tight tracking-[-0.025em] text-[#49365c]">{moment.name}</h3>
      <p className="mt-2 text-xs font-medium leading-relaxed text-[#49365c]">{moment.notes}</p>
      <p className="mt-3 text-sm font-light leading-relaxed text-black/80">{moment.description}</p>
      <Link href={momentHref(moment.slug)} tabIndex={active ? 0 : -1} className="mt-3 inline-flex min-h-11 items-center gap-2 text-xs text-[#49365c] underline underline-offset-4">Discover Moment <Arrow direction="right" /></Link>
    </>
  );
}

export function Atarier() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="atarier" aria-labelledby="moments-heading" className="scroll-mt-[88px]">
      <MomentHeading />
      <div className="bg-[#f3ebe2]">
        <div className="mx-auto max-w-[1600px] px-6 py-14 md:px-12 md:py-20 lg:px-20 lg:py-24">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.8fr)] lg:gap-16">
            <div className="lg:pt-2">
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.16em] text-[#49365c]">The fragrances</p>
              <h3 className="font-serif text-[clamp(2.7rem,5vw,5.3rem)] italic leading-none tracking-[-0.04em]">Atarier</h3>
            </div>
            <div className="min-w-0">
              <p className="max-w-xl text-lg font-light leading-relaxed md:text-xl">Moments from the Levant, expressed through scent. Discover our first fragrance concepts, inspired by the botanicals and landscapes of our home.</p>
              <p className="mt-5 text-xs tracking-wide text-black/65">Explore a bottle to discover its fragrance.</p>
              <div className="moment-bottle-stage mt-8 md:mt-12" role="group" aria-label="Explore fragrance concepts"
                onPointerLeave={(event) => {
                  if (event.pointerType === "mouse" && !event.currentTarget.querySelector(":focus-visible")) setActive(null);
                }}
                onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setActive(null); }}
                onKeyDown={(event) => { if (event.key === "Escape") setActive(null); }}>
                <div className="moment-bottle-row" data-has-active={active !== null}>
                  {moments.map((moment, index) => (
                    <div key={moment.name} className="moment-card" data-active={active === index}>
                      <button type="button" className={`moment-bottle ${focus}`} aria-label={`Discover ${moment.name}: ${moment.notes}`} aria-expanded={active === index}
                        aria-controls={`moment-description-${index} moment-mobile-description-${index}`}
                        onPointerEnter={(event) => { if (event.pointerType === "mouse") setActive(index); }}
                        onFocus={() => setActive(index)}
                        onClick={() => setActive(index)}>
                        <Image src={imageRoot + moment.image} alt="" width={480} height={640} sizes="(min-width: 1024px) 19vw, 32vw" className="moment-bottle-image" />
                      </button>
                      <div id={`moment-description-${index}`} className="moment-reveal" aria-hidden={active !== index}>
                        <div className="moment-reveal-content"><MomentInformation moment={moment} active={active === index} /></div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="moment-mobile-information" aria-live="polite">
                  {moments.map((moment, index) => (
                    <div key={moment.name} id={`moment-mobile-description-${index}`} hidden={active !== index}><MomentInformation moment={moment} active={active === index} /></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="mt-9 flex flex-col items-center gap-4 md:mt-14">
            <Link href="/shop" className={`inline-flex min-h-14 items-center justify-center gap-8 border border-[#967bb6] px-7 py-3 text-sm text-[#49365c] hover:bg-[#967bb6]/5 ${focus}`}>Shop the selection <Arrow direction="right" /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Agriculture() {
  return (
    <section id="agriculture" aria-labelledby="agriculture-heading" className="mx-auto max-w-[1600px] scroll-mt-[88px] px-6 md:px-12 lg:px-20">
      <div className="grid items-center gap-10 border-t border-black/15 py-16 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] md:gap-12 md:py-24 lg:gap-24 lg:py-28">
        <div className="relative z-10 min-w-0 md:py-12">
          <p className="mb-6 text-xs font-medium uppercase tracking-[0.16em] text-[#49365c]">Agriculture</p>
          <h2 id="agriculture-heading" className="max-w-2xl font-serif text-[clamp(3rem,5.5vw,6rem)] font-normal leading-[1.02] tracking-[-0.045em]">
            Fragrance begins <em>with the land.</em>
          </h2>
          <p className="mt-8 max-w-xl text-lg font-light leading-[1.8] md:text-xl lg:text-[1.35rem]">
            From the Mediterranean coast to the inland mountains and fertile valleys, the Levant draws its botanical richness from the diversity of its landscapes. Soil, altitude, sunlight and the rhythm of the seasons shape the plants that grow here.
          </p>
          <p className="mt-6 max-w-xl text-lg font-light leading-[1.8] md:text-xl lg:text-[1.35rem]">
            The character of every fragrance begins long before extraction — in the land itself, and in the hands of those who cultivate it. For Jawhar, caring for this living heritage is inseparable from the art of fragrance.
          </p>
        </div>
        <figure className="relative mx-auto w-full max-w-[660px] min-w-0 opacity-[0.46] mix-blend-multiply">
          <Image
            src={imageRoot + "levant-botanical-map.webp"}
            alt="Illustrated botanical map of the Levant showing laurel, lavender, citrus blossom, Damask rose, almond and jojoba."
            width={1145}
            height={1374}
            sizes="(max-width: 767px) 90vw, (max-width: 1600px) 48vw, 660px"
            className="h-auto w-full object-contain"
          />
        </figure>
      </div>
    </section>
  );
}

const partnershipExamples = [
  {
    organisation: "USEK",
    name: "Holy Spirit University of Kaslik",
    field: "Botanical research & knowledge exchange",
    description: "A potential research collaboration exploring the Levant’s aromatic plants, the science of extraction and opportunities for students and researchers to contribute to the field of natural fragrance.",
  },
  {
    organisation: "FAO",
    name: "Food and Agriculture Organization",
    field: "Sustainable agriculture & rural livelihoods",
    description: "An illustrative initiative to explore responsible cultivation, the resilience of aromatic crops and opportunities to support the communities that steward the region’s botanical resources.",
  },
  {
    organisation: "Syrian Ministry of Culture",
    name: "Cultural heritage",
    field: "Preserving the living heritage of fragrance",
    description: "A potential collaboration to document the traditions of perfumery, botanical craftsmanship and cultural knowledge that have been passed from one generation to the next.",
  },
];

export function Academia() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const goTo = (index: number) => {
    const element = track.current;
    if (!element) return;
    const next = Math.max(0, Math.min(partnershipExamples.length - 1, index));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollTo({ left: next * element.clientWidth, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <section id="academia" aria-labelledby="academia-heading" className="scroll-mt-[88px] bg-[#f3ebe2]">
      <div className="mx-auto max-w-[1600px] px-6 py-16 md:px-12 md:py-24 lg:px-20 lg:py-28">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end lg:gap-24">
          <div>
            <p className="mb-6 text-xs font-medium uppercase tracking-[0.16em] text-[#49365c]">Academia</p>
            <h2 id="academia-heading" className="font-serif text-[clamp(3rem,5.5vw,6rem)] font-normal leading-[1.02] tracking-[-0.045em]">Knowledge through <em>collaboration.</em></h2>
          </div>
          <p className="max-w-lg text-lg font-light leading-relaxed md:text-xl">Bringing together research, agriculture and cultural heritage to deepen our understanding of natural fragrance and the Levant’s botanical resources.</p>
        </div>
        <p className="mt-10 text-sm text-[#49365c] md:mt-14">Illustrative partnership concepts for discussion — not confirmed collaborations.</p>
        <div className="mt-5" role="region" aria-roledescription="carousel" aria-label="Illustrative collaboration concepts">
          <div ref={track} tabIndex={0} aria-label="Scroll or use arrow keys to explore partnership concepts"
            onScroll={(event) => {
              const element = event.currentTarget;
              setActive(Math.max(0, Math.min(partnershipExamples.length - 1, Math.round(element.scrollLeft / Math.max(1, element.clientWidth)))));
            }}
            onKeyDown={(event) => {
              if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
              event.preventDefault();
              goTo(event.key === "Home" ? 0 : event.key === "End" ? partnershipExamples.length - 1 : active + (event.key === "ArrowRight" ? 1 : -1));
            }}
            className={`flex w-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain border-y border-[#967bb6]/25 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${focus}`}>
            {partnershipExamples.map((example, index) => (
              <article key={example.organisation} aria-roledescription="slide" aria-label={`${index + 1} of ${partnershipExamples.length}: ${example.organisation}`}
                className="grid w-full shrink-0 snap-start snap-always items-center gap-8 py-10 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1fr)] md:gap-14 md:py-16 lg:gap-24 lg:py-20">
                <div className="min-w-0 text-[#49365c]">
                  <h3 className="font-serif text-[clamp(2.9rem,5.4vw,6.1rem)] font-normal leading-[0.99] tracking-[-0.045em]">{example.organisation}</h3>
                  <p className="mt-4 text-sm leading-relaxed">{example.name}</p>
                </div>
                <div className="max-w-xl md:border-l md:border-[#967bb6]/25 md:pl-10 lg:pl-14">
                  <h4 className="font-serif text-[clamp(1.7rem,2.8vw,2.8rem)] italic leading-tight tracking-[-0.025em]">{example.field}</h4>
                  <p className="mt-5 text-lg font-light leading-relaxed">{example.description}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between gap-5">
            <div className="flex flex-1 items-center gap-3" aria-label="Choose a partnership concept">
              {partnershipExamples.map((example, index) => (
                <button key={example.organisation} type="button" aria-label={`Show ${example.organisation}`} aria-current={active === index ? "true" : undefined} onClick={() => goTo(index)} className={`group flex min-h-11 flex-1 items-center ${focus}`}>
                  <span className={`h-[2px] w-full ${active === index ? "bg-[#967bb6]" : "bg-[#967bb6]/20 group-hover:bg-[#967bb6]/45"}`} />
                </button>
              ))}
            </div>
            <div className="flex shrink-0 items-center gap-2 text-[#49365c]">
              <button type="button" aria-label="Previous partnership concept" disabled={active === 0} onClick={() => goTo(active - 1)} className={`grid size-11 place-items-center rounded-full border border-[#967bb6]/35 hover:bg-[#967bb6]/5 disabled:opacity-30 disabled:hover:bg-transparent ${focus}`}><Arrow direction="left" /></button>
              <button type="button" aria-label="Next partnership concept" disabled={active === partnershipExamples.length - 1} onClick={() => goTo(active + 1)} className={`grid size-11 place-items-center rounded-full border border-[#967bb6]/35 hover:bg-[#967bb6]/5 disabled:opacity-30 disabled:hover:bg-transparent ${focus}`}><Arrow direction="right" /></button>
            </div>
          </div>
          <p className="sr-only" aria-live="polite">{partnershipExamples[active].organisation}</p>
        </div>
        <div className="mt-14 grid gap-6 border-t border-[#967bb6]/20 pt-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-12 md:pt-14 lg:mt-20">
          <div>
            <h3 className="font-serif text-[clamp(2.2rem,3.5vw,4rem)] font-normal italic leading-tight tracking-[-0.03em]">Collaborate with Jawhar.</h3>
            <p className="mt-4 max-w-xl text-lg font-light leading-relaxed">We welcome universities, development organisations and cultural institutions to explore research and heritage initiatives with us.</p>
          </div>
          <div className="md:max-w-[280px]">
            <a href={`mailto:${foundationEmail}?subject=Jawhar%20collaboration%20enquiry`} className={`inline-flex min-h-14 items-center gap-8 border border-[#967bb6] px-7 py-3 text-sm text-[#49365c] hover:bg-[#967bb6]/5 ${focus}`}>Start a conversation <Arrow direction="right" /></a>
          </div>
        </div>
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
            <button type="submit" className={`min-h-14 shrink-0 bg-[#967bb6] px-7 text-black hover:bg-[#967bb6]/90 ${focus}`}>Subscribe</button>
          </div>
          <p id="newsletter-privacy" className="mt-4 text-xs leading-relaxed text-black/70">Newsletter preview only. Your email address is not collected or sent. Privacy policy to be confirmed.</p>
          {preview && <p role="status" className="mt-4 text-sm">Thank you for your interest. Subscription will be available when our newsletter launches; no email was saved.</p>}
        </form>
      </div>
    </section>
  );
}

const footerNavigation = [
  ["Foundation", "/#foundation"],
  ["Shop", "/shop"],
  ["Experience", "/#agriculture"],
  ["Support", "/#academia"],
];

export function Footer() {
  return (
    <footer role="contentinfo" className="border-t border-[#967bb6]/40 bg-[#dfcebc] px-6 pb-8 pt-16 text-black md:px-12 md:pt-24 lg:px-20">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.45fr_0.8fr_0.9fr_1fr]">
          <div>
            <Link href="/" aria-label="Jawhar homepage" className={`inline-block max-w-full ${focus}`}>
              <span aria-hidden="true" className="block h-[52px] w-[250px] max-w-full bg-black [mask-image:url('/assets/brand/jawhar-white.svg')] [mask-position:left_center] [mask-repeat:no-repeat] [mask-size:contain]" />
            </Link>
            <p className="mt-3 font-serif text-2xl italic">Essence of Levant</p>
          </div>
          <nav aria-label="Footer navigation">
            <h2 className="mb-5 text-xs font-medium uppercase tracking-[0.16em]">Explore</h2>
            <ul className="space-y-3 text-base">{footerNavigation.map(([label, href]) => <li key={href}><Link href={href} className={`decoration-[#967bb6] decoration-2 underline-offset-4 hover:text-[#49365c] hover:underline ${focus}`}>{label}</Link></li>)}</ul>
          </nav>
          <div className="min-w-0">
            <h2 className="mb-5 text-xs font-medium uppercase tracking-[0.16em]">Connect</h2>
            <ul className="space-y-3 text-base">
              <li>
                <a href={`mailto:${foundationEmail}`} aria-label={`Email Jawhar at ${foundationEmail}`} title={foundationEmail} className={`inline-flex items-center gap-2 decoration-[#967bb6] decoration-2 underline-offset-4 hover:text-[#49365c] hover:underline ${focus}`}>
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="size-5 shrink-0 text-[#967bb6]">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                  Mail
                </a>
              </li>
              <li>
                <a href={instagramUrl} className={`inline-flex items-center gap-2 decoration-[#967bb6] decoration-2 underline-offset-4 hover:text-[#49365c] hover:underline ${focus}`}>
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-5 shrink-0 text-[#967bb6]">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
                  </svg>
                  Instagram
                </a>
              </li>
              <li>
                <a href={linkedinUrl} className={`inline-flex items-center gap-2 decoration-[#967bb6] decoration-2 underline-offset-4 hover:text-[#49365c] hover:underline ${focus}`}>
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="size-5 shrink-0 text-[#967bb6]">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <path d="M7.5 10v7M11 17v-7m0 3a3 3 0 0 1 6 0v4" />
                    <circle cx="7.5" cy="7" r="0.9" fill="currentColor" stroke="none" />
                  </svg>
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="mb-5 text-xs font-medium uppercase tracking-[0.16em]">Information</h2>
            <ul className="space-y-3 text-base">{["Shipping & Returns", "Privacy Policy", "Terms & Conditions"].map(label => <li key={label}><span aria-disabled="true">{label} <span className="text-xs opacity-75">— coming soon</span></span></li>)}</ul>
          </div>
        </div>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-5 border-t border-[#967bb6]/55 pt-7 text-xs md:mt-24">
          <p>© {new Date().getFullYear()} Jawhar. All rights reserved.</p>
          <a href="#top" className={`inline-flex min-h-11 items-center gap-3 [&_svg]:text-[#967bb6] decoration-[#967bb6] decoration-2 underline-offset-4 hover:text-[#49365c] hover:underline ${focus}`}>Back to top <Arrow direction="up" /></a>
        </div>
      </div>
    </footer>
  );
}
