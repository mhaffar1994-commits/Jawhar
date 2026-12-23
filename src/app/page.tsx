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

export default function Home() {
  const hero = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const foundationLogo = useRef<HTMLImageElement>(null);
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

      <section id="foundation" className="mx-auto max-w-4xl scroll-mt-[88px] px-6 py-24 text-center md:py-40">
        <h2 className="sr-only">The Foundation</h2>
        <Image ref={foundationLogo} src="/assets/brand/jawhar-full-dark.svg" alt="Jawhar — Essence of Levant" width={420} height={131} unoptimized className="mx-auto h-auto w-full max-w-[280px] md:max-w-[380px]" />
        <p className="mx-auto mt-12 max-w-[560px] text-lg leading-relaxed md:text-xl md:leading-loose">Jawhar brings together craftsmanship, agriculture and science in the pursuit of natural fragrance. Rooted in the Levant, our work seeks to advance the art of perfumery while serving the lands and communities that make it possible.</p>
        <a href="#atarier" aria-label="Discover Atarier" className="mx-auto mt-12 grid size-12 place-items-center rounded-full border border-black/30 transition-colors hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:transition-none">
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
