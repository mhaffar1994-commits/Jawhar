export default function Home() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-[#faf7ee] px-6 py-16 text-center text-[#243e32]">
      <svg aria-hidden="true" viewBox="0 0 100 100" className="mb-8 size-24">
        <path d="M22 92Q39 53 74 23" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <g fill="#617552">
          <path d="M65 32Q68 9 93 5Q86 26 65 32M48 53Q29 31 46 9Q54 24 48 53M32 75Q9 65 7 37Q26 49 32 75" />
          <path d="M52 47Q73 33 95 46Q75 57 52 47M32 74Q58 62 78 79Q53 87 32 74" />
        </g>
        <ellipse cx="54" cy="61" rx="6" ry="9" transform="rotate(58 54 61)" fill="#ad703b" />
      </svg>
      <h1 className="font-serif text-6xl leading-none tracking-tight sm:text-8xl">
        Jawhar <span className="italic">Foundation</span>
      </h1>
      <p className="mt-7 max-w-lg text-balance text-lg leading-relaxed text-[#506052]">
        Promoting the natural fragrances, botanical resources, culture and heritage of the Levant.
      </p>
      <p className="mt-14 border-t border-[#bb9969] pt-5 text-xs font-medium tracking-[0.24em] text-[#885530] uppercase">
        Coming soon
      </p>
    </main>
  );
}
