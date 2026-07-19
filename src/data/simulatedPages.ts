import { SimulatedPage, SimulatedDOMNode } from "../types";

// Page 1: Product Card Grid Component
const getProductGridPage = (): SimulatedPage => {
  const nodes: Record<string, SimulatedDOMNode> = {
    "root": {
      id: "root",
      tagName: "DIV",
      idAttribute: "product-container",
      classes: ["p-5", "bg-slate-50", "rounded-2xl", "border", "border-slate-100", "w-full", "max-w-xl", "mx-auto"],
      attributes: { "class": "p-5 bg-slate-50 rounded-2xl border border-slate-100 w-full max-w-xl mx-auto" },
      children: ["header", "grid"],
      parentId: null,
      styles: [
        { name: "display", value: "block", applied: true, source: "user agent" },
        { name: "padding", value: "20px", applied: true, source: "p-5" },
        { name: "background-color", value: "rgb(248, 250, 252)", applied: true, source: "bg-slate-50" },
        { name: "border-radius", value: "16px", applied: true, source: "rounded-2xl" },
        { name: "max-width", value: "36rem", applied: true, source: "max-w-xl" },
        { name: "z-index", value: "10", applied: false, source: "inline", reason: "Ignored: z-index has no effect because position is 'static' (must be relative, absolute, fixed, or sticky)" }
      ],
      computedStyles: {
        display: "block",
        padding: "20px",
        backgroundColor: "rgb(248, 250, 252)",
        borderRadius: "16px",
        maxWidth: "36rem",
        position: "static"
      }
    },
    "header": {
      id: "header",
      tagName: "HEADER",
      idAttribute: "",
      classes: ["flex", "justify-between", "items-center", "pb-4", "mb-4", "border-b", "border-slate-200"],
      attributes: { "class": "flex justify-between items-center pb-4 mb-4 border-b border-slate-200" },
      children: ["header-title", "header-badge"],
      parentId: "root",
      componentBoundary: "SectionHeader",
      styles: [
        { name: "display", value: "flex", applied: true, source: "flex" },
        { name: "justify-content", value: "space-between", applied: true, source: "justify-between" },
        { name: "align-items", value: "center", applied: true, source: "items-center" },
        { name: "border-bottom-width", value: "1px", applied: true, source: "border-b" },
        { name: "float", value: "left", applied: false, source: "user stylesheet", reason: "Ignored: float has no effect on flex items" }
      ],
      computedStyles: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottomWidth: "1px",
        borderBottomColor: "rgb(226, 232, 240)"
      }
    },
    "header-title": {
      id: "header-title",
      tagName: "H3",
      idAttribute: "",
      classes: ["text-lg", "font-bold", "text-slate-900"],
      attributes: { "class": "text-lg font-bold text-slate-900" },
      children: [],
      parentId: "header",
      textContent: "Featured Product",
      styles: [
        { name: "font-size", value: "1.125rem", applied: true, source: "text-lg" },
        { name: "font-weight", value: "700", applied: true, source: "font-bold" },
        { name: "color", value: "rgb(15, 23, 42)", applied: true, source: "text-slate-900" },
        { name: "color", value: "rgb(100, 116, 139)", applied: false, source: "parent-inheritance", reason: "Overridden by higher specificity rule (.text-slate-900)" }
      ],
      computedStyles: {
        fontSize: "1.125rem",
        fontWeight: "700",
        color: "rgb(15, 23, 42)"
      }
    },
    "header-badge": {
      id: "header-badge",
      tagName: "SPAN",
      idAttribute: "",
      classes: ["text-xs", "font-semibold", "bg-indigo-100", "text-indigo-800", "px-2.5", "py-0.5", "rounded-full"],
      attributes: { "class": "text-xs font-semibold bg-indigo-100 text-indigo-800 px-2.5 py-0.5 rounded-full" },
      children: [],
      parentId: "header",
      textContent: "Hot Deal",
      componentBoundary: "Badge",
      styles: [
        { name: "font-size", value: "0.75rem", applied: true, source: "text-xs" },
        { name: "background-color", value: "rgb(224, 231, 255)", applied: true, source: "bg-indigo-100" },
        { name: "color", value: "rgb(55, 48, 163)", applied: true, source: "text-indigo-800" },
        { name: "padding-left", value: "0.625rem", applied: true, source: "px-2.5" },
        { name: "width", value: "120px", applied: false, source: "inline", reason: "Ignored: width has no effect on display: inline elements (must be block or inline-block)" },
        { name: "margin-top", value: "10px", applied: false, source: "inline", reason: "Ignored: vertical margins are ignored on display: inline elements" }
      ],
      computedStyles: {
        fontSize: "0.75rem",
        backgroundColor: "rgb(224, 231, 255)",
        color: "rgb(55, 48, 163)",
        display: "inline"
      }
    },
    "grid": {
      id: "grid",
      tagName: "DIV",
      idAttribute: "card-layout",
      classes: ["flex", "flex-col", "gap-4"],
      attributes: { "class": "flex flex-col gap-4" },
      children: ["product-card"],
      parentId: "root",
      styles: [
        { name: "display", value: "flex", applied: true, source: "flex" },
        { name: "flex-direction", value: "column", applied: true, source: "flex-col" },
        { name: "gap", value: "1rem", applied: true, source: "gap-4" }
      ],
      computedStyles: {
        display: "flex",
        flexDirection: "column",
        gap: "1rem"
      }
    },
    "product-card": {
      id: "product-card",
      tagName: "DIV",
      idAttribute: "main-card",
      classes: ["bg-white", "rounded-xl", "border", "border-slate-200", "shadow-sm", "overflow-hidden"],
      attributes: { "class": "bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden" },
      children: ["image-wrapper", "card-info"],
      parentId: "grid",
      componentBoundary: "ProductCard",
      styles: [
        { name: "background-color", value: "white", applied: true, source: "bg-white" },
        { name: "border-radius", value: "12px", applied: true, source: "rounded-xl" },
        { name: "border", value: "1px solid rgb(226, 232, 240)", applied: true, source: "border-slate-200" },
        { name: "box-shadow", value: "0 1px 2px 0 rgb(0 0 0 / 0.05)", applied: true, source: "shadow-sm" }
      ],
      computedStyles: {
        backgroundColor: "rgb(255, 255, 255)",
        borderRadius: "12px",
        border: "1px solid rgb(226, 232, 240)",
        overflow: "hidden"
      }
    },
    "image-wrapper": {
      id: "image-wrapper",
      tagName: "DIV",
      idAttribute: "",
      classes: ["relative", "h-40", "bg-slate-100", "flex", "items-center", "justify-center"],
      attributes: { "class": "relative h-40 bg-slate-100 flex items-center justify-center" },
      children: ["product-img", "sale-badge"],
      parentId: "product-card",
      styles: [
        { name: "position", value: "relative", applied: true, source: "relative" },
        { name: "height", value: "10rem", applied: true, source: "h-40" },
        { name: "background-color", value: "rgb(241, 245, 249)", applied: true, source: "bg-slate-100" }
      ],
      computedStyles: {
        position: "relative",
        height: "10rem",
        backgroundColor: "rgb(241, 245, 249)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }
    },
    "product-img": {
      id: "product-img",
      tagName: "DIV",
      idAttribute: "",
      classes: ["w-full", "h-full", "bg-indigo-50", "flex", "flex-col", "items-center", "justify-center", "text-indigo-600"],
      attributes: { "class": "w-full h-full bg-indigo-50 flex flex-col items-center justify-center text-indigo-600" },
      children: ["img-icon", "img-tag"],
      parentId: "image-wrapper",
      componentBoundary: "ProductImage",
      styles: [
        { name: "width", value: "100%", applied: true, source: "w-full" },
        { name: "height", value: "100%", applied: true, source: "h-full" },
        { name: "background-color", value: "rgb(238, 242, 255)", applied: true, source: "bg-indigo-50" }
      ],
      computedStyles: {
        width: "100%",
        height: "100%",
        backgroundColor: "rgb(238, 242, 255)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center"
      }
    },
    "img-icon": {
      id: "img-icon",
      tagName: "SPAN",
      idAttribute: "",
      classes: ["text-4xl", "mb-1"],
      attributes: { "class": "text-4xl mb-1" },
      children: [],
      parentId: "product-img",
      textContent: "🎧",
      styles: [
        { name: "font-size", value: "2.25rem", applied: true, source: "text-4xl" }
      ],
      computedStyles: {
        fontSize: "2.25rem"
      }
    },
    "img-tag": {
      id: "img-tag",
      tagName: "SPAN",
      idAttribute: "",
      classes: ["text-xs", "font-medium", "tracking-wider", "uppercase"],
      attributes: { "class": "text-xs font-medium tracking-wider uppercase" },
      children: [],
      parentId: "product-img",
      textContent: "Audio Gear",
      styles: [
        { name: "font-size", value: "0.75rem", applied: true, source: "text-xs" },
        { name: "font-weight", value: "500", applied: true, source: "font-medium" }
      ],
      computedStyles: {
        fontSize: "0.75rem",
        fontWeight: "500",
        letterSpacing: "0.05em"
      }
    },
    "sale-badge": {
      id: "sale-badge",
      tagName: "DIV",
      idAttribute: "",
      classes: ["absolute", "top-2", "left-2", "bg-rose-500", "text-white", "text-2xs", "px-2", "py-0.5", "rounded", "font-bold"],
      attributes: { "class": "absolute top-2 left-2 bg-rose-500 text-white text-2xs px-2 py-0.5 rounded font-bold" },
      children: [],
      parentId: "image-wrapper",
      textContent: "-20% OFF",
      styles: [
        { name: "position", value: "absolute", applied: true, source: "absolute" },
        { name: "top", value: "0.5rem", applied: true, source: "top-2" },
        { name: "left", value: "0.5rem", applied: true, source: "left-2" },
        { name: "background-color", value: "rgb(244, 63, 94)", applied: true, source: "bg-rose-500" },
        { name: "float", value: "right", applied: false, source: "inline", reason: "Ignored: float has no effect because element is 'absolute' positioned" }
      ],
      computedStyles: {
        position: "absolute",
        top: "0.5rem",
        left: "0.5rem",
        backgroundColor: "rgb(244, 63, 94)",
        color: "rgb(255, 255, 255)",
        fontWeight: "700"
      }
    },
    "card-info": {
      id: "card-info",
      tagName: "DIV",
      idAttribute: "",
      classes: ["p-4"],
      attributes: { "class": "p-4" },
      children: ["brand-row", "item-title", "rating-row", "footer-row"],
      parentId: "product-card",
      styles: [
        { name: "padding", value: "1rem", applied: true, source: "p-4" }
      ],
      computedStyles: {
        padding: "1rem"
      }
    },
    "brand-row": {
      id: "brand-row",
      tagName: "SPAN",
      idAttribute: "",
      classes: ["text-2xs", "font-bold", "text-indigo-600", "uppercase", "tracking-widest"],
      attributes: { "class": "text-2xs font-bold text-indigo-600 uppercase tracking-widest" },
      children: [],
      parentId: "card-info",
      textContent: "Symphony Pro",
      styles: [
        { name: "color", value: "rgb(79, 70, 229)", applied: true, source: "text-indigo-600" },
        { name: "text-transform", value: "uppercase", applied: true, source: "uppercase" },
        { name: "letter-spacing", value: "0.1em", applied: true, source: "tracking-widest" }
      ],
      computedStyles: {
        color: "rgb(79, 70, 229)",
        textTransform: "uppercase",
        letterSpacing: "0.1em"
      }
    },
    "item-title": {
      id: "item-title",
      tagName: "H4",
      idAttribute: "",
      classes: ["text-md", "font-bold", "text-slate-800", "mt-1"],
      attributes: { "class": "text-md font-bold text-slate-800 mt-1" },
      children: [],
      parentId: "card-info",
      textContent: "Wireless ANC Headphones v2",
      styles: [
        { name: "font-size", value: "1rem", applied: true, source: "text-md" },
        { name: "font-weight", value: "700", applied: true, source: "font-bold" },
        { name: "color", value: "rgb(30, 41, 59)", applied: true, source: "text-slate-800" },
        { name: "margin-top", value: "0.25rem", applied: true, source: "mt-1" }
      ],
      computedStyles: {
        fontSize: "1rem",
        fontWeight: "700",
        color: "rgb(30, 41, 59)",
        marginTop: "0.25rem"
      }
    },
    "rating-row": {
      id: "rating-row",
      tagName: "DIV",
      idAttribute: "",
      classes: ["flex", "items-center", "gap-1", "mt-1.5"],
      attributes: { "class": "flex items-center gap-1 mt-1.5" },
      children: ["stars", "reviews-cnt"],
      parentId: "card-info",
      componentBoundary: "RatingBadge",
      styles: [
        { name: "display", value: "flex", applied: true, source: "flex" },
        { name: "align-items", value: "center", applied: true, source: "items-center" }
      ],
      computedStyles: {
        display: "flex",
        alignItems: "center",
        gap: "0.25rem"
      }
    },
    "stars": {
      id: "stars",
      tagName: "SPAN",
      idAttribute: "",
      classes: ["text-amber-400", "text-xs"],
      attributes: { "class": "text-amber-400 text-xs" },
      children: [],
      parentId: "rating-row",
      textContent: "⭐⭐⭐⭐⭐",
      styles: [
        { name: "color", value: "rgb(251, 191, 36)", applied: true, source: "text-amber-400" }
      ],
      computedStyles: {
        color: "rgb(251, 191, 36)"
      }
    },
    "reviews-cnt": {
      id: "reviews-cnt",
      tagName: "SPAN",
      idAttribute: "",
      classes: ["text-3xs", "text-slate-400", "ml-1"],
      attributes: { "class": "text-3xs text-slate-400 ml-1" },
      children: [],
      parentId: "rating-row",
      textContent: "(142 reviews)",
      styles: [
        { name: "font-size", value: "0.65rem", applied: true, source: "text-3xs" },
        { name: "color", value: "rgb(148, 163, 184)", applied: true, source: "text-slate-400" },
        { name: "margin-left", value: "0.25rem", applied: true, source: "ml-1" }
      ],
      computedStyles: {
        fontSize: "0.65rem",
        color: "rgb(148, 163, 184)"
      }
    },
    "footer-row": {
      id: "footer-row",
      tagName: "DIV",
      idAttribute: "",
      classes: ["flex", "justify-between", "items-center", "mt-4"],
      attributes: { "class": "flex justify-between items-center mt-4" },
      children: ["price-container", "buy-btn"],
      parentId: "card-info",
      styles: [
        { name: "display", value: "flex", applied: true, source: "flex" },
        { name: "justify-content", value: "space-between", applied: true, source: "justify-between" },
        { name: "align-items", value: "center", applied: true, source: "items-center" }
      ],
      computedStyles: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: "1rem"
      }
    },
    "price-container": {
      id: "price-container",
      tagName: "DIV",
      idAttribute: "",
      classes: ["flex", "items-baseline", "gap-1.5"],
      attributes: { "class": "flex items-baseline gap-1.5" },
      children: ["cur-price", "orig-price"],
      parentId: "footer-row",
      styles: [
        { name: "display", value: "flex", applied: true, source: "flex" },
        { name: "align-items", value: "baseline", applied: true, source: "items-baseline" }
      ],
      computedStyles: {
        display: "flex",
        alignItems: "baseline"
      }
    },
    "cur-price": {
      id: "cur-price",
      tagName: "SPAN",
      idAttribute: "",
      classes: ["text-xl", "font-black", "text-slate-900"],
      attributes: { "class": "text-xl font-black text-slate-900" },
      children: [],
      parentId: "price-container",
      textContent: "$199.99",
      styles: [
        { name: "font-size", value: "1.25rem", applied: true, source: "text-xl" },
        { name: "font-weight", value: "900", applied: true, source: "font-black" }
      ],
      computedStyles: {
        fontSize: "1.25rem",
        fontWeight: "900",
        color: "rgb(15, 23, 42)"
      }
    },
    "orig-price": {
      id: "orig-price",
      tagName: "SPAN",
      idAttribute: "",
      classes: ["text-xs", "text-slate-400", "line-through"],
      attributes: { "class": "text-xs text-slate-400 line-through" },
      children: [],
      parentId: "price-container",
      textContent: "$249.99",
      styles: [
        { name: "text-decoration", value: "line-through", applied: true, source: "line-through" },
        { name: "color", value: "rgb(148, 163, 184)", applied: true, source: "text-slate-400" },
        { name: "float", value: "left", applied: false, source: "inline-style", reason: "Ignored: float has no effect inside a flex container line item" }
      ],
      computedStyles: {
        fontSize: "0.75rem",
        color: "rgb(148, 163, 184)",
        textDecoration: "line-through"
      }
    },
    "buy-btn": {
      id: "buy-btn",
      tagName: "BUTTON",
      idAttribute: "",
      classes: ["bg-indigo-600", "hover:bg-indigo-700", "text-white", "px-4", "py-2", "rounded-lg", "text-xs", "font-semibold", "shadow-sm", "transition-colors"],
      attributes: { "class": "bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-xs font-semibold shadow-sm transition-colors" },
      children: [],
      parentId: "footer-row",
      textContent: "Add to Cart",
      componentBoundary: "BuyButton",
      styles: [
        { name: "background-color", value: "rgb(79, 70, 229)", applied: true, source: "bg-indigo-600" },
        { name: "color", value: "white", applied: true, source: "text-white" },
        { name: "padding", value: "8px 16px", applied: true, source: "px-4 py-2" },
        { name: "border-radius", value: "8px", applied: true, source: "rounded-lg" },
        { name: "align-self", value: "stretch", applied: false, source: "inline", reason: "Ignored: overridden by parent align-items: center" },
        { name: "z-index", value: "50", applied: false, source: "inline", reason: "Ignored: z-index has no effect on static layout elements" }
      ],
      computedStyles: {
        backgroundColor: "rgb(79, 70, 229)",
        color: "rgb(255, 255, 255)",
        padding: "8px 16px",
        borderRadius: "8px"
      }
    }
  };

  return {
    id: "product-grid",
    name: "Product Listing Grid",
    description: "A card displaying a featured headphone listing with sales tags and CTA.",
    html: `<div id="product-container" class="p-5 bg-slate-50 rounded-2xl ...">
  <header class="flex justify-between items-center ...">
    <h3 class="text-lg font-bold text-slate-900">Featured Product</h3>
    <span class="text-xs bg-indigo-100 text-indigo-800 ...">Hot Deal</span>
  </header>
  <div id="card-layout" class="flex flex-col gap-4">
    <div id="main-card" class="bg-white rounded-xl border ...">
       ...
    </div>
  </div>
</div>`,
    nodes,
    rootId: "root"
  };
};

