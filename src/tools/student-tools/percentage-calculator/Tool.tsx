"use client";
import {useState} from "react";
import {percentage} from "./logic";
export default function Tool(){const [a,setA]=useState(""),[b,setB]=useState("");
return<div><label>Marks obtained<input type="number" value={a} onChange={e=>setA(e.target.value)}/></label><label>Maximum marks<input type="number" value={b} onChange={e=>setB(e.target.value)}/></label><p role="status" className="text-xl font-bold mt-3">{a&&b?percentage(+a,+b):""}</p></div>}
