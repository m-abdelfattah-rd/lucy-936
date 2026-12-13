"use client";

// components/command-center/bundle-temp.tsx
import { useEffect as useEffect5, useState as useState18 } from "react";

// components/command-center/App.tsx
import { useState as useState17 } from "react";

// components/command-center/compat.tsx
import { Children, createContext, isValidElement, useContext, useEffect, useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
var SnapshotContext = createContext({});
function useSnapshot() {
  return useContext(SnapshotContext);
}
function useLiveItems(key) {
  return useSnapshot().live?.[key] ?? [];
}
var PathContext = createContext("/");
function NavLink({ to, end, children, ...props }) {
  const path = useContext(PathContext);
  return /* @__PURE__ */ jsx("a", { ...props, href: "/command-center" + (to === "/" ? "" : to), "aria-current": path === to || !end && to !== "/" && path.startsWith(to + "/") ? "page" : void 0, children });
}
function Route(_) {
  return null;
}
function Routes({ children }) {
  const path = useContext(PathContext);
  const routes = Children.toArray(children).filter(isValidElement);
  return routes.find((r) => r.props.path === path)?.props.element ?? routes.find((r) => r.props.path === "*")?.props.element ?? null;
}
function useLocalState(key, initial) {
  const [x, setX] = useState(initial);
  useEffect(() => {
    try {
      const v = localStorage.getItem(key);
      if (v) setX(v);
    } catch {
    }
  }, [key]);
  return [x, (v) => {
    setX(v);
    try {
      localStorage.setItem(key, v);
    } catch {
    }
  }];
}
function FileCard({ children, ...p }) {
  return /* @__PURE__ */ jsx("div", { ...p, className: "acc-page-frame", children });
}
function Closing({ children }) {
  return /* @__PURE__ */ jsx("footer", { className: "acc-closing", children });
}
var Link = NavLink;
function useSearchParams() {
  const [p, set] = useState(() => new URLSearchParams(typeof location === "undefined" ? "" : location.search));
  return [p, (v, o) => {
    const q = typeof v === "function" ? v(p) : v;
    set(q);
    const u = new URL(location.href);
    u.search = q.toString();
    if (o?.replace) history.replaceState(null, "", u);
    else history.pushState(null, "", u);
  }];
}

// components/command-center/PrivateNote.tsx
import { useState as useState2 } from "react";
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
function PrivateNote({ lang }) {
  const ar = lang === "ar";
  const [text, setText] = useState2("");
  const [status, setStatus] = useState2("");
  return /* @__PURE__ */ jsxs2("section", { className: "acc-panel", children: [
    /* @__PURE__ */ jsx2("h2", { children: ar ? "\u0645\u0644\u0627\u062D\u0638\u0629 \u0641\u064A \u0644\u0648\u062D\u0629 \u0644\u0648\u0633\u064A" : "Note for the Lucy board" }),
    /* @__PURE__ */ jsx2("p", { children: ar ? "\u0627\u0644\u0645\u0644\u0627\u062D\u0638\u0629 \u062A\u062A\u062D\u0641\u0638 \u0641\u064A \u0627\u0644\u0644\u0648\u062D\u0629 \u0627\u0644\u062E\u0627\u0635\u0629 \u0628\u062F\u0644 \u0627\u0644\u0625\u0631\u0633\u0627\u0644 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628." : "The note is saved to the private board instead of being sent to WhatsApp." }),
    /* @__PURE__ */ jsxs2("form", { onSubmit: async (e) => {
      e.preventDefault();
      setStatus("");
      try {
        const r = await fetch("/api/notes", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text, target: { kind: "board", label: "\u0645\u0631\u0643\u0632 \u0627\u0644\u0642\u064A\u0627\u062F\u0629" } }) });
        if (r.ok) {
          setText("");
          setStatus(ar ? "\u0627\u062A\u062D\u0641\u0638\u062A" : "Saved");
        } else setStatus(ar ? "\u0645\u0627 \u0627\u062A\u062D\u0641\u0638\u062A\u0634" : "Not saved");
      } catch {
        setStatus(ar ? "\u0645\u0627 \u0627\u062A\u062D\u0641\u0638\u062A\u0634" : "Not saved");
      }
    }, children: [
      /* @__PURE__ */ jsx2("textarea", { className: "acc-input", required: true, maxLength: 1500, rows: 4, value: text, onChange: (e) => setText(e.target.value), "aria-label": ar ? "\u0627\u0644\u0645\u0644\u0627\u062D\u0638\u0629" : "Note" }),
      /* @__PURE__ */ jsx2("button", { type: "submit", className: "acc-btn", children: ar ? "\u0627\u062D\u0641\u0638" : "Save" }),
      /* @__PURE__ */ jsx2("output", { children: status })
    ] })
  ] });
}

// components/command-center/components.tsx
import React3, { useEffect as useEffect2, useRef, useState as useState3 } from "react";

// components/command-center/i18n.ts
var t = {
  ar: {
    appTitle: "\u0645\u0631\u0643\u0632 \u0627\u0644\u0642\u064A\u0627\u062F\u0629",
    appSub: "\u0645\u062A\u0627\u0628\u0639\u0629 \u0634\u063A\u0644\u0643 \u0645\u0646 \u0622\u062E\u0631 \u0646\u0633\u062E\u0629 \u0645\u062D\u0641\u0648\u0638\u0629",
    sourcesPage: { gate: "\u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u0646\u0634\u0631", gatePass: "\u0622\u062E\u0631 \u062A\u0634\u063A\u064A\u0644 \u0646\u0627\u062C\u062D", gateFail: "\u0622\u062E\u0631 \u062A\u0634\u063A\u064A\u0644 \u0641\u0627\u0634\u0644", gateNone: "\u0645\u0627 \u0627\u0634\u062A\u063A\u0644\u062A\u0634 \u0628\u0639\u062F", gateRoutes: "\u0635\u0641\u062D\u0627\u062A \u0645\u0641\u062D\u0648\u0635\u0629", gateRev: "\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629", gateAt: "\u0622\u062E\u0631 \u062A\u0634\u063A\u064A\u0644", gateGen: "\u0645\u0646\u0634\u0648\u0631", versions: "\u0627\u0644\u0646\u0633\u062E \u0627\u0644\u0645\u0646\u0634\u0648\u0631\u0629", verRev: "\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629", verWhat: "\u0625\u064A\u0647 \u0627\u0644\u0644\u064A \u0627\u062A\u063A\u064A\u0631", projects: "\u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639", tasks: "\u0627\u0644\u0645\u0647\u0627\u0645", videos: "\u0627\u0644\u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A", accounts: "\u0627\u0644\u062D\u0633\u0627\u0628\u0627\u062A \u0648\u0627\u0644\u0645\u0646\u0635\u0627\u062A", instructions: "\u0627\u0644\u0642\u0648\u0627\u0639\u062F \u0627\u0644\u062B\u0627\u0628\u062A\u0629", assets: "\u0627\u0644\u0623\u0635\u0648\u0644", requests: "\u0627\u0644\u0637\u0644\u0628\u0627\u062A", events: "\u0627\u0644\u0623\u062D\u062F\u0627\u062B", items: "\u0639\u0646\u0635\u0631", ok: "\u0645\u062D\u062F\u062B", method: "\u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u062A\u062D\u062F\u064A\u062B", manual: "\u062A\u0633\u062C\u064A\u0644 \u064A\u062F\u0648\u064A \u0639\u0628\u0631 \u0627\u0644\u0648\u0643\u064A\u0644", note: "\u0643\u0644 \u0645\u0635\u062F\u0631 \u0647\u0646\u0627 \u0628\u064A\u062A\u0643\u062A\u0628 \u0628\u0625\u064A\u062F \u0627\u0644\u0648\u0643\u064A\u0644 \u0645\u0646 \u0643\u0644\u0627\u0645\u0643 \u0648\u0645\u062A\u0627\u0628\u0639\u062A\u0647\u060C \u0648\u0645\u0641\u064A\u0634 \u0631\u0628\u0637 \u062A\u0644\u0642\u0627\u0626\u064A \u0628\u0623\u064A \u062E\u062F\u0645\u0629 \u062E\u0627\u0631\u062C\u064A\u0629 \u0644\u0633\u0647." },
    nav: { overview: "\u0646\u0638\u0631\u0629 \u0639\u0627\u0645\u0629", projects: "\u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639", mindmap: "\u0627\u0644\u062E\u0631\u064A\u0637\u0629 \u0627\u0644\u0630\u0647\u0646\u064A\u0629", videos: "\u0627\u0644\u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A", rules: "\u0627\u0644\u0642\u0648\u0627\u0639\u062F \u0627\u0644\u062B\u0627\u0628\u062A\u0629", assets: "\u0627\u0644\u0623\u0635\u0648\u0644", log: "\u0627\u0644\u0633\u062C\u0644", tasks: "\u0627\u0644\u0645\u0647\u0627\u0645", sources: "\u0627\u0644\u0645\u0635\u0627\u062F\u0631", sessions: "\u0627\u0644\u062C\u0644\u0633\u0627\u062A", sandbox: "\u062C\u0644\u0633\u0627\u062A \u0627\u0644\u0633\u0627\u0646\u062F\u0628\u0648\u0643\u0633", decisions: "\u0633\u062C\u0644 \u0627\u0644\u0642\u0631\u0627\u0631\u0627\u062A", month: "\u0633\u062C\u0644 \u0627\u0644\u0634\u0647\u0631", more: "\u0627\u0644\u0645\u0632\u064A\u062F" },
    taskUi: { reply: "\u0627\u0643\u062A\u0628 \u0631\u062F\u0643 \u0647\u0646\u0627\u2026", send: "\u0627\u0628\u0639\u062A \u0641\u064A \u0627\u0644\u0634\u0627\u062A", open: "\u0627\u0641\u062A\u062D \u0627\u0644\u0634\u0627\u062A", hint: "\u0627\u0644\u0632\u0631\u0627\u0631 \u0628\u064A\u0641\u062A\u062D \u0648\u0627\u062A\u0633\u0627\u0628 \u0648\u0627\u0644\u0646\u0635 \u062C\u0627\u0647\u0632\u060C \u0648\u0627\u0646\u062A \u0627\u0644\u0644\u064A \u0628\u062A\u0636\u063A\u0637 \u0625\u0631\u0633\u0627\u0644. \u0645\u0641\u064A\u0634 \u0625\u0631\u0633\u0627\u0644 \u062A\u0644\u0642\u0627\u0626\u064A.", all: "\u0627\u0644\u0643\u0644", status: "\u0627\u0644\u062D\u0627\u0644\u0629", project: "\u0627\u0644\u0645\u0634\u0631\u0648\u0639", empty: "\u0645\u0641\u064A\u0634 \u0645\u0647\u0627\u0645", search: "\u062F\u0648\u0651\u0631 \u0641\u064A \u0627\u0644\u0645\u0647\u0627\u0645\u2026", sortLabel: "\u062A\u0631\u062A\u064A\u0628", sortNewest: "\u0627\u0644\u0623\u062D\u062F\u062B", due: "\u0627\u0644\u0627\u0633\u062A\u062D\u0642\u0627\u0642", overdue: "\u0645\u062A\u0623\u062E\u0631" },
    fresh: { updated: "\u0622\u062E\u0631 \u062A\u062D\u062F\u064A\u062B", stale: "\u0623\u0642\u062F\u0645 \u0645\u0646 24 \u0633\u0627\u0639\u0629", newSince: "\u062C\u062F\u064A\u062F \u0622\u062E\u0631 24 \u0633\u0627\u0639\u0629", newSinceVisit: "\u062C\u062F\u064A\u062F \u0645\u0646 \u0622\u062E\u0631 \u0632\u064A\u0627\u0631\u062A\u0643", noStore: "\u0627\u0644\u062A\u062E\u0632\u064A\u0646 \u0645\u0634 \u0645\u062A\u0627\u062D \u0641\u064A \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u062F\u0647\u060C \u0641\u0628\u0646\u0639\u0631\u0636 \u0622\u062E\u0631 24 \u0633\u0627\u0639\u0629.", newPill: "\u062C\u062F\u064A\u062F", staleSections: "\u0623\u0642\u0633\u0627\u0645 \u0623\u0642\u062F\u0645 \u0645\u0646 24 \u0633\u0627\u0639\u0629", staleOne: "\u0642\u0633\u0645 \u0623\u0642\u062F\u0645 \u0645\u0646 24 \u0633\u0627\u0639\u0629" },
    needs: { title: "\u0645\u062D\u062A\u0627\u062C \u0645\u0646\u0643 \u062F\u0644\u0648\u0642\u062A\u064A", blocked: "\u0645\u062A\u0648\u0642\u0641", waiting: "\u0645\u0633\u062A\u0646\u064A\u0643", overdue: "\u0645\u062A\u0623\u062E\u0631", stale: "\u062D\u062F\u0627\u062B\u0629 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A", staleYes: "\u0623\u0642\u062F\u0645 \u0645\u0646 24 \u0633\u0627\u0639\u0629", staleNo: "\u0645\u062D\u062F\u062B\u0629", all: "\u0627\u0644\u0643\u0644", less: "\u0623\u0642\u0644" },
    kpi: { openTasks: "\u0645\u0647\u0627\u0645 \u0645\u0641\u062A\u0648\u062D\u0629", inReview: "\u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A \u0641\u064A \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629", published: "\u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A \u0645\u0646\u0634\u0648\u0631\u0629", requestsToday: "\u0637\u0644\u0628\u0627\u062A \u0627\u0644\u0646\u0647\u0627\u0631\u062F\u0647" },
    timeline: "\u0622\u062E\u0631 \u0627\u0644\u0623\u062D\u062F\u0627\u062B",
    lastSync: "\u0622\u062E\u0631 \u0645\u0632\u0627\u0645\u0646\u0629",
    status: { done: "\u062A\u0645", in_progress: "\u0634\u063A\u0627\u0644", waiting: "\u0645\u0633\u062A\u0646\u064A\u0643", blocked: "\u0645\u062A\u0648\u0642\u0641", deferred: "\u0645\u0624\u062C\u0644" },
    empty: { generic: "\u0645\u0641\u064A\u0634 \u0628\u064A\u0627\u0646\u0627\u062A \u0647\u0646\u0627 \u0644\u0633\u0647", requests: "\u0645\u0641\u064A\u0634 \u0637\u0644\u0628\u0627\u062A \u0645\u0633\u062C\u0644\u0629 \u0644\u0633\u0647", tasks: "\u0645\u0641\u064A\u0634 \u0645\u0647\u0627\u0645 \u0645\u0641\u062A\u0648\u062D\u0629", videos: "\u0645\u0641\u064A\u0634 \u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A \u0647\u0646\u0627 \u0644\u0633\u0647", rules: "\u0645\u0641\u064A\u0634 \u0642\u0648\u0627\u0639\u062F \u0645\u0637\u0627\u0628\u0642\u0629", events: "\u0645\u0641\u064A\u0634 \u0623\u062D\u062F\u0627\u062B \u0644\u0633\u0647" },
    projects: { search: "\u062F\u0648\u0651\u0631 \u0641\u064A \u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639\u2026", sortPct: "\u062A\u0631\u062A\u064A\u0628: \u0627\u0644\u0646\u0633\u0628\u0629", sortOpen: "\u062A\u0631\u062A\u064A\u0628: \u0627\u0644\u0639\u0646\u0627\u0635\u0631 \u0627\u0644\u0645\u0641\u062A\u0648\u062D\u0629", sortAlpha: "\u062A\u0631\u062A\u064A\u0628: \u0623\u0628\u062C\u062F\u064A", open: "\u0639\u0646\u0627\u0635\u0631 \u0645\u0641\u062A\u0648\u062D\u0629", next: "\u0627\u0644\u062E\u0637\u0648\u0629 \u0627\u0644\u062C\u0627\u064A\u0629", goal: "\u0627\u0644\u0647\u062F\u0641", drill: "\u0643\u0644 \u0627\u0644\u0637\u0644\u0628\u0627\u062A \u0627\u0644\u0645\u0631\u062A\u0628\u0637\u0629", close: "\u0642\u0641\u0644", progress: "\u0627\u0644\u062A\u0642\u062F\u0645", calc: "\u0627\u0644\u0646\u0633\u0628\u0629 = \u0627\u0644\u0645\u0646\u062C\u0632 \xF7 (\u0627\u0644\u0645\u0646\u062C\u0632 + \u0627\u0644\u0645\u0633\u062A\u062D\u0642)", due: "\u0645\u0633\u062A\u062D\u0642", rule: "\u0627\u0644\u0645\u0624\u062C\u0644 \u0648\u0627\u0644\u0645\u062A\u0648\u0642\u0641 \u0639\u0644\u0649 \u063A\u064A\u0631\u0646\u0627 \u0638\u0627\u0647\u0631\u064A\u0646 \u0628\u0633 \u0645\u0634 \u062F\u0627\u062E\u0644\u064A\u0646 \u0641\u064A \u0627\u0644\u0646\u0633\u0628\u0629" },
    pageError: { title: "\u0627\u0644\u0635\u0641\u062D\u0629 \u062F\u064A \u0648\u0642\u0639\u062A", body: "\u062D\u0635\u0644 \u062E\u0637\u0623 \u063A\u064A\u0631 \u0645\u062A\u0648\u0642\u0639. \u0628\u0627\u0642\u064A \u0627\u0644\u0635\u0641\u062D\u0627\u062A \u0634\u063A\u0627\u0644\u0629\u060C \u0648\u0627\u0644\u0645\u0634\u0643\u0644\u0629 \u0627\u062A\u0633\u062C\u0644\u062A \u0644\u0644\u0625\u0635\u0644\u0627\u062D.", back: "\u0631\u062C\u0648\u0639 \u0644\u0646\u0638\u0631\u0629 \u0639\u0627\u0645\u0629" },
    notFound: { title: "\u0627\u0644\u0635\u0641\u062D\u0629 \u0645\u0634 \u0645\u0648\u062C\u0648\u062F\u0629", body: "\u0627\u0644\u0631\u0627\u0628\u0637 \u062F\u0647 \u0645\u0634 \u0628\u064A\u0648\u0635\u0651\u0644 \u0644\u0635\u0641\u062D\u0629 \u0641\u064A \u0627\u0644\u0644\u0648\u062D\u0629. \u064A\u0645\u0643\u0646 \u0627\u062A\u0643\u062A\u0628 \u063A\u0644\u0637 \u0623\u0648 \u0627\u062A\u063A\u064A\u0651\u0631 \u0627\u0633\u0645 \u0627\u0644\u0635\u0641\u062D\u0629. \u0627\u062E\u062A\u0627\u0631 \u0645\u0646 \u062A\u062D\u062A.", home: "\u0646\u0638\u0631\u0629 \u0639\u0627\u0645\u0629", log: "\u0633\u062C\u0644 \u0627\u0644\u0634\u0647\u0631", sessions: "\u0627\u0644\u062C\u0644\u0633\u0627\u062A" },
    gsearch: { open: "\u0627\u0641\u062A\u062D \u0627\u0644\u0628\u062D\u062B", placeholder: "\u062F\u0648\u0651\u0631 \u0641\u064A \u0643\u0644 \u062D\u0627\u062C\u0629\u2026", results: "\u0646\u062A\u064A\u062C\u0629", none: "\u0645\u0641\u064A\u0634 \u0646\u062A\u0627\u0626\u062C \u0645\u0637\u0627\u0628\u0642\u0629", kind: { project: "\u0645\u0634\u0631\u0648\u0639", task: "\u0645\u0647\u0645\u0629", request: "\u0637\u0644\u0628", asset: "\u0623\u0635\u0644", video: "\u0641\u064A\u062F\u064A\u0648", rule: "\u0642\u0627\u0639\u062F\u0629" } },
    tags: { money: "\u0641\u0644\u0648\u0633", reporting: "\u062A\u0642\u0627\u0631\u064A\u0631", jobs: "\u0648\u0638\u0627\u0626\u0641", cv: "\u0633\u064A\u0631\u0629", platforms: "\u0645\u0646\u0635\u0627\u062A", content: "\u0645\u062D\u062A\u0648\u0649", security: "\u0623\u0645\u0627\u0646", office: "\u0627\u0644\u0645\u0643\u062A\u0628", website: "\u0627\u0644\u0645\u0648\u0642\u0639", dashboard: "\u0627\u0644\u0644\u0648\u062D\u0629" },
    mind: { goals: "\u0627\u0644\u0623\u0647\u062F\u0627\u0641", pick: "\u0627\u062E\u062A\u0627\u0631 \u0645\u0634\u0631\u0648\u0639", all: "\u0643\u0644 \u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639", hint: "\u0627\u0633\u062D\u0628 \u0644\u0644\u062A\u062D\u0631\u064A\u0643\u060C \u0639\u062C\u0644\u0629 \u0627\u0644\u0645\u0627\u0648\u0633 \u0623\u0648 \u0627\u0644\u0632\u0631\u0627\u064A\u0631 \u0644\u0644\u0632\u0648\u0645\u060C \u062F\u0648\u0633 \u0639\u0644\u0649 \u0639\u0642\u062F\u0629 \u0644\u0644\u062A\u0641\u0627\u0635\u064A\u0644\u060C \u0648\u0627\u0644\u0633\u0647\u0645 \u064A\u0637\u0648\u064A/\u064A\u0641\u0631\u062F", hintTree: "\u062F\u0648\u0633 \u0639\u0644\u0649 \u0623\u064A \u0639\u0642\u062F\u0629 \u0644\u0644\u062A\u0641\u0627\u0635\u064A\u0644\u060C \u0648\u0627\u0644\u0632\u0631 + \u0623\u0648 \u2212 \u064A\u0637\u0648\u064A \u0648\u064A\u0641\u0631\u062F \u0627\u0644\u0641\u0631\u0648\u0639", expand: "\u0627\u0641\u0631\u062F", collapse: "\u0627\u0637\u0648\u064A", zoomIn: "\u062A\u0643\u0628\u064A\u0631", zoomOut: "\u062A\u0635\u063A\u064A\u0631", reset: "\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0636\u0628\u0637", details: "\u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0639\u0642\u062F\u0629", openItems: "\u0639\u0646\u0627\u0635\u0631 \u0645\u0641\u062A\u0648\u062D\u0629", elements: "\u0627\u0644\u0639\u0646\u0627\u0635\u0631", search: "\u062F\u0648\u0651\u0631 \u0641\u064A \u0627\u0644\u062E\u0631\u064A\u0637\u0629\u2026", matches: "\u0646\u062A\u064A\u062C\u0629" },
    videosPage: { idea: "\u0641\u0643\u0631\u0629", script: "\u0633\u0643\u0631\u064A\u0628\u062A", building: "\u0628\u0646\u0627\u0621", review: "\u0645\u0631\u0627\u062C\u0639\u0629", approved: "\u0645\u0639\u062A\u0645\u062F", published: "\u0645\u0646\u0634\u0648\u0631", views: "\u0645\u0634\u0627\u0647\u062F\u0629", rights: "\u0627\u0644\u062D\u0642\u0648\u0642", sources: "\u0627\u0644\u0645\u0635\u0627\u062F\u0631", rightsOk: "\u0627\u0644\u062D\u0642\u0648\u0642 \u2713", preview: "\u0645\u0639\u0627\u064A\u0646\u0629", channel: "\u0627\u0644\u0642\u0646\u0627\u0629" },
    rulesPage: { allTags: "\u0643\u0644 \u0627\u0644\u0648\u0633\u0648\u0645", tags: "\u0627\u0644\u0648\u0633\u0648\u0645", search: "\u062F\u0648\u0651\u0631 \u0641\u064A \u0627\u0644\u0642\u0648\u0627\u0639\u062F\u2026", source: "\u0627\u0644\u0645\u0635\u062F\u0631", tabsLabel: "\u0627\u0644\u0642\u0648\u0627\u0639\u062F \u0623\u0648 \u0627\u0644\u062F\u0633\u062A\u0648\u0631", tabRules: "\u0627\u0644\u0642\u0648\u0627\u0639\u062F \u0627\u0644\u062B\u0627\u0628\u062A\u0629", tabConst: "\u0627\u0644\u062F\u0633\u062A\u0648\u0631", derived: "\u0627\u0644\u062F\u0633\u062A\u0648\u0631 \u062F\u0647 \u0646\u0635 \u0642\u0648\u0627\u0639\u062F\u0643 \u0627\u0644\u064014 \u0632\u064A \u0645\u0627 \u0643\u062A\u0628\u062A\u0647\u0627 \u0628\u0627\u0644\u062D\u0631\u0641\u060C \u0648\u0645\u0639\u0627\u0647\u0627 \u0645\u0635\u062F\u0631\u0647\u0627 \u0648\u062A\u0627\u0631\u064A\u062E\u0647\u0627. \u0627\u0644\u0633\u0637\u0631 \u0627\u0644\u0644\u064A \u062A\u062D\u062A \u0643\u0644 \u0642\u0627\u0639\u062F\u0629 \u0634\u0631\u062D \u0628\u0635\u064A\u0627\u063A\u0629 \u0627\u0644\u0648\u0643\u064A\u0644\u060C \u0645\u0634 \u0642\u0627\u0639\u062F\u0629.", sources: "\u0627\u0644\u0645\u0635\u062F\u0631", explain: "\u0634\u0631\u062D (\u0635\u064A\u0627\u063A\u0629 \u0627\u0644\u0648\u0643\u064A\u0644)" },
    assetsPage: { statusLabel: "\u0627\u0644\u062D\u0627\u0644\u0629", allStatus: "\u0643\u0644 \u0627\u0644\u062D\u0627\u0644\u0627\u062A", status: { ok: "\u062D\u062F\u064A\u062B", stale: "\u0645\u062D\u062A\u0627\u062C \u0645\u0631\u0627\u062C\u0639\u0629", none: "\u0645\u0627 \u0627\u062A\u0623\u0643\u062F\u0634" }, search: "\u062F\u0648\u0651\u0631 \u0641\u064A \u0627\u0644\u0623\u0635\u0648\u0644 \u0648\u0627\u0644\u0645\u0639\u0631\u0641\u0629\u2026", kind: "\u0627\u0644\u0646\u0648\u0639", project: "\u0627\u0644\u0645\u0634\u0631\u0648\u0639", checked: "\u0627\u062A\u0623\u0643\u062F\u062A", notChecked: "\u0644\u0633\u0647 \u0645\u0627 \u0627\u062A\u0623\u0643\u062F\u062A\u0634", total: "\u0623\u0635\u0644", allTypes: "\u0643\u0644 \u0627\u0644\u0623\u0646\u0648\u0627\u0639", kinds: { repo: "\u0631\u064A\u0628\u0648", doc: "\u0645\u0633\u062A\u0646\u062F", account: "\u062D\u0633\u0627\u0628", site: "\u0645\u0648\u0642\u0639", file: "\u0645\u0644\u0641", knowledge: "\u0645\u0639\u0631\u0641\u0629" }, more: "\u0639\u0631\u0636 \u0627\u0644\u0645\u0632\u064A\u062F" },
    monthPage: { rule: "\u0627\u0644\u0644\u064A \u0628\u064A\u062A\u0633\u062C\u0644: \u0627\u0644\u0646\u062A\u064A\u062C\u0629\u060C \u0627\u0644\u0645\u0644\u0641\u0627\u062A \u0627\u0644\u0644\u064A \u0627\u062A\u063A\u064A\u0631\u062A\u060C \u0631\u0642\u0645 \u0627\u0644\u0642\u0631\u0627\u0631\u060C \u0627\u0644\u0628\u0646\u062F \u0627\u0644\u0645\u0641\u062A\u0648\u062D \u0648\u0635\u0627\u062D\u0628\u0647\u060C \u0627\u0644\u062A\u0627\u0631\u064A\u062E \u0648\u0627\u0644\u0648\u0643\u064A\u0644 \u0648\u0645\u0639\u0631\u0651\u0641 \u0627\u0644\u062C\u0644\u0633\u0629. \u0627\u0644\u0644\u064A \u0628\u064A\u062A\u0634\u0627\u0644: \u0627\u0644\u0623\u0648\u0627\u0645\u0631 \u0627\u0644\u062E\u0627\u0645 \u0648\u0627\u0644\u0640transcripts \u0648\u0627\u0644\u062E\u0637\u0648\u0627\u062A \u0627\u0644\u0648\u0633\u064A\u0637\u0629 \u2014 \u0645\u0643\u0627\u0646\u0647\u0627 \u0645\u0644\u0641 \u0627\u0644\u062C\u0644\u0633\u0629.", index: "\u0641\u0647\u0631\u0633 \u0627\u0644\u0623\u064A\u0627\u0645", prev: "\u0627\u0644\u0634\u0647\u0631 \u0627\u0644\u0633\u0627\u0628\u0642", none: "\u0645\u0641\u064A\u0634 \u0634\u0647\u0631 \u0623\u0642\u062F\u0645 \u0645\u0633\u062C\u0644", result: "\u0627\u0644\u0646\u062A\u064A\u062C\u0629", files: "\u0627\u0644\u0645\u0644\u0641\u0627\u062A", decision: "\u0627\u0644\u0642\u0631\u0627\u0631", open: "\u0627\u0644\u0628\u0646\u062F \u0627\u0644\u0645\u0641\u062A\u0648\u062D", owner: "\u0627\u0644\u0648\u0643\u064A\u0644", session: "\u0645\u0639\u0631\u0651\u0641 \u0627\u0644\u062C\u0644\u0633\u0629", legacy: "\u0642\u062F\u064A\u0645 \u063A\u064A\u0631 \u0645\u064F\u0647\u0627\u062C\u064E\u0631", entries: "\u0628\u0646\u062F", review: "\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0623\u0633\u0628\u0648\u0639\u064A\u0629", reviewBody: "10 \u062F\u0642\u0627\u064A\u0642: \u0646\u0642\u0644 \u0627\u0644\u0642\u0631\u0627\u0631\u0627\u062A \u0644\u0644\u0631\u064A\u062C\u0633\u062A\u0631\u060C \u0648\u0642\u0641\u0644 \u0623\u0648 \u062A\u0631\u062D\u064A\u0644 \u0627\u0644\u0628\u0646\u0648\u062F \u0627\u0644\u0645\u0641\u062A\u0648\u062D\u0629 \u0628\u0635\u0627\u062D\u0628 \u0648\u0645\u0648\u0639\u062F \u0645\u0631\u0627\u062C\u0639\u0629.", reviewDecisions: "\u0642\u0631\u0627\u0631\u0627\u062A \u062C\u062F\u064A\u062F\u0629", reviewOpen: "\u0628\u0646\u0648\u062F \u0645\u0641\u062A\u0648\u062D\u0629", reviewCarried: "\u0628\u0646\u0648\u062F \u0645\u062A\u0631\u062D\u0651\u0644\u0629", openNone: "\u0645\u0641\u064A\u0634 \u0628\u0646\u0648\u062F \u0645\u0641\u062A\u0648\u062D\u0629", noLink: "\u0628\u0646\u062F \u0642\u062F\u064A\u0645 \u2014 \u0645\u0641\u064A\u0634 \u0645\u0644\u0641 \u062C\u0644\u0633\u0629", due: "\u0645\u0631\u0627\u062C\u0639\u0629", corrections: "\u062A\u0635\u062D\u064A\u062D\u0627\u062A (\u0627\u0644\u0623\u0635\u0644 \u0645\u062A\u062C\u0627\u0648\u064E\u0632 \u0645\u0634 \u0645\u062A\u0634\u0627\u0644)", superseded: "\u0645\u062A\u062C\u0627\u0648\u064E\u0632", noTime: "\u0648\u0642\u062A \u063A\u064A\u0631 \u0645\u0633\u062C\u0644", states: "\u062D\u0627\u0644\u0627\u062A \u0627\u0644\u0628\u0646\u062F: \u062A\u0645 = \u0625\u062C\u0631\u0627\u0621 \u062E\u0644\u0635 \xB7 \u0634\u063A\u0627\u0644 = \u0625\u062C\u0631\u0627\u0621 \u0634\u063A\u0627\u0644 \xB7 \u0645\u0641\u062A\u0648\u062D = \u0645\u0633\u062A\u0646\u064A \u062D\u062F \xB7 \u0645\u062A\u0648\u0642\u0641 = \u0627\u062A\u0648\u0642\u0641 \xB7 \u0641\u0634\u0644 = \u0627\u062A\u062D\u0627\u0648\u0644 \u0648\u0641\u0634\u0644 \xB7 \u062A\u0642\u0631\u064A\u0631 = \u0645\u0639\u0644\u0648\u0645\u0629 \u0627\u062A\u0633\u062C\u0644\u062A \u0648\u0645\u0634 \u0625\u062C\u0631\u0627\u0621." },
    decisionsPage: { title: "\u0633\u062C\u0644 \u0627\u0644\u0642\u0631\u0627\u0631\u0627\u062A", sub: "\u0643\u0644 \u0642\u0631\u0627\u0631 \u0628\u0631\u0642\u0645 \u062B\u0627\u0628\u062A\u060C \u0648\u0627\u0644\u0645\u0644\u063A\u064A \u0628\u064A\u0641\u0636\u0644 \u0638\u0627\u0647\u0631 \u0648\u0645\u0639\u0644\u0651\u0645.", num: "\u0627\u0644\u0631\u0642\u0645", date: "\u0627\u0644\u062A\u0627\u0631\u064A\u062E", topic: "\u0627\u0644\u0645\u0648\u0636\u0648\u0639", decision: "\u0627\u0644\u0642\u0631\u0627\u0631", owner: "\u0635\u0627\u062D\u0628 \u0627\u0644\u0642\u0631\u0627\u0631", status: "\u0627\u0644\u062D\u0627\u0644\u0629", session: "\u0627\u0644\u062C\u0644\u0633\u0629", active: "\u0633\u0627\u0631\u064A", superseded: "\u0645\u0644\u063A\u064A", pending: "\u0645\u0639\u0644\u0651\u0642 \u0639\u0644\u0649 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645", empty: "\u0645\u0641\u064A\u0634 \u0642\u0631\u0627\u0631\u0627\u062A \u0645\u0633\u062C\u0644\u0629 \u0644\u0633\u0647", open: "\u0627\u0641\u062A\u062D \u0627\u0644\u062C\u0644\u0633\u0629", more: "\u0627\u0642\u0631\u0623 \u0627\u0644\u0646\u0635 \u0627\u0644\u0643\u0627\u0645\u0644", less: "\u0627\u0642\u0635\u0631 \u0627\u0644\u0646\u0635" },
    sandboxPage: { title: "\u062C\u0644\u0633\u0627\u062A \u0627\u0644\u0633\u0627\u0646\u062F\u0628\u0648\u0643\u0633", sub: "\u0643\u0644 \u062C\u0644\u0633\u0629 \u0641\u064A \u0645\u0644\u0641 \u0644\u0648\u062D\u062F\u0647\u0627: \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u060C \u0627\u0644\u062E\u0637\u0648\u0627\u062A\u060C \u0627\u0644\u0646\u062A\u064A\u062C\u0629 \u0628\u0627\u0644\u0623\u0631\u0642\u0627\u0645\u060C \u0648\u0627\u0644\u0642\u0631\u0627\u0631.", required: "\u0625\u064A\u0647 \u0627\u0644\u0644\u064A \u0643\u0627\u0646 \u0645\u0637\u0644\u0648\u0628", steps: "\u0627\u0644\u062E\u0637\u0648\u0627\u062A", results: "\u0627\u0644\u0646\u062A\u064A\u062C\u0629 \u0628\u0627\u0644\u0623\u0631\u0642\u0627\u0645", decision: "\u0627\u0644\u0642\u0631\u0627\u0631", open: "\u0627\u0642\u0631\u0623 \u0627\u0644\u062C\u0644\u0633\u0629 \u0644\u0648\u062D\u062F\u0647\u0627", back: "\u0631\u062C\u0648\u0639 \u0644\u0643\u0644 \u0627\u0644\u062C\u0644\u0633\u0627\u062A", agent: "\u0627\u0644\u0648\u0643\u064A\u0644", source: "\u0627\u0644\u0645\u0635\u062F\u0631", single: "\u062C\u0644\u0633\u0629 \u0648\u0627\u062D\u062F\u0629", empty: "\u0645\u0641\u064A\u0634 \u062C\u0644\u0633\u0627\u062A \u0633\u0627\u0646\u062F\u0628\u0648\u0643\u0633 \u0644\u0633\u0647", project: "\u0627\u0644\u0645\u0634\u0631\u0648\u0639", count: "\u062C\u0644\u0633\u0629" },
    sessionsPage: { title: "\u062C\u0644\u0633\u0627\u062A \u0627\u0644\u0634\u063A\u0644", sub: "\u0643\u0644 \u062C\u0644\u0633\u0629 \u0628\u0646\u062F \u0644\u0648\u062D\u062F\u0647: \u0625\u064A\u0647 \u0627\u0644\u0644\u064A \u0627\u062A\u0639\u0645\u0644\u060C \u0648\u0625\u064A\u0647 \u0627\u0644\u0644\u064A \u0627\u062A\u0642\u0631\u0631\u060C \u0648\u0627\u0644\u0623\u062F\u0644\u0629.", done: "\u0625\u064A\u0647 \u0627\u0644\u0644\u064A \u0627\u062A\u0639\u0645\u0644", decisions: "\u0627\u0644\u0642\u0631\u0627\u0631\u0627\u062A", agent: "\u0627\u0644\u0648\u0643\u064A\u0644", today: "\u0627\u0644\u0646\u0647\u0627\u0631\u062F\u0647", week: "\u0622\u062E\u0631 7 \u0623\u064A\u0627\u0645", all: "\u0643\u0644 \u0627\u0644\u062C\u0644\u0633\u0627\u062A", count: "\u062C\u0644\u0633\u0629", decisionsCount: "\u0642\u0631\u0627\u0631", workCount: "\u0628\u0646\u062F \u0639\u0645\u0644", empty: "\u0645\u0641\u064A\u0634 \u062C\u0644\u0633\u0627\u062A \u0641\u064A \u0627\u0644\u0641\u062A\u0631\u0629 \u062F\u064A", evidence: "\u0627\u0644\u062F\u0644\u064A\u0644", none: "\u0645\u0641\u064A\u0634 \u0642\u0631\u0627\u0631\u0627\u062A \u0641\u064A \u0627\u0644\u062C\u0644\u0633\u0629 \u062F\u064A", project: "\u0627\u0644\u0645\u0634\u0631\u0648\u0639", link: "\u0644\u064A\u0646\u0643 \u0627\u0644\u062C\u0644\u0633\u0629", missing: "\u0627\u0644\u062C\u0644\u0633\u0629 \u062F\u064A \u0645\u0634 \u0645\u0648\u062C\u0648\u062F\u0629 \u0641\u064A \u0627\u0644\u0633\u062C\u0644", backAll: "\u0643\u0644 \u0627\u0644\u062C\u0644\u0633\u0627\u062A", single: "\u062C\u0644\u0633\u0629 \u0648\u0627\u062D\u062F\u0629" },
    copy: { label: "\u0627\u0646\u0633\u062E \u0645\u0644\u0641 \u0627\u0644\u062C\u0644\u0633\u0629 (markdown)", copied: "\u0627\u062A\u0646\u0633\u062E \u2713", manual: "\u0627\u0644\u0646\u0633\u062E \u0627\u0644\u0645\u0628\u0627\u0634\u0631 \u0645\u0642\u0641\u0648\u0644 \u0641\u064A \u0627\u0644\u0639\u0627\u0631\u0636 \u2014 \u0627\u0644\u0646\u0635 \u0645\u062D\u062F\u062F\u060C \u0627\u0636\u063A\u0637 Ctrl+C", toLog: "\u0628\u0646\u062F \u0627\u0644\u0633\u062C\u0644", filterTitle: "\u0628\u0646\u0648\u062F \u0627\u0644\u0633\u062C\u0644 \u0627\u0644\u0645\u0631\u062A\u0628\u0637\u0629 \u0628\u0627\u0644\u062C\u0644\u0633\u0629", filterNone: "\u0645\u0641\u064A\u0634 \u0628\u0646\u062F \u0633\u062C\u0644 \u0645\u0631\u0628\u0648\u0637 \u0628\u0627\u0644\u062C\u0644\u0633\u0629 \u062F\u064A \u0644\u0633\u0647", clear: "\u0634\u0648\u0641 \u0627\u0644\u0634\u0647\u0631 \u0643\u0644\u0647", sessionField: "\u0627\u0644\u062C\u0644\u0633\u0629", copySandbox: "\u0627\u0646\u0633\u062E \u0645\u0644\u0641 \u0627\u0644\u062C\u0644\u0633\u0629 \u0643\u0627\u0645\u0644 (markdown)" },
    logPage: { search: "\u062F\u0648\u0651\u0631 \u0641\u064A \u0627\u0644\u0633\u062C\u0644\u2026", all: "\u0627\u0644\u0643\u0644", exportCsv: "\u062A\u0635\u062F\u064A\u0631 CSV", copyHint: "\u0627\u0644\u062A\u0646\u0632\u064A\u0644 \u0627\u0644\u0645\u0628\u0627\u0634\u0631 \u0645\u0634 \u0645\u062A\u0627\u062D \u0641\u064A \u0627\u0644\u0639\u0627\u0631\u0636\u060C \u0627\u0646\u0633\u062E \u0627\u0644\u0640 CSV \u0645\u0646 \u0647\u0646\u0627", date: "\u0627\u0644\u062A\u0627\u0631\u064A\u062E", request: "\u0627\u0644\u0637\u0644\u0628", project: "\u0627\u0644\u0645\u0634\u0631\u0648\u0639", owner: "\u0627\u0644\u0645\u0633\u0626\u0648\u0644", notes: "\u0645\u0644\u0627\u062D\u0638\u0627\u062A", links: "\u0644\u064A\u0646\u0643\u0627\u062A", statusCol: "\u0627\u0644\u062D\u0627\u0644\u0629", agent: "\u0627\u0644\u0648\u0643\u064A\u0644", you: "\u062D\u0636\u0631\u062A\u0643", filterStatus: "\u0627\u0644\u062D\u0627\u0644\u0629", filterProject: "\u0627\u0644\u0645\u0634\u0631\u0648\u0639", copyCsv: "\u0627\u0646\u0633\u062E \u0627\u0644\u0640 CSV", last7: "\u0622\u062E\u0631 7 \u0623\u064A\u0627\u0645", copySummary: "\u0627\u0646\u0633\u062E \u0645\u0644\u062E\u0635", today: "\u0627\u0644\u0646\u0647\u0627\u0631\u062F\u0647", yesterday: "\u0625\u0645\u0628\u0627\u0631\u062D", more: "\u0639\u0631\u0636 \u0627\u0644\u0645\u0632\u064A\u062F" },
    toggle: "EN",
    closing: "\u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0645\u0646 \u0633\u062C\u0644 JSON \u0645\u062D\u0644\u064A \u0628\u064A\u062A\u062D\u062F\u062B \u0623\u0648\u0644 \u0628\u0623\u0648\u0644. \u0645\u0641\u064A\u0634 \u062A\u062A\u0628\u0639 \u0648\u0644\u0627 analytics.",
    live: "\u0645\u0628\u0627\u0634\u0631"
  },
  en: {
    appTitle: "Activity Command Center",
    appSub: "Your work from the latest saved snapshot",
    sourcesPage: { gate: "Release gate", gatePass: "Last run passed", gateFail: "Last run failed", gateNone: "Never run", gateRoutes: "Routes checked", gateRev: "Revision", gateAt: "Last run", gateGen: "Published", versions: "Published versions", verRev: "Revision", verWhat: "What changed", projects: "Projects", tasks: "Tasks", videos: "Videos", accounts: "Accounts & platforms", instructions: "Standing rules", assets: "Assets", requests: "Requests", events: "Events", items: "items", ok: "Fresh", method: "Update method", manual: "Logged by hand via the agent", note: "Every source here is written by the agent from your words and its follow-up. No automatic connection to any external service yet." },
    nav: { overview: "Overview", projects: "Projects", mindmap: "Mind Map", videos: "Videos", rules: "Standing Rules", assets: "Assets", log: "Log", tasks: "Tasks", sources: "Sources", sessions: "Sessions", sandbox: "Sandbox Sessions", decisions: "Decisions", month: "Monthly log", more: "More" },
    taskUi: { reply: "Write your reply here\u2026", send: "Send in chat", open: "Open chat", hint: "The button opens WhatsApp with the text ready; you press send. Nothing is sent automatically.", all: "All", status: "Status", project: "Project", empty: "No tasks", search: "Search tasks\u2026", sortLabel: "Sort", sortNewest: "Newest", due: "Due", overdue: "Overdue" },
    fresh: { updated: "Last updated", stale: "Older than 24h", newSince: "New in the last 24h", newSinceVisit: "New since your last visit", noStore: "Storage is unavailable in this browser, so we show the last 24h.", newPill: "New", staleSections: "sections older than 24h", staleOne: "section older than 24h" },
    needs: { title: "Needs you now", blocked: "Blocked", waiting: "Waiting on you", overdue: "Overdue", stale: "Data freshness", staleYes: "Older than 24h", staleNo: "Fresh", all: "All", less: "Less" },
    kpi: { openTasks: "Open tasks", inReview: "Videos in review", published: "Videos published", requestsToday: "Requests today" },
    timeline: "Activity timeline",
    lastSync: "Last synced",
    status: { done: "Done", in_progress: "In progress", waiting: "Waiting on you", blocked: "Blocked", deferred: "Deferred" },
    empty: { generic: "Nothing here yet", requests: "No requests logged yet", tasks: "No open tasks", videos: "No videos here yet", rules: "No matching rules", events: "No events yet" },
    projects: { search: "Search projects\u2026", sortPct: "Sort: percentage", sortOpen: "Sort: open items", sortAlpha: "Sort: A-Z", open: "open items", next: "Next step", goal: "Goal", drill: "Every related request", close: "Close", progress: "Progress", calc: "Percentage = done \xF7 (done + due)", due: "due", rule: "Deferred and blocked-on-someone-else items stay visible but are outside the percentage" },
    pageError: { title: "This page failed", body: "An unexpected error occurred. The other pages still work and the problem is logged for a fix.", back: "Back to overview" },
    notFound: { title: "Page not found", body: "This link does not lead to a page in the dashboard. It may be mistyped or the page was renamed. Pick one below.", home: "Overview", log: "Monthly log", sessions: "Sessions" },
    gsearch: { open: "Open search", placeholder: "Search everything\u2026", results: "matches", none: "No matches", kind: { project: "Project", task: "Task", request: "Request", asset: "Asset", video: "Video", rule: "Rule" } },
    tags: { money: "Money", reporting: "Reporting", jobs: "Jobs", cv: "CV", platforms: "Platforms", content: "Content", security: "Security", office: "Office", website: "Website", dashboard: "Dashboard" },
    mind: { goals: "Goals", pick: "Pick a project", all: "All projects", hint: "Drag to pan, wheel or buttons to zoom, click a node for details, arrow collapses or expands", hintTree: "Tap any node for details; the + and \u2212 buttons fold branches", expand: "Expand", collapse: "Collapse", zoomIn: "Zoom in", zoomOut: "Zoom out", reset: "Reset view", details: "Node details", openItems: "open items", elements: "Elements", search: "Search the map\u2026", matches: "matches" },
    videosPage: { idea: "Idea", script: "Script", building: "Building", review: "Review", approved: "Approved", published: "Published", views: "views", rights: "Rights", sources: "Sources", rightsOk: "Rights \u2713", preview: "Preview", channel: "Channel" },
    rulesPage: { allTags: "All tags", tags: "Tags", search: "Search the rules\u2026", source: "Source", tabsLabel: "Rules or Constitution", tabRules: "Standing rules", tabConst: "Constitution", derived: "The Constitution is your 14 rules word for word, with each rule source and date. The line under each rule is the agent's paraphrase, not a rule.", sources: "Source", explain: "Explanation (agent paraphrase)" },
    assetsPage: { statusLabel: "Status", allStatus: "All statuses", status: { ok: "Fresh", stale: "Needs a look", none: "Unchecked" }, search: "Search assets and knowledge\u2026", kind: "Type", project: "Project", checked: "Checked", notChecked: "Not checked yet", total: "assets", allTypes: "All types", kinds: { repo: "Repo", doc: "Doc", account: "Account", site: "Site", file: "File", knowledge: "Knowledge" }, more: "Show more" },
    monthPage: { rule: "What gets logged: the result, the files changed, the decision number, the open item and its owner, the date, agent and session id. What stays out: raw commands, transcripts and intermediate steps \u2014 those belong in the session file.", index: "Day index", prev: "Previous month", none: "No older month recorded", result: "Result", files: "Files", decision: "Decision", open: "Open item", owner: "Agent", session: "Session id", legacy: "Legacy \u2014 not migrated", entries: "entries", review: "Weekly review", reviewBody: "10 minutes: move decisions into the register, and close or carry open items with an owner and a review date.", reviewDecisions: "new decisions", reviewOpen: "open items", reviewCarried: "carried items", openNone: "No open items", noLink: "Legacy entry \u2014 no session file", due: "review", corrections: "Corrections (the original stays, marked superseded)", superseded: "Superseded", noTime: "time not recorded", states: "Entry states: done = an action finished \xB7 in progress = an action running \xB7 open = waiting on someone \xB7 stopped = halted \xB7 failed = tried and failed \xB7 report = a fact recorded, not an action." },
    decisionsPage: { title: "Decisions", sub: "Every decision has a fixed number, and a superseded one stays visible and marked.", num: "No.", date: "Date", topic: "Topic", decision: "Decision", owner: "Owner", status: "Status", session: "Session", active: "Active", superseded: "Superseded", pending: "Pending on you", empty: "No decisions recorded yet", open: "Open session", more: "Read the full text", less: "Collapse" },
    sandboxPage: { title: "Sandbox Sessions", sub: "Each session in its own file: what was required, the steps, the numbers, and the decision.", required: "What was required", steps: "Steps", results: "Result in numbers", decision: "Decision", open: "Read this session alone", back: "Back to all sessions", agent: "Agent", source: "Source", single: "Single session", empty: "No sandbox sessions yet", project: "Project", count: "sessions" },
    sessionsPage: { title: "Work sessions", sub: "Every session is one entry: what was done, what was decided, and the evidence.", done: "What was done", decisions: "Decisions", agent: "Agent", today: "Today", week: "Last 7 days", all: "All sessions", count: "sessions", decisionsCount: "decisions", workCount: "work items", empty: "No sessions in this range", evidence: "Evidence", none: "No decisions in this session", project: "Project", link: "Session link", missing: "That session is not in the log", backAll: "All sessions", single: "One session" },
    copy: { label: "Copy the session file (markdown)", copied: "Copied \u2713", manual: "Clipboard is blocked in the viewer \u2014 the text is selected, press Ctrl+C", toLog: "Log entries", filterTitle: "Log entries for this session", filterNone: "No log entry is linked to this session yet", clear: "Show the whole month", sessionField: "Session", copySandbox: "Copy the whole session file (markdown)" },
    logPage: { search: "Search the log\u2026", all: "All", exportCsv: "Export CSV", copyHint: "Direct download is not available in the viewer, copy the CSV from here", date: "Date", request: "Request", project: "Project", owner: "Owner", notes: "Notes", links: "Links", statusCol: "Status", agent: "Agent", you: "You", filterStatus: "Status", filterProject: "Project", copyCsv: "Copy CSV", last7: "Last 7 days", copySummary: "Copy summary", today: "Today", yesterday: "Yesterday", more: "Show more" },
    toggle: "\u0639\u0631\u0628\u064A",
    closing: "Data comes from a local JSON store updated as work happens. No analytics, no tracking.",
    live: "Live"
  }
};

