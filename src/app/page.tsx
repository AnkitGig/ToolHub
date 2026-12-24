import Search from "@/components/tools/Search";
import {categories} from "@/categories";
import {meta,Faq} from "@/lib/seo";
export const metadata=meta("ToolsHub: free PDF, image and calculator tools","Merge PDFs, resize images, calculate GST and age, format JSON and more, right in your browser.","/");
export default function Home(){return<>
<section className="text-center py-6"><h1>Free online tools for everyday tasks</h1><p className="my-4 text-lg">PDF, image, exam, business and developer tools that run in your browser.</p></section>
<h2>Popular and featured tools</h2><Search/>
<h2>All categories</h2><ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{Object.entries(categories).map(([s,[n,d]])=><li key={s}><a className="box block h-full" href={`/${s}`}><h3>{n}</h3><p className="text-sm">{d}</p></a></li>)}</ul>
<h2>Why choose ToolsHub</h2><p>Your files are processed on your own device, so documents and photos are not uploaded to us. No account is needed and no AI is involved.</p>
<h2>How it works</h2><ol className="list-decimal pl-5"><li>Pick a tool.</li><li>Add your file or values.</li><li>Download or copy the result.</li></ol>
<Faq items={[["Is ToolsHub free?","Yes, the tools here need no payment or sign-up."],["Does it work on a phone?","Yes, in a current mobile browser. Very large files may exceed a phone’s memory."]]}/></>}
