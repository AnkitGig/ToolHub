import "./globals.css";
import {categories} from "@/categories";
import {SITE} from "@/lib/seo";
export const metadata={metadataBase:new URL(SITE)};
export default function Layout({children}:{children:React.ReactNode}){const links=Object.entries(categories).map(([s,[n]])=><a key={s} href={`/${s}`} className="hover:text-red-600">{n}</a>);
return<html lang="en"><body><header className="bg-white shadow-sm px-4 py-3 flex flex-wrap gap-x-5 gap-y-2 items-center text-sm font-semibold"><a href="/" className="text-2xl font-black">Tools<span className="text-red-600">Hub</span></a><nav aria-label="Categories" className="flex flex-wrap gap-4">{links}</nav></header>
<main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
<footer className="bg-slate-900 text-white p-6 flex flex-wrap gap-4 text-sm">{links}<a href="/privacy-policy">Privacy policy</a><a href="/terms">Terms</a><a href="/contact">Contact</a></footer></body></html>}
