"use strict";
(() => {
    var t = t => {
            throw TypeError(t)
        },
        e = (e, s, i) => s.has(e) || t("Cannot " + i),
        s = (t, s, i) => (e(t, s, "read from private field"), i ? i.call(t) : s.get(t)),
        i = (e, s, i) => s.has(e) ? t("Cannot add the same private member more than once") : s instanceof WeakSet ? s.add(e) : s.set(e, i),
        a = (t, s, i, a) => (e(t, s, "write to private field"), a ? a.call(t, i) : s.set(t, i), i),
        r = (t, s, i) => (e(t, s, "access private method"), i);

    function l(t) {
        return document.createElementNS("http://www.w3.org/2000/svg", t)
    }

    function h(t, e) {
        Object.entries(t).forEach((([t, s]) => null != s && e(t, s)))
    }
    var n, o, c, u, f, d, m = ["monochrome", "hierarchical", "palette", "multicolor"],
        p = ["ultralight", "thin", "light", "regular", "medium", "semibold", "bold", "heavy", "black"],
        b = ["small", "medium", "large"],
        w = class t {
            constructor() {
                i(this, f), this.props = {
                    endpoint: t.endpoint,
                    mode: m[0],
                    weight: p[3],
                    scale: b[1],
                    locale: navigator.language
                }, this.key = "_", i(this, n, "_"), i(this, o), i(this, c, []), i(this, u, .3), globalThis.sfsymbolsCacheV6 = globalThis.sfsymbolsCacheV6 || new Map, globalThis.sfsymbolsSequence = globalThis.sfsymbolsSequence || 1, a(this, o, globalThis.sfsymbolsCacheV6)
            }
            async init(t, e) {
                if (!t.meta && !t.name || !e) return;
                r(this, f, d).call(this, t);
                let s = s => e.dispatchEvent(new CustomEvent(s, {
                    bubbles: !0,
                    detail: {
                        name: t.name,
                        key: this.key
                    }
                }));
                try {
                    let i = t.meta ? "object" == typeof t.meta ? t.meta : JSON.parse(function(t) {
                        let e = t;
                        return k.forEach((([t, s]) => e = e.replaceAll(s, t))), e
                    }(t.meta)) : await this.load(t);
                    a(this, n, e.id || `${i.id}_${sfsymbolsSequence++}`), "H" == i.id[2] && a(this, u, .25), e.replaceChildren(this.render(i)), this.updateThreshold(t.threshold), s("symbol-load")
                } catch (t) {
                    e.replaceChildren(this.renderError(t.message)), s("symbol-error")
                }
            }
            load(e) {
                if (e.name) {
                    r(this, f, d).call(this, e);
                    try {
                        return s(this, o).has(this.key) || s(this, o).set(this.key, fetch(new URL(`${t.version}/s/${this.key}`, this.props.endpoint), {
                            credentials: "omit"
                        }).then((t => {
                            if (t.ok) return t.json();
                            throw new Error(t.statusText || t.status)
                        }))), s(this, o).get(this.key)
                    } catch (t) {
                        throw s(this, o).delete(this.key), t
                    }
                }
            }
            updateThreshold(t) {
                s(this, c).length && (isNaN(t ?? NaN) ? s(this, c).forEach((t => t.setAttribute("opacity", t.dataset.a))) : s(this, c).forEach((e => e.setAttribute("opacity", e.dataset.t - t <= 0 ? 1 : s(this, u)))))
            }
            render({
                id: t,
                width: e,
                height: i,
                paths: a,
                masks: r,
                layers: o,
                vcc: u,
                rotate: f,
                turn: d,
                deg: m,
                rtl: p
            }) {
                let b = (t, e) => `${s(this,n)}_${t}${e}`,
                    w = t => b("p", t),
                    g = t => b("m", t),
                    y = b("r", 0),
                    v = l("svg");
                v.setAttribute("viewBox", `0 0 ${e} ${i}`), h({
                    width: e / 100 + "em",
                    overflow: "visible"
                }, ((t, e) => v.style.setProperty(t, e)));
                let $ = l("defs");
                a.forEach(((t, e) => {
                    let s = l("path");
                    s.id = w(e), s.setAttribute("d", t), $.append(s)
                }));
                let k = l("g"),
                    T = l("g");
                T.classList.add("sa-helper"), k.append(T);
                let M = 0;
                s(this, c).length = 0;
                let C = [],
                    W = ({
                        p: e,
                        pm: i,
                        c: a,
                        a: r,
                        g: n,
                        t: o,
                        r: u,
                        cx: f,
                        cy: d,
                        f: m = 0
                    }) => {
                        let p = l("use");
                        if (p.setAttribute("href", `#${w(e)}`), null != i && p.setAttribute("mask", `url(#${g(i)})`), a) {
                            let e = "var(--s-primary, currentColor)";
                            a.startsWith("#") ? e = a : ["primary", "secondary", "tertiary"].includes(a) ? "P" == t[2] && "primary" != a && (e = "var(--s-secondary, currentColor)", "tertiary" == a && (e = `var(--s-tertiary, ${e})`)) : e = `var(--s-${a}, ${"label"==a?"gray":"label-s"==a?"silver":"label-t"==a?"#dcdcdc":a})`, p.setAttribute("fill", e)
                        }
                        return r && p.setAttribute("opacity", r), C.push(p), null != o && s(this, c).push(p), null != n && (M = Math.max(M, n + 1)), h({
                            a: r,
                            g: n,
                            t: o,
                            r: u,
                            p: 1 & m || null,
                            s: 2 & m || null,
                            b: 4 & m || null
                        }, ((t, e) => p.dataset[t] = e)), h({
                            a: r,
                            g: n,
                            t: o,
                            r: u,
                            cx: f,
                            cy: d
                        }, ((t, e) => p.style.setProperty(`--sa-${t}`, e))), p
                    };
                if (r) {
                    let t = l("rect");
                    t.id = y, h({
                        x: -499,
                        y: -499,
                        width: 999,
                        height: 999,
                        fill: "#fff"
                    }, ((e, s) => t.setAttribute(e, s))), $.append(t), r.forEach(((e, s) => {
                        let i = l("mask");
                        i.id = g(s);
                        let a = l("use");
                        a.setAttribute("href", `#${t.id}`), i.append(a), e.forEach((t => i.append(W(t)))), k.append(i)
                    }))
                }
                o.forEach((t => {
                    let e = l("g");
                    null != t.m && e.setAttribute("mask", `url(#${g(t.m)})`), e.append(W(t)), k.append(e)
                }));
                let x = s(this, c).length || null;
                return h({
                    sa: "play",
                    v: x,
                    vcc: u
                }, ((t, e) => k.dataset[t] = e)), h({
                    m: M,
                    v: x,
                    w: e,
                    h: i,
                    rotate: f,
                    turn: d,
                    deg: m,
                    rtl: p
                }, ((t, e) => k.style.setProperty(`--sa-${t}`, e))), v.append($, k), T.addEventListener("animationend", (() => {
                    k.dataset.sa = "none", k.getBoundingClientRect(), k.dataset.sa = "play"
                })), T.addEventListener("transitionstart", (() => {
                    C.forEach((t => t.dataset.play = "none"))
                })), k.addEventListener("animationiteration", (t => {
                    k.closest(".sa-graceful-stop") && (t.target.dataset.play = "outro")
                })), v
            }
            renderError(t) {
                let e = document.createElement("span");
                return e.title = t, e.append("⚠️"), e
            }
        };
    n = new WeakMap, o = new WeakMap, c = new WeakMap, u = new WeakMap, f = new WeakSet, d = function(t) {
        m.includes(t.mode) && (this.props.mode = t.mode), p.includes(t.weight) && (this.props.weight = t.weight), b.includes(t.scale) && (this.props.scale = t.scale), t.locale && (this.props.locale = t.locale), t.endpoint && (this.props.endpoint = t.endpoint), this.key = `${t.name}?m=${this.props.mode}&w=${this.props.weight}&s=${this.props.scale}&l=${this.props.locale}`
    }, w.version = "v6.beta", w.endpoint = "https://sf-saas.cdn-apple.com";
    var g, y, v, $ = w,
        k = [
            ['":"', ":"],
            ['","', "_"],
            ['":', "="],
            [',"', ";"],
            ['},{"', ")("],
            ['{"', "("],
            ["}", ")"],
            ['"', "+"]
        ];
    var T = class {
        constructor() {
            this.preferMagicReplace = !0, this.reverse = !1, i(this, g), i(this, y), i(this, v, [])
        }
        init(t) {
            s(this, g) || (a(this, g, t), s(this, g).addEventListener("symbol-load", (e => {
                e.target.dataset.name = e.detail.name;
                let [i, r] = t.children;
                i && !i.dataset.name || r && !r.dataset.name || (a(this, v, Array.from(t.querySelectorAll("[data-sa]"))), a(this, y, function(t, e, s) {
                    let i = t.dataset.name || "",
                        a = e ?.dataset.name || "",
                        r = t.querySelectorAll("[data-s]");
                    if (e) {
                        let l = e.querySelectorAll("[data-s]");
                        if (r.length && !l.length && x(i) == a) return t.dataset.mr = "1", e.dataset.mr = "b", M(r, s[0]), "slash";
                        if (l.length && !r.length && x(a) == i) return t.dataset.mr = "b", e.dataset.mr = "2", M(l, s[1]), "slash"
                    } else if (r.length) return t.dataset.mr = "2", M(r, s[0]), "slash";
                    let l = t.querySelectorAll("mask [data-b]");
                    if (e) {
                        let r = _(i),
                            h = E(i.slice(0, i.length - r.length)),
                            n = _(a);
                        if (h != E(a.slice(0, a.length - n.length)) || r != n) return;
                        let o = e.querySelectorAll("mask [data-b]");
                        if (l.length && o.length) return t.dataset.mr = "1", e.dataset.mr = "2", C(l, s[0]), C(o, s[1]), "badge-replace";
                        if (l.length) return t.dataset.mr = "1", e.dataset.mr = "b", C(l, s[0]), W(e, t), "badge";
                        if (o.length) return t.dataset.mr = "b", e.dataset.mr = "2", C(o, s[1]), W(t, e), "badge"
                    } else if (l.length) return t.dataset.mr = "2", C(l, s[0]), "badge"
                }(i, r, s(this, v))), this.play())
            })))
        }
        play() {
            if (s(this, g) && (s(this, g).classList.add("replace"), s(this, y))) {
                s(this, g).classList.toggle(s(this, y), this.preferMagicReplace), s(this, g).classList.toggle("reverse", this.reverse);
                for (let t of s(this, v)) t.dataset.sa = "none";
                s(this, g).getBoundingClientRect();
                for (let t of s(this, v)) t.dataset.sa = "play"
            }
        }
    };

    function M(t, e) {
        if ("y" != e.dataset.injected) {
            for (let s of t) {
                let t = l("clipPath");
                if (t.id = s.getAttribute("href").slice(1) + "_cp", t.append(s.cloneNode(), s.cloneNode()), s.insertAdjacentElement("afterend", t), s.closest("mask")) s.setAttribute("clip-path", `url(#${t.id})`);
                else {
                    let i = s.getBBox();
                    e.style.setProperty("--sa-s-w", i.width), e.style.setProperty("--sa-s-h", i.height);
                    let a = l("g");
                    a.append(s.cloneNode(), s.cloneNode()), a.setAttribute("clip-path", `url(#${t.id})`), t.insertAdjacentElement("afterend", a), s.setAttribute("fill", "none")
                }
            }
            e.dataset.injected = "y"
        }
    }

    function C(t, e) {
        for (let s of t) {
            let t = s.getBBox();
            e.style.setProperty("--sa-b-cx", t.x + t.width / 2), e.style.setProperty("--sa-b-cy", t.y + t.height / 2)
        }
    }

    function W(t, e) {
        e.querySelectorAll("[data-g]").forEach((t => t.style.setProperty("--sa-a-b", null))), t.querySelectorAll("use[opacity]").forEach((s => {
            let i = t.querySelector(s.getAttribute("href")),
                a = e.querySelector(`[d="${i.getAttribute("d")}"]`);
            if (a) {
                let t = e.querySelector(`[href="#${a.id}"]`);
                t && t.style.setProperty("--sa-a-b", s.getAttribute("opacity"))
            }
        }))
    }

    function x(t) {
        return t.replace(".slash", "")
    }

    function E(t) {
        let e = t.match(/\.(?:triangle)?badge(\.|$)/);
        return e ? t.slice(0, e.index) : t
    }

    function _(t) {
        let e = t.match(/\.(fill|rtl|el|ar|he|hi|ja|ko|th|zh|es|it|ru)$/);
        return e ? e[0] : ""
    }
    g = new WeakMap, y = new WeakMap, v = new WeakMap;
    var N = class extends HTMLElement {
        constructor() {
            super(), this.props = { ...window.sfsymbolsOptions
            }, this.core = new $
        }
        attributeChangedCallback(t, e, s) {
            if (this.props[t] = s, "threshold" == t) return this.core.updateThreshold(s);
            clearTimeout(this.tick), this.tick = setTimeout((() => this.core.init(this.props, this)))
        }
        connectedCallback() {
            this.style.display = this.style.display || "inline-flex"
        }
    };
    N.observedAttributes = ["name", "mode", "weight", "scale", "locale", "threshold", "meta"];
    var j = class extends HTMLElement {
        constructor() {
            super(), this.mr = new T, this.mr.init(this)
        }
        attributeChangedCallback(t, e, s) {
            "prefer-magic-replace" == t ? this.mr.preferMagicReplace = "true" == s : "reverse" == t && (this.mr.reverse = "true" == s), clearTimeout(this.tick), this.tick = setTimeout((() => this.mr.play()))
        }
    };
    j.observedAttributes = ["prefer-magic-replace", "reverse"],
        function(t = {}) {
            window.sfsymbolsOptions = window.sfsymbolsOptions || {}, Object.assign(window.sfsymbolsOptions, t);
            try {
                customElements.define("sf-symbol", N), customElements.define("sf-replace", j)
            } catch (t) {
                console.warn(t)
            }
        }({
            endpoint: document.currentScript ? new URL(document.currentScript.src).origin : "https://sfss.cdn-apple.com",
            ...window.sfsymbolsOptions,
            ...document.currentScript ?.dataset
        })
})();