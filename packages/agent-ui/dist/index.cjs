"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  applyPatch: () => applyPatch,
  renderUISpec: () => renderUISpec
});
module.exports = __toCommonJS(index_exports);

// src/renderer/index.tsx
var import_react5 = __toESM(require("react"), 1);
var import_client = require("react-dom/client");

// src/renderer_components/Page.tsx
var import_jsx_runtime = require("react/jsx-runtime");
function Page({ title, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
    title ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: title }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children })
  ] });
}

// src/renderer_components/Text.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
function Text({ text }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: text ?? "" });
}

// src/renderer_components/Button.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
function Button({ text, disabled, onClick }) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { disabled, onClick, children: text ?? "Button" });
}

// src/renderer_components/Link.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
function Link({ text, onClick, url }) {
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { href: url ?? "#", onClick: (e) => {
    e.preventDefault();
    onClick?.();
  }, children: text ?? url ?? "Link" });
}

// src/renderer_components/List.tsx
var import_jsx_runtime5 = require("react/jsx-runtime");
function List({ children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("ul", { children });
}

// src/renderer_components/Table.tsx
var import_jsx_runtime6 = require("react/jsx-runtime");
function Table({ children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { role: "table", children });
}

// src/renderer_components/Unknown.tsx
var import_jsx_runtime7 = require("react/jsx-runtime");
function Unknown({ type }) {
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { children: [
    "Unknown component",
    type ? `: ${type}` : ""
  ] });
}

// src/renderer_components/Container.tsx
var import_jsx_runtime8 = require("react/jsx-runtime");
function Container({ as = "div", padding, margin, gap, align, justify, children }) {
  const Comp = as;
  const style = {
    padding,
    margin,
    gap,
    alignItems: align,
    justifyContent: justify === "between" ? "space-between" : justify
  };
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Comp, { style, children });
}

// src/renderer_components/Form.tsx
var import_jsx_runtime9 = require("react/jsx-runtime");
function Form({ onSubmit, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("form", { onSubmit, children });
}
function FormField({ label, hint, error, required, for: htmlFor, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { children: [
    label ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("label", { htmlFor, children: [
      label,
      required ? " *" : ""
    ] }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { children }),
    hint ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { "aria-live": "polite", children: hint }) : null,
    error ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { role: "alert", children: error }) : null
  ] });
}

// src/renderer_components/Inputs.tsx
var import_jsx_runtime10 = require("react/jsx-runtime");
function TextInput(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("input", { type: "text", ...props });
}
function Textarea(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("textarea", { ...props });
}
function Select(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("select", { ...props });
}
function Checkbox(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("input", { type: "checkbox", ...props });
}
function RadioGroup({ name, options = [], value, onChange }) {
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { role: "radiogroup", children: options.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("label", { children: [
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("input", { type: "radio", name, value: opt.value, checked: value === opt.value, onChange }),
    opt.label
  ] }, opt.value)) });
}
function Switch(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("input", { type: "checkbox", role: "switch", ...props });
}
function NumberInput(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("input", { type: "number", ...props });
}

// src/renderer_components/Overlay.tsx
var import_react = require("react");
var import_jsx_runtime11 = require("react/jsx-runtime");
function Modal({ open, onOpenChange, title, children }) {
  (0, import_react.useEffect)(() => {
    function onKey(e) {
      if (e.key === "Escape") onOpenChange?.(false);
    }
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);
  if (!open) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { role: "dialog", "aria-modal": "true", children: [
    title ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h2", { children: title }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { children }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { onClick: () => onOpenChange?.(false), children: "Close" })
  ] });
}
function Drawer({ open, onOpenChange, title, children }) {
  if (!open) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { role: "dialog", "aria-modal": "true", children: [
    title ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h2", { children: title }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { children }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { onClick: () => onOpenChange?.(false), children: "Close" })
  ] });
}
function Popover({ open, onOpenChange, trigger, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { onClick: () => onOpenChange?.(!open), children: trigger }),
    open ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { role: "dialog", children }) : null
  ] });
}

