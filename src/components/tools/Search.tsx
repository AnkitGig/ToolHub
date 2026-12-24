"use client";
import type {Category} from "@/categories";
import {useState} from "react";
import {tools,route,} from "@/registry/tools";
export default function Search({category}:{category?:Category}){
 const [q,setQ]=useState("");
 const list=tools.filter(t=>(!category||t.category===category)&&(t.name+t.description).toLowerCase().includes(q.toLowerCase()));
 return<div><input aria-label="Search tools" placeholder="Search tools" value={q} onChange={e=>setQ(e.target.value)} className="max-w-xl mx-auto block mb-6"/>
 <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{list.map(t=><li key={t.slug}><a href={route(t)} className="box block h-full hover:shadow-lg"><span className="text-3xl" aria-hidden>{t.icon}</span><h3 className="my-2">{t.name}</h3><p className="text-sm text-slate-600">{t.description}</p></a></li>)}</ul>
 {!list.length&&<p role="status">No tool matches. Try a shorter word.</p>}</div>}