// Page 2: Profile Form & Form boundary highlights
const getProfileFormPage = (): SimulatedPage => {
  const nodes: Record<string, SimulatedDOMNode> = {
    "root": {
      id: "root",
      tagName: "DIV",
      idAttribute: "profile-card",
      classes: ["p-6", "bg-white", "rounded-2xl", "border", "border-slate-200", "shadow-sm", "max-w-md", "mx-auto"],
      attributes: { "class": "p-6 bg-white rounded-2xl border border-slate-200 shadow-sm max-w-md mx-auto" },
      children: ["header", "form-body"],
      parentId: null,
      styles: [
        { name: "background-color", value: "white", applied: true, source: "bg-white" },
        { name: "padding", value: "24px", applied: true, source: "p-6" },
        { name: "border-radius", value: "16px", applied: true, source: "rounded-2xl" }
      ],
      computedStyles: {
        backgroundColor: "rgb(255, 255, 255)",
        padding: "24px",
        borderRadius: "16px"
      }
    },
    "header": {
      id: "header",
      tagName: "DIV",
      idAttribute: "",
      classes: ["mb-5"],
      attributes: { "class": "mb-5" },
      children: ["header-title", "header-subtitle"],
      parentId: "root",
      componentBoundary: "HeaderBlock",
      styles: [
        { name: "margin-bottom", value: "1.25rem", applied: true, source: "mb-5" }
      ],
      computedStyles: {
        marginBottom: "1.25rem"
      }
    },
    "header-title": {
      id: "header-title",
      tagName: "H2",
      idAttribute: "",
      classes: ["text-md", "font-bold", "text-slate-900"],
      attributes: { "class": "text-md font-bold text-slate-900" },
      children: [],
      parentId: "header",
      textContent: "Developer Account Settings",
      styles: [
        { name: "font-size", value: "1.125rem", applied: true, source: "text-md" },
        { name: "font-weight", value: "700", applied: true, source: "font-bold" }
      ],
      computedStyles: {
        fontSize: "1.125rem",
        fontWeight: "700",
        color: "rgb(15, 23, 42)"
      }
    },
    "header-subtitle": {
      id: "header-subtitle",
      tagName: "P",
      idAttribute: "",
      classes: ["text-2xs", "text-slate-500", "mt-1"],
      attributes: { "class": "text-2xs text-slate-500 mt-1" },
      children: [],
      parentId: "header",
      textContent: "Configure your profile parameters and boundaries.",
      styles: [
        { name: "font-size", value: "0.75rem", applied: true, source: "text-2xs" },
        { name: "color", value: "rgb(100, 116, 139)", applied: true, source: "text-slate-500" }
      ],
      computedStyles: {
        fontSize: "0.75rem",
        color: "rgb(100, 116, 139)"
      }
    },
    "form-body": {
      id: "form-body",
      tagName: "FORM",
      idAttribute: "settings-form",
      classes: ["flex", "flex-col", "gap-4"],
      attributes: { "class": "flex flex-col gap-4", "onSubmit": "return false;" },
      children: ["field-1", "field-2", "checkbox-row", "btn-group"],
      parentId: "root",
      styles: [
        { name: "display", value: "flex", applied: true, source: "flex" },
        { name: "flex-direction", value: "column", applied: true, source: "flex-col" },
        { name: "gap", value: "1rem", applied: true, source: "gap-4" }
      ],
      computedStyles: {
        display: "flex",
        flexDirection: "column",
        gap: "1rem"
      }
    },
    "field-1": {
      id: "field-1",
      tagName: "DIV",
      idAttribute: "",
      classes: ["flex", "flex-col", "gap-1"],
      attributes: { "class": "flex flex-col gap-1" },
      children: ["label-1", "input-1"],
      parentId: "form-body",
      componentBoundary: "FormGroup",
      styles: [
        { name: "display", value: "flex", applied: true, source: "flex" },
        { name: "flex-direction", value: "column", applied: true, source: "flex-col" }
      ],
      computedStyles: {
        display: "flex",
        flexDirection: "column"
      }
    },
    "label-1": {
      id: "label-1",
      tagName: "LABEL",
      idAttribute: "",
      classes: ["text-2xs", "font-semibold", "text-slate-700"],
      attributes: { "class": "text-2xs font-semibold text-slate-700", "for": "name-input" },
      children: [],
      parentId: "field-1",
      textContent: "Username",
      styles: [
        { name: "font-size", value: "0.75rem", applied: true, source: "text-2xs" },
        { name: "font-weight", value: "600", applied: true, source: "font-semibold" }
      ],
      computedStyles: {
        fontSize: "0.75rem",
        fontWeight: "600",
        color: "rgb(51, 65, 85)"
      }
    },
    "input-1": {
      id: "input-1",
      tagName: "INPUT",
      idAttribute: "name-input",
      classes: ["border", "border-slate-200", "rounded-lg", "px-3", "py-1.5", "text-xs", "bg-slate-50", "focus:bg-white"],
      attributes: { "class": "border border-slate-200 rounded-lg px-3 py-1.5 text-xs bg-slate-50 focus:bg-white", "type": "text", "value": "alex_dev_2026" },
      children: [],
      parentId: "field-1",
      styles: [
        { name: "border-width", value: "1px", applied: true, source: "border" },
        { name: "border-radius", value: "8px", applied: true, source: "rounded-lg" },
        { name: "background-color", value: "rgb(248, 250, 252)", applied: true, source: "bg-slate-50" },
        { name: "height", value: "24px", applied: false, source: "user agent", reason: "Overridden by dynamic padding values" }
      ],
      computedStyles: {
        borderWidth: "1px",
        borderRadius: "8px",
        backgroundColor: "rgb(248, 250, 252)",
        padding: "6px 12px",
        fontSize: "0.75rem"
      }
    },
    "field-2": {
      id: "field-2",
      tagName: "DIV",
      idAttribute: "",
      classes: ["flex", "flex-col", "gap-1"],
      attributes: { "class": "flex flex-col gap-1" },
      children: ["label-2", "input-2"],
      parentId: "form-body",
      componentBoundary: "FormGroup",
      styles: [
        { name: "display", value: "flex", applied: true, source: "flex" }
      ],
      computedStyles: {
        display: "flex",
        flexDirection: "column"
      }
    },
    "label-2": {
      id: "label-2",
      tagName: "LABEL",
      idAttribute: "",
      classes: ["text-2xs", "font-semibold", "text-slate-700"],
      attributes: { "class": "text-2xs font-semibold text-slate-700", "for": "email-input" },
      children: [],
      parentId: "field-2",
      textContent: "Email Address",
      styles: [
        { name: "font-size", value: "0.75rem", applied: true, source: "text-2xs" }
      ],
      computedStyles: {
        fontSize: "0.75rem",
        color: "rgb(51, 65, 85)"
      }
    },
    "input-2": {
      id: "input-2",
      tagName: "INPUT",
      idAttribute: "email-input",
      classes: ["border", "border-slate-200", "rounded-lg", "px-3", "py-1.5", "text-xs", "bg-slate-50"],
      attributes: { "class": "border border-slate-200 rounded-lg px-3 py-1.5 text-xs bg-slate-50", "type": "email", "value": "alex@example.com" },
      children: [],
      parentId: "field-2",
      styles: [
        { name: "border-width", value: "1px", applied: true, source: "border" }
      ],
      computedStyles: {
        borderWidth: "1px",
        borderRadius: "8px",
        backgroundColor: "rgb(248, 250, 252)",
        padding: "6px 12px"
      }
    },
    "checkbox-row": {
      id: "checkbox-row",
      tagName: "DIV",
      idAttribute: "",
      classes: ["flex", "items-center", "gap-2", "mt-1"],
      attributes: { "class": "flex items-center gap-2 mt-1" },
      children: ["checkbox-input", "checkbox-label"],
      parentId: "form-body",
      componentBoundary: "OptionRow",
      styles: [
        { name: "display", value: "flex", applied: true, source: "flex" },
        { name: "align-items", value: "center", applied: true, source: "items-center" }
      ],
      computedStyles: {
        display: "flex",
        alignItems: "center",
        gap: "0.5rem"
      }
    },
    "checkbox-input": {
      id: "checkbox-input",
      tagName: "INPUT",
      idAttribute: "opt-in",
      classes: ["h-4", "w-4", "rounded", "border-slate-300", "text-indigo-600"],
      attributes: { "class": "h-4 w-4 rounded border-slate-300 text-indigo-600", "type": "checkbox", "checked": "true" },
      children: [],
      parentId: "checkbox-row",
      styles: [
        { name: "width", value: "1rem", applied: true, source: "w-4" },
        { name: "height", value: "1rem", applied: true, source: "h-4" },
        { name: "float", value: "left", applied: false, source: "inline", reason: "Ignored: float has no effect in flex-row alignments" }
      ],
      computedStyles: {
        width: "1rem",
        height: "1rem"
      }
    },
    "checkbox-label": {
      id: "checkbox-label",
      tagName: "SPAN",
      idAttribute: "",
      classes: ["text-2xs", "text-slate-600"],
      attributes: { "class": "text-2xs text-slate-600" },
      children: [],
      parentId: "checkbox-row",
      textContent: "Receive weekly DOM optimization digests",
      styles: [
        { name: "font-size", value: "0.75rem", applied: true, source: "text-2xs" },
        { name: "width", value: "100%", applied: false, source: "inline", reason: "Ignored: width has no effect on display: inline elements" }
      ],
      computedStyles: {
        fontSize: "0.75rem",
        color: "rgb(71, 85, 105)"
      }
    },
    "btn-group": {
      id: "btn-group",
      tagName: "DIV",
      idAttribute: "",
      classes: ["flex", "justify-end", "gap-2", "mt-3"],
      attributes: { "class": "flex justify-end gap-2 mt-3" },
      children: ["cancel-btn", "save-btn"],
      parentId: "form-body",
      componentBoundary: "ActionBar",
      styles: [
        { name: "display", value: "flex", applied: true, source: "flex" },
        { name: "justify-content", value: "flex-end", applied: true, source: "justify-end" }
      ],
      computedStyles: {
        display: "flex",
        justifyContent: "flex-end",
        gap: "0.5rem"
      }
    },
    "cancel-btn": {
      id: "cancel-btn",
      tagName: "BUTTON",
      idAttribute: "",
      classes: ["px-4", "py-1.5", "border", "border-slate-200", "rounded-lg", "text-xs", "font-medium", "text-slate-600", "hover:bg-slate-50"],
      attributes: { "class": "px-4 py-1.5 border border-slate-200 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-50" },
      children: [],
      parentId: "btn-group",
      textContent: "Cancel",
      styles: [
        { name: "padding", value: "6px 16px", applied: true, source: "px-4 py-1.5" },
        { name: "border-radius", value: "8px", applied: true, source: "rounded-lg" },
        { name: "float", value: "left", applied: false, source: "inline", reason: "Ignored: float cannot be applied to items in a flex container" }
      ],
      computedStyles: {
        padding: "6px 16px",
        borderRadius: "8px",
        border: "1px solid rgb(226, 232, 240)",
        color: "rgb(71, 85, 105)"
      }
    },
    "save-btn": {
      id: "save-btn",
      tagName: "BUTTON",
      idAttribute: "",
      classes: ["px-4", "py-1.5", "bg-indigo-600", "text-white", "rounded-lg", "text-xs", "font-semibold", "hover:bg-indigo-700", "shadow-sm"],
      attributes: { "class": "px-4 py-1.5 bg-indigo-600 text-white rounded-lg text-xs font-semibold hover:bg-indigo-700 shadow-sm" },
      children: [],
      parentId: "btn-group",
      textContent: "Save Profile",
      styles: [
        { name: "background-color", value: "rgb(79, 70, 229)", applied: true, source: "bg-indigo-600" },
        { name: "vertical-align", value: "middle", applied: false, source: "inline", reason: "Ignored: element is inside a flex container (alignments should use flex box settings)" },
        { name: "z-index", value: "1", applied: false, source: "inline", reason: "Ignored: z-index requires a non-static position to function" }
      ],
      computedStyles: {
        backgroundColor: "rgb(79, 70, 229)",
        color: "rgb(255, 255, 255)",
        fontWeight: "600",
        padding: "6px 16px",
        borderRadius: "8px"
      }
    }
  };

  return {
    id: "profile-form",
    name: "Developer Account Form",
    description: "An account editing configuration component with styled text controls, checkboxes, and buttons.",
    html: `<form id="settings-form" class="flex flex-col gap-4">
  <div class="flex flex-col gap-1">
    <label for="name-input" class="...">Username</label>
    <input id="name-input" type="text" class="..." value="alex_dev_2026" />
  </div>
  ...
</form>`,
    nodes,
    rootId: "root"
  };
};

