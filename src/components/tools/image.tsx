"use client";
import { useEffect, useRef, useState } from "react";

const kb = (n: number) =>
  n >= 1024 * 1024
    ? (n / (1024 * 1024)).toFixed(2) + " MB"
    : (n / 1024).toFixed(1) + " KB";

type PresetId = "small" | "balanced" | "high" | "custom";

const PRESETS: { id: PresetId; label: string; quality: number }[] = [
  { id: "small", label: "Small Size (High Compression)", quality: 50 },
  { id: "balanced", label: "Balanced (Recommended)", quality: 75 },
  { id: "high", label: "High Quality (Low Compression)", quality: 90 },
  { id: "custom", label: "Custom Size", quality: 75 },
];

export default function Img({ mode }: { mode: string }) {
  const exam = mode === "photo-resizer";
  const comp = mode === "image-compressor";

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [img, setImg] = useState<HTMLImageElement>();
  const [fileName, setFileName] = useState("");
  const [size, setSize] = useState(0);
  const [w, setW] = useState(exam ? 200 : 0);
  const [h, setH] = useState(exam ? 230 : 0);
  const [lock, setLock] = useState(true);
  const [type, setType] = useState("image/jpeg");
  const [preset, setPreset] = useState<PresetId>("small");
  const [q, setQ] = useState(50);
  const [max, setMax] = useState(50);
  const [out, setOut] = useState<{ url: string; size: number; type: string }>();
  const [msg, setMsg] = useState("");
  const [processing, setProcessing] = useState(false);

  useEffect(
    () => () => {
      if (out) URL.revokeObjectURL(out.url);
    },
    [out]
  );

  const reset = () => {
    setOut(undefined);
    setMsg("");
  };

  async function load(f?: File) {
    reset();
    setImg(undefined);
    setFileName("");
    if (!f) return;
    if (!/^image\/(jpeg|png|webp)$/.test(f.type) || f.size > 20e6) {
      return setMsg("Choose a JPG, PNG or WebP under 20 MB.");
    }
    const i = new Image();
    i.src = URL.createObjectURL(f);
    try {
      await i.decode();
    } catch {
      return setMsg("This image could not be read.");
    }
    setImg(i);
    setFileName(f.name);
    setSize(f.size);
    if (!exam) {
      setW(i.width);
      setH(i.height);
    }
  }

  async function run() {
    reset();
    if (!img) return;
    if (![w, h].every((n) => n >= 1 && n <= 8000)) {
      return setMsg("Width and height must be 1 to 8000.");
    }
    setProcessing(true);
    try {
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      const x = c.getContext("2d")!;
      if (type === "image/jpeg") {
        x.fillStyle = "#fff";
        x.fillRect(0, 0, w, h);
      }
      const s = exam ? Math.max(w / img.width, h / img.height) : 0;
      x.drawImage(
        img,
        exam ? (w - img.width * s) / 2 : 0,
        exam ? (h - img.height * s) / 2 : 0,
        exam ? img.width * s : w,
        exam ? img.height * s : h
      );
      const enc = (v: number) =>
        new Promise<Blob | null>((r) => c.toBlob(r, type, v));
      let v = exam ? 0.95 : q / 100;
      let b = await enc(v);
      while (exam && b && b.size > max * 1024 && v > 0.1) {
        v -= 0.05;
        b = await enc(v);
      }
      if (!b) return setMsg("Export failed. Try smaller dimensions.");
      if (exam && b.size > max * 1024) {
        return setMsg("Cannot fit that KB limit at these dimensions.");
      }
      setOut({ url: URL.createObjectURL(b), size: b.size, type: b.type });
    } finally {
      setProcessing(false);
    }
  }

  if (comp) {
    const savedPct = out ? Math.abs(100 - (out.size / size) * 100).toFixed(1) : null;
    const isSmaller = out ? out.size <= size : true;

    return (
      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Drag & Drop Upload Zone / Preview */}
        <div className="lg:col-span-8 min-w-0 flex flex-col">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={(e) => load(e.target.files?.[0])}
          />

          {!img ? (
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragging(false);
                load(e.dataTransfer.files?.[0]);
              }}
              onClick={() => fileInputRef.current?.click()}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
              className={`flex-1 min-h-[260px] rounded-2xl border-2 border-dashed p-6 sm:p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
                dragging
                  ? "border-[#1d6ef2] bg-[#eaf2ff]/70"
                  : "border-blue-200 bg-[#f8fbff] hover:border-[#1d6ef2] hover:bg-[#f1f6ff]"
              }`}
            >
              <div className="w-16 h-14 flex items-center justify-center text-[#1d6ef2] mb-2" aria-hidden="true">
                <svg viewBox="0 0 48 40" fill="none" className="w-14 h-12">
                  <path
                    d="M37.5 16.5A10.5 10.5 0 0 0 17.2 13 8.5 8.5 0 0 0 10 29.5h27a7.5 7.5 0 0 0 .5-13z"
                    fill="#1d6ef2"
                  />
                  <path
                    d="M24 27V17m0 0l-4.5 4.5M24 17l4.5 4.5"
                    stroke="#fff"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h2 className="!m-0 text-xl font-extrabold text-slate-900">
                Upload Your Image
              </h2>
              <p className="text-sm font-semibold text-slate-700 mt-1">
                Drag &amp; drop your image here or click to browse
              </p>
              <p className="text-xs text-slate-500 mt-1.5">
                Supports JPG, JPEG, PNG, WebP &nbsp;|&nbsp; Max file size: 20 MB
              </p>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  fileInputRef.current?.click();
                }}
                className="mt-5 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#1d6ef2] hover:bg-[#1557c7] text-white text-sm font-bold shadow-sm shadow-blue-500/25 transition-colors cursor-pointer"
              >
                <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="16" rx="2" />
                  <circle cx="8.5" cy="9.5" r="1.5" fill="currentColor" />
                  <path d="M21 16l-5-5-4 4-3-3-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Choose Image
              </button>
            </div>
          ) : (
            <div className="flex-1 rounded-2xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5 flex flex-col justify-between gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200/80">
                <div className="min-w-0">
                  <div className="text-sm font-bold text-slate-900 truncate">
                    {fileName || "Uploaded image"}
                  </div>
                  <div className="text-xs text-slate-500">
                    Original: {img.width} &times; {img.height} px &bull; {kb(size)}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-3.5 py-1.5 rounded-full bg-white border border-slate-200 hover:border-blue-300 text-xs font-semibold text-slate-700 hover:text-[#1d6ef2] transition-colors cursor-pointer"
                >
                  Change Image
                </button>
              </div>

              <div className={`grid gap-4 ${out ? "sm:grid-cols-2" : "grid-cols-1"}`}>
                <div className="bg-white rounded-xl border border-slate-200/80 p-3 flex flex-col items-center">
                  <span className="self-start px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold mb-2">
                    Original &bull; {kb(size)}
                  </span>
                  <img
                    src={img.src}
                    alt="Preview of your uploaded file"
                    className="max-h-56 max-w-full w-auto object-contain rounded-lg"
                  />
                </div>

                {out && (
                  <div className="bg-white rounded-xl border border-emerald-200 p-3 flex flex-col items-center">
                    <div className="self-start flex items-center gap-2 mb-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-bold">
                        Compressed &bull; {kb(out.size)}
                      </span>
                      <span className="text-[11px] font-bold text-emerald-600">
                        {savedPct}% {isSmaller ? "smaller" : "larger"}
                      </span>
                    </div>
                    <img
                      src={out.url}
                      alt="Preview of the processed result"
                      className="max-h-56 max-w-full w-auto object-contain rounded-lg"
                    />
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
                <button
                  type="button"
                  disabled={processing}
                  onClick={run}
                  className="px-5 py-2.5 rounded-full bg-[#1d6ef2] hover:bg-[#1557c7] disabled:opacity-50 text-white text-sm font-bold shadow-sm shadow-blue-500/20 transition-colors cursor-pointer"
                >
                  {processing ? "Compressing..." : out ? "Re-compress Image" : "Compress Image"}
                </button>
                {out && (
                  <a
                    href={out.url}
                    download={"toolshub." + out.type.split("/")[1].replace("jpeg", "jpg")}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-sm transition-colors"
                  >
                    Download Image →
                  </a>
                )}
              </div>
            </div>
          )}

          {msg && (
            <p role="alert" className="mt-3 text-sm font-medium text-rose-600">
              {msg}
            </p>
          )}
        </div>

        {/* Right: Compression Options */}
        <div className="lg:col-span-4 min-w-0 lg:border-l lg:border-slate-200 lg:pl-6 flex flex-col justify-between">
          <div>
            <h2 className="!mt-0 !mb-3 text-base font-extrabold text-slate-900">
              Compression Options
            </h2>
            <div className="space-y-2.5" role="radiogroup" aria-label="Compression Options">
              {PRESETS.map((item) => {
                const selected = preset === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => {
                      setPreset(item.id);
                      if (item.id !== "custom") {
                        setQ(item.quality);
                      }
                      reset();
                    }}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl border text-left text-sm transition-all cursor-pointer ${
                      selected
                        ? "bg-[#eaf2ff]/80 border-[#1d6ef2] text-slate-900 font-semibold shadow-2xs"
                        : "bg-white border-slate-200/90 text-slate-700 hover:border-blue-200 hover:bg-slate-50"
                    }`}
                  >
                    <span
                      className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        selected ? "border-[#1d6ef2] bg-[#1d6ef2]" : "border-slate-300 bg-white"
                      }`}
                      aria-hidden="true"
                    >
                      {selected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </span>
                    <span className="leading-snug">{item.label}</span>
                  </button>
                );
              })}
            </div>

            {preset === "custom" && (
              <div className="mt-4 pt-3 border-t border-slate-200/80 space-y-3">
                <label className="!my-0 text-xs font-bold text-slate-700">
                  Quality ({q}%)
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={q}
                    onChange={(e) => {
                      setQ(+e.target.value);
                      reset();
                    }}
                    className="mt-1.5 accent-[#1d6ef2]"
                  />
                </label>
                <label className="!my-0 text-xs font-bold text-slate-700">
                  Output Format
                  <select
                    value={type}
                    onChange={(e) => {
                      setType(e.target.value);
                      reset();
                    }}
                    className="mt-1 text-sm"
                  >
                    <option value="image/jpeg">JPG</option>
                    <option value="image/webp">WebP</option>
                  </select>
                </label>
              </div>
            )}
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500">
            {img ? (
              <span>Ready to compress at <strong className="text-slate-700">{q}%</strong> quality.</span>
            ) : (
              <span>Upload an image on the left to start compressing.</span>
            )}
          </div>
        </div>
      </div>
    );
  }

  const num = (label: string, val: number, set: (n: number) => void) => (
    <label>
      {label}
      <input
        type="number"
        min="1"
        value={val || ""}
        onChange={(e) => {
          set(+e.target.value);
          reset();
        }}
      />
    </label>
  );

  return (
    <div>
      <label>
        Image
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={(e) => load(e.target.files?.[0])}
        />
      </label>
      {img && (
        <>
          <img
            src={img.src}
            alt="Preview of your uploaded file"
            className="max-h-60 max-w-full"
          />
          <p>
            Original: {img.width} &times; {img.height}, {kb(size)}
          </p>
        </>
      )}
      {num("Width (px)", w, (n) => {
        setW(n);
        if (!exam && lock && img) setH(Math.round((n * img.height) / img.width));
      })}
      {num("Height (px)", h, (n) => {
        setH(n);
        if (!exam && lock && img) setW(Math.round((n * img.width) / img.height));
      })}
      {exam ? (
        num("Maximum size (KB)", max, setMax)
      ) : (
        <label>
          Format
          <select
            value={type}
            onChange={(e) => {
              setType(e.target.value);
              reset();
            }}
          >
            <option value="image/jpeg">JPG</option>
            <option value="image/png">PNG</option>
            <option value="image/webp">WebP</option>
          </select>
        </label>
      )}
      {mode === "image-resizer" && (
        <label>
          <input
            type="checkbox"
            checked={lock}
            onChange={(e) => setLock(e.target.checked)}
          />{" "}
          Lock aspect ratio
        </label>
      )}
      <button className="btn" disabled={!img} onClick={run}>
        Resize image
      </button>
      <p role="alert">{msg}</p>
      {out && (
        <div>
          <img
            src={out.url}
            alt="Preview of the processed result"
            className="max-h-60 max-w-full"
          />
          <p>
            New size: {kb(out.size)} (
            {Math.abs(100 - (out.size / size) * 100).toFixed(1)}%{" "}
            {out.size <= size ? "smaller" : "larger"})
          </p>
          <a
            className="btn"
            href={out.url}
            download={"toolshub." + out.type.split("/")[1].replace("jpeg", "jpg")}
          >
            Download image
          </a>
        </div>
      )}
    </div>
  );
}