// src/renderer_components/Navigation.tsx
var import_react2 = require("react");
var import_jsx_runtime12 = require("react/jsx-runtime");
function Tabs({ value, onChange, items = [] }) {
  const [internal, setInternal] = (0, import_react2.useState)(items[0]?.value);
  const active = value ?? internal;
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { role: "tablist", children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { children: items.map((it) => /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { role: "tab", "aria-selected": active === it.value, onClick: () => {
      setInternal(it.value);
      onChange?.(it.value);
    }, children: it.label }, it.value)) }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { role: "tabpanel", children: items.find((i) => i.value === active)?.content })
  ] });
}
function Accordion({ items = [], multiple, value, onChange }) {
  const [openIds, setOpenIds] = (0, import_react2.useState)(value ?? []);
  const open = value ?? openIds;
  function toggle(id) {
    let next = open.includes(id) ? open.filter((x) => x !== id) : multiple ? [...open, id] : [id];
    setOpenIds(next);
    onChange?.(next);
  }
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { children: items.map((it) => /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { "aria-expanded": open.includes(it.id), onClick: () => toggle(it.id), children: it.header }),
    open.includes(it.id) ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { children: it.content }) : null
  ] }, it.id)) });
}
function Breadcrumb({ items = [] }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("nav", { "aria-label": "breadcrumb", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("ol", { children: items.map((it, i) => /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("a", { href: "#", onClick: (e) => {
    e.preventDefault();
    it.onClick?.();
  }, children: it.label }) }, i)) }) });
}
function Pagination({ page = 1, pageSize = 10, total = 0, onChange }) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { role: "navigation", "aria-label": "pagination", children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { disabled: page <= 1, onClick: () => onChange?.(page - 1), children: "Prev" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { children: [
      page,
      " / ",
      pages
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { disabled: page >= pages, onClick: () => onChange?.(page + 1), children: "Next" })
  ] });
}

// src/renderer_components/Feedback.tsx
var import_react3 = require("react");
var import_jsx_runtime13 = require("react/jsx-runtime");
function Spinner({ size = "md" }) {
  const px = size === "sm" ? 16 : size === "lg" ? 32 : 24;
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { role: "status", "aria-live": "polite", style: { width: px, height: px, border: "2px solid #ccc", borderTopColor: "#333", borderRadius: "50%", animation: "spin 1s linear infinite" } });
}
function Skeleton({ width = 100, height = 16, circle = false }) {
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { style: { width, height, borderRadius: circle ? "50%" : 4, background: "#eee" } });
}
function Progress({ value = 0, max = 100 }) {
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { role: "progressbar", "aria-valuenow": value, "aria-valuemax": max, style: { width: 200, background: "#eee" }, children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { style: { width: `${Math.min(100, Math.max(0, value / max * 100))}%`, height: 8, background: "#09f" } }) });
}
function Alert({ severity = "info", title, description }) {
  const color = severity === "success" ? "#0a0" : severity === "warning" ? "#a60" : severity === "error" ? "#a00" : "#09f";
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { role: "alert", style: { borderLeft: `4px solid ${color}`, padding: 8 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("strong", { children: title }),
    description ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { children: description }) : null
  ] });
}
function Toast({ message, variant = "neutral", duration = 2500, onClose }) {
  (0, import_react3.useEffect)(() => {
    const t = setTimeout(() => onClose?.(), duration);
    return () => clearTimeout(t);
  }, [duration, onClose]);
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { role: "status", "aria-live": "polite", style: { position: "fixed", bottom: 16, right: 16, background: "#333", color: "#fff", padding: 8 }, children: message });
}
function EmptyState({ icon, title, description, action }) {
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { style: { textAlign: "center", padding: 24 }, children: [
    icon,
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h3", { children: title }),
    description ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { children: description }) : null,
    action
  ] });
}

