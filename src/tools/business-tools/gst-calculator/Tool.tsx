"use client";
import {useState} from "react";
import {gst} from "./logic";
export default function Tool(){const [a,setA]=useState(""),[rate,setRate]=useState("18"),[inc,setInc]=useState(false);const x=a&&+a>=0&&+rate>=0?gst(+a,+rate,inc):null;
return<div><label>Amount (₹)<input type="number" min="0" value={a} onChange={e=>setA(e.target.value)}/></label><label>GST rate (%)<input type="number" min="0" value={rate} onChange={e=>setRate(e.target.value)}/></label><label><input type="checkbox" checked={inc} onChange={e=>setInc(e.target.checked)}/> Amount already includes GST</label><p role="status" className="text-xl font-bold mt-3">{x&&`Net ₹${x.net.toFixed(2)} | GST ₹${x.tax.toFixed(2)} (CGST and SGST ₹${(x.tax/2).toFixed(2)} each) | Total ₹${x.total.toFixed(2)}`}</p></div>}
