"use client";
import {useState} from "react";
const esc=(s:string)=>s.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
export default function Text({mode}:{mode:string}){
 const [a,setA]=useState(""),[d,setD]=useState(""),[u,setU]=useState(""),[out,setOut]=useState(""),[msg,setMsg]=useState("");
 const json=mode==="json-formatter";
 const fmt=(n:number)=>{try{setOut(JSON.stringify(JSON.parse(a),null,n));setMsg("Valid JSON.")}catch(e){setOut("");setMsg((e as Error).message)}};
 const tags=`<title>${esc(a)}</title>\n<meta name="description" content="${esc(d)}">\n<link rel="canonical" href="${esc(u)}">\n<meta property="og:title" content="${esc(a)}">\n<meta property="og:description" content="${esc(d)}">\n<meta property="og:url" content="${esc(u)}">`;
 const result=json?out:a&&d&&u?tags:"";
 return<div>{json?<><label>JSON input<textarea rows={8} value={a} onChange={e=>{setA(e.target.value);setOut("");setMsg("")}}/></label><button className="btn mr-2" onClick={()=>fmt(2)}>Format</button><button className="btn" onClick={()=>fmt(0)}>Minify</button></>:<><label>Title ({a.length} characters)<input value={a} onChange={e=>setA(e.target.value)}/></label><label>Description ({d.length} characters)<textarea value={d} onChange={e=>setD(e.target.value)}/></label><label>Page URL<input type="url" value={u} onChange={e=>setU(e.target.value)}/></label></>}
 {result&&<><label>Result<textarea readOnly rows={8} value={result}/></label><button className="btn" onClick={()=>navigator.clipboard.writeText(result).then(()=>setMsg("Copied."),()=>setMsg("Select the text and copy it."))}>Copy result</button></>}<p role="status">{msg}</p></div>}
