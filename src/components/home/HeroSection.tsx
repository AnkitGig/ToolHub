"use client";

import { useState, useMemo } from "react";
import { tools, route } from "@/registry/tools";

const POPULAR_CHIPS = [
  { label: "Merge PDF", href: "/pdf-tools/merge-pdf" },
  { label: "Compress Image", href: "/image-tools/image-compressor" },
  { label: "JSON Formatter", href: "/developer-tools/json-formatter" },
  { label: "Calculator", href: "/calculator-tools/age-calculator" },
];

export default function HeroSection() {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return tools
      .filter((t) =>
        `${t.name} ${t.description} ${t.category}`.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [query]);

  return (
    <section className="relative px-2 sm:px-4 py-6 sm:py-10">
      {/* Subtle grid pattern on right side */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-3/5 opacity-[0.35] [background-image:linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] [background-size:36px_36px] [mask-image:radial-gradient(ellipse_at_55%_50%,black_15%,transparent_68%)]"
        aria-hidden="true"
      />
      {/* Decorative soft background blobs */}
      <div
        className="pointer-events-none absolute -top-20 -right-16 w-80 h-80 rounded-full bg-purple-200/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-1/4 w-72 h-72 rounded-full bg-blue-200/30 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative grid lg:grid-cols-12 gap-6 items-center">
        {/* Left Column: Copy + Search */}
        <div className="lg:col-span-6 space-y-5">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#eaf2ff] border border-blue-200/70 text-xs sm:text-sm font-semibold text-slate-700">
            <span aria-hidden="true" className="text-amber-500">⚡</span>
            <span>100% Free &amp; Private Browser Tools</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
            Your All-in-One <br className="hidden sm:inline" />
            <span className="text-[#1d6ef2]">Online Tools</span> Platform
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed">
            Fast, secure, and easy-to-use tools for PDF, images, SEO,
            calculators, and developers &mdash; right in your browser with zero
            installation.
          </p>

          {/* Search Bar */}
          <div className="relative max-w-xl pt-1">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (results[0]) {
                  window.location.href = route(results[0]);
                }
              }}
              className="flex items-center bg-white rounded-2xl border border-slate-200 shadow-md shadow-blue-900/5 p-1.5 focus-within:border-[#1d6ef2] focus-within:ring-4 focus-within:ring-blue-500/10 transition-all"
            >
              <span className="pl-3 pr-2 text-slate-400" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-5 h-5"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
                </svg>
              </span>
              <input
                type="search"
                aria-label="Search for tools"
                placeholder="Search 100+ tools... (e.g. Merge PDF, Image resize)"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setTimeout(() => setFocused(false), 180)}
                className="!border-0 !shadow-none !ring-0 !p-2 text-sm sm:text-base text-slate-800 placeholder:text-slate-400 bg-transparent flex-1 min-w-0"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#1d6ef2] hover:bg-[#1557c7] text-white text-sm font-semibold shadow-sm shadow-blue-500/20 transition-colors shrink-0 cursor-pointer"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-4 h-4"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
                </svg>
                Search
              </button>
            </form>

            {/* Live Search Results Dropdown */}
            {focused && query.trim().length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl border border-slate-200 shadow-xl p-2 z-40">
                {results.length > 0 ? (
                  <ul className="divide-y divide-slate-100">
                    {results.map((t) => (
                      <li key={t.slug}>
                        <a
                          href={route(t)}
                          className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#eaf2ff]/60 transition-colors"
                        >
                          <span className="text-2xl shrink-0" aria-hidden="true">
                            {t.icon}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="text-sm font-semibold text-slate-900 truncate">
                              {t.name}
                            </div>
                            <div className="text-xs text-slate-500 truncate">
                              {t.description}
                            </div>
                          </div>
                          <span className="text-xs font-semibold text-[#1d6ef2] shrink-0">
                            Open →
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="px-3 py-3 text-sm text-slate-500 text-center">
                    No matching tools found for &ldquo;{query}&rdquo;.
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Popular Chips */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-medium text-slate-500">Popular:</span>
            {POPULAR_CHIPS.map((chip) => (
              <a
                key={chip.label}
                href={chip.href}
                className="px-3 py-1 rounded-full bg-white border border-slate-200/90 text-slate-700 font-medium hover:border-blue-300 hover:text-[#1d6ef2] transition-colors shadow-2xs"
              >
                {chip.label}
              </a>
            ))}
          </div>

          {/* Feature Highlights */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs sm:text-sm font-medium text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-slate-500" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" strokeLinejoin="round" />
              </svg>
              Instant Processing
            </span>
            <span className="inline-flex items-center gap-1.5">
              <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-slate-500" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <rect x="5" y="11" width="14" height="10" rx="2" />
                <path d="M8 11V7a4 4 0 0 1 8 0v4" />
              </svg>
              100% Private &amp; Secure
            </span>
            <span className="inline-flex items-center gap-1.5">
              <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-slate-500" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8M12 2v20M2 7h20v5H2z" />
              </svg>
              Completely Free
            </span>
          </div>
        </div>

        {/* Right Column: Laptop Illustration + Callout */}
        <div className="lg:col-span-6 relative flex items-center justify-center pt-4 lg:pt-0">
          {/* Unified single-silhouette pastel blue backdrop (no overlap seams) */}
          <svg
            viewBox="0 0 800 500"
            fill="none"
            className="pointer-events-none absolute -top-12 -bottom-10 -left-8 -right-4 sm:-right-8 lg:-right-28 xl:-right-40 w-[calc(100%+3rem)] sm:w-[calc(100%+4rem)] lg:w-[calc(100%+9rem)] xl:w-[calc(100%+12rem)] h-[calc(100%+5.5rem)] z-0 select-none opacity-80"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="heroUnifiedBlue" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#dbeafe" />
                <stop offset="60%" stopColor="#e0ecff" />
                <stop offset="100%" stopColor="#d2e4ff" />
              </linearGradient>
              <linearGradient id="heroCornerWave" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#dbeafe" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#bfdbfe" stopOpacity="0.85" />
              </linearGradient>
            </defs>
            {/* Single continuous organic silhouette behind laptop & plant, extending to right edge */}
            <path
              d="M800 105C735 95 660 112 605 148C565 72 480 28 380 34C280 40 205 102 182 184C135 168 78 182 54 226C28 274 44 338 96 364C136 384 184 378 220 356C275 405 365 424 460 410C530 400 590 368 640 345C695 320 755 325 800 342V105Z"
              fill="url(#heroUnifiedBlue)"
            />
            {/* Soft bottom-right corner wave */}
            <path
              d="M800 375C720 370 650 395 610 440C585 468 575 490 570 500H800V375Z"
              fill="url(#heroCornerWave)"
            />
          </svg>

          {/* Blue 3-stroke burst accent at top-left of laptop */}
          <svg
            viewBox="0 0 48 48"
            fill="none"
            className="pointer-events-none absolute top-[12%] left-[3%] sm:left-[5%] w-9 h-9 sm:w-11 sm:h-11 text-[#1d6ef2] z-20 select-none"
            aria-hidden="true"
          >
            <path
              d="M28 8L31 19"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M11 17L21 24"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M7 33L18 32"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>

          {/* Playful Callout */}
          <div className="hidden sm:flex flex-col items-end absolute -top-2 right-0 z-20 select-none">
            <span className="text-sm font-bold italic text-slate-700 leading-tight text-right rotate-[-4deg]">
              Work Smarter,
              <br />
              Not Harder!
            </span>
            <svg
              viewBox="0 0 48 36"
              fill="none"
              className="w-10 h-8 text-slate-700 mr-4 mt-1"
              aria-hidden="true"
            >
              <path
                d="M40 4C36 18 22 25 8 24"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M14 19L7 24l7 5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Laptop Illustration */}
          <div className="relative z-10 w-full max-w-[640px]">
            <img
              src="/images/hero-laptop.jpg"
              alt="ToolsHub online tools platform preview"
              className="w-full h-auto object-contain lg:scale-115 mix-blend-multiply select-none"
            />
          </div>

          {/* Small potted plant to the right of the laptop */}
          <svg
            viewBox="0 0 140 190"
            fill="none"
            className="pointer-events-none hidden sm:block absolute bottom-[7%] -right-2 lg:-right-5 w-24 sm:w-28 lg:w-32 h-auto z-20 select-none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="potBody" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#f8fafc" />
                <stop offset="65%" stopColor="#e2e8f0" />
                <stop offset="100%" stopColor="#cbd5e1" />
              </linearGradient>
              <linearGradient id="leafDark" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#22c55e" />
                <stop offset="100%" stopColor="#15803d" />
              </linearGradient>
              <linearGradient id="leafMid" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4ade80" />
                <stop offset="100%" stopColor="#16a34a" />
              </linearGradient>
              <radialGradient id="potShadow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#64748b" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#64748b" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Ground shadow */}
            <ellipse cx="70" cy="176" rx="44" ry="9" fill="url(#potShadow)" />

            {/* Back leaves */}
            <path
              d="M68 112C54 84 42 52 52 24C64 46 74 78 72 112Z"
              fill="url(#leafDark)"
            />
            <path
              d="M74 114C86 80 106 50 122 36C116 68 96 96 78 114Z"
              fill="url(#leafDark)"
            />
            <path
              d="M64 115C44 92 18 76 12 52C34 58 54 80 68 112Z"
              fill="#16a34a"
            />

            {/* Front leaves */}
            <path
              d="M70 116C66 80 72 42 86 16C90 48 84 84 74 116Z"
              fill="url(#leafMid)"
            />
            <path
              d="M66 116C52 96 34 86 24 78C44 78 60 94 70 116Z"
              fill="url(#leafMid)"
            />
            <path
              d="M75 116C90 96 110 86 126 78C108 80 90 96 78 116Z"
              fill="#22c55e"
            />

            {/* Leaf midribs */}
            <path d="M53 32C58 60 65 86 69 110" stroke="#86efac" strokeWidth="1.2" strokeOpacity="0.6" strokeLinecap="round" />
            <path d="M85 24C80 56 76 86 73 112" stroke="#bbf7d0" strokeWidth="1.2" strokeOpacity="0.7" strokeLinecap="round" />
            <path d="M118 42C102 68 88 90 77 112" stroke="#86efac" strokeWidth="1.2" strokeOpacity="0.55" strokeLinecap="round" />

            {/* Soil */}
            <ellipse cx="70" cy="115" rx="28" ry="6" fill="#475569" />

            {/* White ceramic pot */}
            <path
              d="M40 115H100L93 166C92 172 84 176 70 176C56 176 48 172 47 166L40 115Z"
              fill="url(#potBody)"
            />
            {/* Pot rim highlight */}
            <ellipse cx="70" cy="115" rx="30" ry="6.5" fill="none" stroke="#f1f5f9" strokeWidth="2.5" />
          </svg>
        </div>
      </div>
    </section>
  );
}