// src/renderer_components/DataDisplay.tsx
var import_jsx_runtime14 = require("react/jsx-runtime");
function Card({ header, footer, elevated, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { style: { border: "1px solid #ddd", borderRadius: 8, boxShadow: elevated ? "0 2px 8px rgba(0,0,0,0.1)" : void 0 }, children: [
    header ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { style: { padding: 12 }, children: header }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { style: { padding: 12 }, children }),
    footer ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { style: { padding: 12 }, children: footer }) : null
  ] });
}
function Badge({ text, variant = "neutral" }) {
  const bg = variant === "success" ? "#e6ffe6" : variant === "warning" ? "#fff6e6" : variant === "danger" ? "#ffe6e6" : "#eee";
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { style: { background: bg, borderRadius: 999, padding: "2px 6px" }, children: text });
}
function Chip({ text, onRemove }) {
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { style: { border: "1px solid #ddd", borderRadius: 999, padding: "2px 6px" }, children: [
    text,
    onRemove ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("button", { onClick: onRemove, "aria-label": "remove", children: "\xD7" }) : null
  ] });
}
function Avatar({ src, name, fallback }) {
  const initials = fallback ?? (name ? name.split(" ").map((n) => n[0]).slice(0, 2).join("") : "?");
  return src ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("img", { src, alt: name ?? "avatar", style: { width: 32, height: 32, borderRadius: "50%" } }) : /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { "aria-label": name ?? "avatar", style: { width: 32, height: 32, borderRadius: "50%", background: "#ccc", display: "inline-flex", alignItems: "center", justifyContent: "center" }, children: initials });
}
function Tooltip({ content, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { title: typeof content === "string" ? content : void 0, children });
}
function Image({ src, alt, width, height, fit }) {
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("img", { src, alt, style: { width, height, objectFit: fit } });
}
function Icon({ name, svg, size = 16, color = "currentColor" }) {
  if (svg) return /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { style: { width: size, height: size, color }, dangerouslySetInnerHTML: { __html: svg } });
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { "aria-hidden": true, style: { display: "inline-block", width: size, height: size, color }, children: name ?? "\u25CF" });
}

// src/registry.tsx
function getDefaultRegistry() {
  return {
    page: Page,
    text: Text,
    button: Button,
    link: Link,
    list: List,
    table: Table,
    container: Container,
    form: Form,
    formField: FormField,
    textInput: TextInput,
    textarea: Textarea,
    select: Select,
    checkbox: Checkbox,
    radioGroup: RadioGroup,
    switch: Switch,
    numberInput: NumberInput,
    modal: Modal,
    drawer: Drawer,
    popover: Popover,
    tabs: Tabs,
    accordion: Accordion,
    breadcrumb: Breadcrumb,
    pagination: Pagination,
    spinner: Spinner,
    skeleton: Skeleton,
    progress: Progress,
    alert: Alert,
    toast: Toast,
    emptyState: EmptyState,
    card: Card,
    badge: Badge,
    chip: Chip,
    avatar: Avatar,
    tooltip: Tooltip,
    image: Image,
    icon: Icon,
    unknown: Unknown
  };
}

// src/renderer/theme.ts
function applyThemeTokens(tokens, doc) {
  if (!tokens) return;
  const d = doc ?? (typeof document !== "undefined" ? document : void 0);
  if (!d) return;
  const root = d.documentElement;
  for (const [k, v] of Object.entries(tokens)) {
    root.style.setProperty(`--${k}`, v);
  }
}

// src/renderer/RenderEngine.tsx
var import_react4 = __toESM(require("react"), 1);

// src/renderer/util.ts
function deepGet(obj, path) {
  if (!path) return obj;
  const parts = path.split(".").filter(Boolean);
  let cur = obj;
  for (const p of parts) {
    if (cur == null) return void 0;
    cur = cur[p];
  }
  return cur;
}
function deepSet(obj, path, value) {
  const parts = path.split(".").filter(Boolean);
  if (parts.length === 0) return obj;
  const clone = Array.isArray(obj) ? [...obj] : { ...obj };
  let cur = clone;
  for (let i = 0; i < parts.length - 1; i++) {
    const key = parts[i];
    const next = cur[key];
    cur[key] = Array.isArray(next) ? [...next] : typeof next === "object" && next != null ? { ...next } : {};
    cur = cur[key];
  }
  cur[parts[parts.length - 1]] = value;
  return clone;
}
function hasComponent(capability, type) {
  if (!capability) return true;
  return capability.components.includes(type);
}
function hasFeature(capability, feature) {
  if (!capability?.features) return false;
  return capability.features.includes(feature);
}
function getEventValue(e, kind) {
  const t = e?.target;
  if (!t) return void 0;
  switch (kind) {
    case "checkbox":
    case "radio":
      return !!t.checked;
    case "number": {
      const v = t.value;
      const n = Number(v);
      return Number.isNaN(n) ? void 0 : n;
    }
    case "select":
    case "text":
    case "generic":
    default:
      return t.value;
  }
}

