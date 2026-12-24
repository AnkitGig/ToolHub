"use client";

import { useState, useMemo } from "react";
import { tools, route } from "@/registry/tools";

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
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#eef4ff] via-[#f4f7ff] to-[#e9f0ff] border border-blue-100/80 px-5 sm:px-10 py-8 sm:py-12 shadow-sm">
      {/* Decorative background blobs */}
      <div
        className="pointer-events-none absolute -top-20 -right-20 w-80 h-80 rounded-full bg-blue-200/35 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-1/3 w-72 h-72 rounded-full bg-emerald-200/25 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative grid lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Copy + Search */}
        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-blue-100 shadow-xs text-xs sm:text-sm font-semibold text-slate-700">
            <span aria-hidden="true" className="text-amber-500">⚡</span>
            <span>Free &amp; Private Browser Tools</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
            Your All-in-One <br className="hidden sm:inline" />
            <span className="text-[#1d6ef2]">Online Tools</span> Platform
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-xl">
            PDF, Image, SEO, Calculator, and more &ndash; all in one place.
          </p>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-slate-600">
            <span>Fast</span>
            <span className="text-blue-400">&bull;</span>
            <span>Secure</span>
            <span className="text-blue-400">&bull;</span>
            <span>Free</span>
          </div>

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
                placeholder="Search for tools... (e.g. Merge PDF, Image resize)"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setTimeout(() => setFocused(false), 180)}
                className="!border-0 !shadow-none !ring-0 !p-2 text-sm sm:text-base text-slate-800 placeholder:text-slate-400 bg-transparent flex-1 min-w-0"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-[#1d6ef2] hover:bg-[#1557c7] text-white text-sm font-semibold transition-colors shrink-0 cursor-pointer"
              >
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
        </div>

        {/* Right Column: Laptop Illustration + Callout */}
        <div className="lg:col-span-5 relative flex items-center justify-center pt-4 lg:pt-0">
          {/* Playful Callout */}
          <div className="hidden sm:flex flex-col items-end absolute -top-2 right-0 z-10 select-none">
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

          {/* Laptop Frame */}
          <div className="relative w-full max-w-[360px]">
            {/* Screen */}
            <div className="rounded-t-2xl bg-slate-900 p-2.5 shadow-2xl border border-slate-700/80">
              <div className="rounded-xl bg-gradient-to-br from-slate-50 to-blue-50/70 p-4 grid grid-cols-3 gap-2.5">
                {/* Tile 1: PDF */}
                <a
                  href="/pdf-tools"
                  className="aspect-square rounded-xl bg-gradient-to-br from-rose-500 to-red-600 text-white flex flex-col items-center justify-center gap-1 shadow-sm hover:scale-105 transition-transform"
                >
                  <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor" strokeWidth="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <path d="M14 2v6h6" />
                  </svg>
                  <span className="text-[10px] font-bold tracking-wide">PDF</span>
                </a>

                {/* Tile 2: Image */}
                <a
                  href="/image-tools"
                  className="aspect-square rounded-xl bg-gradient-to-br from-emerald-400 to-green-600 text-white flex flex-col items-center justify-center gap-1 shadow-sm hover:scale-105 transition-transform"
                >
                  <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="3" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <path d="M21 15l-5-5L5 21" />
                  </svg>
                  <span className="text-[10px] font-bold tracking-wide">IMAGE</span>
                </a>

                {/* Tile 3: SEO */}
                <a
                  href="/seo-tools"
                  className="aspect-square rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 text-white flex flex-col items-center justify-center gap-1 shadow-sm hover:scale-105 transition-transform"
                >
                  <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="7" />
                    <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
                  </svg>
                  <span className="text-[10px] font-bold tracking-wide">SEO</span>
                </a>

                {/* Tile 4: Calc */}
                <a
                  href="/calculator-tools"
                  className="aspect-square rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-white flex flex-col items-center justify-center gap-1 shadow-sm hover:scale-105 transition-transform"
                >
                  <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor" strokeWidth="2">
                    <rect x="4" y="2" width="16" height="20" rx="2" />
                    <path d="M8 6h8M8 10h2M14 10h2M8 14h2M14 14h2M8 18h2M14 18h2" strokeLinecap="round" />
                  </svg>
                  <span className="text-[10px] font-bold tracking-wide">CALC</span>
                </a>

                {/* Tile 5: Dev */}
                <a
                  href="/developer-tools"
                  className="aspect-square rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 text-white flex flex-col items-center justify-center gap-1 shadow-sm hover:scale-105 transition-transform"
                >
                  <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M8 9l-4 3 4 3M16 9l4 3-4 3M13 7l-2 10" />
                  </svg>
                  <span className="text-[10px] font-bold tracking-wide">CODE</span>
                </a>

                {/* Tile 6: More */}
                <a
                  href="/#categories"
                  className="aspect-square rounded-xl bg-gradient-to-br from-lime-500 to-emerald-600 text-white flex flex-col items-center justify-center gap-1 shadow-sm hover:scale-105 transition-transform"
                >
                  <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="7" height="7" rx="1.5" />
                    <rect x="14" y="3" width="7" height="7" rx="1.5" />
                    <rect x="3" y="14" width="7" height="7" rx="1.5" />
                    <rect x="14" y="14" width="7" height="7" rx="1.5" />
                  </svg>
                  <span className="text-[10px] font-bold tracking-wide">MORE</span>
                </a>
              </div>
            </div>
            {/* Laptop Base */}
            <div className="h-3.5 bg-gradient-to-b from-slate-300 to-slate-400 rounded-b-xl mx-[-10px] shadow-md flex items-center justify-center">
              <div className="w-14 h-1 rounded-full bg-slate-500/40" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
