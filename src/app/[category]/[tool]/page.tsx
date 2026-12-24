import {notFound} from "next/navigation";
import Runner from "@/components/tools/ToolRunner";
import {categories} from "@/categories";
import {content} from "@/registry/content";
import {tools,route} from "@/registry/tools";
import {meta,Crumbs,Faq,Ld,SITE} from "@/lib/seo";
type P={params:Promise<{category:string;tool:string}>};
export const dynamicParams=false;
export const generateStaticParams=()=>tools.map(t=>({category:t.category,tool:t.slug}));
const find=async(p:P["params"])=>{const {category,tool}=await p;return tools.find(t=>t.category===category&&t.slug===tool)??notFound()};
export async function generateMetadata({params}:P){const t=await find(params);return meta(`${t.name} online | ToolsHub`,t.description,route(t))}
export default async function Page({params}:P){const t=await find(params);const c=content[t.slug];const related=tools.filter(x=>x!==t).sort((a,b)=>+(b.category===t.category)-+(a.category===t.category)).slice(0,3);
return<><Crumbs items={[[categories[t.category][0],`/${t.category}`],[t.name,route(t)]]}/><h1>{t.name}</h1><p className="my-3">{t.description}</p>
<div className="box"><Runner slug={t.slug}/></div>
<h2>What it does</h2><p>{c.about}</p><h2>How to use it</h2><ol className="list-decimal pl-5">{c.steps.map(s=><li key={s}>{s}</li>)}</ol><h2>Features and benefits</h2><p>{c.benefits}</p><Faq items={c.faqs}/>
<h2>Related tools</h2><p className="flex flex-wrap gap-4">{related.map(x=><a className="underline" key={x.slug} href={route(x)}>{x.name}</a>)}</p>
<Ld data={{"@context":"https://schema.org","@type":"WebApplication",name:t.name,url:SITE+route(t),description:t.description,applicationCategory:"UtilitiesApplication",operatingSystem:"Any"}}/></>}