// src/renderer/propResolver.ts
function resolveBinding(value, rootData, scope) {
  if (typeof value === "string") {
    if (value.startsWith("@")) {
      const path = value.slice(1);
      return deepGet(rootData, path);
    }
    return interpolateTemplate(value, rootData, scope);
  }
  if (Array.isArray(value)) {
    return value.map((v) => resolveBinding(v, rootData, scope));
  }
  if (value && typeof value === "object") {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = resolveBinding(v, rootData, scope);
    }
    return out;
  }
  return value;
}
function interpolateTemplate(template, rootData, scope) {
  const re = /\{\{\s*([^}]+)\s*\}\}/g;
  return template.replace(re, (_, expr) => {
    const key = expr.trim();
    const fromScope = deepGet(scope, key);
    if (fromScope != null) return String(fromScope);
    const fromRoot = deepGet(rootData, key);
    return fromRoot != null ? String(fromRoot) : "";
  });
}

// src/renderer/actions.ts
function dispatchAction(spec, actionRef, options, ctx) {
  if (!actionRef?.action) return;
  const name = actionRef.action;
  const actions = spec.actions;
  const a = actions?.[name];
  if (!a) return;
  switch (a.kind) {
    case "open_url": {
      const open = options.onOpenUrl ?? ctx?.openUrl;
      if (open) open(a.url);
      return;
    }
    case "http": {
      if ((a.method === "PUT" || a.method === "PATCH" || a.method === "DELETE") && !hasFeature(options.capabilitySet, "http.extended")) {
        throw new Error("HTTP extended methods are not enabled by capabilitySet.features");
      }
      if (!options.onHttp) throw new Error("onHttp is not provided in RenderOptions");
      return Promise.resolve(options.onHttp({ method: a.method ?? "GET", url: a.url, body: a.body, headers: a.headers }));
    }
    case "state.set": {
      return;
    }
    case "emit": {
      if (!options.intentClient) return;
      return options.intentClient.invokeIntent(a.event, a.payload);
    }
  }
}

