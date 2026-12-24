import type {Metadata} from "next";
import {SITE} from "@/config/site";
export {SITE};
export const meta=(title:string,description:string,path:string):Metadata=>({title,description,alternates:{canonical:path},openGraph:{title,description,url:path,siteName:"ToolsHub",type:"website"},twitter:{card:"summary",title,description}});
export const Ld=({data}:{data:object})=><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data).replace(/</g,"\\u003c")}}/>;
export function Crumbs({items}:{items:[string,string][]}){const all:[string,string][]=[["Home","/"],...items];return<nav aria-label="Breadcrumb" className="text-sm mb-4">{all.map(([n,u],i)=><span key={u}>{i>0&&" / "}<a className="underline" href={u}>{n}</a></span>)}<Ld data={{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:all.map(([name,u],i)=>({"@type":"ListItem",position:i+1,name,item:SITE+u}))}}/></nav>}
export const Faq=({items}:{items:[string,string][]})=><section><h2>Frequently asked questions</h2>{items.map(([q,a])=><details key={q} className="box mb-2"><summary className="font-semibold cursor-pointer">{q}</summary><p className="mt-2">{a}</p></details>)}</section>;
