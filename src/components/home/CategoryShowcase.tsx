import { categories, type Category } from "@/categories";
import { tools, route } from "@/registry/tools";

type Theme = {
  cardBg: string;
  cardBorder: string;
  iconBg: string;
  btnBorder: string;
  btnText: string;
  badge?: string;
  illustration: React.ReactNode;
};

const CATEGORY_THEMES: Record<Category, Theme> = {
  "government-exam-tools": {
    cardBg: "bg-gradient-to-br from-rose-50/90 to-pink-50/70",
    cardBorder: "border-rose-200/70",
    iconBg: "bg-rose-500",
    btnBorder: "border-rose-200 hover:border-rose-300",
    btnText: "text-rose-700",
    badge: "Popular",
    illustration: (
      <svg viewBox="0 0 96 80" fill="none" className="w-24 h-20" aria-hidden="true">
        <rect x="10" y="10" width="76" height="58" rx="10" fill="#fff" stroke="#fecdd3" strokeWidth="2" />
        <circle cx="34" cy="34" r="10" fill="#ffe4e6" stroke="#f43f5e" strokeWidth="2" />
        <path d="M22 56c0-6.6 5.4-12 12-12s12 5.4 12 12" fill="#fda4af" />
        <rect x="52" y="26" width="24" height="5" rx="2.5" fill="#fda4af" />
        <rect x="52" y="36" width="20" height="4" rx="2" fill="#fecdd3" />
        <rect x="52" y="45" width="24" height="8" rx="3" fill="#f43f5e" />
      </svg>
    ),
  },
  "pdf-tools": {
    cardBg: "bg-gradient-to-br from-sky-50/90 to-blue-50/70",
    cardBorder: "border-sky-200/70",
    iconBg: "bg-red-500",
    btnBorder: "border-sky-200 hover:border-sky-300",
    btnText: "text-blue-700",
    illustration: (
      <svg viewBox="0 0 96 80" fill="none" className="w-24 h-20" aria-hidden="true">
        <rect x="18" y="8" width="46" height="60" rx="7" fill="#fff" stroke="#bae6fd" strokeWidth="2" />
        <rect x="28" y="14" width="46" height="58" rx="7" fill="#fff" stroke="#93c5fd" strokeWidth="2" />
        <rect x="35" y="34" width="32" height="16" rx="4" fill="#ef4444" />
        <text x="51" y="45" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="bold">PDF</text>
        <path d="M36 22h18M36 58h24" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
  },
  "image-tools": {
    cardBg: "bg-gradient-to-br from-emerald-50/90 to-green-50/70",
    cardBorder: "border-emerald-200/70",
    iconBg: "bg-emerald-500",
    btnBorder: "border-emerald-200 hover:border-emerald-300",
    btnText: "text-emerald-700",
    illustration: (
      <svg viewBox="0 0 96 80" fill="none" className="w-24 h-20" aria-hidden="true">
        <rect x="12" y="18" width="52" height="40" rx="7" fill="#fff" stroke="#a7f3d0" strokeWidth="2" transform="rotate(-5 12 18)" />
        <rect x="26" y="14" width="56" height="44" rx="7" fill="#fff" stroke="#6ee7b7" strokeWidth="2" />
        <circle cx="40" cy="28" r="5" fill="#fbbf24" />
        <path d="M30 52l14-14 10 10 8-7 14 11H30z" fill="#34d399" />
      </svg>
    ),
  },
  "business-tools": {
    cardBg: "bg-gradient-to-br from-indigo-50/90 to-violet-50/70",
    cardBorder: "border-indigo-200/70",
    iconBg: "bg-indigo-600",
    btnBorder: "border-indigo-200 hover:border-indigo-300",
    btnText: "text-indigo-700",
    illustration: (
      <svg viewBox="0 0 96 80" fill="none" className="w-24 h-20" aria-hidden="true">
        <rect x="18" y="10" width="50" height="60" rx="7" fill="#fff" stroke="#c7d2fe" strokeWidth="2" />
        <path d="M26 22h20M26 32h34M26 40h28M26 48h22" stroke="#a5b4fc" strokeWidth="3" strokeLinecap="round" />
        <circle cx="68" cy="54" r="13" fill="#fbbf24" stroke="#fff" strokeWidth="2" />
        <text x="68" y="58" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="bold">₹</text>
      </svg>
    ),
  },
  "student-tools": {
    cardBg: "bg-gradient-to-br from-teal-50/90 to-cyan-50/70",
    cardBorder: "border-teal-200/70",
    iconBg: "bg-teal-600",
    btnBorder: "border-teal-200 hover:border-teal-300",
    btnText: "text-teal-700",
    illustration: (
      <svg viewBox="0 0 96 80" fill="none" className="w-24 h-20" aria-hidden="true">
        <rect x="16" y="42" width="58" height="14" rx="4" fill="#38bdf8" />
        <rect x="20" y="28" width="56" height="14" rx="4" fill="#fb7185" />
        <rect x="14" y="14" width="60" height="14" rx="4" fill="#34d399" />
        <path d="M22 21h24M28 35h22M24 49h28" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
  },
  "calculator-tools": {
    cardBg: "bg-gradient-to-br from-amber-50/90 to-orange-50/70",
    cardBorder: "border-amber-200/70",
    iconBg: "bg-orange-500",
    btnBorder: "border-amber-200 hover:border-amber-300",
    btnText: "text-orange-700",
    illustration: (
      <svg viewBox="0 0 96 80" fill="none" className="w-24 h-20" aria-hidden="true">
        <rect x="24" y="8" width="48" height="64" rx="8" fill="#334155" />
        <rect x="30" y="14" width="36" height="14" rx="3" fill="#bae6fd" />
        <rect x="30" y="34" width="10" height="8" rx="2" fill="#94a3b8" />
        <rect x="43" y="34" width="10" height="8" rx="2" fill="#94a3b8" />
        <rect x="56" y="34" width="10" height="8" rx="2" fill="#f97316" />
        <rect x="30" y="46" width="10" height="8" rx="2" fill="#94a3b8" />
        <rect x="43" y="46" width="10" height="8" rx="2" fill="#94a3b8" />
        <rect x="56" y="46" width="10" height="20" rx="2" fill="#f97316" />
        <rect x="30" y="58" width="23" height="8" rx="2" fill="#94a3b8" />
      </svg>
    ),
  },
  "developer-tools": {
    cardBg: "bg-gradient-to-br from-purple-50/90 to-fuchsia-50/70",
    cardBorder: "border-purple-200/70",
    iconBg: "bg-violet-600",
    btnBorder: "border-purple-200 hover:border-purple-300",
    btnText: "text-violet-700",
    illustration: (
      <svg viewBox="0 0 96 80" fill="none" className="w-24 h-20" aria-hidden="true">
        <rect x="14" y="12" width="68" height="54" rx="8" fill="#1e293b" />
        <circle cx="24" cy="20" r="2.5" fill="#f87171" />
        <circle cx="32" cy="20" r="2.5" fill="#fbbf24" />
        <circle cx="40" cy="20" r="2.5" fill="#34d399" />
        <path d="M26 36l-6 5 6 5M70 36l6 5-6 5M51 32l-6 18" stroke="#a78bfa" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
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
              <div className="mt-4 flex items-center gap-4">
                <div className="shrink-0 hidden sm:block">{theme.illustration}</div>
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
