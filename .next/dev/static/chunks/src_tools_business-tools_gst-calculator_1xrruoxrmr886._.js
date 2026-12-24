(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/tools/business-tools/gst-calculator/Tool.tsx [app-client] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Tool
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$business$2d$tools$2f$gst$2d$calculator$2f$logic$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/tools/business-tools/gst-calculator/logic.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function Tool() {
    _s();
    const [a, setA] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(""), [rate, setRate] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("18"), [inc, setInc] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const x = a && +a >= 0 && +rate >= 0 ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$tools$2f$business$2d$tools$2f$gst$2d$calculator$2f$logic$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["gst"])(+a, +rate, inc) : null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                children: [
                    "Amount (₹)",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                children: [
                    "GST rate (%)",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
_s(Tool, "XbIXO5OWsO5mNIxWM/M+69flKe8=");
_c = Tool;
var _c;
__turbopack_context__.k.register(_c, "Tool");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/tools/business-tools/gst-calculator/logic.ts [app-client] (ecmascript)",((__turbopack_context__) => {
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/tools/business-tools/gst-calculator/Tool.tsx [app-client] (ecmascript, next/dynamic entry)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/tools/business-tools/gst-calculator/Tool.tsx [app-client] (ecmascript)"));
})]);

//# sourceMappingURL=src_tools_business-tools_gst-calculator_1xrruoxrmr886._.js.map