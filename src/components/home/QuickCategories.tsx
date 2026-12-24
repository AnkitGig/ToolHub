const QUICK_ITEMS = [
  {
    href: "/pdf-tools",
    title: "PDF Tools",
    subtitle: "Merge, Split, Compress, Convert",
    image: "/images/quick/pdf-tools.png",
  },
  {
    href: "/image-tools",
    title: "Image Tools",
    subtitle: "Resize, Compress, Crop, Convert",
    image: "/images/quick/image-tools.png",
  },
  {
    href: "/seo-tools",
    title: "SEO Tools",
    subtitle: "Meta Tags, Audit, Keywords, Sitemap",
    bg: "bg-orange-500",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="w-5 h-5 text-white"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    href: "/calculator-tools",
    title: "Calculators",
    subtitle: "Age, Percentage, Financial, Math",
    image: "/images/quick/calculator-tools.png",
  },
  {
    href: "/developer-tools",
    title: "Developer Tools",
    subtitle: "JSON, Formatter, Base64, Encode",
    image: "/images/quick/developer-tools.png",
  },
  {
    href: "/#categories",
    title: "More Tools",
    subtitle: "Unit Converters, Text, Business",
    image: "/images/quick/more-tools.png",
  },
];

export default function QuickCategories() {
  return (
    <section
      aria-label="Quick categories"
      className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3"
    >
      {QUICK_ITEMS.map((item) => (
        <a
          key={item.title}
          href={item.href}
          className="group bg-white rounded-2xl border border-slate-200/80 px-3.5 py-3 flex items-center gap-3 shadow-xs hover:shadow-md hover:-translate-y-0.5 hover:border-blue-200 transition-all"
        >
          {item.image ? (
            <img
              src={item.image}
              alt={item.title}
              className="w-10 h-10 object-contain shrink-0 group-hover:scale-105 transition-transform select-none"
            />
          ) : (
            <span
              className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform`}
            >
              {item.icon}
            </span>
          )}
          <div className="min-w-0 flex-1">
            <div className="text-sm font-bold text-slate-900 truncate">
              {item.title}
            </div>
            <div className="text-[11px] leading-snug text-slate-500 truncate mt-0.5">
              {item.subtitle}
            </div>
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