// components/command-center/components.tsx
import { jsx as jsx3, jsxs as jsxs3 } from "react/jsx-runtime";
function Pill({ status, lang }) {
  const s = ["done", "in_progress", "waiting", "blocked", "deferred"].includes(status) ? status : "in_progress";
  return /* @__PURE__ */ jsx3("span", { className: `acc-pill acc-pill-${s}`, children: t[lang].status[s] });
}
function CountUp({ value }) {
  const [shown, setShown] = useState3(value);
  const prev = useRef(value);
  const mounted = useRef(false);
  useEffect2(() => {
    if (!mounted.current) {
      mounted.current = true;
      prev.current = value;
      setShown(value);
      return;
    }
    const from = prev.current;
    if (from === value) return;
    const start = performance.now();
    const dur = 600;
    let raf = 0;
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      setShown(value);
      prev.current = value;
    };
    const step = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setShown(Math.round(from + (value - from) * eased));
      if (p < 1) raf = requestAnimationFrame(step);
      else finish();
    };
    raf = requestAnimationFrame(step);
    const safety = setTimeout(finish, dur + 150);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(safety);
    };
  }, [value]);
  return /* @__PURE__ */ jsx3("span", { className: "acc-count", children: shown.toLocaleString("en-US") });
}
function Empty({ text }) {
  return /* @__PURE__ */ jsxs3("div", { className: "acc-empty", children: [
    /* @__PURE__ */ jsxs3("svg", { width: "34", height: "34", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.4", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsx3("circle", { cx: "12", cy: "12", r: "9" }),
      /* @__PURE__ */ jsx3("path", { d: "M8 12h8", strokeLinecap: "round" })
    ] }),
    /* @__PURE__ */ jsx3("p", { children: text })
  ] });
}
var paths = {
  build: "M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17v3h3l5.3-5.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.1-2.1 2.7-2.5z",
  order: "M12 3l7 4v5c0 4.4-3 8.1-7 9-4-0.9-7-4.6-7-9V7l7-4z",
  question: "M9.5 9a2.5 2.5 0 1 1 3.4 2.3c-.8.4-.9 1-.9 1.7M12 17h.01M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z",
  report: "M7 3h7l5 5v13H7V3zm7 0v5h5M10 13h6M10 17h6",
  video: "M4 6h12v12H4zM16 10l5-3v10l-5-3",
  gate: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm-4 9l3 3 5-6",
  mail: "M4 5h16v14H4zM4 7l8 6 8-6",
  goal: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 4a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 4a1 1 0 1 0 0 2 1 1 0 0 0 0-2z",
  stop: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 8h8v8H8z",
  approve: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm-3.5 9.5l2.5 2.5 4.5-5",
  task: "M5 6l2 2 4-4M5 13l2 2 4-4M13 7h7M13 14h7M5 20h14"
};
function Icon({ name }) {
  return /* @__PURE__ */ jsx3("svg", { className: "acc-icon", width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ jsx3("path", { d: paths[name] || paths.task }) });
}
function fmtDate(iso, lang, withTime = true) {
  if (!iso) return "\u2014";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  const day = d.toLocaleDateString(lang === "ar" ? "ar-EG-u-nu-latn" : "en-GB", { day: "numeric", month: "short", timeZone: "Africa/Cairo" });
  if (!withTime) return day;
  const time = d.toLocaleTimeString(lang === "ar" ? "ar-EG-u-nu-latn" : "en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Cairo" });
  return lang === "ar" ? `${day}\u060C ${time}` : `${day}, ${time}`;
}
function FreshLine({ ts, lang }) {
  if (!ts) return null;
  const stale = Date.now() - new Date(ts).getTime() > 24 * 60 * 60 * 1e3;
  const L = t[lang];
  return /* @__PURE__ */ jsxs3("div", { className: `acc-fresh${stale ? " acc-fresh-stale" : ""}`, children: [
    L.fresh.updated,
    ": ",
    /* @__PURE__ */ jsx3("time", { children: fmtDate(ts, lang) }),
    stale ? /* @__PURE__ */ jsx3("span", { className: "acc-pill-overdue acc-fresh-pill", children: L.fresh.stale }) : null
  ] });
}
function TaskActions({ lang }) {
  return /* @__PURE__ */ jsx3("a", { className: "acc-btn", href: "/command-center/notes", children: lang === "ar" ? "\u0633\u062C\u0651\u0644 \u0645\u0644\u0627\u062D\u0638\u0629 \u062E\u0627\u0635\u0629" : "Add a private note" });
}
var PageBoundary = class extends React3.Component {
  constructor(props) {
    super(props);
    this.state = { err: null };
  }
  static getDerivedStateFromError(err) {
    return { err };
  }
  render() {
    if (this.state.err) {
      return /* @__PURE__ */ jsxs3("div", { className: "acc-page-error", role: "alert", dir: "auto", children: [
        /* @__PURE__ */ jsxs3("h2", { children: [
          this.props.title,
          " \u2014 ",
          this.props.name
        ] }),
        /* @__PURE__ */ jsx3("p", { children: this.props.body }),
        /* @__PURE__ */ jsx3("a", { className: "acc-page-error-back", href: "/command-center", children: this.props.back })
      ] });
    }
    return this.props.children;
  }
};

// components/command-center/GlobalSearch.tsx
import { useMemo, useRef as useRef2, useState as useState4 } from "react";

// components/command-center/bidi.ts
var RANGE = /\d+(?:\.\d+)?(?:\s*%)?(?:\s*[–—-]\s*)\d+(?:\.\d+)?\s*%?/g;
var TEXT_KEYS = /* @__PURE__ */ new Set([
  "ar",
  "en",
  "title_ar",
  "title_en",
  "topic_ar",
  "topic_en",
  "decision_ar",
  "decision_en",
  "notes_ar",
  "notes_en",
  "goal_ar",
  "goal_en",
  "next_ar",
  "next_en",
  "note_ar",
  "note_en",
  "status_ar",
  "status_en",
  "required_ar",
  "required_en",
  "source_ar",
  "source_en",
  "label_ar",
  "label_en",
  "task_ar",
  "task_en",
  "name_ar",
  "name_en",
  "files",
  "open_ar",
  "summary_ar",
  "summary_en",
  "value"
]);
function isolateRanges(s) {
  return s.indexOf("-") === -1 && s.indexOf("\u2013") === -1 && s.indexOf("\u2014") === -1 ? s : s.replace(RANGE, (m) => "\u2066" + m + "\u2069");
}
function stripIsolates(s) {
  return typeof s === "string" ? s.replace(/[\u2066\u2069]/g, "") : s;
}
function walk(v) {
  if (Array.isArray(v)) return v.map(walk);
  if (v && typeof v === "object") {
    const out = {};
    for (const [k, val] of Object.entries(v)) {
      if (typeof val === "string") out[k] = TEXT_KEYS.has(k) ? isolateRanges(val) : val;
      else out[k] = walk(val);
    }
    return out;
  }
  return v;
}
function bidiRows(rows) {
  return Array.isArray(rows) ? rows.map((r) => walk(r)) : rows;
}

