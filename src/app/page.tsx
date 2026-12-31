"use client";

import Image from "next/image";
import Link from "next/link";
import { Academia, Agriculture, Atarier, Footer, FoundationClosing, Newsletter } from "./homepage-sections";
import { useEffect, useRef, useState } from "react";

const navigation = [
  { label: "Foundation", href: "#foundation" },
  { label: "Shop", href: "/shop" },
  { label: "Experience", href: "#agriculture" },
  { label: "Support", href: "#academia" },
];

// The supplied Jawhar hero film is bundled locally; environment overrides remain optional.
const videoSource = process.env.NEXT_PUBLIC_JAWHAR_HERO_VIDEO || "/assets/video/jawhar-hero.mp4";
const posterSource = process.env.NEXT_PUBLIC_JAWHAR_HERO_POSTER || "/assets/video/jawhar-hero-poster.webp";

type FoundationPhoto = {
  src: string;
  alt: string;
  position: string;
  caption?: { text: string; credit: string; quotation?: boolean };
};

const foundationPhotos: Record<"people" | "land", FoundationPhoto[]> = {
  people: [
    {
      src: "/assets/images/foundation-people-harvest.webp",
      alt: "Woman harvesting pink roses",
      position: "object-[50%_45%]",
      caption: { text: "Recognizing the people that matter.", credit: "Photo: Barbara Masaad (SlowFood Beirut)" },
    },
    {
      src: "/assets/images/foundation-people-rose-graded.webp",
      alt: "Man holding a pink rose",
      position: "object-center",
      caption: { text: "“People staying close to the land results in innovation.”", credit: "— Zuhair Jawhar, Founder", quotation: true },
    },
  ],
  land: [
    { src: "/assets/images/foundation-orchard-soft.webp", alt: "Citrus trees surrounding a wooden harvesting ladder", position: "object-[50%_63%]" },
    { src: "/assets/images/foundation-blossom.webp", alt: "White citrus blossom among green leaves", position: "object-center" },
  ],
};

