"use client";
import { useState } from "react";

export default function Tool() {
    const [file, setFile] = useState<File>(), [from, setFrom] = useState(1), [to, setTo] = useState(1), [msg, setMsg] = useState("");

    async function split() {
        if (!file) return;
        setMsg("Working…");
        try {
            const { PDFDocument } = await import("pdf-lib");
            const src = await PDFDocument.load(await file.arrayBuffer());
            if (!Number.isInteger(from) || !Number.isInteger(to) || from < 1 || to < from || to > src.getPageCount())
                return setMsg(`Enter pages between 1 and ${src.getPageCount()}.`);
            const out = await PDFDocument.create();
            const pages = await out.copyPages(src, Array.from({ length: to - from + 1 }, (_, i) => from - 1 + i));
            pages.forEach(p => out.addPage(p));
            const url = URL.createObjectURL(new Blob([new Uint8Array(await out.save())], { type: "application/pdf" }));
            const a = document.createElement("a");
            a.href = url; a.download = "split.pdf"; a.click();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
            setMsg("Downloaded.");
        } catch { setMsg("This PDF is damaged or password-protected.") }
    }

    return <div>
        <label>PDF file<input type="file" accept="application/pdf" onChange={e => { setFile(e.target.files?.[0]); setMsg("") }} /></label>
        <label>From page<input type="number" min="1" value={from} onChange={e => setFrom(+e.target.value)} /></label>
        <label>To page<input type="number" min="1" value={to} onChange={e => setTo(+e.target.value)} /></label>
        <button className="btn" disabled={!file} onClick={split}>Split PDF</button>
        <p role="status">{msg}</p>
    </div>;
}