// components/command-center/data.ts
var REQUIRED = {
  projects: ["id", "name_ar", "name_en", "status", "progress", "openItems", "next_ar", "next_en", "goal_ar", "goal_en"],
  tasks: ["id", "task_ar", "task_en", "project", "next_ar", "next_en", "due", "status"],
  videos: ["id", "title_ar", "title_en", "channel", "status", "preview", "sources", "rights", "views", "date"],
  accounts: ["platform", "handle", "status_ar", "status_en"],
  instructions: ["n", "ar", "en", "source", "date", "tags"],
  requests: ["id", "date", "ar", "en", "status", "project", "owner", "notes_ar", "notes_en", "links"],
  events: ["ts", "icon", "ar", "en", "status"],
  assets: ["id", "name_ar", "name_en", "kind", "project", "url", "note_ar", "note_en", "checked"],
  constitution: ["n", "ar", "en"],
  versions: ["gen", "revision", "at", "routes"],
  sessions: ["id", "date", "start", "end", "title_ar", "title_en", "project", "agent", "status", "done", "decisions"],
  sandbox: ["id", "date", "start", "end", "status", "title_ar", "title_en", "project", "agent", "required_ar", "required_en", "steps", "results", "decision_ar", "decision_en", "links"],
  decisions: ["id", "date", "topic_ar", "topic_en", "decision_ar", "decision_en", "owner", "status"],
  entries: ["id", "date", "time", "title_ar", "title_en", "result", "files", "decision", "owner", "session", "project"]
};
function validateRows(collection, rows) {
  if (!Array.isArray(rows)) return [];
  const keys = REQUIRED[collection] || [];
  return rows.filter((r) => {
    if (!r || typeof r !== "object") return false;
    if (!keys.every((k) => k in r)) return false;
    if (collection === "requests" && !Array.isArray(r.links)) return false;
    if (collection === "instructions" && !Array.isArray(r.tags)) return false;
    if (collection === "sessions" && (!Array.isArray(r.done) || !Array.isArray(r.decisions))) return false;
    if (collection === "sandbox" && (!Array.isArray(r.steps) || !Array.isArray(r.results) || !Array.isArray(r.links))) return false;
    return true;
  });
}
function live(collection, fallback) {
  const items = useLiveItems(collection);
  const source = Array.isArray(items) && items.length ? items : fallback;
  return bidiRows(validateRows(collection, source));
}
function mergeVersions(liveRows, seedRows) {
  const merged = /* @__PURE__ */ new Map();
  for (const v of validateRows("versions", seedRows)) merged.set(String(v.gen), v);
  for (const v of bidiRows(liveRows)) merged.set(String(v.gen), v);
  return [...merged.values()].sort((a, b) => Number(b.gen) - Number(a.gen));
}
function useData() {
  const s = useSnapshot();
  const seed = s.seed || {};
  const extra = s.extra || {};
  const meta = seed.meta || {};
  const projects = live("projects", seed.projects);
  const tasks = live("tasks", seed.tasks);
  const videos = live("videos", seed.videos);
  const accounts = live("accounts", seed.accounts);
  const instructions = live("instructions", seed.instructions);
  const requests = live("requests", extra.requests);
  const events = live("events", extra.events);
  const assets = live("assets", seed.assets);
  const versions = mergeVersions(live("versions", []), seed.versions || []);
  const sessions = live("sessions", seed.sessions);
  const sandbox = live("sandbox", seed.sandbox);
  const decisions = live("decisions", seed.decisions);
  const entries = live("entries", seed.entries);
  const constitutionDoc = s.constitution;
  return { projects, tasks, videos, accounts, instructions, requests, events, assets, versions, sessions, sandbox, decisions, entries, constitutionDoc, lastSync: meta.lastSync || "", sections: meta.sections || {} };
}

// components/command-center/GlobalSearch.tsx
import { jsx as jsx4, jsxs as jsxs4 } from "react/jsx-runtime";
function GlobalSearch({ lang }) {
  const d = useData();
  const L = t[lang];
  const [q, setQ] = useState4("");
  const [open, setOpen] = useState4(false);
  const boxRef = useRef2(null);
  const needle = q.trim().toLowerCase();
  const hits = useMemo(() => {
    if (needle.length < 2) return [];
    const out = [];
    const push = (page, label, sub, kind) => {
      if (label) out.push({ page, label, sub, kind });
    };
    d.projects.forEach((p) => {
      const n = lang === "ar" ? p.name_ar : p.name_en;
      if ((p.name_ar + " " + p.name_en).toLowerCase().includes(needle)) push("/projects", n, p.status, L.gsearch.kind.project);
    });
    d.tasks.forEach((x) => {
      if ((x.task_ar + " " + x.task_en).toLowerCase().includes(needle)) push("/tasks", lang === "ar" ? x.task_ar : x.task_en, x.status, L.gsearch.kind.task);
    });
    d.requests.forEach((r) => {
      if ((r.ar + " " + r.en + " " + r.notes_ar + " " + r.notes_en).toLowerCase().includes(needle)) push("/log", lang === "ar" ? r.ar : r.en, r.date.slice(0, 10), L.gsearch.kind.request);
    });
    d.assets.forEach((a) => {
      if ((a.name_ar + " " + a.name_en + " " + a.note_ar + " " + a.note_en).toLowerCase().includes(needle)) push("/assets", lang === "ar" ? a.name_ar : a.name_en, a.kind, L.gsearch.kind.asset);
    });
    d.videos.forEach((v) => {
      if ((v.title_ar + " " + v.title_en).toLowerCase().includes(needle)) push("/videos", lang === "ar" ? v.title_ar : v.title_en, v.status, L.gsearch.kind.video);
    });
    d.instructions.forEach((r) => {
      if ((r.ar + " " + r.en).toLowerCase().includes(needle)) push("/rules", `#${r.n} ` + (lang === "ar" ? r.ar : r.en), r.source, L.gsearch.kind.rule);
    });
    return out.slice(0, 8);
  }, [d, needle, lang]);
  const close = () => {
    setQ("");
    setOpen(false);
  };
  return /* @__PURE__ */ jsxs4("div", { className: "acc-gsearch", ref: boxRef, children: [
    /* @__PURE__ */ jsx4(
      "button",
      {
        type: "button",
        className: `acc-gsearch-btn${open ? " acc-gsearch-btn--on" : ""}`,
        "aria-label": L.gsearch.open,
        "aria-expanded": open,
        onClick: () => {
          setOpen((o) => !o);
          setQ("");
        },
        children: "\u2315"
      }
    ),
    open && /* @__PURE__ */ jsxs4("div", { className: "acc-gsearch-pop", children: [
      /* @__PURE__ */ jsx4(
        "input",
        {
          className: "acc-input acc-gsearch-input",
          type: "search",
          autoFocus: true,
          value: q,
          placeholder: L.gsearch.placeholder,
          "aria-label": L.gsearch.placeholder,
          dir: lang === "ar" ? "rtl" : "ltr",
          onChange: (e) => setQ(e.target.value),
          onKeyDown: (e) => {
            if (e.key === "Escape") {
              setQ("");
              setOpen(false);
            }
            if (e.key === "Enter" && hits[0]) {
              document.querySelector(".acc-gsearch-hit")?.click();
              close();
            }
          }
        }
      ),
      needle.length >= 2 && /* @__PURE__ */ jsxs4("div", { className: "acc-gsearch-panel", role: "listbox", "aria-label": L.gsearch.results, children: [
        hits.length === 0 ? /* @__PURE__ */ jsx4("p", { className: "acc-gsearch-empty", children: L.gsearch.none }) : hits.map((h, i) => /* @__PURE__ */ jsxs4(NavLink, { to: h.page, className: "acc-gsearch-hit", onClick: close, children: [
          /* @__PURE__ */ jsx4("span", { className: "acc-gsearch-kind", children: h.kind }),
          /* @__PURE__ */ jsx4("span", { className: "acc-gsearch-label", children: h.label.length > 70 ? h.label.slice(0, 69) + "\u2026" : h.label }),
          /* @__PURE__ */ jsx4("span", { className: "acc-gsearch-sub", dir: "ltr", children: h.sub })
        ] }, h.page + i)),
        hits.length > 0 && /* @__PURE__ */ jsxs4("p", { className: "acc-gsearch-count", children: [
          hits.length,
          " ",
          L.gsearch.results
        ] })
      ] })
    ] })
  ] });
}

// components/command-center/pages/Overview.tsx
import { useEffect as useEffect3, useState as useState5 } from "react";

// components/command-center/visitMarker.ts
function sinceItems(items, markerISO) {
  if (!markerISO) return [];
  return items.filter((i) => i.ts > markerISO);
}

