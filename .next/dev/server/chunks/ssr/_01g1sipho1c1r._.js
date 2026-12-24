(()=>{"use strict";module.exports=["[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)",((__turbopack_context__, module, exports) => {


module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)").vendored['react-ssr'].ReactJsxDevRuntime;
}),"[project]/src/components/tools/Search.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Search
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$registry$2f$tools$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/registry/tools.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
function Search({ category }) {
    const [q, setQ] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const list = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$registry$2f$tools$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["tools"].filter((t)=>(!category || t.category === category) && (t.name + t.description).toLowerCase().includes(q.toLowerCase()));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                "aria-label": "Search tools",
                placeholder: "Search tools",
                value: q,
                onChange: (e)=>setQ(e.target.value),
                className: "max-w-xl mx-auto block mb-6"
            }, void 0, false, {
                fileName: "[project]/src/components/tools/Search.tsx",
                lineNumber: 8,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
                children: list.map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$registry$2f$tools$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["route"])(t),
                            className: "box block h-full hover:shadow-lg",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-3xl",
                                    "aria-hidden": true,
                                    children: t.icon
                                }, void 0, false, {
                                    fileName: "[project]/src/components/tools/Search.tsx",
                                    lineNumber: 9,
                                    columnNumber: 153
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "my-2",
                                    children: t.name
                                }, void 0, false, {
                                    fileName: "[project]/src/components/tools/Search.tsx",
                                    lineNumber: 9,
                                    columnNumber: 207
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm text-slate-600",
                                    children: t.description
                                }, void 0, false, {
                                    fileName: "[project]/src/components/tools/Search.tsx",
                                    lineNumber: 9,
                                    columnNumber: 241
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/tools/Search.tsx",
                            lineNumber: 9,
                            columnNumber: 89
                        }, this)
                    }, t.slug, false, {
                        fileName: "[project]/src/components/tools/Search.tsx",
                        lineNumber: 9,
                        columnNumber: 72
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/tools/Search.tsx",
                lineNumber: 9,
                columnNumber: 2
            }, this),
            !list.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                role: "status",
                children: "No tool matches. Try a shorter word."
            }, void 0, false, {
                fileName: "[project]/src/components/tools/Search.tsx",
                lineNumber: 10,
                columnNumber: 17
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/tools/Search.tsx",
        lineNumber: 8,
        columnNumber: 8
    }, this);
}
}),"[project]/src/registry/tools.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "route",
    ()=>route,
    "tools",
    ()=>tools
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$business$2d$tools$2f$gst$2d$calculator$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/business-tools/gst-calculator/config.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$calculator$2d$tools$2f$age$2d$calculator$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/calculator-tools/age-calculator/config.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$developer$2d$tools$2f$json$2d$formatter$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/developer-tools/json-formatter/config.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$government$2d$exam$2d$tools$2f$photo$2d$resizer$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/government-exam-tools/photo-resizer/config.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$image$2d$tools$2f$image$2d$compressor$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/image-tools/image-compressor/config.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$image$2d$tools$2f$image$2d$resizer$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/image-tools/image-resizer/config.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$pdf$2d$tools$2f$merge$2d$pdf$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/pdf-tools/merge-pdf/config.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$pdf$2d$tools$2f$split$2d$pdf$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/pdf-tools/split-pdf/config.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$seo$2d$tools$2f$meta$2d$tag$2d$generator$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/seo-tools/meta-tag-generator/config.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$student$2d$tools$2f$percentage$2d$calculator$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/student-tools/percentage-calculator/config.ts [app-ssr] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
const tools = [
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$business$2d$tools$2f$gst$2d$calculator$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$calculator$2d$tools$2f$age$2d$calculator$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$developer$2d$tools$2f$json$2d$formatter$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$government$2d$exam$2d$tools$2f$photo$2d$resizer$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$image$2d$tools$2f$image$2d$compressor$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$image$2d$tools$2f$image$2d$resizer$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$pdf$2d$tools$2f$merge$2d$pdf$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$pdf$2d$tools$2f$split$2d$pdf$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$seo$2d$tools$2f$meta$2d$tag$2d$generator$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$student$2d$tools$2f$percentage$2d$calculator$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]
];
const route = (t)=>"/" + t.category + "/" + t.slug;
}),"[project]/src/tools/business-tools/gst-calculator/config.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const __TURBOPACK__default__export__ = {
    "category": "business-tools",
    "slug": "gst-calculator",
    "name": "GST Calculator",
    "icon": "🧾",
    "description": "Add GST to a price or extract it from a GST-inclusive total.",
    "status": "live"
};
}),"[project]/src/tools/calculator-tools/age-calculator/config.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const __TURBOPACK__default__export__ = {
    "category": "calculator-tools",
    "slug": "age-calculator",
    "name": "Age Calculator",
    "icon": "🎂",
    "description": "Find exact age in years, months and days on any date.",
    "status": "live"
};
}),"[project]/src/tools/developer-tools/json-formatter/config.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const __TURBOPACK__default__export__ = {
    "category": "developer-tools",
    "slug": "json-formatter",
    "name": "JSON Formatter",
    "icon": "{ }",
    "description": "Format, minify and validate JSON.",
    "status": "live"
};
}),"[project]/src/tools/government-exam-tools/photo-resizer/config.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const __TURBOPACK__default__export__ = {
    "category": "government-exam-tools",
    "slug": "photo-resizer",
    "name": "Exam Photo Resizer",
    "icon": "🪪",
    "description": "Make a photo or signature match a form’s pixel and KB limits.",
    "status": "live"
};
}),"[project]/src/tools/image-tools/image-compressor/config.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const __TURBOPACK__default__export__ = {
    "category": "image-tools",
    "slug": "image-compressor",
    "name": "Image Compressor",
    "icon": "🗜️",
    "description": "Reduce image file size and compare before and after.",
    "status": "live"
};
}),"[project]/src/tools/image-tools/image-resizer/config.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const __TURBOPACK__default__export__ = {
    "category": "image-tools",
    "slug": "image-resizer",
    "name": "Image Resizer",
    "icon": "📐",
    "description": "Change a picture’s width and height and pick its format.",
    "status": "live"
};
}),"[project]/src/tools/pdf-tools/merge-pdf/config.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const __TURBOPACK__default__export__ = {
    "category": "pdf-tools",
    "slug": "merge-pdf",
    "name": "Merge PDF",
    "icon": "📑",
    "description": "Join several PDF files into one, in the order you choose.",
    "status": "live"
};
}),"[project]/src/tools/pdf-tools/split-pdf/config.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const __TURBOPACK__default__export__ = {
    "category": "pdf-tools",
    "slug": "split-pdf",
    "name": "Split PDF",
    "icon": "✂️",
    "description": "Extract a page range from a PDF into a new file.",
    "status": "live"
};
}),"[project]/src/tools/seo-tools/meta-tag-generator/config.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const __TURBOPACK__default__export__ = {
    "category": "seo-tools",
    "slug": "meta-tag-generator",
    "name": "Meta Tag Generator",
    "icon": "🏷️",
    "description": "Create title, description, canonical and Open Graph tags.",
    "status": "live"
};
}),"[project]/src/tools/student-tools/percentage-calculator/config.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const __TURBOPACK__default__export__ = {
    "category": "student-tools",
    "slug": "percentage-calculator",
    "name": "Percentage Calculator",
    "icon": "💯",
    "description": "Turn marks into a percentage.",
    "status": "live"
};
})];})()

//# sourceMappingURL=_01g1sipho1c1r._.js.map