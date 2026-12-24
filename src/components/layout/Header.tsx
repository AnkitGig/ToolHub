"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { categories, type Category } from "@/categories";
import { tools, route } from "@/registry/tools";

const PRIMARY_NAV: { label: string; category: Category }[] = [
  { label: "PDF Tools", category: "pdf-tools" },
  { label: "Image Tools", category: "image-tools" },
  { label: "SEO Tools", category: "seo-tools" },
  { label: "Calculators", category: "calculator-tools" },
  { label: "Developer Tools", category: "developer-tools" },
];

const MORE_CATEGORIES: Category[] = [
  "government-exam-tools",
  "business-tools",
  "student-tools",
];

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200/80 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <a href="/" className="flex items-center gap-2.5 shrink-0 group">
          <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#2563eb] to-[#1d4ed8] flex items-center justify-center shadow-sm shadow-blue-500/25 group-hover:scale-105 transition-transform">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="w-5 h-5 text-white"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 7V6a5 5 0 0 1 10 0v1" />
              <rect x="4" y="7" width="16" height="13" rx="3" />
              <path d="M9 13h6" />
            </svg>
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-xl font-extrabold tracking-tight text-slate-900">
              Tools<span className="text-[#1d6ef2]">Hub</span>
            </span>
            <span className="text-[11px] font-medium text-slate-500 mt-0.5">
              All-in-One Online Tools
            </span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-1 text-sm font-medium text-slate-700"
        >
          <a
            href="/"
            className={`px-3.5 py-1.5 rounded-lg transition-colors ${
              pathname === "/"
                ? "bg-[#eaf2ff] text-[#1d6ef2] font-semibold"
                : "hover:bg-slate-100 text-slate-700"
            }`}
          >
            Home
          </a>

          {PRIMARY_NAV.map(({ label, category }) => {
            const catTools = tools.filter((t) => t.category === category);
            const isActive = pathname.startsWith(`/${category}`);
            const isOpen = openDropdown === category;

            return (
              <div
                key={category}
                className="relative"
                onMouseEnter={() => setOpenDropdown(category)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <a
                  href={`/${category}`}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg transition-colors ${
                    isActive
                      ? "bg-[#eaf2ff] text-[#1d6ef2] font-semibold"
                      : "hover:bg-slate-100 text-slate-700"
                  }`}
                >
                  {label}
                  <svg
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="w-4 h-4 text-slate-400"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                      clipRule="evenodd"
                    />
                  </svg>
                </a>

                {isOpen && (
                  <div className="absolute left-0 top-full pt-1.5 w-60 z-50">
                    <div className="bg-white rounded-xl border border-slate-200 shadow-lg p-2">
                      {catTools.map((t) => (
                        <a
                          key={t.slug}
                          href={route(t)}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-slate-700 hover:bg-slate-50 hover:text-[#1d6ef2] transition-colors"
                        >
                          <span aria-hidden="true">{t.icon}</span>
                          <span className="truncate font-medium">{t.name}</span>
                        </a>
                      ))}
                      <div className="border-t border-slate-100 mt-1 pt-1">
                        <a
                          href={`/${category}`}
                          className="block px-3 py-1.5 rounded-lg text-xs font-semibold text-[#1d6ef2] hover:bg-[#eaf2ff] transition-colors"
                        >
                          View all {label} →
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {/* More Tools Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("more")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg hover:bg-slate-100 text-slate-700 transition-colors cursor-pointer"
              aria-expanded={openDropdown === "more"}
            >
              More Tools
              <svg
                viewBox="0 0 20 20"
                fill="currentColor"
                className="w-4 h-4 text-slate-400"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                  clipRule="evenodd"
                />
              </svg>
            </button>

            {openDropdown === "more" && (
              <div className="absolute right-0 top-full pt-1.5 w-64 z-50">
                <div className="bg-white rounded-xl border border-slate-200 shadow-lg p-2">
                  {MORE_CATEGORIES.map((cat) => {
                    const [name, desc] = categories[cat];
                    return (
                      <a
                        key={cat}
                        href={`/${cat}`}
                        className="block px-3 py-2 rounded-lg hover:bg-slate-50 transition-colors"
                      >
                        <div className="text-sm font-semibold text-slate-800">
                          {name}
                        </div>
                        <div className="text-xs text-slate-500 line-clamp-1">
                          {desc}
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Right Utility Actions */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-600">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="w-4 h-4 text-slate-500"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
            </svg>
            English
          </span>
          <a
            href="/#categories"
            className="px-4 py-2 rounded-xl bg-[#1d6ef2] hover:bg-[#1557c7] text-white text-sm font-semibold shadow-sm shadow-blue-500/20 transition-colors"
          >
            All Tools
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="lg:hidden p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="w-5 h-5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            {mobileOpen ? (
              <path d="M6 6l12 12M6 18L18 6" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
          <a
            href="/"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-semibold text-[#1d6ef2] bg-[#eaf2ff]"
          >
            Home
          </a>
          {Object.entries(categories).map(([slug, [name]]) => (
            <a
              key={slug}
              href={`/${slug}`}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              {name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
