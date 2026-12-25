import { notFound } from "next/navigation";
import Runner from "@/components/tools/ToolRunner";
import { categories } from "@/categories";
import { content } from "@/registry/content";
import { tools, route } from "@/registry/tools";
import { meta, Crumbs, Faq, Ld, SITE } from "@/lib/seo";

type P = { params: Promise<{ category: string; tool: string }> };

export const dynamicParams = false;

export const generateStaticParams = () =>
  tools.map((t) => ({ category: t.category, tool: t.slug }));

const find = async (p: P["params"]) => {
  const { category, tool } = await p;
  return tools.find((t) => t.category === category && t.slug === tool) ?? notFound();
};

export async function generateMetadata({ params }: P) {
  const t = await find(params);
  return meta(`${t.name} online | ToolsHub`, t.description, route(t));
}

function ImageCompressorHeroGraphic() {
  return (
    <div className="relative flex items-center justify-center gap-2 sm:gap-3 select-none py-2 max-w-full" aria-hidden="true">
      <div className="pointer-events-none absolute -inset-4 rounded-full bg-blue-200/40 blur-3xl" />

      {/* Before Card (2.8 MB) */}
      <div className="relative -rotate-3 bg-white p-1.5 sm:p-2 rounded-xl sm:rounded-2xl border border-slate-200/80 shadow-lg w-32 sm:w-52 shrink-0">
        <span className="absolute -top-2.5 left-2 sm:-top-3 sm:left-3 px-2.5 py-0.5 rounded-lg bg-[#1e293b] text-white text-[10px] sm:text-xs font-extrabold shadow-sm">
          2.8 MB
        </span>
        <svg viewBox="0 0 200 130" className="w-full h-20 sm:h-32 rounded-lg sm:rounded-xl overflow-hidden" fill="none">
          <defs>
            <linearGradient id="skyGrad1" x1="0" y1="0" x2="0" y2="90" gradientUnits="userSpaceOnUse">
              <stop stopColor="#7dd3fc" />
              <stop offset="1" stopColor="#e0f2fe" />
            </linearGradient>
            <linearGradient id="lakeGrad1" x1="0" y1="85" x2="0" y2="130" gradientUnits="userSpaceOnUse">
              <stop stopColor="#0284c7" />
              <stop offset="1" stopColor="#0369a1" />
            </linearGradient>
          </defs>
          <rect width="200" height="130" fill="url(#skyGrad1)" />
          <circle cx="155" cy="28" r="14" fill="#fef08a" opacity="0.85" />
          <path d="M0 86l45-44 34 30 46-48 75 62v44H0V86z" fill="#475569" />
          <path d="M45 42l14 14-12 6-14-8 12-12zM125 24l18 19-16 7-15-9 13-17z" fill="#f8fafc" opacity="0.85" />
          <path d="M0 86l24-22 22 18 18-14 26 18H0z" fill="#15803d" />
          <rect y="86" width="200" height="44" fill="url(#lakeGrad1)" opacity="0.8" />
          <path d="M30 98h50M110 108h60M55 116h45" stroke="#bae6fd" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
        </svg>
      </div>

      {/* Center Arrow + 90% Smaller Ring */}
      <div className="relative z-10 flex flex-col items-center -mx-4 sm:-mx-5 shrink-0">
        <svg viewBox="0 0 64 30" fill="none" className="w-10 h-5 sm:w-14 sm:h-7 text-[#1d6ef2] mb-1">
          <path
            d="M4 22C20 4 42 4 56 17"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M48 18l9 0-1-9"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div className="w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-white border-[3px] sm:border-[5px] border-emerald-500 shadow-xl flex flex-col items-center justify-center leading-none">
          <span className="text-base sm:text-2xl font-black text-slate-900">90%</span>
          <span className="text-[9px] sm:text-xs font-bold text-emerald-700 mt-0.5">Smaller</span>
        </div>
      </div>

      {/* After Card (250 KB) */}
      <div className="relative rotate-3 bg-white p-1.5 sm:p-2 rounded-xl sm:rounded-2xl border border-slate-200/80 shadow-lg w-28 sm:w-44 shrink-0">
        <span className="absolute -top-2.5 right-2 sm:-top-3 sm:right-3 px-2.5 py-0.5 rounded-lg bg-emerald-600 text-white text-[10px] sm:text-xs font-extrabold shadow-sm">
          250 KB
        </span>
        {/* Spark lines */}
        <svg viewBox="0 0 28 28" fill="none" className="hidden sm:block absolute -top-5 -right-7 w-7 h-7 text-[#1d6ef2]">
          <path d="M4 12l8-8M8 18l12-3M10 24l9 2" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
        <svg viewBox="0 0 200 130" className="w-full h-16 sm:h-26 rounded-lg sm:rounded-xl overflow-hidden" fill="none">
          <rect width="200" height="130" fill="url(#skyGrad1)" />
          <circle cx="155" cy="28" r="14" fill="#fef08a" opacity="0.85" />
          <path d="M0 86l45-44 34 30 46-48 75 62v44H0V86z" fill="#475569" />
          <path d="M45 42l14 14-12 6-14-8 12-12zM125 24l18 19-16 7-15-9 13-17z" fill="#f8fafc" opacity="0.85" />
          <path d="M0 86l24-22 22 18 18-14 26 18H0z" fill="#15803d" />
          <rect y="86" width="200" height="44" fill="url(#lakeGrad1)" opacity="0.8" />
        </svg>
      </div>
    </div>
  );
}

