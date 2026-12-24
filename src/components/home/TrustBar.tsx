const TRUST_ITEMS = [
  {
    title: "100% Free",
    subtitle: "No hidden charges",
    color: "bg-blue-100 text-blue-600",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="2">
        <path d="M12 2l7 4v6c0 5-3.5 9-7 10-3.5-1-7-5-7-10V6l7-4z" />
        <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Super Fast",
    subtitle: "Get results instantly",
    color: "bg-amber-100 text-amber-600",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="2">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Your Privacy First",
    subtitle: "No file stored on server",
    color: "bg-yellow-100 text-yellow-600",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="2">
        <rect x="5" y="11" width="14" height="10" rx="2" />
        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
      </svg>
    ),
  },
  {
    title: "Access Anywhere",
    subtitle: "Works on all devices",
    color: "bg-sky-100 text-sky-600",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="9" />
        <path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
      </svg>
    ),
  },
  {
    title: "No Sign-up Needed",
    subtitle: "Start using immediately",
    color: "bg-emerald-100 text-emerald-600",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="2">
        <path d="M12 2l2.9 6.2L22 9.2l-5 4.9 1.2 6.9L12 17.8 5.8 21l1.2-6.9-5-4.9 7.1-1L12 2z" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function TrustBar() {
  return (
    <section
      aria-label="Why choose ToolsHub"
      className="bg-white rounded-2xl border border-slate-200/90 shadow-xs px-4 py-4"
    >
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {TRUST_ITEMS.map((item) => (
          <div key={item.title} className="flex items-center gap-3">
            <span
              className={`w-10 h-10 rounded-xl ${item.color} flex items-center justify-center shrink-0`}
              aria-hidden="true"
            >
              {item.icon}
            </span>
            <div className="min-w-0">
              <div className="text-sm font-bold text-slate-900 leading-tight">
                {item.title}
              </div>
              <div className="text-xs text-slate-500 truncate mt-0.5">
                {item.subtitle}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
