"use client";
import {useState} from "react";
import {age} from "./logic";
export default function Tool(){const [a,setA]=useState(""),[b,setB]=useState("");
return<div><label>Date of birth<input type="date" value={a} onChange={e=>setA(e.target.value)}/></label><label>Age on date<input type="date" value={b} onChange={e=>setB(e.target.value)}/></label><p role="status" className="text-xl font-bold mt-3">{a&&b?age(a,b):""}</p></div>}
