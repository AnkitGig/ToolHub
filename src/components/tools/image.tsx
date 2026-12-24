"use client";
import {useEffect,useState} from "react";
const kb=(n:number)=>(n/1024).toFixed(1)+" KB";
export default function Img({mode}:{mode:string}){
 const exam=mode==="photo-resizer",comp=mode==="image-compressor";
 const [img,setImg]=useState<HTMLImageElement>(),[size,setSize]=useState(0),[w,setW]=useState(exam?200:0),[h,setH]=useState(exam?230:0),[lock,setLock]=useState(true),[type,setType]=useState("image/jpeg"),[q,setQ]=useState(75),[max,setMax]=useState(50),[out,setOut]=useState<{url:string;size:number;type:string}>(),[msg,setMsg]=useState("");
 useEffect(()=>()=>{if(out)URL.revokeObjectURL(out.url)},[out]);
 const reset=()=>{setOut(undefined);setMsg("")};
 async function load(f?:File){reset();setImg(undefined);if(!f)return;
  if(!/^image\/(jpeg|png|webp)$/.test(f.type)||f.size>20e6)return setMsg("Choose a JPG, PNG or WebP under 20 MB.");
  const i=new Image();i.src=URL.createObjectURL(f);
  try{await i.decode()}catch{return setMsg("This image could not be read.")}
  setImg(i);setSize(f.size);if(!exam){setW(i.width);setH(i.height)}}
 async function run(){reset();if(!img)return;
  if(![w,h].every(n=>n>=1&&n<=8000))return setMsg("Width and height must be 1 to 8000.");
  const c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d")!;
  if(type==="image/jpeg"){x.fillStyle="#fff";x.fillRect(0,0,w,h)}
  const s=exam?Math.max(w/img.width,h/img.height):0;
  x.drawImage(img,exam?(w-img.width*s)/2:0,exam?(h-img.height*s)/2:0,exam?img.width*s:w,exam?img.height*s:h);
  const enc=(v:number)=>new Promise<Blob|null>(r=>c.toBlob(r,type,v));
  let v=exam?.95:q/100,b=await enc(v);
  while(exam&&b&&b.size>max*1024&&v>.1){v-=.05;b=await enc(v)}
  if(!b)return setMsg("Export failed. Try smaller dimensions.");
  if(exam&&b.size>max*1024)return setMsg("Cannot fit that KB limit at these dimensions.");
  setOut({url:URL.createObjectURL(b),size:b.size,type:b.type})}
 const num=(label:string,val:number,set:(n:number)=>void)=><label>{label}<input type="number" min="1" value={val||""} onChange={e=>{set(+e.target.value);reset()}}/></label>;
 return<div><label>Image<input type="file" accept="image/jpeg,image/png,image/webp" onChange={e=>load(e.target.files?.[0])}/></label>
 {img&&<><img src={img.src} alt="Preview of your uploaded file" className="max-h-60 max-w-full"/><p>Original: {img.width} × {img.height}, {kb(size)}</p></>}
 {!comp&&<>{num("Width (px)",w,n=>{setW(n);if(!exam&&lock&&img)setH(Math.round(n*img.height/img.width))})}{num("Height (px)",h,n=>{setH(n);if(!exam&&lock&&img)setW(Math.round(n*img.width/img.height))})}</>}
 {exam?num("Maximum size (KB)",max,setMax):<label>Format<select value={type} onChange={e=>{setType(e.target.value);reset()}}><option value="image/jpeg">JPG</option>{!comp&&<option value="image/png">PNG</option>}<option value="image/webp">WebP</option></select></label>}
 {mode==="image-resizer"&&<label><input type="checkbox" checked={lock} onChange={e=>setLock(e.target.checked)}/> Lock aspect ratio</label>}
 {comp&&<label>Quality {q}%<input type="range" min="10" max="100" value={q} onChange={e=>{setQ(+e.target.value);reset()}}/></label>}
 <button className="btn" disabled={!img} onClick={run}>{comp?"Compress image":"Resize image"}</button><p role="alert">{msg}</p>
 {out&&<div><img src={out.url} alt="Preview of the processed result" className="max-h-60 max-w-full"/><p>New size: {kb(out.size)} ({Math.abs(100-out.size/size*100).toFixed(1)}% {out.size<=size?"smaller":"larger"})</p><a className="btn" href={out.url} download={"toolshub."+out.type.split("/")[1].replace("jpeg","jpg")}>Download image</a></div>}</div>}
