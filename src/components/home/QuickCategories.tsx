const QUICK_ITEMS = [
  {
    href: "/pdf-tools",
    title: "PDF Tools",
    subtitle: "Merge, Split, Compress, Convert",
    bg: "bg-red-500",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-white" stroke="currentColor" strokeWidth="2">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6" />
      </svg>
    ),
  },
  {
    href: "/image-tools",
    title: "Image Tools",
    subtitle: "Resize, Compress, Crop, Convert",
    bg: "bg-emerald-500",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-white" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path d="M21 15l-5-5L5 21" />
      </svg>
    ),
  },
  {
    href: "/seo-tools",
    title: "SEO Tools",
    subtitle: "Meta Tags, Audit, Keywords, Sitemap",
    bg: "bg-orange-500",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-white" stroke="currentColor" strokeWidth="2">
        <circle cx="11" cy="11" r="7" />
        <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    href: "/calculator-tools",
    title: "Calculators",
    subtitle: "Age, Percentage, Financial, Math",
    bg: "bg-[#1d6ef2]",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-white" stroke="currentColor" strokeWidth="2">
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <path d="M8 6h8M8 10h2M14 10h2M8 14h2M14 14h2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    href: "/developer-tools",
    title: "Developer Tools",
    subtitle: "JSON, Formatter, Base64, Encode",
    bg: "bg-violet-600",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-white" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M8 9l-4 3 4 3M16 9l4 3-4 3M13 7l-2 10" />
      </svg>
    ),
  },
  {
    href: "/#categories",
    title: "More Tools",
    subtitle: "Unit Converters, Text, Business",
    bg: "bg-teal-500",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-white" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    ),
  },
];

export default function QuickCategories() {
  return (
    <section
      aria-label="Quick categories"
      className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5"
    >
      {QUICK_ITEMS.map((item) => (
        <a
          key={item.title}
          href={item.href}
          className="group bg-white rounded-2xl border border-slate-200/80 px-4 py-3.5 flex items-start gap-3 shadow-xs hover:shadow-md hover:-translate-y-0.5 hover:border-blue-200 transition-all"
        >
          <span
            className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform mt-0.5`}
          >
            {item.icon}
          </span>
          <div className="min-w-0 flex-1">
            <div className="text-sm font-bold text-slate-900 truncate">
              {item.title}
            </div>
            <div className="text-[11px] leading-snug text-slate-500 line-clamp-2 mt-0.5">
              {item.subtitle}
            </div>
          </div>
        </a>
      ))}
    </section>
  );
}
