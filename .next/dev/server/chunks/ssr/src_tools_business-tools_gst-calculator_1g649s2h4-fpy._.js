module.exports=["[project]/src/tools/business-tools/gst-calculator/Tool.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Tool
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$business$2d$tools$2f$gst$2d$calculator$2f$logic$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/business-tools/gst-calculator/logic.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
function Tool() {
    const [a, setA] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(""), [rate, setRate] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("18"), [inc, setInc] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const x = a && +a >= 0 && +rate >= 0 ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$business$2d$tools$2f$gst$2d$calculator$2f$logic$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["gst"])(+a, +rate, inc) : null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                children: [
                    "Amount (₹)",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        type: "number",
                        min: "0",
                        value: a,
                        onChange: (e)=>setA(e.target.value)
                    }, void 0, false, {
                        fileName: "[project]/src/tools/business-tools/gst-calculator/Tool.tsx",
                        lineNumber: 5,
                        columnNumber: 29
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/tools/business-tools/gst-calculator/Tool.tsx",
                lineNumber: 5,
                columnNumber: 12
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                children: [
                    "GST rate (%)",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        type: "number",
                        min: "0",
                        value: rate,
                        onChange: (e)=>setRate(e.target.value)
                    }, void 0, false, {
                        fileName: "[project]/src/tools/business-tools/gst-calculator/Tool.tsx",
                        lineNumber: 5,
                        columnNumber: 131
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/tools/business-tools/gst-calculator/Tool.tsx",
                lineNumber: 5,
                columnNumber: 112
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        type: "checkbox",
                        checked: inc,
                        onChange: (e)=>setInc(e.target.checked)
                    }, void 0, false, {
                        fileName: "[project]/src/tools/business-tools/gst-calculator/Tool.tsx",
                        lineNumber: 5,
                        columnNumber: 227
                    }, this),
                    " Amount already includes GST"
                ]
            }, void 0, true, {
                fileName: "[project]/src/tools/business-tools/gst-calculator/Tool.tsx",
                lineNumber: 5,
                columnNumber: 220
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                role: "status",
                className: "text-xl font-bold mt-3",
                children: x && `Net ₹${x.net.toFixed(2)} | GST ₹${x.tax.toFixed(2)} (CGST and SGST ₹${(x.tax / 2).toFixed(2)} each) | Total ₹${x.total.toFixed(2)}`
            }, void 0, false, {
                fileName: "[project]/src/tools/business-tools/gst-calculator/Tool.tsx",
                lineNumber: 5,
                columnNumber: 340
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/tools/business-tools/gst-calculator/Tool.tsx",
        lineNumber: 5,
        columnNumber: 7
    }, this);
}
}),"[project]/src/tools/business-tools/gst-calculator/logic.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "gst",
    ()=>gst
]);
function gst(n, r, inc) {
    const tax = inc ? n * r / (100 + r) : n * r / 100, net = inc ? n - tax : n;
    return {
        net,
        tax,
        total: net + tax
    };
}
}),"[project]/src/tools/business-tools/gst-calculator/Tool.tsx [app-ssr] (ecmascript, next/dynamic entry)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/tools/business-tools/gst-calculator/Tool.tsx [app-ssr] (ecmascript)"));
})];

//# sourceMappingURL=src_tools_business-tools_gst-calculator_1g649s2h4-fpy._.js.map