// Page 3: SaaS Analytics Dashboard
const getAnalyticsDashboardPage = (): SimulatedPage => {
  const nodes: Record<string, SimulatedDOMNode> = {
    "root": {
      id: "root",
      tagName: "DIV",
      idAttribute: "analytics-root",
      classes: ["p-5", "bg-slate-900", "text-slate-100", "rounded-2xl", "max-w-md", "mx-auto", "font-sans"],
      attributes: { "class": "p-5 bg-slate-900 text-slate-100 rounded-2xl max-w-md mx-auto font-sans" },
      children: ["header", "metric-grid", "chart-container"],
      parentId: null,
      styles: [
        { name: "background-color", value: "rgb(15, 23, 42)", applied: true, source: "bg-slate-900" },
        { name: "color", value: "rgb(241, 245, 249)", applied: true, source: "text-slate-100" },
        { name: "border-radius", value: "16px", applied: true, source: "rounded-2xl" },
        { name: "z-index", value: "1000", applied: false, source: "inline", reason: "Ignored: z-index has no effect on static layout elements" }
      ],
      computedStyles: {
        backgroundColor: "rgb(15, 23, 42)",
        color: "rgb(241, 245, 249)",
        borderRadius: "16px",
        fontFamily: "Inter, sans-serif"
      }
    },
    "header": {
      id: "header",
      tagName: "DIV",
      idAttribute: "",
      classes: ["flex", "justify-between", "items-start", "mb-4"],
      attributes: { "class": "flex justify-between items-start mb-4" },
      children: ["header-left", "period-pill"],
      parentId: "root",
      componentBoundary: "HeaderSummary",
      styles: [
        { name: "display", value: "flex", applied: true, source: "flex" },
        { name: "justify-content", value: "space-between", applied: true, source: "justify-between" }
      ],
      computedStyles: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        marginBottom: "1rem"
      }
    },
    "header-left": {
      id: "header-left",
      tagName: "DIV",
      idAttribute: "",
      classes: [],
      attributes: {},
      children: ["title", "subtitle"],
      parentId: "header",
      styles: [],
      computedStyles: {}
    },
    "title": {
      id: "title",
      tagName: "H3",
      idAttribute: "",
      classes: ["text-sm", "font-bold", "tracking-tight"],
      attributes: { "class": "text-sm font-bold tracking-tight" },
      children: [],
      parentId: "header-left",
      textContent: "Performance Analytics",
      styles: [
        { name: "font-size", value: "0.875rem", applied: true, source: "text-sm" },
        { name: "font-weight", value: "700", applied: true, source: "font-bold" }
      ],
      computedStyles: {
        fontSize: "0.875rem",
        fontWeight: "700"
      }
    },
    "subtitle": {
      id: "subtitle",
      tagName: "SPAN",
      idAttribute: "",
      classes: ["text-3xs", "text-slate-400"],
      attributes: { "class": "text-3xs text-slate-400" },
      children: [],
      parentId: "header-left",
      textContent: "Real-time query speeds & latency analytics",
      styles: [
        { name: "font-size", value: "0.65rem", applied: true, source: "text-3xs" },
        { name: "color", value: "rgb(148, 163, 184)", applied: true, source: "text-slate-400" }
      ],
      computedStyles: {
        fontSize: "0.65rem",
        color: "rgb(148, 163, 184)"
      }
    },
    "period-pill": {
      id: "period-pill",
      tagName: "SPAN",
      idAttribute: "",
      classes: ["bg-slate-800", "text-indigo-400", "text-3xs", "px-2", "py-0.5", "rounded-full", "border", "border-indigo-500/20"],
      attributes: { "class": "bg-slate-800 text-indigo-400 text-3xs px-2 py-0.5 rounded-full border border-indigo-500/20" },
      children: [],
      parentId: "header",
      textContent: "LIVE REFRESH",
      componentBoundary: "PulsePill",
      styles: [
        { name: "background-color", value: "rgb(30, 41, 59)", applied: true, source: "bg-slate-800" },
        { name: "color", value: "rgb(129, 140, 248)", applied: true, source: "text-indigo-400" },
        { name: "width", value: "80px", applied: false, source: "inline", reason: "Ignored: width cannot be applied directly on display: inline elements" }
      ],
      computedStyles: {
        backgroundColor: "rgb(30, 41, 59)",
        color: "rgb(129, 140, 248)",
        fontSize: "0.65rem"
      }
    },
    "metric-grid": {
      id: "metric-grid",
      tagName: "DIV",
      idAttribute: "",
      classes: ["grid", "grid-cols-2", "gap-3", "mb-4"],
      attributes: { "class": "grid grid-cols-2 gap-3 mb-4" },
      children: ["stat-1", "stat-2"],
      parentId: "root",
      styles: [
        { name: "display", value: "grid", applied: true, source: "grid" },
        { name: "grid-template-columns", value: "repeat(2, minmax(0, 1fr))", applied: true, source: "grid-cols-2" },
        { name: "gap", value: "0.75rem", applied: true, source: "gap-3" }
      ],
      computedStyles: {
        display: "grid",
        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
        gap: "0.75rem",
        marginBottom: "1rem"
      }
    },
    "stat-1": {
      id: "stat-1",
      tagName: "DIV",
      idAttribute: "",
      classes: ["bg-slate-800/50", "p-3", "rounded-xl", "border", "border-slate-800"],
      attributes: { "class": "bg-slate-800/50 p-3 rounded-xl border border-slate-800" },
      children: ["lbl-1", "val-1"],
      parentId: "metric-grid",
      componentBoundary: "StatCard",
      styles: [
        { name: "padding", value: "0.75rem", applied: true, source: "p-3" },
        { name: "border-radius", value: "12px", applied: true, source: "rounded-xl" },
        { name: "float", value: "left", applied: false, source: "inline", reason: "Ignored: float has no effect within grid track layouts" }
      ],
      computedStyles: {
        backgroundColor: "rgba(30, 41, 59, 0.5)",
        padding: "0.75rem",
        borderRadius: "12px"
      }
    },
    "lbl-1": {
      id: "lbl-1",
      tagName: "SPAN",
      idAttribute: "",
      classes: ["text-3xs", "text-slate-400", "uppercase", "tracking-wider"],
      attributes: { "class": "text-3xs text-slate-400 uppercase tracking-wider" },
      children: [],
      parentId: "stat-1",
      textContent: "P99 LATENCY",
      styles: [
        { name: "font-size", value: "0.65rem", applied: true, source: "text-3xs" },
        { name: "letter-spacing", value: "0.05em", applied: true, source: "tracking-wider" }
      ],
      computedStyles: {
        fontSize: "0.65rem",
        color: "rgb(148, 163, 184)",
        letterSpacing: "0.05em"
      }
    },
    "val-1": {
      id: "val-1",
      tagName: "DIV",
      idAttribute: "",
      classes: ["text-lg", "font-bold", "text-emerald-400", "mt-0.5"],
      attributes: { "class": "text-lg font-bold text-emerald-400 mt-0.5" },
      children: [],
      parentId: "stat-1",
      textContent: "12.4 ms",
      styles: [
        { name: "font-size", value: "1.125rem", applied: true, source: "text-lg" },
        { name: "color", value: "rgb(52, 211, 153)", applied: true, source: "text-emerald-400" },
        { name: "z-index", value: "10", applied: false, source: "inline", reason: "Ignored: requires relative/absolute positioning context" }
      ],
      computedStyles: {
        fontSize: "1.125rem",
        fontWeight: "700",
        color: "rgb(52, 211, 153)"
      }
    },
    "stat-2": {
      id: "stat-2",
      tagName: "DIV",
      idAttribute: "",
      classes: ["bg-slate-800/50", "p-3", "rounded-xl", "border", "border-slate-800"],
      attributes: { "class": "bg-slate-800/50 p-3 rounded-xl border border-slate-800" },
      children: ["lbl-2", "val-2"],
      parentId: "metric-grid",
      componentBoundary: "StatCard",
      styles: [],
      computedStyles: {
        backgroundColor: "rgba(30, 41, 59, 0.5)",
        padding: "0.75rem",
        borderRadius: "12px"
      }
    },
    "lbl-2": {
      id: "lbl-2",
      tagName: "SPAN",
      idAttribute: "",
      classes: ["text-3xs", "text-slate-400", "uppercase", "tracking-wider"],
      attributes: { "class": "text-3xs text-slate-400 uppercase tracking-wider" },
      children: [],
      parentId: "stat-2",
      textContent: "TOTAL REQUESTS",
      styles: [],
      computedStyles: {
        fontSize: "0.65rem",
        color: "rgb(148, 163, 184)"
      }
    },
    "val-2": {
      id: "val-2",
      tagName: "DIV",
      idAttribute: "",
      classes: ["text-lg", "font-bold", "text-indigo-400", "mt-0.5"],
      attributes: { "class": "text-lg font-bold text-indigo-400 mt-0.5" },
      children: [],
      parentId: "stat-2",
      textContent: "42.8k /s",
      styles: [
        { name: "color", value: "rgb(129, 140, 248)", applied: true, source: "text-indigo-400" }
      ],
      computedStyles: {
        fontSize: "1.125rem",
        fontWeight: "700",
        color: "rgb(129, 140, 248)"
      }
    },
    "chart-container": {
      id: "chart-container",
      tagName: "DIV",
      idAttribute: "",
      classes: ["bg-slate-800/30", "p-4", "rounded-xl", "border", "border-slate-800"],
      attributes: { "class": "bg-slate-800/30 p-4 rounded-xl border border-slate-800" },
      children: ["chart-title", "chart-grid"],
      parentId: "root",
      componentBoundary: "GraphBox",
      styles: [
        { name: "background-color", value: "rgba(30, 41, 59, 0.3)", applied: true, source: "bg-slate-800/30" }
      ],
      computedStyles: {
        backgroundColor: "rgba(30, 41, 59, 0.3)",
        padding: "1rem",
        borderRadius: "12px"
      }
    },
    "chart-title": {
      id: "chart-title",
      tagName: "SPAN",
      idAttribute: "",
      classes: ["text-3xs", "text-slate-500", "font-semibold", "uppercase", "tracking-widest", "mb-3", "block"],
      attributes: { "class": "text-3xs text-slate-500 font-semibold uppercase tracking-widest mb-3 block" },
      children: [],
      parentId: "chart-container",
      textContent: "QUERY LOAD DISTRIBUTOR",
      styles: [
        { name: "display", value: "block", applied: true, source: "block" },
        { name: "margin-bottom", value: "0.75rem", applied: true, source: "mb-3" },
        { name: "width", value: "100%", applied: false, source: "inline", reason: "Ignored: already has display: block, making width: 100% redundant" }
      ],
      computedStyles: {
        display: "block",
        fontSize: "0.6rem",
        color: "rgb(100, 116, 139)",
        marginBottom: "0.75rem"
      }
    },
    "chart-grid": {
      id: "chart-grid",
      tagName: "DIV",
      idAttribute: "",
      classes: ["flex", "items-end", "justify-between", "h-20", "gap-1", "pt-2"],
      attributes: { "class": "flex items-end justify-between h-20 gap-1 pt-2" },
      children: ["bar-1", "bar-2", "bar-3", "bar-4", "bar-5", "bar-6", "bar-7", "bar-8"],
      parentId: "chart-container",
      componentBoundary: "BarGraph",
      styles: [
        { name: "display", value: "flex", applied: true, source: "flex" },
        { name: "align-items", value: "flex-end", applied: true, source: "items-end" }
      ],
      computedStyles: {
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "space-between",
        height: "5rem"
      }
    },
    "bar-1": {
      id: "bar-1",
      tagName: "DIV",
      idAttribute: "",
      classes: ["bg-indigo-500/80", "w-full", "rounded-t"],
      attributes: { "class": "bg-indigo-500/80 w-full rounded-t", "style": "height: 40%" },
      children: [],
      parentId: "chart-grid",
      styles: [
        { name: "height", value: "40%", applied: true, source: "style" },
        { name: "border-top-left-radius", value: "0.25rem", applied: true, source: "rounded-t" },
        { name: "float", value: "left", applied: false, source: "inline", reason: "Ignored: overridden by parent display: flex columns grid alignment" }
      ],
      computedStyles: {
        height: "40%",
        backgroundColor: "rgba(99, 102, 241, 0.8)",
        borderTopLeftRadius: "0.25rem",
        borderTopRightRadius: "0.25rem"
      }
    },
    "bar-2": {
      id: "bar-2",
      tagName: "DIV",
      idAttribute: "",
      classes: ["bg-indigo-500/80", "w-full", "rounded-t"],
      attributes: { "class": "bg-indigo-500/80 w-full rounded-t", "style": "height: 65%" },
      children: [],
      parentId: "chart-grid",
      styles: [{ name: "height", value: "65%", applied: true, source: "style" }],
      computedStyles: { height: "65%", backgroundColor: "rgba(99, 102, 241, 0.8)" }
    },
    "bar-3": {
      id: "bar-3",
      tagName: "DIV",
      idAttribute: "",
      classes: ["bg-indigo-400", "w-full", "rounded-t"],
      attributes: { "class": "bg-indigo-400 w-full rounded-t", "style": "height: 85%" },
      children: [],
      parentId: "chart-grid",
      styles: [{ name: "height", value: "85%", applied: true, source: "style" }],
      computedStyles: { height: "85%", backgroundColor: "rgb(129, 140, 248)" }
    },
    "bar-4": {
      id: "bar-4",
      tagName: "DIV",
      idAttribute: "",
      classes: ["bg-emerald-400", "w-full", "rounded-t"],
      attributes: { "class": "bg-emerald-400 w-full rounded-t", "style": "height: 50%" },
      children: [],
      parentId: "chart-grid",
      styles: [{ name: "height", value: "50%", applied: true, source: "style" }],
      computedStyles: { height: "50%", backgroundColor: "rgb(52, 211, 153)" }
    },
    "bar-5": {
      id: "bar-5",
      tagName: "DIV",
      idAttribute: "",
      classes: ["bg-indigo-500/80", "w-full", "rounded-t"],
      attributes: { "class": "bg-indigo-500/80 w-full rounded-t", "style": "height: 70%" },
      children: [],
      parentId: "chart-grid",
      styles: [{ name: "height", value: "70%", applied: true, source: "style" }],
      computedStyles: { height: "70%", backgroundColor: "rgba(99, 102, 241, 0.8)" }
    },
    "bar-6": {
      id: "bar-6",
      tagName: "DIV",
      idAttribute: "",
      classes: ["bg-indigo-500/80", "w-full", "rounded-t"],
      attributes: { "class": "bg-indigo-500/80 w-full rounded-t", "style": "height: 35%" },
      children: [],
      parentId: "chart-grid",
      styles: [{ name: "height", value: "35%", applied: true, source: "style" }],
      computedStyles: { height: "35%", backgroundColor: "rgba(99, 102, 241, 0.8)" }
    },
    "bar-7": {
      id: "bar-7",
      tagName: "DIV",
      idAttribute: "",
      classes: ["bg-rose-400/90", "w-full", "rounded-t"],
      attributes: { "class": "bg-rose-400/90 w-full rounded-t", "style": "height: 95%" },
      children: [],
      parentId: "chart-grid",
      styles: [{ name: "height", value: "95%", applied: true, source: "style" }],
      computedStyles: { height: "95%", backgroundColor: "rgba(251, 113, 133, 0.9)" }
    },
    "bar-8": {
      id: "bar-8",
      tagName: "DIV",
      idAttribute: "",
      classes: ["bg-indigo-500/80", "w-full", "rounded-t"],
      attributes: { "class": "bg-indigo-500/80 w-full rounded-t", "style": "height: 55%" },
      children: [],
      parentId: "chart-grid",
      styles: [{ name: "height", value: "55%", applied: true, source: "style" }],
      computedStyles: { height: "55%", backgroundColor: "rgba(99, 102, 241, 0.8)" }
    }
  };

  return {
    id: "analytics-dashboard",
    name: "SaaS Analytics Dashboard",
    description: "A futuristic SaaS performance dashboard with latencies, request speed, and live query distribution.",
    html: `<div id="analytics-root" class="p-5 bg-slate-900 text-slate-100 ...">
  <div class="flex justify-between items-start mb-4">
    <div>
      <h3 class="text-sm font-bold tracking-tight">Performance Analytics</h3>
      <span class="text-3xs text-slate-400">Real-time speeds & latency...</span>
    </div>
    <span class="bg-slate-800 text-indigo-400 text-3xs px-2 ...">LIVE REFRESH</span>
  </div>
  ...
</div>`,
    nodes,
    rootId: "root"
  };
};

export const simulatedPages: Record<string, SimulatedPage> = {
  "product-grid": getProductGridPage(),
  "profile-form": getProfileFormPage(),
  "analytics-dashboard": getAnalyticsDashboardPage()
};
