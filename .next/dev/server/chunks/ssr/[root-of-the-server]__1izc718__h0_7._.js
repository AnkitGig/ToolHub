module.exports=[(()=>{"use strict";return["[project]/src/app/[category]/[tool]/page.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Page,
    "dynamicParams",
    ()=>dynamicParams,
    "generateMetadata",
    ()=>generateMetadata,
    "generateStaticParams",
    ()=>generateStaticParams
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$tools$2f$ToolRunner$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/tools/ToolRunner.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$categories$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/categories/index.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$registry$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/registry/content.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$registry$2f$tools$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/registry/tools.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seo$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/seo.tsx [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$site$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/site.ts [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
const dynamicParams = false;
const generateStaticParams = ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$registry$2f$tools$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["tools"].map((t)=>({
            category: t.category,
            tool: t.slug
        }));
const find = async (p)=>{
    const { category, tool } = await p;
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$registry$2f$tools$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["tools"].find((t)=>t.category === category && t.slug === tool) ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
};
async function generateMetadata({ params }) {
    const t = await find(params);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seo$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["meta"])(`${t.name} online | ToolsHub`, t.description, (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$registry$2f$tools$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["route"])(t));
}
async function Page({ params }) {
    const t = await find(params);
    const c = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$registry$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["content"][t.slug];
    const related = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$registry$2f$tools$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["tools"].filter((x)=>x !== t).sort((a, b)=>+(b.category === t.category) - +(a.category === t.category)).slice(0, 3);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seo$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Crumbs"], {
                items: [
                    [
                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$categories$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["categories"][t.category][0],
                        `/${t.category}`
                    ],
                    [
                        t.name,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$registry$2f$tools$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["route"])(t)
                    ]
                ]
            }, void 0, false, {
                fileName: "[project]/src/app/[category]/[tool]/page.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                children: t.name
            }, void 0, false, {
                fileName: "[project]/src/app/[category]/[tool]/page.tsx",
                lineNumber: 13,
                columnNumber: 91
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "my-3",
                children: t.description
            }, void 0, false, {
                fileName: "[project]/src/app/[category]/[tool]/page.tsx",
                lineNumber: 13,
                columnNumber: 108
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "box",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$tools$2f$ToolRunner$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                    slug: t.slug
                }, void 0, false, {
                    fileName: "[project]/src/app/[category]/[tool]/page.tsx",
                    lineNumber: 14,
                    columnNumber: 22
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/[category]/[tool]/page.tsx",
                lineNumber: 14,
                columnNumber: 1
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "What it does"
            }, void 0, false, {
                fileName: "[project]/src/app/[category]/[tool]/page.tsx",
                lineNumber: 15,
                columnNumber: 1
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: c.about
            }, void 0, false, {
                fileName: "[project]/src/app/[category]/[tool]/page.tsx",
                lineNumber: 15,
                columnNumber: 22
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "How to use it"
            }, void 0, false, {
                fileName: "[project]/src/app/[category]/[tool]/page.tsx",
                lineNumber: 15,
                columnNumber: 38
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                className: "list-decimal pl-5",
                children: c.steps.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        children: s
                    }, s, false, {
                        fileName: "[project]/src/app/[category]/[tool]/page.tsx",
                        lineNumber: 15,
                        columnNumber: 110
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/app/[category]/[tool]/page.tsx",
                lineNumber: 15,
                columnNumber: 60
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "Features and benefits"
            }, void 0, false, {
                fileName: "[project]/src/app/[category]/[tool]/page.tsx",
                lineNumber: 15,
                columnNumber: 137
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: c.benefits
            }, void 0, false, {
                fileName: "[project]/src/app/[category]/[tool]/page.tsx",
                lineNumber: 15,
                columnNumber: 167
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seo$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Faq"], {
                items: c.faqs
            }, void 0, false, {
                fileName: "[project]/src/app/[category]/[tool]/page.tsx",
                lineNumber: 15,
                columnNumber: 186
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "Related tools"
            }, void 0, false, {
                fileName: "[project]/src/app/[category]/[tool]/page.tsx",
                lineNumber: 16,
                columnNumber: 1
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "flex flex-wrap gap-4",
                children: related.map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        className: "underline",
                        href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$registry$2f$tools$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["route"])(x),
                        children: x.name
                    }, x.slug, false, {
                        fileName: "[project]/src/app/[category]/[tool]/page.tsx",
                        lineNumber: 16,
                        columnNumber: 75
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/app/[category]/[tool]/page.tsx",
                lineNumber: 16,
                columnNumber: 23
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seo$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Ld"], {
                data: {
                    "@context": "https://schema.org",
                    "@type": "WebApplication",
                    name: t.name,
                    url: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$site$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SITE"] + (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$registry$2f$tools$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["route"])(t),
                    description: t.description,
                    applicationCategory: "UtilitiesApplication",
                    operatingSystem: "Any"
                }
            }, void 0, false, {
                fileName: "[project]/src/app/[category]/[tool]/page.tsx",
                lineNumber: 17,
                columnNumber: 1
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/[category]/[tool]/page.tsx",
        lineNumber: 13,
        columnNumber: 7
    }, this);
}
}),"[project]/src/components/tools/ToolRunner.tsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/src/components/tools/ToolRunner.tsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/tools/ToolRunner.tsx", "default");
}),"[project]/src/components/tools/ToolRunner.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$tools$2f$ToolRunner$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/components/tools/ToolRunner.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$tools$2f$ToolRunner$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),"[project]/src/registry/content.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "content",
    ()=>content
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$business$2d$tools$2f$gst$2d$calculator$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/business-tools/gst-calculator/content.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$calculator$2d$tools$2f$age$2d$calculator$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/calculator-tools/age-calculator/content.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$developer$2d$tools$2f$json$2d$formatter$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/developer-tools/json-formatter/content.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$government$2d$exam$2d$tools$2f$photo$2d$resizer$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/government-exam-tools/photo-resizer/content.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$image$2d$tools$2f$image$2d$compressor$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/image-tools/image-compressor/content.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$image$2d$tools$2f$image$2d$resizer$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/image-tools/image-resizer/content.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$pdf$2d$tools$2f$merge$2d$pdf$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/pdf-tools/merge-pdf/content.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$pdf$2d$tools$2f$split$2d$pdf$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/pdf-tools/split-pdf/content.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$seo$2d$tools$2f$meta$2d$tag$2d$generator$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/seo-tools/meta-tag-generator/content.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$student$2d$tools$2f$percentage$2d$calculator$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/student-tools/percentage-calculator/content.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$business$2d$tools$2f$gst$2d$calculator$2f$faq$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/business-tools/gst-calculator/faq.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$calculator$2d$tools$2f$age$2d$calculator$2f$faq$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/calculator-tools/age-calculator/faq.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$developer$2d$tools$2f$json$2d$formatter$2f$faq$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/developer-tools/json-formatter/faq.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$government$2d$exam$2d$tools$2f$photo$2d$resizer$2f$faq$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/government-exam-tools/photo-resizer/faq.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$image$2d$tools$2f$image$2d$compressor$2f$faq$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/image-tools/image-compressor/faq.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$image$2d$tools$2f$image$2d$resizer$2f$faq$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/image-tools/image-resizer/faq.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$pdf$2d$tools$2f$merge$2d$pdf$2f$faq$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/pdf-tools/merge-pdf/faq.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$pdf$2d$tools$2f$split$2d$pdf$2f$faq$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/pdf-tools/split-pdf/faq.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$seo$2d$tools$2f$meta$2d$tag$2d$generator$2f$faq$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/seo-tools/meta-tag-generator/faq.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$student$2d$tools$2f$percentage$2d$calculator$2f$faq$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/student-tools/percentage-calculator/faq.ts [app-rsc] (ecmascript)");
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
const content = {
    "gst-calculator": {
        ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$business$2d$tools$2f$gst$2d$calculator$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
        faqs: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$business$2d$tools$2f$gst$2d$calculator$2f$faq$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"]
    },
    "age-calculator": {
        ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$calculator$2d$tools$2f$age$2d$calculator$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
        faqs: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$calculator$2d$tools$2f$age$2d$calculator$2f$faq$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"]
    },
    "json-formatter": {
        ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$developer$2d$tools$2f$json$2d$formatter$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
        faqs: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$developer$2d$tools$2f$json$2d$formatter$2f$faq$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"]
    },
    "photo-resizer": {
        ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$government$2d$exam$2d$tools$2f$photo$2d$resizer$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
        faqs: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$government$2d$exam$2d$tools$2f$photo$2d$resizer$2f$faq$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"]
    },
    "image-compressor": {
        ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$image$2d$tools$2f$image$2d$compressor$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
        faqs: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$image$2d$tools$2f$image$2d$compressor$2f$faq$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"]
    },
    "image-resizer": {
        ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$image$2d$tools$2f$image$2d$resizer$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
        faqs: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$image$2d$tools$2f$image$2d$resizer$2f$faq$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"]
    },
    "merge-pdf": {
        ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$pdf$2d$tools$2f$merge$2d$pdf$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
        faqs: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$pdf$2d$tools$2f$merge$2d$pdf$2f$faq$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"]
    },
    "split-pdf": {
        ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$pdf$2d$tools$2f$split$2d$pdf$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
        faqs: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$pdf$2d$tools$2f$split$2d$pdf$2f$faq$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"]
    },
    "meta-tag-generator": {
        ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$seo$2d$tools$2f$meta$2d$tag$2d$generator$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
        faqs: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$seo$2d$tools$2f$meta$2d$tag$2d$generator$2f$faq$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"]
    },
    "percentage-calculator": {
        ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$student$2d$tools$2f$percentage$2d$calculator$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
        faqs: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$student$2d$tools$2f$percentage$2d$calculator$2f$faq$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"]
    }
};
}),"[project]/src/registry/tools.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "route",
    ()=>route,
    "tools",
    ()=>tools
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$business$2d$tools$2f$gst$2d$calculator$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/business-tools/gst-calculator/config.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$calculator$2d$tools$2f$age$2d$calculator$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/calculator-tools/age-calculator/config.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$developer$2d$tools$2f$json$2d$formatter$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/developer-tools/json-formatter/config.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$government$2d$exam$2d$tools$2f$photo$2d$resizer$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/government-exam-tools/photo-resizer/config.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$image$2d$tools$2f$image$2d$compressor$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/image-tools/image-compressor/config.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$image$2d$tools$2f$image$2d$resizer$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/image-tools/image-resizer/config.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$pdf$2d$tools$2f$merge$2d$pdf$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/pdf-tools/merge-pdf/config.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$pdf$2d$tools$2f$split$2d$pdf$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/pdf-tools/split-pdf/config.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$seo$2d$tools$2f$meta$2d$tag$2d$generator$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/seo-tools/meta-tag-generator/config.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$student$2d$tools$2f$percentage$2d$calculator$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/student-tools/percentage-calculator/config.ts [app-rsc] (ecmascript)");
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
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$business$2d$tools$2f$gst$2d$calculator$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$calculator$2d$tools$2f$age$2d$calculator$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$developer$2d$tools$2f$json$2d$formatter$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$government$2d$exam$2d$tools$2f$photo$2d$resizer$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$image$2d$tools$2f$image$2d$compressor$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$image$2d$tools$2f$image$2d$resizer$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$pdf$2d$tools$2f$merge$2d$pdf$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$pdf$2d$tools$2f$split$2d$pdf$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$seo$2d$tools$2f$meta$2d$tag$2d$generator$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"],
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$student$2d$tools$2f$percentage$2d$calculator$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"]
];
const route = (t)=>"/" + t.category + "/" + t.slug;
}),"[project]/src/tools/business-tools/gst-calculator/config.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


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
}),"[project]/src/tools/business-tools/gst-calculator/content.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const __TURBOPACK__default__export__ = {
    "about": "Adding uses amount × rate ÷ 100. Extracting uses total × rate ÷ (100 + rate).",
    "steps": [
        "Enter the amount",
        "Enter the rate that applies",
        "Pick add or remove"
    ],
    "benefits": "Shows net, tax, total and an equal CGST and SGST split."
};
}),"[project]/src/tools/business-tools/gst-calculator/faq.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const faq = [
    [
        "Which rate applies to my item?",
        "Confirm it from the official GST rate schedule for its HSN or SAC code."
    ],
    [
        "What about IGST?",
        "For inter-state supply, the whole tax shown is IGST instead of CGST and SGST."
    ]
];
const __TURBOPACK__default__export__ = faq;
}),"[project]/src/tools/calculator-tools/age-calculator/config.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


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
}),"[project]/src/tools/calculator-tools/age-calculator/content.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const __TURBOPACK__default__export__ = {
    "about": "Counts completed calendar months from the birth date, then the remaining days.",
    "steps": [
        "Enter date of birth",
        "Choose the date to measure on",
        "Read the result"
    ],
    "benefits": "Useful for eligibility cut-off dates."
};
}),"[project]/src/tools/calculator-tools/age-calculator/faq.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const faq = [
    [
        "How are month ends handled?",
        "If a month lacks the birth day, its last day counts as the monthly mark."
    ],
    [
        "Can I check a past cut-off date?",
        "Yes. Set it in the second field."
    ]
];
const __TURBOPACK__default__export__ = faq;
}),"[project]/src/tools/developer-tools/json-formatter/config.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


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
}),"[project]/src/tools/developer-tools/json-formatter/content.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const __TURBOPACK__default__export__ = {
    "about": "Parses your text with the browser’s JSON engine and reports syntax errors.",
    "steps": [
        "Paste JSON",
        "Choose Format or Minify",
        "Copy the result"
    ],
    "benefits": "Your data is never sent anywhere."
};
}),"[project]/src/tools/developer-tools/json-formatter/faq.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const faq = [
    [
        "Why are comments rejected?",
        "Standard JSON does not allow comments or trailing commas."
    ],
    [
        "Are large integers safe?",
        "Integers beyond 9,007,199,254,740,991 lose precision."
    ]
];
const __TURBOPACK__default__export__ = faq;
}),"[project]/src/tools/government-exam-tools/photo-resizer/config.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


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
}),"[project]/src/tools/government-exam-tools/photo-resizer/content.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const __TURBOPACK__default__export__ = {
    "about": "Crops from the centre to your required shape, then lowers JPG quality until the file fits the KB limit.",
    "steps": [
        "Read the limits in the official notification",
        "Enter width, height and maximum KB",
        "Upload, check the preview and download"
    ],
    "benefits": "Works for any exam because you enter the limits yourself."
};
}),"[project]/src/tools/government-exam-tools/photo-resizer/faq.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const faq = [
    [
        "Which size does my exam need?",
        "Check the current official notification. Limits differ and change."
    ],
    [
        "Does it enforce a minimum KB?",
        "No. Check the file size shown against any minimum on your form."
    ]
];
const __TURBOPACK__default__export__ = faq;
}),"[project]/src/tools/image-tools/image-compressor/config.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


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
}),"[project]/src/tools/image-tools/image-compressor/content.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const __TURBOPACK__default__export__ = {
    "about": "Re-encodes your picture as JPG or WebP at the quality you set, then shows how much space was saved.",
    "steps": [
        "Upload an image",
        "Move the quality slider",
        "Compare sizes and download"
    ],
    "benefits": "Instant size comparison with no upload to a server."
};
}),"[project]/src/tools/image-tools/image-compressor/faq.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const faq = [
    [
        "What quality should I use?",
        "Start near 75% and check fine text and edges."
    ],
    [
        "Can the result be larger?",
        "Yes, if the original was already heavily compressed. Keep the original then."
    ]
];
const __TURBOPACK__default__export__ = faq;
}),"[project]/src/tools/image-tools/image-resizer/config.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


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
}),"[project]/src/tools/image-tools/image-resizer/content.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const __TURBOPACK__default__export__ = {
    "about": "Redraws your image at exact pixel dimensions, for profile pictures, listings or web pages.",
    "steps": [
        "Upload an image",
        "Enter width and height, with the ratio locked if wanted",
        "Choose a format and download"
    ],
    "benefits": "Custom sizes, ratio lock, and JPG, PNG or WebP output."
};
}),"[project]/src/tools/image-tools/image-resizer/faq.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const faq = [
    [
        "Will enlarging add detail?",
        "No. Making a small picture bigger softens it."
    ],
    [
        "Why did transparency turn white?",
        "JPG has no transparency. Choose PNG or WebP to keep it."
    ]
];
const __TURBOPACK__default__export__ = faq;
}),"[project]/src/tools/pdf-tools/merge-pdf/config.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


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
}),"[project]/src/tools/pdf-tools/merge-pdf/content.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const __TURBOPACK__default__export__ = {
    "about": "Copies every page of each file into one new document, so reports, receipts or scanned forms travel as a single attachment.",
    "steps": [
        "Choose two or more PDFs",
        "Arrange them with the Up button",
        "Select Merge PDF and download"
    ],
    "benefits": "Files stay on your device. Page sizes and orientation are kept."
};
}),"[project]/src/tools/pdf-tools/merge-pdf/faq.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const faq = [
    [
        "Can I merge locked PDFs?",
        "No. Password-protected files are rejected. Remove the password with the owner’s permission first."
    ],
    [
        "Are bookmarks and forms kept?",
        "Pages are copied, but bookmarks and fillable form behaviour may be lost."
    ]
];
const __TURBOPACK__default__export__ = faq;
}),"[project]/src/tools/pdf-tools/split-pdf/config.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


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
}),"[project]/src/tools/pdf-tools/split-pdf/content.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const __TURBOPACK__default__export__ = {
    about: "Copies the pages you choose into a new PDF. Your original file stays unchanged.",
    steps: [
        "Choose a PDF",
        "Enter the first and last page",
        "Download the new file"
    ],
    benefits: "Runs in your browser, so the file is not uploaded."
};
}),"[project]/src/tools/pdf-tools/split-pdf/faq.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const faq = [
    [
        "Can I split a locked PDF?",
        "No. Remove the password first, if you have permission."
    ]
];
const __TURBOPACK__default__export__ = faq;
}),"[project]/src/tools/seo-tools/meta-tag-generator/config.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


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
}),"[project]/src/tools/seo-tools/meta-tag-generator/content.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const __TURBOPACK__default__export__ = {
    "about": "Builds escaped HTML tags from your page details, ready for the document head.",
    "steps": [
        "Enter title, description and URL",
        "Check the character counts",
        "Copy the tags into your page"
    ],
    "benefits": "Covers search and social previews in one step."
};
}),"[project]/src/tools/seo-tools/meta-tag-generator/faq.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const faq = [
    [
        "How long should a title be?",
        "About 50 to 60 characters usually displays well, though width varies."
    ],
    [
        "Will tags guarantee rankings?",
        "No. They describe your page; content and usefulness matter more."
    ]
];
const __TURBOPACK__default__export__ = faq;
}),"[project]/src/tools/student-tools/percentage-calculator/config.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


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
}),"[project]/src/tools/student-tools/percentage-calculator/content.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const __TURBOPACK__default__export__ = {
    "about": "Divides marks obtained by maximum marks and multiplies by 100.",
    "steps": [
        "Enter marks obtained",
        "Enter maximum marks",
        "Read the percentage"
    ],
    "benefits": "Accepts decimals and flags impossible totals."
};
}),"[project]/src/tools/student-tools/percentage-calculator/faq.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const faq = [
    [
        "How do I combine subjects?",
        "Add all obtained marks and all maximum marks first."
    ],
    [
        "Is percentage the same as percentile?",
        "No. Percentile ranks you against other candidates."
    ]
];
const __TURBOPACK__default__export__ = faq;
})]})(),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[project]/src/app/[category]/[tool]/page.tsx [app-rsc] (ecmascript, Next.js Server Component)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/[category]/[tool]/page.tsx [app-rsc] (ecmascript)"));
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__1izc718__h0_7._.js.map