import fs from "node:fs";
const [c,s]=process.argv.slice(2);if(!/^[a-z-]+$/.test(c??"")||!/^[a-z0-9-]+$/.test(s??""))throw new Error("Use: npm run new-tool category slug");
const d=`src/tools/${c}/${s}`;fs.mkdirSync(d,{recursive:true});
const w=(f,x)=>fs.writeFileSync(d+"/"+f,x,{flag:"wx"});
w("config.ts",`export default {"category":"${c}","slug":"${s}","name":"","icon":"🔧","description":"","status":"draft"} as const;\n`);
w("content.ts",'export default {about:"",steps:[""],benefits:""};\n');
w("faq.ts","const faq:[string,string][]=[];\nexport default faq;\n");
w("Tool.tsx",'"use client";\nexport default function Tool(){return null}\n');