export default async function Page({ params }: P) {
  const t = await find(params);
  const c = content[t.slug];
  const isCompressor = t.slug === "image-compressor";
  const related = tools
    .filter((x) => x !== t)
    .sort((a, b) => +(b.category === t.category) - +(a.category === t.category))
    .slice(0, 3);

  const nameWords = t.name.split(" ");
  const leadName =
    nameWords.length > 1 ? nameWords.slice(0, -1).join(" ") : t.name;
  const accentName =
    nameWords.length > 1 ? nameWords[nameWords.length - 1] : "";

  const featureCards = isCompressor
    ? [
        {
          icon: "⚡",
          iconBg: "bg-blue-50 text-[#1d6ef2]",
          title: "Instant Compression",
          subtitle: "Get results in seconds",
        },
        {
          icon: "🛡️",
          iconBg: "bg-emerald-50 text-emerald-600",
          title: "Your Privacy First",
          subtitle: "Files never leave your browser",
        },
        {
          icon: "💎",
          iconBg: "bg-purple-50 text-purple-600",
          title: "High Quality",
          subtitle: "Maintain the best quality",
        },
        {
          icon: "📥",
          iconBg: "bg-orange-50 text-orange-500",
          title: "Easy Download",
          subtitle: "Save your compressed image",
        },
      ]
    : [
        {
          icon: "⚡",
          iconBg: "bg-blue-50 text-[#1d6ef2]",
          title: "Instant Processing",
          subtitle: "Get results in seconds",
        },
        {
          icon: "🛡️",
          iconBg: "bg-emerald-50 text-emerald-600",
          title: "Your Privacy First",
          subtitle: "Files never leave your browser",
        },
        {
          icon: "✨",
          iconBg: "bg-purple-50 text-purple-600",
          title: "High Accuracy",
          subtitle: "Reliable browser output",
        },
        {
          icon: "🎁",
          iconBg: "bg-orange-50 text-orange-500",
          title: "100% Free",
          subtitle: "No sign-up or limits",
        },
      ];

  const howItWorks = isCompressor
    ? [
        { title: "Upload Image", desc: "Choose your file", icon: "🖼️" },
        { title: "Compress Image", desc: "Our tool will reduce the size", icon: "⚙️" },
        { title: "Download Result", desc: "Get your optimized image", icon: "⬇️" },
      ]
    : c.steps.slice(0, 3).map((step, i) => ({
        title: `Step ${i + 1}`,
        desc: step,
        icon: i === 0 ? "📄" : i === 1 ? "⚙️" : "✅",
      }));

  return (
    <div className="space-y-6">
      <Crumbs items={[[categories[t.category][0], `/${t.category}`], [t.name, route(t)]]} />

      {/* Tool Hero Section (borderless, blending directly into page background) */}
      <section className="relative py-2 sm:py-4">
        <div className="grid lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-6 min-w-0 space-y-3.5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-100/80 text-emerald-900 text-xs font-bold">
              <span aria-hidden="true">⚡</span>
              <span>
                {isCompressor
                  ? "Compress Images Without Losing Quality"
                  : `${categories[t.category][0]} • Free Browser Tool`}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
              {leadName}
              {accentName && (
                <>
                  {" "}
                  <span className="text-[#1d6ef2]">{accentName}</span>
                </>
              )}
            </h1>

            <p className="text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed">
              {isCompressor
                ? "Reduce image size online, keep high quality. Perfect for web, email and government forms."
                : t.description}
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs sm:text-sm font-semibold text-slate-700">
              {["Fast", "Secure", "No Installation", "100% Free"].map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <span
                    className="w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px]"
                    aria-hidden="true"
                  >
                    ✓
                  </span>
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 min-w-0 flex justify-center lg:justify-end">
            {isCompressor ? (
              <ImageCompressorHeroGraphic />
            ) : (
              <div className="w-40 h-40 rounded-3xl bg-white border border-blue-100 shadow-sm flex flex-col items-center justify-center gap-2">
                <span className="text-5xl" aria-hidden="true">
                  {t.icon}
                </span>
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  100% Client-Side
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Interactive Tool Workspace */}
      <section className="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-7 shadow-xs">
        <Runner slug={t.slug} />
      </section>

      {/* 4 Feature Highlights Row */}
      <section
        aria-label="Tool highlights"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {featureCards.map((card) => (
          <div
            key={card.title}
            className="bg-white rounded-2xl border border-slate-200/90 p-4 flex items-center gap-3.5 shadow-xs"
          >
            <span
              className={`w-11 h-11 rounded-xl ${card.iconBg} flex items-center justify-center text-xl shrink-0`}
              aria-hidden="true"
            >
              {card.icon}
            </span>
            <div className="min-w-0">
              <div className="text-sm font-extrabold text-slate-900 leading-tight">
                {card.title}
              </div>
              <div className="text-xs text-slate-500 mt-0.5 truncate">
                {card.subtitle}
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* How It Works Banner */}
      <section className="rounded-2xl border border-blue-100 bg-gradient-to-r from-[#eef4ff] via-[#f5f8ff] to-[#eef4ff] p-5 sm:p-6">
        <h2 className="!mt-0 !mb-5 text-center text-xl font-extrabold text-slate-900">
          How It Works?
        </h2>
        <div className="grid gap-3 md:gap-4 md:grid-cols-3">
          {howItWorks.map((step, i) => (
            <div
              key={step.title}
              className="flex items-center gap-3 bg-white/75 md:bg-transparent rounded-xl p-3 md:p-0 border border-blue-100/80 md:border-0"
            >
              <span className="w-7 h-7 rounded-full bg-[#1d6ef2] text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                {i + 1}
              </span>
              <span className="text-2xl shrink-0" aria-hidden="true">
                {step.icon}
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-extrabold text-slate-900">{step.title}</div>
                <div className="text-xs text-slate-600">{step.desc}</div>
              </div>
              {i < howItWorks.length - 1 && (
                <span className="hidden md:inline text-slate-400 text-lg pl-2" aria-hidden="true">
                  →
                </span>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Detailed SEO & Guide Content */}
      <div className="grid gap-6 md:grid-cols-2">
        <section className="box">
          <h2 className="!mt-0">What it does</h2>
          <p className="text-sm text-slate-600 leading-relaxed">{c.about}</p>
        </section>

        <section className="box">
          <h2 className="!mt-0">Features and benefits</h2>
          <p className="text-sm text-slate-600 leading-relaxed">{c.benefits}</p>
        </section>
      </div>

      <section className="box">
        <h2 className="!mt-0">How to use it</h2>
        <ol className="list-decimal pl-5 space-y-1.5 text-sm text-slate-700">
          {c.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </section>

      <Faq items={c.faqs} />

      <section>
        <h2 className="!mt-0">Related tools</h2>
        <div className="flex flex-wrap gap-2.5">
          {related.map((x) => (
            <a
              key={x.slug}
              href={route(x)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-sm font-semibold text-slate-700 hover:border-blue-300 hover:text-[#1d6ef2] transition-colors shadow-2xs"
            >
              <span aria-hidden="true">{x.icon}</span>
              <span>{x.name}</span>
            </a>
          ))}
        </div>
      </section>

      <Ld
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: t.name,
          url: SITE + route(t),
          description: t.description,
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "Any",
        }}
      />
    </div>
  );
}
