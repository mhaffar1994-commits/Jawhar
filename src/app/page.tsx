"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const navigation = [
  { label: "Foundation", href: "#foundation" },
  { label: "Shop", href: "#atarier" },
  { label: "Experience", href: "#agriculture" },
  { label: "Support", href: "#academia" },
];

const pillars = [
  { id: "atarier", title: "Atarier", action: "Shop the selection" },
  { id: "agriculture", title: "Agriculture", action: "Experience the land" },
  { id: "academia", title: "Academia", action: "Support the Foundation" },
];

// Set this to a public video path or HTTPS URL when approved footage is ready.
const videoSource = process.env.NEXT_PUBLIC_JAWHAR_HERO_VIDEO;
const posterSource = process.env.NEXT_PUBLIC_JAWHAR_HERO_POSTER;

const foundationPhotos = {
  people: [
    { src: "/assets/images/foundation-people-harvest.webp", alt: "Woman harvesting pink roses", position: "object-[50%_45%]" },
    { src: "/assets/images/foundation-people-rose.webp", alt: "Man holding a pink rose", position: "object-center" },
  ],
  land: [
    { src: "/assets/images/foundation-orchard.webp", alt: "Citrus trees surrounding a wooden harvesting ladder", position: "object-[50%_63%]" },
    { src: "/assets/images/foundation-blossom.webp", alt: "White citrus blossom among green leaves", position: "object-center" },
  ],
};

function FoundationPhotoPair({ chapter }: { chapter: "people" | "land" }) {
  return (
    <div className="relative grid grid-cols-12 items-start gap-4 md:gap-x-8 lg:gap-x-10">
      {foundationPhotos[chapter].map((photo, index) => (
        <figure key={photo.src} className={index === 0
          ? "relative col-span-12 h-[min(54svh,32rem)] overflow-hidden bg-[#d5ac8a] md:col-span-8 md:h-[min(46svh,30rem)]"
          : "relative col-span-12 h-[min(54svh,32rem)] overflow-hidden bg-[#d5ac8a] md:col-span-4 md:mt-[clamp(24px,6svh,85px)] md:h-[min(42svh,27rem)]"}>
          <Image src={photo.src} alt={photo.alt} fill sizes={index === 0 ? "(max-width: 767px) calc(100vw - 48px), 60vw" : "(max-width: 767px) calc(100vw - 48px), 30vw"} className={`object-cover ${photo.position}`} />
        </figure>
      ))}
    </div>
  );
}

function GalleryStep({ step }: { step: number }) {
  const chapter = step < 2 ? "people" : "land";
  return (
    <>
      <div className="relative hidden grid-cols-12 items-start gap-x-8 md:grid lg:gap-x-10">
        {[0, 1].map((index) => (
          <figure key={index} className={index === 0
            ? "relative col-span-8 h-[min(46svh,30rem)] overflow-hidden bg-[#d5ac8a]"
            : "relative col-span-4 mt-[clamp(24px,6svh,85px)] h-[min(42svh,27rem)] overflow-hidden bg-[#d5ac8a]"}>
            {(["people", "land"] as const).map((group) => {
              const photo = foundationPhotos[group][index];
              const visible = group === chapter;
              return (
                <Image key={photo.src} src={photo.src} alt={visible ? photo.alt : ""} aria-hidden={!visible} fill loading="eager" sizes={index === 0 ? "60vw" : "30vw"} className={`object-cover ${photo.position} ${visible ? "visible" : "invisible"}`} />
              );
            })}
          </figure>
        ))}
      </div>
      <figure className="relative h-[min(54svh,32rem)] overflow-hidden bg-[#d5ac8a] md:hidden">
        {[...foundationPhotos.people, ...foundationPhotos.land].map((photo, index) => (
          <Image key={photo.src} src={photo.src} alt={index === step ? photo.alt : ""} aria-hidden={index !== step} fill loading="eager" sizes="(max-width: 767px) calc(100vw - 48px), 1px" className={`object-cover ${photo.position} ${index === step ? "visible" : "invisible"}`} />
        ))}
      </figure>
    </>
  );
}

