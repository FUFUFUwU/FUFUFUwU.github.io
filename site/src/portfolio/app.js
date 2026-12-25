import {$,v,Iy,Mi} from "./runtime.js";
import Rb from "./en.json";
import zb from "./zh.json";
import {ThemeButton,ResumeLink,ProjectScreens} from "./controls.jsx";
import "./original.css";
import "./pages.css";
const m0 = "portfolio-lang", wb = { en: Rb, zh: zb }, g0 = $.createContext(null);
function Db() {
  if (location.pathname.startsWith("/zh")) return "zh";
  if (location.pathname.startsWith("/en")) return "en";
  try {
    return localStorage.getItem(m0) === "zh" ? "zh" : "en";
  } catch {
    return "en";
  }
}
function Ub({ children: a }) {
  const [i, u] = $.useState(Db);
  $.useEffect(() => {
    document.documentElement.lang = i === "zh" ? "zh-CN" : "en";
    document.title = wb[i].hero.name + " · " + wb[i].hero.tagline;
    if (/^\/(zh|en)\/?$/.test(location.pathname)) history.replaceState(history.state, "", "/" + i + "/" + location.search + location.hash);
    try {
      window.localStorage.setItem(m0, i);
    } catch {
    }
  }, [i]);
  const o = $.useCallback((m) => u(m), []), r = $.useCallback(() => u((m) => m === "en" ? "zh" : "en"), []), d = $.useMemo(() => ({ lang: i, t: wb[i], toggle: r, setLang: o }), [i, r, o]);
  return v.jsx(g0.Provider, { value: d, children: a });
}
function Sn() {
  const a = $.useContext(g0);
  if (!a) throw new Error("useLang must be used inside LanguageProvider");
  return a;
}
const p0 = (...a) => a.filter((i, u, o) => !!i && i.trim() !== "" && o.indexOf(i) === u).join(" ").trim();
const Lb = (a) => a.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const Hb = (a) => a.replace(/^([A-Z])|[\s-_]+(\w)/g, (i, u, o) => o ? o.toUpperCase() : u.toLowerCase());
const pg = (a) => {
  const i = Hb(a);
  return i.charAt(0).toUpperCase() + i.slice(1);
};
var Bb = { xmlns: "http://www.w3.org/2000/svg", width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" };
const qb = (a) => {
  for (const i in a) if (i.startsWith("aria-") || i === "role" || i === "title") return true;
  return false;
};
const Gb = $.forwardRef(({ color: a = "currentColor", size: i = 24, strokeWidth: u = 2, absoluteStrokeWidth: o, className: r = "", children: d, iconNode: m, ...p }, g) => $.createElement("svg", { ref: g, ...Bb, width: i, height: i, stroke: a, strokeWidth: o ? Number(u) * 24 / Number(i) : u, className: p0("lucide", r), ...!d && !qb(p) && { "aria-hidden": "true" }, ...p }, [...m.map(([h, b]) => $.createElement(h, b)), ...Array.isArray(d) ? d : [d]]));
const xt = (a, i) => {
  const u = $.forwardRef(({ className: o, ...r }, d) => $.createElement(Gb, { ref: d, iconNode: i, className: p0(`lucide-${Lb(pg(a))}`, `lucide-${a}`, o), ...r }));
  return u.displayName = pg(a), u;
};
const kb = [["path", { d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526", key: "1yiouv" }], ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }]], vr = xt("award", kb);
const Yb = [["path", { d: "M12 7v14", key: "1akyts" }], ["path", { d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z", key: "ruj8y" }]], Qb = xt("book-open", Yb);
const Vb = [["path", { d: "M12 8V4H8", key: "hb8ula" }], ["rect", { width: "16", height: "12", x: "4", y: "8", rx: "2", key: "enze0r" }], ["path", { d: "M2 14h2", key: "vft8re" }], ["path", { d: "M20 14h2", key: "4cs60a" }], ["path", { d: "M15 13v2", key: "1xurst" }], ["path", { d: "M9 13v2", key: "rq6x2g" }]], Xb = xt("bot", Vb);
const Kb = [["path", { d: "M12 18V5", key: "adv99a" }], ["path", { d: "M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4", key: "1e3is1" }], ["path", { d: "M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5", key: "1gqd8o" }], ["path", { d: "M17.997 5.125a4 4 0 0 1 2.526 5.77", key: "iwvgf7" }], ["path", { d: "M18 18a4 4 0 0 0 2-7.464", key: "efp6ie" }], ["path", { d: "M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517", key: "1gq6am" }], ["path", { d: "M6 18a4 4 0 0 1-2-7.464", key: "k1g0md" }], ["path", { d: "M6.003 5.125a4 4 0 0 0-2.526 5.77", key: "q97ue3" }]], y0 = xt("brain", Kb);
const Zb = [["path", { d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", key: "jecpp" }], ["rect", { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" }]], Jb = xt("briefcase", Zb);
const Fb = [["path", { d: "M8 2v4", key: "1cmpym" }], ["path", { d: "M16 2v4", key: "4m81vk" }], ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }], ["path", { d: "M3 10h18", key: "8toen8" }]], br = xt("calendar", Fb);
const Pb = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]], Ib = xt("chevron-right", Pb);
const $b = [["path", { d: "m18 16 4-4-4-4", key: "1inbqp" }], ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }], ["path", { d: "m14.5 4-5 16", key: "e7oirm" }]], xr = xt("code-xml", $b);
const Wb = [["path", { d: "M12 20v2", key: "1lh1kg" }], ["path", { d: "M12 2v2", key: "tus03m" }], ["path", { d: "M17 20v2", key: "1rnc9c" }], ["path", { d: "M17 2v2", key: "11trls" }], ["path", { d: "M2 12h2", key: "1t8f8n" }], ["path", { d: "M2 17h2", key: "7oei6x" }], ["path", { d: "M2 7h2", key: "asdhe0" }], ["path", { d: "M20 12h2", key: "1q8mjw" }], ["path", { d: "M20 17h2", key: "1fpfkl" }], ["path", { d: "M20 7h2", key: "1o8tra" }], ["path", { d: "M7 20v2", key: "4gnj0m" }], ["path", { d: "M7 2v2", key: "1i4yhu" }], ["rect", { x: "4", y: "4", width: "16", height: "16", rx: "2", key: "1vbyd7" }], ["rect", { x: "8", y: "8", width: "8", height: "8", rx: "1", key: "z9xiuo" }]], t2 = xt("cpu", Wb);
const e2 = [["path", { d: "M15 3h6v6", key: "1q9fwt" }], ["path", { d: "M10 14 21 3", key: "gplh6r" }], ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]], n2 = xt("external-link", e2);
const a2 = [["path", { d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z", key: "1oefj6" }], ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }], ["path", { d: "M10 9H8", key: "b1mrlr" }], ["path", { d: "M16 13H8", key: "t4e002" }], ["path", { d: "M16 17H8", key: "z1uh3a" }]], l2 = xt("file-text", a2);
const i2 = [["path", { d: "M18 19a5 5 0 0 1-5-5v8", key: "sz5oeg" }], ["path", { d: "M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v5", key: "1w6njk" }], ["circle", { cx: "13", cy: "12", r: "2", key: "1j92g6" }], ["circle", { cx: "20", cy: "19", r: "2", key: "1obnsp" }]], s2 = xt("folder-git-2", i2);
const u2 = [["path", { d: "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4", key: "tonef" }], ["path", { d: "M9 18c-4.51 2-5-2-7-2", key: "9comsn" }]], Sr = xt("github", u2);
const c2 = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }], ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }], ["path", { d: "M2 12h20", key: "9i4pu4" }]], o2 = xt("globe", c2);
const r2 = [["path", { d: "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z", key: "j76jl0" }], ["path", { d: "M22 10v6", key: "1lu8f3" }], ["path", { d: "M6 12.5V16a6 3 0 0 0 12 0v-3.5", key: "1r8lef" }]], yg = xt("graduation-cap", r2);
const f2 = [["path", { d: "m5 8 6 6", key: "1wu5hv" }], ["path", { d: "m4 14 6-6 2-3", key: "1k1g8d" }], ["path", { d: "M2 5h12", key: "or177f" }], ["path", { d: "M7 2h1", key: "1t2jsx" }], ["path", { d: "m22 22-5-10-5 10", key: "don7ne" }], ["path", { d: "M14 18h6", key: "1m8k6r" }]], d2 = xt("languages", f2);
const h2 = [["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }], ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]], ir = xt("mail", h2);
const m2 = [["path", { d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0", key: "1r0f0z" }], ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]], _r = xt("map-pin", m2);
const g2 = [["path", { d: "M4 5h16", key: "1tepv9" }], ["path", { d: "M4 12h16", key: "1lakjw" }], ["path", { d: "M4 19h16", key: "1djgab" }]], p2 = xt("menu", g2);
const y2 = [["path", { d: "M12 19v3", key: "npa21l" }], ["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2", key: "1vc78b" }], ["rect", { x: "9", y: "2", width: "6", height: "13", rx: "3", key: "s6n7sd" }]], v2 = xt("mic", y2);
const b2 = [["path", { d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384", key: "9njp5v" }]], x2 = xt("phone", b2);
const S2 = [["rect", { width: "20", height: "8", x: "2", y: "2", rx: "2", ry: "2", key: "ngkwjq" }], ["rect", { width: "20", height: "8", x: "2", y: "14", rx: "2", ry: "2", key: "iecqi9" }], ["line", { x1: "6", x2: "6.01", y1: "6", y2: "6", key: "16zg32" }], ["line", { x1: "6", x2: "6.01", y1: "18", y2: "18", key: "nzw8ys" }]], _2 = xt("server", S2);
const T2 = [["path", { d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z", key: "1s2grr" }], ["path", { d: "M20 2v4", key: "1rf3ol" }], ["path", { d: "M22 4h-4", key: "gwowj6" }], ["circle", { cx: "4", cy: "20", r: "2", key: "6kqj1y" }]], ru = xt("sparkles", T2);
const E2 = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }], ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }], ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]], v0 = xt("target", E2);
const A2 = [["path", { d: "M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978", key: "1n3hpd" }], ["path", { d: "M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978", key: "rfe1zi" }], ["path", { d: "M18 9h1.5a1 1 0 0 0 0-5H18", key: "7xy6bh" }], ["path", { d: "M4 22h16", key: "57wxv0" }], ["path", { d: "M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z", key: "1mhfuq" }], ["path", { d: "M6 9H4.5a1 1 0 0 1 0-5H6", key: "tex48p" }]], b0 = xt("trophy", A2);
const C2 = [["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }], ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]], M2 = xt("user", C2);
const j2 = [["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }], ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }], ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }], ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]], x0 = xt("users", j2);
const N2 = [["path", { d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z", key: "1ngwbx" }]], S0 = xt("wrench", N2);
const O2 = [["path", { d: "M18 6 6 18", key: "1bl5f8" }], ["path", { d: "m6 6 12 12", key: "d8bk6v" }]], _0 = xt("x", O2);
const R2 = [["path", { d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z", key: "1xq2db" }]], z2 = xt("zap", R2), w2 = [xr, y0, b0, ru];
function D2() {
  const { t: a } = Sn(), i = (u) => (o) => {
    o.preventDefault(), document.querySelector(u)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };
  return v.jsxs("section", { className: "relative min-h-screen flex items-center justify-center overflow-hidden", children: [v.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-background via-background to-card" }), v.jsx("div", { className: "absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-gold/5 via-transparent to-transparent" }), v.jsx("div", { className: "absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-gold/3 via-transparent to-transparent" }), v.jsxs("div", { className: "relative z-10 max-w-5xl mx-auto px-6 py-32 text-center", children: [v.jsxs("div", { className: "reveal-up inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/20 mb-8", children: [v.jsx(ru, { className: "w-4 h-4 text-gold" }), v.jsx("span", { className: "text-sm text-gold font-medium", children: a.hero.badge })] }), v.jsx("h1", { className: "reveal-up text-hero text-gold-gradient mb-6", "data-reveal-delay": "100", children: a.hero.name }), v.jsx("p", { className: "reveal-up text-display text-foreground/90 mb-8", "data-reveal-delay": "200", children: a.hero.tagline }), v.jsx("p", { className: "reveal-up text-body text-muted-foreground max-w-2xl mx-auto mb-12", "data-reveal-delay": "300", children: a.hero.description }), v.jsx("div", { className: "reveal-up grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto", "data-reveal-delay": "400", children: a.hero.stats.map((u, o) => {
    const r = w2[o] ?? ru;
    return v.jsxs("div", { className: "p-6 rounded-2xl bg-card/50 border border-gold/10 card-hover", children: [v.jsx(r, { className: "w-6 h-6 text-gold mx-auto mb-3" }), v.jsx("p", { className: "text-2xl font-bold text-foreground", children: u.value }), v.jsx("p", { className: "text-sm text-muted-foreground", children: u.label })] }, u.label);
  }) }), v.jsxs("div", { className: "reveal-up flex flex-col sm:flex-row items-center justify-center gap-4 mt-12", "data-reveal-delay": "500", children: [v.jsx("a", { href: "#experience", onClick: i("#experience"), className: "btn-apple", children: a.hero.ctaPrimary }), v.jsx("a", { href: "#projects", onClick: i("#projects"), className: "inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gold/30 text-gold hover:bg-gold/10 transition-all duration-300", children: a.hero.ctaSecondary })] })] }), v.jsx("div", { className: "absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce", children: v.jsx("div", { className: "w-6 h-10 rounded-full border-2 border-gold/30 flex items-start justify-center p-2", children: v.jsx("div", { className: "w-1 h-2 bg-gold rounded-full animate-pulse" }) }) })] });
}
function U2() {
  const { t: a } = Sn();
  return v.jsxs("section", { id: "education", className: "py-24 relative", children: [v.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-transparent via-card/20 to-transparent" }), v.jsxs("div", { className: "max-w-6xl mx-auto px-6 relative", children: [v.jsxs("div", { className: "text-center mb-16", children: [v.jsxs("div", { className: "reveal-up inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/20 mb-6", children: [v.jsx(yg, { className: "w-4 h-4 text-gold" }), v.jsx("span", { className: "text-sm text-gold font-medium", children: a.education.badge })] }), v.jsx("h2", { className: "reveal-up text-display text-foreground", children: a.education.title })] }), v.jsx("div", { className: "space-y-8", children: a.education.items.map((i, u) => v.jsx("div", { className: "reveal-up card-hover rounded-3xl bg-card/50 border border-gold/10 p-8 md:p-10", "data-reveal-delay": u * 100, children: v.jsxs("div", { className: "flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6", children: [v.jsxs("div", { className: "flex-1", children: [v.jsxs("div", { className: "flex items-start gap-4 mb-4", children: [v.jsx("div", { className: "w-12 h-12 rounded-2xl bg-gold/10 flex items-center justify-center shrink-0", children: v.jsx(yg, { className: "w-6 h-6 text-gold" }) }), v.jsxs("div", { children: [v.jsx("h3", { className: "text-headline text-foreground", children: i.school }), v.jsx("p", { className: "text-gold font-medium mt-1", children: i.degree })] })] }), v.jsx("p", { className: "text-body text-muted-foreground ml-16", children: i.major }), i.note && v.jsx("p", { className: "text-sm text-muted-foreground/80 ml-16 mt-2", children: i.note }), i.highlights.length > 0 && v.jsx("ul", { className: "ml-16 mt-6 space-y-2", children: i.highlights.map((o) => v.jsxs("li", { className: "inline-flex items-start gap-1.5 mr-2 px-3 py-1.5 rounded-full bg-gold/5 border border-gold/20 text-gold text-sm", children: [v.jsx(vr, { className: "w-3.5 h-3.5 shrink-0 mt-0.5" }), o] }, o)) })] }), v.jsxs("div", { className: "lg:text-right space-y-3", children: [v.jsxs("div", { className: "flex items-center gap-2 lg:justify-end text-muted-foreground", children: [v.jsx(br, { className: "w-4 h-4 text-gold" }), v.jsx("span", { className: "text-sm", children: i.period })] }), v.jsxs("div", { className: "flex items-center gap-2 lg:justify-end text-muted-foreground", children: [v.jsx(_r, { className: "w-4 h-4 text-gold" }), v.jsx("span", { className: "text-sm", children: i.location })] }), v.jsx("div", { className: "mt-4", children: v.jsx("span", { className: "tag-gold", children: i.status }) })] })] }) }, i.school)) })] })] });
}
function L2() {
  const { t: a } = Sn();
  return v.jsxs("section", { id: "experience", className: "py-24 relative", children: [v.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-card/20 via-background to-card/20" }), v.jsxs("div", { className: "max-w-6xl mx-auto px-6 relative", children: [v.jsxs("div", { className: "text-center mb-16", children: [v.jsxs("div", { className: "reveal-up inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/20 mb-6", children: [v.jsx(Jb, { className: "w-4 h-4 text-gold" }), v.jsx("span", { className: "text-sm text-gold font-medium", children: a.experience.badge })] }), v.jsx("h2", { className: "reveal-up text-display text-foreground", children: a.experience.title })] }), v.jsxs("div", { className: "relative", children: [v.jsx("div", { className: "absolute left-8 top-0 bottom-0 w-px timeline-line hidden md:block" }), v.jsx("div", { className: "space-y-12", children: a.experience.items.map((i, u) => v.jsxs("div", { className: "reveal-up relative", "data-reveal-delay": u * 100, children: [v.jsx("div", { className: "absolute left-8 top-8 w-4 h-4 rounded-full bg-gold border-4 border-background hidden md:block -translate-x-1/2 z-10" }), v.jsxs("div", { className: "md:ml-20 card-hover rounded-3xl bg-card/50 border border-gold/10 p-8", children: [v.jsxs("div", { className: "flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-6", children: [v.jsxs("div", { children: [v.jsxs("div", { className: "flex items-center gap-3 mb-2 flex-wrap", children: [v.jsx("h3", { className: "text-headline text-foreground", children: i.company }), v.jsx("span", { className: "tag-gold", children: i.type })] }), v.jsx("p", { className: "text-gold font-medium", children: i.role })] }), v.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-muted-foreground text-sm", children: [v.jsxs("div", { className: "flex items-center gap-2", children: [v.jsx(br, { className: "w-4 h-4 text-gold" }), v.jsx("span", { children: i.period })] }), v.jsxs("div", { className: "flex items-center gap-2", children: [v.jsx(_r, { className: "w-4 h-4 text-gold" }), v.jsx("span", { children: i.location })] })] })] }), v.jsx("ul", { className: "space-y-3", children: i.achievements.map((o, r) => v.jsxs("li", { className: "flex items-start gap-3 text-body text-muted-foreground", children: [v.jsx(Ib, { className: "w-5 h-5 text-gold shrink-0 mt-0.5" }), v.jsx("span", { children: o })] }, r)) })] })] }, i.company)) })] })] })] });
}
const H2 = { code: xr, brain: y0, sparkles: ru, users: x0 };
function B2() {
  const { t: a } = Sn();
  return v.jsxs("section", { id: "projects", className: "py-24 relative", children: [v.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-card/20 via-background to-card/20" }), v.jsxs("div", { className: "max-w-6xl mx-auto px-6 relative", children: [v.jsxs("div", { className: "text-center mb-16", children: [v.jsxs("div", { className: "reveal-up inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/20 mb-6", children: [v.jsx(s2, { className: "w-4 h-4 text-gold" }), v.jsx("span", { className: "text-sm text-gold font-medium", children: a.projects.badge })] }), v.jsx("h2", { className: "reveal-up text-display text-foreground mb-4", children: a.projects.title }), v.jsx("p", { className: "reveal-up text-body text-muted-foreground max-w-2xl mx-auto", children: a.projects.subtitle })] }), v.jsx("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-8", children: a.projects.items.map((i, u) => {
    const o = H2[i.icon];
    return v.jsxs("div", { className: `reveal-up card-hover rounded-3xl bg-card/50 border border-gold/10 p-8 ${u === 0 ? "lg:col-span-2" : ""}`, "data-reveal-delay": u * 100, children: [v.jsxs("div", { className: "flex items-start justify-between gap-4 mb-6", children: [v.jsxs("div", { className: "flex items-center gap-4", children: [v.jsx("div", { className: "w-12 h-12 rounded-2xl bg-gold/10 flex items-center justify-center shrink-0", children: v.jsx(o, { className: "w-6 h-6 text-gold" }) }), v.jsxs("div", { children: [v.jsxs("div", { className: "flex items-center gap-2 mb-1 flex-wrap", children: [v.jsx("h3", { className: "text-headline text-foreground", children: i.title }), i.award && v.jsxs("span", { className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gold/20 text-gold text-xs font-medium", children: [v.jsx(b0, { className: "w-3 h-3" }), i.award] })] }), v.jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground flex-wrap", children: [v.jsx("span", { className: "text-gold", children: i.role }), v.jsx("span", { children: "·" }), v.jsx("span", { children: i.period })] })] })] }), v.jsx("span", { className: "tag-gold shrink-0", children: i.type })] }), v.jsx("p", { className: "text-body text-muted-foreground mb-6", children: i.description }), i.screens && v.jsx(ProjectScreens, { labels: i.screens }), v.jsx("ul", { className: "space-y-2 mb-6", children: i.highlights.map((r, d) => v.jsxs("li", { className: "flex items-start gap-2 text-sm text-muted-foreground", children: [v.jsx("div", { className: "w-1.5 h-1.5 rounded-full bg-gold mt-2 shrink-0" }), v.jsx("span", { children: r })] }, d)) }), v.jsx("div", { className: "flex flex-wrap gap-2 mb-2", children: i.tags.map((r) => v.jsx("span", { className: "px-3 py-1 rounded-full bg-muted/50 text-muted-foreground text-xs", children: r }, r)) }), i.links.length > 0 && v.jsx("div", { className: "flex items-center gap-4 pt-4 mt-4 border-t border-gold/10", children: i.links.map((r) => v.jsxs("a", { href: r.url, target: "_blank", rel: "noopener noreferrer", className: "inline-flex items-center gap-2 text-sm text-gold hover:text-gold-light transition-colors", children: [v.jsx(Sr, { className: "w-4 h-4" }), r.label, v.jsx(n2, { className: "w-3 h-3" })] }, r.label)) })] }, i.title);
  }) })] })] });
}
function q2() {
  const { t: a } = Sn();
  return v.jsxs("section", { id: "publications", className: "py-24 relative", children: [v.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-transparent via-card/20 to-transparent" }), v.jsxs("div", { className: "max-w-6xl mx-auto px-6 relative", children: [v.jsxs("div", { className: "text-center mb-16", children: [v.jsxs("div", { className: "reveal-up inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/20 mb-6", children: [v.jsx(l2, { className: "w-4 h-4 text-gold" }), v.jsx("span", { className: "text-sm text-gold font-medium", children: a.publications.badge })] }), v.jsx("h2", { className: "reveal-up text-display text-foreground mb-4", children: a.publications.title }), v.jsx("p", { className: "reveal-up text-body text-muted-foreground max-w-2xl mx-auto", children: a.publications.subtitle })] }), v.jsx("div", { className: "space-y-6", children: a.publications.items.map((i, u) => v.jsx("div", { className: "reveal-up card-hover rounded-3xl bg-card/50 border border-gold/10 p-8", "data-reveal-delay": u * 100, children: v.jsxs("div", { className: "flex flex-col md:flex-row md:items-start gap-6", children: [v.jsx("div", { className: "w-12 h-12 rounded-2xl bg-gold/10 flex items-center justify-center shrink-0", children: i.kind.includes("Book") || i.kind.includes("著作") ? v.jsx(Qb, { className: "w-6 h-6 text-gold" }) : v.jsx(v2, { className: "w-6 h-6 text-gold" }) }), v.jsxs("div", { className: "flex-1", children: [v.jsxs("div", { className: "flex items-center gap-3 mb-2 flex-wrap", children: [v.jsx("span", { className: "tag-gold", children: i.kind }), v.jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground", children: [v.jsx(br, { className: "w-4 h-4 text-gold" }), v.jsx("span", { children: i.period })] })] }), v.jsx("h3", { className: "text-headline text-foreground mb-2", children: i.title }), v.jsx("p", { className: "text-gold text-sm font-medium mb-4", children: i.role }), v.jsx("p", { className: "text-sm text-muted-foreground mb-4", children: i.venue }), v.jsx("ul", { className: "space-y-2", children: i.highlights.map((o, r) => v.jsxs("li", { className: "flex items-start gap-2 text-sm text-muted-foreground", children: [v.jsx("div", { className: "w-1.5 h-1.5 rounded-full bg-gold mt-2 shrink-0" }), v.jsx("span", { children: o })] }, r)) })] })] }) }, i.title)) })] })] });
}
const G2 = { cpu: t2, bot: Xb, server: _2, code: xr, wrench: S0, globe: o2 };
function k2() {
  const { t: a } = Sn();
  return v.jsxs("section", { id: "skills", className: "py-24 relative", children: [v.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-card/20 via-background to-card/20" }), v.jsxs("div", { className: "max-w-6xl mx-auto px-6 relative", children: [v.jsxs("div", { className: "text-center mb-16", children: [v.jsxs("div", { className: "reveal-up inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/20 mb-6", children: [v.jsx(S0, { className: "w-4 h-4 text-gold" }), v.jsx("span", { className: "text-sm text-gold font-medium", children: a.skills.badge })] }), v.jsx("h2", { className: "reveal-up text-display text-foreground mb-4", children: a.skills.title }), v.jsx("p", { className: "reveal-up text-body text-muted-foreground max-w-2xl mx-auto", children: a.skills.subtitle })] }), v.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16", children: a.skills.categories.map((i, u) => {
    const o = G2[i.icon];
    return v.jsxs("div", { className: "reveal-up card-hover rounded-3xl bg-card/50 border border-gold/10 p-8", "data-reveal-delay": u * 80, children: [v.jsxs("div", { className: "flex items-center gap-3 mb-6", children: [v.jsx("div", { className: "w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center", children: v.jsx(o, { className: "w-5 h-5 text-gold" }) }), v.jsx("h3", { className: "text-headline text-foreground", children: i.title })] }), v.jsx("div", { className: "space-y-6", children: i.groups.map((r) => v.jsxs("div", { children: [v.jsx("p", { className: "text-sm text-gold font-medium mb-2", children: r.name }), v.jsx("div", { className: "flex flex-wrap gap-2", children: r.items.map((d) => v.jsx("span", { className: "px-3 py-1.5 rounded-lg bg-muted/50 text-muted-foreground text-sm border border-gold/10 hover:border-gold/30 transition-colors", children: d }, d)) })] }, r.name)) })] }, i.title);
  }) }), v.jsxs("div", { className: "reveal-up", "data-reveal-delay": "300", children: [v.jsx("h3", { className: "text-headline text-foreground text-center mb-8", children: a.skills.certTitle }), v.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto", children: a.skills.certificates.map((i) => v.jsxs("div", { className: "card-hover rounded-2xl bg-card/50 border border-gold/10 p-6 flex items-center gap-4", children: [v.jsx("div", { className: "w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center shrink-0", children: v.jsx(vr, { className: "w-6 h-6 text-gold" }) }), v.jsxs("div", { children: [v.jsx("h4", { className: "text-foreground font-medium", children: i.title }), v.jsx("p", { className: "text-sm text-muted-foreground", children: i.description })] })] }, i.title)) })] })] })] });
}
const Y2 = [v0, z2, x0, vr];
function Q2() {
  const { t: a } = Sn(), [i, u] = $.useState(false), o = a.contact.info;
  return v.jsxs("section", { id: "summary", className: "py-24 relative", children: [v.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-card/20 via-background to-card/20" }), v.jsxs("div", { className: "max-w-6xl mx-auto px-6 relative", children: [v.jsxs("div", { className: "text-center mb-16", children: [v.jsxs("div", { className: "reveal-up inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/20 mb-6", children: [v.jsx(M2, { className: "w-4 h-4 text-gold" }), v.jsx("span", { className: "text-sm text-gold font-medium", children: a.summary.badge })] }), v.jsx("h2", { className: "reveal-up text-display text-foreground", children: a.summary.title })] }), v.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-12 items-start", children: [v.jsxs("div", { className: "reveal-up space-y-6", children: [v.jsx("div", { className: "rounded-3xl bg-card/50 border border-gold/10 p-8 space-y-6", children: a.summary.paragraphs.map((r, d) => v.jsx("p", { className: "text-body text-foreground/90 leading-relaxed", children: r }, d)) }), v.jsxs("div", { className: "rounded-3xl bg-gradient-to-br from-gold/10 to-gold/5 border border-gold/20 p-8", children: [v.jsx("h3", { className: "text-headline text-foreground mb-4", children: a.summary.advantagesTitle }), v.jsx("p", { className: "text-body text-muted-foreground leading-relaxed", children: a.summary.advantages })] })] }), v.jsxs("div", { className: "reveal-up grid grid-cols-1 sm:grid-cols-2 gap-6", "data-reveal-delay": "100", children: [a.summary.highlights.map((r, d) => {
    const m = Y2[d] ?? v0;
    return v.jsxs("div", { className: "card-hover rounded-2xl bg-card/50 border border-gold/10 p-6", children: [v.jsx("div", { className: "w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center mb-4", children: v.jsx(m, { className: "w-5 h-5 text-gold" }) }), v.jsx("h4", { className: "text-foreground font-medium mb-2", children: r.title }), v.jsx("p", { className: "text-sm text-muted-foreground", children: r.description })] }, r.title);
  }), v.jsxs("div", { className: "sm:col-span-2 rounded-2xl bg-gradient-to-r from-gold/20 to-gold/10 border border-gold/20 p-6 text-center", children: [v.jsx("p", { className: "text-foreground font-medium mb-2", children: a.summary.ctaTitle }), v.jsx("p", { className: "text-sm text-muted-foreground mb-4", children: a.summary.ctaDesc }), v.jsx("button", { onClick: () => u(true), className: "btn-apple inline-flex items-center gap-2 text-sm", children: a.summary.ctaButton })] })] })] })] }), i && v.jsxs("div", { className: "fixed inset-0 z-[60] flex items-center justify-center p-4", onClick: () => u(false), children: [v.jsx("div", { className: "absolute inset-0 bg-black/60 backdrop-blur-sm" }), v.jsxs("div", { className: "relative w-full max-w-md rounded-3xl bg-card border border-gold/20 p-8 shadow-2xl", onClick: (r) => r.stopPropagation(), children: [v.jsx("button", { onClick: () => u(false), "aria-label": "Close", className: "absolute top-4 right-4 p-2 rounded-full bg-muted/50 text-muted-foreground hover:text-gold hover:bg-gold/10 transition-colors", children: v.jsx(_0, { className: "w-5 h-5" }) }), v.jsxs("div", { className: "text-center mb-8", children: [v.jsx("div", { className: "w-16 h-16 rounded-2xl bg-gold/10 flex items-center justify-center mx-auto mb-4", children: v.jsx(ir, { className: "w-8 h-8 text-gold" }) }), v.jsx("h3", { className: "text-headline text-foreground", children: a.contact.modalTitle }), v.jsx("p", { className: "text-sm text-muted-foreground mt-2", children: a.contact.modalSubtitle })] }), v.jsxs("div", { className: "space-y-4", children: [v.jsxs("a", { href: `mailto:${o.email}`, className: "flex items-center gap-4 p-4 rounded-2xl bg-muted/30 border border-gold/10 hover:border-gold/30 hover:bg-gold/5 transition-all group", children: [v.jsx("div", { className: "w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center shrink-0", children: v.jsx(ir, { className: "w-5 h-5 text-gold" }) }), v.jsxs("div", { className: "flex-1 min-w-0", children: [v.jsx("p", { className: "text-xs text-muted-foreground", children: a.contact.emailLabel }), v.jsx("p", { className: "text-foreground font-medium truncate group-hover:text-gold transition-colors", children: o.email })] })] }), v.jsx(ResumeLink, { copy: a.contact }), v.jsxs("a", { href: o.githubUrl, target: "_blank", rel: "noopener noreferrer", className: "flex items-center gap-4 p-4 rounded-2xl bg-muted/30 border border-gold/10 hover:border-gold/30 hover:bg-gold/5 transition-all group", children: [v.jsx("div", { className: "w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center shrink-0", children: v.jsx(Sr, { className: "w-5 h-5 text-gold" }) }), v.jsxs("div", { className: "flex-1 min-w-0", children: [v.jsx("p", { className: "text-xs text-muted-foreground", children: a.contact.githubLabel }), v.jsx("p", { className: "text-foreground font-medium truncate group-hover:text-gold transition-colors", children: o.github })] })] }), v.jsxs("div", { className: "flex items-center gap-4 p-4 rounded-2xl bg-muted/30 border border-gold/10", children: [v.jsx("div", { className: "w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center shrink-0", children: v.jsx(_r, { className: "w-5 h-5 text-gold" }) }), v.jsxs("div", { className: "flex-1 min-w-0", children: [v.jsx("p", { className: "text-xs text-muted-foreground", children: a.contact.locationLabel }), v.jsx("p", { className: "text-foreground font-medium truncate", children: o.location })] })] })] }), v.jsx("p", { className: "text-center text-xs text-muted-foreground mt-6", children: a.contact.hint })] })] })] });
}
function V2() {
  const { lang: a, t: i, toggle: u } = Sn(), [o, r] = $.useState(false), [d, m] = $.useState(false), p = [{ label: i.nav.education, href: "#education" }, { label: i.nav.experience, href: "#experience" }, { label: i.nav.projects, href: "#projects" }, { label: i.nav.publications, href: "#publications" }, { label: i.nav.skills, href: "#skills" }, { label: i.nav.summary, href: "#summary" }];
  $.useEffect(() => {
    const h = () => r(window.scrollY > 50);
    return window.addEventListener("scroll", h), () => window.removeEventListener("scroll", h);
  }, []);
  const g = (h) => {
    document.querySelector(h)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }), m(false);
  };
  return v.jsxs("header", { className: `fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${o ? "bg-background/80 backdrop-blur-xl border-b border-gold/10" : "bg-transparent"}`, children: [v.jsxs("nav", { className: "max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-4", children: [v.jsxs("div", { className: "flex items-center gap-3", children: [v.jsx("a", { href: "#", className: "text-lg md:text-xl font-semibold text-gold-gradient tracking-tight", onClick: (h) => {
    h.preventDefault(), window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }, children: i.brand }), v.jsx(ThemeButton, { lang: a }), v.jsxs("button", { onClick: u, "aria-label": "Switch language", title: a === "en" ? "切换为中文" : "Switch to English", className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gold/25 text-gold text-xs font-medium hover:bg-gold/10 hover:border-gold/50 transition-all duration-300", children: [v.jsx(d2, { className: "w-3.5 h-3.5" }), i.langToggle] })] }), v.jsx("div", { className: "hidden lg:flex items-center gap-7", children: p.map((h) => v.jsxs("button", { onClick: () => g(h.href), className: "text-sm text-muted-foreground hover:text-gold transition-colors duration-300 relative group whitespace-nowrap", children: [h.label, v.jsx("span", { className: "absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" })] }, h.href)) }), v.jsx("button", { className: "lg:hidden p-2 text-foreground hover:text-gold transition-colors", onClick: () => m(!d), "aria-label": "Toggle menu", children: d ? v.jsx(_0, { size: 24 }) : v.jsx(p2, { size: 24 }) })] }), d && v.jsx("div", { className: "lg:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-gold/10", children: v.jsx("div", { className: "px-6 py-4 flex flex-col gap-2", children: p.map((h) => v.jsx("button", { onClick: () => g(h.href), className: "text-left text-foreground hover:text-gold transition-colors py-2", children: h.label }, h.href)) }) })] });
}
function X2() {
  const { t: a } = Sn(), i = (/* @__PURE__ */ new Date()).getFullYear();
  return v.jsx("footer", { className: "border-t border-gold/10 bg-card/30", children: v.jsxs("div", { className: "max-w-6xl mx-auto px-6 py-12", children: [v.jsxs("div", { className: "flex flex-col md:flex-row items-center justify-between gap-6", children: [v.jsxs("div", { className: "text-center md:text-left", children: [v.jsx("p", { className: "text-gold-gradient font-semibold text-lg", children: a.brand }), v.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: a.footer.tagline })] }), v.jsxs("div", { className: "flex items-center gap-6", children: [v.jsx("a", { href: a.contact.info.githubUrl, target: "_blank", rel: "noopener noreferrer", "aria-label": "GitHub", className: "p-2 rounded-full bg-muted/50 text-muted-foreground hover:text-gold hover:bg-gold/10 transition-all duration-300", children: v.jsx(Sr, { size: 20 }) }), v.jsx("a", { href: `mailto:${a.contact.info.email}`, "aria-label": "Email", className: "p-2 rounded-full bg-muted/50 text-muted-foreground hover:text-gold hover:bg-gold/10 transition-all duration-300", children: v.jsx(ir, { size: 20 }) })] })] }), v.jsx("div", { className: "section-divider mt-8 mb-6" }), v.jsx("p", { className: "text-center text-muted-foreground text-sm", children: [a.footer.rights.replace("{year}", String(i)), " · ", v.jsx("a", { href: "https://meoo.com", target: "_blank", rel: "noopener noreferrer", children: "By Meoo 秒悟" })] })] }) });
}
function Z2() {
  return v.jsx(Ub, { children: v.jsxs("div", { className: "min-h-screen bg-background", children: [v.jsx(V2, {}), v.jsxs("main", { children: [v.jsx(D2, {}), v.jsx(U2, {}), v.jsx(L2, {}), v.jsx(B2, {}), v.jsx(q2, {}), v.jsx(k2, {}), v.jsx(Q2, {})] }), v.jsx(X2, {})] }) });
}
const xi = ".reveal, .reveal-up, .reveal-left, .reveal-right, .reveal-zoom, .animate-on-scroll, [data-reveal]", pn = "reveal-ready", Tr = "visible", vg = "reveal-engine-style", $2 = `
html.${pn} :is(${xi}) {
  opacity: 0;
  transition: opacity 0.6s ease-out, transform 0.6s ease-out;
  transition-delay: var(--reveal-delay, 0ms);
}
html.${pn} :is(.reveal, .reveal-up, .animate-on-scroll, [data-reveal]:not([class*="reveal-"])) { transform: translateY(24px); }
html.${pn} .reveal-left { transform: translateX(-32px); }
html.${pn} .reveal-right { transform: translateX(32px); }
html.${pn} .reveal-zoom { transform: scale(0.94); }
html.${pn} :is(${xi}).${Tr} {
  opacity: 1;
  transform: none;
}
@media (prefers-reduced-motion: reduce) {
  html.${pn} :is(${xi}) {
    opacity: 1;
    transform: none;
    transition: none;
  }
}
`;
function W2(a) {
  a.classList.add(Tr);
}
function tx(a) {
  const i = a.getAttribute("data-reveal-delay");
  if (i && a instanceof HTMLElement) {
    const u = Number.parseInt(i, 10);
    Number.isFinite(u) && u > 0 && a.style.setProperty("--reveal-delay", `${Math.min(u, 2e3)}ms`);
  }
}
function bg() {
  if (document.getElementById(vg)) return;
  const a = document.createElement("style");
  a.id = vg, a.textContent = $2, document.head.appendChild(a), document.documentElement.classList.add(pn);
  const i = new IntersectionObserver((m) => {
    for (const p of m) p.isIntersecting && (W2(p.target), i.unobserve(p.target));
  }, { threshold: 0.1, rootMargin: "0px 0px -10% 0px" }), u = /* @__PURE__ */ new WeakSet(), o = (m) => {
    u.has(m) || m.classList.contains(Tr) || (u.add(m), tx(m), i.observe(m));
  }, r = (m) => {
    m instanceof Element && m.matches(xi) && o(m);
    for (const p of m.querySelectorAll(xi)) o(p);
  };
  r(document);
  const d = new MutationObserver((m) => {
    for (const p of m) {
      for (const g of p.addedNodes) g instanceof Element && r(g);
      p.type === "attributes" && p.target instanceof Element && r(p.target);
    }
  });
  d.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "data-reveal"] }), window.addEventListener("pagehide", (e) => {
    if (!e.persisted) {
      i.disconnect();
      d.disconnect();
    }
  });
}
function ex() {
  if (!(typeof window > "u" || typeof document > "u")) try {
    if (typeof IntersectionObserver > "u") return;
    document.body ? bg() : document.addEventListener("DOMContentLoaded", () => bg(), { once: true });
  } catch (a) {
    document.documentElement.classList.remove(pn);
    const i = a instanceof Error ? a.message : String(a);
    console.warn("[reveal-engine] 初始化失败，已降级为全部可见：", i);
  }
}
ex();

Iy.createRoot(document.getElementById("root")).render(v.jsx(Mi.StrictMode, { children: v.jsx(Z2, {}) }));