// components/command-center/pages/Overview.tsx
import { Fragment, jsx as jsx5, jsxs as jsxs5 } from "react/jsx-runtime";
function Overview({ lang }) {
  const d = useData();
  const L = t[lang];
  const [showAll, setShowAll] = useState5(false);
  const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  const openTasks = d.tasks.filter((x) => x.status === "in_progress" || x.status === "waiting" || x.status === "blocked").length;
  const inReview = d.videos.filter((v) => ["Review", "Approved", "Building", "Script"].includes(v.status)).length;
  const published = d.videos.filter((v) => v.status === "Published").length;
  const todayCairo = (/* @__PURE__ */ new Date()).toLocaleDateString("en-CA", { timeZone: "Africa/Cairo" });
  const reqToday = d.requests.filter((r) => r.date.slice(0, 10) === todayCairo).length;
  const kpis = [
    { label: L.kpi.openTasks, value: openTasks, cls: "cyan", href: "/tasks" },
    { label: L.kpi.inReview, value: inReview, cls: "violet", href: "/videos" },
    { label: L.kpi.published, value: published, cls: "green", href: "/videos" },
    { label: L.kpi.requestsToday, value: reqToday, cls: "magenta", href: "/log" }
  ];
  const nBlocked = d.tasks.filter((x) => x.status === "blocked").length;
  const nWaiting = d.tasks.filter((x) => x.status === "waiting").length;
  const nOverdue = d.tasks.filter((x) => x.status !== "done" && x.due && x.due < today).length;
  const staleSections = Object.values(d.sections || {}).filter((ts) => Date.now() - new Date(ts).getTime() > 24 * 60 * 60 * 1e3).length;
  const isStale = staleSections > 0;
  const needs = [
    { label: L.needs.blocked, value: nBlocked, cls: "blocked", href: "/tasks?status=blocked" },
    { label: L.needs.waiting, value: nWaiting, cls: "waiting", href: "/tasks?status=waiting" },
    { label: L.needs.overdue, value: nOverdue, cls: "overdue", href: "/tasks" }
  ];
  const [sp, setSp] = useSearchParams();
  const [marker] = useState5(() => {
    const m = sp.get("since");
    return m && !isNaN(Date.parse(m)) ? m : null;
  });
  useEffect3(() => {
    const id = setTimeout(() => {
      const n = new URLSearchParams(sp);
      n.set("since", (/* @__PURE__ */ new Date()).toISOString());
      setSp(n, { replace: true });
    }, 1e4);
    return () => clearTimeout(id);
  }, []);
  const cutoff = marker ?? new Date(Date.now() - 24 * 60 * 60 * 1e3).toISOString();
  const events = [...d.events].sort((a, b) => b.ts.localeCompare(a.ts));
  const newCount = sinceItems(events, cutoff).length;
  const shown = showAll ? events : events.slice(0, 10);
  return /* @__PURE__ */ jsxs5(Fragment, { children: [
    /* @__PURE__ */ jsxs5("section", { className: "acc-panel", children: [
      /* @__PURE__ */ jsx5("h2", { className: "acc-h2", children: L.needs.title }),
      /* @__PURE__ */ jsxs5("div", { className: "acc-needs", children: [
        needs.map((n) => /* @__PURE__ */ jsxs5(Link, { className: `acc-need-card acc-need-${n.cls} ${n.value === 0 ? "acc-need-zero" : ""}`, to: n.href, children: [
          /* @__PURE__ */ jsx5(CountUp, { value: n.value }),
          /* @__PURE__ */ jsx5("span", { className: "acc-kpi-label", children: n.label })
        ] }, n.label)),
        /* @__PURE__ */ jsxs5("div", { className: `acc-need-card ${isStale ? "acc-need-overdue" : "acc-need-zero"}`, children: [
          /* @__PURE__ */ jsx5("span", { className: "acc-need-stale", children: isStale ? staleSections === 1 ? `1 ${L.fresh.staleOne}` : `${staleSections} ${L.fresh.staleSections}` : L.needs.staleNo }),
          /* @__PURE__ */ jsx5("span", { className: "acc-kpi-label", children: L.needs.stale })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx5("section", { className: "acc-kpis", children: kpis.map((k) => /* @__PURE__ */ jsxs5(Link, { className: `acc-kpi acc-kpi-${k.cls}`, to: k.href, children: [
      /* @__PURE__ */ jsx5(CountUp, { value: k.value }),
      /* @__PURE__ */ jsx5("span", { className: "acc-kpi-label", children: k.label })
    ] }, k.label)) }),
    /* @__PURE__ */ jsxs5("section", { className: "acc-panel", children: [
      /* @__PURE__ */ jsxs5("h2", { className: "acc-h2", children: [
        L.timeline,
        newCount > 0 ? /* @__PURE__ */ jsxs5("span", { className: "acc-new-since", children: [
          " \xB7 ",
          marker ? L.fresh.newSinceVisit : L.fresh.newSince,
          ": ",
          newCount
        ] }) : null
      ] }),
      shown.length === 0 ? /* @__PURE__ */ jsx5(Empty, { text: L.empty.events }) : /* @__PURE__ */ jsx5("ol", { className: "acc-timeline", children: shown.map((e, i) => /* @__PURE__ */ jsxs5("li", { children: [
        /* @__PURE__ */ jsx5("span", { className: `acc-tl-icon acc-pill-${e.status}`, children: /* @__PURE__ */ jsx5(Icon, { name: e.icon }) }),
        /* @__PURE__ */ jsxs5("div", { className: "acc-tl-body", children: [
          /* @__PURE__ */ jsx5("div", { className: "acc-tl-text", children: lang === "ar" ? e.ar : e.en }),
          /* @__PURE__ */ jsxs5("div", { className: "acc-tl-meta", children: [
            /* @__PURE__ */ jsx5("time", { children: fmtDate(e.ts, lang) }),
            /* @__PURE__ */ jsx5(Pill, { status: e.status, lang }),
            e.ts >= cutoff ? /* @__PURE__ */ jsx5("span", { className: "acc-pill-new", children: L.fresh.newPill }) : null
          ] })
        ] })
      ] }, i)) }),
      events.length > 10 ? /* @__PURE__ */ jsx5("button", { type: "button", className: "acc-btn acc-more", onClick: () => setShowAll((v) => !v), children: showAll ? L.needs.less : `${L.needs.all} (${events.length})` }) : null
    ] })
  ] });
}

// components/command-center/pages/Projects.tsx
import { useState as useState6 } from "react";
import { Fragment as Fragment2, jsx as jsx6, jsxs as jsxs6 } from "react/jsx-runtime";
function Projects({ lang }) {
  const d = useData();
  const L = t[lang];
  const [open, setOpen] = useState6(null);
  const [q, setQ] = useState6("");
  const [sort, setSort] = useState6("pct");
  const proj = d.projects.find((p) => p.id === open) || null;
  const related = proj ? d.requests.filter((r) => r.project === proj.id) : [];
  const openCount = (id) => d.tasks.filter((x) => x.project === id && x.status !== "done").length;
  const counts = (id) => {
    const own = d.tasks.filter((x) => x.project === id);
    return {
      due: own.filter((x) => x.status === "in_progress" || x.status === "waiting").length,
      blocked: own.filter((x) => x.status === "blocked").length,
      deferred: own.filter((x) => x.status === "deferred").length
    };
  };
  const pct = (id) => {
    const own = d.tasks.filter((x) => x.project === id);
    const done = own.filter((x) => x.status === "done").length;
    const due = own.filter((x) => x.status === "in_progress" || x.status === "waiting").length;
    const base = done + due;
    return base === 0 ? 0 : Math.round(done / base * 100);
  };
  const qNorm = q.trim().toLowerCase();
  const shown = d.projects.filter((p) => !qNorm || p.name_ar.includes(q.trim()) || p.name_en.toLowerCase().includes(qNorm)).sort((a, b) => sort === "pct" ? pct(b.id) - pct(a.id) : sort === "open" ? openCount(b.id) - openCount(a.id) : lang === "ar" ? a.name_ar.localeCompare(b.name_ar, "ar") : a.name_en.localeCompare(b.name_en));
  return /* @__PURE__ */ jsxs6(Fragment2, { children: [
    /* @__PURE__ */ jsx6(FreshLine, { ts: d.sections.projects, lang }),
    /* @__PURE__ */ jsxs6("p", { className: "acc-rule-note", children: [
      L.projects.calc,
      " \xB7 ",
      L.projects.rule
    ] }),
    /* @__PURE__ */ jsxs6("div", { className: "acc-log-bar", children: [
      /* @__PURE__ */ jsxs6("label", { className: "acc-search", children: [
        /* @__PURE__ */ jsx6("span", { className: "acc-sr", children: L.projects.search }),
        /* @__PURE__ */ jsx6("input", { className: "acc-input", type: "search", "aria-label": L.projects.search, value: q, onChange: (e) => setQ(e.target.value), placeholder: L.projects.search })
      ] }),
      /* @__PURE__ */ jsxs6("select", { className: "acc-select", value: sort, onChange: (e) => setSort(e.target.value), "aria-label": L.taskUi.sortLabel, children: [
        /* @__PURE__ */ jsx6("option", { value: "pct", children: L.projects.sortPct }),
        /* @__PURE__ */ jsx6("option", { value: "open", children: L.projects.sortOpen }),
        /* @__PURE__ */ jsx6("option", { value: "alpha", children: L.projects.sortAlpha })
      ] })
    ] }),
    shown.length === 0 ? /* @__PURE__ */ jsx6(Empty, { text: L.empty.generic }) : null,
    /* @__PURE__ */ jsx6("section", { className: "acc-grid", children: shown.map((p) => /* @__PURE__ */ jsxs6("button", { type: "button", className: "acc-card acc-proj", onClick: () => setOpen(p.id), children: [
      /* @__PURE__ */ jsxs6("div", { className: "acc-proj-head", children: [
        /* @__PURE__ */ jsx6("h2", { children: lang === "ar" ? p.name_ar : p.name_en }),
        /* @__PURE__ */ jsxs6("span", { className: "acc-proj-badges", children: [
          counts(p.id).blocked > 0 ? /* @__PURE__ */ jsxs6("span", { className: "acc-pill-overdue acc-fresh-pill", children: [
            counts(p.id).blocked,
            " ",
            L.status.blocked
          ] }) : null,
          /* @__PURE__ */ jsx6(Pill, { status: p.status, lang })
        ] })
      ] }),
      /* @__PURE__ */ jsx6("div", { className: "acc-bar", role: "img", "aria-label": `${L.projects.progress} ${pct(p.id)}%`, children: /* @__PURE__ */ jsx6("span", { style: { width: `${pct(p.id)}%` } }) }),
      /* @__PURE__ */ jsxs6("div", { className: "acc-proj-meta", children: [
        /* @__PURE__ */ jsxs6("span", { children: [
          openCount(p.id),
          " ",
          L.projects.open
        ] }),
        /* @__PURE__ */ jsxs6("span", { className: "acc-proj-pct", children: [
          pct(p.id),
          "%"
        ] })
      ] }),
      /* @__PURE__ */ jsx6("p", { className: "acc-proj-calc", children: L.projects.calc }),
      /* @__PURE__ */ jsxs6("p", { className: "acc-proj-calc", children: [
        L.projects.due,
        ": ",
        counts(p.id).due,
        " \xB7 ",
        L.status.blocked,
        ": ",
        counts(p.id).blocked,
        " \xB7 ",
        L.status.deferred,
        ": ",
        counts(p.id).deferred
      ] }),
      /* @__PURE__ */ jsxs6("p", { className: "acc-proj-next", children: [
        /* @__PURE__ */ jsxs6("bdi", { children: [
          L.projects.next,
          ":"
        ] }),
        " ",
        lang === "ar" ? p.next_ar : p.next_en
      ] })
    ] }, p.id)) }),
    proj && /* @__PURE__ */ jsx6("div", { className: "acc-drawer-veil", onClick: () => setOpen(null), children: /* @__PURE__ */ jsxs6("aside", { className: "acc-drawer", onClick: (e) => e.stopPropagation(), role: "dialog", "aria-modal": "true", children: [
      /* @__PURE__ */ jsxs6("div", { className: "acc-drawer-head", children: [
        /* @__PURE__ */ jsx6("h2", { children: lang === "ar" ? proj.name_ar : proj.name_en }),
        /* @__PURE__ */ jsx6("button", { type: "button", className: "acc-close", onClick: () => setOpen(null), "aria-label": L.projects.close, children: "\u2715" })
      ] }),
      /* @__PURE__ */ jsxs6("p", { className: "acc-drawer-goal", children: [
        /* @__PURE__ */ jsxs6("bdi", { children: [
          L.projects.goal,
          ":"
        ] }),
        " ",
        lang === "ar" ? proj.goal_ar : proj.goal_en
      ] }),
      /* @__PURE__ */ jsxs6("h4", { children: [
        L.projects.drill,
        " (",
        related.length,
        ")"
      ] }),
      related.length === 0 ? /* @__PURE__ */ jsx6(Empty, { text: L.empty.requests }) : /* @__PURE__ */ jsx6("ul", { className: "acc-drawer-list", children: related.map((r) => /* @__PURE__ */ jsxs6("li", { children: [
        /* @__PURE__ */ jsx6("div", { className: "acc-tl-text", children: lang === "ar" ? r.ar : r.en }),
        /* @__PURE__ */ jsxs6("div", { className: "acc-tl-meta", children: [
          /* @__PURE__ */ jsx6("time", { children: fmtDate(r.date, lang) }),
          /* @__PURE__ */ jsx6(Pill, { status: r.status, lang })
        ] }),
        (lang === "ar" ? r.notes_ar : r.notes_en) ? /* @__PURE__ */ jsx6("p", { className: "acc-notes", children: lang === "ar" ? r.notes_ar : r.notes_en }) : null,
        r.links.map((l) => /* @__PURE__ */ jsxs6("a", { className: "acc-link", href: l.url, target: "_blank", rel: "noreferrer", children: [
          l.label,
          " \u2197"
        ] }, l.url))
      ] }, r.id)) })
    ] }) })
  ] });
}

// components/command-center/pages/MindMap.tsx
import { useEffect as useEffect4, useMemo as useMemo2, useRef as useRef3, useState as useState7 } from "react";
import { jsx as jsx7, jsxs as jsxs7 } from "react/jsx-runtime";
var NODE_W = 190;
var NODE_H = 56;
var GAP_X = 70;
var GAP_Y = 14;
function MindMap({ lang }) {
  const d = useData();
  const L = t[lang];
  const [scope, setScope] = useState7("all");
  const [sp, setSp] = useSearchParams();
  const [collapsed, setCollapsed] = useState7(() => {
    const raw = sp.get("col") || "";
    const out = {};
    raw.split(",").filter(Boolean).forEach((p) => {
      const [id, v] = p.split(":");
      if (id) out[id] = v !== "0";
    });
    return out;
  });
  const [q, setQ] = useState7("");
  const [selected, setSelected] = useState7(null);
  const [view, setView] = useState7({ x: 24, y: 24, k: 1 });
  const drag = useRef3(null);
  const wrapRef = useRef3(null);
  const detailRef = useRef3(null);
  const [width, setWidth] = useState7(0);
  const isCol = (n) => collapsed[n.id] ?? (n.kind === "step" || n.kind === "assetkind");
  const saveCol = (c) => {
    const parts = Object.keys(c).map((id) => `${id}:${c[id] ? "1" : "0"}`);
    setSp((prev) => {
      const n = new URLSearchParams(prev);
      if (parts.length) n.set("col", parts.join(","));
      else n.delete("col");
      return n;
    }, { replace: true });
  };
  useEffect4(() => {
    if (selected && detailRef.current) detailRef.current.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [selected]);
  useEffect4(() => {
    const el = wrapRef.current;
    if (!el) return;
    const read = () => setWidth(el.clientWidth || 0);
    read();
    let ro = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(read);
      ro.observe(el);
    }
    window.addEventListener("resize", read);
    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener("resize", read);
    };
  }, []);
  const tree = useMemo2(() => {
    const projs = d.projects.filter((p) => scope === "all" || p.id === scope);
    const projNode = (p) => {
      const tasks = d.tasks.filter((x) => x.project === p.id).map((x) => ({
        id: `t-${x.id}`,
        label: lang === "ar" ? x.task_ar : x.task_en,
        status: x.status,
        kind: "task",
        detail: (lang === "ar" ? x.next_ar : x.next_en) + (x.due ? ` \u2014 ${x.due}` : ""),
        children: []
      }));
      const links = d.requests.filter((r) => r.project === p.id).flatMap((r) => r.links).map((l, i) => ({
        id: `f-${p.id}-${i}`,
        label: `\u2197 ${l.label}`,
        status: "done",
        kind: "file",
        detail: l.url,
        children: []
      }));
      return { id: `p-${p.id}`, label: lang === "ar" ? p.name_ar : p.name_en, status: p.status, kind: "project", detail: `${p.progress}% \u2014 ${d.tasks.filter((x) => x.project === p.id && x.status !== "done").length} ${L.mind.openItems}`, children: [...tasks, ...links] };
    };
    if (scope !== "all") return projNode(projs[0]);
    const kinds = ["repo", "doc", "account", "site", "file", "knowledge"];
    const elements = {
      id: "elements",
      label: L.mind.elements,
      status: "in_progress",
      kind: "assets",
      detail: `${d.assets.length} ${L.assetsPage.total}`,
      children: kinds.map((k) => ({
        id: `ak-${k}`,
        label: L.assetsPage.kinds[k] || k,
        status: "done",
        kind: "assetkind",
        detail: `${d.assets.filter((a) => a.kind === k).length}`,
        children: d.assets.filter((a) => a.kind === k).map((a) => ({
          id: `a-${a.id}`,
          label: lang === "ar" ? a.name_ar : a.name_en,
          status: a.checked ? "done" : "waiting",
          kind: "asset",
          detail: a.url || "",
          children: []
        }))
      }))
    };
    return { id: "goals", label: L.mind.goals, status: "in_progress", kind: "root", children: [...projs.map(projNode), elements] };
  }, [d, scope, lang, L.mind.openItems]);
  const [hitSet, ancSet] = useMemo2(() => {
    const hits = /* @__PURE__ */ new Set();
    const anc = /* @__PURE__ */ new Set();
    const needle = q.trim().toLowerCase();
    if (!needle) return [hits, anc];
    const walk2 = (n, trail) => {
      const self = n.label.toLowerCase().includes(needle) || (n.detail || "").toLowerCase().includes(needle);
      const kids = n.children.map((c) => walk2(c, [...trail, n.id]));
      const kidHit = kids.some(Boolean);
      if (self) hits.add(n.id);
      if (kidHit) anc.add(n.id);
      return self || kidHit;
    };
    walk2(tree, []);
    return [hits, anc];
  }, [tree, q]);
  const effCol = (n) => q.trim() && ancSet.has(n.id) ? false : isCol(n);
  const laid = useMemo2(() => {
    const placed = /* @__PURE__ */ new Map();
    let leafCount = 0;
    const place = (n, depth) => {
      const kids = effCol(n) ? [] : n.children;
      const x = depth * (NODE_W + GAP_X);
      let y;
      if (kids.length === 0) {
        y = leafCount * (NODE_H + GAP_Y);
        leafCount++;
      } else {
        const ys = kids.map((c) => place(c, depth + 1));
        y = (ys[0] + ys[ys.length - 1]) / 2;
      }
      placed.set(n.id, { x, y });
      return y;
    };
    place(tree, 0);
    const edges = [];
    const walk2 = (n) => {
      const kids = effCol(n) ? [] : n.children;
      kids.forEach((c) => {
        edges.push({ from: n.id, to: c.id });
        walk2(c);
      });
    };
    walk2(tree);
    const all = [];
    const collect = (n) => {
      const p = placed.get(n.id);
      all.push({ n, x: p.x, y: p.y });
      (effCol(n) ? [] : n.children).forEach(collect);
    };
    collect(tree);
    const maxY = Math.max(...all.map((a) => a.y), 0) + NODE_H;
    const maxX = Math.max(...all.map((a) => a.x), 0) + NODE_W;
    return { nodes: all, edges, placed, height: maxY, width: maxX };
  }, [tree, collapsed, q]);
  useEffect4(() => {
    if (!width) return;
    const k = Math.min(1, (width - 48) / Math.max(1, laid.width));
    setView({ x: 24, y: 24, k });
  }, [width, laid.width, laid.height]);
  const onPointerDown = (e) => {
    if (e.target.closest(".acc-node")) return;
    drag.current = { sx: e.clientX, sy: e.clientY, vx: view.x, vy: view.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e) => {
    if (!drag.current) return;
    setView((v) => ({ ...v, x: drag.current.vx + (e.clientX - drag.current.sx), y: drag.current.vy + (e.clientY - drag.current.sy) }));
  };
  const onWheel = (e) => {
    const k = Math.min(2.5, Math.max(0.3, view.k * (e.deltaY > 0 ? 0.9 : 1.1)));
    setView((v) => ({ ...v, k }));
  };
  const zoom = (f) => setView((v) => ({ ...v, k: Math.min(2.5, Math.max(0.3, v.k * f)) }));
  const reset = () => {
    const k = Math.min(1, (width - 48) / Math.max(1, laid.width));
    setView({ x: 24, y: 24, k });
  };
  const toggle = (id) => setCollapsed((c) => {
    const next = { ...c, [id]: !c[id] };
    saveCol(next);
    return next;
  });
  const rows = (n, depth) => /* @__PURE__ */ jsxs7("li", { className: "acc-tree-item", children: [
    /* @__PURE__ */ jsxs7("div", { className: "acc-tree-row", style: { paddingInlineStart: 8 + depth * 18 }, onClick: () => setSelected(n), children: [
      /* @__PURE__ */ jsx7("span", { className: `acc-dot acc-dot-${n.status}`, "aria-hidden": "true" }),
      /* @__PURE__ */ jsxs7("span", { className: `acc-tree-main${hitSet.has(n.id) ? " acc-tree-main--hit" : ""}`, children: [
        /* @__PURE__ */ jsx7("span", { className: "acc-tree-label", children: n.label }),
        n.kind === "task" && n.detail ? /* @__PURE__ */ jsx7("span", { className: "acc-tree-sub", children: n.detail }) : null
      ] }),
      n.children.length > 0 && /* @__PURE__ */ jsx7(
        "button",
        {
          type: "button",
          className: "acc-tree-toggle",
          "aria-label": isCol(n) ? L.mind.expand : L.mind.collapse,
          onClick: (e) => {
            e.stopPropagation();
            toggle(n.id);
          },
          children: effCol(n) ? "+" : "\u2212"
        }
      )
    ] }),
    n.children.length > 0 && !effCol(n) && /* @__PURE__ */ jsx7("ul", { className: "acc-tree", children: n.children.map((c) => rows(c, depth + 1)) })
  ] }, n.id);
  return /* @__PURE__ */ jsxs7("div", { ref: wrapRef, children: [
    /* @__PURE__ */ jsxs7("div", { className: "acc-mind-bar", children: [
      /* @__PURE__ */ jsxs7("select", { className: "acc-select", value: scope, onChange: (e) => {
        setScope(e.target.value);
        setSelected(null);
      }, "aria-label": L.mind.pick, dir: "ltr", children: [
        /* @__PURE__ */ jsx7("option", { value: "all", children: L.mind.all }),
        d.projects.map((p) => /* @__PURE__ */ jsx7("option", { value: p.id, children: lang === "ar" ? p.name_ar : p.name_en }, p.id))
      ] }),
      /* @__PURE__ */ jsx7(
        "input",
        {
          type: "search",
          className: "acc-input acc-mind-search",
          value: q,
          onChange: (e) => setQ(e.target.value),
          placeholder: L.mind.search,
          "aria-label": L.mind.search,
          dir: lang === "ar" ? "rtl" : "ltr"
        }
      ),
      q.trim() && /* @__PURE__ */ jsxs7("span", { className: "acc-hint", role: "status", children: [
        hitSet.size,
        " ",
        L.mind.matches
      ] }),
      /* @__PURE__ */ jsxs7("div", { className: "acc-mind-tools", dir: "ltr", children: [
        /* @__PURE__ */ jsx7("button", { type: "button", onClick: () => zoom(1.25), "aria-label": L.mind.zoomIn, children: "+" }),
        /* @__PURE__ */ jsx7("button", { type: "button", onClick: () => zoom(0.8), "aria-label": L.mind.zoomOut, children: "\u2212" }),
        /* @__PURE__ */ jsx7("button", { type: "button", onClick: reset, children: L.mind.reset })
      ] })
    ] }),
    /* @__PURE__ */ jsx7("p", { className: "acc-hint acc-hint-wide", children: L.mind.hint }),
    /* @__PURE__ */ jsx7("p", { className: "acc-hint acc-hint-narrow", children: L.mind.hintTree }),
    /* @__PURE__ */ jsx7("div", { className: "acc-mind-tree acc-mind-narrow", dir: lang === "ar" ? "rtl" : "ltr", children: /* @__PURE__ */ jsx7("ul", { className: "acc-tree", children: rows(tree, 0) }) }),
    /* @__PURE__ */ jsxs7("div", { className: `acc-mind-side${selected ? " acc-mind-side--open" : ""}`, children: [
      /* @__PURE__ */ jsx7("div", { className: "acc-mind acc-mind-wide", dir: "ltr", onPointerDown, onPointerMove, onPointerUp: () => {
        drag.current = null;
      }, onWheel, children: /* @__PURE__ */ jsx7("svg", { role: "img", "aria-label": lang === "ar" ? "\u062E\u0631\u064A\u0637\u0629 \u0630\u0647\u0646\u064A\u0629 \u0644\u0644\u0639\u0646\u0627\u0635\u0631" : "Items mind map", width: "100%", height: Math.max(360, Math.round(laid.height * view.k + 48)), style: { touchAction: "none", cursor: "grab", display: "block" }, children: /* @__PURE__ */ jsxs7("g", { transform: `translate(${view.x},${view.y}) scale(${view.k})`, children: [
        laid.edges.map((e) => {
          const a = laid.placed.get(e.from), b = laid.placed.get(e.to);
          const x1 = a.x + NODE_W, y1 = a.y + NODE_H / 2, x2 = b.x, y2 = b.y + NODE_H / 2;
          return /* @__PURE__ */ jsx7("path", { d: `M${x1},${y1} C${x1 + GAP_X / 2},${y1} ${x2 - GAP_X / 2},${y2} ${x2},${y2}`, className: "acc-edge" }, e.from + e.to);
        }),
        laid.nodes.map(({ n, x, y }) => /* @__PURE__ */ jsxs7(
          "g",
          {
            transform: `translate(${x},${y})`,
            className: `acc-node acc-node-${n.kind} acc-node-st-${n.status}${hitSet.has(n.id) ? " acc-node--hit" : ""}`,
            onClick: (ev) => {
              ev.stopPropagation();
              setSelected(n);
            },
            children: [
              /* @__PURE__ */ jsx7("rect", { width: NODE_W, height: NODE_H, rx: 14 }),
              /* @__PURE__ */ jsx7("text", { x: 14, y: 24, className: "acc-node-label", children: /* @__PURE__ */ jsx7("tspan", { children: n.label.length > 26 ? n.label.slice(0, 25) + "\u2026" : n.label }) }),
              /* @__PURE__ */ jsxs7("text", { x: 14, y: 42, className: "acc-node-kind", children: [
                n.kind,
                n.status ? ` \xB7 ${t[lang].status[n.status] || n.status}` : ""
              ] }),
              n.children.length > 0 && /* @__PURE__ */ jsxs7("g", { className: "acc-collapse", onClick: (ev) => {
                ev.stopPropagation();
                toggle(n.id);
              }, children: [
                /* @__PURE__ */ jsx7("circle", { cx: NODE_W, cy: NODE_H / 2, r: 10 }),
                /* @__PURE__ */ jsx7("text", { x: NODE_W, y: NODE_H / 2 + 4, textAnchor: "middle", children: effCol(n) ? "+" : "\u2212" })
              ] })
            ]
          },
          n.id
        ))
      ] }) }) }),
      selected && /* @__PURE__ */ jsxs7("div", { className: "acc-detail", ref: detailRef, dir: lang === "ar" ? "rtl" : "ltr", children: [
        /* @__PURE__ */ jsxs7("div", { className: "acc-drawer-head", children: [
          /* @__PURE__ */ jsx7("h2", { children: L.mind.details }),
          /* @__PURE__ */ jsx7("button", { type: "button", className: "acc-close", onClick: () => setSelected(null), "aria-label": L.projects.close, children: "\u2715" })
        ] }),
        /* @__PURE__ */ jsx7("p", { className: "acc-tl-text", children: selected.label }),
        /* @__PURE__ */ jsxs7("div", { className: "acc-tl-meta", children: [
          /* @__PURE__ */ jsx7(Pill, { status: selected.status, lang }),
          /* @__PURE__ */ jsx7("span", { className: "acc-node-kind2", children: selected.kind })
        ] }),
        selected.detail && /* @__PURE__ */ jsx7("p", { className: "acc-notes", dir: "auto", children: selected.detail }),
        selected.kind === "task" && /* @__PURE__ */ jsx7(TaskActions, { name: selected.label, lang })
      ] })
    ] })
  ] });
}

// components/command-center/pages/Videos.tsx
import { useState as useState8 } from "react";
import { Fragment as Fragment3, jsx as jsx8, jsxs as jsxs8 } from "react/jsx-runtime";
var COLS = ["Idea", "Script", "Building", "Review", "Approved", "Published"];
function Videos({ lang }) {
  const d = useData();
  const L = t[lang];
  const colLabel = {
    Idea: L.videosPage.idea,
    Script: L.videosPage.script,
    Building: L.videosPage.building,
    Review: L.videosPage.review,
    Approved: L.videosPage.approved,
    Published: L.videosPage.published
  };
  const [fChannel, setFChannel] = useState8("all");
  const channels = [...new Set(d.videos.map((v) => v.channel))];
  return /* @__PURE__ */ jsxs8(Fragment3, { children: [
    /* @__PURE__ */ jsx8(FreshLine, { ts: d.sections.videos, lang }),
    /* @__PURE__ */ jsx8("div", { className: "acc-log-bar", dir: lang === "ar" ? "rtl" : "ltr", children: /* @__PURE__ */ jsxs8("select", { className: "acc-select", value: fChannel, onChange: (e) => setFChannel(e.target.value), "aria-label": L.videosPage.channel, children: [
      /* @__PURE__ */ jsxs8("option", { value: "all", children: [
        L.videosPage.channel,
        ": ",
        L.taskUi.all
      ] }),
      channels.map((c) => /* @__PURE__ */ jsx8("option", { value: c, children: c }, c))
    ] }) }),
    /* @__PURE__ */ jsx8("section", { className: "acc-kanban", dir: "ltr", children: COLS.map((col) => {
      const cards = d.videos.filter((v) => v.status === col && (fChannel === "all" || v.channel === fChannel));
      return /* @__PURE__ */ jsxs8("div", { className: "acc-col", children: [
        /* @__PURE__ */ jsxs8("h2", { className: "acc-col-title", dir: lang === "ar" ? "rtl" : "ltr", children: [
          colLabel[col],
          " ",
          /* @__PURE__ */ jsx8("span", { children: cards.length })
        ] }),
        cards.length === 0 ? /* @__PURE__ */ jsx8("div", { className: "acc-col-empty", dir: lang === "ar" ? "rtl" : "ltr", children: L.empty.videos }) : cards.map((v) => /* @__PURE__ */ jsxs8("article", { className: "acc-vcard", dir: lang === "ar" ? "rtl" : "ltr", children: [
          /* @__PURE__ */ jsxs8("div", { className: "acc-vcard-head", children: [
            /* @__PURE__ */ jsx8("b", { children: v.id }),
            /* @__PURE__ */ jsx8("span", { className: `acc-badge ${v.rights ? "acc-badge-ok" : "acc-badge-none"}`, children: v.rights ? L.videosPage.rightsOk : "\u2014" })
          ] }),
          /* @__PURE__ */ jsx8("p", { children: lang === "ar" ? v.title_ar : v.title_en }),
          /* @__PURE__ */ jsxs8("div", { className: "acc-vcard-meta", children: [
            /* @__PURE__ */ jsx8("span", { className: "acc-chan", children: v.channel }),
            typeof v.views === "number" && /* @__PURE__ */ jsxs8("span", { children: [
              v.views.toLocaleString("en-US"),
              " ",
              L.videosPage.views
            ] })
          ] }),
          v.sources && /* @__PURE__ */ jsxs8("p", { className: "acc-notes", children: [
            /* @__PURE__ */ jsxs8("bdi", { children: [
              L.videosPage.sources,
              ":"
            ] }),
            " ",
            v.sources
          ] }),
          v.preview && /* @__PURE__ */ jsxs8("a", { className: "acc-link", href: v.preview, target: "_blank", rel: "noreferrer", children: [
            L.videosPage.preview,
            " \u2197"
          ] })
        ] }, v.id + v.channel))
      ] }, col);
    }) })
  ] });
}

// components/command-center/pages/RulesLog.tsx
import React8, { useMemo as useMemo3, useState as useState9 } from "react";
import { Fragment as Fragment4, jsx as jsx9, jsxs as jsxs9 } from "react/jsx-runtime";
function Rules({ lang }) {
  const d = useData();
  const L = t[lang];
  const [q, setQ] = useState9("");
  const [tag, setTag] = useState9("all");
  const [view, setView] = useState9("rules");
  const tagLabel = (k) => L.tags[k] || k;
  const counts = useMemo3(() => {
    const c = {};
    d.instructions.forEach((r) => (r.tags || []).forEach((k) => {
      c[k] = (c[k] || 0) + 1;
    }));
    return c;
  }, [d.instructions]);
  const allTags = Object.keys(counts).sort((a, b) => counts[b] - counts[a]);
  const rows = d.instructions.filter((r) => {
    const hay = (r.ar + " " + r.en + " " + r.source + " " + (r.tags || []).map(tagLabel).join(" ")).toLowerCase();
    return hay.includes(q.trim().toLowerCase()) && (tag === "all" || (r.tags || []).includes(tag));
  });
  return /* @__PURE__ */ jsxs9("section", { className: "acc-panel", children: [
    /* @__PURE__ */ jsx9(FreshLine, { ts: d.sections.instructions, lang }),
    /* @__PURE__ */ jsxs9("div", { className: "acc-tabs", role: "tablist", "aria-label": L.rulesPage.tabsLabel, children: [
      /* @__PURE__ */ jsxs9("button", { type: "button", role: "tab", "aria-selected": view === "rules", className: `acc-tag${view === "rules" ? " acc-tag--on" : ""}`, onClick: () => setView("rules"), children: [
        L.rulesPage.tabRules,
        /* @__PURE__ */ jsx9("span", { className: "acc-tag-n", children: d.instructions.length })
      ] }),
      /* @__PURE__ */ jsxs9("button", { type: "button", role: "tab", "aria-selected": view === "constitution", className: `acc-tag${view === "constitution" ? " acc-tag--on" : ""}`, onClick: () => setView("constitution"), children: [
        L.rulesPage.tabConst,
        /* @__PURE__ */ jsx9("span", { className: "acc-tag-n", children: d.constitutionDoc?.version || "" })
      ] })
    ] }),
    view === "constitution" ? /* @__PURE__ */ jsx9(ConstitutionBlock, { lang }) : /* @__PURE__ */ jsxs9(Fragment4, { children: [
      /* @__PURE__ */ jsxs9("label", { className: "acc-search", children: [
        /* @__PURE__ */ jsx9("span", { className: "acc-sr", children: L.rulesPage.search }),
        /* @__PURE__ */ jsx9("input", { className: "acc-input", type: "search", "aria-label": L.rulesPage.search, value: q, onChange: (e) => setQ(e.target.value), placeholder: L.rulesPage.search })
      ] }),
      /* @__PURE__ */ jsxs9("div", { className: "acc-tagbar", dir: lang === "ar" ? "rtl" : "ltr", role: "group", "aria-label": L.rulesPage.tags, children: [
        /* @__PURE__ */ jsxs9("button", { type: "button", className: `acc-tag${tag === "all" ? " acc-tag--on" : ""}`, "aria-pressed": tag === "all", onClick: () => setTag("all"), children: [
          L.rulesPage.allTags,
          /* @__PURE__ */ jsx9("span", { className: "acc-tag-n", children: d.instructions.length })
        ] }),
        allTags.map((k) => /* @__PURE__ */ jsxs9("button", { type: "button", className: `acc-tag${tag === k ? " acc-tag--on" : ""}`, "aria-pressed": tag === k, onClick: () => setTag(tag === k ? "all" : k), children: [
          tagLabel(k),
          /* @__PURE__ */ jsx9("span", { className: "acc-tag-n", children: counts[k] })
        ] }, k))
      ] }),
      rows.length === 0 ? /* @__PURE__ */ jsx9(Empty, { text: L.empty.rules }) : /* @__PURE__ */ jsx9("ol", { className: "acc-rules", children: rows.map((r) => /* @__PURE__ */ jsxs9("li", { className: "acc-card", children: [
        /* @__PURE__ */ jsx9("span", { className: "acc-rule-n", children: r.n }),
        /* @__PURE__ */ jsxs9("div", { children: [
          /* @__PURE__ */ jsx9("p", { className: "acc-tl-text", children: lang === "ar" ? r.ar : r.en }),
          /* @__PURE__ */ jsxs9("div", { className: "acc-tl-meta", children: [
            /* @__PURE__ */ jsxs9("span", { children: [
              L.rulesPage.source,
              ": ",
              r.source
            ] }),
            /* @__PURE__ */ jsx9("time", { children: fmtDate(r.date, lang, false) })
          ] }),
          (r.tags || []).length > 0 && /* @__PURE__ */ jsx9("div", { className: "acc-tagrow", dir: lang === "ar" ? "rtl" : "ltr", children: (r.tags || []).map((k) => /* @__PURE__ */ jsx9("button", { type: "button", className: "acc-tag acc-tag--chip", onClick: () => setTag(k), title: L.rulesPage.tags, children: tagLabel(k) }, k)) })
        ] })
      ] }, r.n)) })
    ] })
  ] });
}
function ConstitutionBlock({ lang }) {
  const d = useData();
  const L = t[lang];
  const doc = d.constitutionDoc;
  if (!doc) return /* @__PURE__ */ jsx9(Empty, { text: L.empty.rules });
  return /* @__PURE__ */ jsxs9("section", { className: "acc-panel acc-doc", dir: "rtl", lang: "ar", children: [
    /* @__PURE__ */ jsxs9("header", { children: [
      /* @__PURE__ */ jsx9("h2", { children: "\u0627\u0644\u062F\u0633\u062A\u0648\u0631" }),
      /* @__PURE__ */ jsxs9("p", { children: [
        /* @__PURE__ */ jsx9("bdi", { children: doc.version }),
        " \xB7 ",
        doc.date
      ] })
    ] }),
    /* @__PURE__ */ jsxs9("details", { className: "acc-card", open: true, children: [
      /* @__PURE__ */ jsx9("summary", { children: "\u0642\u0631\u0627\u0621\u0629 \u0646\u0635 \u0627\u0644\u062F\u0633\u062A\u0648\u0631" }),
      doc.blocks.map((b, i) => b.kind === "table" ? /* @__PURE__ */ jsx9("div", { className: "acc-doc-table", children: /* @__PURE__ */ jsx9("table", { children: /* @__PURE__ */ jsx9("tbody", { children: b.rows.map((r, n) => /* @__PURE__ */ jsx9("tr", { children: r.map((c, k) => /* @__PURE__ */ jsx9("td", { children: c }, k)) }, n)) }) }) }, i) : /* @__PURE__ */ jsx9("p", { dir: "auto", children: b.text }, i))
    ] })
  ] });
}

// components/command-center/pages/MonthLog.tsx
import { useMemo as useMemo4, useState as useState10 } from "react";

// components/command-center/focus.ts
var focused = null;
function setFocusSession(id) {
  focused = id;
}
function getFocusSession() {
  return focused;
}

// components/command-center/pages/MonthLog.tsx
import { jsx as jsx10, jsxs as jsxs10 } from "react/jsx-runtime";
var MONTH = "2026-12";
function dayLabel(date, lang) {
  const d = /* @__PURE__ */ new Date(date + "T12:00:00");
  return d.toLocaleDateString(lang === "ar" ? "ar-EG" : "en-GB", { day: "numeric", month: "long", weekday: "long" });
}
var RESULT_CLASS = {
  "\u062A\u0645": "new",
  "\u0634\u063A\u0627\u0644": "progress",
  "\u0645\u0641\u062A\u0648\u062D": "pending",
  "\u0645\u062A\u0648\u0642\u0641": "stopped",
  "\u0641\u0634\u0644": "overdue",
  "\u062A\u0642\u0631\u064A\u0631": "info"
};
var resultClass = (r) => RESULT_CLASS[r] || "info";
function Entry({ e, lang, L }) {
  const fields = [
    [L.monthPage.result, e.result || "\u2014"],
    [L.monthPage.files, e.files || "\u2014"],
    [L.monthPage.decision, e.decision || "\u2014"],
    [L.monthPage.open, e.open_ar ? `${e.open_ar} \u2014 ${e.open_owner || "\u2014"} \xB7 ${L.monthPage.due} ${e.open_due || "\u2014"}` : "\u2014"],
    [L.monthPage.owner, e.owner === "agent" ? lang === "ar" ? "\u0648\u0643\u064A\u0644" : "agent" : e.owner || "\u2014"],
    [L.monthPage.session, e.session || "\u2014"]
  ];
  return /* @__PURE__ */ jsxs10("article", { className: "acc-entry" + (e.legacy ? " acc-entry-legacy" : ""), children: [
    /* @__PURE__ */ jsxs10("header", { className: "acc-entry-head", children: [
      /* @__PURE__ */ jsx10("time", { dir: "ltr", className: "acc-entry-time", children: e.time && e.time !== "\u2014" ? e.time : L.monthPage.noTime }),
      /* @__PURE__ */ jsx10("span", { className: "acc-entry-title", children: lang === "ar" ? e.title_ar : e.title_en }),
      /* @__PURE__ */ jsx10("span", { className: "acc-pill-" + resultClass(e.result), children: e.result }),
      e.legacy ? /* @__PURE__ */ jsx10("span", { className: "acc-entry-tag", children: L.monthPage.legacy }) : null,
      e.superseded ? /* @__PURE__ */ jsx10("span", { className: "acc-entry-tag acc-entry-sup", children: L.monthPage.superseded }) : null
    ] }),
    /* @__PURE__ */ jsx10("dl", { className: "acc-entry-6", children: fields.map(([k, v]) => /* @__PURE__ */ jsxs10("div", { children: [
      /* @__PURE__ */ jsx10("dt", { children: k }),
      /* @__PURE__ */ jsx10("dd", { dir: "auto", children: v })
    ] }, k)) }),
    Array.isArray(e.corrections) && e.corrections.length ? /* @__PURE__ */ jsxs10("div", { className: "acc-entry-corr", children: [
      /* @__PURE__ */ jsx10("span", { className: "acc-corr-head", children: L.monthPage.corrections }),
      e.corrections.map((c, i) => /* @__PURE__ */ jsxs10("p", { className: "acc-corr-line", children: [
        /* @__PURE__ */ jsx10("time", { className: "acc-corr-at", dir: "ltr", children: c.at }),
        /* @__PURE__ */ jsx10("span", { dir: "auto", children: lang === "ar" ? c.ar : c.en })
      ] }, i))
    ] }) : null,
    !e.session ? /* @__PURE__ */ jsx10("p", { className: "acc-entry-nolink", children: L.monthPage.noLink }) : null
  ] });
}
function MonthLog({ lang }) {
  const L = t[lang];
  const d = useData();
  const rows = Array.isArray(d.entries) ? d.entries : [];
  const [sid, setSid] = useState10(() => {
    const fromUrl = (() => {
      try {
        return new URLSearchParams(location.search).get("session");
      } catch {
        return null;
      }
    })();
    return fromUrl || getFocusSession();
  });
  const clear = () => {
    setFocusSession(null);
    setSid(null);
  };
  const month = useMemo4(() => rows.filter((r) => r.date.startsWith(MONTH) && (!sid || r.session === sid)), [rows, sid]);
  const days = useMemo4(() => {
    const m = /* @__PURE__ */ new Map();
    for (const r of month) {
      const k = r.date;
      if (!m.has(k)) m.set(k, []);
      m.get(k).push(r);
    }
    return [...m.entries()].sort((a, b) => b[0].localeCompare(a[0])).map(([date, list]) => [date, [...list].sort((a, b) => b.time.localeCompare(a.time))]);
  }, [month]);
  const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1e3).toISOString().slice(0, 10);
  const newDecisions = (d.decisions || []).filter((x) => x.date >= weekAgo).length;
  const openItems = rows.filter((r) => !!r.open_ar);
  const carried = openItems.filter((r) => r.open_due && r.open_due > (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)).length;
  return /* @__PURE__ */ jsxs10("div", { className: "acc-page acc-month", children: [
    /* @__PURE__ */ jsxs10("div", { className: "acc-page-head", children: [
      /* @__PURE__ */ jsx10("h1", { className: "acc-h1", children: lang === "ar" ? "\u0633\u062C\u0644 \u062F\u064A\u0633\u0645\u0628\u0631 2026" : "December 2026 log" }),
      /* @__PURE__ */ jsxs10("p", { className: "acc-sub", children: [
        month.length,
        " ",
        L.monthPage.entries
      ] })
    ] }),
    sid ? /* @__PURE__ */ jsxs10("div", { className: "acc-card acc-session-filter", children: [
      /* @__PURE__ */ jsxs10("span", { className: "acc-session-filter-label", children: [
        L.copy.filterTitle,
        ": ",
        /* @__PURE__ */ jsx10("code", { dir: "ltr", children: sid }),
        " \xB7 ",
        month.length
      ] }),
      /* @__PURE__ */ jsxs10("button", { type: "button", className: "acc-back-link acc-back-btn", onClick: clear, children: [
        L.copy.clear,
        " \u2197"
      ] })
    ] }) : null,
    sid && month.length === 0 ? /* @__PURE__ */ jsx10("div", { className: "acc-card acc-empty", children: L.copy.filterNone }) : null,
    /* @__PURE__ */ jsx10("p", { className: "acc-rule-line", children: L.monthPage.rule }),
    /* @__PURE__ */ jsx10("p", { className: "acc-rule-line acc-rule-states", children: L.monthPage.states }),
    /* @__PURE__ */ jsxs10("nav", { className: "acc-day-index", "aria-label": L.monthPage.index, children: [
      /* @__PURE__ */ jsx10("span", { className: "acc-day-index-label", children: L.monthPage.index }),
      days.map(([date, list]) => /* @__PURE__ */ jsxs10("a", { href: "#day-" + date, children: [
        date.slice(8),
        " ",
        /* @__PURE__ */ jsx10("b", { children: list.length })
      ] }, date)),
      /* @__PURE__ */ jsxs10("span", { className: "acc-day-index-prev", children: [
        L.monthPage.prev,
        ": ",
        /* @__PURE__ */ jsx10("span", { children: L.monthPage.none })
      ] })
    ] }),
    /* @__PURE__ */ jsxs10("div", { className: "acc-card acc-review", children: [
      /* @__PURE__ */ jsxs10("div", { className: "acc-review-head", children: [
        /* @__PURE__ */ jsx10("strong", { children: L.monthPage.review }),
        /* @__PURE__ */ jsxs10("span", { children: [
          newDecisions,
          " ",
          L.monthPage.reviewDecisions
        ] })
      ] }),
      /* @__PURE__ */ jsx10("p", { className: "acc-review-body", children: L.monthPage.reviewBody }),
      /* @__PURE__ */ jsxs10("div", { className: "acc-review-nums", children: [
        /* @__PURE__ */ jsxs10("span", { children: [
          L.monthPage.reviewOpen,
          ": ",
          /* @__PURE__ */ jsx10("b", { children: openItems.length })
        ] }),
        /* @__PURE__ */ jsxs10("span", { children: [
          L.monthPage.reviewCarried,
          ": ",
          /* @__PURE__ */ jsx10("b", { children: carried })
        ] })
      ] })
    ] }),
    days.map(([date, list]) => /* @__PURE__ */ jsxs10("section", { className: "acc-day-sec", id: "day-" + date, children: [
      /* @__PURE__ */ jsxs10("h2", { className: "acc-day-head", children: [
        dayLabel(date, lang),
        " ",
        /* @__PURE__ */ jsx10("span", { children: list.length })
      ] }),
      /* @__PURE__ */ jsx10("div", { className: "acc-day-entries", children: list.map((e) => /* @__PURE__ */ jsx10(Entry, { e, lang, L }, e.id)) })
    ] }, date)),
    days.length === 0 ? /* @__PURE__ */ jsx10("div", { className: "acc-card acc-empty", children: L.empty.events }) : null
  ] });
}

// components/command-center/pages/Assets.tsx
import { useMemo as useMemo5, useState as useState11 } from "react";
import { jsx as jsx11, jsxs as jsxs11 } from "react/jsx-runtime";
function Assets({ lang }) {
  const d = useData();
  const L = t[lang];
  const [q, setQ] = useState11("");
  const [fKind, setFKind] = useState11("all");
  const [fStatus, setFStatus] = useState11("all");
  const [limit, setLimit] = useState11(30);
  const kinds = ["repo", "doc", "account", "site", "file", "knowledge"];
  const statusOf = (c) => !c ? "none" : Date.now() - new Date(c).getTime() > 24 * 60 * 60 * 1e3 ? "stale" : "ok";
  const counts = { ok: 0, stale: 0, none: 0 };
  d.assets.forEach((x) => {
    counts[statusOf(x.checked)] += 1;
  });
  const projName = (id) => {
    const p = d.projects.find((x) => x.id === id);
    return p ? lang === "ar" ? p.name_ar : p.name_en : id;
  };
  const rows = useMemo5(() => {
    const needle = q.trim().toLowerCase();
    return d.assets.filter((a) => fKind === "all" || a.kind === fKind).filter((a) => fStatus === "all" || statusOf(a.checked) === fStatus).filter((a) => !needle || (a.name_ar + " " + a.name_en + " " + a.note_ar + " " + a.note_en + " " + a.project).toLowerCase().includes(needle)).slice().sort((a, b) => kinds.indexOf(a.kind) - kinds.indexOf(b.kind) || a.name_ar.localeCompare(b.name_ar, "ar"));
  }, [d.assets, q, fKind, fStatus]);
  const pageRows = rows.slice(0, limit);
  const checkedCount = d.assets.filter((a) => a.checked).length;
  return /* @__PURE__ */ jsxs11("section", { className: "acc-panel", children: [
    /* @__PURE__ */ jsx11(FreshLine, { ts: d.sections.assets, lang }),
    /* @__PURE__ */ jsxs11("div", { className: "acc-assets-bar", children: [
      /* @__PURE__ */ jsxs11("label", { className: "acc-search", children: [
        /* @__PURE__ */ jsx11("span", { className: "acc-sr", children: L.assetsPage.search }),
        /* @__PURE__ */ jsx11("input", { className: "acc-input", type: "search", "aria-label": L.assetsPage.search, value: q, onChange: (e) => setQ(e.target.value), placeholder: L.assetsPage.search })
      ] }),
      /* @__PURE__ */ jsxs11("select", { className: "acc-select", value: fStatus, onChange: (e) => setFStatus(e.target.value), "aria-label": L.assetsPage.statusLabel, children: [
        /* @__PURE__ */ jsxs11("option", { value: "all", children: [
          L.assetsPage.allStatus,
          " (",
          d.assets.length,
          ")"
        ] }),
        /* @__PURE__ */ jsxs11("option", { value: "ok", children: [
          L.assetsPage.status.ok,
          " (",
          counts.ok,
          ")"
        ] }),
        /* @__PURE__ */ jsxs11("option", { value: "stale", children: [
          L.assetsPage.status.stale,
          " (",
          counts.stale,
          ")"
        ] }),
        /* @__PURE__ */ jsxs11("option", { value: "none", children: [
          L.assetsPage.status.none,
          " (",
          counts.none,
          ")"
        ] })
      ] }),
      /* @__PURE__ */ jsxs11("select", { className: "acc-select", value: fKind, onChange: (e) => setFKind(e.target.value), "aria-label": L.assetsPage.kind, children: [
        /* @__PURE__ */ jsx11("option", { value: "all", children: L.assetsPage.allTypes }),
        kinds.map((k) => /* @__PURE__ */ jsx11("option", { value: k, children: L.assetsPage.kinds[k] }, k))
      ] })
    ] }),
    /* @__PURE__ */ jsxs11("p", { className: "acc-hint", children: [
      d.assets.length,
      " ",
      L.assetsPage.total,
      " \xB7 ",
      L.assetsPage.checked,
      ": ",
      checkedCount,
      "/",
      d.assets.length
    ] }),
    rows.length === 0 ? /* @__PURE__ */ jsx11(Empty, { text: L.empty.generic }) : /* @__PURE__ */ jsx11("ul", { className: "acc-assets", children: pageRows.map((a) => /* @__PURE__ */ jsxs11("li", { className: "acc-card acc-asset", children: [
      /* @__PURE__ */ jsxs11("div", { className: "acc-asset-head", children: [
        /* @__PURE__ */ jsx11("h2", { className: "acc-asset-name", children: lang === "ar" ? a.name_ar : a.name_en }),
        /* @__PURE__ */ jsx11("span", { className: `acc-kind acc-kind-${a.kind}`, children: L.assetsPage.kinds[a.kind] || a.kind }),
        /* @__PURE__ */ jsx11("span", { className: statusOf(a.checked) === "ok" ? "acc-pill-new acc-st-pill" : "acc-pill-overdue acc-fresh-pill acc-st-pill", children: L.assetsPage.status[statusOf(a.checked)] })
      ] }),
      /* @__PURE__ */ jsx11("p", { className: "acc-notes", children: lang === "ar" ? a.note_ar : a.note_en }),
      /* @__PURE__ */ jsxs11("div", { className: "acc-tl-meta", children: [
        /* @__PURE__ */ jsxs11("span", { children: [
          L.assetsPage.project,
          ": ",
          projName(a.project)
        ] }),
        /* @__PURE__ */ jsx11("time", { children: a.checked ? `${L.assetsPage.checked} ${fmtDate(a.checked, lang, false)}` : L.assetsPage.notChecked })
      ] }),
      a.url ? /* @__PURE__ */ jsxs11("a", { className: "acc-link", href: a.url, "aria-label": (lang === "ar" ? a.name_ar : a.name_en) || a.url, target: "_blank", rel: "noreferrer", children: [
        a.url.replace(/^https?:\/\//, "").replace(/\/$/, ""),
        " \u2197"
      ] }) : null
    ] }, a.id)) }),
    pageRows.length < rows.length && /* @__PURE__ */ jsx11("div", { className: "acc-more-wrap", children: /* @__PURE__ */ jsxs11("button", { type: "button", className: "acc-btn acc-more", "data-acc-more": "1", onClick: () => setLimit((v) => v + 30), children: [
      L.assetsPage.more,
      " (",
      pageRows.length,
      "/",
      rows.length,
      ")"
    ] }) })
  ] });
}

// components/command-center/pages/Sources.tsx
import { jsx as jsx12, jsxs as jsxs12 } from "react/jsx-runtime";
function Sources({ lang }) {
  const d = useData();
  const L = t[lang];
  const gateItems = useLiveItems("gate");
  const gate = gateItems && gateItems.length ? gateItems[0] : null;
  const rows = [
    { key: "projects", name: L.sourcesPage.projects, count: d.projects.length },
    { key: "tasks", name: L.sourcesPage.tasks, count: d.tasks.length },
    { key: "videos", name: L.sourcesPage.videos, count: d.videos.length },
    { key: "accounts", name: L.sourcesPage.accounts, count: d.accounts.length },
    { key: "instructions", name: L.sourcesPage.instructions, count: d.instructions.length },
    { key: "assets", name: L.sourcesPage.assets, count: d.assets.length },
    { key: "requests", name: L.sourcesPage.requests, count: d.requests.length },
    { key: "events", name: L.sourcesPage.events, count: d.events.length }
  ];
  return /* @__PURE__ */ jsxs12("section", { className: "acc-panel", children: [
    /* @__PURE__ */ jsx12("p", { className: "acc-rule-note", children: L.sourcesPage.note }),
    /* @__PURE__ */ jsxs12("div", { className: "acc-card acc-source acc-gate", children: [
      /* @__PURE__ */ jsxs12("div", { className: "acc-source-head", children: [
        /* @__PURE__ */ jsx12("strong", { children: L.sourcesPage.gate }),
        /* @__PURE__ */ jsx12("span", { className: gate && gate.passed ? "acc-pill-new" : "acc-pill-overdue acc-fresh-pill", children: !gate ? L.sourcesPage.gateNone : gate.passed ? L.sourcesPage.gatePass : L.sourcesPage.gateFail })
      ] }),
      /* @__PURE__ */ jsxs12("div", { className: "acc-source-meta", children: [
        /* @__PURE__ */ jsxs12("span", { children: [
          L.sourcesPage.gateRoutes,
          ": ",
          gate && typeof gate.routes === "number" ? gate.routes : "\u2014"
        ] }),
        /* @__PURE__ */ jsxs12("span", { children: [
          L.sourcesPage.gateRev,
          ": ",
          /* @__PURE__ */ jsx12("code", { dir: "ltr", children: gate && gate.revision ? gate.revision.slice(-8) : "\u2014" })
        ] }),
        /* @__PURE__ */ jsxs12("span", { children: [
          L.sourcesPage.gateAt,
          ": ",
          /* @__PURE__ */ jsx12("time", { dir: "ltr", children: gate && gate.at ? fmtDate(gate.at, lang) : "\u2014" })
        ] }),
        gate && gate.gen ? /* @__PURE__ */ jsxs12("span", { children: [
          L.sourcesPage.gateGen,
          ": ",
          /* @__PURE__ */ jsxs12("span", { dir: "ltr", children: [
            "gen ",
            gate.gen
          ] })
        ] }) : null
      ] })
    ] }),
    d.versions.length > 0 && /* @__PURE__ */ jsxs12("div", { className: "acc-card acc-source acc-versions-card", children: [
      /* @__PURE__ */ jsxs12("div", { className: "acc-source-head", children: [
        /* @__PURE__ */ jsx12("strong", { children: L.sourcesPage.versions }),
        /* @__PURE__ */ jsx12("span", { children: d.versions.length })
      ] }),
      /* @__PURE__ */ jsxs12("table", { className: "acc-table acc-versions", children: [
        /* @__PURE__ */ jsx12("thead", { children: /* @__PURE__ */ jsxs12("tr", { children: [
          /* @__PURE__ */ jsx12("th", { children: L.sourcesPage.gateGen }),
          /* @__PURE__ */ jsx12("th", { children: L.sourcesPage.verRev }),
          /* @__PURE__ */ jsx12("th", { children: L.sourcesPage.gateAt }),
          /* @__PURE__ */ jsx12("th", { children: L.sourcesPage.verWhat })
        ] }) }),
        /* @__PURE__ */ jsx12("tbody", { children: [...d.versions].sort((a, b) => Number(b.gen) - Number(a.gen)).slice(0, 20).map((v) => /* @__PURE__ */ jsxs12("tr", { children: [
          /* @__PURE__ */ jsxs12("td", { dir: "ltr", children: [
            "gen ",
            v.gen
          ] }),
          /* @__PURE__ */ jsx12("td", { dir: "ltr", children: /* @__PURE__ */ jsx12("code", { children: v.revision ? v.revision.slice(-8) : "\u2014" }) }),
          /* @__PURE__ */ jsx12("td", { children: /* @__PURE__ */ jsx12("time", { dir: "ltr", children: fmtDate(v.at, lang) }) }),
          /* @__PURE__ */ jsx12("td", { children: lang === "ar" ? v.summary_ar || "\u2014" : v.summary_en || "\u2014" })
        ] }, v.gen)) })
      ] })
    ] }),
    /* @__PURE__ */ jsx12("div", { className: "acc-sources", children: rows.map((r) => {
      const ts = d.sections[r.key];
      const stale = ts ? Date.now() - new Date(ts).getTime() > 24 * 60 * 60 * 1e3 : true;
      return /* @__PURE__ */ jsxs12("div", { className: "acc-card acc-source", children: [
        /* @__PURE__ */ jsxs12("div", { className: "acc-source-head", children: [
          /* @__PURE__ */ jsx12("strong", { children: r.name }),
          /* @__PURE__ */ jsx12("span", { className: stale ? "acc-pill-overdue acc-fresh-pill" : "acc-pill-new", children: stale ? L.fresh.stale : L.sourcesPage.ok })
        ] }),
        /* @__PURE__ */ jsxs12("div", { className: "acc-source-meta", children: [
          /* @__PURE__ */ jsxs12("span", { children: [
            r.count,
            " ",
            L.sourcesPage.items
          ] }),
          /* @__PURE__ */ jsxs12("span", { children: [
            L.fresh.updated,
            ": ",
            /* @__PURE__ */ jsx12("time", { dir: "ltr", children: ts ? fmtDate(ts, lang) : "\u2014" })
          ] }),
          /* @__PURE__ */ jsxs12("span", { children: [
            L.sourcesPage.method,
            ": ",
            L.sourcesPage.manual
          ] })
        ] })
      ] }, r.key);
    }) })
  ] });
}

// components/command-center/pages/Tasks.tsx
import { useMemo as useMemo6, useState as useState12 } from "react";
import { jsx as jsx13, jsxs as jsxs13 } from "react/jsx-runtime";
var STATUS_ORDER = { blocked: 0, waiting: 1, in_progress: 2, deferred: 3, done: 4 };
function Tasks({ lang }) {
  const d = useData();
  const L = t[lang];
  const [params] = useSearchParams();
  const [fStatus, setFStatus] = useState12(params.get("status") || "all");
  const [fProject, setFProject] = useState12(params.get("project") || "all");
  const [q, setQ] = useState12("");
  const [sort, setSort] = useState12("newest");
  const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  const pname = (id) => {
    const p = d.projects.find((x) => x.id === id);
    return p ? lang === "ar" ? p.name_ar : p.name_en : id;
  };
  const rows = useMemo6(() => {
    const needle = q.trim().toLowerCase();
    const filtered = d.tasks.filter((x) => (fStatus === "all" || x.status === fStatus) && (fProject === "all" || x.project === fProject) && (!needle || [x.task_ar, x.task_en, x.next_ar, x.next_en, pname(x.project)].join(" ").toLowerCase().includes(needle)));
    const arr = [...filtered];
    if (sort === "due") arr.sort((a, b) => (a.due || "9999") < (b.due || "9999") ? -1 : 1);
    else if (sort === "status") arr.sort((a, b) => (STATUS_ORDER[a.status] ?? 9) - (STATUS_ORDER[b.status] ?? 9));
    else if (sort === "project") arr.sort((a, b) => pname(a.project).localeCompare(pname(b.project), lang));
    return arr;
  }, [d.tasks, fStatus, fProject, q, sort, lang]);
  return /* @__PURE__ */ jsxs13("section", { className: "acc-panel", children: [
    /* @__PURE__ */ jsx13(FreshLine, { ts: d.sections.tasks, lang }),
    /* @__PURE__ */ jsx13("p", { className: "acc-rule-note", children: L.taskUi.hint }),
    /* @__PURE__ */ jsxs13("div", { className: "acc-log-bar", children: [
      /* @__PURE__ */ jsxs13("label", { className: "acc-search", children: [
        /* @__PURE__ */ jsx13("span", { className: "acc-search-label", children: L.taskUi.search }),
        /* @__PURE__ */ jsx13("input", { className: "acc-input", "aria-label": L.taskUi.search, value: q, onChange: (e) => setQ(e.target.value), placeholder: L.taskUi.search })
      ] }),
      /* @__PURE__ */ jsxs13("select", { className: "acc-select", value: fStatus, onChange: (e) => setFStatus(e.target.value), "aria-label": L.taskUi.status, children: [
        /* @__PURE__ */ jsxs13("option", { value: "all", children: [
          L.taskUi.status,
          ": ",
          L.taskUi.all
        ] }),
        ["in_progress", "waiting", "blocked", "deferred", "done"].map((k) => /* @__PURE__ */ jsx13("option", { value: k, children: L.status[k] }, k))
      ] }),
      /* @__PURE__ */ jsxs13("select", { className: "acc-select", value: fProject, onChange: (e) => setFProject(e.target.value), "aria-label": L.taskUi.project, children: [
        /* @__PURE__ */ jsxs13("option", { value: "all", children: [
          L.taskUi.project,
          ": ",
          L.taskUi.all
        ] }),
        d.projects.map((p) => /* @__PURE__ */ jsx13("option", { value: p.id, children: lang === "ar" ? p.name_ar : p.name_en }, p.id))
      ] }),
      /* @__PURE__ */ jsxs13("select", { className: "acc-select", value: sort, onChange: (e) => setSort(e.target.value), "aria-label": L.taskUi.sortLabel, children: [
        /* @__PURE__ */ jsxs13("option", { value: "newest", children: [
          L.taskUi.sortLabel,
          ": ",
          L.taskUi.sortNewest
        ] }),
        /* @__PURE__ */ jsxs13("option", { value: "due", children: [
          L.taskUi.sortLabel,
          ": ",
          L.taskUi.due
        ] }),
        /* @__PURE__ */ jsxs13("option", { value: "status", children: [
          L.taskUi.sortLabel,
          ": ",
          L.taskUi.status
        ] }),
        /* @__PURE__ */ jsxs13("option", { value: "project", children: [
          L.taskUi.sortLabel,
          ": ",
          L.taskUi.project
        ] })
      ] })
    ] }),
    rows.length === 0 ? /* @__PURE__ */ jsx13(Empty, { text: L.taskUi.empty }) : /* @__PURE__ */ jsx13("ul", { className: "acc-task-list", children: rows.map((x) => {
      const name = lang === "ar" ? x.task_ar : x.task_en;
      const overdue = !!x.due && x.status !== "done" && x.due < today;
      return /* @__PURE__ */ jsxs13("li", { className: "acc-task", children: [
        /* @__PURE__ */ jsxs13("div", { className: "acc-tl-meta", children: [
          /* @__PURE__ */ jsx13(Pill, { status: x.status, lang }),
          /* @__PURE__ */ jsx13("span", { className: "acc-node-kind2", children: pname(x.project) }),
          x.due ? /* @__PURE__ */ jsxs13("span", { className: "acc-due", children: [
            L.taskUi.due,
            ": ",
            /* @__PURE__ */ jsx13("time", { dateTime: x.due, children: x.due })
          ] }) : null,
          overdue ? /* @__PURE__ */ jsx13("span", { className: "acc-pill acc-pill-overdue", children: L.taskUi.overdue }) : null
        ] }),
        /* @__PURE__ */ jsx13("div", { className: "acc-tl-text", children: name }),
        (lang === "ar" ? x.next_ar : x.next_en) ? /* @__PURE__ */ jsx13("p", { className: "acc-notes", dir: "auto", children: lang === "ar" ? x.next_ar : x.next_en }) : null,
        /* @__PURE__ */ jsx13(TaskActions, { name, lang })
      ] }, x.id);
    }) })
  ] });
}

// components/command-center/pages/Sessions.tsx
import { useMemo as useMemo7, useState as useState14 } from "react";

// components/command-center/CopyBlock.tsx
import { useRef as useRef4, useState as useState13 } from "react";
import { jsx as jsx14, jsxs as jsxs14 } from "react/jsx-runtime";
function CopyBlock({ text, label, copied, manual }) {
  const [state, setState] = useState13("idle");
  const ref = useRef4(null);
  const select = () => {
    const el = ref.current;
    if (!el) return;
    el.focus();
    el.select();
  };
  const onCopy = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        setState("done");
      } else {
        select();
        setState(document.execCommand && document.execCommand("copy") ? "done" : "manual");
      }
    } catch {
      select();
      setState("manual");
    }
    window.setTimeout(() => setState("idle"), 2600);
  };
  return /* @__PURE__ */ jsxs14("div", { className: "acc-copy", children: [
    /* @__PURE__ */ jsxs14("div", { className: "acc-copy-bar", children: [
      /* @__PURE__ */ jsx14("button", { type: "button", className: "acc-btn acc-copy-btn", onClick: onCopy, children: state === "done" ? copied : label }),
      state === "manual" ? /* @__PURE__ */ jsx14("span", { className: "acc-copy-note", role: "status", children: manual }) : null
    ] }),
    /* @__PURE__ */ jsx14("textarea", { ref, className: "acc-copy-area", dir: "auto", readOnly: true, rows: 8, value: text, spellCheck: false, "aria-label": label })
  ] });
}

// components/command-center/markdown.ts
function head(id, date, start, end, proj, agent) {
  return [
    `- \u0627\u0644\u062C\u0644\u0633\u0629 / session: ${id}`,
    `- \u0627\u0644\u062A\u0627\u0631\u064A\u062E / date: ${date} \xB7 ${start}\u2013${end}`,
    `- \u0627\u0644\u0645\u0634\u0631\u0648\u0639 / project: ${proj}`,
    `- \u0627\u0644\u0648\u0643\u064A\u0644 / agent: ${agent}`,
    ""
  ];
}
function sessionMarkdown(s, proj) {
  const out = [`# ${s.title_ar} / ${s.title_en}`, "", ...head(s.id, s.date, s.start, s.end, proj, s.agent)];
  out.push("## \u0625\u064A\u0647 \u0627\u0644\u0644\u064A \u0627\u062A\u0639\u0645\u0644 / what was done", "");
  const done = Array.isArray(s.done) ? s.done : [];
  if (!done.length) out.push("\u2014");
  for (const x of done) out.push(`- ${x.ar} / ${x.en}${x.link ? ` \u2014 [${x.link.label}](${x.link.url})` : ""}`);
  out.push("", "## \u0627\u0644\u0642\u0631\u0627\u0631\u0627\u062A / decisions", "");
  const dec = Array.isArray(s.decisions) ? s.decisions : [];
  if (!dec.length) out.push("\u2014");
  for (const x of dec) out.push(`- ${x.ar} / ${x.en}${x.link ? ` \u2014 [${x.link.label}](${x.link.url})` : ""}`);
  return stripIsolates(out.join("\n"));
}
function sandboxMarkdown(s, proj) {
  const out = [`# ${s.title_ar} / ${s.title_en}`, "", ...head(s.id, s.date, s.start, s.end, proj, s.agent)];
  out.push(`- \u0627\u0644\u0645\u0644\u0641 / file: ${s.slug || s.id}.md`, "");
  out.push("## \u0625\u064A\u0647 \u0627\u0644\u0644\u064A \u0643\u0627\u0646 \u0645\u0637\u0644\u0648\u0628 / what was required", "", s.required_ar, "", s.required_en, "");
  out.push("## \u0627\u0644\u062E\u0637\u0648\u0627\u062A / steps", "");
  const steps = Array.isArray(s.steps) ? s.steps : [];
  if (!steps.length) out.push("\u2014");
  steps.forEach((x, i) => out.push(`${i + 1}. ${x.ar} / ${x.en}`));
  out.push("", "## \u0627\u0644\u0646\u062A\u064A\u062C\u0629 \u0628\u0627\u0644\u0623\u0631\u0642\u0627\u0645 / result in numbers", "");
  const res = Array.isArray(s.results) ? s.results : [];
  if (!res.length) out.push("\u2014");
  for (const r of res) out.push(`- ${r.label_ar} / ${r.label_en}: ${r.value}`);
  out.push("", "## \u0627\u0644\u0642\u0631\u0627\u0631 / decision", "", s.decision_ar, "", s.decision_en, "");
  out.push(`- \u0627\u0644\u0645\u0635\u062F\u0631 / source: ${s.source_ar || "\u2014"} / ${s.source_en || "\u2014"}`);
  const links = Array.isArray(s.links) ? s.links : [];
  for (const l of links) out.push(`- [${l.label}](${l.url})`);
  return stripIsolates(out.join("\n"));
}

// components/command-center/pages/Sessions.tsx
import { Fragment as Fragment5, jsx as jsx15, jsxs as jsxs15 } from "react/jsx-runtime";
function dayKey(d) {
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
var ACC_BASE = "/command-center";
function sessionUrl(id) {
  return (typeof window === "undefined" ? "" : window.location.origin) + ACC_BASE + "/sessions/" + encodeURIComponent(id);
}
function ItemList({ items, lang, empty, cls }) {
  if (!items.length) return /* @__PURE__ */ jsx15("p", { className: "acc-session-none", children: empty });
  return /* @__PURE__ */ jsx15("ul", { className: cls, children: items.map((x, i) => /* @__PURE__ */ jsxs15("li", { children: [
    /* @__PURE__ */ jsx15("span", { children: lang === "ar" ? x.ar : x.en }),
    x.link ? /* @__PURE__ */ jsxs15(Fragment5, { children: [
      " ",
      /* @__PURE__ */ jsx15("a", { href: x.link.url, target: "_blank", rel: "noreferrer", children: x.link.label })
    ] }) : null
  ] }, i)) });
}
function Sessions({ lang, focusId }) {
  const L = t[lang];
  const d = useData();
  const [range, setRange] = useState14(focusId ? "all" : "today");
  const today = dayKey(/* @__PURE__ */ new Date());
  const weekStart = dayKey(new Date(Date.now() - 6 * 24 * 60 * 60 * 1e3));
  const rows = useMemo7(() => {
    const all = Array.isArray(d.sessions) ? d.sessions : [];
    if (focusId) return all.filter((s) => s.id === focusId);
    const kept = all.filter((s) => range === "all" ? true : range === "today" ? s.date === today : s.date >= weekStart);
    return [...kept].sort((a, b) => (b.date + b.start).localeCompare(a.date + a.start));
  }, [d.sessions, range, today, weekStart, focusId]);
  const decisions = rows.reduce((n, s) => n + (Array.isArray(s.decisions) ? s.decisions.length : 0), 0);
  const works = rows.reduce((n, s) => n + (Array.isArray(s.done) ? s.done.length : 0), 0);
  const projName = (id) => {
    const p = d.projects.find((x) => x.id === id);
    return p ? lang === "ar" ? p.name_ar : p.name_en : id;
  };
  return /* @__PURE__ */ jsxs15("div", { className: "acc-page acc-sessions", children: [
    /* @__PURE__ */ jsxs15("div", { className: "acc-page-head", children: [
      /* @__PURE__ */ jsx15("h1", { className: "acc-h1", children: L.sessionsPage.title }),
      /* @__PURE__ */ jsx15("p", { className: "acc-sub", children: L.sessionsPage.sub })
    ] }),
    /* @__PURE__ */ jsxs15("div", { className: "acc-kpis acc-session-kpis", children: [
      /* @__PURE__ */ jsxs15("div", { className: "acc-card acc-kpi", children: [
        /* @__PURE__ */ jsx15("span", { className: "acc-kpi-num", children: rows.length }),
        /* @__PURE__ */ jsx15("span", { className: "acc-kpi-label", children: L.sessionsPage.count })
      ] }),
      /* @__PURE__ */ jsxs15("div", { className: "acc-card acc-kpi", children: [
        /* @__PURE__ */ jsx15("span", { className: "acc-kpi-num", children: works }),
        /* @__PURE__ */ jsx15("span", { className: "acc-kpi-label", children: L.sessionsPage.workCount })
      ] }),
      /* @__PURE__ */ jsxs15("div", { className: "acc-card acc-kpi acc-kpi-dec", children: [
        /* @__PURE__ */ jsx15("span", { className: "acc-kpi-num", children: decisions }),
        /* @__PURE__ */ jsx15("span", { className: "acc-kpi-label", children: L.sessionsPage.decisionsCount })
      ] })
    ] }),
    focusId ? /* @__PURE__ */ jsxs15("div", { className: "acc-session-bar acc-session-singlebar", children: [
      /* @__PURE__ */ jsxs15(NavLink, { className: "acc-back-link", to: "/sessions", children: [
        "\u2190 ",
        L.sessionsPage.backAll
      ] }),
      /* @__PURE__ */ jsx15("span", { className: "acc-session-singlenote", children: L.sessionsPage.single })
    ] }) : /* @__PURE__ */ jsx15("div", { className: "acc-session-bar", children: ["today", "week", "all"].map((r) => /* @__PURE__ */ jsx15(
      "button",
      {
        type: "button",
        className: "acc-btn" + (range === r ? " acc-btn-active" : ""),
        "aria-pressed": range === r,
        onClick: () => setRange(r),
        children: r === "today" ? L.sessionsPage.today : r === "week" ? L.sessionsPage.week : L.sessionsPage.all
      },
      r
    )) }),
    rows.length === 0 ? /* @__PURE__ */ jsxs15("div", { className: "acc-card acc-empty acc-session-missing", children: [
      /* @__PURE__ */ jsx15("p", { children: focusId ? L.sessionsPage.missing : L.sessionsPage.empty }),
      focusId ? /* @__PURE__ */ jsx15(NavLink, { className: "acc-btn", to: "/sessions", children: L.sessionsPage.backAll }) : null
    ] }) : rows.map((s) => /* @__PURE__ */ jsxs15("article", { className: "acc-card acc-session" + (focusId ? " acc-session-focus" : ""), children: [
      /* @__PURE__ */ jsxs15("header", { className: "acc-session-head", children: [
        /* @__PURE__ */ jsxs15("div", { children: [
          /* @__PURE__ */ jsx15("h2", { className: "acc-session-title", children: lang === "ar" ? s.title_ar : s.title_en }),
          /* @__PURE__ */ jsxs15("div", { className: "acc-session-meta", children: [
            /* @__PURE__ */ jsx15("span", { dir: "ltr", className: "acc-session-id", children: s.id }),
            /* @__PURE__ */ jsx15("time", { dir: "ltr", children: s.date }),
            /* @__PURE__ */ jsx15("span", { dir: "ltr", className: "acc-session-time", children: s.start && s.start !== "\u2014" ? s.start + "\u2013" + s.end : L.monthPage.noTime }),
            /* @__PURE__ */ jsx15("span", { className: "acc-pill-new", children: projName(s.project) }),
            /* @__PURE__ */ jsxs15("span", { children: [
              L.sessionsPage.agent,
              ": ",
              s.agent
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsx15("span", { className: "acc-pill-" + (s.status === "done" ? "new" : "overdue"), children: L.status[s.status] || s.status })
      ] }),
      /* @__PURE__ */ jsxs15("div", { className: "acc-session-grid", children: [
        /* @__PURE__ */ jsxs15("section", { className: "acc-session-col", children: [
          /* @__PURE__ */ jsx15("h3", { className: "acc-session-h", children: L.sessionsPage.done }),
          /* @__PURE__ */ jsx15(ItemList, { items: s.done, lang, empty: L.sessionsPage.none, cls: "acc-session-list" })
        ] }),
        /* @__PURE__ */ jsxs15("section", { className: "acc-session-col acc-session-dec", children: [
          /* @__PURE__ */ jsx15("h3", { className: "acc-session-h", children: L.sessionsPage.decisions }),
          /* @__PURE__ */ jsx15(ItemList, { items: s.decisions, lang, empty: L.sessionsPage.none, cls: "acc-session-list acc-session-dlist" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs15("footer", { className: "acc-session-foot", children: [
        /* @__PURE__ */ jsxs15(NavLink, { className: "acc-back-link acc-session-loglink", to: "/log", onClick: () => setFocusSession(s.id), children: [
          L.copy.toLog,
          " \u2197"
        ] }),
        /* @__PURE__ */ jsx15(CopyBlock, { text: sessionMarkdown(s, projName(s.project)), label: L.copy.label, copied: L.copy.copied, manual: L.copy.manual }),
        /* @__PURE__ */ jsx15(CopyBlock, { text: sessionUrl(s.id), label: L.sessionsPage.link, copied: L.copy.copied, manual: L.copy.manual })
      ] })
    ] }, s.id))
  ] });
}

// components/command-center/pages/DeepLink.tsx
import { jsx as jsx16, jsxs as jsxs16 } from "react/jsx-runtime";
function sessionIdFromPath() {
  const pick = (raw) => {
    try {
      const m = decodeURIComponent(raw).match(/\/sessions\/([^/?#]+)/);
      return m ? m[1] : "";
    } catch {
      return "";
    }
  };
  return typeof location === "undefined" ? "" : pick(location.pathname || "");
}
function DeepLink({ lang }) {
  const id = sessionIdFromPath();
  if (id) return /* @__PURE__ */ jsx16(Sessions, { lang, focusId: id });
  const L = t[lang];
  return /* @__PURE__ */ jsx16("div", { className: "acc-page acc-missing", children: /* @__PURE__ */ jsxs16("div", { className: "acc-card acc-page-missing", children: [
    /* @__PURE__ */ jsx16("h1", { className: "acc-h1", children: L.notFound.title }),
    /* @__PURE__ */ jsx16("p", { className: "acc-sub", children: L.notFound.body }),
    /* @__PURE__ */ jsxs16("div", { className: "acc-missing-links", children: [
      /* @__PURE__ */ jsx16(NavLink, { className: "acc-btn", to: "/", children: L.notFound.home }),
      /* @__PURE__ */ jsx16(NavLink, { className: "acc-btn", to: "/log", children: L.notFound.log }),
      /* @__PURE__ */ jsx16(NavLink, { className: "acc-btn", to: "/sessions", children: L.notFound.sessions })
    ] })
  ] }) });
}

// components/command-center/pages/Sandbox.tsx
import { useState as useState15 } from "react";
import { jsx as jsx17, jsxs as jsxs17 } from "react/jsx-runtime";
function Detail({ s, lang, L, onBack, proj }) {
  return /* @__PURE__ */ jsxs17("div", { className: "acc-page acc-sandbox-detail", children: [
    /* @__PURE__ */ jsxs17("div", { className: "acc-page-head", children: [
      /* @__PURE__ */ jsx17("button", { type: "button", className: "acc-back-link acc-back-btn", onClick: onBack, children: L.sandboxPage.back }),
      /* @__PURE__ */ jsx17("h1", { className: "acc-h1", children: lang === "ar" ? s.title_ar : s.title_en }),
      /* @__PURE__ */ jsxs17("p", { className: "acc-sub", children: [
        L.sandboxPage.single,
        " \xB7 ",
        s.date,
        " \xB7 ",
        s.start,
        "\u2013",
        s.end,
        " \xB7 ",
        L.sandboxPage.agent,
        ": ",
        s.agent
      ] })
    ] }),
    /* @__PURE__ */ jsxs17("article", { className: "acc-card acc-sb-file", children: [
      /* @__PURE__ */ jsxs17("section", { className: "acc-sb-block", children: [
        /* @__PURE__ */ jsx17("h2", { className: "acc-sb-h", children: L.sandboxPage.required }),
        /* @__PURE__ */ jsx17("p", { className: "acc-sb-p", children: lang === "ar" ? s.required_ar : s.required_en })
      ] }),
      /* @__PURE__ */ jsxs17("section", { className: "acc-sb-block", children: [
        /* @__PURE__ */ jsx17("h2", { className: "acc-sb-h", children: L.sandboxPage.steps }),
        /* @__PURE__ */ jsx17("ol", { className: "acc-sb-steps", children: s.steps.map((x, i) => /* @__PURE__ */ jsx17("li", { children: lang === "ar" ? x.ar : x.en }, i)) })
      ] }),
      /* @__PURE__ */ jsxs17("section", { className: "acc-sb-block", children: [
        /* @__PURE__ */ jsx17("h2", { className: "acc-sb-h", children: L.sandboxPage.results }),
        /* @__PURE__ */ jsx17("div", { className: "acc-sb-results", children: s.results.map((r, i) => /* @__PURE__ */ jsxs17("div", { className: "acc-sb-res", children: [
          /* @__PURE__ */ jsx17("span", { className: "acc-sb-res-label", children: lang === "ar" ? r.label_ar : r.label_en }),
          /* @__PURE__ */ jsx17("span", { className: "acc-sb-res-val", dir: "auto", children: r.value })
        ] }, i)) })
      ] }),
      /* @__PURE__ */ jsxs17("section", { className: "acc-sb-block acc-sb-dec", children: [
        /* @__PURE__ */ jsx17("h2", { className: "acc-sb-h", children: L.sandboxPage.decision }),
        /* @__PURE__ */ jsx17("p", { className: "acc-sb-p", children: lang === "ar" ? s.decision_ar : s.decision_en })
      ] }),
      /* @__PURE__ */ jsxs17("footer", { className: "acc-sb-foot", children: [
        s.links && s.links.length ? s.links.map((l, i) => /* @__PURE__ */ jsx17("a", { href: l.url, target: "_blank", rel: "noreferrer", children: l.label }, i)) : null,
        /* @__PURE__ */ jsxs17(NavLink, { className: "acc-back-link acc-session-loglink", to: "/log", onClick: () => setFocusSession(s.id), children: [
          L.copy.toLog,
          " \u2197"
        ] }),
        /* @__PURE__ */ jsxs17("span", { className: "acc-sb-source", children: [
          L.sandboxPage.source,
          ": ",
          lang === "ar" ? s.source_ar || "\u2014" : s.source_en || "\u2014"
        ] })
      ] }),
      /* @__PURE__ */ jsx17(CopyBlock, { text: sandboxMarkdown(s, proj), label: L.copy.copySandbox, copied: L.copy.copied, manual: L.copy.manual })
    ] })
  ] });
}
function Sandbox({ lang }) {
  const L = t[lang];
  const d = useData();
  const rows = Array.isArray(d.sandbox) ? d.sandbox : [];
  const deep = (() => {
    try {
      return new URLSearchParams(location.search).get("s");
    } catch {
      return null;
    }
  })();
  const [open, setOpen] = useState15(deep);
  const one = open ? rows.find((r) => r.id === open) : null;
  if (one) {
    const pr = d.projects.find((x) => x.id === one.project);
    return /* @__PURE__ */ jsx17(Detail, { s: one, lang, L, onBack: () => setOpen(null), proj: pr ? lang === "ar" ? pr.name_ar : pr.name_en : one.project });
  }
  const sorted = [...rows].sort((a, b) => (b.date + b.start).localeCompare(a.date + a.start));
  const projName = (id) => {
    const p = d.projects.find((x) => x.id === id);
    return p ? lang === "ar" ? p.name_ar : p.name_en : id;
  };
  return /* @__PURE__ */ jsxs17("div", { className: "acc-page acc-sandbox", children: [
    /* @__PURE__ */ jsxs17("div", { className: "acc-page-head", children: [
      /* @__PURE__ */ jsx17("h1", { className: "acc-h1", children: L.sandboxPage.title }),
      /* @__PURE__ */ jsx17("p", { className: "acc-sub", children: L.sandboxPage.sub })
    ] }),
    sorted.length === 0 ? /* @__PURE__ */ jsx17("div", { className: "acc-card acc-empty", children: L.sandboxPage.empty }) : /* @__PURE__ */ jsx17("div", { className: "acc-sb-list", children: sorted.map((s) => /* @__PURE__ */ jsxs17("article", { className: "acc-card acc-sb-card", children: [
      /* @__PURE__ */ jsxs17("header", { className: "acc-sb-head", children: [
        /* @__PURE__ */ jsxs17("div", { children: [
          /* @__PURE__ */ jsx17("h2", { className: "acc-sb-title", children: lang === "ar" ? s.title_ar : s.title_en }),
          /* @__PURE__ */ jsxs17("div", { className: "acc-session-meta", children: [
            /* @__PURE__ */ jsx17("time", { dir: "ltr", children: s.date }),
            /* @__PURE__ */ jsxs17("span", { dir: "ltr", children: [
              s.start,
              "\u2013",
              s.end
            ] }),
            /* @__PURE__ */ jsx17("span", { className: "acc-pill-new", children: projName(s.project) }),
            /* @__PURE__ */ jsxs17("span", { children: [
              L.sandboxPage.agent,
              ": ",
              s.agent
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsx17("span", { className: "acc-pill-new", children: L.status[s.status] || s.status })
      ] }),
      /* @__PURE__ */ jsx17("p", { className: "acc-sb-p acc-sb-brief", children: lang === "ar" ? s.required_ar : s.required_en }),
      /* @__PURE__ */ jsx17("div", { className: "acc-sb-mini", children: s.results.slice(0, 3).map((r, i) => /* @__PURE__ */ jsxs17("span", { className: "acc-sb-chip", children: [
        lang === "ar" ? r.label_ar : r.label_en,
        ": ",
        /* @__PURE__ */ jsx17("b", { dir: "auto", children: r.value })
      ] }, i)) }),
      /* @__PURE__ */ jsx17("button", { type: "button", className: "acc-btn acc-sb-open", onClick: () => setOpen(s.id), children: L.sandboxPage.open })
    ] }, s.id)) })
  ] });
}

// components/command-center/pages/Decisions.tsx
import { useMemo as useMemo8, useState as useState16 } from "react";
import { jsx as jsx18, jsxs as jsxs18 } from "react/jsx-runtime";
function fmtDate2(v) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || "");
  return m ? `${m[3]}-${m[2]}-${m[1]}` : v || "\u2014";
}
function Decisions({ lang }) {
  const L = t[lang];
  const d = useData();
  const rows = Array.isArray(d.decisions) ? d.decisions : [];
  const sorted = useMemo8(() => [...rows].sort((a, b) => a.id.localeCompare(b.id)), [rows]);
  const STATES = ["active", "pending", "superseded"];
  const stateOf = (st) => STATES.includes(st) ? st : "superseded";
  const label = (st) => st === "active" ? L.decisionsPage.active : st === "pending" ? L.decisionsPage.pending : L.decisionsPage.superseded;
  const pill = (st) => {
    const k = stateOf(st);
    return { cls: k === "active" ? "acc-pill-new" : k === "pending" ? "acc-pill-pending" : "acc-pill-overdue", text: label(k) };
  };
  const [openId, setOpenId] = useState16("");
  const counts = STATES.map((st) => ({ st, n: sorted.filter((r) => stateOf(r.status) === st).length })).filter((c) => c.n > 0);
  return /* @__PURE__ */ jsxs18("div", { className: "acc-page acc-decisions", children: [
    /* @__PURE__ */ jsxs18("div", { className: "acc-page-head", children: [
      /* @__PURE__ */ jsx18("h1", { className: "acc-h1", children: L.decisionsPage.title }),
      /* @__PURE__ */ jsx18("p", { className: "acc-sub", children: L.decisionsPage.sub })
    ] }),
    /* @__PURE__ */ jsxs18("div", { className: "acc-dec-kpis", children: [
      /* @__PURE__ */ jsxs18("div", { className: "acc-card acc-kpi", children: [
        /* @__PURE__ */ jsx18("span", { className: "acc-kpi-num", children: sorted.length }),
        /* @__PURE__ */ jsx18("span", { className: "acc-kpi-label", children: L.decisionsPage.num })
      ] }),
      counts.map((c) => /* @__PURE__ */ jsxs18("div", { className: "acc-card acc-kpi acc-kpi-" + c.st, children: [
        /* @__PURE__ */ jsx18("span", { className: "acc-kpi-num", children: c.n }),
        /* @__PURE__ */ jsx18("span", { className: "acc-kpi-label", children: label(c.st) })
      ] }, c.st))
    ] }),
    sorted.length === 0 ? /* @__PURE__ */ jsx18("div", { className: "acc-card acc-empty", children: L.decisionsPage.empty }) : /* @__PURE__ */ jsx18("div", { className: "acc-card acc-dec-table", children: /* @__PURE__ */ jsxs18("table", { className: "acc-table acc-decisions", children: [
      /* @__PURE__ */ jsx18("thead", { children: /* @__PURE__ */ jsxs18("tr", { children: [
        /* @__PURE__ */ jsx18("th", { children: L.decisionsPage.num }),
        /* @__PURE__ */ jsx18("th", { children: L.decisionsPage.date }),
        /* @__PURE__ */ jsx18("th", { children: L.decisionsPage.topic }),
        /* @__PURE__ */ jsx18("th", { children: L.decisionsPage.decision }),
        /* @__PURE__ */ jsx18("th", { children: L.decisionsPage.owner }),
        /* @__PURE__ */ jsx18("th", { children: L.decisionsPage.status }),
        /* @__PURE__ */ jsx18("th", { children: L.decisionsPage.session })
      ] }) }),
      /* @__PURE__ */ jsx18("tbody", { children: sorted.map((r) => /* @__PURE__ */ jsxs18("tr", { className: stateOf(r.status) === "superseded" ? "acc-dec-sup" : stateOf(r.status) === "pending" ? "acc-dec-pend" : "", children: [
        /* @__PURE__ */ jsx18("td", { dir: "ltr", children: /* @__PURE__ */ jsx18("code", { children: r.id }) }),
        /* @__PURE__ */ jsx18("td", { dir: "ltr", className: "acc-dec-date", children: fmtDate2(r.date) }),
        /* @__PURE__ */ jsx18("td", { children: lang === "ar" ? r.topic_ar : r.topic_en }),
        /* @__PURE__ */ jsx18("td", { children: lang === "ar" ? r.decision_ar : r.decision_en }),
        /* @__PURE__ */ jsx18("td", { children: r.owner }),
        /* @__PURE__ */ jsx18("td", { children: /* @__PURE__ */ jsx18("span", { className: pill(r.status).cls, children: pill(r.status).text }) }),
        /* @__PURE__ */ jsx18("td", { dir: "ltr", children: r.session || "\u2014" })
      ] }, r.id)) })
    ] }) }),
    sorted.length === 0 ? null : /* @__PURE__ */ jsx18("div", { className: "acc-dec-cards", children: sorted.map((r) => {
      const st = stateOf(r.status);
      const body = lang === "ar" ? r.decision_ar : r.decision_en;
      const long = (body || "").length > 240;
      const open = openId === r.id;
      return /* @__PURE__ */ jsxs18("article", { className: "acc-card acc-deccard" + (st === "superseded" ? " acc-deccard-sup" : st === "pending" ? " acc-deccard-pend" : ""), children: [
        /* @__PURE__ */ jsxs18("div", { className: "acc-deccard-top", children: [
          /* @__PURE__ */ jsx18("code", { dir: "ltr", children: r.id }),
          /* @__PURE__ */ jsx18("span", { dir: "ltr", className: "acc-dec-date", children: fmtDate2(r.date) }),
          /* @__PURE__ */ jsx18("span", { className: pill(r.status).cls, children: pill(r.status).text })
        ] }),
        /* @__PURE__ */ jsx18("div", { className: "acc-deccard-topic", children: lang === "ar" ? r.topic_ar : r.topic_en }),
        /* @__PURE__ */ jsx18("div", { className: "acc-deccard-body" + (long && !open ? " acc-deccard-clamp" : ""), children: body }),
        long ? /* @__PURE__ */ jsx18(
          "button",
          {
            type: "button",
            className: "acc-deccard-more",
            "aria-expanded": open,
            onClick: () => setOpenId(open ? "" : r.id),
            children: open ? L.decisionsPage.less : L.decisionsPage.more
          }
        ) : null,
        /* @__PURE__ */ jsxs18("div", { className: "acc-deccard-foot", children: [
          /* @__PURE__ */ jsx18("span", { children: r.owner }),
          /* @__PURE__ */ jsx18("span", { dir: "ltr", children: r.session || "\u2014" })
        ] })
      ] }, r.id);
    }) })
  ] });
}

// components/command-center/App.tsx
import { jsx as jsx19, jsxs as jsxs19 } from "react/jsx-runtime";
function App() {
  const [langRaw, setLang] = useLocalState("acc-lang.v1", "ar");
  const [themeRaw, setTheme] = useLocalState("acc-theme.v1", "system");
  const [showMore, setShowMore] = useState17(false);
  const lang = langRaw === "en" ? "en" : "ar";
  const urlTheme = (() => {
    try {
      return new URLSearchParams(location.search).get("theme");
    } catch {
      return null;
    }
  })();
  const theme = urlTheme === "light" || urlTheme === "dark" ? urlTheme : themeRaw;
  const themeLabel = theme === "light" ? lang === "ar" ? "\u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u062F\u0627\u0643\u0646" : "Dark mode" : lang === "ar" ? "\u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u0641\u0627\u062A\u062D" : "Light mode";
  const L = t[lang];
  const d = useData();
  return /* @__PURE__ */ jsx19(FileCard, { lang, dir: lang === "ar" ? "rtl" : "ltr", children: /* @__PURE__ */ jsxs19("div", { className: "acc-shell", "data-acc-theme": theme, children: [
    /* @__PURE__ */ jsxs19("header", { className: "acc-header", children: [
      /* @__PURE__ */ jsxs19("div", { children: [
        /* @__PURE__ */ jsx19("h1", { className: "acc-title", children: L.appTitle }),
        /* @__PURE__ */ jsx19("p", { className: "acc-sub", children: L.appSub })
      ] }),
      /* @__PURE__ */ jsxs19("div", { className: "acc-header-side", children: [
        /* @__PURE__ */ jsxs19("span", { className: "acc-sync", children: [
          /* @__PURE__ */ jsx19("span", { className: "acc-live-dot" }),
          L.lastSync,
          ": ",
          /* @__PURE__ */ jsx19("time", { dir: "ltr", children: fmtDate(d.lastSync, lang) })
        ] }),
        /* @__PURE__ */ jsxs19("div", { className: "acc-head-btns", children: [
          /* @__PURE__ */ jsx19(
            "button",
            {
              type: "button",
              className: "acc-lang acc-theme-btn",
              "aria-label": themeLabel,
              title: themeLabel,
              onClick: () => setTheme(theme === "light" ? "dark" : "light"),
              children: theme === "light" ? "\u263E" : "\u2600"
            }
          ),
          /* @__PURE__ */ jsx19("button", { type: "button", className: "acc-lang", onClick: () => setLang(lang === "ar" ? "en" : "ar"), children: L.toggle })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs19("div", { className: "acc-navrow", children: [
      /* @__PURE__ */ jsxs19("nav", { className: "acc-nav acc-nav-all", "aria-label": "dashboard", children: [
        /* @__PURE__ */ jsx19("a", { href: "/", children: lang === "ar" ? "\u0644\u0648\u062D\u0629 \u0644\u0648\u0633\u064A" : "Lucy board" }),
        /* @__PURE__ */ jsx19(NavLink, { to: "/", end: true, children: L.nav.overview }),
        /* @__PURE__ */ jsx19(NavLink, { to: "/projects", children: L.nav.projects }),
        /* @__PURE__ */ jsx19(NavLink, { to: "/tasks", children: L.nav.tasks }),
        /* @__PURE__ */ jsx19(NavLink, { to: "/mindmap", children: L.nav.mindmap }),
        /* @__PURE__ */ jsx19(NavLink, { to: "/videos", children: L.nav.videos }),
        /* @__PURE__ */ jsx19(NavLink, { to: "/rules", children: L.nav.rules }),
        /* @__PURE__ */ jsx19(NavLink, { to: "/constitution", children: L.rulesPage.tabConst }),
        /* @__PURE__ */ jsx19(NavLink, { to: "/assets", children: L.nav.assets }),
        /* @__PURE__ */ jsx19(NavLink, { to: "/sources", children: L.nav.sources }),
        /* @__PURE__ */ jsx19(NavLink, { to: "/log", children: L.nav.month }),
        /* @__PURE__ */ jsx19("button", { type: "button", className: "acc-nav-more-btn", "aria-expanded": showMore, onClick: () => setShowMore((v) => !v), children: showMore ? L.needs.less : L.nav.more }),
        showMore ? /* @__PURE__ */ jsxs19("span", { className: "acc-nav-overflow", children: [
          /* @__PURE__ */ jsx19(NavLink, { to: "/sessions", children: L.nav.sessions }),
          /* @__PURE__ */ jsx19(NavLink, { to: "/sandbox", children: L.nav.sandbox }),
          /* @__PURE__ */ jsx19(NavLink, { to: "/decisions", children: L.nav.decisions })
        ] }) : null
      ] }),
      /* @__PURE__ */ jsx19(GlobalSearch, { lang })
    ] }),
    /* @__PURE__ */ jsxs19("nav", { className: "acc-nav acc-nav-mobile", "aria-label": "dashboard", children: [
      /* @__PURE__ */ jsx19("button", { type: "button", className: "acc-nav-more-btn", onClick: () => setShowMore((v) => !v), children: showMore ? L.needs.less : L.nav.more }),
      /* @__PURE__ */ jsx19("a", { href: "/", children: lang === "ar" ? "\u0644\u0648\u062D\u0629 \u0644\u0648\u0633\u064A" : "Lucy board" }),
      /* @__PURE__ */ jsx19(NavLink, { to: "/", end: true, children: L.nav.overview }),
      /* @__PURE__ */ jsx19(NavLink, { to: "/projects", children: L.nav.projects }),
      /* @__PURE__ */ jsx19(NavLink, { to: "/tasks", children: L.nav.tasks }),
      /* @__PURE__ */ jsx19(NavLink, { to: "/videos", children: L.nav.videos }),
      /* @__PURE__ */ jsx19(NavLink, { to: "/log", children: L.nav.month }),
      showMore ? /* @__PURE__ */ jsxs19("span", { className: "acc-nav-overflow", children: [
        /* @__PURE__ */ jsx19(NavLink, { to: "/mindmap", children: L.nav.mindmap }),
        /* @__PURE__ */ jsx19(NavLink, { to: "/rules", children: L.nav.rules }),
        /* @__PURE__ */ jsx19(NavLink, { to: "/constitution", children: L.rulesPage.tabConst }),
        /* @__PURE__ */ jsx19(NavLink, { to: "/assets", children: L.nav.assets }),
        /* @__PURE__ */ jsx19(NavLink, { to: "/sources", children: L.nav.sources }),
        /* @__PURE__ */ jsx19(NavLink, { to: "/sessions", children: L.nav.sessions }),
        /* @__PURE__ */ jsx19(NavLink, { to: "/sandbox", children: L.nav.sandbox }),
        /* @__PURE__ */ jsx19(NavLink, { to: "/decisions", children: L.nav.decisions })
      ] }) : null
    ] }),
    /* @__PURE__ */ jsx19("main", { children: /* @__PURE__ */ jsxs19(Routes, { children: [
      /* @__PURE__ */ jsx19(Route, { path: "/", element: /* @__PURE__ */ jsx19(PageBoundary, { name: L.nav.overview, title: L.pageError.title, body: L.pageError.body, back: L.pageError.back, children: /* @__PURE__ */ jsx19(Overview, { lang }) }) }),
      /* @__PURE__ */ jsx19(Route, { path: "/projects", element: /* @__PURE__ */ jsx19(PageBoundary, { name: L.nav.projects, title: L.pageError.title, body: L.pageError.body, back: L.pageError.back, children: /* @__PURE__ */ jsx19(Projects, { lang }) }) }),
      /* @__PURE__ */ jsx19(Route, { path: "/tasks", element: /* @__PURE__ */ jsx19(PageBoundary, { name: L.nav.tasks, title: L.pageError.title, body: L.pageError.body, back: L.pageError.back, children: /* @__PURE__ */ jsx19(Tasks, { lang }) }) }),
      /* @__PURE__ */ jsx19(Route, { path: "/mindmap", element: /* @__PURE__ */ jsx19(PageBoundary, { name: L.nav.mindmap, title: L.pageError.title, body: L.pageError.body, back: L.pageError.back, children: /* @__PURE__ */ jsx19(MindMap, { lang }) }) }),
      /* @__PURE__ */ jsx19(Route, { path: "/videos", element: /* @__PURE__ */ jsx19(PageBoundary, { name: L.nav.videos, title: L.pageError.title, body: L.pageError.body, back: L.pageError.back, children: /* @__PURE__ */ jsx19(Videos, { lang }) }) }),
      /* @__PURE__ */ jsx19(Route, { path: "/rules", element: /* @__PURE__ */ jsx19(PageBoundary, { name: L.nav.rules, title: L.pageError.title, body: L.pageError.body, back: L.pageError.back, children: /* @__PURE__ */ jsx19(Rules, { lang }) }) }),
      /* @__PURE__ */ jsx19(Route, { path: "/constitution", element: /* @__PURE__ */ jsx19(ConstitutionBlock, { lang }) }),
      /* @__PURE__ */ jsx19(Route, { path: "/notes", element: /* @__PURE__ */ jsx19(PrivateNote, { lang }) }),
      /* @__PURE__ */ jsx19(Route, { path: "/assets", element: /* @__PURE__ */ jsx19(PageBoundary, { name: L.nav.assets, title: L.pageError.title, body: L.pageError.body, back: L.pageError.back, children: /* @__PURE__ */ jsx19(Assets, { lang }) }) }),
      /* @__PURE__ */ jsx19(Route, { path: "/sources", element: /* @__PURE__ */ jsx19(PageBoundary, { name: L.nav.sources, title: L.pageError.title, body: L.pageError.body, back: L.pageError.back, children: /* @__PURE__ */ jsx19(Sources, { lang }) }) }),
      /* @__PURE__ */ jsx19(Route, { path: "/log", element: /* @__PURE__ */ jsx19(PageBoundary, { name: L.nav.month, title: L.pageError.title, body: L.pageError.body, back: L.pageError.back, children: /* @__PURE__ */ jsx19(MonthLog, { lang }) }) }),
      /* @__PURE__ */ jsx19(Route, { path: "/sessions", element: /* @__PURE__ */ jsx19(PageBoundary, { name: L.nav.sessions, title: L.pageError.title, body: L.pageError.body, back: L.pageError.back, children: /* @__PURE__ */ jsx19(Sessions, { lang }) }) }),
      /* @__PURE__ */ jsx19(Route, { path: "/sessions/:id", element: /* @__PURE__ */ jsx19(PageBoundary, { name: L.nav.sessions, title: L.pageError.title, body: L.pageError.body, back: L.pageError.back, children: /* @__PURE__ */ jsx19(DeepLink, { lang }) }) }),
      /* @__PURE__ */ jsx19(Route, { path: "*", element: /* @__PURE__ */ jsx19(PageBoundary, { name: L.nav.sessions, title: L.pageError.title, body: L.pageError.body, back: L.pageError.back, children: /* @__PURE__ */ jsx19(DeepLink, { lang }) }) }),
      /* @__PURE__ */ jsx19(Route, { path: "/sandbox", element: /* @__PURE__ */ jsx19(PageBoundary, { name: L.nav.sandbox, title: L.pageError.title, body: L.pageError.body, back: L.pageError.back, children: /* @__PURE__ */ jsx19(Sandbox, { lang }) }) }),
      /* @__PURE__ */ jsx19(Route, { path: "/decisions", element: /* @__PURE__ */ jsx19(PageBoundary, { name: L.nav.decisions, title: L.pageError.title, body: L.pageError.body, back: L.pageError.back, children: /* @__PURE__ */ jsx19(Decisions, { lang }) }) })
    ] }) }),
    /* @__PURE__ */ jsx19(Closing, { children: L.closing })
  ] }) });
}

// components/command-center/bundle-temp.tsx
import { Fragment as Fragment6, jsx as jsx20, jsxs as jsxs20 } from "react/jsx-runtime";
var ScopedStyle = () => /* @__PURE__ */ jsx20("style", { children: '.acc-page-frame {\n    --ds-page: #070B14;\n    --ds-raised: #070B14;\n    --ds-ink: #e8eefb;\n    --ds-ink-2: #93a3c0;\n    --ds-hairline: rgba(148, 163, 205, 0.16);\n    --acc-bg: #070B14;\n    --acc-card: rgba(148, 163, 205, 0.07);\n    --acc-card-border: rgba(148, 163, 205, 0.16);\n    --acc-cyan: #22d3ee;\n    --acc-violet: #8b5cf6;\n    --acc-magenta: #e879f9;\n    --acc-green: #34d399;\n    --acc-amber: #fbbf24;\n    --acc-red: #f87171;\n}\n\n.acc-page-frame .acc-shell { display: flex; flex-direction: column; gap: 18px; }\n.acc-page-frame .acc-shell main { min-width: 0; }\n\n.acc-page-frame .acc-header {\n    display: grid; grid-template-columns: minmax(0, 1fr) auto; grid-template-areas: "brand side" "search search";\n    align-items: start; gap: 10px 16px;\n}\n.acc-page-frame .acc-header > div:first-child { grid-area: brand; min-width: 0; }\n.acc-page-frame .acc-header-side { grid-area: side; }\n.acc-page-frame .acc-header > .acc-gsearch { grid-area: search; }\n.acc-page-frame .acc-title {\n    margin: 0; font-size: 30px; font-weight: 700; letter-spacing: -0.02em;\n    background: linear-gradient(90deg, var(--acc-cyan), var(--acc-violet), var(--acc-magenta));\n    -webkit-background-clip: text; background-clip: text; color: transparent;\n}\n.acc-page-frame .acc-sub { margin: 4px 0 0; color: var(--ds-ink-2); font-size: 13px; }\n.acc-page-frame .acc-header-side { display: flex; flex-direction: column; align-items: flex-end; gap: 8px; }\n.acc-page-frame [dir="ltr"] .acc-header-side { align-items: flex-end; }\n.acc-page-frame .acc-sync { font-size: 12px; color: var(--ds-ink-2); display: inline-flex; align-items: center; gap: 6px; }\n.acc-page-frame .acc-live-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--acc-green); box-shadow: 0 0 8px var(--acc-green); animation: acc-pulse 2s infinite; }\n@keyframes acc-pulse { 50% { opacity: 0.4; } }\n.acc-page-frame .acc-lang {\n    border: 1px solid var(--acc-card-border); background: var(--acc-card); color: var(--ds-ink);\n    border-radius: 999px; padding: 6px 16px; font-size: 13px; cursor: pointer; min-height: 36px;\n}\n.acc-page-frame .acc-lang:hover { border-color: var(--acc-cyan); box-shadow: 0 0 12px rgba(34, 211, 238, 0.35); }\n\n.acc-page-frame .acc-nav { display: flex; flex-wrap: wrap; gap: 6px; border-bottom: 1px solid var(--ds-hairline); padding-bottom: 10px; }\n.acc-page-frame .acc-nav a {\n    padding: 8px 14px; border-radius: 999px; color: var(--ds-ink-2); text-decoration: none;\n    font-size: 13px; border: 1px solid transparent; min-height: 44px; display: inline-flex; align-items: center;\n}\n.acc-page-frame .acc-nav a:hover { color: var(--ds-ink); border-color: var(--acc-card-border); }\n.acc-page-frame .acc-nav a[aria-current="page"] {\n    color: #fff; border-color: rgba(34, 211, 238, 0.5);\n    background: linear-gradient(90deg, rgba(34,211,238,0.16), rgba(139,92,246,0.16));\n    box-shadow: 0 0 14px rgba(34, 211, 238, 0.25);\n}\n\n.acc-page-frame .acc-panel, .acc-page-frame .acc-card, .acc-page-frame .acc-kpi {\n    background: var(--acc-card); border: 1px solid var(--acc-card-border);\n    border-radius: 20px; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);\n}\n.acc-page-frame .acc-panel { padding: 18px; }\n.acc-page-frame .acc-card { padding: 16px; transition: border-color .2s, box-shadow .2s, transform .2s; }\n.acc-page-frame .acc-card:hover { border-color: rgba(34, 211, 238, 0.45); box-shadow: 0 0 18px rgba(34, 211, 238, 0.18); transform: translateY(-2px); }\n\n.acc-page-frame .acc-h2 { margin: 0 0 12px; font-size: 18px; font-weight: 600; }\n\n.acc-page-frame .acc-kpis { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }\n@media (min-width: 768px) { .acc-page-frame .acc-kpis { grid-template-columns: repeat(4, 1fr); } }\n.acc-page-frame .acc-kpi { padding: 18px; display: flex; flex-direction: column; gap: 4px; position: relative; overflow: hidden; }\n.acc-page-frame .acc-kpi::before { content: ""; position: absolute; inset-inline-start: 0; top: 0; bottom: 0; width: 3px; }\n.acc-page-frame .acc-kpi-cyan::before { background: var(--acc-cyan); box-shadow: 0 0 12px var(--acc-cyan); }\n.acc-page-frame .acc-kpi-violet::before { background: var(--acc-violet); box-shadow: 0 0 12px var(--acc-violet); }\n.acc-page-frame .acc-kpi-green::before { background: var(--acc-green); box-shadow: 0 0 12px var(--acc-green); }\n.acc-page-frame .acc-kpi-magenta::before { background: var(--acc-magenta); box-shadow: 0 0 12px var(--acc-magenta); }\n.acc-page-frame .acc-count { font-size: 30px; font-weight: 700; font-variant-numeric: tabular-nums; }\n.acc-page-frame .acc-kpi-label { font-size: 12px; color: var(--ds-ink-2); }\n\n.acc-page-frame .acc-pill { display: inline-flex; align-items: center; border-radius: 999px; padding: 2px 10px; font-size: 11px; font-weight: 600; white-space: nowrap; }\n.acc-page-frame .acc-pill-done { color: var(--acc-green); background: rgba(52, 211, 153, 0.12); border: 1px solid rgba(52, 211, 153, 0.35); }\n.acc-page-frame .acc-pill-in_progress { color: var(--acc-cyan); background: rgba(34, 211, 238, 0.1); border: 1px solid rgba(34, 211, 238, 0.35); }\n.acc-page-frame .acc-pill-waiting { color: var(--acc-amber); background: rgba(251, 191, 36, 0.1); border: 1px solid rgba(251, 191, 36, 0.35); }\n.acc-page-frame .acc-pill-deferred { color: var(--ds-ink-2); background: rgba(148, 163, 184, 0.1); border: 1px dashed rgba(148, 163, 184, 0.45); }\n.acc-page-frame .acc-pill-blocked { color: var(--acc-red); background: rgba(248, 113, 113, 0.1); border: 1px solid rgba(248, 113, 113, 0.35); }\n\n.acc-page-frame .acc-timeline { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; }\n.acc-page-frame .acc-timeline li { display: flex; gap: 12px; padding: 10px 0; border-bottom: 1px solid var(--ds-hairline); }\n.acc-page-frame .acc-timeline li:last-child { border-bottom: 0; }\n.acc-page-frame .acc-tl-icon { flex: none; width: 34px; height: 34px; border-radius: 12px; display: inline-flex; align-items: center; justify-content: center; }\n.acc-page-frame .acc-tl-body { flex: 1; min-width: 0; }\n.acc-page-frame .acc-tl-text { font-size: 14px; line-height: 1.5; }\n.acc-page-frame .acc-tl-meta { display: flex; align-items: center; gap: 10px; margin-top: 4px; font-size: 12px; color: var(--ds-ink-2); flex-wrap: wrap; }\n.acc-page-frame .acc-icon { display: block; }\n.acc-page-frame .acc-notes { font-size: 12px; color: var(--ds-ink-2); margin: 4px 0 0; }\n.acc-page-frame .acc-link { color: var(--acc-cyan); font-size: 13px; text-decoration: none; }\n.acc-page-frame .acc-link:hover { text-decoration: underline; }\n\n.acc-page-frame .acc-empty { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 32px 12px; color: var(--ds-ink-2); text-align: center; }\n.acc-page-frame .acc-empty p { margin: 0; font-size: 14px; }\n\n.acc-page-frame .acc-grid { display: grid; grid-template-columns: 1fr; gap: 12px; }\n@media (min-width: 768px) { .acc-page-frame .acc-grid { grid-template-columns: repeat(2, 1fr); } }\n.acc-page-frame .acc-proj { text-align: start; cursor: pointer; font: inherit; color: inherit; width: 100%; }\n.acc-page-frame .acc-proj-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; }\n.acc-page-frame .acc-proj-head h2 { margin: 0; font-size: 16px; }\n.acc-page-frame .acc-bar { height: 8px; border-radius: 999px; background: rgba(148, 163, 205, 0.15); margin: 12px 0 6px; overflow: hidden; }\n.acc-page-frame .acc-bar span { display: block; height: 100%; border-radius: 999px; background: linear-gradient(90deg, var(--acc-cyan), var(--acc-violet)); box-shadow: 0 0 10px rgba(34, 211, 238, 0.5); transition: width .6s ease; }\n.acc-page-frame .acc-proj-meta { display: flex; justify-content: space-between; font-size: 12px; color: var(--ds-ink-2); }\n.acc-page-frame .acc-proj-pct { color: var(--acc-cyan); font-weight: 700; }\n.acc-page-frame .acc-proj-next { font-size: 13px; color: var(--ds-ink-2); margin: 8px 0 0; }\n.acc-page-frame .acc-proj-calc { font-size: 11px; color: var(--ds-ink-2); opacity: .8; margin: 6px 0 0; }\n.acc-page-frame .acc-rule-note { font-size: 12px; color: var(--ds-ink-2); background: rgba(148, 163, 184, 0.08); border: 1px dashed rgba(148, 163, 184, 0.35); border-radius: 10px; padding: 8px 12px; margin: 0 0 14px; }\n\n.acc-page-frame .acc-drawer-veil { position: fixed; inset: 0; background: rgba(3, 6, 12, 0.7); z-index: 40; display: flex; justify-content: flex-end; }\n.acc-page-frame .acc-drawer {\n    width: min(440px, 92vw); height: 100%; overflow-y: auto; background: #0b1220;\n    border-inline-start: 1px solid var(--acc-card-border); padding: 20px; animation: acc-slide .25s ease;\n}\n.acc-page-frame [dir="ltr"] .acc-drawer { animation-name: acc-slide-l; }\n@keyframes acc-slide { from { transform: translateX(-40px); opacity: 0; } }\n@keyframes acc-slide-l { from { transform: translateX(40px); opacity: 0; } }\n.acc-page-frame .acc-drawer-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; }\n.acc-page-frame .acc-drawer-head h2 { margin: 0; font-size: 17px; }\n.acc-page-frame .acc-close { border: 1px solid var(--acc-card-border); background: var(--acc-card); color: var(--ds-ink); border-radius: 10px; width: 36px; height: 36px; cursor: pointer; font-size: 14px; }\n.acc-page-frame .acc-drawer-goal { font-size: 13px; color: var(--ds-ink-2); }\n.acc-page-frame .acc-drawer h4 { margin: 18px 0 8px; font-size: 14px; color: var(--ds-ink-2); }\n.acc-page-frame .acc-drawer-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 12px; }\n.acc-page-frame .acc-drawer-list li { border: 1px solid var(--ds-hairline); border-radius: 14px; padding: 12px; }\n\n.acc-page-frame .acc-mind-bar { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }\n.acc-page-frame .acc-select {\n    background: #0b1220; color: var(--ds-ink); border: 1px solid var(--acc-card-border);\n    border-radius: 12px; padding: 8px 12px; font-size: 13px; min-height: 40px; max-width: 100%;\n}\n.acc-page-frame .acc-mind-tools { display: flex; gap: 6px; }\n.acc-page-frame .acc-mind-tools button {\n    border: 1px solid var(--acc-card-border); background: var(--acc-card); color: var(--ds-ink);\n    border-radius: 10px; min-width: 40px; height: 40px; padding: 0 12px; cursor: pointer; font-size: 15px;\n}\n.acc-page-frame .acc-hint { font-size: 12px; color: var(--ds-ink-2); margin: 8px 0; }\n.acc-page-frame .acc-mind { border: 1px solid var(--acc-card-border); border-radius: 20px; overflow: hidden; background: radial-gradient(ellipse at 30% 20%, rgba(139, 92, 246, 0.08), transparent 60%), #05080f; }\n/* Desktop keeps the canvas to one screen and puts the detail card beside it,\n   so clicking a node shows its details without scrolling. Pan inside the box\n   to reach the rest of the map. */\n.acc-page-frame .acc-mind-side { display: block; position: relative; }\n@media (min-width: 900px) {\n    .acc-page-frame .acc-mind-side--open .acc-detail {\n        position: absolute; top: 12px; inset-inline-start: 12px; z-index: 4;\n        width: min(340px, calc(100% - 24px)); margin-top: 0;\n        background: rgba(9, 14, 26, 0.94); backdrop-filter: blur(14px);\n        box-shadow: 0 20px 48px rgba(0, 0, 0, 0.55);\n    }\n}\n.acc-page-frame .acc-edge { fill: none; stroke: rgba(148, 163, 205, 0.35); stroke-width: 1.5; }\n.acc-page-frame .acc-node rect { fill: rgba(148, 163, 205, 0.1); stroke: rgba(148, 163, 205, 0.35); stroke-width: 1; }\n.acc-page-frame .acc-node { cursor: pointer; }\n.acc-page-frame .acc-node:hover rect { stroke: var(--acc-cyan); filter: drop-shadow(0 0 6px rgba(34, 211, 238, 0.6)); }\n.acc-page-frame .acc-node-root rect { fill: rgba(139, 92, 246, 0.18); stroke: var(--acc-violet); }\n.acc-page-frame .acc-node-st-done rect { stroke: rgba(52, 211, 153, 0.6); }\n.acc-page-frame .acc-node-st-in_progress rect { stroke: rgba(34, 211, 238, 0.6); }\n.acc-page-frame .acc-node-st-waiting rect { stroke: rgba(251, 191, 36, 0.6); }\n.acc-page-frame .acc-node-st-blocked rect { stroke: rgba(248, 113, 113, 0.7); }\n.acc-page-frame .acc-node-label { fill: #e8eefb; font-size: 12.5px; font-weight: 600; }\n.acc-page-frame .acc-node-kind { fill: #93a3c0; font-size: 10.5px; }\n.acc-page-frame .acc-node-kind2 { font-size: 12px; color: var(--ds-ink-2); }\n.acc-page-frame .acc-collapse circle { fill: #0b1220; stroke: var(--acc-cyan); }\n.acc-page-frame .acc-collapse text { fill: var(--acc-cyan); font-size: 13px; font-weight: 700; }\n.acc-page-frame .acc-detail { margin-top: 12px; scroll-margin-block: 16px; border: 1px solid var(--acc-card-border); border-radius: 20px; padding: 16px; background: var(--acc-card); }\n\n.acc-page-frame .acc-mind-tree { border: 1px solid var(--acc-card-border); border-radius: 20px; padding: 8px; background: radial-gradient(ellipse at 30% 20%, rgba(139, 92, 246, 0.08), transparent 60%), #05080f; }\n.acc-page-frame .acc-tree { list-style: none; margin: 0; padding: 0; }\n.acc-page-frame .acc-tree-item { min-width: 0; }\n.acc-page-frame .acc-tree-row { display: flex; align-items: center; gap: 8px; padding: 9px 10px; border-radius: 12px; border: 1px solid transparent; cursor: pointer; font-size: 13px; line-height: 1.4; }\n.acc-page-frame .acc-tree-row:hover, .acc-page-frame .acc-tree-row:focus-visible { background: rgba(148, 163, 205, 0.08); border-color: var(--acc-card-border); outline: none; }\n.acc-page-frame .acc-tree-label { flex: 1; min-width: 0; overflow-wrap: anywhere; }\n.acc-page-frame .acc-tree-toggle { flex: none; width: 28px; height: 28px; border-radius: 9px; border: 1px solid rgba(34, 211, 238, 0.45); background: #0b1220; color: var(--acc-cyan); font-size: 15px; line-height: 1; cursor: pointer; padding: 0; }\n.acc-page-frame .acc-dot { flex: none; width: 8px; height: 8px; border-radius: 50%; background: var(--ds-ink-2); }\n.acc-page-frame .acc-dot-done { background: var(--acc-green); box-shadow: 0 0 8px rgba(52, 211, 153, 0.7); }\n.acc-page-frame .acc-dot-in_progress { background: var(--acc-cyan); box-shadow: 0 0 8px rgba(34, 211, 238, 0.7); }\n.acc-page-frame .acc-dot-waiting { background: var(--acc-amber); }\n.acc-page-frame .acc-dot-blocked { background: var(--acc-red); }\n.acc-page-frame .acc-log-cards { display: none; }\n.acc-page-frame .acc-lcard { border: 1px solid var(--acc-card-border); background: var(--acc-card); border-radius: 16px; padding: 12px; }\n.acc-page-frame .acc-lcard-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: 12px; color: var(--ds-ink-2); }\n.acc-page-frame .acc-lcard-meta { font-size: 12px; color: var(--ds-ink-2); margin-top: 6px; }\n.acc-page-frame .acc-lcard-links { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 6px; }\n@media (max-width: 640px) {\n    .acc-page-frame .acc-table-wrap { display: none; }\n    .acc-page-frame .acc-log-cards { display: flex; flex-direction: column; gap: 10px; }\n    .acc-page-frame .acc-log-bar { align-items: stretch; }\n    .acc-page-frame .acc-log-bar .acc-btn { width: 100%; }\n}\n\n.acc-page-frame .acc-kanban { display: flex; gap: 10px; overflow: auto; padding-bottom: 10px; }\n.acc-page-frame .acc-col { flex: 0 0 240px; max-width: 78vw; scroll-snap-align: start; background: rgba(148, 163, 205, 0.05); border: 1px solid var(--ds-hairline); border-radius: 16px; padding: 10px; min-height: 120px; }\n.acc-page-frame .acc-col-title { margin: 0 0 10px; font-size: 13px; color: var(--ds-ink-2); display: flex; justify-content: space-between; }\n.acc-page-frame .acc-col-title span { color: var(--acc-cyan); }\n.acc-page-frame .acc-col-empty { font-size: 12px; color: var(--ds-ink-2); padding: 8px 4px; opacity: 0.7; }\n.acc-page-frame .acc-vcard { background: var(--acc-card); border: 1px solid var(--acc-card-border); border-radius: 14px; padding: 10px; margin-bottom: 8px; font-size: 13px; }\n.acc-page-frame .acc-vcard:hover { border-color: rgba(139, 92, 246, 0.5); box-shadow: 0 0 12px rgba(139, 92, 246, 0.25); }\n.acc-page-frame .acc-vcard p { margin: 6px 0; line-height: 1.4; }\n.acc-page-frame .acc-vcard-head { display: flex; justify-content: space-between; align-items: center; }\n.acc-page-frame .acc-vcard-head b { color: var(--acc-violet); }\n.acc-page-frame .acc-badge { font-size: 10px; border-radius: 999px; padding: 1px 8px; }\n.acc-page-frame .acc-badge-ok { color: var(--acc-green); border: 1px solid rgba(52, 211, 153, 0.4); }\n.acc-page-frame .acc-badge-none { color: var(--ds-ink-2); }\n.acc-page-frame .acc-vcard-meta { display: flex; justify-content: space-between; font-size: 11px; color: var(--ds-ink-2); }\n.acc-page-frame .acc-chan { color: var(--acc-magenta); }\n\n.acc-page-frame .acc-rules { list-style: none; margin: 14px 0 0; padding: 0; display: flex; flex-direction: column; gap: 10px; }\n.acc-page-frame .acc-rules li { display: flex; gap: 12px; align-items: flex-start; }\n.acc-page-frame .acc-rule-n {\n    flex: none; width: 30px; height: 30px; border-radius: 10px; display: inline-flex; align-items: center; justify-content: center;\n    background: linear-gradient(135deg, rgba(34,211,238,0.25), rgba(139,92,246,0.25)); color: #fff; font-weight: 700; font-size: 13px;\n}\n\n.acc-page-frame .acc-log-bar { display: flex; gap: 10px; flex-wrap: wrap; align-items: flex-end; margin-bottom: 12px; }\n.acc-page-frame .acc-btn {\n    border: 1px solid rgba(34, 211, 238, 0.5); background: linear-gradient(90deg, rgba(34,211,238,0.18), rgba(139,92,246,0.18));\n    color: #fff; border-radius: 12px; padding: 8px 16px; min-height: 40px; cursor: pointer; font-size: 13px;\n}\n.acc-page-frame .acc-btn:hover { box-shadow: 0 0 14px rgba(34, 211, 238, 0.35); }\n.acc-page-frame .acc-table-wrap { overflow-x: auto; }\n.acc-page-frame .acc-table { width: 100%; border-collapse: collapse; font-size: 13px; min-width: 760px; }\n.acc-page-frame .acc-table th { text-align: start; color: var(--ds-ink-2); font-size: 12px; font-weight: 600; padding: 8px; border-bottom: 1px solid var(--ds-hairline); }\n.acc-page-frame .acc-table td { padding: 10px 8px; border-bottom: 1px solid var(--ds-hairline); vertical-align: top; }\n.acc-page-frame .acc-table tr:hover td { background: rgba(148, 163, 205, 0.05); }\n.acc-page-frame .acc-notes-cell { color: var(--ds-ink-2); max-width: 260px; }\n.acc-page-frame .acc-csv { position: fixed; inset: auto; top: 8%; left: 50%; transform: translateX(-50%); width: min(680px, 92vw); background: #0b1220; border: 1px solid var(--acc-card-border); border-radius: 20px; padding: 20px; z-index: 50; }\n.acc-page-frame .acc-csv-text { width: 100%; box-sizing: border-box; background: #05080f; color: var(--ds-ink); border: 1px solid var(--ds-hairline); border-radius: 12px; padding: 10px; font-family: monospace; font-size: 11px; margin: 8px 0 12px; }\n\n.acc-page-frame .acc-search { display: flex; flex-direction: column; gap: 6px; flex: 1 1 220px; min-width: 0; }\n.acc-page-frame .acc-search-label { font-size: 12px; color: var(--ds-ink-2); }\n.acc-page-frame .acc-input {\n    width: 100%; box-sizing: border-box; background: #0b1220; color: var(--ds-ink);\n    border: 1px solid var(--acc-card-border); border-radius: 12px; padding: 10px 12px;\n    font: inherit; font-size: 13px; min-height: 40px;\n}\n.acc-page-frame .acc-input::placeholder { color: rgba(147, 163, 192, 0.7); }\n.acc-page-frame .acc-input:focus { outline: none; border-color: rgba(34, 211, 238, 0.6); box-shadow: 0 0 12px rgba(34, 211, 238, 0.2); }\n\n.acc-page-frame .acc-mind-narrow, .acc-page-frame .acc-hint-narrow { display: none; }\n@media (max-width: 699px) {\n    .acc-page-frame .acc-mind-wide, .acc-page-frame .acc-hint-wide, .acc-page-frame .acc-mind-tools { display: none; }\n    .acc-page-frame .acc-mind-narrow { display: block; }\n    .acc-page-frame .acc-hint-narrow { display: block; }\n}\n\n@media (max-width: 700px) {\n    .acc-page-frame .acc-kanban { flex-direction: column; overflow-x: visible; }\n    .acc-page-frame .acc-col { flex: 1 1 auto; width: 100%; max-width: none; }\n}\n\n.acc-page-frame .acc-tree-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }\n.acc-page-frame .acc-tree-sub { font-size: 11.5px; color: var(--ds-ink-2); }\n.acc-page-frame .acc-kanban { align-items: stretch; max-height: 560px; }\n.acc-page-frame .acc-col { overflow-y: auto; }\n@media (max-width: 700px) {\n    .acc-page-frame .acc-kanban { max-height: none; }\n    .acc-page-frame .acc-col { overflow: visible; }\n}\n\n.acc-page-frame .acc-sr { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }\n.acc-page-frame .acc-table td time, .acc-page-frame .acc-table td .acc-pill { white-space: nowrap; }\n.acc-page-frame .acc-search { position: relative; }\n\n/* Assets page: one card per repo, doc, account, file or knowledge item. */\n.acc-page-frame .acc-assets-bar { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; }\n.acc-page-frame .acc-assets-bar .acc-search { flex: 1 1 260px; }\n.acc-page-frame .acc-assets { list-style: none; margin: 8px 0 0; padding: 0; display: grid; gap: 12px; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); }\n.acc-page-frame .acc-asset { display: flex; flex-direction: column; gap: 8px; }\n.acc-page-frame .acc-asset-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; }\n.acc-page-frame .acc-asset-name { font-size: 14px; margin: 0; line-height: 1.45; word-break: break-word; }\n.acc-page-frame .acc-kind { font-size: 11px; padding: 3px 9px; border-radius: 999px; border: 1px solid var(--acc-card-border); color: var(--ds-ink-2); white-space: nowrap; }\n.acc-page-frame .acc-kind-repo { color: #22d3ee; border-color: rgba(34, 211, 238, 0.45); }\n.acc-page-frame .acc-kind-doc { color: #a78bfa; border-color: rgba(167, 139, 250, 0.45); }\n.acc-page-frame .acc-kind-account { color: #f0abfc; border-color: rgba(240, 171, 252, 0.45); }\n.acc-page-frame .acc-kind-site { color: #34d399; border-color: rgba(52, 211, 153, 0.45); }\n.acc-page-frame .acc-kind-file { color: #fbbf24; border-color: rgba(251, 191, 36, 0.45); }\n.acc-page-frame .acc-kind-knowledge { color: #93c5fd; border-color: rgba(147, 197, 253, 0.45); }\n.acc-page-frame .acc-asset .acc-link { font-size: 12px; word-break: break-all; }\n\n.acc-page-frame .acc-reply { margin-top: 10px; display: grid; gap: 8px; }\n.acc-page-frame .acc-reply-box { width: 100%; min-height: 52px; resize: vertical; font: inherit; box-sizing: border-box; }\n.acc-page-frame .acc-reply-row { display: flex; gap: 8px; flex-wrap: wrap; }\n.acc-page-frame .acc-btn { display: inline-flex; align-items: center; border-radius: 999px; padding: 6px 14px; font-size: 13px; font-weight: 600; color: var(--acc-cyan); border: 1px solid rgba(34, 211, 238, 0.4); background: rgba(34, 211, 238, 0.08); text-decoration: none; }\n.acc-page-frame .acc-btn:hover { background: rgba(34, 211, 238, 0.18); }\n.acc-page-frame .acc-btn-go { color: var(--acc-green); border-color: rgba(52, 211, 153, 0.45); background: rgba(52, 211, 153, 0.1); }\n.acc-page-frame .acc-btn-off { opacity: .45; cursor: not-allowed; border-style: dashed; }\n.acc-page-frame .acc-task-list { list-style: none; margin: 14px 0 0; padding: 0; display: grid; gap: 12px; }\n.acc-page-frame .acc-task { border: 1px solid var(--acc-card-border); border-radius: 16px; padding: 14px; background: var(--acc-card); }\n\n.acc-page-frame .acc-pill-overdue { color: var(--acc-red); background: rgba(248, 113, 113, 0.14); border: 1px solid rgba(248, 113, 113, 0.5); }\n.acc-page-frame .acc-due { font-size: 12px; color: var(--ds-ink-2); white-space: nowrap; }\n\n.acc-page-frame .acc-needs { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 12px; }\n.acc-page-frame .acc-need-card { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 14px 10px; border-radius: 16px; border: 1px solid var(--acc-card-border); background: var(--acc-card); text-decoration: none; color: inherit; font-size: 22px; font-weight: 700; }\n.acc-page-frame .acc-need-card .acc-kpi-label { font-size: 12px; font-weight: 500; }\n.acc-page-frame .acc-need-blocked { border-color: rgba(248, 113, 113, 0.5); color: var(--acc-red); }\n.acc-page-frame .acc-need-waiting { border-color: rgba(251, 191, 36, 0.5); color: var(--acc-amber); }\n.acc-page-frame .acc-need-overdue { border-color: rgba(248, 113, 113, 0.6); color: var(--acc-red); }\n.acc-page-frame .acc-need-zero { opacity: .55; color: var(--ds-ink-2); }\n.acc-page-frame .acc-need-stale { font-size: 14px; font-weight: 600; }\n.acc-page-frame a.acc-kpi { text-decoration: none; color: inherit; }\n.acc-page-frame a.acc-kpi:hover { border-color: rgba(34, 211, 238, 0.5); }\n.acc-page-frame .acc-more { margin-top: 12px; cursor: pointer; font: inherit; }\n.acc-page-frame .acc-more-wrap { display: flex; justify-content: center; padding: 4px 0 6px; }\n.acc-page-frame .acc-tabs { display: flex; flex-wrap: wrap; gap: 8px; margin: 10px 0 6px; }\n\n.acc-page-frame .acc-fresh { font-size: .72rem; color: rgba(235,240,255,.55); margin: 0 0 .6rem; display: flex; gap: .45rem; align-items: center; }\n.acc-page-frame .acc-fresh-stale { color: #f2b04a; }\n.acc-page-frame .acc-fresh-pill { font-size: .65rem; padding: .05rem .45rem; border-radius: 999px; }\n.acc-page-frame .acc-new-since { font-size: .72rem; color: rgba(235,240,255,.55); font-weight: 400; }\n.acc-page-frame .acc-pill-new { font-size: .65rem; padding: .05rem .45rem; border-radius: 999px; color: #4ade80; background: rgba(74,222,128,.12); border: 1px solid rgba(74,222,128,.45); }\n\n.acc-page-frame .acc-sources { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: .8rem; margin-top: .6rem; }\n.acc-page-frame .acc-source-head { display: flex; justify-content: space-between; align-items: center; gap: .5rem; margin-bottom: .45rem; }\n.acc-page-frame .acc-source-meta { display: flex; flex-direction: column; gap: .2rem; font-size: .75rem; color: rgba(235,240,255,.6); }\n\n.acc-page-frame .acc-nostore { margin: -.2rem 0 .5rem; font-size: .68rem; color: #f2b04a; }\n\n.acc-page-frame .acc-nav-mobile { display: none; }\n@media (max-width: 720px) {\n    .acc-page-frame .acc-nav-all { display: none; }\n    .acc-page-frame .acc-navrow { flex-wrap: nowrap; }\n    .acc-page-frame .acc-gsearch-pop { width: min(420px, 92vw); inset-inline-start: 0; inset-inline-end: auto; }\n    .acc-page-frame .acc-nav-mobile { max-width: 100%; }\n    .acc-page-frame .acc-nav-mobile { display: flex; flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; gap: 6px; border-bottom: 1px solid var(--ds-hairline); padding-bottom: 10px; }\n    .acc-page-frame .acc-nav-mobile a, .acc-page-frame .acc-nav-more-btn { padding: 8px 12px; font-size: 12px; min-height: 44px; white-space: nowrap; border-radius: 999px; display: inline-flex; align-items: center; }\n    .acc-page-frame .acc-nav-more-btn { background: none; border: 1px solid var(--acc-card-border, rgba(235,240,255,.2)); color: var(--ds-ink-2); cursor: pointer; }\n    .acc-page-frame .acc-nav-overflow { display: inline-flex; gap: 6px; }\n    .acc-page-frame .acc-shell main { padding-bottom: 70px; }\n}\n@media (max-width: 430px) {\n    .acc-page-frame .acc-nav-mobile { gap: 4px; }\n    .acc-page-frame .acc-nav-mobile a, .acc-page-frame .acc-nav-more-btn { padding: 8px 9px; font-size: 11.5px; }\n    .acc-page-frame .acc-gsearch-pop { width: min(340px, calc(100vw - 24px)); }\n}\n\n.acc-page-frame .acc-proj-badges { display: inline-flex; gap: .35rem; align-items: center; }\n\n.acc-page-frame .acc-day { font-size: .85rem; margin: .9rem 0 .4rem; color: rgba(235,240,255,.75); }\n.acc-page-frame .acc-btn-active { border-color: rgba(96,165,250,.7) !important; color: #60a5fa !important; }\n\n.acc-page-frame .acc-day-row td { font-weight: 600; color: rgba(235,240,255,.75); padding-top: 14px; border-bottom: none; font-size: .8rem; }\n\n/* mind map search highlights */\n.acc-page-frame .acc-mind-search { flex: 1; min-width: 140px; }\n.acc-page-frame .acc-node--hit rect { stroke: #ffd166; stroke-width: 2.5px; filter: drop-shadow(0 0 6px rgba(255,209,102,.55)); }\n.acc-page-frame .acc-tree-main--hit .acc-tree-label { background: rgba(255,209,102,.18); border-radius: 6px; padding: 0 6px; box-shadow: inset 0 0 0 1px rgba(255,209,102,.6); }\n\n/* per-page error boundary */\n.acc-page-frame .acc-page-error { border: 1px solid rgba(248,113,113,.5); background: rgba(248,113,113,.08); border-radius: 16px; padding: 24px; margin: 18px 0; }\n.acc-page-frame .acc-page-error h2 { margin: 0 0 8px; color: #fca5a5; font-size: 20px; }\n.acc-page-frame .acc-page-error p { margin: 0 0 10px; color: var(--ds-ink-2); }\n.acc-page-frame .acc-page-error pre { white-space: pre-wrap; word-break: break-word; font-size: 12px; color: #94a3b8; background: rgba(0,0,0,.3); padding: 10px; border-radius: 10px; }\n.acc-page-frame .acc-page-error-back { display: inline-block; margin-top: 6px; padding: 9px 16px; border-radius: 10px; border: 1px solid rgba(148,163,184,.45); color: var(--ds-ink); text-decoration: none; font-size: 14px; }\n.acc-page-frame .acc-page-error-back:hover { border-color: rgba(34,211,238,.7); }\n\n/* rule tags */\n.acc-page-frame .acc-tagbar { display: flex; flex-wrap: wrap; gap: 8px; margin: 12px 0 4px; }\n.acc-page-frame .acc-tag { display: inline-flex; align-items: center; gap: 6px; min-height: 34px; padding: 6px 12px; border-radius: 999px; border: 1px solid rgba(148,163,184,.35); background: rgba(148,163,184,.08); color: var(--ds-ink-2); font: inherit; font-size: 13px; cursor: pointer; }\n.acc-page-frame .acc-tag:hover { border-color: rgba(34,211,238,.5); color: var(--ds-ink); }\n.acc-page-frame .acc-tag--on { border-color: rgba(34,211,238,.75); background: rgba(34,211,238,.16); color: var(--ds-ink); }\n.acc-page-frame .acc-tag-n { font-size: 11px; opacity: .75; }\n.acc-page-frame .acc-tagrow { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }\n.acc-page-frame .acc-tag--chip { min-height: 26px; padding: 2px 10px; font-size: 12px; }\n\n/* release gate card */\n.acc-page-frame .acc-gate { margin-bottom: 14px; border-color: rgba(34,211,238,.28); }\n.acc-page-frame .acc-gate code { font-size: 12px; color: var(--ds-ink); background: rgba(148,163,184,.14); padding: 1px 6px; border-radius: 6px; }\n\n.acc-page-frame .acc-st-pill { margin-inline-start: 6px; }\n\n/* global search */\n.acc-page-frame .acc-navrow { display: flex; align-items: center; gap: 12px; }\n.acc-page-frame .acc-navrow > .acc-nav { flex: 1 1 auto; min-width: 0; }\n.acc-page-frame .acc-gsearch { position: relative; flex: 0 0 auto; align-self: flex-end; }\n.acc-page-frame .acc-gsearch-btn { width: 44px; height: 44px; border-radius: 999px; border: 1px solid var(--acc-card-border); background: var(--acc-card); color: var(--ds-ink-2); font-size: 18px; cursor: pointer; }\n.acc-page-frame .acc-gsearch-btn:hover, .acc-page-frame .acc-gsearch-btn--on { color: var(--ds-ink); border-color: var(--acc-cyan); }\n.acc-page-frame .acc-gsearch-pop { position: absolute; inset-inline-end: 0; top: calc(100% + 6px); z-index: 50; width: min(420px, 88vw); background: var(--ds-page, #0b1120); border: 1px solid var(--acc-card-border); border-radius: 14px; padding: 8px; box-shadow: 0 18px 40px rgba(0,0,0,.5); }\n.acc-page-frame .acc-gsearch-input { width: 100%; min-height: 40px; }\n.acc-page-frame .acc-gsearch-panel { position: static; width: 100%; background: none; border: 0; box-shadow: none; padding: 6px 2px 2px; }\n.acc-page-frame .acc-gsearch-hit { text-decoration: none; display: grid; grid-template-columns: auto 1fr auto; gap: 8px; align-items: center; width: 100%; text-align: start; background: none; border: 0; color: var(--ds-ink); font: inherit; font-size: 13px; padding: 8px; border-radius: 9px; cursor: pointer; }\n.acc-page-frame .acc-gsearch-hit:hover, .acc-page-frame .acc-gsearch-hit:focus-visible { background: rgba(34,211,238,.14); }\n.acc-page-frame .acc-gsearch-kind { font-size: 11px; padding: 2px 7px; border-radius: 999px; background: rgba(148,163,184,.16); color: var(--ds-ink-2); }\n.acc-page-frame .acc-gsearch-label { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.acc-page-frame .acc-gsearch-sub { font-size: 11px; color: var(--ds-ink-2); opacity: .8; }\n.acc-page-frame .acc-gsearch-empty, .acc-page-frame .acc-gsearch-count { margin: 6px 8px; font-size: 12px; color: var(--ds-ink-2); }\n/* light theme: same tokens, inverted */\n.acc-page-frame .acc-shell[data-acc-theme="light"], html[data-theme="light"] .acc-page-frame .acc-shell[data-acc-theme="system"] {\n    --ds-page: #f5f7fb;\n    --ds-raised: #ffffff;\n    --ds-ink: #0d1526;\n    --ds-ink-2: #47566f;\n    --ds-hairline: rgba(15, 23, 42, 0.14);\n    --acc-bg: #f5f7fb;\n    --acc-card: rgba(15, 23, 42, 0.04);\n    --acc-card-border: rgba(15, 23, 42, 0.14);\n}\nhtml[data-theme="light"] .acc-page-frame .acc-shell[data-acc-theme="system"] .acc-fresh, html[data-theme="light"] .acc-page-frame .acc-shell[data-acc-theme="system"] .acc-new-since, html[data-theme="light"] .acc-page-frame .acc-shell[data-acc-theme="system"] .acc-source-meta, html[data-theme="light"] .acc-page-frame .acc-shell[data-acc-theme="system"] .acc-day, html[data-theme="light"] .acc-page-frame .acc-shell[data-acc-theme="system"] .acc-day-row td { color: #47566f; }\nhtml[data-theme="light"] .acc-page-frame .acc-shell[data-acc-theme="system"] .acc-gsearch-pop { background: #ffffff; box-shadow: 0 18px 40px rgba(15, 23, 42, 0.16); }\nhtml[data-theme="light"] .acc-page-frame .acc-shell[data-acc-theme="system"] .acc-page-error pre { background: rgba(15, 23, 42, 0.05); color: #334155; }\n.acc-page-frame .acc-head-btns { display: flex; gap: 8px; align-items: center; }\n.acc-page-frame .acc-theme-btn { min-width: 44px; }\n/* accessibility: visible focus ring everywhere, readable active pill in both themes */\n.acc-page-frame a:focus-visible, .acc-page-frame button:focus-visible, .acc-page-frame input:focus-visible, .acc-page-frame select:focus-visible, .acc-page-frame textarea:focus-visible, .acc-page-frame [tabindex]:focus-visible {\n    outline: 2px solid var(--acc-cyan);\n    outline-offset: 2px;\n}\nhtml[data-theme="light"] .acc-page-frame .acc-shell[data-acc-theme="system"] a:focus-visible, html[data-theme="light"] .acc-page-frame .acc-shell[data-acc-theme="system"] button:focus-visible, html[data-theme="light"] .acc-page-frame .acc-shell[data-acc-theme="system"] input:focus-visible, html[data-theme="light"] .acc-page-frame .acc-shell[data-acc-theme="system"] select:focus-visible, html[data-theme="light"] .acc-page-frame .acc-shell[data-acc-theme="system"] textarea:focus-visible, html[data-theme="light"] .acc-page-frame .acc-shell[data-acc-theme="system"] [tabindex]:focus-visible { outline-color: #0e7490; }\nhtml[data-theme="light"] .acc-page-frame .acc-shell[data-acc-theme="system"] .acc-nav a[aria-current="page"] {\n    color: #0b3b45;\n    border-color: rgba(14, 116, 144, 0.55);\n    background: linear-gradient(90deg, rgba(34, 211, 238, 0.22), rgba(139, 92, 246, 0.18));\n    box-shadow: none;\n}\n\n/* the library copy button ships a light default; make it follow the page theme */\n\n/* work sessions: one entry per session, decisions visually separate from the work */\n.acc-page-frame .acc-session-kpis { grid-template-columns: repeat(3, minmax(0, 1fr)); }\n.acc-page-frame .acc-kpi-dec .acc-kpi-num { color: var(--acc-violet); }\n.acc-page-frame .acc-session-bar { display: flex; gap: 8px; flex-wrap: wrap; margin: 14px 0 4px; }\n.acc-page-frame .acc-session { padding: 16px 18px; margin-top: 14px; }\n.acc-page-frame .acc-session-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; }\n.acc-page-frame .acc-session-title { margin: 0; font-size: 16px; font-weight: 700; }\n.acc-page-frame .acc-session-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; margin-top: 6px; font-size: 12px; color: var(--ds-ink-2); }\n.acc-page-frame .acc-session-time { font-variant-numeric: tabular-nums; }\n.acc-page-frame .acc-session-grid { display: grid; grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr); gap: 16px; margin-top: 14px; }\n.acc-page-frame .acc-session-col { min-width: 0; }\n.acc-page-frame .acc-session-dec { border-inline-start: 2px solid var(--acc-violet); padding-inline-start: 14px; }\n.acc-page-frame .acc-session-h { margin: 0 0 8px; font-size: 12px; font-weight: 700; letter-spacing: .02em; color: var(--ds-ink-2); }\n.acc-page-frame .acc-session-dec .acc-session-h { color: var(--acc-violet); }\n.acc-page-frame .acc-session-list { margin: 0; padding-inline-start: 18px; display: flex; flex-direction: column; gap: 7px; font-size: 13px; line-height: 1.6; }\n.acc-page-frame .acc-session-list a { color: var(--acc-cyan); text-decoration: none; border-bottom: 1px dashed rgba(34, 211, 238, .5); }\n.acc-page-frame .acc-session-list a:hover { border-bottom-style: solid; }\n.acc-page-frame .acc-session-none { margin: 0; font-size: 12px; color: var(--ds-ink-2); }\n@media (max-width: 700px) {\n    .acc-page-frame .acc-session-grid { grid-template-columns: minmax(0, 1fr); }\n    .acc-page-frame .acc-session-dec { border-inline-start: 0; padding-inline-start: 0; border-top: 2px solid var(--acc-violet); padding-top: 12px; }\n    .acc-page-frame .acc-session-kpis { grid-template-columns: repeat(3, minmax(0, 1fr)); }\n}\n\n/* sandbox sessions: one readable file per session */\n.acc-page-frame .acc-sb-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 14px; }\n.acc-page-frame .acc-sb-card { padding: 16px 18px; display: flex; flex-direction: column; gap: 10px; }\n.acc-page-frame .acc-sb-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; }\n.acc-page-frame .acc-sb-title { margin: 0; font-size: 15px; font-weight: 700; }\n.acc-page-frame .acc-sb-brief { margin: 0; font-size: 13px; line-height: 1.65; color: var(--ds-ink-2); }\n.acc-page-frame .acc-sb-mini { display: flex; flex-wrap: wrap; gap: 6px; }\n.acc-page-frame .acc-sb-chip { font-size: 11px; color: var(--ds-ink-2); border: 1px solid var(--acc-card-border); border-radius: 999px; padding: 3px 9px; }\n.acc-page-frame .acc-sb-chip b { color: var(--ds-ink); }\n.acc-page-frame .acc-sb-open { align-self: flex-start; margin-top: auto; }\n.acc-page-frame .acc-back-link { display: inline-block; margin-bottom: 8px; font-size: 13px; color: var(--acc-cyan); text-decoration: none; }\n.acc-page-frame .acc-sb-file { padding: 20px 22px; display: flex; flex-direction: column; gap: 18px; }\n.acc-page-frame .acc-sb-block { min-width: 0; }\n.acc-page-frame .acc-sb-h { margin: 0 0 8px; font-size: 12px; font-weight: 700; letter-spacing: .02em; color: var(--ds-ink-2); }\n.acc-page-frame .acc-sb-p { margin: 0; font-size: 14px; line-height: 1.75; }\n.acc-page-frame .acc-sb-steps { margin: 0; padding-inline-start: 20px; display: flex; flex-direction: column; gap: 7px; font-size: 13px; line-height: 1.7; }\n.acc-page-frame .acc-sb-results { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 10px; }\n.acc-page-frame .acc-sb-res { border: 1px solid var(--acc-card-border); border-radius: 12px; padding: 10px 12px; background: var(--acc-card); }\n.acc-page-frame .acc-sb-res-label { display: block; font-size: 11px; color: var(--ds-ink-2); margin-bottom: 4px; }\n.acc-page-frame .acc-sb-res-val { font-size: 16px; font-weight: 700; color: var(--acc-cyan); }\n.acc-page-frame .acc-sb-dec { border-inline-start: 2px solid var(--acc-violet); padding-inline-start: 14px; }\n.acc-page-frame .acc-sb-dec .acc-sb-h { color: var(--acc-violet); }\n.acc-page-frame .acc-sb-foot { display: flex; flex-wrap: wrap; gap: 10px 16px; align-items: center; border-top: 1px solid var(--ds-hairline); padding-top: 12px; }\n.acc-page-frame .acc-sb-foot a { color: var(--acc-cyan); font-size: 13px; text-decoration: none; border-bottom: 1px dashed rgba(34, 211, 238, .5); }\n.acc-page-frame .acc-sb-source { font-size: 11px; color: var(--ds-ink-2); }\n\n/* monthly log: day sections, six-line entries, index, weekly review */\n.acc-page-frame .acc-rule-line { margin: 0 0 12px; padding: 10px 14px; border: 1px dashed var(--acc-card-border); border-radius: 12px; font-size: 12px; line-height: 1.7; color: var(--ds-ink-2); }\n.acc-page-frame .acc-day-index { display: flex; flex-wrap: wrap; gap: 6px 10px; align-items: center; margin: 0 0 12px; font-size: 12px; }\n.acc-page-frame .acc-day-index-label { color: var(--ds-ink-2); }\n.acc-page-frame .acc-day-index a { color: var(--acc-cyan); text-decoration: none; border: 1px solid var(--acc-card-border); border-radius: 999px; padding: 3px 10px; }\n.acc-page-frame .acc-day-index a b { color: var(--ds-ink); }\n.acc-page-frame .acc-day-index-prev { color: var(--ds-ink-2); margin-inline-start: auto; }\n.acc-page-frame .acc-review { padding: 14px 16px; margin-bottom: 14px; }\n.acc-page-frame .acc-review-head { display: flex; justify-content: space-between; gap: 10px; font-size: 13px; }\n.acc-page-frame .acc-review-head span { color: var(--acc-violet); }\n.acc-page-frame .acc-review-body { margin: 6px 0 8px; font-size: 12px; line-height: 1.7; color: var(--ds-ink-2); }\n.acc-page-frame .acc-review-nums { display: flex; gap: 16px; font-size: 12px; color: var(--ds-ink-2); }\n.acc-page-frame .acc-review-nums b { color: var(--ds-ink); }\n.acc-page-frame .acc-day-sec { margin-top: 18px; }\n.acc-page-frame .acc-day-head { margin: 0 0 8px; font-size: 14px; display: flex; align-items: center; gap: 8px; }\n.acc-page-frame .acc-day-head span { font-size: 11px; font-weight: 600; color: var(--ds-ink-2); border: 1px solid var(--acc-card-border); border-radius: 999px; padding: 1px 8px; }\n.acc-page-frame .acc-day-entries { display: flex; flex-direction: column; gap: 8px; }\n.acc-page-frame .acc-entry { border: 1px solid var(--acc-card-border); border-radius: 12px; padding: 10px 12px; background: var(--acc-card); }\n.acc-page-frame .acc-entry-head { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }\n.acc-page-frame .acc-entry-time { font-variant-numeric: tabular-nums; font-size: 12px; color: var(--ds-ink-2); }\n.acc-page-frame .acc-entry-title { font-size: 13px; font-weight: 600; }\n.acc-page-frame .acc-entry-tag { font-size: 10px; color: var(--acc-amber); border: 1px dashed rgba(251, 191, 36, .5); border-radius: 999px; padding: 1px 7px; }\n.acc-page-frame .acc-entry-6 { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 4px 14px; margin: 8px 0 0; font-size: 11px; }\n.acc-page-frame .acc-entry-6 div { min-width: 0; }\n.acc-page-frame .acc-entry-6 dt { color: var(--ds-ink-2); }\n.acc-page-frame .acc-entry-6 dd { margin: 1px 0 0; overflow-wrap: anywhere; }\n.acc-page-frame .acc-entry-nolink { margin: 6px 0 0; font-size: 10px; color: var(--ds-ink-2); opacity: .8; }\n.acc-page-frame .acc-entry-legacy { opacity: .85; }\n.acc-page-frame .acc-dec-table { padding: 6px 10px; overflow-x: auto; }\n.acc-page-frame .acc-decisions { width: 100%; }\n.acc-page-frame .acc-decisions td { vertical-align: top; }\n.acc-page-frame .acc-decisions td:nth-child(4) { white-space: pre-line; line-height: 1.75; }\n.acc-page-frame .acc-dec-sup { opacity: .55; }\n.acc-page-frame .acc-dec-sup td { text-decoration: line-through; }\n.acc-page-frame .acc-dec-sup td:nth-child(4) { text-decoration: none; }\n\n/* Session file copy block + session\u2194log links (gen 112) */\n.acc-page-frame .acc-session-foot { display: flex; flex-wrap: wrap; gap: 12px 18px; align-items: flex-start; justify-content: space-between; border-top: 1px solid var(--ds-hairline); margin-top: 14px; padding-top: 12px; }\n.acc-page-frame .acc-session-loglink { margin-bottom: 0; font-weight: 600; }\n.acc-page-frame .acc-copy { flex: 1 1 100%; margin-top: 4px; }\n.acc-page-frame .acc-copy-bar { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin-bottom: 8px; }\n.acc-page-frame .acc-copy-btn { font-size: 13px; padding: 7px 12px; background: var(--acc-card-2, rgba(255,255,255,.05)); color: var(--acc-cyan); border: 1px solid var(--ds-hairline); border-radius: 8px; cursor: pointer; }\n.acc-page-frame .acc-copy-btn:hover { border-color: var(--acc-cyan); }\n.acc-page-frame .acc-copy-note { font-size: 12px; color: var(--acc-muted, #9aa4b2); }\n.acc-page-frame .acc-copy-area { width: 100%; box-sizing: border-box; font: 12.5px/1.65 ui-monospace, SFMono-Regular, Menlo, monospace; color: var(--acc-text, #e6e9ef); background: rgba(0,0,0,.28); border: 1px solid var(--ds-hairline); border-radius: 10px; padding: 10px 12px; resize: vertical; }\n.acc-page-frame .acc-session-filter { display: flex; flex-wrap: wrap; gap: 10px 16px; align-items: center; justify-content: space-between; padding: 12px 14px; margin: 12px 0 4px; }\n.acc-page-frame .acc-session-filter-label { font-size: 13.5px; }\n.acc-page-frame .acc-dec-date { white-space: nowrap; }\n.acc-page-frame .acc-decisions th:nth-child(2), .acc-page-frame .acc-decisions td:nth-child(2) { width: 108px; min-width: 108px; }\n\n/* Append-only corrections on a log entry (gen 113) */\n.acc-page-frame .acc-entry-sup { border-color: rgba(248, 113, 113, .55) !important; color: #f87171 !important; }\n.acc-page-frame .acc-entry-corr { margin-top: 10px; border-inline-start: 3px solid rgba(248, 113, 113, .55); padding: 8px 12px; background: rgba(248, 113, 113, .06); border-radius: 8px; }\n.acc-page-frame .acc-corr-head { display: block; font-size: 12px; letter-spacing: .02em; color: #f87171; margin-bottom: 6px; }\n.acc-page-frame .acc-corr-line { margin: 0 0 4px; font-size: 13.5px; line-height: 1.7; }\n.acc-page-frame .acc-corr-at { font-variant-numeric: tabular-nums; color: var(--acc-cyan); margin-inline-end: 8px; font-weight: 600; }\n\n/* Register: the decision id stays on one line like the date (gen 116) */\n.acc-page-frame .acc-decisions th:first-child, .acc-page-frame .acc-decisions td:first-child { width: 74px; min-width: 74px; }\n.acc-page-frame .acc-decisions td:first-child code { white-space: nowrap; }\n.acc-page-frame .acc-decisions th:nth-child(7), .acc-page-frame .acc-decisions td:nth-child(7) { min-width: 92px; }\n\n/* Pending decisions sit in the register as open, not done (gen 117) */\n.acc-page-frame .acc-pill-pending { display: inline-block; padding: 2px 9px; border-radius: 999px; font-size: 12px; font-weight: 600; color: #fbbf24; background: rgba(251, 191, 36, .12); border: 1px solid rgba(251, 191, 36, .5); }\n.acc-page-frame .acc-dec-pend td { background: rgba(251, 191, 36, .045); }\n.acc-page-frame .acc-kpi-pend .acc-kpi-num { color: #fbbf24; }\n\n/* Decisions status counters: one card per status the rows carry (gen 120) */\n.acc-page-frame .acc-dec-kpis { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; }\n.acc-page-frame .acc-kpi-active .acc-kpi-num { color: #4ade80; }\n.acc-page-frame .acc-kpi-superseded .acc-kpi-num { color: var(--acc-red); }\n@media (max-width: 560px) { .acc-page-frame .acc-dec-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); } }\n\n/* Decisions on a phone: stacked cards, full text, nothing clipped mid-word. */\n.acc-page-frame .acc-dec-cards { display: none; }\n.acc-page-frame .acc-deccard { padding: 12px 14px; }\n.acc-page-frame .acc-deccard:hover { transform: none; }\n.acc-page-frame .acc-deccard-top { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; margin-bottom: 8px; }\n.acc-page-frame .acc-deccard-top code { font-weight: 700; }\n.acc-page-frame .acc-deccard-topic { font-size: .86em; opacity: .72; margin-bottom: 6px; }\n.acc-page-frame .acc-deccard-body { white-space: pre-line; line-height: 1.85; overflow-wrap: anywhere; }\n.acc-page-frame .acc-deccard-clamp { display: -webkit-box; -webkit-line-clamp: 6; -webkit-box-orient: vertical; overflow: hidden; }\n.acc-page-frame .acc-deccard-more { margin-top: 8px; font: inherit; font-size: .85em; color: var(--acc-cyan); background: rgba(34, 211, 238, .08); border: 1px solid rgba(34, 211, 238, .4); border-radius: 999px; padding: 4px 12px; cursor: pointer; }\n.acc-page-frame .acc-deccard-foot { display: flex; justify-content: space-between; gap: 10px; margin-top: 10px; font-size: .82em; opacity: .7; }\n.acc-page-frame .acc-deccard-sup { opacity: .6; }\n.acc-page-frame .acc-deccard-sup .acc-deccard-body { text-decoration: line-through; }\n@media (max-width: 560px) {\n  .acc-page-frame .acc-dec-table { display: none; }\n  .acc-page-frame .acc-dec-cards { display: grid; gap: 10px; }\n}\n\n/* Result pills: done / in progress / open / stopped / failed / report. */\n.acc-page-frame .acc-pill-progress { font-size: .65rem; padding: .05rem .45rem; border-radius: 999px; color: #60a5fa; background: rgba(96,165,250,.14); border: 1px solid rgba(96,165,250,.5); }\n.acc-page-frame .acc-pill-stopped { font-size: .65rem; padding: .05rem .45rem; border-radius: 999px; color: #94a3b8; background: rgba(148,163,184,.14); border: 1px solid rgba(148,163,184,.5); }\n.acc-page-frame .acc-pill-info { font-size: .65rem; padding: .05rem .45rem; border-radius: 999px; color: #22d3ee; background: rgba(34,211,238,.12); border: 1px solid rgba(34,211,238,.45); }\n.acc-page-frame .acc-pill-pending { font-size: .65rem; padding: .05rem .45rem; }\n\n/* direct session link + not-found route */\n.acc-page-frame .acc-session-singlebar { align-items: center; }\n.acc-page-frame .acc-session-singlebar .acc-back-link { margin: 0; }\n.acc-page-frame .acc-session-singlenote { font-size: 12px; color: var(--ds-ink-2); }\n.acc-page-frame .acc-session-focus { border-color: rgba(96, 165, 250, .55); box-shadow: 0 0 0 1px rgba(96, 165, 250, .35); }\n.acc-page-frame .acc-session-missing { gap: 12px; }\n.acc-page-frame .acc-page-missing { display: flex; flex-direction: column; gap: 10px; }\n.acc-page-frame .acc-missing-links { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 4px; }\n.acc-page-frame .acc-session-id { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 11px; padding: 1px 6px; border-radius: 6px; border: 1px solid rgba(148, 163, 184, .35); color: var(--ds-ink-2); }\n\n.acc-page-frame{height:100dvh;overflow:auto;background:var(--bg);color:var(--text);--ds-ink:var(--text);--ds-ink-2:var(--muted);--ds-hairline:var(--line);--acc-bg:var(--bg);--acc-card:var(--glass-2);--acc-card-border:var(--line-2);--acc-cyan:var(--mauve);--acc-violet:var(--mauve-deep);--acc-magenta:var(--rose);--acc-green:var(--green);--acc-amber:var(--amber);--acc-red:var(--red);scroll-padding-top:6rem}.acc-page-frame .acc-shell{max-width:1360px;margin:0 auto;padding:clamp(12px,3vw,32px) clamp(10px,3vw,32px) 40px}.acc-page-frame .acc-title{line-height:1.4}.acc-page-frame .acc-nav a[aria-current=page]{color:var(--ds-ink)}.acc-page-frame .acc-doc{max-width:950px;margin-inline:auto}.acc-page-frame .acc-doc p,.acc-page-frame .acc-doc td{white-space:pre-wrap;overflow-wrap:anywhere}.acc-page-frame .acc-doc p:empty{min-height:0.65rem;margin:0}.acc-page-frame .acc-doc table{width:100%;border-collapse:collapse;min-width:480px}.acc-page-frame .acc-doc td{border:1px solid var(--line-2);padding:8px;text-align:start;vertical-align:top}.acc-page-frame .acc-doc-table{overflow:auto;margin-block:1rem}.acc-page-frame .acc-closing{color:var(--muted);text-align:center;padding:1rem}.acc-page-frame .acc-doc details summary{cursor:pointer;font-weight:700}.acc-page-frame textarea.acc-input{display:block;max-width:650px;margin-block:1rem}\n.acc-page-frame .acc-nav-more-btn{background:var(--acc-card);border:1px solid var(--acc-card-border);border-radius:999px;color:var(--ds-ink);padding:8px 12px;cursor:pointer;min-height:44px}.acc-page-frame .acc-nav-more-btn:hover,.acc-page-frame .acc-nav-more-btn:focus-visible{border-color:var(--rose)}\n' });
function CommandClient({ path }) {
  const [snapshot, setSnapshot] = useState18(null);
  const [status, setStatus] = useState18("read");
  const [busy, setBusy] = useState18(false);
  useEffect5(() => {
    const c = new AbortController();
    (async () => {
      try {
        const r = await fetch("/api/command-center", { cache: "no-store", signal: c.signal });
        if (r.status === 401) {
          location.assign("/login");
          return;
        }
        if (r.status === 404) {
          setStatus("missing");
          return;
        }
        if (!r.ok) throw Error();
        setSnapshot(await r.json());
      } catch (e) {
        if (!c.signal.aborted) setStatus("failed");
      }
    })();
    return () => c.abort();
  }, []);
  if (snapshot) return /* @__PURE__ */ jsxs20(Fragment6, { children: [
    /* @__PURE__ */ jsx20(ScopedStyle, {}),
    /* @__PURE__ */ jsx20(SnapshotContext.Provider, { value: snapshot, children: /* @__PURE__ */ jsx20(PathContext.Provider, { value: path, children: /* @__PURE__ */ jsx20(App, {}) }) })
  ] });
  return /* @__PURE__ */ jsxs20(Fragment6, { children: [
    /* @__PURE__ */ jsx20(ScopedStyle, {}),
    /* @__PURE__ */ jsx20("div", { dir: "rtl", className: "acc-page-frame", children: /* @__PURE__ */ jsxs20("main", { className: "acc-shell", children: [
      /* @__PURE__ */ jsx20("a", { href: "/", children: "\u0627\u0644\u0631\u062C\u0648\u0639 \u0644\u0644\u0648\u062D\u0629 \u0644\u0648\u0633\u064A" }),
      /* @__PURE__ */ jsxs20("section", { className: "acc-panel", children: [
        /* @__PURE__ */ jsx20("h1", { children: "\u0645\u0631\u0643\u0632 \u0627\u0644\u0642\u064A\u0627\u062F\u0629" }),
        /* @__PURE__ */ jsx20("p", { role: "status", children: status === "read" ? "\u062C\u0627\u0631\u064A \u0642\u0631\u0627\u0621\u0629 \u0645\u0631\u0643\u0632 \u0627\u0644\u0642\u064A\u0627\u062F\u0629\u2026" : status === "failed" ? "\u062A\u0639\u0630\u0651\u0631 \u062C\u0644\u0628 \u0628\u064A\u0627\u0646\u0627\u062A \u0645\u0631\u0643\u0632 \u0627\u0644\u0642\u064A\u0627\u062F\u0629." : "\u0645\u0631\u0643\u0632 \u0627\u0644\u0642\u064A\u0627\u062F\u0629 \u0645\u0633\u062A\u0646\u064A \u0627\u0633\u062A\u064A\u0631\u0627\u062F \u0627\u0644\u0646\u0633\u062E\u0629 \u0627\u0644\u062E\u0627\u0635\u0629." }),
        status === "missing" && /* @__PURE__ */ jsxs20("form", { onSubmit: async (e) => {
          e.preventDefault();
          setBusy(true);
          const d = new FormData(e.currentTarget);
          const f = d.get("snapshot");
          if (!(f instanceof File)) {
            setBusy(false);
            return;
          }
          try {
            const r = await fetch("/api/command-center", { method: "POST", headers: { "Content-Type": "application/json" }, body: f });
            if (!r.ok) throw Error();
            location.reload();
          } catch {
            setBusy(false);
            setStatus("failed");
          }
        }, children: [
          /* @__PURE__ */ jsxs20("label", { children: [
            "\u0627\u0633\u062A\u064A\u0631\u0627\u062F \u0645\u0644\u0641 JSON \u062E\u0627\u0635 ",
            /* @__PURE__ */ jsx20("input", { type: "file", accept: "application/json,.json", name: "snapshot", required: true })
          ] }),
          " ",
          /* @__PURE__ */ jsx20("button", { className: "acc-btn", disabled: busy, children: "\u0627\u0633\u062A\u0648\u0631\u062F" })
        ] })
      ] })
    ] }) })
  ] });
}
export {
  CommandClient
};