function FoundationGallery() {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const trackElement = track.current;
    const stageElement = stage.current;
    if (!trackElement || !stageElement) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const top = Number.parseFloat(window.getComputedStyle(stageElement).top) || 0;
      const travel = Math.max(1, trackElement.offsetHeight - stageElement.offsetHeight);
      const progress = Math.max(0, Math.min(1, (top - trackElement.getBoundingClientRect().top) / travel));
      setStep(Math.min(3, Math.floor(progress * 4)));
    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(trackElement);
    observer.observe(stageElement);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="relative mt-16 md:mt-24 lg:mt-32">
      <div ref={track} className="relative motion-reduce:hidden">
        <div ref={stage} className="sticky top-[96px] isolate">
          <svg aria-hidden="true" viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="0.85" className="pointer-events-none absolute -top-20 left-[5%] -z-10 h-44 w-44 -rotate-12 text-[#955e62] opacity-[0.15] md:-top-28 md:h-64 md:w-64">
            <path d="M60 57C31 36 36 11 60 8C84 11 89 36 60 57ZM60 57C91 35 114 46 111 69C105 93 79 92 60 57ZM60 57C87 81 83 110 60 112C37 110 33 81 60 57ZM60 57C32 93 6 91 9 69C12 45 33 36 60 57Z" />
            <circle cx="60" cy="59" r="10" /><circle cx="60" cy="59" r="4" />
            <path d="M52 52 43 32M68 52 77 32M68 66 87 73M52 66 33 73M60 70v20" />
          </svg>
          <svg aria-hidden="true" viewBox="0 0 100 140" fill="none" stroke="currentColor" strokeWidth="0.8" className="pointer-events-none absolute right-[10%] -top-10 -z-10 h-24 w-20 rotate-12 text-[#955e62] opacity-[0.17] md:-top-12 md:h-44 md:w-32">
            <path d="M50 8C38 30 12 57 12 84a38 38 0 0 0 76 0C88 57 62 30 50 8Z" />
            <path d="M26 85c0 13 7 23 18 27" />
          </svg>
          <svg aria-hidden="true" viewBox="0 0 180 150" fill="none" stroke="currentColor" strokeWidth="1.05" strokeLinejoin="round" strokeLinecap="round" className="pointer-events-none absolute bottom-0 left-0 -z-10 h-32 w-32 -rotate-6 text-[#955e62] opacity-[0.15] md:left-[36%] md:-bottom-16 md:h-44 md:w-52">
            <path d="M19 109v-23c0-15 12-26 29-26s29 11 29 26v23c0 7-12 13-29 13s-29-6-29-13Z" />
            <path d="M19 86c0 7 13 12 29 12s29-5 29-12M32 62V50c0-6 7-12 16-12s16 6 16 12v12M39 39V26h17v13" />
            <path d="M48 26V18c0-8 9-12 16-7l49 30c9 6 14 11 14 21v7M110 43l11 29M120 72h21v31h-21zM127 103v9" />
            <path d="M124 114c0 5-9 10-9 18 0 4 5 6 13 6s13-2 13-6c0-8-8-13-8-18M30 123v9M66 123v9M16 134h64" />
          </svg>
          <h3 className="mb-5 font-serif text-4xl font-normal italic leading-[1.15] md:mb-7 md:text-5xl">
            {step < 2 ? "People" : "Land"}
          </h3>
          <GalleryStep step={step} />
        </div>
        <div aria-hidden="true" className="h-[120svh] md:h-[55svh]" />
      </div>
      <div className="hidden motion-reduce:block">
        <h3 className="mb-5 font-serif text-4xl italic md:text-5xl">People</h3>
        <FoundationPhotoPair chapter="people" />
        <h3 className="mb-5 mt-14 font-serif text-4xl italic md:text-5xl">Land</h3>
        <FoundationPhotoPair chapter="land" />
      </div>
    </div>
  );
}

export default function Home() {
  const hero = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const foundationLogo = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [overContent, setOverContent] = useState(false);
  const [foundationLogoVisible, setFoundationLogoVisible] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    const updateHeader = () => {
      setOverContent((hero.current?.getBoundingClientRect().bottom ?? 0) <= 88);
      const logoBounds = foundationLogo.current?.getBoundingClientRect();
      setFoundationLogoVisible(Boolean(logoBounds && logoBounds.top < window.innerHeight && logoBounds.bottom > 0));
    };
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    window.addEventListener("resize", updateHeader);
    return () => {
      window.removeEventListener("scroll", updateHeader);
      window.removeEventListener("resize", updateHeader);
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
          <a href="#top" aria-label="Jawhar homepage" className="absolute left-6 inline-flex focus-visible:outline-2 focus-visible:outline-offset-4 md:left-12" onClick={() => setMenuOpen(false)}>
            <Image src={solidHeader ? "/assets/brand/jawhar-dark.svg" : "/assets/brand/jawhar-white.svg"} alt="Jawhar" width={144} height={30} unoptimized priority className="h-auto w-[118px] lg:w-[144px]" />
          </a>
          <nav aria-label="Main navigation" className="hidden items-center gap-8 text-sm font-medium md:flex lg:gap-11">
            {navigation.map(({ label, href }) => (
              <a key={href} href={href} className="underline-offset-8 hover:underline focus-visible:underline">{label}</a>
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
              <a key={href} href={href} onClick={() => setMenuOpen(false)} className="block border-b border-black/10 py-4 font-serif text-3xl focus-visible:underline">{label}</a>
            ))}
          </nav>
        )}
      </header>

      <section id="top" ref={hero} aria-label="Jawhar — Essence of Levant" className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#39352f] text-white">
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
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/30" />
          </>
        ) : (
          <p className="max-w-xs px-6 text-center text-sm tracking-wide text-[#dfcebc]/80">Hero video awaiting approved footage</p>
        )}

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
            <h2 className="font-serif text-[clamp(3rem,7.5vw,8rem)] font-normal leading-[0.97] tracking-[-0.045em]">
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
        <a href="#atarier" aria-label="Discover Atarier" className="relative z-10 mx-auto mt-12 grid size-12 place-items-center rounded-full border border-black/30 transition-colors hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:transition-none md:mt-28">
          <svg viewBox="0 0 24 24" className="size-5" stroke="currentColor" fill="none" strokeWidth="1.4" aria-hidden="true"><path d="M12 4v15m-6-6 6 6 6-6" /></svg>
        </a>
      </section>

      {/* Anchor targets for the next design phase. Each pillar will get its own
          approved editorial content and a functioning discovery experience. */}
      <div className="mx-auto max-w-6xl px-6 pb-16 md:px-12">
        {pillars.map(({ id, title, action }) => (
          <section key={id} id={id} className="scroll-mt-[88px] border-t border-black/15 py-14 md:py-20">
            <h2 className="font-serif text-4xl md:text-6xl">{title}</h2>
            <p className="mt-4 text-lg">{action}</p>
            <p className="mt-2 text-sm text-black/65">Content to be developed.</p>
          </section>
        ))}
      </div>
    </main>
  );
}