// src/renderer/RenderEngine.tsx
function RenderEngine({ spec, options, registry }) {
  const capability = options.capabilitySet;
  const [localData, setLocalData] = (0, import_react4.useState)(spec.data ?? {});
  const contextData = (0, import_react4.useMemo)(() => ({ ...spec.data ?? {}, ...localData ?? {} }), [spec.data, localData]);
  function renderNode(node, scope) {
    const type = node.type;
    if (type === "table" && !hasComponent(capability, "table")) {
      const listNode = { type: "list", props: node.props, children: node.children };
      return renderNode(listNode, scope);
    }
    if (type === "list") {
      const data = resolveBinding(node.props?.data, contextData, scope);
      const arr = Array.isArray(data) ? data : [];
      const item = node.props?.item;
      return import_react4.default.createElement(
        registry["list"] ?? registry["unknown"],
        { ...resolveProps(node.type, node.props, scope), children: arr.map((row, i) => import_react4.default.createElement(import_react4.default.Fragment, { key: i }, item ? renderNode(item, row) : null)) }
      );
    }
    const Comp = registry[type] ?? registry["unknown"];
    const resolvedProps = resolveProps(node.type, node.props, scope);
    const explicitChildren = Array.isArray(resolvedProps.children) ? resolvedProps.children : void 0;
    const childrenNodes = explicitChildren ? explicitChildren.map((ch, idx) => ch && typeof ch === "object" && "type" in ch ? import_react4.default.createElement(import_react4.default.Fragment, { key: idx }, renderNode(ch, scope)) : ch) : renderChildren(node, scope);
    return import_react4.default.createElement(Comp, resolvedProps, childrenNodes);
  }
  function renderChildren(node, scope) {
    if (!node.children || node.children.length === 0) return null;
    return node.children.map((child, idx) => import_react4.default.createElement(import_react4.default.Fragment, { key: idx }, renderNode(child, scope)));
  }
  function inferInputKind(nodeType) {
    switch (nodeType) {
      case "textInput":
      case "textarea":
        return "text";
      case "numberInput":
        return "number";
      case "select":
        return "select";
      case "checkbox":
      case "switch":
        return "checkbox";
      case "radioGroup":
        return "radio";
      default:
        return "generic";
    }
  }
  function materializeEmbeddedNodes(nodeType, resolved, scope) {
    if (nodeType === "tabs" && Array.isArray(resolved.items)) {
      ;
      resolved.items = resolved.items.map((it) => ({
        ...it,
        content: it?.content && typeof it.content === "object" && "type" in it.content ? renderNode(it.content, scope) : it.content
      }));
    }
    if (nodeType === "card") {
      if (resolved.header && typeof resolved.header === "object" && "type" in resolved.header) {
        ;
        resolved.header = renderNode(resolved.header, scope);
      }
      if (resolved.footer && typeof resolved.footer === "object" && "type" in resolved.footer) {
        ;
        resolved.footer = renderNode(resolved.footer, scope);
      }
    }
    if (nodeType === "popover") {
      if (resolved.trigger && typeof resolved.trigger === "object" && "type" in resolved.trigger) {
        ;
        resolved.trigger = renderNode(resolved.trigger, scope);
      }
      if (resolved.content && typeof resolved.content === "object" && "type" in resolved.content) {
        ;
        resolved.content = renderNode(resolved.content, scope);
      }
    }
  }
  function resolveProps(nodeType, props, scope) {
    const resolved = resolveBinding(props ?? {}, contextData, scope);
    materializeEmbeddedNodes(nodeType, resolved, scope);
    if ("onPress" in (props ?? {})) {
      const onPress = resolved.onPress;
      resolved.onClick = () => dispatchAction(spec, onPress, options);
    }
    if ("onSubmit" in (props ?? {})) {
      const onSubmit = resolved.onSubmit;
      resolved.onSubmit = (e) => {
        if (e?.preventDefault) e.preventDefault();
        dispatchAction(spec, onSubmit, options);
      };
    }
    if ("url" in (props ?? {})) {
      const url = resolved.url;
      const onClick = resolved.onClick;
      resolved.onClick = () => {
        if (onClick) onClick();
        if (url && options.onOpenUrl) options.onOpenUrl(url);
      };
    }
    if ("onChange" in (props ?? {})) {
      const kind = inferInputKind(nodeType);
      resolved.onChange = (e) => {
        const value = getEventValue(e, kind);
        try {
          dispatchAction(
            { ...spec, actions: { ...spec.actions ?? {}, __change: { kind: "state.set", path: resolved.path ?? "", value } } },
            { action: "__change" },
            options
          );
        } finally {
          const path = props.path;
          if (path) setLocalData((prev) => deepSet(prev, path, value));
        }
      };
    }
    if ("onOpenChange" in (props ?? {})) {
      ;
      resolved.onOpenChange = (open) => {
        try {
          dispatchAction(
            { ...spec, actions: { ...spec.actions ?? {}, __open: { kind: "state.set", path: resolved.path ?? "", value: open } } },
            { action: "__open" },
            options
          );
        } finally {
          const path = props.path;
          if (path) setLocalData((prev) => deepSet(prev, path, open));
        }
      };
    }
    return resolved;
  }
  return import_react4.default.createElement(import_react4.default.Fragment, null, renderNode(spec.view, contextData ?? {}));
}

// src/renderer/index.tsx
function renderUISpec(container, spec, options = {}) {
  const registry = getDefaultRegistry();
  applyThemeTokens(spec.theme?.tokens, container.ownerDocument);
  const root = (0, import_client.createRoot)(container);
  root.render(
    import_react5.default.createElement(RenderEngine, { spec, options, registry })
  );
  return {
    unmount() {
      root.unmount();
    }
  };
}

// src/renderer/patch.ts
function isAllowed(path) {
  return path.startsWith("/data") || path.startsWith("/view");
}
function stripLeadingSlash(path) {
  return path.replace(/^\//, "");
}
function applyPatch(spec, ops) {
  let next = { ...spec };
  for (const op of ops) {
    if (!isAllowed(op.path)) continue;
    const targetPath = stripLeadingSlash(op.path).replaceAll("/", ".");
    switch (op.op) {
      case "add":
      case "replace": {
        next = deepSet(next, targetPath, op.value);
        break;
      }
      case "remove": {
        const parts = targetPath.split(".");
        const parentPath = parts.slice(0, -1).join(".");
        const key = parts[parts.length - 1];
        const parent = deepGet(next, parentPath);
        if (Array.isArray(parent)) {
          const idx = Number(key);
          if (!Number.isNaN(idx)) {
            const clone = [...parent];
            clone.splice(idx, 1);
            next = deepSet(next, parentPath, clone);
          }
        } else if (parent && typeof parent === "object") {
          const clone = { ...parent };
          delete clone[key];
          next = deepSet(next, parentPath, clone);
        }
        break;
      }
    }
  }
  return next;
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  applyPatch,
  renderUISpec
});
//# sourceMappingURL=index.cjs.map