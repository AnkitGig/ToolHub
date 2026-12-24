"use client";
import {useState} from "react";
export default function Pdf(){
 const [files,setFiles]=useState<File[]>([]),[url,setUrl]=useState(""),[msg,setMsg]=useState(""),[busy,setBusy]=useState(false);
 const change=(f:File[])=>{if(url)URL.revokeObjectURL(url);setUrl("");setMsg("");setFiles(f)};
 async function merge(){setBusy(true);setMsg("Merging…");try{
  if(files.reduce((n,f)=>n+f.size,0)>100e6)throw new Error("Keep the total under 100 MB.");
  const {PDFDocument}=await import("pdf-lib");const out=await PDFDocument.create();
  for(const f of files){let d;try{d=await PDFDocument.load(await f.arrayBuffer())}catch{throw new Error(`${f.name} is damaged, locked or not a PDF.`)}
   (await out.copyPages(d,d.getPageIndices())).forEach(p=>out.addPage(p))}
  setUrl(URL.createObjectURL(new Blob([new Uint8Array(await out.save())],{type:"application/pdf"})));setMsg(`Done: ${out.getPageCount()} pages.`)
 }catch(e){setMsg((e as Error).message)}setBusy(false)}
 return<div><label>PDF files<input type="file" multiple accept="application/pdf" disabled={busy} onChange={e=>change([...(e.target.files??[])])}/></label>
 <ol>{files.map((f,i)=><li key={i} className="flex gap-3 py-1">{i+1}. {f.name}{i>0&&<button className="underline" disabled={busy} onClick={()=>{const a=[...files];[a[i-1],a[i]]=[a[i],a[i-1]];change(a)}}>Up</button>}</li>)}</ol>
 <button className="btn" disabled={files.length<2||busy} onClick={merge}>Merge PDF</button><p role="status">{msg}</p>{url&&<><iframe src={url} title="Merged PDF preview" className="w-full h-80"/><a className="btn" href={url} download="merged.pdf">Download PDF</a></>}</div>}
