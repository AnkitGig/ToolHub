import { categories, type Category } from "@/categories";
import { tools, route } from "@/registry/tools";

type Theme = {
  cardBg: string;
  cardBorder: string;
  iconBg: string;
  btnBorder: string;
  btnText: string;
  badge?: string;
  image?: string;
  illustration?: React.ReactNode;
};

const CATEGORY_THEMES: Record<Category, Theme> = {
  "government-exam-tools": {
    cardBg: "bg-gradient-to-br from-rose-50/90 to-pink-50/70",
    cardBorder: "border-rose-200/70",
    iconBg: "bg-rose-500",
    btnBorder: "border-rose-200 hover:border-rose-300",
    btnText: "text-rose-700",
    badge: "Popular",
    image: "/images/categories/government-exam-tools.jpg",
  },
  "pdf-tools": {
    cardBg: "bg-gradient-to-br from-sky-50/90 to-blue-50/70",
    cardBorder: "border-sky-200/70",
    iconBg: "bg-red-500",
    btnBorder: "border-sky-200 hover:border-sky-300",
    btnText: "text-blue-700",
    image: "/images/categories/pdf-tools.jpg",
  },
  "image-tools": {
    cardBg: "bg-gradient-to-br from-emerald-50/90 to-green-50/70",
    cardBorder: "border-emerald-200/70",
    iconBg: "bg-emerald-500",
    btnBorder: "border-emerald-200 hover:border-emerald-300",
    btnText: "text-emerald-700",
    image: "/images/categories/image-tools.jpg",
  },
  "business-tools": {
    cardBg: "bg-gradient-to-br from-indigo-50/90 to-violet-50/70",
    cardBorder: "border-indigo-200/70",
    iconBg: "bg-indigo-600",
    btnBorder: "border-indigo-200 hover:border-indigo-300",
    btnText: "text-indigo-700",
    image: "/images/categories/business-tools.jpg",
  },
  "student-tools": {
    cardBg: "bg-gradient-to-br from-teal-50/90 to-cyan-50/70",
    cardBorder: "border-teal-200/70",
    iconBg: "bg-teal-600",
    btnBorder: "border-teal-200 hover:border-teal-300",
    btnText: "text-teal-700",
    image: "/images/categories/student-tools.jpg",
  },
  "calculator-tools": {
    cardBg: "bg-gradient-to-br from-amber-50/90 to-orange-50/70",
    cardBorder: "border-amber-200/70",
    iconBg: "bg-orange-500",
    btnBorder: "border-amber-200 hover:border-amber-300",
    btnText: "text-orange-700",
    image: "/images/categories/calculator-tools.jpg",
  },
  "developer-tools": {
    cardBg: "bg-gradient-to-br from-purple-50/90 to-fuchsia-50/70",
    cardBorder: "border-purple-200/70",
    iconBg: "bg-violet-600",
    btnBorder: "border-purple-200 hover:border-purple-300",
    btnText: "text-violet-700",
    image: "/images/categories/developer-tools.jpg",
  },
  "seo-tools": {
    cardBg: "bg-gradient-to-br from-orange-50/90 to-yellow-50/70",
    cardBorder: "border-orange-200/70",
    iconBg: "bg-amber-500",
    btnBorder: "border-orange-200 hover:border-orange-300",
    btnText: "text-amber-700",
    illustration: (
      <svg viewBox="0 0 96 80" fill="none" className="w-24 h-20" aria-hidden="true">
        <rect x="14" y="14" width="68" height="50" rx="8" fill="#fff" stroke="#fed7aa" strokeWidth="2" />
        <path d="M24 50l14-14 10 8 16-18" stroke="#f97316" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="64" cy="26" r="4" fill="#fb923c" />
        <path d="M24 26h18M24 33h12" stroke="#fdba74" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
  },
};

const DISPLAY_ORDER: Category[] = [
  "government-exam-tools",
  "pdf-tools",
  "image-tools",
  "business-tools",
  "student-tools",
  "calculator-tools",
  "developer-tools",
  "seo-tools",
];

export default function CategoryShowcase() {
  return (
    <section id="categories" aria-label="Tool categories" className="space-y-4">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="!mt-0 !mb-1 text-2xl font-extrabold text-slate-900">
            Explore Tools by Category
          </h2>
          <p className="text-sm text-slate-600">
            Pick a category below to open the exact tool you need.
          </p>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {DISPLAY_ORDER.map((cat) => {
          const [title, description] = categories[cat];
          const theme = CATEGORY_THEMES[cat];
          const catTools = tools.filter((t) => t.category === cat);

          return (
            <article
              key={cat}
              className={`relative rounded-2xl border ${theme.cardBorder} ${theme.cardBg} p-5 flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow`}
            >
              {/* Card Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span
                    className={`w-10 h-10 rounded-xl ${theme.iconBg} text-white flex items-center justify-center shrink-0 shadow-xs text-lg`}
                    aria-hidden="true"
                  >
                    {catTools[0]?.icon ?? "🛠️"}
                  </span>
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900 leading-snug">
                      {title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-0.5 line-clamp-1">
                      {description}
                    </p>
                  </div>
                </div>
                {theme.badge && (
                  <span className="px-2.5 py-0.5 rounded-full bg-rose-500 text-white text-[11px] font-bold shrink-0">
                    {theme.badge}
                  </span>
                )}
              </div>

              {/* Card Body: Illustration + Tool Checklist */}
              <div className="mt-4 flex items-center gap-3">
                <div className="shrink-0 w-32 h-32 sm:w-40 sm:h-40 flex items-center justify-center overflow-hidden rounded-xl">
                  {theme.image ? (
                    <img
                      src={theme.image}
                      alt={title}
                      loading="lazy"
                      className="w-full h-full object-contain scale-125 mix-blend-multiply select-none"
                    />
                  ) : (
                    theme.illustration
                  )}
                </div>
                <ul className="space-y-2 flex-1 min-w-0">
                  {catTools.slice(0, 3).map((t) => (
                    <li key={t.slug}>
                      <a
                        href={route(t)}
                        className="flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-[#1d6ef2] transition-colors group"
                      >
                        <span
                          className="w-4 h-4 rounded-full bg-blue-100 text-[#1d6ef2] flex items-center justify-center shrink-0 text-[10px] font-bold"
                          aria-hidden="true"
                        >
                          ✓
                        </span>
                        <span className="truncate group-hover:underline">
                          {t.name}
                        </span>
                      </a>
                    </li>
                  ))}
                  {catTools.length < 3 && (
                    <li className="flex items-center gap-2 text-xs text-slate-500">
                      <span
                        className="w-4 h-4 rounded-full bg-slate-200/70 text-slate-500 flex items-center justify-center shrink-0 text-[10px]"
                        aria-hidden="true"
                      >
                        +
                      </span>
                      <span>More tools coming soon</span>
                    </li>
                  )}
                </ul>
              </div>

              {/* Card Footer Button */}
              <div className="mt-4 flex justify-end">
                <a
                  href={`/${cat}`}
                  className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white border ${theme.btnBorder} ${theme.btnText} text-xs font-bold shadow-2xs hover:shadow-xs transition-all`}
                >
                  View All Tools <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
