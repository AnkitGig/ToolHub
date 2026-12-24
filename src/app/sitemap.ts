import {categories} from "@/categories";
import {tools,route} from "@/registry/tools";
import {SITE} from "@/lib/seo";
export default function sitemap(){return["",...Object.keys(categories).map(c=>"/"+c),...tools.map(route),"/privacy-policy","/terms","/contact","/about"].map(p=>({url:SITE+p}))}
