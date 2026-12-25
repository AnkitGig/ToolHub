import { notFound } from "next/navigation";
import CategoryPageView from "@/components/tools/CategoryPageView";
import { categories, type Category } from "@/categories";
import { meta, Crumbs, Faq } from "@/lib/seo";

type P = { params: Promise<{ category: string }> };

export const dynamicParams = false;

export const generateStaticParams = () =>
  Object.keys(categories).map((category) => ({ category }));

export async function generateMetadata({ params }: P) {
  const c = (await params).category as Category;
  const [n, d] = categories[c];
  return meta(`${n} online | ToolsHub`, d, `/${c}`);
}

export default async function Page({ params }: P) {
  const c = (await params).category as Category;
  if (!categories[c]) notFound();
  const [n, d] = categories[c];

  return (
    <div className="space-y-8">
      <CategoryPageView
        category={c}
        title={n}
        description={d}
        breadcrumbs={<Crumbs items={[[n, `/${c}`]]} />}
      />

      <div id="faq">
        <Faq
          items={[
            [
              `Do ${n} upload my data?`,
              "No. All processing happens directly in your browser so your files stay private on your device.",
            ],
            [
              `Are ${n} free to use?`,
              "Yes. Every tool on ToolsHub is 100% free with unlimited usage and no sign-up required.",
            ],
          ]}
        />
      </div>

      <section aria-label="Other categories">
        <h2 className="!mt-0">Other categories</h2>
        <div className="flex flex-wrap gap-2.5">
          {Object.entries(categories)
            .filter(([s]) => s !== c)
            .map(([s, [x]]) => (
              <a
                key={s}
                href={`/${s}`}
                className="px-4 py-2 rounded-full bg-white border border-slate-200 text-sm font-medium text-slate-700 hover:border-blue-300 hover:text-[#1d6ef2] transition-colors shadow-2xs"
              >
                {x}
              </a>
            ))}
        </div>
      </section>
    </div>
  );
}