function GalleryCarousel({ mobile = false }: { mobile?: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [revealedPhoto, setRevealedPhoto] = useState<string | null>(null);
  const slides = mobile
    ? [...foundationPhotos.people.map((photo) => ({ chapter: "people" as const, photos: [photo] })), ...foundationPhotos.land.map((photo) => ({ chapter: "land" as const, photos: [photo] }))]
    : [{ chapter: "people" as const, photos: foundationPhotos.people }, { chapter: "land" as const, photos: foundationPhotos.land }];
  const chapter = slides[active]?.chapter ?? "people";

  const goTo = (index: number) => {
    const element = track.current;
    if (!element) return;
    const next = Math.max(0, Math.min(slides.length - 1, index));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollTo({ left: next * element.clientWidth, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <div className={mobile ? "md:hidden" : "hidden md:block"} role="region" aria-label={mobile ? "People and Land, photo gallery" : "People and Land, photographic collections"}>
      <div className="relative isolate flex min-h-28 items-end justify-between pb-5 md:min-h-40 md:pb-8">
        <svg aria-hidden="true" viewBox="0 0 100 140" fill="none" stroke="currentColor" strokeWidth="0.8" className="pointer-events-none absolute right-[36%] top-0 h-16 w-12 rotate-12 text-[#955e62] opacity-[0.14] md:right-[7%] md:h-28 md:w-20">
          <path d="M50 8C38 30 12 57 12 84a38 38 0 0 0 76 0C88 57 62 30 50 8Z" />
          <path d="M26 85c0 13 7 23 18 27" />
        </svg>
        {chapter === "people" ? (
          <svg aria-hidden="true" viewBox="0 0 180 150" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" strokeLinecap="round" className="pointer-events-none absolute right-0 top-0 h-24 w-28 text-[#955e62] opacity-[0.30] md:right-[16%] md:h-36 md:w-44">
            <path d="M19 109v-23c0-15 12-26 29-26s29 11 29 26v23c0 7-12 13-29 13s-29-6-29-13Z" />
            <path d="M19 86c0 7 13 12 29 12s29-5 29-12M32 62V50c0-6 7-12 16-12s16 6 16 12v12M39 39V26h17v13" />
            <path d="M48 26V18c0-8 9-12 16-7l49 30c9 6 14 11 14 21v7M110 43l11 29M120 72h21v31h-21zM127 103v9" />
            <path d="M124 114c0 5-9 10-9 18 0 4 5 6 13 6s13-2 13-6c0-8-8-13-8-18M30 123v9M66 123v9M16 134h64" />
          </svg>
        ) : (
          <svg aria-hidden="true" viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="1.25" className="pointer-events-none absolute right-4 top-0 h-24 w-24 -rotate-12 text-[#955e62] opacity-[0.26] md:right-[18%] md:h-36 md:w-36">
            <path d="M60 57C31 36 36 11 60 8C84 11 89 36 60 57ZM60 57C91 35 114 46 111 69C105 93 79 92 60 57ZM60 57C87 81 83 110 60 112C37 110 33 81 60 57ZM60 57C32 93 6 91 9 69C12 45 33 36 60 57Z" />
            <circle cx="60" cy="59" r="10" /><circle cx="60" cy="59" r="4" />
            <path d="M52 52 43 32M68 52 77 32M68 66 87 73M52 66 33 73M60 70v20" />
          </svg>
        )}
        <div className="relative z-10 flex items-baseline gap-5 md:gap-10" aria-label="Photographic chapters">
          {(["people", "land"] as const).map((group) => (
            <button key={group} type="button" aria-pressed={chapter === group} onClick={() => goTo(group === "people" ? 0 : mobile ? 2 : 1)} className={`font-serif text-3xl font-normal capitalize leading-tight underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 md:text-5xl ${chapter === group ? "italic text-black" : "text-black/45 hover:text-black"}`}>
              {group}
            </button>
          ))}
        </div>
      </div>
      <div
        ref={track}
        onScroll={(event) => {
          const element = event.currentTarget;
          const next = Math.round(element.scrollLeft / Math.max(1, element.clientWidth));
          const nextSlide = Math.max(0, Math.min(slides.length - 1, next));
          if (nextSlide !== active) setRevealedPhoto(null);
          setActive(nextSlide);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            goTo(active + (event.key === "ArrowRight" ? 1 : -1));
          }
        }}
        tabIndex={0}
        aria-label="Swipe or use arrow keys to view photographs"
        className="flex w-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        {slides.map((slide, index) => (
          <div key={`${slide.chapter}-${index}`} className="w-full shrink-0 snap-start snap-always" role="group" aria-label={`${slide.chapter}, ${index + 1} of ${slides.length}`}>
            <div className="grid grid-cols-12 items-start gap-4 md:gap-x-8 lg:gap-x-10">
              {slide.photos.map((photo, photoIndex) => {
                const captionId = `gallery-caption-${mobile ? "mobile" : "desktop"}-${index}-${photoIndex}`;
                const expanded = revealedPhoto === photo.src;
                const photoLayout = mobile
                  ? "col-span-12 aspect-[4/5]"
                  : photoIndex === 0
                    ? "col-span-8 aspect-[4/3]"
                    : "col-span-4 mt-10 aspect-[4/5] lg:mt-16";
                return (
                  <figure key={photo.src} className={`group relative overflow-hidden bg-[#d5ac8a] ${photoLayout}`}>
                    <Image src={photo.src} alt={photo.alt} fill sizes={mobile ? "(max-width: 767px) calc(100vw - 48px), 1px" : photoIndex === 0 ? "(max-width: 767px) 1px, 60vw" : "(max-width: 767px) 1px, 30vw"} className={`object-cover ${photo.position}`} />
                    {photo.caption && (
                      <>
                        <button
                          type="button"
                          aria-label={`${expanded ? "Hide" : "Show"} caption: ${photo.alt}`}
                          aria-expanded={expanded}
                          aria-controls={captionId}
                          tabIndex={active === index ? 0 : -1}
                          onClick={() => setRevealedPhoto(expanded ? null : photo.src)}
                          onKeyDown={(event) => { if (event.key === "Escape") setRevealedPhoto(null); }}
                          className="peer absolute inset-0 z-10 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#dfcebc]"
                        >
                          {!expanded && <span aria-hidden="true" className="absolute bottom-3 right-3 grid size-8 place-items-center rounded-full bg-black/60 font-serif text-base italic text-white [@media(hover:hover)]:hidden">i</span>}
                        </button>
                        <figcaption id={captionId} className={`pointer-events-none absolute inset-x-0 bottom-0 bg-black/65 px-4 py-4 text-[#f3ebe2] transition-opacity duration-300 motion-reduce:transition-none md:px-5 md:py-5 ${expanded ? "opacity-100" : "opacity-0 group-hover:opacity-100 peer-focus-visible:opacity-100"}`}>
                          <p className={`font-serif text-lg leading-tight md:text-xl ${photo.caption.quotation ? "italic" : ""}`}>{photo.caption.text}</p>
                          <p className="mt-2 text-xs leading-relaxed text-[#f3ebe2]/90">{photo.caption.credit}</p>
                        </figcaption>
                      </>
                    )}
                  </figure>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between gap-4 md:mt-6">
        <div className="flex flex-1 items-center gap-2" aria-label="Gallery progress">
          {slides.map((slide, index) => (
            <button key={index} type="button" aria-label={`Show ${slide.chapter} ${mobile ? (index % 2) + 1 : "collection"}`} aria-current={active === index ? "true" : undefined} onClick={() => goTo(index)} className="group flex min-h-11 flex-1 items-center focus-visible:outline-2 focus-visible:outline-offset-2">
              <span className={`h-[2px] w-full ${active === index ? "bg-[#967bb6]" : "bg-black/15 group-hover:bg-black/40"}`} />
            </button>
          ))}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button type="button" aria-label="Previous photograph" disabled={active === 0} onClick={() => goTo(active - 1)} className="grid size-11 place-items-center rounded-full border border-black/30 hover:bg-black/5 disabled:opacity-30 disabled:hover:bg-transparent focus-visible:outline-2 focus-visible:outline-offset-4">
            <svg viewBox="0 0 24 24" className="size-5" stroke="currentColor" fill="none" strokeWidth="1.4" aria-hidden="true"><path d="M20 12H5m6-6-6 6 6 6" /></svg>
          </button>
          <button type="button" aria-label="Next photograph" disabled={active === slides.length - 1} onClick={() => goTo(active + 1)} className="grid size-11 place-items-center rounded-full border border-black/30 hover:bg-black/5 disabled:opacity-30 disabled:hover:bg-transparent focus-visible:outline-2 focus-visible:outline-offset-4">
            <svg viewBox="0 0 24 24" className="size-5" stroke="currentColor" fill="none" strokeWidth="1.4" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
}

function FoundationGallery() {
  return (
    <div className="relative mt-16 md:mt-24 lg:mt-32">
      <GalleryCarousel />
      <GalleryCarousel mobile />
    </div>
  );
}

export default function Home() {
  const hero = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const foundationLogo = useRef<HTMLDivElement>(null);
  const foundationHeading = useRef<HTMLHeadingElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [overContent, setOverContent] = useState(false);
  const [foundationLogoVisible, setFoundationLogoVisible] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateHeader = () => {
      setOverContent((hero.current?.getBoundingClientRect().bottom ?? 0) <= 88);
      const logoBounds = foundationLogo.current?.getBoundingClientRect();
      setFoundationLogoVisible(Boolean(logoBounds && logoBounds.top < window.innerHeight && logoBounds.bottom > 0));
      const heading = foundationHeading.current;
      if (heading) {
        if (motionPreference.matches) {
          heading.style.removeProperty("opacity");
        } else {
          const progress = Math.min(1, Math.max(0, (window.innerHeight * 0.98 - heading.getBoundingClientRect().top) / (window.innerHeight * 0.72)));
          // Smooth, reversible fade driven by scroll position rather than a timer.
          heading.style.opacity = String(progress * progress * (3 - 2 * progress));
        }
      }
    };
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    window.addEventListener("resize", updateHeader);
    motionPreference.addEventListener("change", updateHeader);
    return () => {
      window.removeEventListener("scroll", updateHeader);
      window.removeEventListener("resize", updateHeader);
      motionPreference.removeEventListener("change", updateHeader);
    };
  }, []);

  useEffect(() => {
    const media = video.current;
    if (!media) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const applyPreference = () => {
      if (preference.matches) media.pause();
      else void media.play().catch(() => {});
    };
    applyPreference();
    preference.addEventListener("change", applyPreference);
    return () => preference.removeEventListener("change", applyPreference);
  }, []);

  const solidHeader = overContent || menuOpen;
  const hideHeader = foundationLogoVisible && !menuOpen;
  const canPlay = Boolean(videoSource) && !videoError;

  return (
    <main className="min-h-screen bg-[#dfcebc] text-black">
      <a href="#foundation" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-[#dfcebc] focus:p-3">
        Skip to Foundation
      </a>
      <header inert={hideHeader} className={`fixed inset-x-0 top-0 z-40 transition-[opacity,background-color,color] duration-300 motion-reduce:transition-none ${solidHeader ? "bg-[#dfcebc] text-black" : "bg-transparent text-white"} ${hideHeader ? "pointer-events-none opacity-0" : "opacity-100"}`}>
        <div className="relative mx-auto flex h-[88px] max-w-[1600px] items-center justify-center px-6 md:px-12">
          <Link href="/" aria-label="Jawhar homepage" className="absolute left-6 inline-flex focus-visible:outline-2 focus-visible:outline-offset-4 md:left-12" onClick={() => setMenuOpen(false)}>
            <Image src={solidHeader ? "/assets/brand/jawhar-dark.svg" : "/assets/brand/jawhar-white.svg"} alt="Jawhar" width={144} height={30} unoptimized priority className="h-auto w-[118px] lg:w-[144px]" />
          </Link>
          <nav aria-label="Main navigation" className="hidden items-center gap-8 text-sm font-medium md:flex lg:gap-11">
            {navigation.map(({ label, href }) => (
              <Link key={href} href={href} className="underline-offset-8 hover:underline focus-visible:underline">{label}</Link>
            ))}
          </nav>
          <button
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
            className="absolute right-6 grid size-11 place-items-center focus-visible:outline-2 md:hidden"
          >
            {menuOpen ? (
              <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M3 8h18M3 16h18" /></svg>
            )}
          </button>
        </div>
        {menuOpen && (
          <nav id="mobile-navigation" aria-label="Mobile navigation" className="border-t border-black/15 bg-[#dfcebc] px-6 pb-9 pt-5 text-black md:hidden">
            {navigation.map(({ label, href }) => (
              <Link key={href} href={href} onClick={() => setMenuOpen(false)} className="block border-b border-black/10 py-4 font-serif text-3xl focus-visible:underline">{label}</Link>
            ))}
          </nav>
        )}
      </header>

      <section id="top" ref={hero} aria-label="Jawhar — Essence of Levant" className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#39352f] bg-cover bg-center text-white" style={{ backgroundImage: `url("${posterSource}")` }}>
        <h1 className="sr-only">Jawhar — Essence of Levant</h1>
        {canPlay ? (
          <>
            <video
              ref={video}
              src={videoSource}
              poster={posterSource}
              muted={muted}
              loop
              playsInline
              preload="metadata"
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onError={() => setVideoError(true)}
              aria-label="Jawhar introduction video"
              className="absolute inset-0 -z-20 h-full w-full object-cover"
            />
          </>
        ) : null}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/30" />

        <div className="absolute inset-x-0 bottom-7 flex items-center justify-center px-6 md:bottom-10 md:px-12">
          {canPlay && (
            <button type="button" aria-label={muted ? "Unmute video" : "Mute video"} onClick={() => { const next = !muted; if (video.current) video.current.muted = next; setMuted(next); }} className="absolute left-6 min-h-11 px-2 text-xs underline-offset-4 hover:underline focus-visible:outline-2 md:left-12">
              {muted ? "Sound off" : "Sound on"}
            </button>
          )}
          <a href="#foundation" aria-label="Scroll to Foundation" className="grid size-12 place-items-center rounded-full border border-white/65 transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:transition-none">
            <svg viewBox="0 0 24 24" className="size-5" stroke="currentColor" fill="none" strokeWidth="1.4" aria-hidden="true"><path d="M12 4v15m-6-6 6 6 6-6" /></svg>
          </a>
          {canPlay && (
            <button type="button" aria-label={playing ? "Pause video" : "Play video"} onClick={() => { const media = video.current; if (media) { if (media.paused) void media.play().catch(() => {}); else media.pause(); } }} className="absolute right-6 min-h-11 px-2 text-xs underline-offset-4 hover:underline focus-visible:outline-2 md:right-12">
              {playing ? "Pause" : "Play"}
            </button>
          )}
        </div>
      </section>

      <section id="foundation" className="relative isolate mx-auto max-w-[1600px] scroll-mt-[88px] overflow-clip px-6 pb-24 pt-24 md:px-12 md:pb-36 md:pt-32 lg:px-20">
        <div className="relative grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div ref={foundationLogo} className="relative min-w-0 lg:col-span-7">
            <Image src="/assets/brand/jawhar-dark.svg" alt="Jawhar" width={144} height={30} unoptimized className="mb-8 h-auto w-[112px] md:w-[132px]" />
            <h2 ref={foundationHeading} className="font-serif text-[clamp(3rem,7.5vw,8rem)] font-normal leading-[0.97] tracking-[-0.045em]">
              <span className="block italic">Essence</span>
              <span className="block">of Levant</span>
            </h2>
          </div>
          <div className="relative min-w-0 self-center lg:col-span-5 lg:pt-12">
            <p className="max-w-[520px] font-sans text-lg font-light leading-[1.85] tracking-[0.005em] md:text-xl lg:text-[1.4rem]">
              Jawhar brings together craftsmanship, agriculture and science in the pursuit of natural fragrance. Rooted in the Levant, our work seeks to advance the art of perfumery while serving the lands and communities that make it possible.
            </p>
          </div>
        </div>

        <FoundationGallery />
        <FoundationClosing />
      </section>

      <Atarier />
      <Agriculture />

      <Academia />
      <Newsletter />
      <Footer />
    </main>
  );
}

