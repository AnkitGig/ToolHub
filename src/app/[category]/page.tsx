import {notFound} from "next/navigation";
import Search from "@/components/tools/Search";
import {categories,type Category} from "@/categories";
import {meta,Crumbs,Faq} from "@/lib/seo";
type P={params:Promise<{category:string}>};
export const dynamicParams=false;
export const generateStaticParams=()=>Object.keys(categories).map(category=>({category}));
export async function generateMetadata({params}:P){const c=(await params).category as Category;const [n,d]=categories[c];return meta(`${n} online | ToolsHub`,d,`/${c}`)}
export default async function Page({params}:P){const c=(await params).category as Category;if(!categories[c])notFound();const [n,d]=categories[c];
return<><Crumbs items={[[n,`/${c}`]]}/><h1>{n}</h1><p className="my-4">{d}</p><Search category={c}/>
<Faq items={[[`Do ${n} upload my data?`,"No. Processing happens in your browser."]]}/>
<h2>Other categories</h2><p className="flex flex-wrap gap-4">{Object.entries(categories).filter(([s])=>s!==c).map(([s,[x]])=><a className="underline" key={s} href={`/${s}`}>{x}</a>)}</p></>}
