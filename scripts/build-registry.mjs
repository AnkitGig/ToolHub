import fs from "node:fs";
const list=[];for(const c of fs.readdirSync("src/tools"))for(const s of fs.readdirSync("src/tools/"+c))if(fs.readFileSync(`src/tools/${c}/${s}/config.ts`,"utf8").includes('"live"'))list.push({s,p:`@/tools/${c}/${s}`});
const imp=(f,x)=>list.map((t,i)=>`import ${x}${i} from "${t.p}/${f}";`).join("\n");
const put=(n,s)=>{fs.mkdirSync("src/registry",{recursive:true});fs.writeFileSync("src/registry/"+n,s)};
put("tools.ts",imp("config","c")+`\nimport type {Tool} from "@/types/tool";\nexport const tools:Tool[]=[${list.map((_,i)=>"c"+i)}];\nexport const route=(t:Tool)=>"/"+t.category+"/"+t.slug;\n`);
put("content.ts",imp("content","b")+"\n"+imp("faq","f")+`\nexport const content:Record<string,{about:string;steps:string[];benefits:string;faqs:[string,string][]}>={${list.map((t,i)=>`"${t.s}":{...b${i},faqs:f${i}}`)}};\n`);
put("loaders.ts",`import dynamic from "next/dynamic";\nimport type {ComponentType} from "react";\nexport const loaders:Record<string,ComponentType>={${list.map(t=>`"${t.s}":dynamic(()=>import("${t.p}/Tool"))`)}};\n`);
