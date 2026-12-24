import fs from "node:fs";
const seen=new Set();let bad=0;for(const c of fs.readdirSync("src/tools"))for(const s of fs.readdirSync("src/tools/"+c)){const x=fs.readFileSync(`src/tools/${c}/${s}/config.ts`,"utf8");if(!x.includes('"live"'))continue;const d=x.match(/"description": ?"([^"]*)"/)?.[1];if(!d||seen.has(d)){console.log("Fix description:",s);bad=1}seen.add(d)}process.exit(bad);
