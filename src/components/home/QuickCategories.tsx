const QUICK_ITEMS = [
  {
    href: "/pdf-tools",
    title: "PDF Tools",
    subtitle: "Merge, Split...",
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
    subtitle: "Resize, Compress...",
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
    subtitle: "Meta Tags, Analyze...",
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
    subtitle: "Age, Percentage...",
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
    subtitle: "JSON, Format...",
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
    subtitle: "Exam, Business...",
    bg: "bg-green-500",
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
    <section aria-label="Quick categories" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
      {QUICK_ITEMS.map((item) => (
        <a
          key={item.title}
          href={item.href}
          className="group bg-white rounded-2xl border border-slate-200/90 px-3.5 py-3 flex items-center gap-3 shadow-xs hover:shadow-md hover:border-blue-200 transition-all"
        >
          <span
            className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform`}
          >
            {item.icon}
          </span>
          <div className="min-w-0 flex-1">
            <div className="text-sm font-bold text-slate-900 truncate">
              {item.title}
            </div>
            <div className="text-xs text-slate-500 truncate">{item.subtitle}</div>
          </div>
          <svg
            viewBox="0 0 20 20"
            fill="currentColor"
            className="w-4 h-4 text-slate-400 group-hover:text-[#1d6ef2] group-hover:translate-x-0.5 transition-all shrink-0"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
              clipRule="evenodd"
            />
          </svg>
        </a>
      ))}
    </section>
  );
}
