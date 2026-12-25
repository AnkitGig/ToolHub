"use client";

import { useMemo, useState } from "react";
import type { Category } from "@/categories";
import { route, tools } from "@/registry/tools";
import type { Tool } from "@/types/tool";

type Props = {
  category: Category;
  title: string;
  description: string;
  breadcrumbs?: React.ReactNode;
};

const ICON_ACCENTS = [
  { bg: "bg-rose-50", text: "text-rose-500", border: "border-rose-100" },
  { bg: "bg-sky-50", text: "text-sky-500", border: "border-sky-100" },
  { bg: "bg-purple-50", text: "text-purple-500", border: "border-purple-100" },
  { bg: "bg-emerald-50", text: "text-emerald-500", border: "border-emerald-100" },
  { bg: "bg-amber-50", text: "text-amber-500", border: "border-amber-100" },
];

const HERO_BULLETS = [
  "100% Free",
  "Secure & Private",
  "Works in Browser",
  "No Software Needed",
];

function ToolCardIcon({ tool, index }: { tool: Tool; index: number }) {
  const accent = ICON_ACCENTS[index % ICON_ACCENTS.length];

  if (tool.slug === "merge-pdf") {
    return (
      <div
        className={`w-14 h-14 rounded-2xl ${accent.bg} border ${accent.border} flex items-center justify-center mb-3.5`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8">
          <rect x="4" y="7" width="12" height="16" rx="2.5" fill="#ef4444" />
          <path d="M7.5 15h5" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
          <rect x="20" y="13" width="12" height="16" rx="2.5" fill="#f87171" />
          <path d="M26 18.5v5M23.5 21h5" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (tool.slug === "split-pdf") {
    return (
      <div
        className={`w-14 h-14 rounded-2xl ${accent.bg} border ${accent.border} flex items-center justify-center mb-3.5`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8">
          <rect x="5" y="8" width="11" height="20" rx="2.5" fill="#a855f7" />
          <rect x="20" y="8" width="11" height="20" rx="2.5" fill="#c084fc" />
          <path
            d="M18 4v28"
            stroke="#7e22ce"
            strokeWidth="2"
            strokeDasharray="3 3"
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`w-14 h-14 rounded-2xl ${accent.bg} border ${accent.border} flex items-center justify-center mb-3.5 text-2xl`}
      aria-hidden="true"
    >
      {tool.icon}
    </div>
  );
}

function CategoryHeroIllustration({ category }: { category: Category }) {
  if (category === "pdf-tools") {
    return (
      <div className="relative w-32 h-36 flex items-center justify-center shrink-0 select-none" aria-hidden="true">
        <div className="absolute inset-2 rounded-full bg-blue-300/35 blur-md" />
        <svg viewBox="0 0 120 130" fill="none" className="relative w-32 h-36 drop-shadow-md">
          <path d="M88 18l8-7M95 28l11-2M92 39l9 5" stroke="#1d6ef2" strokeWidth="3.5" strokeLinecap="round" />
          <g transform="rotate(-8 56 68)">
            <path
              d="M22 20c0-5 4-9 9-9h35l20 20v68c0 5-4 9-9 9H31c-5 0-9-4-9-9V20z"
              fill="url(#pdfCardGrad)"
            />
            <path d="M66 11v14c0 3.3 2.7 6 6 6h14L66 11z" fill="#fca5a5" />
            <path
              d="M54 36c-2 8-8 22-14 27-3 2.5-1 6 3 5 7-2 21-6 27-4 3.5 1.2 4-3 1-5-6-4-13-14-17-23z"
              stroke="#fff"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text
              x="54"
              y="92"
              textAnchor="middle"
              fill="#fff"
              fontSize="20"
              fontWeight="800"
              fontFamily="system-ui, sans-serif"
            >
              PDF
            </text>
          </g>
          <defs>
            <linearGradient id="pdfCardGrad" x1="22" y1="11" x2="86" y2="108" gradientUnits="userSpaceOnUse">
              <stop stopColor="#f43f5e" />
              <stop offset="1" stopColor="#dc2626" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    );
  }

  const isImage = category === "image-tools";
  const gradStart = isImage ? "#10b981" : "#3b82f6";
  const gradEnd = isImage ? "#059669" : "#1d4ed8";
  const foldColor = isImage ? "#6ee7b7" : "#93c5fd";
  const badgeText = isImage ? "IMG" : category.split("-")[0].slice(0, 4).toUpperCase();

  return (
    <div className="relative w-32 h-36 flex items-center justify-center shrink-0 select-none" aria-hidden="true">
      <div className="absolute inset-2 rounded-full bg-blue-300/35 blur-md" />
      <svg viewBox="0 0 120 130" fill="none" className="relative w-32 h-36 drop-shadow-md">
        <path d="M88 18l8-7M95 28l11-2M92 39l9 5" stroke="#1d6ef2" strokeWidth="3.5" strokeLinecap="round" />
        <g transform="rotate(-8 56 68)">
          <path
            d="M22 20c0-5 4-9 9-9h35l20 20v68c0 5-4 9-9 9H31c-5 0-9-4-9-9V20z"
            fill="url(#catCardGrad)"
          />
          <path d="M66 11v14c0 3.3 2.7 6 6 6h14L66 11z" fill={foldColor} />
          {isImage ? (
            <>
              <circle cx="43" cy="48" r="5" fill="#fff" />
              <path d="M33 68l13-13 9 9 9-11 12 15H33z" fill="#fff" opacity="0.92" />
            </>
          ) : (
            <path
              d="M42 46l12-10 12 10v18H42V46z"
              stroke="#fff"
              strokeWidth="3"
              strokeLinejoin="round"
            />
          )}
          <text
            x="54"
            y="94"
            textAnchor="middle"
            fill="#fff"
            fontSize="19"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
          >
            {badgeText}
          </text>
        </g>
        <defs>
          <linearGradient id="catCardGrad" x1="22" y1="11" x2="86" y2="108" gradientUnits="userSpaceOnUse">
            <stop stopColor={gradStart} />
            <stop offset="1" stopColor={gradEnd} />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function LaptopHeroIllustration({ shortLabel }: { shortLabel: string }) {
  return (
    <div className="relative w-56 h-40 shrink-0 select-none" aria-hidden="true">
      <div className="absolute inset-4 rounded-full bg-blue-300/30 blur-xl" />
      <svg viewBox="0 0 240 175" fill="none" className="relative w-full h-full drop-shadow-sm">
        {/* Laptop Screen */}
        <g transform="rotate(6 120 85)">
          <rect x="44" y="22" width="146" height="96" rx="10" fill="#1e293b" />
          <rect x="51" y="29" width="132" height="82" rx="6" fill="#f8fafc" />
          {/* Screen Content: Document Card */}
          <path d="M95 44h28l14 14v40a4 4 0 0 1-4 4H95a4 4 0 0 1-4-4V48a4 4 0 0 1 4-4z" fill="#e2e8f0" />
          <rect x="97" y="64" width="38" height="22" rx="4" fill="#ef4444" />
          <text
            x="116"
            y="79"
            textAnchor="middle"
            fill="#fff"
            fontSize="11"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
          >
            {shortLabel}
          </text>
          {/* Laptop Base */}
          <path d="M26 120h182l-10 14H36l-10-14z" fill="#94a3b8" />
          <rect x="96" y="122" width="42" height="4" rx="2" fill="#cbd5e1" />
        </g>

        {/* Floating Blue Swap Badge */}
        <rect x="18" y="26" width="32" height="32" rx="9" fill="#1d6ef2" />
        <path d="M27 38h14M37 34l4 4-4 4M41 46H27M31 42l-4 4 4 4" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

        {/* Floating Purple Code/Tools Badge */}
        <rect x="184" y="54" width="34" height="34" rx="9" fill="#8b5cf6" />
        <path d="M196 67l-4 4 4 4M206 67l4 4-4 4M202 65l-2 12" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

        {/* Floating Green Download Badge */}
        <rect x="156" y="96" width="34" height="34" rx="9" fill="#10b981" />
        <path d="M173 105v12M168 113l5 5 5-5M166 122h14" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export default function CategoryPageView({
  category,
  title,
  description,
  breadcrumbs,
}: Props) {
  const [query, setQuery] = useState("");

  const categoryTools = useMemo(
    () => tools.filter((t) => t.category === category),
    [category]
  );

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return categoryTools;
    return categoryTools.filter((t) =>
      `${t.name} ${t.description}`.toLowerCase().includes(q)
    );
  }, [categoryTools, query]);

  const titleParts = title.split(" ");
  const firstWord = titleParts[0];
  const restTitle = titleParts.slice(1).join(" ");
  const shortBadge = category === "pdf-tools" ? "PDF" : firstWord.slice(0, 4).toUpperCase();

  const heroSubtitle =
    category === "pdf-tools"
      ? "Edit, convert, compress and manage your PDF files online for free."
      : description;

  return (
    <div className="space-y-8">
      {/* Full-bleed Hero Banner */}
      <section className="relative w-screen left-1/2 -translate-x-1/2 -mt-6 sm:-mt-8 overflow-hidden border-b border-blue-100/80 bg-gradient-to-br from-[#e9f1ff] via-[#f4f7ff] to-[#e4edff] pt-4 pb-7 sm:pt-5 sm:pb-10">
        <div
          className="pointer-events-none absolute -top-16 -left-16 w-64 h-64 rounded-full bg-blue-300/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-20 right-10 w-72 h-72 rounded-full bg-indigo-300/20 blur-3xl"
          aria-hidden="true"
        />

        {breadcrumbs && (
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 mb-2">
            {breadcrumbs}
          </div>
        )}

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row items-center gap-6 lg:gap-8">
          {/* Left Icon Illustration */}
          <div className="hidden md:block">
            <CategoryHeroIllustration category={category} />
          </div>

          {/* Center Copy & Search */}
          <div className="flex-1 min-w-0 text-center lg:text-left space-y-3.5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/90 border border-blue-200/70 text-xs font-bold text-slate-700 shadow-2xs">
              <span className="text-amber-500" aria-hidden="true">⚡</span>
              <span>
                {categoryTools.length} Powerful {title}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
              <span className="text-[#1d6ef2]">{firstWord}</span>
              {restTitle ? ` ${restTitle}` : ""}
            </h1>

            <p className="text-sm sm:text-base text-slate-700 font-medium max-w-xl mx-auto lg:mx-0">
              {heroSubtitle}
            </p>

            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              Fast &bull; Secure &bull; No Installation Required
            </p>

            {/* Search Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const el = document.getElementById("category-tools-grid");
                el?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="flex items-center bg-white rounded-2xl border border-slate-200/90 shadow-md shadow-blue-900/5 p-1.5 max-w-xl mx-auto lg:mx-0 focus-within:border-[#1d6ef2] focus-within:ring-4 focus-within:ring-blue-500/10 transition-all"
            >
              <span className="pl-3 pr-2 text-slate-400" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
                </svg>
              </span>
              <input
                type="search"
                aria-label={`Search ${title}`}
                placeholder={`Search ${title.toLowerCase()}... (e.g. ${categoryTools[0]?.name ?? "merge"})`}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="!border-0 !shadow-none !ring-0 !p-2 text-sm text-slate-800 placeholder:text-slate-400 bg-transparent flex-1 min-w-0"
              />
              <button
                type="submit"
                className="px-3.5 sm:px-5 py-2.5 rounded-xl bg-[#1d6ef2] hover:bg-[#1557c7] text-white text-xs sm:text-sm font-semibold shadow-sm shadow-blue-500/20 transition-colors shrink-0 cursor-pointer"
              >
                Search
              </button>
            </form>
          </div>

          {/* Right Checklist + Laptop Illustration */}
          <div className="hidden xl:flex items-center gap-5 shrink-0">
            <ul className="space-y-2.5 text-sm font-semibold text-slate-700">
              {HERO_BULLETS.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span
                    className="w-5 h-5 rounded-full bg-[#1d6ef2] text-white flex items-center justify-center text-xs shrink-0"
                    aria-hidden="true"
                  >
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <LaptopHeroIllustration shortLabel={shortBadge} />
          </div>
        </div>
      </section>

      {/* Main Grid + Right Sidebar */}
      <div id="category-tools-grid" className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left: Tools Grid */}
        <section className="lg:col-span-9 min-w-0 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="w-1 h-6 rounded-full bg-[#1d6ef2]" aria-hidden="true" />
              <h2 className="!m-0 text-xl sm:text-2xl font-extrabold text-slate-900">
                Our Popular {title}
              </h2>
            </div>

            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="text-sm font-semibold text-[#1d6ef2] hover:underline cursor-pointer"
              >
                Show All {title} →
              </button>
            ) : (
              <a
                href="#faq"
                className="text-sm font-semibold text-[#1d6ef2] hover:underline inline-flex items-center gap-1"
              >
                View {title} Guides <span aria-hidden="true">→</span>
              </a>
            )}
          </div>

          {filteredTools.length > 0 ? (
            <ul className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
              {filteredTools.map((t, idx) => (
                <li key={t.slug}>
                  <a
                    href={route(t)}
                    className="group bg-white rounded-2xl border border-slate-200/90 p-5 h-full flex flex-col items-center text-center shadow-xs hover:shadow-md hover:border-blue-200 transition-all"
                  >
                    <ToolCardIcon tool={t} index={idx} />
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-[#1d6ef2] transition-colors">
                      {t.name}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed mt-1.5 mb-4 flex-1">
                      {t.description}
                    </p>
                    <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#1d6ef2] group-hover:bg-[#1557c7] text-white text-xs font-semibold shadow-xs shadow-blue-500/20 transition-colors">
                      Use Tool <span aria-hidden="true">→</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
              <p className="text-sm text-slate-600">
                No tools matched &ldquo;{query}&rdquo;.{" "}
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="text-[#1d6ef2] font-semibold underline cursor-pointer"
                >
                  Clear search
                </button>
              </p>
            </div>
          )}
        </section>

        {/* Right Sidebar */}
        <aside className="lg:col-span-3 min-w-0 space-y-4">
          {/* Most Popular List */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-xs">
            <h3 className="flex items-center gap-2 text-sm font-extrabold text-slate-900 mb-3">
              <span aria-hidden="true">🏆</span>
              <span>Most Popular {title}</span>
            </h3>
            <ol className="space-y-2.5">
              {categoryTools.slice(0, 5).map((t, idx) => (
                <li key={t.slug}>
                  <a
                    href={route(t)}
                    className="flex items-center gap-2.5 text-sm font-medium text-slate-700 hover:text-[#1d6ef2] transition-colors group"
                  >
                    <span className="w-6 h-6 rounded-full bg-[#eaf2ff] text-[#1d6ef2] text-xs font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <span className="truncate group-hover:underline">{t.name}</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>

          {/* Privacy Card */}
          <div className="rounded-2xl border border-blue-200/70 bg-gradient-to-br from-[#eaf2ff] to-[#f4f8ff] p-4 space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-[#1d6ef2] text-white flex items-center justify-center shrink-0" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" stroke="currentColor" strokeWidth="2.2">
                  <path d="M12 2l7 4v6c0 5-3.5 9-7 10-3.5-1-7-5-7-10V6l7-4z" />
                  <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <h3 className="text-sm font-extrabold text-slate-900">
                Your Privacy Matters
              </h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              All processing happens in your browser. Your files are never uploaded or stored permanently.
            </p>
          </div>

          {/* Get More Done Card */}
          <div className="rounded-2xl border border-emerald-200/70 bg-gradient-to-br from-[#ecfdf5] to-[#f3fdf8] p-4 space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 text-base" aria-hidden="true">
                🚀
              </span>
              <h3 className="text-sm font-extrabold text-slate-900">
                Get More Done
              </h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Save time with our powerful {title.toLowerCase()} &mdash; completely free!
            </p>
          </div>
        </aside>
      </div>

      {/* Bottom Help & Feature Highlights Banner */}
      <section className="rounded-2xl border border-slate-200/90 bg-gradient-to-r from-[#eef2ff] via-[#f8fafc] to-white p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <div className="w-16 h-16 rounded-2xl bg-white border border-blue-100 shadow-xs flex items-center justify-center shrink-0 text-2xl" aria-hidden="true">
              📄
            </div>
            <div className="space-y-1">
              <h2 className="!m-0 text-lg sm:text-xl font-extrabold text-slate-900">
                Need Help?
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Check our detailed guides and FAQs for step-by-step instructions.
              </p>
              <div className="pt-1">
                <a
                  href="#faq"
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white border border-blue-300 text-[#1d6ef2] hover:bg-[#eaf2ff] text-xs font-bold transition-colors"
                >
                  View {firstWord} Guides <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 lg:border-l lg:border-slate-200 lg:pl-8 w-full lg:w-auto">
            <div className="flex flex-col items-center text-center gap-1.5">
              <span className="text-amber-500 text-xl" aria-hidden="true">⚡</span>
              <span className="text-xs font-bold text-slate-700 leading-tight">
                Lightning Fast
              </span>
            </div>
            <div className="flex flex-col items-center text-center gap-1.5">
              <span className="text-emerald-500 text-xl" aria-hidden="true">🛡️</span>
              <span className="text-xs font-bold text-slate-700 leading-tight">
                100% Secure
              </span>
            </div>
            <div className="flex flex-col items-center text-center gap-1.5">
              <span className="text-amber-400 text-xl" aria-hidden="true">😊</span>
              <span className="text-xs font-bold text-slate-700 leading-tight">
                Easy to Use
              </span>
            </div>
            <div className="flex flex-col items-center text-center gap-1.5">
              <span className="text-[#1d6ef2] text-xl font-bold" aria-hidden="true">∞</span>
              <span className="text-xs font-bold text-slate-700 leading-tight">
                Unlimited Usage
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
