// node_modules/@lit/reactive-element/css-tag.js
var h = globalThis, g = h.ShadowRoot && (h.ShadyCSS === void 0 || h.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, v = Symbol(), ne = /* @__PURE__ */ new WeakMap(), i = class {
	constructor(e, t, n) {
		if (this._$cssResult$ = !0, n !== v) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
		this.cssText = e, this.t = t;
	}
	get styleSheet() {
		let e = this.o, t = this.t;
		if (g && e === void 0) {
			let n = t !== void 0 && t.length === 1;
			n && (e = ne.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && ne.set(t, e));
		}
		return e;
	}
	toString() {
		return this.cssText;
	}
}, a = (e) => new i(typeof e == "string" ? e : e + "", void 0, v), o = (e, ...t) => new i(e.length === 1 ? e[0] : t.reduce((t, n, r) => t + ((e) => {
	if (!0 === e._$cssResult$) return e.cssText;
	if (typeof e == "number") return e;
	throw Error("Value passed to 'css' function must be a 'css' function result: " + e + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
})(n) + e[r + 1], e[0]), e, v), s = (e, t) => {
	if (g) e.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
	else for (let n of t) {
		let t = document.createElement("style"), r = h.litNonce;
		r !== void 0 && t.setAttribute("nonce", r), t.textContent = n.cssText, e.appendChild(t);
	}
}, c = g ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
	let t = "";
	for (let n of e.cssRules) t += n.cssText;
	return a(t);
})(e) : e, 
// node_modules/@lit/reactive-element/reactive-element.js
{ is: l, defineProperty: u, getOwnPropertyDescriptor: d, getOwnPropertyNames: f, getOwnPropertySymbols: p, getPrototypeOf: m } = Object, e = globalThis, t = e.trustedTypes, _ = t ? t.emptyScript : "", n = e.reactiveElementPolyfillSupport, y = (e, t) => e, b = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? _ : null;
				break;
			case Object:
			case Array: e = e == null ? e : JSON.stringify(e);
		}
		return e;
	},
	fromAttribute(e, t) {
		let n = e;
		switch (t) {
			case Boolean:
				n = e !== null;
				break;
			case Number:
				n = e === null ? null : Number(e);
				break;
			case Object:
			case Array: try {
				n = JSON.parse(e);
			} catch {
				n = null;
			}
		}
		return n;
	}
}, x = (e, t) => !l(e, t), ee = {
	attribute: !0,
	type: String,
	converter: b,
	reflect: !1,
	useDefault: !1,
	hasChanged: x
};
Symbol.metadata ??= Symbol("metadata"), e.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var te = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = ee) {
		if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
			let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
			r !== void 0 && u(this.prototype, e, r);
		}
	}
	static getPropertyDescriptor(e, t, n) {
		let { get: r, set: i } = d(this.prototype, e) ?? {
			get() {
				return this[t];
			},
			set(e) {
				this[t] = e;
			}
		};
		return {
			get: r,
			set(t) {
				let a = r?.call(this);
				i?.call(this, t), this.requestUpdate(e, a, n);
			},
			configurable: !0,
			enumerable: !0
		};
	}
	static getPropertyOptions(e) {
		return this.elementProperties.get(e) ?? ee;
	}
	static _$Ei() {
		if (this.hasOwnProperty(y("elementProperties"))) return;
		let e = m(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(y("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(y("properties"))) {
			let e = this.properties, t = [...f(e), ...p(e)];
			for (let n of t) this.createProperty(n, e[n]);
		}
		let e = this[Symbol.metadata];
		if (e !== null) {
			let t = litPropertyMetadata.get(e);
			if (t !== void 0) for (let [e, n] of t) this.elementProperties.set(e, n);
		}
		this._$Eh = /* @__PURE__ */ new Map();
		for (let [e, t] of this.elementProperties) {
			let n = this._$Eu(e, t);
			n !== void 0 && this._$Eh.set(n, e);
		}
		this.elementStyles = this.finalizeStyles(this.styles);
	}
	static finalizeStyles(e) {
		let t = [];
		if (Array.isArray(e)) {
			let n = new Set(e.flat(1 / 0).reverse());
			for (let e of n) t.unshift(c(e));
		} else e !== void 0 && t.push(c(e));
		return t;
	}
	static _$Eu(e, t) {
		let n = t.attribute;
		return !1 === n ? void 0 : typeof n == "string" ? n : typeof e == "string" ? e.toLowerCase() : void 0;
	}
	constructor() {
		super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
	}
	_$Ev() {
		this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
	}
	addController(e) {
		(this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
	}
	removeController(e) {
		this._$EO?.delete(e);
	}
	_$E_() {
		let e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
		for (let n of t.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
		e.size > 0 && (this._$Ep = e);
	}
	createRenderRoot() {
		let e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
		return s(e, this.constructor.elementStyles), e;
	}
	connectedCallback() {
		this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
	}
	enableUpdating(e) {}
	disconnectedCallback() {
		this._$EO?.forEach((e) => e.hostDisconnected?.());
	}
	attributeChangedCallback(e, t, n) {
		this._$AK(e, n);
	}
	_$ET(e, t) {
		let n = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, n);
		if (r !== void 0 && !0 === n.reflect) {
			let i = (n.converter?.toAttribute === void 0 ? b : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? b : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? x)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
			this.C(e, t, n);
		}
		!1 === this.isUpdatePending && (this._$ES = this._$EP());
	}
	C(e, t, { useDefault: n, reflect: r, wrapped: i }, a) {
		n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), !0 !== i || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), !0 === r && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
	}
	async _$EP() {
		this.isUpdatePending = !0;
		try {
			await this._$ES;
		} catch (e) {
			Promise.reject(e);
		}
		let e = this.scheduleUpdate();
		return e != null && await e, !this.isUpdatePending;
	}
	scheduleUpdate() {
		return this.performUpdate();
	}
	performUpdate() {
		if (!this.isUpdatePending) return;
		if (!this.hasUpdated) {
			if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
				for (let [e, t] of this._$Ep) this[e] = t;
				this._$Ep = void 0;
			}
			let e = this.constructor.elementProperties;
			if (e.size > 0) for (let [t, n] of e) {
				let { wrapped: e } = n, r = this[t];
				!0 !== e || this._$AL.has(t) || r === void 0 || this.C(t, void 0, n, r);
			}
		}
		let e = !1, t = this._$AL;
		try {
			(e = this.shouldUpdate(t)) ? (this.willUpdate(t), this._$EO?.forEach((e) => e.hostUpdate?.()), this.update(t)) : this._$EM();
		} catch (t) {
			throw e = !1, this._$EM(), t;
		}
		e && this._$AE(t);
	}
	willUpdate(e) {}
	_$AE(e) {
		this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
	}
	_$EM() {
		this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
	}
	get updateComplete() {
		return this.getUpdateComplete();
	}
	getUpdateComplete() {
		return this._$ES;
	}
	shouldUpdate(e) {
		return !0;
	}
	update(e) {
		this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
	}
	updated(e) {}
	firstUpdated(e) {}
};
te.elementStyles = [], te.shadowRootOptions = { mode: "open" }, te[y("elementProperties")] = /* @__PURE__ */ new Map(), te[y("finalized")] = /* @__PURE__ */ new Map(), n?.({ ReactiveElement: te }), (e.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/lit-html/lit-html.js
var r = globalThis, S = (e) => e, C = r.trustedTypes, re = C ? C.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, w = "$lit$", T = `lit$${Math.random().toFixed(9).slice(2)}$`, ie = "?" + T, ae = `<${ie}>`, E = document, oe = () => E.createComment(""), se = (e) => e === null || typeof e != "object" && typeof e != "function", ce = Array.isArray, le = (e) => ce(e) || typeof e?.[Symbol.iterator] == "function", ue = "[ 	\n\f\r]", de = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, et = /-->/g, tt = />/g, nt = RegExp(`>|${ue}(?:([^\\s"'>=/]+)(${ue}*=${ue}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), rt = /'/g, it = /"/g, at = /^(?:script|style|textarea|title)$/i, ot = (e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}), D = ot(1), st = ot(2), ct = Symbol.for("lit-noChange"), O = Symbol.for("lit-nothing"), lt = /* @__PURE__ */ new WeakMap(), ut = E.createTreeWalker(E, 129);
function dt(e, t) {
	if (!ce(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return re === void 0 ? t : re.createHTML(t);
}
var en = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = de;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, (c = o.exec(n)) !== null);) u = o.lastIndex, o === de ? c[1] === "!--" ? o = et : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = nt) : (at.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = nt) : o = tt : o === nt ? c[0] === ">" ? (o = i ?? de, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? nt : c[3] === "\"" ? it : rt) : o === it || o === rt ? o = nt : o === et || o === tt ? o = de : (o = nt, i = void 0);
		let d = o === nt && e[t + 1].startsWith("/>") ? " " : "";
		a += o === de ? n + ae : l >= 0 ? (r.push(s), n.slice(0, l) + w + n.slice(l) + T + d) : n + T + (l === -2 ? t : d);
	}
	return [dt(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, tn = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = en(t, n);
		if (this.el = e.createElement(l, r), ut.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = ut.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(w)) {
					let t = u[o++], n = i.getAttribute(e).split(T), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? sn : r[1] === "?" ? cn : r[1] === "@" ? ln : on
					}), i.removeAttribute(e);
				} else e.startsWith(T) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (at.test(i.tagName)) {
					let e = i.textContent.split(T), t = e.length - 1;
					if (t > 0) {
						i.textContent = C ? C.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], oe()), ut.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], oe());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === ie) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(T, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += T.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = E.createElement("template");
		return n.innerHTML = e, n;
	}
};
function nn(e, t, n = e, r) {
	if (t === ct) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = se(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e))._$AT(e, n, r), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = nn(e, i._$AS(e, t.values), i, r)), t;
}
var rn = class {
	constructor(e, t) {
		this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
	}
	get parentNode() {
		return this._$AM.parentNode;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	u(e) {
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? E).importNode(t, !0);
		ut.currentNode = r;
		let i = ut.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new an(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new un(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = ut.nextNode(), a++);
		}
		return ut.currentNode = E, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, an = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = O, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
	}
	get parentNode() {
		let e = this._$AA.parentNode, t = this._$AM;
		return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
	}
	get startNode() {
		return this._$AA;
	}
	get endNode() {
		return this._$AB;
	}
	_$AI(e, t = this) {
		e = nn(this, e, t), se(e) ? e === O || e == null || e === "" ? (this._$AH !== O && this._$AR(), this._$AH = O) : e !== this._$AH && e !== ct && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? le(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== O && se(this._$AH) ? this._$AA.nextSibling.data = e : this.T(E.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = tn.createElement(dt(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new rn(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = lt.get(e.strings);
		return t === void 0 && lt.set(e.strings, t = new tn(e)), t;
	}
	k(t) {
		ce(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(oe()), this.O(oe()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = S(e).nextSibling;
			S(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, on = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = O, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = O;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = nn(this, e, t, 0), (a = !se(e) || e !== this._$AH && e !== ct) && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) (s = nn(this, r[n + o], t, o)) === ct && (s = this._$AH[o]), a ||= !se(s) || s !== this._$AH[o], s === O ? e = O : e !== O && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === O ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, sn = class extends on {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === O ? void 0 : e;
	}
}, cn = class extends on {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== O);
	}
}, ln = class extends on {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = nn(this, e, t, 0) ?? O) === ct) return;
		let n = this._$AH, r = e === O && n !== O || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== O && (n === O || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, un = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		nn(this, e);
	}
}, dn = {
	M: w,
	P: T,
	A: ie,
	C: 1,
	L: en,
	R: rn,
	D: le,
	V: nn,
	I: an,
	H: on,
	N: cn,
	U: ln,
	B: sn,
	F: un
};
(0, r.litHtmlPolyfillSupport)?.(tn, an), (r.litHtmlVersions ??= []).push("3.3.3");
var er = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new an(t.insertBefore(oe(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, 
// node_modules/lit-element/lit-element.js
tr = globalThis, k = class extends te {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = er(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return ct;
	}
};
k._$litElement$ = !0, k.finalized = !0, tr.litElementHydrateSupport?.({ LitElement: k }), (0, tr.litElementPolyfillSupport)?.({ LitElement: k }), (tr.litElementVersions ??= []).push("4.2.2");
// src/styles.js
var A = o`
  :host {
    --it-radius: var(--ha-card-border-radius, 20px);
    --it-surface: var(--card-background-color, #fff);
    --it-text: var(--primary-text-color, #1c1c1e);
    --it-muted: var(--secondary-text-color, #6e6e73);
    --it-accent: var(--primary-color, #ff8a3d);
    --it-on-accent: var(--text-primary-color, #fff);
    --it-divider: var(--divider-color, rgba(0, 0, 0, 0.12));
    /* Between rows of a list: lighter than the solid rule under a card's heading. */
    --it-row-rule: 1px dashed var(--it-divider);
    --it-soft: color-mix(in srgb, var(--it-accent) 12%, transparent);
    --it-warn: var(--warning-color, #f5a524);
    --it-error: var(--error-color, #e5484d);
    --it-ok: var(--success-color, #30a46c);
    /* Marks what a draft changed: HA's accent, so it stands apart from ordinary buttons. */
    --it-mark: var(--accent-color, #ff9800);
    --it-mark-soft: color-mix(in srgb, var(--it-mark) 24%, transparent);
    --it-error-soft: color-mix(in srgb, var(--it-error) 18%, transparent);
    --it-ok-soft: color-mix(in srgb, var(--it-ok) 18%, transparent);
    color: var(--it-text);
    font-family: var(--ha-font-family-body, var(--paper-font-body1_-_font-family, system-ui, sans-serif));
  }
  * { box-sizing: border-box; }
  .card {
    background: var(--it-surface);
    border-radius: var(--it-radius);
    box-shadow: var(--ha-card-box-shadow, 0 2px 12px rgba(0, 0, 0, 0.06));
    border: var(--ha-card-border-width, 0) solid var(--ha-card-border-color, var(--it-divider));
    padding: 20px;
  }
  h2 { font-size: 1.05rem; font-weight: 600; margin: 0 0 12px; }
  /* A card's heading is ruled off from its content. */
  .card > h2:first-child, .card > .head { padding-bottom: 12px; border-bottom: 1px solid var(--it-divider); }
  .muted { color: var(--it-muted); }
  .chip {
    display: inline-flex; align-items: center; gap: 4px;
    padding: 4px 12px; border-radius: 999px; font-size: 0.8rem;
    background: var(--it-soft); color: var(--it-text); border: none;
    font: inherit; font-size: 0.8rem; cursor: default;
  }
  button.chip { cursor: pointer; }
  .chip.active { background: var(--it-accent); color: var(--it-on-accent); }
  .btn {
    font: inherit; font-weight: 600; cursor: pointer; border: none;
    border-radius: 999px; padding: 10px 20px;
    background: var(--it-accent); color: var(--it-on-accent);
  }
  .btn.quiet { background: var(--it-soft); color: var(--it-text); }
  .btn.danger { background: transparent; color: var(--it-error); }
  .btn:disabled { opacity: 0.5; cursor: default; }
  input[type="text"], input[type="url"], input[type="search"], input[type="password"], textarea {
    width: 100%; font: inherit; color: var(--it-text);
    background: var(--input-fill-color, var(--secondary-background-color, #f2f2f7));
    border: 1px solid transparent; border-radius: 14px; padding: 12px 14px;
  }
  select, input[type="number"] {
    width: 100%; font: inherit; color: var(--it-text); padding: 10px 8px; border-radius: 12px;
    border: 1px solid transparent; background: var(--input-fill-color, var(--secondary-background-color, #f2f2f7));
  }
  input:focus, textarea:focus { outline: none; border-color: var(--it-accent); }
  label { display: block; font-size: 0.85rem; color: var(--it-muted); margin: 12px 0 6px; }
  .row { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
  .error { color: var(--it-error); margin: 12px 0; }
  .icon { background: none; border: none; color: inherit; cursor: pointer; padding: 12px; display: flex; border-radius: 50%; }
  .icon:hover { background: var(--it-soft); }
  .icon:disabled { opacity: 0.5; cursor: default; }
  /* Home Assistant's extended floating action button, and room for it below the content. */
  .fab { position: fixed; z-index: 3; right: calc(16px + env(safe-area-inset-right));
    bottom: calc(16px + env(safe-area-inset-bottom)); display: flex; align-items: center; gap: 8px;
    height: 56px; padding: 0 20px 0 16px; border: none; border-radius: 16px; cursor: pointer;
    font: inherit; font-weight: 600; background: var(--it-accent); color: var(--it-on-accent);
    box-shadow: 0 3px 5px -1px rgba(0, 0, 0, 0.2), 0 6px 10px rgba(0, 0, 0, 0.14); }
  .fab svg { width: 24px; height: 24px; fill: currentColor; }
  .fab-space { height: 72px; }
  .icon svg { width: 24px; height: 24px; fill: currentColor; }
  .banner {
    border-radius: 14px; padding: 12px 16px; margin-bottom: 16px;
    background: color-mix(in srgb, var(--it-warn) 18%, transparent);
  }
`, 
// src/i18n.js
nr = {
	en: {
		recipes: "Recipes",
		search: "Search recipes or tags",
		import: "Import",
		newRecipe: "New recipe",
		empty: "No recipes yet. Write one or import one from a web page to start.",
		back: "Back",
		ingredients: "Ingredients",
		steps: "Steps",
		notes: "Notes",
		variants: "Variants",
		minutes: "{n} min",
		variant: "Variant",
		stale: "The original changed since this translation was made.",
		retranslate: "Re-translate",
		keepTranslation: "Keep as is",
		keepTranslationHint: "This translation is still right: stop flagging it until the original changes again.",
		translateTo: "Translate to {lang}",
		adapt: "Adapt",
		translate: "Translate",
		adaptHint: "What should change? e.g. make it vegetarian, simplify, use metric",
		asVariant: "Save as a new variant",
		run: "Run",
		delete: "Delete",
		confirmDelete: "Delete this recipe?",
		confirmDeleteAll: "It has translations or variants. Delete them too?",
		importTitle: "Import from a web page",
		url: "Recipe URL",
		note: "Note for the AI (optional)",
		noteHint: "e.g. convert to metric, skip the dessert",
		working: "Working on it. AI actions can take a few minutes.",
		review: "Review before saving",
		newIngredients: "New ingredients",
		save: "Save",
		discard: "Discard",
		tokens: "{in} tokens in, {out} out",
		title: "Title",
		source: "Source",
		description: "Description",
		prepMinutes: "Prep (min)",
		cookMinutes: "Cook (min)",
		totalMinutes: "Total (min)",
		ingredient: "Ingredient",
		amount: "Amount",
		unit: "Unit",
		lineNote: "Note",
		section: "Section",
		remove: "Remove",
		addLine: "Ingredient",
		addStep: "Step",
		addSection: "Section",
		newSection: "Name of the new section",
		headingToStep: "Turn this heading back into a step",
		drag: "Drag to move",
		makeHeading: "Make this step a heading for the steps below it",
		sectionPlaceholder: "No section (type to name it)",
		tags: "Tags",
		tagSearch: "Search or add a tag",
		tagFilter: "Filter by tag",
		closeSearch: "Close search",
		add: "Add",
		addRecipe: "Add recipe",
		writeTitle: "Write it yourself",
		writeHint: "Start from an empty recipe and type it in.",
		writeRecipe: "Write a recipe",
		noMatches: "No recipes match.",
		groupBy: "Group by",
		group_none: "No grouping",
		group_tag: "Tag",
		group_language: "Language",
		group_time: "Time",
		noTags: "No tags",
		noTime: "No time given",
		time_15: "Up to 15 min",
		time_30: "15 to 30 min",
		time_60: "30 to 60 min",
		time_Infinity: "Over an hour",
		select: "Select",
		selectedN: "{n} selected",
		selectAll: "Select all",
		clearSelection: "Clear selection",
		forNRecipes: "For {n} recipes, one draft each.",
		nothingToTranslate: "Nothing to translate: the dish already has this language, up to date.",
		confirmDeleteN: "Delete {n} recipes?",
		confirmDeleteAllN: "Some of them have translations or variants. Delete those too?",
		addTags: "Add tags",
		removeTags: "Remove tags",
		apply: "Apply",
		taggedN: "Updated {n} recipes.",
		deletedN: "Deleted {n} recipes.",
		startedN: "Started {n} AI drafts. They appear under Drafts when ready.",
		skippedN: "Skipped {n}: already in that language.",
		storage: "Storage",
		library: "Library",
		database: "Database on disk",
		photos: "Photos",
		thumbnails: "Thumbnails",
		countBytes: "{n} · {size}",
		recipePhotos: "Recipe photos",
		photo_stored: "Stored here",
		photo_linked: "Linked to another site",
		photo_none: "No photo",
		linkedPhotosHint: "Linked photos load slowly and disappear with their site. New imports already store theirs.",
		storePhotos: "Store linked photos",
		storedPhotosN: "Stored photos for {n} recipes.",
		photosFailed: "Could not fetch: {titles}",
		ingredientTag: "ingredient",
		recipe_tags: "Recipe tags",
		ingredient_tags: "Ingredient tags",
		pageTags: "Tags from the page:",
		tagAi: "Suggest tags with AI",
		tagAiExplain: "Picks from your recipe tags, and adds up to three new ones when nothing fits. You review them before saving.",
		usedByIngredients: "Used by {n} ingredients",
		confirmDeleteTag: "Delete “{name}”? It is taken off the {n} it is on.",
		edit: "Edit",
		cook: "Cook",
		closeCooking: "Close cooking mode",
		cancel: "Cancel",
		usedAs: "In this recipe",
		newIngredientsExplain: "Saving adds these to your shared ingredient list, used by every recipe. To use an ingredient you already have instead, pick it on the right.",
		useExisting: "Or use existing",
		drafts: "Drafts",
		ingredientSearch: "Search or add an ingredient",
		create: "Create",
		asNewVariant: "as a new variant",
		inProgress: "AI drafts for this recipe",
		status: {
			working: "Working…",
			ready: "Ready to review",
			failed: "Failed"
		},
		action: {
			import: "Import",
			translate: "Translation",
			adapt: "Adaptation",
			tag: "Tags"
		},
		errors: {
			fetch_failed: "Could not open that page.",
			no_recipe_found: "No recipe found on that page.",
			ai_off: "AI is not set up.",
			image_too_large: "The image is larger than {mb} MB.",
			image_type: "Not a JPEG, PNG, WebP or GIF image.",
			language_codes: "Not language codes: {codes}",
			language_required: "At least one language is needed.",
			name_taken: "Already used by another entry: {names}",
			name_required: "Give it a name in at least one language.",
			title_required: "The recipe needs a title.",
			lines_unmatched: "Some ingredient lines are not matched to an ingredient yet.",
			ingredient_required: "Every ingredient line needs an ingredient.",
			entries_missing: "Some ingredients, units or tags no longer exist. Pick them again.",
			used_by_recipes: "Still used by: {titles}",
			used_by_drafts: "Still used by drafts: {titles}",
			recipe_not_found: "This recipe no longer exists.",
			draft_not_found: "This draft no longer exists.",
			todo_list_missing: "That to-do list no longer exists."
		},
		changesCount: "Changes from the saved recipe: {n}",
		noChanges: "No changes from the saved recipe.",
		sourceIn: "Source text in {lang}",
		showAll: "Show all",
		hideAll: "Hide all",
		changed: "Changed",
		added: "Added",
		removed: "Removed",
		moved: "Moved",
		sourceText: "Source",
		undoChange: "Undo change",
		before: "Before",
		restore: "Restore",
		aiFailedKept: "The AI could not finish ({error}). The draft is kept as it was.",
		workingLeave: "The AI is working on this. You can leave this page; the draft waits in the inbox.",
		units: "Units",
		catalogSearch: "Search by any name or other name",
		newEntry: "New",
		name: "Name",
		plural: "Plural",
		aliases: "Other names, comma separated",
		density: "Density (g per ml)",
		dimension: "Measures",
		dim_mass: "Weight",
		dim_volume: "Volume",
		dim_count: "Count",
		dim_other: "Other (cannot convert)",
		factor: "Size in {base}",
		items: "items",
		systems: "Measurement systems",
		sys_metric: "Metric",
		sys_us: "US",
		sys_imperial: "Imperial",
		sys_japanese: "Japanese",
		unused: "Unused",
		usedBy: "Used in {n} recipes",
		confirmDeleteEntry: "Delete “{name}”?",
		mergeInto: "Merge into another entry",
		mergeHint: "For duplicates. Pick the entry to keep: recipes switch to it, this entry's names become its other names, and this entry is deleted.",
		confirmMerge: "Merge “{from}” into “{to}”? This cannot be undone.",
		manage: "Manage",
		otherNames: "Other names",
		size: "Size",
		languages: "Languages",
		languagesHint: "Every ingredient, unit and tag is named in these languages, and recipes can be translated into them. Removing one keeps the names already written in it.",
		languageCode: "Language code, e.g. fr",
		add: "Add",
		language: "Language",
		photo: "Photo",
		addPhoto: "Add photo",
		changePhoto: "Change photo",
		removePhoto: "Remove photo",
		photoLink: "Or paste an image link",
		ai: "AI",
		aiHint: "Any OpenAI-compatible API. Without it, recipes are written, edited and imported by hand; translate and adapt need it.",
		aiOn: "AI is on.",
		aiOff: "AI is off: give an API URL and a model to turn it on.",
		apiUrl: "API URL",
		apiKey: "API key",
		apiKeySet: "A key is saved. Type a new one to replace it.",
		model: "Model",
		modelFor: "Model for {action}",
		modelDefault: "Empty uses the main model",
		jsonMode: "JSON enforcement",
		json_schema: "Strict schema",
		json_json: "JSON mode",
		json_off: "Prompt only",
		extraBody: "Extra request fields (JSON)",
		extraBodyHint: "For Gemma on Workers AI: {\"chat_template_kwargs\": {\"enable_thinking\": false}}",
		invalidJson: "Extra request fields must be a JSON object.",
		advanced: "Advanced",
		task_extract: "import",
		task_structure: "ingredient lines",
		task_translate: "translation",
		task_adapt: "adaptation",
		task_tag: "tags",
		saved: "Saved.",
		standing: "Standing instructions",
		standingNone: "None. An admin can set them under Manage, AI.",
		standingHint: "Sent with every run of that AI action, before the note you add when you run it. The note wins when the two disagree.",
		instructionsFor: "Instructions for {action}",
		instruction: "Instruction",
		importAi: "Import with AI",
		noRecipeData: "This page has no embedded recipe data. The AI can read the page text and write the recipe from it.",
		noRecipeDataNoAi: "This page has no embedded recipe data, so only the AI can import it, and AI is off.",
		structureAi: "Match ingredients with AI",
		matchTitle: "Ingredients to match: {n}",
		matchExplain: "These lines from the page are not linked to an ingredient yet. The recipe can be saved once every line is.",
		matchHowAi: "Let the AI match them, or pick each ingredient by hand in the list below.",
		matchHowHand: "Pick each ingredient in the list below; the page's text is shown above each line.",
		matchByHand: "Match by hand",
		adaptAi: "Adapt with AI",
		retranslateNote: "With a note, every text is translated again; without one, only the text that changed.",
		importNoAi: "AI is off, so only pages with embedded recipe data can be imported, and their ingredient lines are matched by hand in review.",
		yield: "Yield",
		people: "people",
		serves: "Serves {n}",
		makes: "Makes {measure}",
		scaled: "×{n}",
		resetScale: "Back to the recipe's amounts",
		amountFor: "Amount of {name}",
		yieldAmount: "Amount the recipe makes",
		toShoppingList: "Add to shopping list",
		shoppingList: "Shopping list",
		todoList: "To-do list",
		addN: "Add {n}",
		addedN: "Added {n} to {list}.",
		noTodoLists: "Home Assistant has no to-do list yet.",
		shoppingHint: "Where “Add to shopping list” puts ingredients, unless another list is picked when adding.",
		defaultList: "Default list"
	},
	ja: {
		recipes: "レシピ",
		search: "レシピやタグを検索",
		import: "取り込み",
		newRecipe: "新しいレシピ",
		empty: "レシピはまだありません。書くか、Webページから取り込んで始めましょう。",
		back: "戻る",
		ingredients: "材料",
		steps: "作り方",
		notes: "メモ",
		variants: "アレンジ",
		minutes: "{n}分",
		variant: "アレンジ",
		stale: "この翻訳の作成後に元のレシピが変更されました。",
		retranslate: "再翻訳",
		keepTranslation: "このままにする",
		keepTranslationHint: "この翻訳は正しいままです。元のレシピが再び変更されるまで表示しません。",
		translateTo: "{lang}に翻訳",
		adapt: "アレンジ",
		translate: "翻訳",
		adaptHint: "どう変えますか？ 例：ベジタリアン向けに、手順を簡単に",
		asVariant: "新しいアレンジとして保存",
		run: "実行",
		delete: "削除",
		confirmDelete: "このレシピを削除しますか？",
		confirmDeleteAll: "翻訳やアレンジがあります。それらも削除しますか？",
		importTitle: "Webページから取り込む",
		url: "レシピのURL",
		note: "AIへのメモ（任意）",
		noteHint: "例：メートル法に変換、デザートは除く",
		working: "処理中です。AIの処理には数分かかることがあります。",
		review: "保存前の確認",
		newIngredients: "新しい材料",
		save: "保存",
		discard: "破棄",
		tokens: "入力 {in} / 出力 {out} トークン",
		title: "タイトル",
		source: "出典",
		description: "説明",
		prepMinutes: "下準備（分）",
		cookMinutes: "調理（分）",
		totalMinutes: "合計（分）",
		ingredient: "材料",
		amount: "量",
		unit: "単位",
		lineNote: "メモ",
		section: "グループ",
		remove: "削除",
		addLine: "材料",
		addStep: "手順",
		addSection: "グループ",
		newSection: "新しいグループの名前",
		headingToStep: "この見出しを手順に戻す",
		drag: "ドラッグして移動",
		makeHeading: "この手順を以降の手順の見出しにする",
		sectionPlaceholder: "グループなし（入力して名前を付ける）",
		tags: "タグ",
		tagSearch: "タグを検索・追加",
		tagFilter: "タグで絞り込む",
		closeSearch: "検索を閉じる",
		add: "追加",
		addRecipe: "レシピを追加",
		writeTitle: "自分で書く",
		writeHint: "空のレシピから入力します。",
		writeRecipe: "レシピを書く",
		noMatches: "条件に合うレシピはありません。",
		groupBy: "グループ分け",
		group_none: "グループなし",
		group_tag: "タグ",
		group_language: "言語",
		group_time: "時間",
		noTags: "タグなし",
		noTime: "時間の記載なし",
		time_15: "15分以内",
		time_30: "15〜30分",
		time_60: "30〜60分",
		time_Infinity: "1時間以上",
		select: "選択",
		selectedN: "{n}件を選択中",
		selectAll: "すべて選択",
		clearSelection: "選択を解除",
		forNRecipes: "{n}件のレシピに、それぞれ下書きを作ります。",
		nothingToTranslate: "翻訳するものはありません。この料理にはすでに最新のこの言語の翻訳があります。",
		confirmDeleteN: "{n}件のレシピを削除しますか？",
		confirmDeleteAllN: "翻訳やアレンジを持つレシピがあります。それらも削除しますか？",
		addTags: "タグを追加",
		removeTags: "タグを外す",
		apply: "適用",
		taggedN: "{n}件のレシピを更新しました。",
		deletedN: "{n}件のレシピを削除しました。",
		startedN: "AIの下書きを{n}件開始しました。できあがると「下書き」に表示されます。",
		skippedN: "{n}件はすでにその言語があるためスキップしました。",
		storage: "ストレージ",
		library: "ライブラリ",
		database: "ディスク上のデータベース",
		photos: "写真",
		thumbnails: "サムネイル",
		countBytes: "{n}件 · {size}",
		recipePhotos: "レシピの写真",
		photo_stored: "ここに保存",
		photo_linked: "他のサイトにリンク",
		photo_none: "写真なし",
		linkedPhotosHint: "リンクの写真は表示が遅く、元のサイトが消えると見られなくなります。新しく取り込んだレシピの写真はすでに保存されています。",
		storePhotos: "リンクの写真を保存",
		storedPhotosN: "{n}件のレシピの写真を保存しました。",
		photosFailed: "取得できませんでした：{titles}",
		ingredientTag: "材料",
		recipe_tags: "レシピのタグ",
		ingredient_tags: "材料のタグ",
		pageTags: "ページのタグ：",
		tagAi: "AIでタグを提案",
		tagAiExplain: "レシピのタグから選び、合うものがなければ新しいタグを最大3つ加えます。保存する前に確認できます。",
		usedByIngredients: "{n}件の材料で使用",
		confirmDeleteTag: "「{name}」を削除しますか？付いている{n}件から外されます。",
		edit: "編集",
		cook: "調理",
		closeCooking: "調理モードを閉じる",
		cancel: "キャンセル",
		usedAs: "このレシピでの表記",
		newIngredientsExplain: "保存すると、すべてのレシピで共有する材料リストに追加されます。既存の材料を使う場合は、右側で選んでください。",
		useExisting: "既存の材料を使う",
		drafts: "下書き",
		ingredientSearch: "材料を検索・追加",
		create: "新規作成",
		asNewVariant: "新しいアレンジとして",
		inProgress: "このレシピのAI下書き",
		status: {
			working: "処理中…",
			ready: "確認待ち",
			failed: "失敗"
		},
		action: {
			import: "取り込み",
			translate: "翻訳",
			adapt: "アレンジ",
			tag: "タグ"
		},
		errors: {
			fetch_failed: "そのページを開けませんでした。",
			no_recipe_found: "そのページにレシピが見つかりませんでした。",
			ai_off: "AIが設定されていません。",
			image_too_large: "画像が{mb} MBを超えています。",
			image_type: "JPEG、PNG、WebP、GIFの画像ではありません。",
			language_codes: "言語コードではありません：{codes}",
			language_required: "言語が少なくとも1つ必要です。",
			name_taken: "別の項目ですでに使われています：{names}",
			name_required: "少なくとも1つの言語で名前を付けてください。",
			title_required: "レシピにはタイトルが必要です。",
			lines_unmatched: "まだ材料に対応付けられていない材料行があります。",
			ingredient_required: "すべての材料行に材料が必要です。",
			entries_missing: "一部の材料・単位・タグが存在しなくなりました。選び直してください。",
			used_by_recipes: "まだ使われています：{titles}",
			used_by_drafts: "まだ下書きで使われています：{titles}",
			recipe_not_found: "このレシピはもう存在しません。",
			draft_not_found: "この下書きはもう存在しません。",
			todo_list_missing: "そのToDoリストはもう存在しません。"
		},
		changesCount: "保存済みのレシピから{n}件の変更",
		noChanges: "保存済みのレシピからの変更はありません。",
		sourceIn: "原文（{lang}）",
		showAll: "すべて表示",
		hideAll: "すべて閉じる",
		changed: "変更あり",
		added: "追加",
		removed: "削除",
		moved: "移動",
		sourceText: "原文",
		undoChange: "元に戻す",
		before: "変更前",
		restore: "戻す",
		aiFailedKept: "AIの処理が完了しませんでした（{error}）。下書きは元のまま残っています。",
		workingLeave: "AIが処理中です。このページを離れても、下書きは受信箱に残ります。",
		units: "単位",
		catalogSearch: "名前・別名で検索",
		newEntry: "新規",
		name: "名前",
		plural: "複数形",
		aliases: "別名（カンマ区切り）",
		density: "密度（g/ml）",
		dimension: "計るもの",
		dim_mass: "重さ",
		dim_volume: "体積",
		dim_count: "個数",
		dim_other: "その他（換算不可）",
		factor: "{base}換算の大きさ",
		items: "個",
		systems: "単位系",
		sys_metric: "メートル法",
		sys_us: "米国",
		sys_imperial: "英国（帝国単位）",
		sys_japanese: "日本",
		unused: "未使用",
		usedBy: "{n}件のレシピで使用",
		confirmDeleteEntry: "「{name}」を削除しますか？",
		mergeInto: "ほかの項目に統合",
		mergeHint: "重複の整理用です。残す項目を選ぶと、レシピはその項目に切り替わり、この項目の名前はその別名になり、この項目は削除されます。",
		confirmMerge: "「{from}」を「{to}」に統合しますか？元に戻せません。",
		manage: "管理",
		otherNames: "別名",
		size: "大きさ",
		languages: "言語",
		languagesHint: "すべての材料・単位・タグにこれらの言語で名前を付け、レシピはこれらの言語に翻訳できます。言語を外しても、その言語で書かれた名前は残ります。",
		languageCode: "言語コード（例：fr）",
		add: "追加",
		language: "言語",
		photo: "写真",
		addPhoto: "写真を追加",
		changePhoto: "写真を変更",
		removePhoto: "写真を削除",
		photoLink: "または画像のリンクを貼り付け",
		ai: "AI",
		aiHint: "OpenAI互換のAPI。なくてもレシピの作成・編集・インポートは手動でできます。翻訳とアレンジにはAIが必要です。",
		aiOn: "AIはオンです。",
		aiOff: "AIはオフです。API URLとモデルを入力するとオンになります。",
		apiUrl: "API URL",
		apiKey: "APIキー",
		apiKeySet: "キーは保存済みです。置き換えるには新しいキーを入力してください。",
		model: "モデル",
		modelFor: "{action}のモデル",
		modelDefault: "空欄ならメインのモデルを使用",
		jsonMode: "JSONの強制",
		json_schema: "厳密なスキーマ",
		json_json: "JSONモード",
		json_off: "プロンプトのみ",
		extraBody: "追加のリクエスト項目（JSON）",
		extraBodyHint: "Workers AIのGemmaの場合：{\"chat_template_kwargs\": {\"enable_thinking\": false}}",
		invalidJson: "追加のリクエスト項目はJSONオブジェクトにしてください。",
		advanced: "詳細設定",
		task_extract: "インポート",
		task_structure: "材料行",
		task_translate: "翻訳",
		task_adapt: "アレンジ",
		task_tag: "タグ",
		saved: "保存しました。",
		standing: "常設の指示",
		standingNone: "なし。管理者が「管理」の「AI」で設定できます。",
		standingHint: "そのAI操作を実行するたびに、実行時に書くメモより前に送られます。両者が食い違う場合はメモが優先されます。",
		instructionsFor: "{action}の指示",
		instruction: "指示",
		importAi: "AIで取り込む",
		noRecipeData: "このページにはレシピデータが埋め込まれていません。AIがページの本文を読んでレシピを書き起こせます。",
		noRecipeDataNoAi: "このページにはレシピデータが埋め込まれていないため、AIでしか取り込めませんが、AIはオフです。",
		structureAi: "AIで材料を対応付ける",
		matchTitle: "対応付けが必要な材料：{n}",
		matchExplain: "ページから取り込んだこれらの行は、まだ材料に対応付けられていません。すべての行を対応付けると保存できます。",
		matchHowAi: "AIに対応付けさせるか、下の一覧で材料を一つずつ選んでください。",
		matchHowHand: "下の一覧で材料を一つずつ選んでください。各行の上にページの元の文が表示されています。",
		matchByHand: "手動で対応付ける",
		adaptAi: "AIでアレンジ",
		retranslateNote: "メモを付けるとすべての文を翻訳し直します。メモがなければ変更された文だけを翻訳します。",
		importNoAi: "AIがオフのため、レシピデータを含むページだけをインポートでき、材料行は確認画面で手動で対応付けます。",
		yield: "出来上がり量",
		people: "人分",
		serves: "{n}人分",
		makes: "{measure}分",
		scaled: "×{n}",
		resetScale: "元の分量に戻す",
		amountFor: "{name}の分量",
		yieldAmount: "出来上がり量",
		toShoppingList: "買い物リストに追加",
		shoppingList: "買い物リスト",
		todoList: "ToDoリスト",
		addN: "{n}件追加",
		addedN: "{list}に{n}件追加しました。",
		noTodoLists: "Home AssistantにToDoリストがまだありません。",
		shoppingHint: "「買い物リストに追加」で材料を入れるリストです。追加するときに別のリストも選べます。",
		defaultList: "既定のリスト"
	}
}, 
// src/catalog.js
rr = {
	ingredients: {
		list: ["list_ingredients"],
		key: "ingredients",
		upsert: ["upsert_ingredient", "ingredient"],
		remove: ["delete_ingredient", "ingredient_id"],
		merge: "merge_ingredient"
	},
	units: {
		list: ["list_units"],
		key: "units",
		upsert: ["upsert_unit", "unit"],
		remove: ["delete_unit", "unit_id"],
		merge: "merge_unit"
	},
	recipe_tags: {
		list: ["list_tags", { kind: "recipe" }],
		key: "tags",
		upsert: ["upsert_tag", "tag"],
		remove: ["delete_tag", "tag_id"],
		merge: "merge_tag",
		tagKind: "recipe"
	},
	ingredient_tags: {
		list: ["list_tags", { kind: "ingredient" }],
		key: "tags",
		upsert: ["upsert_tag", "tag"],
		remove: ["delete_tag", "tag_id"],
		merge: "merge_tag",
		tagKind: "ingredient"
	}
};
async function ir(e, t) {
	let { list: n, key: r } = rr[t];
	return (await e.call(...n))[r];
}
function j(e, t) {
	let n = e.localized;
	return (n[t] || n.en || Object.values(n)[0])?.name || e.id;
}
function ar(e, t, n) {
	return n && n !== t ? n : e.find((e) => e !== t);
}
function or(e, t) {
	return (n) => ({
		name: j(n, e),
		hint: n.localized[t]?.name ?? ""
	});
}
var sr = {
	mass: "g",
	volume: "ml"
}, cr = (e) => (t, n) => j(t, e).localeCompare(j(n, e)), lr = /* @__PURE__ */ new Set([
	"ja",
	"zh",
	"ko",
	"th",
	"vi",
	"id",
	"ms",
	"km",
	"lo",
	"my"
]);
// src/router.js
function ur({ view: e, id: t, url: n }) {
	switch (e) {
		case "recipe": return `/recipe/${t}`;
		case "edit": return `/recipe/${t}/edit`;
		case "draft": return `/draft/${t}`;
		case "new": return "/new";
		case "add": return n ? `/add?${new URLSearchParams({ url: n })}` : "/add";
		case "manage": return "/manage";
		case "languages": return "/manage/languages";
		case "ai": return "/manage/ai";
		case "shopping": return "/manage/shopping";
		case "storage": return "/manage/storage";
		case "catalog": return `/manage/${t}`;
		default: return "";
	}
}
function dr(e = "", t = "") {
	let [, n, r, i] = e.split("/"), a = new URLSearchParams(t).get("url");
	return n === "add" && a ? {
		view: "add",
		url: a
	} : n === "recipe" && r ? i === "edit" ? {
		view: "edit",
		id: r
	} : {
		view: "recipe",
		id: r
	} : n === "draft" && r ? {
		view: "draft",
		id: r
	} : n === "new" ? { view: "new" } : n === "add" ? { view: "add" } : n === "manage" && (r === "languages" || r === "ai" || r === "shopping" || r === "storage") ? { view: r } : n === "manage" ? Object.hasOwn(rr, r ?? "") ? {
		view: "catalog",
		id: r
	} : { view: "manage" } : { view: "list" };
}
function ei(e, t, n = !1) {
	let r = history.state?.itadakiDepth ?? 0, i = e + ur(t);
	n ? history.replaceState({ itadakiDepth: r }, "", i) : history.pushState({ itadakiDepth: r + 1 }, "", i), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: n } })), window.scrollTo(0, 0);
}
function M(e, t) {
	e.dispatchEvent(new CustomEvent("navigate", {
		detail: t,
		bubbles: !0,
		composed: !0
	}));
}
// src/icons.js
var ti = {
	back: "M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z",
	menu: "M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z",
	group: "M2,2H14V5H2V2M6,7H22V9H6V7M6,10.5H22V12.5H6V10.5M2,15H14V18H2V15M6,20H22V22H6V20Z",
	cog: "M19.14 12.94c.04-.31.06-.62.06-.94s-.02-.63-.06-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96a7.03 7.03 0 0 0-1.62-.94l-.36-2.54A.48.48 0 0 0 13.92 2h-3.84a.48.48 0 0 0-.48.41l-.36 2.54c-.59.24-1.13.56-1.62.94l-2.39-.96a.49.49 0 0 0-.59.22L2.72 8.47a.48.48 0 0 0 .12.61l2.03 1.58c-.04.31-.07.63-.07.94s.02.63.06.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32a.48.48 0 0 0-.12-.61zM12 15.6A3.6 3.6 0 1 1 12 8.4a3.6 3.6 0 0 1 0 7.2z",
	edit: "M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z",
	adapt: "M7.5,5.6L5,7L6.4,4.5L5,2L7.5,3.4L10,2L8.6,4.5L10,7L7.5,5.6M19.5,15.4L22,14L20.6,16.5L22,19L19.5,17.6L17,19L18.4,16.5L17,14L19.5,15.4M22,2L20.6,4.5L22,7L19.5,5.6L17,7L18.4,4.5L17,2L19.5,3.4L22,2M13.34,12.78L15.78,10.34L13.66,8.22L11.22,10.66L13.34,12.78M14.37,7.29L16.71,9.63C17.1,10 17.1,10.65 16.71,11.04L5.04,22.71C4.65,23.1 4,23.1 3.63,22.71L1.29,20.37C0.9,20 0.9,19.35 1.29,18.96L12.96,7.29C13.35,6.9 14,6.9 14.37,7.29Z",
	delete: "M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z",
	translate: "M12.87,15.07L10.33,12.56L10.36,12.53C12.1,10.59 13.34,8.36 14.07,6H17V4H10V2H8V4H1V6H12.17C11.5,7.92 10.44,9.75 9,11.35C8.07,10.32 7.3,9.19 6.69,8H4.69C5.42,9.63 6.42,11.17 7.67,12.56L2.58,17.58L4,19L9,14L12.11,17.11L12.87,15.07M18.5,10H16.5L12,22H14L15.12,19H19.87L21,22H23L18.5,10M15.88,17L17.5,12.67L19.12,17H15.88Z",
	list: "M7,5H21V7H7V5M7,13V11H21V13H7M4,4.5A1.5,1.5 0 0,1 5.5,6A1.5,1.5 0 0,1 4,7.5A1.5,1.5 0 0,1 2.5,6A1.5,1.5 0 0,1 4,4.5M4,10.5A1.5,1.5 0 0,1 5.5,12A1.5,1.5 0 0,1 4,13.5A1.5,1.5 0 0,1 2.5,12A1.5,1.5 0 0,1 4,10.5M7,19V17H21V19H7M4,16.5A1.5,1.5 0 0,1 5.5,18A1.5,1.5 0 0,1 4,19.5A1.5,1.5 0 0,1 2.5,18A1.5,1.5 0 0,1 4,16.5Z",
	ruler: "M1.39,18.36L3.16,16.6L4.58,18L5.64,16.95L4.22,15.54L5.64,14.12L8.11,16.6L9.17,15.54L6.7,13.06L8.11,11.65L9.53,13.06L10.59,12L9.17,10.59L10.59,9.17L13.06,11.65L14.12,10.59L11.65,8.11L13.06,6.7L14.47,8.11L15.54,7.05L14.12,5.64L15.54,4.22L18,6.7L19.07,5.64L16.6,3.16L18.36,1.39L22.61,5.64L5.64,22.61L1.39,18.36Z",
	chevron: "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z",
	check: "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z",
	cook: "M12.5,1.5C10.73,1.5 9.17,2.67 8.67,4.37C8.14,4.13 7.58,4 7,4A4,4 0 0,0 3,8C3,9.82 4.24,11.41 6,11.87V19H19V11.87C20.76,11.41 22,9.82 22,8A4,4 0 0,0 18,4C17.42,4 16.86,4.13 16.33,4.37C15.83,2.67 14.27,1.5 12.5,1.5M12,10.5H13V17.5H12V10.5M9,12.5H10V17.5H9V12.5M15,12.5H16V17.5H15V12.5M6,20V21A1,1 0 0,0 7,22H18A1,1 0 0,0 19,21V20H6Z",
	tag: "M5.5,7A1.5,1.5 0 0,1 4,5.5A1.5,1.5 0 0,1 5.5,4A1.5,1.5 0 0,1 7,5.5A1.5,1.5 0 0,1 5.5,7M21.41,11.58L12.41,2.58C12.05,2.22 11.55,2 11,2H4C2.89,2 2,2.89 2,4V11C2,11.55 2.22,12.05 2.59,12.41L11.58,21.41C11.95,21.77 12.45,22 13,22C13.55,22 14.05,21.77 14.41,21.41L21.41,14.41C21.78,14.05 22,13.55 22,13C22,12.44 21.77,11.94 21.41,11.58Z",
	search: "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z",
	clock: "M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.95L16.25,16.18L11,13V7H12.5Z",
	plus: "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z",
	database: "M12,3C7.58,3 4,4.79 4,7C4,9.21 7.58,11 12,11C16.42,11 20,9.21 20,7C20,4.79 16.42,3 12,3M4,9V12C4,14.21 7.58,16 12,16C16.42,16 20,14.21 20,12V9C20,11.21 16.42,13 12,13C7.58,13 4,11.21 4,9M4,14V17C4,19.21 7.58,21 12,21C16.42,21 20,19.21 20,17V14C20,16.21 16.42,18 12,18C7.58,18 4,16.21 4,14Z",
	cart: "M17,18C15.89,18 15,18.89 15,20A2,2 0 0,0 17,22A2,2 0 0,0 19,20C19,18.89 18.1,18 17,18M1,2V4H3L6.6,11.59L5.24,14.04C5.09,14.32 5,14.65 5,15A2,2 0 0,0 7,17H19V15H7.42A0.25,0.25 0 0,1 7.17,14.75C7.17,14.7 7.18,14.66 7.2,14.63L8.1,13H15.55C16.3,13 16.96,12.58 17.3,11.97L20.88,5.5C20.95,5.34 21,5.17 21,5A1,1 0 0,0 20,4H5.21L4.27,2M7,18C5.89,18 5,18.89 5,20A2,2 0 0,0 7,22A2,2 0 0,0 9,20C9,18.89 8.1,18 7,18Z",
	close: "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z"
}, N = (e) => st`<svg viewBox="0 0 24 24" aria-hidden="true"><path d=${ti[e]} /></svg>`, ni = (e, t, n, r = !1) => D`<button slot="actions" class="icon"
  ?disabled=${r} aria-label=${t} title=${t} @click=${n}>${N(e)}</button>`, ri = (e, t, n) => D`<button class="fab" @click=${n}>${N(e)}${t}</button>`, 
// src/views/page.js
ii = class extends k {
	static properties = {
		t: { attribute: !1 },
		header: {},
		home: { type: Boolean },
		narrow: { type: Boolean }
	};
	static styles = [A, o`
      :host { display: block; }
      header {
        position: sticky; top: 0; z-index: 2; display: flex; align-items: center; gap: 4px;
        height: var(--header-height, 56px); padding: 0 4px;
        background: var(--app-header-background-color, var(--primary-background-color));
        color: var(--app-header-text-color, var(--it-text));
        border-bottom: var(--app-header-border-bottom, none);
      }
      .title { flex: 1; min-width: 0; margin-left: 8px; }
      .text { display: block; font-size: 1.25rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .actions { display: flex; }
      ::slotted([slot="title"]) { font-size: 1rem; }
      main { max-width: 1100px; margin: 0 auto; padding: 16px; }
    `];
	render() {
		let e = this.t, t = O;
		return this.home ? this.narrow && (t = D`<button class="icon" aria-label="Menu"
        @click=${() => this.dispatchEvent(new Event("hass-toggle-menu", {
			bubbles: !0,
			composed: !0
		}))}>${N("menu")}</button>`) : t = D`<button class="icon" @click=${() => M(this, { view: "back" })} aria-label=${e("back")} title=${e("back")}>${N("back")}</button>`, D`
      <header>
        ${t}
        <div class="title"><slot name="title"><span class="text">${this.header ?? ""}</span></slot></div>
        <div class="actions"><slot name="actions"></slot></div>
      </header>
      <main><slot></slot></main>
    `;
	}
};
customElements.define("itadaki-page", ii);
// src/recipes.js
function ai(e) {
	return e.total_minutes || (e.prep_minutes || 0) + (e.cook_minutes || 0);
}
async function oi(e, t, n, r) {
	if (!confirm(r)) return null;
	try {
		return (await e.call("delete_recipes", { recipe_ids: n })).deleted;
	} catch (r) {
		if (r.key !== "in_use") throw r;
		return confirm(t(n.length > 1 ? "confirmDeleteAllN" : "confirmDeleteAll")) ? (await e.call("delete_recipes", {
			recipe_ids: n,
			cascade: !0
		})).deleted : null;
	}
}
// src/views/text.js
var si = class extends k {
	static properties = {
		value: {},
		placeholder: {},
		type: {},
		invalid: {
			type: Boolean,
			reflect: !0
		}
	};
	static styles = [A, o`
      :host { display: block; position: relative; min-width: 0; }
      input { padding-right: 34px; }
      :host([invalid]) input { border-color: var(--it-error); }
      .clear {
        position: absolute; right: 6px; top: 50%; transform: translateY(-50%);
        width: 24px; height: 24px; border-radius: 50%; border: none; cursor: pointer;
        background: var(--it-soft); color: var(--it-muted); font-size: 0.9rem; line-height: 1;
      }
      .clear:hover { color: var(--it-text); }
      .clear { visibility: hidden; }
      :host(:hover) .clear, :host(:focus-within) .clear { visibility: visible; }
    `];
	constructor() {
		super(), this.value = "", this.type = "text";
	}
	_input(e) {
		this.value = e.target.value;
	}
	_change() {
		this.dispatchEvent(new Event("change", {
			bubbles: !0,
			composed: !0
		}));
	}
	_clear() {
		this.value = "", this.dispatchEvent(new Event("input", {
			bubbles: !0,
			composed: !0
		})), this._change(), this.renderRoot.querySelector("input").focus();
	}
	render() {
		return D`
      <input type=${this.type} .value=${this.value ?? ""} placeholder=${this.placeholder ?? ""}
        @input=${this._input} @change=${this._change} />
      ${this.value ? D`<button class="clear" tabindex="-1" aria-label="Clear" @click=${this._clear}>✕</button>` : O}
    `;
	}
};
customElements.define("itadaki-text", si);
// src/search.js
function ci(e) {
	return Object.values(e.localized).flatMap((e) => [
		e.name,
		e.plural,
		...e.aliases || []
	].filter(Boolean));
}
function li(e, t, n = 8) {
	let r = t.trim().toLowerCase();
	if (!r) return e.slice(0, n);
	let i = [];
	for (let t of e) {
		let e = ci(t).map((e) => e.toLowerCase()), n = e.some((e) => e === r) ? 0 : e.some((e) => e.startsWith(r)) ? 1 : e.some((e) => e.includes(r)) ? 2 : -1;
		n >= 0 && i.push([n, t]);
	}
	return i.sort((e, t) => e[0] - t[0]).slice(0, n).map(([, e]) => e);
}
function ui(e, t) {
	let n = t.trim().toLowerCase();
	return e.find((e) => ci(e).some((e) => e.toLowerCase() === n));
}
function di(e, t, n = "ingredient") {
	let r = e.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "") || n, i = r;
	for (let e = 2; t.has(i); e++) i = `${r}_${e}`;
	return i;
}
// src/views/combo.js
var ea = class extends k {
	static shadowRootOptions = {
		...k.shadowRootOptions,
		delegatesFocus: !0
	};
	static properties = {
		entries: { attribute: !1 },
		value: {},
		label: { attribute: !1 },
		hint: { attribute: !1 },
		placeholder: {},
		createLabel: {},
		noCreate: { type: Boolean },
		freeText: { type: Boolean },
		invalid: {
			type: Boolean,
			reflect: !0
		},
		_query: { state: !0 },
		_open: { state: !0 },
		_active: { state: !0 }
	};
	static styles = [A, o`
      :host { display: block; position: relative; min-width: 0; }
      :host([invalid]) input { border-color: var(--it-error); }
      ul {
        position: absolute; z-index: 5; left: 0; right: 0; top: calc(100% + 4px); margin: 0; padding: 6px;
        list-style: none; background: var(--it-surface); border-radius: 14px;
        box-shadow: 0 8px 28px rgba(0, 0, 0, 0.18); max-height: 280px; overflow: auto;
      }
      li { padding: 8px 10px; border-radius: 10px; cursor: pointer; display: flex; justify-content: space-between; gap: 12px; }
      li.active { background: var(--it-soft); }
      li .hint { color: var(--it-muted); font-size: 0.85rem; }
      li.create { color: var(--it-accent); font-weight: 600; }
    `];
	willUpdate(e) {
		e.has("value") && !this._open && (this._query = void 0);
	}
	_results() {
		let e = this._query !== void 0, t = e ? this._query : this.label ?? "";
		return {
			matches: t.trim() ? li(this.entries, t) : [],
			create: !this.noCreate && !this.freeText && e && t.trim() && !ui(this.entries, t)
		};
	}
	_choose(e) {
		let { matches: t, create: n } = this._results();
		e < t.length ? this.dispatchEvent(new CustomEvent("pick", { detail: { id: t[e].id } })) : n && this.dispatchEvent(new CustomEvent("create", { detail: { name: this._query.trim() } })), this._open = !1, this._query = void 0, this.freeText ? this._text("") : this.renderRoot.querySelector("input").blur();
	}
	_text(e) {
		this.dispatchEvent(new CustomEvent("text", { detail: { value: e } }));
	}
	_key(e) {
		let { matches: t, create: n } = this._results(), r = t.length + +!!n;
		if (e.key === "ArrowDown") this._active = Math.min((this._active ?? -1) + 1, r - 1);
		else if (e.key === "ArrowUp") this._active = Math.max((this._active ?? 0) - 1, 0);
		else if (e.key === "Enter" && r && !(this.freeText && this._active === void 0)) this._choose(this._active ?? 0);
		else if (e.key === "Escape") this._open = !1, this._query = void 0;
		else return;
		e.preventDefault();
	}
	render() {
		let { matches: e, create: t } = this._open ? this._results() : {
			matches: [],
			create: !1
		};
		return D`
      <input type="text" placeholder=${this.placeholder ?? ""}
        .value=${this._query ?? this.label ?? ""}
        @focus=${(e) => {
			this.freeText || e.target.select(), this._open = !!this.label, this._active = void 0;
		}}
        @blur=${() => {
			this._open = !1, this._query = void 0;
		}}
        @input=${(e) => {
			this._query = e.target.value, this._open = !!this._query.trim(), this._active = this.freeText ? void 0 : 0, this.freeText && this._text(this._query);
		}}
        @keydown=${this._key} />
      ${this._open && (e.length || t) ? D`<ul @mousedown=${(e) => e.preventDefault()}>
            ${e.map((e, t) => D`<li class=${t === this._active ? "active" : ""} @click=${() => this._choose(t)}>
                <span>${this.hint(e).name}</span><span class="hint">${this.hint(e).hint}</span>
              </li>`)}
            ${t ? D`<li class="create ${this._active === e.length ? "active" : ""}" @click=${() => this._choose(e.length)}>
                  + ${this.createLabel} “${this._query.trim()}”</li>` : O}
          </ul>` : O}
    `;
	}
};
customElements.define("itadaki-combo", ea);
// src/views/tags.js
var ta = class extends k {
	static properties = {
		entries: { attribute: !1 },
		value: { attribute: !1 },
		lang: {},
		hint: { attribute: !1 },
		t: { attribute: !1 },
		placeholder: {},
		createLabel: {},
		freeText: { type: Boolean },
		text: {},
		only: {}
	};
	static styles = [A, o`
      :host { display: block; }
      .row { margin-bottom: 8px; }
      .x { background: none; border: none; color: inherit; cursor: pointer; padding: 0 0 0 4px; font: inherit; opacity: 0.6; }
      .x:hover { opacity: 1; }
    `];
	get _value() {
		return this.value || [];
	}
	_create(e) {
		let t = ui(this.entries || [], e);
		t ? this._value.includes(t.id) || this._fire([...this._value, t.id]) : this.dispatchEvent(new CustomEvent("create", { detail: { name: e } }));
	}
	focus() {
		this.renderRoot.querySelector("itadaki-combo")?.focus();
	}
	_key(e) {
		e.key === "Backspace" && !e.composedPath()[0].value && this._value.length && this._fire(this._value.slice(0, -1));
	}
	_fire(e) {
		this.dispatchEvent(new CustomEvent("change", { detail: { value: e } }));
	}
	render() {
		let e = this._value, t = new Map((this.entries || []).map((e) => [e.id, e]));
		return D`
      ${e.length && this.only !== "box" ? D`<div class="row">${e.map((n) => D`<span class="chip">
      ${t.has(n) ? j(t.get(n), this.lang) : n}
      <button class="x" aria-label=${this.t("remove")} title=${this.t("remove")}
        @click=${() => this._fire(e.filter((e) => e !== n))}>×</button>
    </span>`)}</div>` : O}
      ${this.only === "chips" ? O : D`<itadaki-combo .entries=${(this.entries || []).filter((t) => !e.includes(t.id))}
        .hint=${this.hint || or(this.lang)} placeholder=${this.placeholder ?? ""}
        ?noCreate=${!this.createLabel} createLabel=${this.createLabel ?? O}
        ?freeText=${this.freeText} .label=${this.freeText ? this.text ?? "" : void 0} @keydown=${this._key}
        @text=${(e) => this.dispatchEvent(new CustomEvent("text", { detail: e.detail }))}
        @pick=${(t) => this._fire([...e, t.detail.id])}
        @create=${(e) => this._create(e.detail.name)}></itadaki-combo>`}
    `;
	}
};
customElements.define("itadaki-tags", ta);
// src/views/fit-chips.js
var na = class extends k {
	static properties = { labels: { attribute: !1 } };
	static styles = [A, o`
      :host { display: block; min-width: 0; }
      .line { display: flex; gap: 4px; overflow: hidden; min-height: 1.4rem; }
      .chip { padding: 2px 8px; font-size: 0.75rem; flex-shrink: 0; white-space: nowrap; }
      .squeeze .chip:first-child { flex-shrink: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; display: block; }
      .chip.gone { display: none; }
      .more { background: none; color: var(--it-muted); padding: 2px 4px; }
    `];
	async connectedCallback() {
		super.connectedCallback(), await this.updateComplete, this.isConnected && (this._observer ??= new ResizeObserver(() => this._fit()), this._observer.observe(this.renderRoot.querySelector(".line")));
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._observer?.disconnect();
	}
	updated() {
		this._fit();
	}
	_fit() {
		let e = this.renderRoot.querySelector(".line"), t = [...e.querySelectorAll(".chip:not(.more)")], n = e.querySelector(".more");
		e.classList.remove("squeeze"), t.forEach((e) => e.classList.remove("gone")), n.classList.add("gone");
		let r = t.length;
		for (; r > 1 && e.scrollWidth > e.clientWidth;) t[--r].classList.add("gone"), n.classList.remove("gone"), n.textContent = `+${t.length - r}`, n.title = (this.labels || []).slice(r).join(", ");
		e.classList.add("squeeze");
	}
	render() {
		return D`<div class="line">
      ${(this.labels || []).map((e) => D`<span class="chip" title=${e}>${e}</span>`)}
      <span class="chip more gone"></span>
    </div>`;
	}
};
customElements.define("itadaki-fit-chips", na);
// src/drafts.js
function ra(e, t) {
	let n = t.request || {}, r = [];
	if (t.action === "translate" && n.language && r.push(`→ ${e.langName(n.language)}`), n.instruction && r.push(`“${n.instruction}”`), t.action === "adapt" && n.as_variant && r.push(e("asNewVariant")), t.action === "import" && n.url) try {
		r.push(new URL(n.url).hostname.replace(/^www\./, ""));
	} catch {
		r.push(n.url);
	}
	return n.note && r.push(`“${n.note}”`), r.join(" · ");
}
// src/stored.js
function ia(e, t) {
	try {
		let n = localStorage.getItem(e);
		return n === null ? t : JSON.parse(n);
	} catch {
		return t;
	}
}
function aa(e, t) {
	try {
		t === void 0 ? localStorage.removeItem(e) : localStorage.setItem(e, JSON.stringify(t));
	} catch {}
}
// src/groups.js
var oa = [
	"none",
	"tag",
	"language",
	"time"
], sa = [
	15,
	30,
	60,
	1e400
], 
// src/views/menu.js
ca = class extends k {
	static properties = {
		icon: {},
		label: {},
		items: { attribute: !1 },
		disabled: { type: Boolean },
		_open: { state: !0 }
	};
	static styles = [A, o`
      :host { position: relative; display: block; }
      .list {
        position: absolute; right: 0; top: 100%; z-index: 3; min-width: 200px; padding: 6px 0;
        background: var(--it-surface); color: var(--it-text); border-radius: 12px;
        box-shadow: 0 6px 24px rgba(0, 0, 0, 0.18);
      }
      .item {
        display: flex; align-items: center; gap: 12px; width: 100%; padding: 10px 16px;
        background: none; border: none; font: inherit; color: inherit; text-align: left; cursor: pointer; white-space: nowrap;
      }
      .item:hover { background: var(--it-soft); }
      .mark { width: 20px; height: 20px; display: flex; fill: var(--it-accent); }
      hr { border: none; border-top: 1px solid var(--it-divider); margin: 6px 0; }
    `];
	constructor() {
		super(), this._close = (e) => {
			e.composedPath().includes(this) || (this._open = !1);
		};
	}
	connectedCallback() {
		super.connectedCallback(), document.addEventListener("click", this._close);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), document.removeEventListener("click", this._close);
	}
	_pick(e) {
		this._open = !1, e.run();
	}
	render() {
		return D`
      <button class="icon" ?disabled=${this.disabled} aria-label=${this.label} title=${this.label}
        @click=${() => this._open = !this._open}>${N(this.icon)}</button>
      ${this._open ? D`<div class="list">
            ${this.items.map((e) => e === "-" ? D`<hr />` : D`<button class="item" @click=${() => this._pick(e)}>
                    <span class="mark">${e.active ? N("check") : O}</span>${e.label}</button>`)}
          </div>` : O}
    `;
	}
};
customElements.define("itadaki-menu", ca);
// src/views/ai-run.js
var la = class extends k {
	static properties = {
		t: { attribute: !1 },
		heading: {},
		standing: {},
		noteRequired: { type: Boolean },
		variant: { type: Boolean },
		cancellable: { type: Boolean },
		disabled: { type: Boolean },
		_note: { state: !0 }
	};
	static styles = [A, o`
      :host { display: block; }
      .standing { white-space: pre-wrap; font-size: 0.9rem; }
      .foot { margin-top: 12px; justify-content: space-between; }
    `];
	updated(e) {
		if (!e.has("heading")) return;
		let t = this.renderRoot.querySelector("#note");
		t.value = this._note = "", this.scrollIntoView({
			block: "nearest",
			behavior: "smooth"
		}), this.noteRequired && t.focus({ preventScroll: !0 });
	}
	_run() {
		let e = this._note?.trim() ?? "", t = !!this.renderRoot.querySelector("#variant")?.checked;
		this.dispatchEvent(new CustomEvent("run", { detail: {
			note: e,
			asVariant: t
		} }));
	}
	render() {
		let e = this.t;
		return D`
      <div class="card">
        <h2>${this.heading}</h2>
        <slot></slot>
        <label>${e("standing")}</label>
        <div class="standing ${this.standing ? "" : "muted"}">${this.standing || e("standingNone")}</div>
        <label for="note">${this.noteRequired ? e("instruction") : e("note")}</label>
        <textarea id="note" rows="2" placeholder=${this.noteRequired ? e("adaptHint") : e("noteHint")}
          @input=${(e) => this._note = e.target.value}></textarea>
        <div class="row foot">
          ${this.variant ? D`<label class="row" style="margin:0"><input type="checkbox" id="variant" /> ${e("asVariant")}</label>` : D`<span></span>`}
          <div class="row">
            ${this.cancellable ? D`<button class="btn quiet" ?disabled=${this.disabled} @click=${() => this.dispatchEvent(new CustomEvent("cancel"))}>${e("cancel")}</button>` : O}
            <button class="btn" ?disabled=${this.disabled || this.noteRequired && !this._note?.trim()} @click=${this._run}>${e("run")}</button>
          </div>
        </div>
      </div>
    `;
	}
};
customElements.define("itadaki-ai-run", la);
// src/views/ai-task.js
var ua = class extends k {
	static properties = {
		api: { attribute: !1 },
		t: { attribute: !1 },
		task: { attribute: !1 },
		recipeIds: { attribute: !1 },
		instructions: { attribute: !1 },
		_busy: { state: !0 },
		_error: { state: !0 }
	};
	static styles = [A];
	_call({ note: e, asVariant: t }) {
		let n = this.recipeIds, r = e ? { note: e } : {}, { action: i, language: a } = this.task;
		return i === "adapt" ? ["adapt", {
			recipe_ids: n,
			instruction: e,
			as_variant: t
		}] : i === "tag" ? ["suggest_tags", {
			recipe_ids: n,
			...r
		}] : ["translate", {
			recipe_ids: n,
			language: a,
			...r
		}];
	}
	async _run(e) {
		this._busy = !0, this._error = void 0;
		try {
			let t = await this.api.call(...this._call(e.detail));
			this.dispatchEvent(new CustomEvent("started", { detail: t }));
		} catch (e) {
			this._error = this.t.error(e);
		} finally {
			this._busy = !1;
		}
	}
	render() {
		let e = this.t, { action: t, language: n, again: r } = this.task, i = t === "adapt";
		return D`<itadaki-ai-run .t=${e} cancellable ?variant=${i} ?noteRequired=${i}
      heading=${t === "translate" ? e("translateTo", { lang: e.langName(n) }) : e(`${t}Ai`)} .standing=${this.instructions[t]} ?disabled=${this._busy}
      @run=${this._run} @cancel=${() => this.dispatchEvent(new CustomEvent("cancel"))}>
      ${this.recipeIds.length > 1 ? D`<div class="muted">${e("forNRecipes", { n: this.recipeIds.length })}</div>` : O}
      ${r ? D`<div class="muted">${e("retranslateNote")}</div>` : O}
      ${t === "tag" ? D`<div class="muted">${e("tagAiExplain")}</div>` : O}
      ${this._error ? D`<div class="error">${this._error}</div>` : O}
    </itadaki-ai-run>`;
	}
};
customElements.define("itadaki-ai-task", ua);
// src/views/bulk.js
var da = class extends k {
	static properties = {
		api: { attribute: !1 },
		t: { attribute: !1 },
		lang: {},
		ai: { type: Boolean },
		languages: { attribute: !1 },
		instructions: { attribute: !1 },
		recipes: { attribute: !1 },
		tags: { attribute: !1 },
		_open: { state: !0 },
		_add: { state: !0 },
		_remove: { state: !0 },
		_busy: { state: !0 },
		_error: { state: !0 }
	};
	static styles = [A, o`
      :host { display: block; position: sticky; top: var(--header-height, 56px); z-index: 1; margin-bottom: 16px; }
      .bar { display: flex; align-items: center; gap: 4px; padding: 4px 4px 4px 16px; border-radius: 999px;
        background: var(--it-accent); color: var(--it-on-accent); box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2); }
      .count { flex: 1; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .bar .link { background: none; border: none; color: inherit; font: inherit; cursor: pointer; padding: 8px; text-decoration: underline; white-space: nowrap; }
      .panel { margin-top: 8px; }
      .actions { margin-top: 12px; justify-content: flex-end; }
      @media (max-width: 600px) { .bar .link.all { display: none; } .bar .icon { padding: 8px; } }
    `];
	get _ids() {
		return this.recipes.map((e) => e.id);
	}
	_toggle(e) {
		this._error = void 0, this._open = this._open && JSON.stringify(this._open) === JSON.stringify(e) ? void 0 : e, e === "tags" && (this._add = this._remove = []);
	}
	_done(e) {
		this._open = void 0, this.dispatchEvent(new CustomEvent("done", { detail: { message: e } }));
	}
	async _act(e) {
		this._busy = !0, this._error = void 0;
		try {
			await e();
		} catch (e) {
			this._error = this.t.error(e);
		} finally {
			this._busy = !1;
		}
	}
	_applyTags() {
		return this._act(async () => {
			let { changed: e } = await this.api.call("tag_recipes", {
				recipe_ids: this._ids,
				add: this._add,
				remove: this._remove
			});
			this._done(this.t("taggedN", { n: e }));
		});
	}
	_delete() {
		let e = this.t;
		return this._act(async () => {
			let t = await oi(this.api, e, this._ids, e("confirmDeleteN", { n: this._ids.length }));
			t && this._done(e("deletedN", { n: t.length }));
		});
	}
	_started(e) {
		let t = this.t, { draft_ids: n, skipped: r = [] } = e.detail;
		this._done([t("startedN", { n: n.length }), r.length ? t("skippedN", { n: r.length }) : ""].join(" ").trim());
	}
	_tagsPanel() {
		let e = this.t, t = new Set(this.recipes.flatMap((e) => e.tags)), n = (t, n, r, i) => D`<label>${t}</label>
      <itadaki-tags .entries=${n} .value=${r} lang=${this.lang} .t=${e} placeholder=${e("tagSearch")}
        @change=${(e) => i(e.detail.value)}></itadaki-tags>`;
		return D`<div class="card panel">
      ${n(e("addTags"), this.tags, this._add, (e) => this._add = e)}
      ${n(e("removeTags"), this.tags.filter((e) => t.has(e.id)), this._remove, (e) => this._remove = e)}
      <div class="row actions">
        ${this.ai ? D`<button class="btn quiet" ?disabled=${this._busy} @click=${() => this._toggle({ action: "tag" })}>${e("tagAi")}</button>` : O}
        <button class="btn" ?disabled=${this._busy || !(this._add.length || this._remove.length)} @click=${this._applyTags}>${e("apply")}</button>
      </div>
    </div>`;
	}
	render() {
		let e = this.t, t = (e, t, n) => D`<button class="icon" ?disabled=${this._busy} title=${t} aria-label=${t} @click=${n}>${N(e)}</button>`, n = this.languages.map((t) => ({
			label: e("translateTo", { lang: e.langName(t) }),
			run: () => this._toggle({
				action: "translate",
				language: t
			})
		})), r = this._open && this._open !== "tags" ? this._open : void 0;
		return D`
      <div class="bar">
        <span class="count">${e("selectedN", { n: this.recipes.length })}</span>
        <button class="link all" @click=${() => this.dispatchEvent(new CustomEvent("select-all"))}>${e("selectAll")}</button>
        ${t("tag", e("tags"), () => this._toggle("tags"))}
        ${this.ai ? D`<itadaki-menu icon="translate" label=${e("translate")} .items=${n} ?disabled=${this._busy}></itadaki-menu>` : O}
        ${this.ai ? t("adapt", e("adapt"), () => this._toggle({ action: "adapt" })) : O}
        ${t("delete", e("delete"), this._delete)}
        ${t("close", e("clearSelection"), () => this.dispatchEvent(new CustomEvent("clear")))}
      </div>
      ${this._open === "tags" ? this._tagsPanel() : O}
      ${r ? D`<itadaki-ai-task class="panel" .api=${this.api} .t=${e} .task=${r} .recipeIds=${this._ids}
            .instructions=${this.instructions} @started=${this._started} @cancel=${() => this._open = void 0}></itadaki-ai-task>` : O}
      ${this._error ? D`<div class="card panel error">${this._error}</div>` : O}
    `;
	}
};
customElements.define("itadaki-bulk", da);
// src/views/list.js
var eo = {
	query: "",
	searching: !1,
	selected: /* @__PURE__ */ new Set()
}, to = "itadaki.list", no = class extends k {
	static properties = {
		api: { attribute: !1 },
		t: { attribute: !1 },
		lang: {},
		narrow: { type: Boolean },
		admin: { type: Boolean },
		ai: { type: Boolean },
		languages: { attribute: !1 },
		instructions: { attribute: !1 },
		_selected: { state: !0 },
		_notice: { state: !0 },
		_recipes: { state: !0 },
		_drafts: { state: !0 },
		_query: { state: !0 },
		_tags: { state: !0 },
		_filter: { state: !0 },
		_group: { state: !0 },
		_searching: { state: !0 },
		_error: { state: !0 }
	};
	static styles = [A, o`
      .grid { display: grid; gap: 16px; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); }
      .recipe { cursor: pointer; display: flex; flex-direction: column; gap: 8px; min-height: 96px; }
      .recipe:hover { box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1); }
      .recipe .name { font-weight: 600; font-size: 1.05rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .search { max-width: 560px; }
      .chosen { margin-bottom: 8px; }
      .grid + .group { margin-top: 24px; }
      .inbox { margin-bottom: 24px; }
      .request { font-size: 0.85rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .photo { padding: 0 0 16px; overflow: hidden; }
      .photo > :not(.picture) { padding: 0 16px; }
      .picture { position: relative; margin-bottom: 4px; }
      .picture img, .picture .placeholder { width: 100%; height: 150px; object-fit: cover; display: block; }
      .picture .placeholder { background: linear-gradient(135deg, var(--it-soft), transparent); }
      /* Time, translations and variant sit on the photo, leaving the line under the title to tags. */
      .badges { position: absolute; left: 8px; bottom: 8px; display: flex; gap: 4px; max-width: calc(100% - 16px); }
      .badges span { display: inline-flex; align-items: center; gap: 3px; padding: 2px 8px; border-radius: 999px;
        font-size: 0.75rem; white-space: nowrap; color: #fff; background: rgba(0, 0, 0, 0.55); backdrop-filter: blur(4px); }
      .badges svg { width: 14px; height: 14px; fill: currentColor; }
      /* Ticking a card selects it for the bulk actions; a click elsewhere opens it. */
      .pick { position: absolute; top: 8px; left: 8px; width: 32px; height: 32px; padding: 5px; border-radius: 50%;
        border: 2px solid #fff; background: rgba(0, 0, 0, 0.3); color: transparent; cursor: pointer; display: flex; }
      .pick svg { width: 100%; height: 100%; fill: currentColor; }
      .pick:hover { color: rgba(255, 255, 255, 0.7); }
      .pick.on { background: var(--it-accent); border-color: var(--it-accent); color: var(--it-on-accent); }
      .selected { outline: 3px solid var(--it-accent); }
      .notice { background: var(--it-soft); }
      .chip.ready { background: var(--it-accent); color: var(--it-on-accent); }
      .chip.failed { background: color-mix(in srgb, var(--it-error) 18%, transparent); }
      @media (max-width: 600px) {
        .grid { gap: 10px; grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .recipe:not(.photo) { padding: 12px; }
        .photo { padding-bottom: 12px; }
        .photo > :not(.picture) { padding: 0 10px; }
        .picture img, .picture .placeholder { height: 110px; }
        .badges { left: 6px; bottom: 6px; }
        .recipe .name { font-size: 0.95rem; }
      }
    `];
	connectedCallback() {
		super.connectedCallback(), this._query = eo.query;
		let e = ia(to, {});
		this._filter = Array.isArray(e.tags) ? e.tags : [], this._group = oa.includes(e.group) ? e.group : "none", this._searching = eo.searching, this._selected = eo.selected, this._load(), this._loadTags(), this._loadDrafts(), this._unsubscribe = this.api.subscribeDrafts((e) => {
			this._loadDrafts(), e.status === "saved" && this._load();
		});
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._unsubscribe?.then((e) => e());
	}
	async _loadTags() {
		try {
			let [e, t] = await Promise.all([ir(this.api, "recipe_tags"), ir(this.api, "ingredient_tags")]);
			this._tags = [...e, ...t].sort(cr(this.lang));
			let n = this._filter.filter((e) => this._tags.some((t) => t.id === e));
			n.length !== this._filter.length && this._setFilter(n);
		} catch (e) {
			this._error = this.t.error(e);
		}
	}
	_save() {
		aa(to, {
			tags: this._filter,
			group: this._group
		});
	}
	_setFilter(e) {
		this._filter = e, this._save(), this._load();
	}
	_setGroup(e) {
		this._group = e, this._save();
	}
	_groupLabel = (e, t) => {
		let n = this.t;
		if (t === null) return n(e === "tag" ? "noTags" : "noTime");
		if (e === "tag") {
			let e = this._tags?.find((e) => e.id === t);
			return e && j(e, this.lang);
		}
		return e === "language" ? n.langName(t) : n(`time_${t}`);
	};
	async _load() {
		let e = this._filter;
		try {
			let t = await this.api.call("list_recipes", {
				prefer_language: this.lang,
				query: this._query || void 0,
				...e.length ? { tags: e } : {}
			});
			this._recipes = t.recipes;
			let n = new Set(t.recipes.map((e) => e.id));
			this._select([...this._selected].filter((e) => n.has(e))), this._error = void 0;
		} catch (e) {
			this._error = this.t.error(e);
		}
	}
	async _loadDrafts() {
		try {
			this._drafts = (await this.api.call("list_drafts")).drafts;
		} catch (e) {
			this._error = this.t.error(e);
		}
	}
	_select(e) {
		this._selected = eo.selected = new Set(e);
	}
	_toggleSelected(e, t) {
		e.stopPropagation(), this._notice = void 0;
		let n = new Set(this._selected);
		n.delete(t) || n.add(t), this._select(n);
	}
	_bulkDone(e) {
		this._notice = e.detail.message, this._load();
	}
	_bulkBar() {
		let e = (this._recipes || []).filter((e) => this._selected.has(e.id));
		return e.length ? D`<itadaki-bulk .api=${this.api} .t=${this.t} lang=${this.lang} ?ai=${this.ai} .languages=${this.languages}
      .instructions=${this.instructions} .recipes=${e} .tags=${(this._tags || []).filter((e) => e.kind === "recipe")}
      @select-all=${() => this._select(this._recipes.map((e) => e.id))} @clear=${() => this._select([])}
      @done=${this._bulkDone}></itadaki-bulk>` : O;
	}
	_search(e) {
		this._query = eo.query = e, clearTimeout(this._timer), this._timer = setTimeout(() => this._load(), 250);
	}
	async _setSearching(e) {
		if (this._searching = eo.searching = e, e) {
			await this.updateComplete;
			let e = this.renderRoot.querySelector(".search");
			await e.updateComplete, e.focus();
		} else (this._query || this._filtered) && (this._query = eo.query = "", this._setFilter([]));
	}
	get _filtered() {
		return this._filter.length > 0;
	}
	_tagBar(e) {
		let t = this.t;
		return D`<itadaki-tags slot=${e === "box" ? "title" : O} class=${e === "box" ? "search" : "chosen"}
      only=${e} freeText .entries=${this._tags || []}
      .value=${this._filter} .text=${this._query} lang=${this.lang} .hint=${(e) => ({
			name: j(e, this.lang),
			hint: e.kind === "ingredient" ? t("ingredientTag") : ""
		})} .t=${t}
      placeholder=${t("search")} @text=${(e) => this._search(e.detail.value)} @change=${(e) => this._setFilter(e.detail.value)}></itadaki-tags>`;
	}
	_picture(e) {
		let t = this.t, n = ai(e);
		return D`<div class="picture">
      ${e.image_url ? D`<img src=${e.thumbnail_url || e.image_url} alt="" loading="lazy" referrerpolicy="no-referrer" />` : D`<div class="placeholder"></div>`}
      <button class="pick ${this._selected.has(e.id) ? "on" : ""}" title=${t("select")} aria-label=${t("select")}
        aria-pressed=${this._selected.has(e.id)} @click=${(t) => this._toggleSelected(t, e.id)}>${N("check")}</button>
      <div class="badges">
        ${n ? D`<span>${N("clock")}${t("minutes", { n })}</span>` : O}
        ${e.languages.length > 1 ? D`<span title=${e.languages.map((e) => t.langName(e)).join(", ")}>${N("translate")}</span>` : O}
        ${e.relation === "variant" ? D`<span>${t("variant")}</span>` : O}
      </div>
    </div>`;
	}
	_tagNames(e) {
		let t = new Map((this._tags || []).map((e) => [e.id, e]));
		return e.tags.filter((e) => t.has(e)).map((e) => j(t.get(e), this.lang));
	}
	_card(e) {
		return D`<div class="card recipe photo ${this._selected.has(e.id) ? "selected" : ""}" @click=${() => this._open(e.id)}>
      ${this._picture(e)}
      <div class="name" title=${e.title}>${e.title}</div>
      <itadaki-fit-chips .labels=${this._tagNames(e)}></itadaki-fit-chips>
    </div>`;
	}
	_open(e) {
		M(this, {
			view: "recipe",
			id: e
		});
	}
	render() {
		let e = this.t;
		return D`<itadaki-page .t=${e} header=${e("recipes")} home ?narrow=${this.narrow}>
      ${this._searching ? D`${this._tagBar("box")}${ni("close", e("closeSearch"), () => this._setSearching(!1))}` : ni("search", e("search"), () => this._setSearching(!0))}
      <itadaki-menu slot="actions" icon="group" label=${e("groupBy")}
        .items=${oa.map((t) => ({
			label: e(`group_${t}`),
			active: t === this._group,
			run: () => this._setGroup(t)
		}))}></itadaki-menu>
      ${this.admin ? ni("cog", e("manage"), () => M(this, { view: "manage" })) : O}
      ${this._filtered ? this._tagBar("chips") : O}
      ${this._bulkBar()}
      ${this._notice ? D`<div class="banner notice">${this._notice}</div>` : O}
      ${this._error ? D`<div class="error">${this._error}</div>` : O}
      ${this._drafts?.length ? D`<h2>${e("drafts")}</h2>
            <div class="grid inbox">
              ${this._drafts.map((t) => D`
                  <div class="card recipe" @click=${() => M(this, {
			view: "draft",
			id: t.id
		})}>
                    <div class="name">${t.title}</div>
                    ${ra(e, t) ? D`<div class="muted request">${ra(e, t)}</div>` : O}
                    <div class="row">
                      <span class="chip">${e.action(t.action)}</span>
                      <span class="chip ${t.status}">${e.status(t.status)}</span>
                    </div>
                  </div>
                `)}
            </div>
            <h2>${e("recipes")}</h2>` : O}
      ${this._recipes?.length === 0 && !this._query && !this._filtered ? D`<p class="muted">${e("empty")}</p>` : O}
      ${this._recipes?.length === 0 && (this._filtered || this._query) ? D`<p class="muted">${e("noMatches")}</p>` : O}
      ${function(e, t, n) {
			if (t === "none") return [{
				key: "all",
				label: "",
				recipes: e
			}];
			let r = {
				tag: (e) => e.tags,
				language: (e) => [e.language],
				time: (e) => {
					let t = ai(e);
					return t ? [sa.find((e) => t <= e)] : [];
				}
			}[t], i = /* @__PURE__ */ new Map(), a = [];
			for (let o of e) {
				let e = r(o).filter((e) => n(t, e) !== void 0);
				e.length || a.push(o);
				for (let r of e) i.has(r) || i.set(r, {
					key: r,
					label: n(t, r),
					recipes: []
				}), i.get(r).recipes.push(o);
			}
			let o = [...i.values()].sort(t === "time" ? (e, t) => e.key - t.key : (e, t) => e.label.localeCompare(t.label));
			return a.length && o.push({
				key: null,
				label: n(t, null),
				recipes: a
			}), o;
		}(this._recipes || [], this._group, this._groupLabel).map((e) => D`${e.label ? D`<h2 class="group">${e.label}</h2>` : O}
          <div class="grid">${e.recipes.map((e) => this._card(e))}</div>`)}
      <div class="fab-space"></div>
    </itadaki-page>
    ${ri("plus", e("add"), () => M(this, { view: "add" }))}`;
	}
};
customElements.define("itadaki-list", no);
// src/views/amount.js
var ro = class extends k {
	static properties = {
		value: { type: Number },
		text: {},
		unit: {},
		label: {},
		_editing: { state: !0 }
	};
	static styles = [A, o`
      :host { display: inline-flex; }
      button { font: inherit; color: inherit; font-weight: inherit; background: none; border: none; padding: 2px 6px;
        margin: -2px -6px; border-radius: 8px; cursor: pointer; text-decoration: underline dotted var(--it-muted);
        text-underline-offset: 4px; white-space: nowrap; }
      button:hover { background: var(--it-soft); }
      .edit { display: inline-flex; align-items: center; gap: 6px; white-space: nowrap; }
      input[type="number"] { width: 5.5em; padding: 4px 8px; font-weight: inherit; text-align: right; }
    `];
	updated(e) {
		if (e.has("_editing") && this._editing) {
			let e = this.renderRoot.querySelector("input");
			e.focus(), e.select();
		}
	}
	_commit(e) {
		if (!this._editing) return;
		this._editing = !1;
		let t = Number(e.value);
		e.value !== "" && t > 0 && t !== this.value && this.dispatchEvent(new CustomEvent("amount", { detail: { value: t } }));
	}
	_key(e) {
		e.key === "Enter" && this._commit(e.target), e.key === "Escape" && (this._editing = !1);
	}
	render() {
		return this._editing ? D`<span class="edit">
      <input type="number" inputmode="decimal" step="any" min="0" aria-label=${this.label}
        .value=${String(Math.round(this.value * 100) / 100)} @keydown=${this._key} @blur=${(e) => this._commit(e.target)} />
      ${this.unit}
    </span>` : D`<button title=${this.label} @click=${() => this._editing = !0}>${this.text}</button>`;
	}
};
customElements.define("itadaki-amount", ro);
// src/views/busy.js
var io = class extends k {
	static properties = { text: {} };
	static styles = [A, o`
      :host { display: flex; align-items: center; gap: 12px; padding: 16px 0; }
      .spinner {
        width: 22px; height: 22px; border-radius: 50%;
        border: 3px solid var(--it-soft); border-top-color: var(--it-accent);
        animation: spin 0.9s linear infinite;
      }
      @keyframes spin { to { transform: rotate(360deg); } }
    `];
	render() {
		return D`<div class="spinner"></div><span class="muted">${this.text}</span>`;
	}
};
customElements.define("itadaki-busy", io);
// src/views/shopping.js
var ao = class extends k {
	static properties = {
		api: { attribute: !1 },
		t: { attribute: !1 },
		recipeId: {},
		factor: { type: Number },
		subject: {},
		_items: { state: !0 },
		_lists: { state: !0 },
		_list: { state: !0 },
		_busy: { state: !0 },
		_error: { state: !0 }
	};
	static styles = [A, o`
      :host { display: block; }
      .item { display: grid; grid-template-columns: auto minmax(0, 1fr) 5.5em; gap: 8px; align-items: center; padding: 8px 0; }
      .item + .item { border-top: var(--it-row-rule); }
      .item input[type="checkbox"] { width: 20px; height: 20px; margin: 0; }
      .item input[type="text"] { padding: 6px 10px; border-radius: 10px; }
      .item .amount { text-align: right; }
      .item:not(.on) input[type="text"] { opacity: 0.6; }
      .foot { margin-top: 12px; display: grid; gap: 8px; }
      .foot .row { justify-content: flex-end; }
    `];
	updated(e) {
		(e.has("recipeId") || e.has("factor")) && this._load();
	}
	async _load() {
		try {
			let [e, { items: t }] = await Promise.all([this._lists ? null : this.api.call("get_shopping_settings"), this.api.call("shopping_items", {
				recipe_id: this.recipeId,
				factor: this.factor
			})]);
			e && (this._lists = e.lists, this._list = e.list);
			let n = new Set((this._items ?? []).flatMap((e) => e.checked ? e.lines : []));
			this._items = t.map((e) => ({
				...e,
				checked: e.lines.some((e) => n.has(e))
			})), this._error = void 0;
		} catch (e) {
			this._error = this.t.error(e);
		}
	}
	_set(e, t) {
		this._items = this._items.map((n, r) => r === e ? {
			...n,
			...t
		} : n);
	}
	async _add() {
		let e = this._items.filter((e) => e.checked);
		this._busy = !0, this._error = void 0;
		try {
			let t = e.map(({ name: e, quantity: t }) => ({
				name: e,
				quantity: t
			})), { added: n } = await this.api.call("add_to_shopping_list", {
				list: this._list,
				items: t,
				description: this.subject
			}), r = this._lists.find((e) => e.entity_id === this._list)?.name ?? this._list;
			this.dispatchEvent(new CustomEvent("added", { detail: { message: this.t("addedN", {
				n,
				list: r
			}) } }));
		} catch (e) {
			this._error = this.t.error(e);
		} finally {
			this._busy = !1;
		}
	}
	render() {
		let e = this.t, t = this._items?.filter((e) => e.checked).length ?? 0;
		return D`
      ${this._items ? D`${this._items.map((t, n) => D`<div class="item ${t.checked ? "on" : ""}">
              <input type="checkbox" .checked=${t.checked} @change=${(e) => this._set(n, { checked: e.target.checked })} />
              <input type="text" aria-label=${e("name")} .value=${t.name}
                @input=${(e) => this._set(n, {
			name: e.target.value,
			checked: !0
		})} />
              <input type="text" class="amount" aria-label=${e("amount")} .value=${t.quantity}
                @input=${(e) => this._set(n, {
			quantity: e.target.value,
			checked: !0
		})} />
            </div>`)}` : this._error ? O : D`<itadaki-busy></itadaki-busy>`}
      ${this._lists && !this._lists.length ? D`<div class="error">${e("noTodoLists")}</div>` : O}
      ${this._error ? D`<div class="error">${this._error}</div>` : O}
      <div class="foot">
        ${this._lists?.length > 1 ? D`<select aria-label=${e("todoList")} @change=${(e) => this._list = e.target.value}>
              ${this._lists.map((e) => D`<option value=${e.entity_id} ?selected=${e.entity_id === this._list}>${e.name}</option>`)}
            </select>` : O}
        <div class="row">
          <button class="btn quiet" ?disabled=${this._busy} @click=${() => this.dispatchEvent(new CustomEvent("cancel"))}>${e("cancel")}</button>
          <button class="btn" ?disabled=${this._busy || !t || !this._list} @click=${this._add}>${e("addN", { n: t })}</button>
        </div>
      </div>`;
	}
};
customElements.define("itadaki-shopping", ao);
// src/views/body.js
function oo(e, t) {
	let n = [];
	return e.forEach((e, r) => {
		let i = t(e, r) || "", a = n[n.length - 1];
		a && a.section === i ? a.items.push(e) : n.push({
			section: i,
			items: [e]
		});
	}), n;
}
var so = class extends k {
	static properties = {
		recipe: { attribute: !1 },
		lines: { attribute: !1 },
		t: { attribute: !1 },
		cooking: {
			type: Boolean,
			reflect: !0
		},
		scalable: { type: Boolean }
	};
	static styles = [A, o`
      :host { display: grid; gap: 16px; grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); }
      @media (max-width: 800px) { :host { grid-template-columns: minmax(0, 1fr); } }
      .item { display: flex; gap: 14px; padding: 12px 0; line-height: 1.5; }
      .item + .item { border-top: var(--it-row-rule); }
      .item:first-of-type { padding-top: 4px; }
      .ingredient { display: block; }
      .ingredient .line { display: flex; gap: 12px; justify-content: space-between; align-items: baseline; }
      .measure { text-align: right; white-space: nowrap; font-weight: 600; }
      .ingredient .note { font-size: 0.85em; color: var(--it-muted); }
      .num { flex-shrink: 0; width: 1.8em; height: 1.8em; border-radius: 50%; display: grid; place-items: center;
        background: var(--it-soft); font-weight: 600; font-size: 0.85em; }
      :host([cooking]) { font-size: 1.3rem; }
      :host([cooking]) h2 { font-size: 1.4rem; }
      :host([cooking]) .item { padding: 20px 0; line-height: 1.6; }
      h3 { font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.04em; color: var(--it-muted); margin: 16px 0 4px; }
      .notes { grid-column: 1 / -1; white-space: pre-wrap; }
      .head { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: -8px -8px 12px 0; min-height: 40px; }
      .card > .head { padding-bottom: 0; }
      .head h2 { margin: 0; }
    `];
	_measure(e) {
		let t = this.recipe.ingredients[e.index]?.quantity;
		return !this.scalable || t == null ? e.measure : D`<itadaki-amount .value=${t} text=${e.measure} unit=${e.unit}
      label=${this.t("amountFor", { name: e.name })} @amount=${(e) => this.dispatchEvent(new CustomEvent("scale", {
			detail: { ratio: e.detail.value / t },
			bubbles: !0,
			composed: !0
		}))}></itadaki-amount>`;
	}
	render() {
		let { recipe: e, lines: t, t: n } = this, r = oo(t.map((e, t) => ({
			...e,
			index: t
		})), (t) => e.ingredients[t.index]?.section), i = oo(e.steps.map((e, t) => ({
			...e,
			number: t + 1
		})), (e) => e.section);
		return D`
      <div class="card">
        <div class="head"><h2>${n("ingredients")}</h2><slot name="ingredients-action"></slot></div>
        <slot name="ingredients-note"></slot>
        <slot name="ingredients">${r.map((e) => D`${e.section ? D`<h3>${e.section}</h3>` : O}
            ${e.items.map((e) => D`<div class="item ingredient">
                <div class="line"><span>${e.name}</span><span class="measure">${this._measure(e)}</span></div>
                ${e.note ? D`<div class="note">${e.note}</div>` : O}
              </div>`)}`)}</slot>
      </div>
      <div class="card">
        <h2>${n("steps")}</h2>
        ${i.map((e) => D`${e.section ? D`<h3>${e.section}</h3>` : O}
            ${e.items.map((e) => D`<div class="item"><span class="num">${e.number}</span><span>${e.text}</span></div>`)}`)}
      </div>
      ${e.notes && !this.cooking ? D`<div class="card notes"><h2>${n("notes")}</h2>${e.notes}</div>` : O}
    `;
	}
};
customElements.define("itadaki-body", so);
// src/scale.js
var co = (e) => `itadaki.scale.${e}`, lo = (e) => {
	let t = Math.round(e * 1e4) / 1e4;
	return Math.abs(t - 1) < .001 ? 1 : t;
};
function uo(e, t) {
	aa(co(e), t === 1 ? void 0 : t);
}
// src/views/recipe.js
var es = class extends k {
	static properties = {
		api: { attribute: !1 },
		t: { attribute: !1 },
		lang: {},
		languages: { attribute: !1 },
		ai: { type: Boolean },
		instructions: { attribute: !1 },
		recipeId: {},
		_data: { state: !0 },
		_factor: { state: !0 },
		_shopping: { state: !0 },
		_notice: { state: !0 },
		_error: { state: !0 },
		_tags: { state: !0 },
		_task: { state: !0 },
		_drafts: { state: !0 },
		_cooking: { state: !0 }
	};
	static styles = [A, o`
      .hero { display: flex; gap: 20px; align-items: flex-start; margin-bottom: 16px; }
      .hero img { width: 360px; max-width: 45%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: var(--it-radius); flex-shrink: 0; }
      @media (max-width: 600px) { .hero { flex-direction: column; } .hero img { width: 100%; max-width: none; height: auto; } }
      h1 { margin: 0 0 8px; font-size: 1.6rem; }
      .meta { margin: 8px 0; }
      .cart { padding: 8px; }
      .cart.on { background: var(--it-accent); color: var(--it-on-accent); }
      .scale svg { width: 14px; height: 14px; fill: currentColor; }
      .adapt { margin-bottom: 16px; }
      .variants { margin-top: 16px; }
      .drafts { margin-bottom: 16px; }
      .draft { display: flex; gap: 10px; align-items: center; width: 100%; text-align: left; font: inherit;
        color: inherit; background: none; border: none; padding: 8px 0; cursor: pointer; }
      .draft:hover { color: var(--it-accent); }
      .chip.tag { background: none; border: 1px solid var(--it-divider); }
      .chip.ready { background: var(--it-accent); color: var(--it-on-accent); }
      .chip.failed { background: color-mix(in srgb, var(--it-error) 18%, transparent); }
      a { color: var(--it-accent); }
      .cooking { position: fixed; inset: 0; z-index: 10; overflow-y: auto;
        background: var(--primary-background-color, #f2f2f7); }
      .cooking header { position: sticky; top: 0; z-index: 1; display: flex; align-items: center; gap: 8px;
        padding: 4px 4px 4px 20px; background: var(--primary-background-color, #f2f2f7); }
      .cooking h1 { flex: 1; min-width: 0; margin: 0; font-size: 1.5rem; }
      .cooking .body { max-width: 1100px; margin: 0 auto; padding: 8px 16px 32px; }
    `];
	connectedCallback() {
		super.connectedCallback(), this._unsubscribe = this.api.subscribeDrafts(() => this._loadDrafts());
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._unsubscribe?.then((e) => e()), this._keepAwake(!1);
	}
	_keepAwake(e) {
		document.removeEventListener("visibilitychange", this._onVisible), this._wakeLock?.then((e) => e?.release()), this._wakeLock = void 0, e && navigator.wakeLock && (this._onVisible ??= () => document.visibilityState === "visible" && this._keepAwake(!0), document.addEventListener("visibilitychange", this._onVisible), this._wakeLock = navigator.wakeLock.request("screen").catch(() => void 0));
	}
	updated(e) {
		e.has("_cooking") && this._keepAwake(!!this._cooking), e.has("recipeId") && (this._factor = function(e) {
			let t = Number(ia(co(e), 1));
			return t > 0 ? t : 1;
		}(this.recipeId), this._shopping = !1, this._notice = void 0, this._task = void 0, this._cooking = !1, this._load(), this._loadDrafts());
	}
	async _loadDrafts() {
		try {
			this._drafts = (await this.api.call("list_drafts", { recipe_id: this.recipeId })).drafts;
		} catch {
			this._drafts = [];
		}
	}
	async _load() {
		try {
			let [e, t] = await Promise.all([this.api.call("get_recipe", {
				recipe_id: this.recipeId,
				factor: this._factor
			}), this._tags ?? ir(this.api, "recipe_tags")]);
			this._data = e, this._tags = t, this._error = void 0;
		} catch (e) {
			this._error = this.t.error(e);
		}
	}
	_scale(e) {
		this._setFactor(lo(this._factor * e));
	}
	_setFactor(e) {
		this._factor = e, uo(this.recipeId, e), this._load();
	}
	_scaleChip() {
		if (this._factor === 1) return O;
		let e = this.t("resetScale");
		return D`<button class="chip active scale" title=${e} aria-label=${e} @click=${() => this._setFactor(1)}>
      ${this.t("scaled", { n: Math.round(this._factor * 100) / 100 })} ${N("close")}</button>`;
	}
	_yield() {
		let e = this.t, { recipe: t, yield: n } = this._data, r = t.yield_quantity;
		if (!r) return O;
		let i = Math.round(r * 100) / 100, a = (e) => this._scale(e / r);
		return D`<itadaki-amount .value=${r} text=${n ? e("makes", { measure: n.measure }) : e("serves", { n: i })}
      unit=${n ? n.unit : e("people")} label=${e("yield")} @amount=${(e) => a(e.detail.value)}></itadaki-amount>`;
	}
	async _keepTranslation() {
		try {
			await this.api.call("mark_translation_synced", { recipe_id: this.recipeId }), await this._load();
		} catch (e) {
			this._error = this.t.error(e);
		}
	}
	async _delete() {
		try {
			await oi(this.api, this.t, [this.recipeId], this.t("confirmDelete")) && M(this, {
				view: "list",
				replace: !0
			});
		} catch (e) {
			this._error = this.t.error(e);
		}
	}
	render() {
		return this._cooking ? this._cookingMode() : D`<itadaki-page .t=${this.t}>${this._data ? this._actions() : O}${this._content()}</itadaki-page>
      ${this._data ? ri("cook", this.t("cook"), () => this._cooking = !0) : O}`;
	}
	_cookingMode() {
		let { recipe: e, lines: t } = this._data;
		return D`<div class="cooking">
      <header>
        <h1>${e.title}</h1>
        ${this._scaleChip()}
        <button class="icon" aria-label=${this.t("closeCooking")} title=${this.t("closeCooking")}
          @click=${() => this._cooking = !1}>${N("close")}</button>
      </header>
      <div class="body"><itadaki-body cooking scalable .recipe=${e} .lines=${t} .t=${this.t}
        @scale=${(e) => this._scale(e.detail.ratio)}></itadaki-body></div>
    </div>`;
	}
	_actions() {
		let e = this.t, { recipe: t, translations: n } = this._data, r = [{
			id: t.id,
			language: t.language
		}, ...n].sort((e, t) => e.language.localeCompare(t.language)), i = this.ai ? this.languages.filter((e) => !r.some((t) => t.language === e)) : [], a = [
			...r.map((n) => ({
				label: e.langName(n.language),
				active: n.id === t.id,
				run: () => n.id !== t.id && (uo(n.id, this._factor), M(this, {
					view: "recipe",
					id: n.id,
					replace: !0
				}))
			})),
			...i.length ? ["-"] : [],
			...i.map((t) => ({
				label: e("translateTo", { lang: e.langName(t) }),
				run: () => this._task = {
					action: "translate",
					language: t
				}
			}))
		];
		return D`
      ${a.length > 1 ? D`<itadaki-menu slot="actions" icon="translate" label=${e("language")} .items=${a}></itadaki-menu>` : O}
      ${ni("edit", e("edit"), () => M(this, {
			view: "edit",
			id: t.id
		}))}
      ${this.ai ? ni("tag", e("tagAi"), () => this._toggleTask("tag")) : O}
      ${this.ai ? ni("adapt", e("adapt"), () => this._toggleTask("adapt")) : O}
      ${ni("delete", e("delete"), this._delete)}
    `;
	}
	_toggleTask(e) {
		this._task = this._task?.action === e ? void 0 : { action: e };
	}
	_taskCard() {
		let e = this._task.again ? this._data.parent.id : this.recipeId;
		return D`<itadaki-ai-task class="adapt" .api=${this.api} .t=${this.t} .task=${this._task}
      .recipeIds=${[e]} .instructions=${this.instructions}
      @started=${this._started} @cancel=${() => this._task = void 0}></itadaki-ai-task>`;
	}
	_started(e) {
		let [t] = e.detail.draft_ids;
		t ? M(this, {
			view: "draft",
			id: t
		}) : this._error = this.t("nothingToTranslate");
	}
	_content() {
		let e = this.t;
		if (!this._data) return this._error ? D`<div class="error">${this._error}</div>` : D`<itadaki-busy></itadaki-busy>`;
		let { recipe: t, lines: n, variants: r, stale: i, parent: a } = this._data, o = ai(t);
		return D`
      <div class="hero">
        ${t.image_url ? D`<img src=${t.image_url} alt="" referrerpolicy="no-referrer" />` : O}
        <div>
          <h1>${t.title}</h1>
          ${t.description ? D`<div class="muted">${t.description}</div>` : O}
          <div class="row meta">
            <span class="chip">${e.langName(t.language)}</span>
            ${t.relation === "variant" && a ? D`<button class="chip" @click=${() => M(this, {
			view: "recipe",
			id: a.id
		})}>
                  ${e("variant")}: ${a.title}</button>` : O}
            ${o ? D`<span class="chip">${e("minutes", { n: o })}</span>` : O}
            ${this._yield()}
            ${this._scaleChip()}
          </div>
          ${t.tags.length ? D`<div class="row meta">${t.tags.map((e) => {
			let n = this._tags.find((t) => t.id === e);
			return D`<span class="chip tag">${n ? j(n, t.language) : e}</span>`;
		})}</div>` : O}
          ${t.source_url ? D`<div class="muted"><a href=${t.source_url} target="_blank" rel="noreferrer">${e("source")}</a></div>` : O}
        </div>
      </div>

      ${i ? D`<div class="banner row">${e("stale")}
            ${this.ai ? D`<button class="btn quiet"
                  @click=${() => this._task = {
			action: "translate",
			language: t.language,
			again: !0
		}}>${e("retranslate")}</button>` : O}
            <button class="btn quiet" title=${e("keepTranslationHint")} @click=${this._keepTranslation}>${e("keepTranslation")}</button>
          </div>` : O}

      ${this._task ? this._taskCard() : O}
      ${this._drafts?.length ? D`<div class="card drafts">
            <h2>${e("inProgress")}</h2>
            ${this._drafts.map((t) => D`<button class="draft" @click=${() => M(this, {
			view: "draft",
			id: t.id
		})}>
                <span class="chip ${t.status}">${e.status(t.status)}</span>
                <span>${e.action(t.action)}${ra(e, t) ? ` · ${ra(e, t)}` : ""}</span>
              </button>`)}
          </div>` : O}
      ${this._error ? D`<div class="error">${this._error}</div>` : O}

      <itadaki-body scalable .recipe=${t} .lines=${n} .t=${e} @scale=${(e) => this._scale(e.detail.ratio)}>
        <button slot="ingredients-action" class="icon cart ${this._shopping ? "on" : ""}" aria-label=${e("toShoppingList")}
          title=${e("toShoppingList")} aria-pressed=${this._shopping ? "true" : "false"}
          @click=${() => (this._shopping = !this._shopping, this._notice = void 0)}>${N("cart")}</button>
        ${this._notice ? D`<div slot="ingredients-note" class="muted">${this._notice}</div>` : O}
        ${this._shopping ? D`<itadaki-shopping slot="ingredients" .api=${this.api} .t=${e} recipeId=${t.id} .factor=${this._factor}
              subject=${t.title} @cancel=${() => this._shopping = !1}
              @added=${(e) => (this._shopping = !1, this._notice = e.detail.message)}></itadaki-shopping>` : O}
      </itadaki-body>

      ${r.length ? D`<div class="card variants">
            <h2>${e("variants")}</h2>
            <div class="row">${r.map((e) => D`<button class="chip" @click=${() => M(this, {
			view: "recipe",
			id: e.id
		})}>${e.title}</button>`)}</div>
          </div>` : O}
      <div class="fab-space"></div>
    `;
	}
};
customElements.define("itadaki-recipe", es);
// src/views/import.js
var ts = class extends k {
	static properties = {
		api: { attribute: !1 },
		t: { attribute: !1 },
		ai: { type: Boolean },
		url: {},
		instructions: { attribute: !1 },
		_noData: { state: !0 },
		_busy: { state: !0 },
		_error: { state: !0 }
	};
	static styles = [A, o`.card + .card, .card + itadaki-ai-run { margin-top: 16px; }`];
	get _url() {
		return this.renderRoot.querySelector("#url").value.trim();
	}
	async _import(e) {
		e.preventDefault(), this._url && (this._noData = !1, await this._open("import_url", { url: this._url }));
	}
	async _open(e, t) {
		this._busy = !0, this._error = void 0;
		try {
			let { draft_id: n } = await this.api.call(e, t);
			M(this, {
				view: "draft",
				id: n
			});
		} catch (e) {
			e.key === "no_recipe_data" ? this._noData = !0 : this._error = this.t.error(e);
		} finally {
			this._busy = !1;
		}
	}
	render() {
		let e = this.t;
		return D`<itadaki-page .t=${e} header=${e("addRecipe")}>
      <form class="card" @submit=${this._import}>
        <h2>${e("importTitle")}</h2>
        <label for="url">${e("url")}</label>
        <itadaki-text id="url" type="url" .value=${this.url ?? ""} placeholder="https://" @input=${() => this._noData = !1}></itadaki-text>
        ${this.ai ? O : D`<div class="muted" style="margin-top:12px">${e("importNoAi")}</div>`}
        <div class="row" style="margin-top:16px">
          <button class="btn" type="submit" ?disabled=${this._busy}>${e("import")}</button>
        </div>
        ${this._noData && !this.ai ? D`<div class="error">${e("noRecipeDataNoAi")}</div>` : O}
        ${this._busy ? D`<itadaki-busy></itadaki-busy>` : O}
        ${this._error ? D`<div class="error">${this._error}</div>` : O}
      </form>
      ${this._noData && this.ai ? D`<itadaki-ai-run .t=${e} heading=${e("importAi")} .standing=${this.instructions.extract}
            ?disabled=${this._busy} @run=${(e) => this._open("extract_url", {
			url: this._url,
			...e.detail.note ? { note: e.detail.note } : {}
		})}>
            <div class="muted">${e("noRecipeData")}</div>
          </itadaki-ai-run>` : O}
      <div class="card">
        <h2>${e("writeTitle")}</h2>
        <div class="muted">${e("writeHint")}</div>
        <div class="row" style="margin-top:16px">
          <button class="btn quiet" @click=${() => M(this, {
			view: "new",
			replace: !0
		})}>${e("writeRecipe")}</button>
        </div>
      </div>
    </itadaki-page>`;
	}
};
customElements.define("itadaki-import", ts);
// node_modules/lit-html/directive.js
var ns = {
	ATTRIBUTE: 1,
	CHILD: 2,
	PROPERTY: 3,
	BOOLEAN_ATTRIBUTE: 4,
	EVENT: 5,
	ELEMENT: 6
}, rs = class {
	constructor(e) {}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AT(e, t, n) {
		this._$Ct = e, this._$AM = t, this._$Ci = n;
	}
	_$AS(e, t) {
		return this.update(e, t);
	}
	update(e, t) {
		return this.render(...t);
	}
}, 
// node_modules/lit-html/directive-helpers.js
{ I: is } = dn, as = (e) => e, os = () => document.createComment(""), ss = (e, t, n) => {
	let r = e._$AA.parentNode, i = t === void 0 ? e._$AB : t._$AA;
	if (n === void 0) n = new is(r.insertBefore(os(), i), r.insertBefore(os(), i), e, e.options);
	else {
		let t = n._$AB.nextSibling, a = n._$AM, o = a !== e;
		if (o) {
			let t;
			n._$AQ?.(e), n._$AM = e, n._$AP !== void 0 && (t = e._$AU) !== a._$AU && n._$AP(t);
		}
		if (t !== i || o) {
			let e = n._$AA;
			for (; e !== t;) {
				let t = as(e).nextSibling;
				as(r).insertBefore(e, i), e = t;
			}
		}
	}
	return n;
}, cs = (e, t, n = e) => (e._$AI(t, n), e), ls = {}, us = (e, t = ls) => e._$AH = t, ds = (e) => {
	e._$AR(), e._$AA.remove();
}, 
// node_modules/lit-html/directives/repeat.js
ec = (e, t, n) => {
	let r = /* @__PURE__ */ new Map();
	for (let i = t; i <= n; i++) r.set(e[i], i);
	return r;
}, tc = ((e) => (...t) => ({
	_$litDirective$: e,
	values: t
}))(class extends rs {
	constructor(e) {
		if (super(e), e.type !== ns.CHILD) throw Error("repeat() can only be used in text expressions");
	}
	dt(e, t, n) {
		let r;
		n === void 0 ? n = t : t !== void 0 && (r = t);
		let i = [], a = [], o = 0;
		for (let t of e) i[o] = r ? r(t, o) : o, a[o] = n(t, o), o++;
		return {
			values: a,
			keys: i
		};
	}
	render(e, t, n) {
		return this.dt(e, t, n).values;
	}
	update(e, [t, n, r]) {
		let i = e._$AH, { values: a, keys: o } = this.dt(t, n, r);
		if (!Array.isArray(i)) return this.ut = o, a;
		let s = this.ut ??= [], c = [], l, u, d = 0, f = i.length - 1, p = 0, m = a.length - 1;
		for (; d <= f && p <= m;) if (i[d] === null) d++;
		else if (i[f] === null) f--;
		else if (s[d] === o[p]) c[p] = cs(i[d], a[p]), d++, p++;
		else if (s[f] === o[m]) c[m] = cs(i[f], a[m]), f--, m--;
		else if (s[d] === o[m]) c[m] = cs(i[d], a[m]), ss(e, c[m + 1], i[d]), d++, m--;
		else if (s[f] === o[p]) c[p] = cs(i[f], a[p]), ss(e, i[d], i[f]), f--, p++;
		else if (l === void 0 && (l = ec(o, p, m), u = ec(s, d, f)), l.has(s[d])) {
			if (l.has(s[f])) {
				let t = u.get(o[p]), n = t === void 0 ? null : i[t];
				if (n === null) {
					let t = ss(e, i[d]);
					cs(t, a[p]), c[p] = t;
				} else c[p] = cs(n, a[p]), ss(e, i[d], n), i[t] = null;
				p++;
			} else ds(i[f]), f--;
		} else ds(i[d]), d++;
		for (; p <= m;) {
			let t = ss(e, c[m + 1]);
			cs(t, a[p]), c[p++] = t;
		}
		for (; d <= f;) {
			let e = i[d++];
			e !== null && ds(e);
		}
		return this.ut = o, us(e, c), ct;
	}
});
// node_modules/sortablejs/modular/sortable.esm.js
function nc(e, t, n) {
	return (t = function(e) {
		var t = function(e, t) {
			if (typeof e != "object" || !e) return e;
			var n = e[Symbol.toPrimitive];
			if (n !== void 0) {
				var r = n.call(e, t);
				if (typeof r != "object") return r;
				throw TypeError("@@toPrimitive must return a primitive value.");
			}
			return String(e);
		}(e, "string");
		return typeof t == "symbol" ? t : t + "";
	}(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function rc() {
	return (rc = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}).apply(null, arguments);
}
function ic(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function ac(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? ic(Object(n), !0).forEach(function(t) {
			nc(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ic(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function oc(e) {
	"@babel/helpers - typeof";
	return oc = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, oc(e);
}
function sc(e) {
	if (typeof window < "u" && window.navigator) return !!/*@__PURE__*/ navigator.userAgent.match(e);
}
var cc = sc(/(?:Trident.*rv[ :]?11\.|msie|iemobile|Windows Phone)/i), lc = sc(/Edge/i), uc = sc(/firefox/i), dc = sc(/safari/i) && !sc(/chrome/i) && !sc(/android/i), el = sc(/iP(ad|od|hone)/i), tl = sc(/chrome/i) && sc(/android/i), nl = {
	capture: !1,
	passive: !1
};
function P(e, t, n) {
	e.addEventListener(t, n, !cc && nl);
}
function F(e, t, n) {
	e.removeEventListener(t, n, !cc && nl);
}
function rl(e, t) {
	if (t) {
		if (t[0] === ">" && (t = t.substring(1)), e) try {
			if (e.matches) return e.matches(t);
			if (e.msMatchesSelector) return e.msMatchesSelector(t);
			if (e.webkitMatchesSelector) return e.webkitMatchesSelector(t);
		} catch {}
		return !1;
	}
}
function il(e) {
	return e.host && e !== document && e.host.nodeType && e.host !== e ? e.host : e.parentNode;
}
function al(e, t, n, r) {
	if (e) {
		n ||= document;
		do {
			if (t != null && (t[0] === ">" ? e.parentNode === n && rl(e, t) : rl(e, t)) || r && e === n) return e;
			if (e === n) break;
		} while (e = il(e));
	}
	return null;
}
var ol = /\s+/g;
function I(e, t, n) {
	e && t && (e.classList ? e.classList[n ? "add" : "remove"](t) : e.className = ((" " + e.className + " ").replace(ol, " ").replace(" " + t + " ", " ") + (n ? " " + t : "")).replace(ol, " "));
}
function L(e, t, n) {
	var r = e && e.style;
	if (r) {
		if (n === void 0) return document.defaultView && document.defaultView.getComputedStyle ? n = document.defaultView.getComputedStyle(e, "") : e.currentStyle && (n = e.currentStyle), t === void 0 ? n : n[t];
		!(t in r) && t.indexOf("webkit") === -1 && (t = "-webkit-" + t), r[t] = n + (typeof n == "string" ? "" : "px");
	}
}
function sl(e, t) {
	var n = "";
	if (typeof e == "string") n = e;
	else do {
		var r = L(e, "transform");
		r && r !== "none" && (n = r + " " + n);
	} while (!t && (e = e.parentNode));
	var i = window.DOMMatrix || window.WebKitCSSMatrix || window.CSSMatrix || window.MSCSSMatrix;
	return i && new i(n);
}
function cl(e, t, n) {
	if (e) {
		var r = e.getElementsByTagName(t), i = 0, a = r.length;
		if (n) for (; i < a; i++) n(r[i], i);
		return r;
	}
	return [];
}
function ll() {
	return document.scrollingElement || document.documentElement;
}
function R(e, t, n, r, i) {
	if (e.getBoundingClientRect || e === window) {
		var a, o, s, c, l, u, d;
		if (e !== window && e.parentNode && e !== ll() ? (a = e.getBoundingClientRect(), o = a.top, s = a.left, c = a.bottom, l = a.right, u = a.height, d = a.width) : (s = o = 0, c = window.innerHeight, l = window.innerWidth, u = window.innerHeight, d = window.innerWidth), (t || n) && e !== window && (i ||= e.parentNode, !cc)) do
			if (i && i.getBoundingClientRect && (L(i, "transform") !== "none" || n && L(i, "position") !== "static")) {
				var f = i.getBoundingClientRect();
				o -= f.top + parseInt(L(i, "border-top-width")), s -= f.left + parseInt(L(i, "border-left-width")), c = o + a.height, l = s + a.width;
				break;
			}
		while (i = i.parentNode);
		if (r && e !== window) {
			var p = sl(i || e), m = p && p.a, h = p && p.d;
			p && (o /= h, s /= m, d /= m, u /= h, c = o + u, l = s + d);
		}
		return {
			top: o,
			left: s,
			bottom: c,
			right: l,
			width: d,
			height: u
		};
	}
}
function ul(e, t, n) {
	for (var r = nu(e, !0), i = R(e)[t]; r;) {
		var a = R(r)[n];
		if (!(n === "top" || n === "left" ? i >= a : i <= a)) return r;
		if (r === ll()) break;
		r = nu(r, !1);
	}
	return !1;
}
function dl(e, t, n, r) {
	for (var i = 0, a = 0, o = e.children; a < o.length;) {
		if (o[a].style.display !== "none" && o[a] !== Q.ghost && (r || o[a] !== Q.dragged) && al(o[a], n.draggable, e, !1)) {
			if (i === t) return o[a];
			i++;
		}
		a++;
	}
	return null;
}
function eu(e, t) {
	for (var n = e.lastElementChild; n && (n === Q.ghost || L(n, "display") === "none" || t && !rl(n, t));) n = n.previousElementSibling;
	return n || null;
}
function z(e, t) {
	var n = 0;
	if (!e || !e.parentNode) return -1;
	for (; e = e.previousElementSibling;) e.nodeName.toUpperCase() !== "TEMPLATE" && e !== Q.clone && (!t || rl(e, t)) && n++;
	return n;
}
function tu(e) {
	var t = 0, n = 0, r = ll();
	if (e) do {
		var i = sl(e), a = i.a, o = i.d;
		t += e.scrollLeft * a, n += e.scrollTop * o;
	} while (e !== r && (e = e.parentNode));
	return [t, n];
}
function nu(e, t) {
	if (!e || !e.getBoundingClientRect) return ll();
	var n = e, r = !1;
	do
		if (n.clientWidth < n.scrollWidth || n.clientHeight < n.scrollHeight) {
			var i = L(n);
			if (n.clientWidth < n.scrollWidth && (i.overflowX == "auto" || i.overflowX == "scroll") || n.clientHeight < n.scrollHeight && (i.overflowY == "auto" || i.overflowY == "scroll")) {
				if (!n.getBoundingClientRect || n === document.body) return ll();
				if (r || t) return n;
				r = !0;
			}
		}
	while (n = n.parentNode);
	return ll();
}
function ru(e, t) {
	return Math.round(e.top) === Math.round(t.top) && Math.round(e.left) === Math.round(t.left) && Math.round(e.height) === Math.round(t.height) && Math.round(e.width) === Math.round(t.width);
}
var iu;
function au(e, t) {
	return function() {
		if (!iu) {
			var n = arguments, r = this;
			n.length === 1 ? e.call(r, n[0]) : e.apply(r, n), iu = setTimeout(function() {
				iu = void 0;
			}, t);
		}
	};
}
function ou(e, t, n) {
	e.scrollLeft += t, e.scrollTop += n;
}
function su(e) {
	var t = window.Polymer, n = window.jQuery || window.Zepto;
	return t && t.dom ? t.dom(e).cloneNode(!0) : n ? n(e).clone(!0)[0] : e.cloneNode(!0);
}
function cu(e, t, n) {
	var r = {};
	return Array.from(e.children).forEach(function(i) {
		if (al(i, t.draggable, e, !1) && !i.animated && i !== n) {
			var a = R(i);
			r.left = Math.min(r.left ?? 1e400, a.left), r.top = Math.min(r.top ?? 1e400, a.top), r.right = Math.max(r.right ?? -1e400, a.right), r.bottom = Math.max(r.bottom ?? -1e400, a.bottom);
		}
	}), r.width = r.right - r.left, r.height = r.bottom - r.top, r.x = r.left, r.y = r.top, r;
}
var B = "Sortable" + (/* @__PURE__ */ new Date()).getTime(), lu = [], uu = { initializeByDefault: !0 }, du = {
	mount: function(e) {
		for (var t in uu) uu.hasOwnProperty(t) && !(t in e) && (e[t] = uu[t]);
		lu.forEach(function(t) {
			if (t.pluginName === e.pluginName) throw `Sortable: Cannot mount plugin ${e.pluginName} more than once`;
		}), lu.push(e);
	},
	pluginEvent: function(e, t, n) {
		var r = this;
		this.eventCanceled = !1, n.cancel = function() {
			r.eventCanceled = !0;
		};
		var i = e + "Global";
		lu.forEach(function(r) {
			t[r.pluginName] && (t[r.pluginName][i] && t[r.pluginName][i](ac({ sortable: t }, n)), t.options[r.pluginName] && t[r.pluginName][e] && t[r.pluginName][e](ac({ sortable: t }, n)));
		});
	},
	initializePlugins: function(e, t, n, r) {
		for (var i in lu.forEach(function(r) {
			var i = r.pluginName;
			if (e.options[i] || r.initializeByDefault) {
				var a = new r(e, t, e.options);
				a.sortable = e, a.options = e.options, e[i] = a, rc(n, a.defaults);
			}
		}), e.options) if (e.options.hasOwnProperty(i)) {
			var a = this.modifyOption(e, i, e.options[i]);
			a !== void 0 && (e.options[i] = a);
		}
	},
	getEventProperties: function(e, t) {
		var n = {};
		return lu.forEach(function(r) {
			typeof r.eventProperties == "function" && rc(n, r.eventProperties.call(t[r.pluginName], e));
		}), n;
	},
	modifyOption: function(e, t, n) {
		var r;
		return lu.forEach(function(i) {
			e[i.pluginName] && i.optionListeners && typeof i.optionListeners[t] == "function" && (r = i.optionListeners[t].call(e[i.pluginName], n));
		}), r;
	}
}, ed = ["evt"], V = function(e, t) {
	var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, r = n.evt, i = function(e, t) {
		if (e == null) return {};
		var n, r, i = function(e, t) {
			if (e == null) return {};
			var n = {};
			for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
				if (t.indexOf(r) !== -1) continue;
				n[r] = e[r];
			}
			return n;
		}(e, t);
		if (Object.getOwnPropertySymbols) {
			var a = Object.getOwnPropertySymbols(e);
			for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
		}
		return i;
	}(n, ed);
	du.pluginEvent.bind(Q)(e, t, ac({
		dragEl: U,
		parentEl: W,
		ghostEl: G,
		rootEl: K,
		nextEl: td,
		lastDownEl: nd,
		cloneEl: q,
		cloneHidden: rd,
		dragStarted: af,
		putSortable: Y,
		activeSortable: Q.active,
		originalEvent: r,
		oldIndex: id,
		oldDraggableIndex: ad,
		newIndex: J,
		newDraggableIndex: od,
		hideGhostForTarget: dp,
		unhideGhostForTarget: em,
		cloneNowHidden: function() {
			rd = !0;
		},
		cloneNowShown: function() {
			rd = !1;
		},
		dispatchSortableEvent: function(e) {
			H({
				sortable: t,
				name: e,
				originalEvent: r
			});
		}
	}, i));
};
function H(e) {
	(function(e) {
		var t = e.sortable, n = e.rootEl, r = e.name, i = e.targetEl, a = e.cloneEl, o = e.toEl, s = e.fromEl, c = e.oldIndex, l = e.newIndex, u = e.oldDraggableIndex, d = e.newDraggableIndex, f = e.originalEvent, p = e.putSortable, m = e.extraEventProperties;
		if (t ||= n && n[B]) {
			var h, g = t.options, _ = "on" + r.charAt(0).toUpperCase() + r.substr(1);
			window.CustomEvent && !cc && !lc ? h = new CustomEvent(r, {
				bubbles: !0,
				cancelable: !0
			}) : (h = document.createEvent("Event")).initEvent(r, !0, !0), h.to = o || n, h.from = s || n, h.item = i || n, h.clone = a, h.oldIndex = c, h.newIndex = l, h.oldDraggableIndex = u, h.newDraggableIndex = d, h.originalEvent = f, h.pullMode = p ? p.lastPutMode : void 0;
			var v = ac(ac({}, m), du.getEventProperties(r, t));
			for (var y in v) h[y] = v[y];
			n && n.dispatchEvent(h), g[_] && g[_].call(t, h);
		}
	})(ac({
		putSortable: Y,
		cloneEl: q,
		targetEl: U,
		rootEl: K,
		oldIndex: id,
		oldDraggableIndex: ad,
		newIndex: J,
		newDraggableIndex: od
	}, e));
}
var U, W, G, K, td, nd, q, rd, id, J, ad, od, sd, Y, cd = !1, ld = !1, ud = [], dd, X, ef, tf, nf, rf, af, of, sf, cf = !1, lf = !1, uf, Z, df = [], ep = !1, tp = [], np = typeof document < "u", rp = el, ip = lc || cc ? "cssFloat" : "float", ap = np && !tl && !el && "draggable" in document.createElement("div"), op = function() {
	if (np) {
		if (cc) return !1;
		var e = document.createElement("x");
		return e.style.cssText = "pointer-events:auto", e.style.pointerEvents === "auto";
	}
}(), sp = function(e, t) {
	var n = L(e), r = parseInt(n.width) - parseInt(n.paddingLeft) - parseInt(n.paddingRight) - parseInt(n.borderLeftWidth) - parseInt(n.borderRightWidth), i = dl(e, 0, t), a = dl(e, 1, t), o = i && L(i), s = a && L(a), c = o && parseInt(o.marginLeft) + parseInt(o.marginRight) + R(i).width, l = s && parseInt(s.marginLeft) + parseInt(s.marginRight) + R(a).width;
	if (n.display === "flex") return n.flexDirection === "column" || n.flexDirection === "column-reverse" ? "vertical" : "horizontal";
	if (n.display === "grid") return n.gridTemplateColumns.split(" ").length <= 1 ? "vertical" : "horizontal";
	if (i && o.float && o.float !== "none") {
		var u = o.float === "left" ? "left" : "right";
		return a && (s.clear === "both" || s.clear === u) ? "vertical" : "horizontal";
	}
	return i && (o.display === "block" || o.display === "flex" || o.display === "table" || o.display === "grid" || c >= r && n[ip] === "none" || a && n[ip] === "none" && c + l > r) ? "vertical" : "horizontal";
}, cp = function(e, t, n) {
	var r = n ? e.left : e.top, i = n ? e.right : e.bottom, a = n ? e.width : e.height, o = n ? t.left : t.top, s = n ? t.right : t.bottom, c = n ? t.width : t.height;
	return r === o || i === s || r + a / 2 === o + c / 2;
}, lp = function(e, t) {
	var n;
	return ud.some(function(r) {
		var i = r[B].options.emptyInsertThreshold;
		if (i && !eu(r)) {
			var a = R(r), o = e >= a.left - i && e <= a.right + i, s = t >= a.top - i && t <= a.bottom + i;
			if (o && s) return n = r;
		}
	}), n;
}, up = function(e) {
	function t(e, n) {
		return function(r, i, a, o) {
			var s = r.options.group.name && i.options.group.name && r.options.group.name === i.options.group.name;
			if (e == null && (n || s)) return !0;
			if (e == null || e === !1) return !1;
			if (n && e === "clone") return e;
			if (typeof e == "function") return t(e(r, i, a, o), n)(r, i, a, o);
			var c = (n ? r : i).options.group.name;
			return e === !0 || typeof e == "string" && e === c || e.join && e.indexOf(c) > -1;
		};
	}
	var n = {}, r = e.group;
	r && oc(r) == "object" || (r = { name: r }), n.name = r.name, n.checkPull = t(r.pull, !0), n.checkPut = t(r.put), n.revertClone = r.revertClone, e.group = n;
}, dp = function() {
	!op && G && L(G, "display", "none");
}, em = function() {
	!op && G && L(G, "display", "");
};
np && !tl && document.addEventListener("click", function(e) {
	if (ld) return e.preventDefault(), e.stopPropagation && e.stopPropagation(), e.stopImmediatePropagation && e.stopImmediatePropagation(), ld = !1, !1;
}, !0);
var tm = function(e) {
	if (U) {
		e = e.touches ? e.touches[0] : e;
		var t = lp(e.clientX, e.clientY);
		if (t) {
			var n = {};
			for (var r in e) e.hasOwnProperty(r) && (n[r] = e[r]);
			n.target = n.rootEl = t, n.preventDefault = void 0, n.stopPropagation = void 0, t[B]._onDragOver(n);
		}
	}
}, nm = function(e) {
	U && U.parentNode[B]._isOutsideThisEl(e.target);
};
function Q(e, t) {
	if (!(e && e.nodeType && e.nodeType === 1)) throw `Sortable: \`el\` must be an HTMLElement, not ${{}.toString.call(e)}`;
	this.el = e, this.options = t = rc({}, t), e[B] = this;
	var n = {
		group: null,
		sort: !0,
		disabled: !1,
		store: null,
		handle: null,
		draggable: /^[uo]l$/i.test(e.nodeName) ? ">li" : ">*",
		swapThreshold: 1,
		invertSwap: !1,
		invertedSwapThreshold: null,
		removeCloneOnHide: !0,
		direction: function() {
			return sp(e, this.options);
		},
		ghostClass: "sortable-ghost",
		chosenClass: "sortable-chosen",
		dragClass: "sortable-drag",
		ignore: "a, img",
		filter: null,
		preventOnFilter: !0,
		animation: 0,
		easing: null,
		setData: function(e, t) {
			e.setData("Text", t.textContent);
		},
		dropBubble: !1,
		dragoverBubble: !1,
		dataIdAttr: "data-id",
		delay: 0,
		delayOnTouchOnly: !1,
		touchStartThreshold: (Number.parseInt ? Number : window).parseInt(window.devicePixelRatio, 10) || 1,
		forceFallback: !1,
		fallbackClass: "sortable-fallback",
		fallbackOnBody: !1,
		fallbackTolerance: 0,
		fallbackOffset: {
			x: 0,
			y: 0
		},
		supportPointer: Q.supportPointer !== !1 && "PointerEvent" in window && (!dc || el),
		emptyInsertThreshold: 5
	};
	for (var r in du.initializePlugins(this, e, n), n) !(r in t) && (t[r] = n[r]);
	for (var i in up(t), this) i.charAt(0) === "_" && typeof this[i] == "function" && (this[i] = this[i].bind(this));
	this.nativeDraggable = !t.forceFallback && ap, this.nativeDraggable && (this.options.touchStartThreshold = 1), t.supportPointer ? P(e, "pointerdown", this._onTapStart) : (P(e, "mousedown", this._onTapStart), P(e, "touchstart", this._onTapStart)), this.nativeDraggable && (P(e, "dragover", this), P(e, "dragenter", this)), ud.push(this.el), t.store && t.store.get && this.sort(t.store.get(this) || []), rc(this, function() {
		var e = [], t;
		return {
			captureAnimationState: function() {
				e = [], this.options.animation && [].slice.call(this.el.children).forEach(function(t) {
					if (L(t, "display") !== "none" && t !== Q.ghost) {
						e.push({
							target: t,
							rect: R(t)
						});
						var n = ac({}, e[e.length - 1].rect);
						if (t.thisAnimationDuration) {
							var r = sl(t, !0);
							r && (n.top -= r.f, n.left -= r.e);
						}
						t.fromRect = n;
					}
				});
			},
			addAnimationState: function(t) {
				e.push(t);
			},
			removeAnimationState: function(t) {
				e.splice(function(e, t) {
					for (var n in e) if (e.hasOwnProperty(n)) {
						for (var r in t) if (t.hasOwnProperty(r) && t[r] === e[n][r]) return Number(n);
					}
					return -1;
				}(e, { target: t }), 1);
			},
			animateAll: function(n) {
				var r = this;
				if (!this.options.animation) clearTimeout(t), typeof n == "function" && n();
				else {
					var i = !1, a = 0;
					e.forEach(function(e) {
						var t = 0, n = e.target, o = n.fromRect, s = R(n), c = n.prevFromRect, l = n.prevToRect, u = e.rect, d = sl(n, !0);
						d && (s.top -= d.f, s.left -= d.e), n.toRect = s, n.thisAnimationDuration && ru(c, s) && !ru(o, s) && (u.top - s.top) / (u.left - s.left) === (o.top - s.top) / (o.left - s.left) && (t = function(e, t, n, r) {
							return Math.sqrt((t.top - e.top) ** 2 + (t.left - e.left) ** 2) / Math.sqrt((t.top - n.top) ** 2 + (t.left - n.left) ** 2) * r.animation;
						}(u, c, l, r.options)), ru(s, o) || (n.prevFromRect = o, n.prevToRect = s, t ||= r.options.animation, r.animate(n, u, s, t)), t && (i = !0, a = Math.max(a, t), clearTimeout(n.animationResetTimer), n.animationResetTimer = setTimeout(function() {
							n.animationTime = 0, n.prevFromRect = null, n.fromRect = null, n.prevToRect = null, n.thisAnimationDuration = null;
						}, t), n.thisAnimationDuration = t);
					}), clearTimeout(t), i ? t = setTimeout(function() {
						typeof n == "function" && n();
					}, a) : typeof n == "function" && n(), e = [];
				}
			},
			animate: function(e, t, n, r) {
				if (r) {
					L(e, "transition", ""), L(e, "transform", "");
					var i = sl(this.el), a = i && i.a, o = i && i.d, s = (t.left - n.left) / (a || 1), c = (t.top - n.top) / (o || 1);
					e.animatingX = !!s, e.animatingY = !!c, L(e, "transform", "translate3d(" + s + "px," + c + "px,0)"), this.forRepaintDummy = e.offsetWidth, L(e, "transition", "transform " + r + "ms" + (this.options.easing ? " " + this.options.easing : "")), L(e, "transform", "translate3d(0,0,0)"), typeof e.animated == "number" && clearTimeout(e.animated), e.animated = setTimeout(function() {
						L(e, "transition", ""), L(e, "transform", ""), e.animated = !1, e.animatingX = !1, e.animatingY = !1;
					}, r);
				}
			}
		};
	}());
}
function rm(e) {
	e.dataTransfer && (e.dataTransfer.dropEffect = "move"), e.cancelable && e.preventDefault();
}
function im(e, t, n, r, i, a, o, s) {
	var c, l = e[B], u = l.options.onMove, d;
	return window.CustomEvent && !cc && !lc ? c = new CustomEvent("move", {
		bubbles: !0,
		cancelable: !0
	}) : (c = document.createEvent("Event")).initEvent("move", !0, !0), c.to = t, c.from = e, c.dragged = n, c.draggedRect = r, c.related = i || t, c.relatedRect = a || R(t), c.willInsertAfter = s, c.originalEvent = o, e.dispatchEvent(c), u && (d = u.call(l, c, o)), d;
}
function am(e) {
	e.draggable = !1;
}
function om() {
	ep = !1;
}
function sm(e) {
	for (var t = e.tagName + e.className + e.src + e.href + e.textContent, n = t.length, r = 0; n--;) r += t.charCodeAt(n);
	return r.toString(36);
}
function cm(e) {
	return setTimeout(e, 0);
}
function lm(e) {
	return clearTimeout(e);
}
Q.prototype = {
	constructor: Q,
	_isOutsideThisEl: function(e) {
		!this.el.contains(e) && e !== this.el && (of = null);
	},
	_getDirection: function(e, t) {
		return typeof this.options.direction == "function" ? this.options.direction.call(this, e, t, U) : this.options.direction;
	},
	_onTapStart: function(e) {
		if (e.cancelable) {
			var t = this, n = this.el, r = this.options, i = r.preventOnFilter, a = e.type, o = e.touches && e.touches[0] || e.pointerType && e.pointerType === "touch" && e, s = (o || e).target, c = e.target.shadowRoot && (e.path && e.path[0] || e.composedPath && e.composedPath()[0]) || s, l = r.filter;
			if (function(e) {
				tp.length = 0;
				for (var t = e.getElementsByTagName("input"), n = t.length; n--;) {
					var r = t[n];
					r.checked && tp.push(r);
				}
			}(n), !U && !(/mousedown|pointerdown/.test(a) && e.button !== 0 || r.disabled) && !c.isContentEditable && !(!this.nativeDraggable && dc && s && s.tagName.toUpperCase() === "SELECT") && !((s = al(s, r.draggable, n, !1)) && s.animated) && nd !== s) {
				if (id = z(s), ad = z(s, r.draggable), typeof l == "function") {
					if (l.call(this, e, s, this)) {
						H({
							sortable: t,
							rootEl: c,
							name: "filter",
							targetEl: s,
							toEl: n,
							fromEl: n
						}), V("filter", t, { evt: e }), i && e.preventDefault();
						return;
					}
				} else if (l &&= l.split(",").some(function(r) {
					if (r = al(c, r.trim(), n, !1)) return H({
						sortable: t,
						rootEl: r,
						name: "filter",
						targetEl: s,
						fromEl: n,
						toEl: n
					}), V("filter", t, { evt: e }), !0;
				})) {
					i && e.preventDefault();
					return;
				}
				(!r.handle || al(c, r.handle, n, !1)) && this._prepareDragStart(e, o, s);
			}
		}
	},
	_prepareDragStart: function(e, t, n) {
		var r = this, i = r.el, a = r.options, o = i.ownerDocument, s;
		if (n && !U && n.parentNode === i) {
			var c = R(n);
			if (K = i, U = n, W = U.parentNode, td = U.nextSibling, nd = n, sd = a.group, Q.dragged = U, dd = {
				target: U,
				clientX: (t || e).clientX,
				clientY: (t || e).clientY
			}, nf = dd.clientX - c.left, rf = dd.clientY - c.top, this._lastX = (t || e).clientX, this._lastY = (t || e).clientY, U.style["will-change"] = "all", s = function() {
				V("delayEnded", r, { evt: e }), Q.eventCanceled ? r._onDrop() : (r._disableDelayedDragEvents(), !uc && r.nativeDraggable && (U.draggable = !0), r._triggerDragStart(e, t), H({
					sortable: r,
					name: "choose",
					originalEvent: e
				}), I(U, a.chosenClass, !0));
			}, a.ignore.split(",").forEach(function(e) {
				cl(U, e.trim(), am);
			}), P(o, "dragover", tm), P(o, "mousemove", tm), P(o, "touchmove", tm), a.supportPointer ? (P(o, "pointerup", r._onDrop), !this.nativeDraggable && P(o, "pointercancel", r._onDrop)) : (P(o, "mouseup", r._onDrop), P(o, "touchend", r._onDrop), P(o, "touchcancel", r._onDrop)), uc && this.nativeDraggable && (this.options.touchStartThreshold = 4, U.draggable = !0), V("delayStart", this, { evt: e }), a.delay && (!a.delayOnTouchOnly || t) && (!this.nativeDraggable || !(lc || cc))) {
				if (Q.eventCanceled) {
					this._onDrop();
					return;
				}
				a.supportPointer ? (P(o, "pointerup", r._disableDelayedDrag), P(o, "pointercancel", r._disableDelayedDrag)) : (P(o, "mouseup", r._disableDelayedDrag), P(o, "touchend", r._disableDelayedDrag), P(o, "touchcancel", r._disableDelayedDrag)), P(o, "mousemove", r._delayedDragTouchMoveHandler), P(o, "touchmove", r._delayedDragTouchMoveHandler), a.supportPointer && P(o, "pointermove", r._delayedDragTouchMoveHandler), r._dragStartTimer = setTimeout(s, a.delay);
			} else s();
		}
	},
	_delayedDragTouchMoveHandler: function(e) {
		var t = e.touches ? e.touches[0] : e;
		Math.max(Math.abs(t.clientX - this._lastX), Math.abs(t.clientY - this._lastY)) >= Math.floor(this.options.touchStartThreshold / (this.nativeDraggable && window.devicePixelRatio || 1)) && this._disableDelayedDrag();
	},
	_disableDelayedDrag: function() {
		U && am(U), clearTimeout(this._dragStartTimer), this._disableDelayedDragEvents();
	},
	_disableDelayedDragEvents: function() {
		var e = this.el.ownerDocument;
		F(e, "mouseup", this._disableDelayedDrag), F(e, "touchend", this._disableDelayedDrag), F(e, "touchcancel", this._disableDelayedDrag), F(e, "pointerup", this._disableDelayedDrag), F(e, "pointercancel", this._disableDelayedDrag), F(e, "mousemove", this._delayedDragTouchMoveHandler), F(e, "touchmove", this._delayedDragTouchMoveHandler), F(e, "pointermove", this._delayedDragTouchMoveHandler);
	},
	_triggerDragStart: function(e, t) {
		t ||= e.pointerType == "touch" && e, !this.nativeDraggable || t ? this.options.supportPointer ? P(document, "pointermove", this._onTouchMove) : t ? P(document, "touchmove", this._onTouchMove) : P(document, "mousemove", this._onTouchMove) : (P(U, "dragend", this), P(K, "dragstart", this._onDragStart));
		try {
			document.selection ? cm(function() {
				document.selection.empty();
			}) : window.getSelection().removeAllRanges();
		} catch {}
	},
	_dragStarted: function(e, t) {
		if (cd = !1, K && U) {
			V("dragStarted", this, { evt: t }), this.nativeDraggable && P(document, "dragover", nm);
			var n = this.options;
			!e && I(U, n.dragClass, !1), I(U, n.ghostClass, !0), Q.active = this, e && this._appendGhost(), H({
				sortable: this,
				name: "start",
				originalEvent: t
			});
		} else this._nulling();
	},
	_emulateDragOver: function() {
		if (X) {
			this._lastX = X.clientX, this._lastY = X.clientY, dp();
			for (var e = document.elementFromPoint(X.clientX, X.clientY), t = e; e && e.shadowRoot && (e = e.shadowRoot.elementFromPoint(X.clientX, X.clientY)) !== t;) t = e;
			if (U.parentNode[B]._isOutsideThisEl(e), t) do {
				if (t[B] && t[B]._onDragOver({
					clientX: X.clientX,
					clientY: X.clientY,
					target: e,
					rootEl: t
				}) && !this.options.dragoverBubble) break;
				e = t;
			} while (t = il(t));
			em();
		}
	},
	_onTouchMove: function(e) {
		if (dd) {
			var t = this.options, n = t.fallbackTolerance, r = t.fallbackOffset, i = e.touches ? e.touches[0] : e, a = G && sl(G, !0), o = G && a && a.a, s = G && a && a.d, c = rp && Z && tu(Z), l = (i.clientX - dd.clientX + r.x) / (o || 1) + (c ? c[0] - df[0] : 0) / (o || 1), u = (i.clientY - dd.clientY + r.y) / (s || 1) + (c ? c[1] - df[1] : 0) / (s || 1);
			if (!Q.active && !cd) {
				if (n && Math.max(Math.abs(i.clientX - this._lastX), Math.abs(i.clientY - this._lastY)) < n) return;
				this._onDragStart(e, !0);
			}
			if (G) {
				a ? (a.e += l - (ef || 0), a.f += u - (tf || 0)) : a = {
					a: 1,
					b: 0,
					c: 0,
					d: 1,
					e: l,
					f: u
				};
				var d = `matrix(${a.a},${a.b},${a.c},${a.d},${a.e},${a.f})`;
				L(G, "webkitTransform", d), L(G, "mozTransform", d), L(G, "msTransform", d), L(G, "transform", d), ef = l, tf = u, X = i;
			}
			e.cancelable && e.preventDefault();
		}
	},
	_appendGhost: function() {
		if (!G) {
			var e = this.options.fallbackOnBody ? document.body : K, t = R(U, !0, rp, !0, e), n = this.options;
			if (rp) {
				for (Z = e; L(Z, "position") === "static" && L(Z, "transform") === "none" && Z !== document;) Z = Z.parentNode;
				Z !== document.body && Z !== document.documentElement ? (Z === document && (Z = ll()), t.top += Z.scrollTop, t.left += Z.scrollLeft) : Z = ll(), df = tu(Z);
			}
			G = U.cloneNode(!0), I(G, n.ghostClass, !1), I(G, n.fallbackClass, !0), I(G, n.dragClass, !0), L(G, "transition", ""), L(G, "transform", ""), L(G, "box-sizing", "border-box"), L(G, "margin", 0), L(G, "top", t.top), L(G, "left", t.left), L(G, "width", t.width), L(G, "height", t.height), L(G, "opacity", "0.8"), L(G, "position", rp ? "absolute" : "fixed"), L(G, "zIndex", "100000"), L(G, "pointerEvents", "none"), Q.ghost = G, e.appendChild(G), L(G, "transform-origin", nf / parseInt(G.style.width) * 100 + "% " + rf / parseInt(G.style.height) * 100 + "%");
		}
	},
	_onDragStart: function(e, t) {
		var n = this, r = e.dataTransfer, i = n.options;
		V("dragStart", this, { evt: e }), Q.eventCanceled ? this._onDrop() : (V("setupClone", this), Q.eventCanceled || ((q = su(U)).removeAttribute("id"), q.draggable = !1, q.style["will-change"] = "", this._hideClone(), I(q, this.options.chosenClass, !1), Q.clone = q), n.cloneId = cm(function() {
			V("clone", n), Q.eventCanceled || (n.options.removeCloneOnHide || K.insertBefore(q, U), n._hideClone(), H({
				sortable: n,
				name: "clone"
			}));
		}), !t && I(U, i.dragClass, !0), t ? (ld = !0, n._loopId = setInterval(n._emulateDragOver, 50)) : (F(document, "mouseup", n._onDrop), F(document, "touchend", n._onDrop), F(document, "touchcancel", n._onDrop), r && (r.effectAllowed = "move", i.setData && i.setData.call(n, r, U)), P(document, "drop", n), L(U, "transform", "translateZ(0)")), cd = !0, n._dragStartId = cm(n._dragStarted.bind(n, t, e)), P(document, "selectstart", n), af = !0, window.getSelection().removeAllRanges(), dc && L(document.body, "user-select", "none"));
	},
	_onDragOver: function(e) {
		var t = this.el, n = e.target, r, i, a, o = this.options, s = o.group, c = Q.active, l = sd === s, u = o.sort, d = Y || c, f, p = this, m = !1;
		if (ep) return;
		function h(o, s) {
			V(o, p, ac({
				evt: e,
				isOwner: l,
				axis: f ? "vertical" : "horizontal",
				revert: a,
				dragRect: r,
				targetRect: i,
				canSort: u,
				fromSortable: d,
				target: n,
				completed: _,
				onMove: function(n, i) {
					return im(K, t, U, r, n, R(n), e, i);
				},
				changed: v
			}, s));
		}
		function g() {
			h("dragOverAnimationCapture"), p.captureAnimationState(), p !== d && d.captureAnimationState();
		}
		function _(r) {
			return h("dragOverCompleted", { insertion: r }), r && (l ? c._hideClone() : c._showClone(p), p !== d && (I(U, Y ? Y.options.ghostClass : c.options.ghostClass, !1), I(U, o.ghostClass, !0)), Y !== p && p !== Q.active ? Y = p : p === Q.active && Y && (Y = null), d === p && (p._ignoreWhileAnimating = n), p.animateAll(function() {
				h("dragOverAnimationComplete"), p._ignoreWhileAnimating = null;
			}), p !== d && (d.animateAll(), d._ignoreWhileAnimating = null)), (n === U && !U.animated || n === t && !n.animated) && (of = null), !o.dragoverBubble && !e.rootEl && n !== document && (U.parentNode[B]._isOutsideThisEl(e.target), !r && tm(e)), !o.dragoverBubble && e.stopPropagation && e.stopPropagation(), m = !0;
		}
		function v() {
			J = z(U), od = z(U, o.draggable), H({
				sortable: p,
				name: "change",
				toEl: t,
				newIndex: J,
				newDraggableIndex: od,
				originalEvent: e
			});
		}
		if (e.preventDefault !== void 0 && e.cancelable && e.preventDefault(), n = al(n, o.draggable, t, !0), h("dragOver"), Q.eventCanceled) return m;
		if (U.contains(e.target) || n.animated && n.animatingX && n.animatingY || p._ignoreWhileAnimating === n) return _(!1);
		if (ld = !1, c && !o.disabled && (l ? u || (a = W !== K) : Y === this || (this.lastPutMode = sd.checkPull(this, c, U, e)) && s.checkPut(this, c, U, e))) {
			if (f = this._getDirection(e, n) === "vertical", r = R(U), h("dragOverValid"), Q.eventCanceled) return m;
			if (a) return W = K, g(), this._hideClone(), h("revert"), Q.eventCanceled || (td ? K.insertBefore(U, td) : K.appendChild(U)), _(!0);
			var y = eu(t, o.draggable);
			if (!y || function(e, t, n) {
				var r = R(eu(n.el, n.options.draggable)), i = cu(n.el, n.options, G);
				return t ? e.clientX > i.right + 10 || e.clientY > r.bottom && e.clientX > r.left : e.clientY > i.bottom + 10 || e.clientX > r.right && e.clientY > r.top;
			}(e, f, this) && !y.animated) {
				if (y === U) return _(!1);
				if (y && t === e.target && (n = y), n && (i = R(n)), im(K, t, U, r, n, i, e, !!n) !== !1) return g(), y && y.nextSibling ? t.insertBefore(U, y.nextSibling) : t.appendChild(U), W = t, v(), _(!0);
			} else if (y && function(e, t, n) {
				var r = R(dl(n.el, 0, n.options, !0)), i = cu(n.el, n.options, G);
				return t ? e.clientX < i.left - 10 || e.clientY < r.top && e.clientX < r.right : e.clientY < i.top - 10 || e.clientY < r.bottom && e.clientX < r.left;
			}(e, f, this)) {
				var b = dl(t, 0, o, !0);
				if (b === U) return _(!1);
				if (n = b, i = R(n), im(K, t, U, r, n, i, e, !1) !== !1) return g(), t.insertBefore(U, b), W = t, v(), _(!0);
			} else if (n.parentNode === t) {
				i = R(n);
				var x = 0, ee, te = U.parentNode !== t, ne = !cp(U.animated && U.toRect || r, n.animated && n.toRect || i, f), S = f ? "top" : "left", C = ul(n, "top", "top") || ul(U, "top", "top"), re = C ? C.scrollTop : void 0;
				of !== n && (ee = i[S], cf = !1, lf = !ne && o.invertSwap || te), x = function(e, t, n, r, i, a, o, s) {
					var c = r ? e.clientY : e.clientX, l = r ? n.height : n.width, u = r ? n.top : n.left, d = r ? n.bottom : n.right, f = !1;
					if (!o) {
						if (s && uf < l * i) {
							if (!cf && (sf === 1 ? c > u + l * a / 2 : c < d - l * a / 2) && (cf = !0), cf) f = !0;
							else if (sf === 1 ? c < u + uf : c > d - uf) return -sf;
						} else if (c > u + l * (1 - i) / 2 && c < d - l * (1 - i) / 2) return function(e) {
							return z(U) < z(e) ? 1 : -1;
						}(t);
					}
					return (f ||= o) && (c < u + l * a / 2 || c > d - l * a / 2) ? c > u + l / 2 ? 1 : -1 : 0;
				}(e, n, i, f, ne ? 1 : o.swapThreshold, o.invertedSwapThreshold == null ? o.swapThreshold : o.invertedSwapThreshold, lf, of === n);
				var w;
				if (x !== 0) {
					var T = z(U);
					do
						T -= x, w = W.children[T];
					while (w && (L(w, "display") === "none" || w === G));
				}
				if (x === 0 || w === n) return _(!1);
				of = n, sf = x;
				var ie = n.nextElementSibling, ae = !1;
				ae = x === 1;
				var E = im(K, t, U, r, n, i, e, ae);
				if (E !== !1) return (E === 1 || E === -1) && (ae = E === 1), ep = !0, setTimeout(om, 30), g(), ae && !ie ? t.appendChild(U) : n.parentNode.insertBefore(U, ae ? ie : n), C && ou(C, 0, re - C.scrollTop), W = U.parentNode, ee !== void 0 && !lf && (uf = Math.abs(ee - R(n)[S])), v(), _(!0);
			}
			if (t.contains(U)) return _(!1);
		}
		return !1;
	},
	_ignoreWhileAnimating: null,
	_offMoveEvents: function() {
		F(document, "mousemove", this._onTouchMove), F(document, "touchmove", this._onTouchMove), F(document, "pointermove", this._onTouchMove), F(document, "dragover", tm), F(document, "mousemove", tm), F(document, "touchmove", tm);
	},
	_offUpEvents: function() {
		var e = this.el.ownerDocument;
		F(e, "mouseup", this._onDrop), F(e, "touchend", this._onDrop), F(e, "pointerup", this._onDrop), F(e, "pointercancel", this._onDrop), F(e, "touchcancel", this._onDrop), F(document, "selectstart", this);
	},
	_onDrop: function(e) {
		var t = this.el, n = this.options;
		J = z(U), od = z(U, n.draggable), V("drop", this, { evt: e }), W = U && U.parentNode, J = z(U), od = z(U, n.draggable), Q.eventCanceled || (cf = lf = cd = !1, clearInterval(this._loopId), clearTimeout(this._dragStartTimer), lm(this.cloneId), lm(this._dragStartId), this.nativeDraggable && (F(document, "drop", this), F(t, "dragstart", this._onDragStart)), this._offMoveEvents(), this._offUpEvents(), dc && L(document.body, "user-select", ""), L(U, "transform", ""), e && (af && (e.cancelable && e.preventDefault(), !n.dropBubble && e.stopPropagation()), G && G.parentNode && G.parentNode.removeChild(G), (K === W || Y && Y.lastPutMode !== "clone") && q && q.parentNode && q.parentNode.removeChild(q), U && (this.nativeDraggable && F(U, "dragend", this), am(U), U.style["will-change"] = "", af && !cd && I(U, Y ? Y.options.ghostClass : this.options.ghostClass, !1), I(U, this.options.chosenClass, !1), H({
			sortable: this,
			name: "unchoose",
			toEl: W,
			newIndex: null,
			newDraggableIndex: null,
			originalEvent: e
		}), K === W ? J !== id && J >= 0 && (H({
			sortable: this,
			name: "update",
			toEl: W,
			originalEvent: e
		}), H({
			sortable: this,
			name: "sort",
			toEl: W,
			originalEvent: e
		})) : (J >= 0 && (H({
			rootEl: W,
			name: "add",
			toEl: W,
			fromEl: K,
			originalEvent: e
		}), H({
			sortable: this,
			name: "remove",
			toEl: W,
			originalEvent: e
		}), H({
			rootEl: W,
			name: "sort",
			toEl: W,
			fromEl: K,
			originalEvent: e
		}), H({
			sortable: this,
			name: "sort",
			toEl: W,
			originalEvent: e
		})), Y && Y.save()), Q.active && ((J == null || J === -1) && (J = id, od = ad), H({
			sortable: this,
			name: "end",
			toEl: W,
			originalEvent: e
		}), this.save())))), this._nulling();
	},
	_nulling: function() {
		V("nulling", this), K = U = W = G = td = q = nd = rd = dd = X = af = J = od = id = ad = of = sf = Y = sd = Q.dragged = Q.ghost = Q.clone = Q.active = null;
		var e = this.el;
		tp.forEach(function(t) {
			e.contains(t) && (t.checked = !0);
		}), tp.length = ef = tf = 0;
	},
	handleEvent: function(e) {
		switch (e.type) {
			case "drop":
			case "dragend":
				this._onDrop(e);
				break;
			case "dragenter":
			case "dragover":
				U && (this._onDragOver(e), rm(e));
				break;
			case "selectstart": e.preventDefault();
		}
	},
	toArray: function() {
		for (var e = [], t, n = this.el.children, r = 0, i = n.length, a = this.options; r < i; r++) t = n[r], al(t, a.draggable, this.el, !1) && e.push(t.getAttribute(a.dataIdAttr) || sm(t));
		return e;
	},
	sort: function(e, t) {
		var n = {}, r = this.el;
		this.toArray().forEach(function(e, t) {
			var i = r.children[t];
			al(i, this.options.draggable, r, !1) && (n[e] = i);
		}, this), t && this.captureAnimationState(), e.forEach(function(e) {
			n[e] && (r.removeChild(n[e]), r.appendChild(n[e]));
		}), t && this.animateAll();
	},
	save: function() {
		var e = this.options.store;
		e && e.set && e.set(this);
	},
	closest: function(e, t) {
		return al(e, t || this.options.draggable, this.el, !1);
	},
	option: function(e, t) {
		var n = this.options;
		if (t === void 0) return n[e];
		var r = du.modifyOption(this, e, t);
		n[e] = r === void 0 ? t : r, e === "group" && up(n);
	},
	destroy: function() {
		V("destroy", this);
		var e = this.el;
		e[B] = null, F(e, "mousedown", this._onTapStart), F(e, "touchstart", this._onTapStart), F(e, "pointerdown", this._onTapStart), this.nativeDraggable && (F(e, "dragover", this), F(e, "dragenter", this)), Array.prototype.forEach.call(e.querySelectorAll("[draggable]"), function(e) {
			e.removeAttribute("draggable");
		}), this._onDrop(), this._disableDelayedDragEvents(), ud.splice(ud.indexOf(this.el), 1), this.el = e = null;
	},
	_hideClone: function() {
		if (!rd) {
			if (V("hideClone", this), Q.eventCanceled) return;
			L(q, "display", "none"), this.options.removeCloneOnHide && q.parentNode && q.parentNode.removeChild(q), rd = !0;
		}
	},
	_showClone: function(e) {
		if (e.lastPutMode !== "clone") this._hideClone();
		else if (rd) {
			if (V("showClone", this), Q.eventCanceled) return;
			U.parentNode == K && !this.options.group.revertClone ? K.insertBefore(q, U) : td ? K.insertBefore(q, td) : K.appendChild(q), this.options.group.revertClone && this.animate(U, q), L(q, "display", ""), rd = !1;
		}
	}
}, np && P(document, "touchmove", function(e) {
	(Q.active || cd) && e.cancelable && e.preventDefault();
}), Q.utils = {
	on: P,
	off: F,
	css: L,
	find: cl,
	is: function(e, t) {
		return !!al(e, t, e, !1);
	},
	extend: function(e, t) {
		if (e && t) for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
		return e;
	},
	throttle: au,
	closest: al,
	toggleClass: I,
	clone: su,
	index: z,
	nextTick: cm,
	cancelNextTick: lm,
	detectDirection: sp,
	getChild: dl,
	expando: B
}, Q.get = function(e) {
	return e[B];
}, Q.mount = function() {
	var e = [...arguments];
	e[0].constructor === Array && (e = e[0]), e.forEach(function(e) {
		if (!e.prototype || !e.prototype.constructor) throw `Sortable: Mounted plugin must be a constructor function, not ${{}.toString.call(e)}`;
		e.utils && (Q.utils = ac(ac({}, Q.utils), e.utils)), du.mount(e);
	});
}, Q.create = function(e, t) {
	return new Q(e, t);
}, Q.version = "1.15.7";
var $ = [], um, dm, eh = !1, th, nh, rh, ih;
function ah() {
	$.forEach(function(e) {
		clearInterval(e.pid);
	}), $ = [];
}
function oh() {
	clearInterval(ih);
}
var sh = au(function(e, t, n, r) {
	if (t.scroll) {
		var i = (e.touches ? e.touches[0] : e).clientX, a = (e.touches ? e.touches[0] : e).clientY, o = t.scrollSensitivity, s = t.scrollSpeed, c = ll(), l = !1, u;
		dm !== n && (dm = n, ah(), um = t.scroll, u = t.scrollFn, um === !0 && (um = nu(n, !0)));
		var d = 0, f = um;
		do {
			var p = f, m = R(p), h = m.top, g = m.bottom, _ = m.left, v = m.right, y = m.width, b = m.height, x = void 0, ee = void 0, te = p.scrollWidth, ne = p.scrollHeight, S = L(p), C = p.scrollLeft, re = p.scrollTop;
			p === c ? (x = y < te && (S.overflowX === "auto" || S.overflowX === "scroll" || S.overflowX === "visible"), ee = b < ne && (S.overflowY === "auto" || S.overflowY === "scroll" || S.overflowY === "visible")) : (x = y < te && (S.overflowX === "auto" || S.overflowX === "scroll"), ee = b < ne && (S.overflowY === "auto" || S.overflowY === "scroll"));
			var w = x && (Math.abs(v - i) <= o && C + y < te) - (Math.abs(_ - i) <= o && !!C), T = ee && (Math.abs(g - a) <= o && re + b < ne) - (Math.abs(h - a) <= o && !!re);
			if (!$[d]) for (var ie = 0; ie <= d; ie++) $[ie] || ($[ie] = {});
			($[d].vx != w || $[d].vy != T || $[d].el !== p) && ($[d].el = p, $[d].vx = w, $[d].vy = T, clearInterval($[d].pid), w != 0 || T != 0) && (l = !0, $[d].pid = setInterval(function() {
				r && this.layer === 0 && Q.active._onTouchMove(rh);
				var t = $[this.layer].vy ? $[this.layer].vy * s : 0, n = $[this.layer].vx ? $[this.layer].vx * s : 0;
				(typeof u != "function" || u.call(Q.dragged.parentNode[B], n, t, e, rh, $[this.layer].el) === "continue") && ou($[this.layer].el, n, t);
			}.bind({ layer: d }), 24)), d++;
		} while (t.bubbleScroll && f !== c && (f = nu(f, !1)));
		eh = l;
	}
}, 30), ch = function(e) {
	var t = e.originalEvent, n = e.putSortable, r = e.dragEl, i = e.activeSortable, a = e.dispatchSortableEvent, o = e.hideGhostForTarget, s = e.unhideGhostForTarget;
	if (t) {
		var c = n || i;
		o();
		var l = t.changedTouches && t.changedTouches.length ? t.changedTouches[0] : t, u = document.elementFromPoint(l.clientX, l.clientY);
		s(), c && !c.el.contains(u) && (a("spill"), this.onSpill({
			dragEl: r,
			putSortable: n
		}));
	}
};
function lh() {}
function uh() {}
lh.prototype = {
	startIndex: null,
	dragStart: function(e) {
		var t = e.oldDraggableIndex;
		this.startIndex = t;
	},
	onSpill: function(e) {
		var t = e.dragEl, n = e.putSortable;
		this.sortable.captureAnimationState(), n && n.captureAnimationState();
		var r = dl(this.sortable.el, this.startIndex, this.options);
		r ? this.sortable.el.insertBefore(t, r) : this.sortable.el.appendChild(t), this.sortable.animateAll(), n && n.animateAll();
	},
	drop: ch
}, rc(lh, { pluginName: "revertOnSpill" }), uh.prototype = {
	onSpill: function(e) {
		var t = e.dragEl, n = e.putSortable || this.sortable;
		n.captureAnimationState(), t.parentNode && t.parentNode.removeChild(t), n.animateAll();
	},
	drop: ch
}, rc(uh, { pluginName: "removeOnSpill" }), Q.mount(new function() {
	function e() {
		for (var e in this.defaults = {
			scroll: !0,
			forceAutoScrollFallback: !1,
			scrollSensitivity: 30,
			scrollSpeed: 10,
			bubbleScroll: !0
		}, this) e.charAt(0) === "_" && typeof this[e] == "function" && (this[e] = this[e].bind(this));
	}
	return e.prototype = {
		dragStarted: function(e) {
			var t = e.originalEvent;
			this.sortable.nativeDraggable ? P(document, "dragover", this._handleAutoScroll) : this.options.supportPointer ? P(document, "pointermove", this._handleFallbackAutoScroll) : t.touches ? P(document, "touchmove", this._handleFallbackAutoScroll) : P(document, "mousemove", this._handleFallbackAutoScroll);
		},
		dragOverCompleted: function(e) {
			var t = e.originalEvent;
			!this.options.dragOverBubble && !t.rootEl && this._handleAutoScroll(t);
		},
		drop: function() {
			this.sortable.nativeDraggable ? F(document, "dragover", this._handleAutoScroll) : (F(document, "pointermove", this._handleFallbackAutoScroll), F(document, "touchmove", this._handleFallbackAutoScroll), F(document, "mousemove", this._handleFallbackAutoScroll)), oh(), ah(), clearTimeout(iu), iu = void 0;
		},
		nulling: function() {
			rh = dm = um = eh = ih = th = nh = null, $.length = 0;
		},
		_handleFallbackAutoScroll: function(e) {
			this._handleAutoScroll(e, !0);
		},
		_handleAutoScroll: function(e, t) {
			var n = this, r = (e.touches ? e.touches[0] : e).clientX, i = (e.touches ? e.touches[0] : e).clientY, a = document.elementFromPoint(r, i);
			if (rh = e, t || this.options.forceAutoScrollFallback || lc || cc || dc) {
				sh(e, this.options, a, t);
				var o = nu(a, !0);
				eh && (!ih || r !== th || i !== nh) && (ih && oh(), ih = setInterval(function() {
					var a = nu(document.elementFromPoint(r, i), !0);
					a !== o && (o = a, ah()), sh(e, n.options, a, t);
				}, 10), th = r, nh = i);
			} else {
				if (!this.options.bubbleScroll || nu(a, !0) === ll()) {
					ah();
					return;
				}
				sh(e, this.options, nu(a, !1), !1);
			}
		}
	}, rc(e, {
		pluginName: "scroll",
		initializeByDefault: !0
	});
}()), Q.mount(uh, lh);
// src/image.js
var dh = 1600;
async function eg(e) {
	let t = await createImageBitmap(e, { imageOrientation: "from-image" }), n = Math.min(1, dh / Math.max(t.width, t.height)), r = document.createElement("canvas");
	r.width = Math.round(t.width * n), r.height = Math.round(t.height * n);
	let i = r.getContext("2d");
	i.fillStyle = "#fff", i.fillRect(0, 0, r.width, r.height), i.drawImage(t, 0, 0, r.width, r.height), t.close();
	let a = r.toDataURL("image/jpeg", .85);
	return a.slice(a.indexOf(",") + 1);
}
// src/views/change.js
var tg = class extends k {
	static properties = {
		t: { attribute: !1 },
		kind: {},
		parts: { attribute: !1 },
		text: {},
		undoable: { type: Boolean },
		expanded: { type: Boolean },
		_open: { state: !0 }
	};
	static styles = [A, o`
      :host { display: block; }
      .pill { font: inherit; font-size: 0.75rem; font-weight: 600; border: none; border-radius: 999px; cursor: pointer;
        padding: 4px 10px; margin: 2px 0; min-height: 28px; background: var(--it-mark-soft); color: var(--it-text);
        display: inline-flex; align-items: center; gap: 4px; position: relative; }
      /* A bigger invisible tap area than the pill shows. */
      .pill::after { content: ""; position: absolute; inset: -8px -4px; }
      .pill.added { background: var(--it-ok-soft); cursor: default; }
      .pill.removed { background: var(--it-error-soft); cursor: default; }
      .pill.moved { cursor: default; }
      .pill .arrow { transition: transform 0.15s; }
      .pill[aria-expanded="true"] .arrow { transform: rotate(180deg); }
      /* Ruled, not filled, so it does not read as one more field to edit. */
      .was { margin-top: 6px; padding: 2px 0 2px 12px; border-left: 3px solid var(--it-divider);
        font-size: 0.9rem; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
      .caption { display: block; font-size: 0.75rem; color: var(--it-muted); }
      del { background: var(--it-error-soft); text-decoration: line-through; text-decoration-color: var(--it-error); }
      ins { background: var(--it-ok-soft); text-decoration: none; }
      del, ins { padding: 0 2px; border-radius: 4px; }
      .btn.undo { margin-top: 6px; padding: 6px 14px; font-size: 0.8rem; background: var(--it-mark-soft); }
    `];
	willUpdate(e) {
		e.has("expanded") && (this._open = this.expanded);
	}
	_content() {
		let { parts: e, text: t } = this;
		return e ? e.map((e) => e.added ? D`<ins>${e.value}</ins>` : e.removed ? D`<del>${e.value}</del>` : e.value) : t;
	}
	render() {
		let e = this.t;
		if ([
			"added",
			"removed",
			"moved"
		].includes(this.kind)) return D`<span class="pill ${this.kind}">${e(this.kind)}</span>`;
		let t = this.kind === "source" ? e("sourceText") : e("changed");
		return D`
      <button class="pill" aria-expanded=${this._open ? "true" : "false"} @click=${() => this._open = !this._open}>
        ${t}<span class="arrow">▾</span>
      </button>
      ${this._open ? D`<div class="was">${this.kind === "changed" ? D`<span class="caption">${e("before")}</span>` : O}${this._content()}</div>
            ${this.undoable ? D`<button class="btn quiet undo" @click=${() => this.dispatchEvent(new CustomEvent("undo"))}>${e("undoChange")}</button>` : O}` : O}
    `;
	}
};
customElements.define("itadaki-change", tg);
// node_modules/diff/libesm/util/yield.js
var ng = 0, rg = 0;
function ig(e) {
	if (++ng % 10 == 0 && Date.now() - rg >= 50) {
		rg = Date.now(), setTimeout(e, 0);
		return;
	}
	let { port1: t, port2: n } = new MessageChannel();
	t.onmessage = () => {
		t.close(), e();
	}, n.postMessage(void 0);
}
// node_modules/diff/libesm/diff/base.js
var ag = class e {
	diff(e, t, n = {}) {
		let r;
		typeof n == "function" ? (r = n, n = {}) : "callback" in n && (r = n.callback);
		let i = this.castInput(e, n), a = this.castInput(t, n), o = this.removeEmpty(this.tokenize(i, n)), s = this.removeEmpty(this.tokenize(a, n));
		return this.diffWithOptionsObj(o, s, n, r);
	}
	diffWithOptionsObj(e, t, n, r) {
		let i = (i) => {
			let a = [];
			for (let e = i; e;) {
				let t = e.previousComponent;
				delete e.previousComponent, a.push(e), e = t;
			}
			a.reverse(), d && (a = this.expandDiscarded(a, d, n));
			let o = this.buildValues(a, t, e);
			if (o = this.postProcess(o, n), r) ig(function() {
				r(o);
			});
			else return o;
		}, a = 1, o = e.length + t.length;
		n.maxEditLength != null && (o = Math.min(o, n.maxEditLength));
		let s = n.timeout ?? 1e400, c = Date.now() + s, l = e.map((e) => this.normalizeToken(e, n)), u = t.map((e) => this.normalizeToken(e, n)), d = this.buildDiscardPlan(e, t, l, u, n), f = d ? d.discard.oldSkNorm : l, p = d ? d.discard.newSkNorm : u, m = p.length, h = f.length;
		if (d && (o -= d.discard.discardedOld + d.discard.discardedNew), o < 0) {
			r && ig(function() {
				r(void 0);
			});
			return;
		}
		let g = {
			oldPos: -1,
			lastComponent: void 0
		}, _ = this.extractCommon(g, p, f, 0, n);
		if (g.oldPos + 1 >= h && _ + 1 >= m) return i(g.lastComponent);
		let v = m + 1, y = Array(h + m + 3);
		y[v] = g;
		let b = -1e400, x = 1e400;
		g.oldPos + 1 >= h && (x = -1), _ + 1 >= m && (b = 1);
		let ee = () => {
			for (let e = Math.max(b, -a); e <= Math.min(x, a); e += 2) {
				let t, r = y[v + e - 1], a = y[v + e + 1];
				r && (y[v + e - 1] = void 0);
				let o = a && a.oldPos - e < m, s = r && r.oldPos + 1 < h;
				if (!o && !s) y[v + e] = void 0;
				else {
					if (t = !s || o && r.oldPos < a.oldPos ? this.addToPath(a, !0, !1, 0, n) : this.addToPath(r, !1, !0, 1, n), _ = this.extractCommon(t, p, f, e, n), t.oldPos + 1 >= h && _ + 1 >= m) return i(t.lastComponent) || !0;
					y[v + e] = t, t.oldPos + 1 >= h && (x = Math.min(x, e - 1)), _ + 1 >= m && (b = Math.max(b, e + 1));
				}
			}
			a++;
		};
		if (r) (function e() {
			ig(function() {
				if (a > o || Date.now() > c) return r(void 0);
				ee() || e();
			});
		})();
		else for (; a <= o && Date.now() <= c;) {
			let e = ee();
			if (e) return e;
		}
	}
	addToPath(e, t, n, r, i) {
		let a = e.lastComponent;
		return a && !i.oneChangePerToken && a.added === t && a.removed === n ? {
			oldPos: e.oldPos + r,
			lastComponent: {
				count: a.count + 1,
				added: t,
				removed: n,
				previousComponent: a.previousComponent
			}
		} : {
			oldPos: e.oldPos + r,
			lastComponent: {
				count: 1,
				added: t,
				removed: n,
				previousComponent: a
			}
		};
	}
	extractCommon(e, t, n, r, i) {
		let a = t.length, o = n.length, s = e.oldPos, c = s - r, l = 0;
		for (; c + 1 < a && s + 1 < o && this.equals(n[s + 1], t[c + 1], i);) c++, s++, l++, i.oneChangePerToken && (e.lastComponent = {
			count: 1,
			previousComponent: e.lastComponent,
			added: !1,
			removed: !1
		});
		return l && !i.oneChangePerToken && (e.lastComponent = {
			count: l,
			previousComponent: e.lastComponent,
			added: !1,
			removed: !1
		}), e.oldPos = s, c;
	}
	equals(e, t, n) {
		return n.comparator ? n.comparator(e, t) : e === t;
	}
	normalizeToken(e, t) {
		return t.ignoreCase && typeof e == "string" ? e.toLowerCase() : e;
	}
	buildDiscardPlan(t, n, r, i, a) {
		if (a.comparator || this.equals !== e.prototype.equals) return;
		let o = Math.min(r.length, i.length), s = 0;
		for (; s < o && r[s] === i[s];) s++;
		let c = /* @__PURE__ */ new Set();
		for (let e = s; e < r.length; e++) c.add(r[e]);
		let l = /* @__PURE__ */ new Set();
		for (let e = s; e < i.length; e++) l.add(i[e]);
		function u(e, t) {
			let n = [], r = [];
			for (let i = s; i < e.length; i++) !Number.isNaN(e[i]) && t.has(e[i]) && (n.push(e[i]), r.push(i));
			return {
				skNorm: n,
				skToOrig: r
			};
		}
		let d = u(r, l), f = u(i, c);
		return {
			prefixLen: s,
			discard: {
				oldSkNorm: d.skNorm,
				newSkNorm: f.skNorm,
				oldSkToOrig: d.skToOrig,
				newSkToOrig: f.skToOrig,
				discardedOld: r.length - s - d.skNorm.length,
				discardedNew: i.length - s - f.skNorm.length
			}
		};
	}
	expandDiscarded(e, t, n) {
		let { prefixLen: r, discard: i } = t, a = r + i.discardedOld + i.oldSkNorm.length, o = r + i.discardedNew + i.newSkNorm.length, s = [];
		function c(e, t, r) {
			if (n.oneChangePerToken) for (let n = 0; n < e; n++) s.push({
				added: t,
				removed: r,
				count: 1
			});
			else e && s.push({
				added: t,
				removed: r,
				count: e
			});
		}
		c(r, !1, !1);
		let l = 0, u = 0, d = r, f = r;
		for (let t of e) if (t.added) u += t.count;
		else if (t.removed) l += t.count;
		else {
			let e = 0;
			for (let n = 0; n < t.count; n++) {
				let t = i.oldSkToOrig[l++], n = i.newSkToOrig[u++];
				(t !== d || n !== f) && (c(e, !1, !1), e = 0, c(t - d, !1, !0), c(n - f, !0, !1)), e++, d = t + 1, f = n + 1;
			}
			c(e, !1, !1);
		}
		return c(a - d, !1, !0), c(o - f, !0, !1), s;
	}
	removeEmpty(e) {
		let t = [];
		for (let n = 0; n < e.length; n++) e[n] && t.push(e[n]);
		return t;
	}
	castInput(e, t) {
		return e;
	}
	tokenize(e, t) {
		return Array.from(e);
	}
	join(e) {
		return e.join("");
	}
	postProcess(e, t) {
		return e;
	}
	get useLongestToken() {
		return !1;
	}
	buildValues(e, t, n) {
		let r = e.length, i = 0, a = 0, o = 0;
		for (; i < r; i++) {
			let r = e[i];
			if (r.removed) r.value = this.join(n.slice(o, o + r.count)), o += r.count;
			else {
				if (!r.added && this.useLongestToken) {
					let e = t.slice(a, a + r.count);
					e = e.map(function(e, t) {
						let r = n[o + t];
						return r.length > e.length ? r : e;
					}), r.value = this.join(e);
				} else r.value = this.join(t.slice(a, a + r.count));
				a += r.count, r.added || (o += r.count);
			}
		}
		return e;
	}
};
// node_modules/diff/libesm/util/string.js
function og(e, t) {
	let n = 0;
	for (; n < e.length && n < t.length; n++) if (e[n] != t[n]) return e.slice(0, n);
	return e.slice(0, n);
}
function sg(e, t) {
	let n;
	if (!e || !t || e[e.length - 1] != t[t.length - 1]) return "";
	for (n = 0; n < e.length && n < t.length; n++) if (e[e.length - (n + 1)] != t[t.length - (n + 1)]) return e.slice(-n);
	return e.slice(-n);
}
function cg(e, t, n) {
	if (e.slice(0, t.length) != t) throw Error(`string ${JSON.stringify(e)} doesn't start with prefix ${JSON.stringify(t)}; this is a bug`);
	return n + e.slice(t.length);
}
function lg(e, t, n) {
	if (!t) return e + n;
	if (e.slice(-t.length) != t) throw Error(`string ${JSON.stringify(e)} doesn't end with suffix ${JSON.stringify(t)}; this is a bug`);
	return e.slice(0, -t.length) + n;
}
function ug(e, t) {
	return cg(e, t, "");
}
function dg(e, t) {
	return lg(e, t, "");
}
function e_(e, t) {
	return t.slice(0, function(e, t) {
		let n = 0;
		e.length > t.length && (n = e.length - t.length);
		let r = t.length;
		e.length < t.length && (r = e.length);
		let i = Array(r), a = 0;
		i[0] = 0;
		for (let e = 1; e < r; e++) {
			for (t[e] == t[a] ? i[e] = i[a] : i[e] = a; a > 0 && t[e] != t[a];) a = i[a];
			t[e] == t[a] && a++;
		}
		a = 0;
		for (let r = n; r < e.length; r++) {
			for (; a > 0 && e[r] != t[a];) a = i[a];
			e[r] == t[a] && a++;
		}
		return a;
	}(e, t));
}
function t_(e, t) {
	let n = [];
	for (let r of Array.from(t.segment(e))) {
		let e = r.segment;
		n.length && /\s/.test(n[n.length - 1]) && /\s/.test(e) ? n[n.length - 1] += e : n.push(e);
	}
	return n;
}
function n_(e, t) {
	if (t) return i_(e, t)[1];
	let n;
	for (n = e.length - 1; n >= 0 && e[n].match(/\s/); n--);
	return e.substring(n + 1);
}
function r_(e, t) {
	if (t) return i_(e, t)[0];
	let n = e.match(/^\s*/);
	return n ? n[0] : "";
}
function i_(e, t) {
	if (!t) return [r_(e), n_(e)];
	if (t.resolvedOptions().granularity != "word") throw Error("The segmenter passed must have a granularity of \"word\"");
	let n = t_(e, t), r = n[0], i = n[n.length - 1];
	return [/\s/.test(r) ? r : "", /\s/.test(i) ? i : ""];
}
// node_modules/diff/libesm/diff/word.js
var a_ = "a-zA-Z0-9_\\u{AD}\\u{C0}-\\u{D6}\\u{D8}-\\u{F6}\\u{F8}-\\u{2C6}\\u{2C8}-\\u{2D7}\\u{2DE}-\\u{2FF}\\u{1E00}-\\u{1EFF}", o_ = RegExp(`[${a_}]+|\\s+|[^${a_}]`, "ug"), s_ = new class extends ag {
	normalizeToken(e, t) {
		return super.normalizeToken(e, t).trim();
	}
	tokenize(e, t = {}) {
		let n;
		if (t.intlSegmenter) {
			let r = t.intlSegmenter;
			if (r.resolvedOptions().granularity != "word") throw Error("The segmenter passed must have a granularity of \"word\"");
			n = t_(e, r);
		} else n = e.match(o_) || [];
		let r = [], i = null;
		return n.forEach((e) => {
			/\s/.test(e) ? i == null ? r.push(e) : r.push(r.pop() + e) : i != null && /\s/.test(i) ? r[r.length - 1] == i ? r.push(r.pop() + e) : r.push(i + e) : r.push(e), i = e;
		}), r;
	}
	join(e) {
		return e.map((e, t) => t == 0 ? e : e.replace(/^\s+/, "")).join("");
	}
	postProcess(e, t) {
		if (!e.length) return e;
		if (!t.oneChangePerToken) return c_(e, t.intlSegmenter), e;
		let n = [], r = [e.shift()];
		for (let t of e) t.added == r[0].added && t.removed == r[0].removed ? r.push(t) : (n.push({
			added: r[0].added,
			removed: r[0].removed,
			value: this.join(r.map((e) => e.value)),
			count: r.length
		}), r = [t]);
		n.push({
			added: r[0].added,
			removed: r[0].removed,
			value: this.join(r.map((e) => e.value)),
			count: r.length
		}), c_(n, t.intlSegmenter);
		let i = [];
		for (let e of n) for (let [n, r] of this.tokenize(e.value, t).entries()) i.push({
			added: e.added,
			removed: e.removed,
			value: n == 0 ? r : r.substring(r_(r, t.intlSegmenter).length),
			count: 1
		});
		return i;
	}
}();
function c_(e, t) {
	let n = null, r = null, i = null;
	e.forEach((e) => {
		e.added ? r = e : e.removed ? i = e : ((r || i) && l_(n, i, r, e, t), n = e, r = null, i = null);
	}), (r || i) && l_(n, i, r, null, t);
}
function l_(e, t, n, r, i) {
	if (t && n) {
		let [a, o] = i_(t.value, i), [s, c] = i_(n.value, i);
		if (e) {
			let r = og(a, s);
			e.value = lg(e.value, s, r), t.value = ug(t.value, r), n.value = ug(n.value, r);
		}
		if (r) {
			let e = sg(o, c);
			r.value = cg(r.value, c, e), t.value = dg(t.value, e), n.value = dg(n.value, e);
		}
	} else if (n) {
		if (e) {
			let e = r_(n.value, i);
			n.value = n.value.substring(e.length);
		}
		if (r) {
			let e = r_(r.value, i);
			r.value = r.value.substring(e.length);
		}
	} else if (e && r) {
		let n = r_(r.value, i), [a, o] = i_(t.value, i), s = og(n, a);
		t.value = ug(t.value, s);
		let c = sg(ug(n, s), o);
		t.value = dg(t.value, c), r.value = cg(r.value, n, c), e.value = lg(e.value, n, n.slice(0, n.length - c.length));
	} else if (r) {
		let e = r_(r.value, i), n = e_(n_(t.value, i), e);
		t.value = dg(t.value, n);
	} else if (e) {
		let n = e_(n_(e.value, i), r_(t.value, i));
		t.value = ug(t.value, n);
	}
}
var u_ = new class extends ag {
	tokenize(e) {
		let t = RegExp(`(\\r?\\n)|[${a_}]+|[^\\S\\n\\r]+|[^${a_}]`, "ug");
		return e.match(t) || [];
	}
}();
function d_(e, t) {
	if (t.stripTrailingCr && (e = e.replace(/\r\n/g, "\n")), t.newlineIsToken) {
		let t = e.split(/(\n|\r\n)/);
		return t[t.length - 1] || t.pop(), t;
	}
	return e.match(/.*?\n|.+$/gs) || [];
}
new class extends ag {
	constructor() {
		super(...arguments), this.tokenize = d_;
	}
	normalizeToken(e, t) {
		return e = super.normalizeToken(e, t), t.ignoreWhitespace ? t.newlineIsToken && e.includes("\n") || (e = e.trim()) : t.ignoreNewlineAtEof && !t.newlineIsToken && e.endsWith("\n") && (e = e.slice(0, -1)), e;
	}
}(), new class extends ag {
	constructor() {
		super(...arguments), this.tokenize = d_;
	}
	get useLongestToken() {
		return !0;
	}
	castInput(e, t) {
		let { undefinedReplacement: n, stringifyReplacer: r = (e, t) => t === void 0 ? n : t } = t;
		return typeof e == "string" ? e : JSON.stringify(e1(e, null, null, r), null, "  ");
	}
	normalizeToken(e, t) {
		return super.normalizeToken(e, t).replace(/,([\r\n])/g, "$1");
	}
}();
function e1(e, t, n, r, i, a = { "": e }) {
	if (t ||= [], n ||= [], typeof e == "object" && e || typeof e == "function" || typeof e == "bigint") {
		let t = e.toJSON;
		typeof t == "function" && (e = Reflect.apply(t, e, [i === void 0 ? "" : i]));
	}
	if (r && (e = Reflect.apply(r, a, [i === void 0 ? "" : i, e])), "isRawJSON" in JSON && (0, JSON.isRawJSON)(e)) return e;
	if (typeof (e = function(e) {
		if (typeof e != "object" || !e) return e;
		let t = Object.prototype.toString.call(e);
		try {
			switch (t) {
				case "[object String]": return String.prototype.valueOf.call(e);
				case "[object Number]": return Number.prototype.valueOf.call(e);
				case "[object Boolean]": return Boolean.prototype.valueOf.call(e);
				case "[object BigInt]": return BigInt.prototype.valueOf.call(e);
				default: return e;
			}
		} catch {
			return e;
		}
	}(e)) == "bigint") throw TypeError("Do not know how to serialize a BigInt");
	if (i === void 0 && t1(e)) return;
	let o = 0, s;
	for (; o < t.length; o += 1) if (t[o] === e) return n[o];
	if (Object.prototype.toString.call(e) === "[object Array]") {
		t.push(e);
		let i = e.length;
		for (s = Array(i), n.push(s), o = 0; o < i; o += 1) {
			let i = e1(e[o], t, n, r, String(o), e);
			s[o] = t1(i) ? null : i;
		}
		return t.pop(), n.pop(), s;
	}
	if (typeof e == "object" && e) {
		t.push(e), s = Object.create(null), n.push(s);
		let i = [], a;
		for (a in e)
 /* istanbul ignore else */
		Object.prototype.hasOwnProperty.call(e, a) && i.push(a);
		for (i.sort(), o = 0; o < i.length; o += 1) {
			a = i[o];
			let c = e1(e[a], t, n, r, a, e);
			t1(c) || (s[a] = c);
		}
		t.pop(), n.pop();
	} else s = e;
	return s;
}
function t1(e) {
	return e === void 0 || typeof e == "function" || typeof e == "symbol";
}
var n1 = new class extends ag {
	tokenize(e) {
		return e.slice();
	}
	join(e) {
		return e;
	}
	removeEmpty(e) {
		return e;
	}
}(), 
// src/changes.js
r1 = .4;
function i1(e, t, n) {
	if (e ??= "", t ??= "", e === t) return null;
	let r = function(e, t, n) {
		return n?.ignoreWhitespace != null && !n.ignoreWhitespace ? u_.diff(e, t, n) : s_.diff(e, t, n);
	}(e, t, { intlSegmenter: new Intl.Segmenter(n, { granularity: "word" }) });
	return {
		parts: r,
		rewritten: r.filter((e) => !e.added && !e.removed).reduce((e, t) => e + t.value.trim().length, 0) / Math.max(e.trim().length, t.trim().length) < r1
	};
}
function a1(e, t, n, r = () => !0) {
	let i = function(e, t, n) {
		return n1.diff(e, t, n);
	}(e, t, { comparator: n }), a = 0, o = 0, s = i.map((e) => ({
		run: e,
		from: e.added ? a : (a += e.value.length) - e.value.length,
		to: e.removed ? o : (o += e.value.length) - e.value.length
	})), c = s.filter((e) => e.run.removed).flatMap((e) => e.run.value.map((t, n) => ({
		item: t,
		index: e.from + n
	}))), l = /* @__PURE__ */ new Map();
	for (let e of s.filter((e) => e.run.added)) e.run.value.forEach((t, r) => {
		let i = c.find((e) => !e.taken && n(e.item, t));
		i && ([i.taken, i.moved] = [!0, !0]), i && l.set(e.to + r, i);
	});
	let u = {
		after: [],
		removed: []
	};
	for (let t = 0; t < s.length; t++) {
		let { run: n, from: i, to: a } = s[t];
		if (!n.added && !n.removed) {
			n.value.forEach((t, n) => u.after.push({
				status: "same",
				before: e[i + n],
				beforeIndex: i + n
			}));
			continue;
		}
		let o = n.removed ? c.filter((e) => !e.moved && e.index >= i && e.index < i + n.value.length) : [], d = n.removed && s[t + 1]?.run.added ? s[++t] : n.added ? s[t] : null, f = u.after.length, p = (d?.run.value ?? []).map((e, t) => {
			let n = l.get(d.to + t);
			if (n) return {
				status: "moved",
				before: n.item,
				beforeIndex: n.index
			};
			let i = o.find((t) => !t.taken && r(t.item, e));
			return i && (i.taken = !0), i ? {
				status: "changed",
				before: i.item,
				beforeIndex: i.index
			} : { status: "added" };
		});
		u.after.push(...p);
		for (let e of o.filter((e) => !e.taken)) {
			let t = f + p.filter((t) => t.status === "changed" && t.beforeIndex < e.index).length;
			u.removed.push({
				item: e.item,
				index: e.index,
				at: t
			});
		}
	}
	return u;
}
var o1 = (e, t) => e.text.trim() === t.text.trim(), s1 = (e, t) => e.ingredient_id === t.ingredient_id && e.quantity === t.quantity && e.unit_id === t.unit_id && (e.note || null) === (t.note || null), c1 = (e, t) => e.ingredient_id === t.ingredient_id, l1 = [
	"title",
	"description",
	"notes"
], u1 = [
	"prep_minutes",
	"cook_minutes",
	"total_minutes"
];
// src/sections.js
function d1(e) {
	let t = [];
	return e.forEach((e, n) => {
		let r = e.section || null, i = t[t.length - 1];
		i && i.section === r ? i.end = n : t.push({
			section: r,
			start: n,
			end: n
		});
	}), t;
}
function e0(e, t, n) {
	let r = d1(e), i = r.find((e) => t >= e.start && t <= e.end), a = n < 0 ? t === i.start : t === i.end, o = r[r.indexOf(i) + n];
	if (a) return o ? e.map((e, n) => n === t ? {
		...e,
		section: o.section
	} : e) : e;
	let s = [...e];
	return [s[t], s[t + n]] = [s[t + n], s[t]], s;
}
function t0(e, t, n, r, i) {
	let a = d1(e).map((t) => ({
		section: t.section,
		items: e.slice(t.start, t.end + 1)
	})), [o] = a[t].items.splice(n, 1);
	return a[r].items.splice(i, 0, o), a.flatMap((e) => e.items.map((t) => ({
		...t,
		section: e.section
	})));
}
// src/views/editor.js
var n0 = (e) => e == null ? e : Math.round(e * 100) / 100, r0 = (e) => e === "" || e == null ? null : n0(Number(e)), i0 = 0, a0 = (e) => ({
	...e,
	_key: ++i0
}), o0 = ({ _key: e, _raw: t, ...n }) => n, s0 = (e) => !(!e._raw || e.ingredient_id), c0 = class extends k {
	static properties = {
		api: { attribute: !1 },
		recipe: { attribute: !1 },
		ingredients: { attribute: !1 },
		units: { attribute: !1 },
		t: { attribute: !1 },
		uiLang: {},
		languages: { attribute: !1 },
		newIngredients: { attribute: !1 },
		tags: { attribute: !1 },
		newTags: { attribute: !1 },
		suggestedTags: { attribute: !1 },
		fixedLanguage: { type: Boolean },
		base: { attribute: !1 },
		_showAll: { state: !0 },
		_r: { state: !0 },
		_new: { state: !0 },
		_newTags: { state: !0 },
		_suggested: { state: !0 },
		_uploading: { state: !0 },
		_imageError: { state: !0 }
	};
	static styles = [A, o`
      :host { display: grid; gap: 16px; }
      .grid2 { display: grid; gap: 12px; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); }
      .grid2 .wide { grid-column: span 2; }
      .yield { display: flex; gap: 6px; }
      .yield input { width: 0; flex: 1 1 60px; }
      .yield select { width: 0; flex: 1 1 80px; }
      .line { display: grid; gap: 8px; align-items: center; margin-bottom: 10px;
        grid-template-columns: minmax(160px, 2fr) 80px minmax(90px, 1fr) minmax(120px, 2fr) auto; }
      .line.head { color: var(--it-muted); font-size: 0.75rem; margin-bottom: 4px; }
      .raw { grid-column: 1 / -1; font-size: 0.85rem; }
      @media (max-width: 800px) {
        .line { grid-template-columns: 1fr 1fr; padding-bottom: 10px; border-bottom: var(--it-row-rule); }
        .line.head { display: none; }
      }
      .step { display: grid; gap: 8px; grid-template-columns: 1fr auto; margin-bottom: 10px; align-items: start; }
      .block { border-left: 3px solid var(--it-soft); padding-left: 12px; margin: 12px 0 16px; }
      .block.named { border-left-color: var(--it-accent); }
      .block-title { font-weight: 600; margin-bottom: 8px; }
      .tools { display: flex; gap: 2px; align-items: center; }
      .block .row { flex-wrap: nowrap; }
      .block-title { flex: 1; }
      .item { display: grid; grid-template-columns: 20px 1fr; gap: 6px; align-items: start; }
      .item > :last-child { min-width: 0; }
      .handle { cursor: grab; color: var(--it-muted); user-select: none; padding-top: 10px; text-align: center; touch-action: none; }
      .sortable-ghost { opacity: 0.4; }
      .items { min-height: 8px; }
      .names { display: grid; gap: 8px; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); margin-top: 8px; }
      .names.head label { margin: 12px 0 0; }
      itadaki-combo[invalid] { --it-invalid: 1; }
      input, select, textarea { padding: 10px; }
      .x { background: none; border: none; color: var(--it-muted); cursor: pointer; font-size: 1.1rem; padding: 6px; border-radius: 8px; }
      .x:hover { background: var(--it-soft); color: var(--it-text); }
      .x.del:hover { color: var(--it-error); }
      .about { container-type: inline-size; }
      .split { display: grid; gap: 0 24px; grid-template-columns: 1fr; }
      @container (min-width: 720px) { .split { grid-template-columns: 1fr 300px; } }
      .photo { width: 100%; max-height: 260px; object-fit: cover; border-radius: 14px; display: block; margin-bottom: 8px; }
      .photo-link { margin-top: 8px; }
      .suggested { margin-top: 10px; font-size: 0.85rem; }
      .changes { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 10px 12px 10px 20px; }
      .changes .btn, .ghost .btn { background: var(--it-mark-soft); }
      .changes .btn { padding: 8px 16px; font-size: 0.85rem; }
      .line > itadaki-change, .step > itadaki-change { grid-column: 1 / -1; margin-top: -4px; }
      .ghost { display: flex; align-items: center; gap: 8px; margin: 0 0 10px 26px; padding: 6px 6px 6px 12px;
        border: 1px dashed var(--it-divider); border-radius: 12px; font-size: 0.9rem; color: var(--it-muted); }
      .ghost > div { flex: 1; min-width: 0; }
      .ghost s { display: block; overflow-wrap: anywhere; margin-bottom: 4px; }
      .ghost .btn { padding: 6px 14px; font-size: 0.8rem; flex-shrink: 0; }
    `];
	willUpdate(e) {
		if ((e.has("newIngredients") || !this._new) && (this._new = structuredClone(this.newIngredients || [])), (e.has("newTags") || !this._newTags) && (this._newTags = structuredClone(this.newTags || [])), (e.has("suggestedTags") || !this._suggested) && (this._suggested = [...this.suggestedTags || []]), e.has("recipe")) {
			let e = structuredClone(this.recipe);
			this._r = {
				...e,
				ingredients: e.ingredients.map(a0),
				steps: e.steps.map(a0)
			};
		}
		if (e.has("_r") || e.has("base")) {
			let e = this.base?.recipe;
			this._source = e && e.language !== this._r.language ? e : null, this._changes = e && !this._source ? function(e, t) {
				let n = t.language, r = Object.fromEntries(l1.map((r) => [r, i1(e[r], t[r], n)]).filter(([, e]) => e)), i = u1.filter((n) => (e[n] ?? null) !== (t[n] ?? null));
				((e.yield_quantity ?? null) !== (t.yield_quantity ?? null) || (e.yield_unit_id ?? null) !== (t.yield_unit_id ?? null)) && i.push("yield");
				let a = a1(e.steps, t.steps, o1);
				a.after.forEach((e, r) => {
					e.status === "changed" && (e.diff = i1(e.before.text, t.steps[r].text, n));
				});
				let o = a1(e.ingredients, t.ingredients, s1, c1);
				return {
					text: r,
					numbers: i,
					steps: a,
					ingredients: o,
					count: Object.keys(r).length + i.length + [a, o].reduce((e, t) => e + t.after.filter((e) => e.status !== "same").length + t.removed.length, 0)
				};
			}(e, this._r) : null;
		}
	}
	_changesBar() {
		let e = this.t;
		if (!this.base) return O;
		let t = this._changes?.count;
		return t === 0 ? D`<div class="card changes muted">${e("noChanges")}</div>` : D`<div class="card changes">
      <span>${this._source ? e("sourceIn", { lang: e.langName(this._source.language) }) : e("changesCount", { n: t })}</span>
      <button class="btn quiet" @click=${() => this._showAll = !this._showAll}>${e(this._showAll ? "hideAll" : "showAll")}</button>
    </div>`;
	}
	_marker(e, t) {
		return D`<itadaki-change .t=${this.t} kind=${e.kind} .parts=${e.parts} .text=${e.text}
      ?undoable=${!!t} ?expanded=${this._showAll} @undo=${t}></itadaki-change>`;
	}
	_fieldChange(e) {
		let t = this.base?.recipe;
		if (this._source) return t[e] && typeof t[e] == "string" ? this._marker({
			kind: "source",
			text: t[e]
		}) : O;
		if (!this._changes) return O;
		let n = this._changes.text[e];
		if (n) return this._marker({
			kind: "changed",
			parts: n.rewritten ? void 0 : n.parts,
			text: t[e]
		}, () => this._set(e, t[e]));
		if (!this._changes.numbers.includes(e)) return O;
		if (e !== "yield") return this._marker({
			kind: "changed",
			text: String(t[e] ?? "—")
		}, () => this._set(e, t[e]));
		let r = this.units.find((e) => e.id === t.yield_unit_id), i = `${t.yield_quantity ?? "—"} ${r ? j(r, t.language) : this.t("people")}`;
		return this._marker({
			kind: "changed",
			text: i
		}, () => {
			this._r = {
				...this._r,
				yield_quantity: t.yield_quantity,
				yield_unit_id: t.yield_unit_id
			};
		});
	}
	_baseLine(e) {
		let t = this.base.lines[e];
		return [t.name, t.measure].filter(Boolean).join(" ") + (t.note ? `, ${t.note}` : "");
	}
	_itemChange(e, t) {
		let n = this._r[e][t];
		if (this._source) {
			let n = e === "steps" ? this._source.steps[t]?.text : null;
			return n ? this._marker({
				kind: "source",
				text: n
			}) : O;
		}
		let r = this._changes?.[e].after[t];
		if (!r || r.status === "same" || n._raw) return O;
		if (r.status === "added" || r.status === "moved") return this._marker({ kind: r.status });
		let i = r.before, a = () => this._set(e, this._r[e].map((e, n) => n === t ? {
			...i,
			section: e.section,
			_key: e._key
		} : e));
		if (e === "ingredients") return this._marker({
			kind: "changed",
			text: this._baseLine(r.beforeIndex)
		}, a);
		let { diff: o } = r;
		return this._marker({
			kind: "changed",
			parts: o.rewritten ? void 0 : o.parts,
			text: i.text
		}, a);
	}
	_ghosts(e, t) {
		let n = this.t;
		return (this._changes?.[e].removed.filter((e) => e.at === t) ?? []).map(({ item: r, index: i }) => D`<div class="ghost">
        <div><s>${e === "steps" ? r.text : this._baseLine(i)}</s>${this._marker({ kind: "removed" })}</div>
        <button class="btn quiet" @click=${() => {
			let n = this._r[e], i = (n[t - 1] ?? n[t])?.section ?? r.section;
			this._set(e, [
				...n.slice(0, t),
				a0({
					...r,
					section: i
				}),
				...n.slice(t)
			]);
		}}>${n("restore")}</button>
      </div>`);
	}
	get value() {
		let e = this._r.ingredients.filter((e) => !s0(e)).map(o0);
		return {
			...this._r,
			ingredients: e,
			steps: this._r.steps.map(o0)
		};
	}
	get unmatchedLines() {
		return this._r.ingredients.filter(s0).map((e) => ({
			text: e._raw,
			section: e.section ?? null
		}));
	}
	showUnmatched() {
		let e = this.renderRoot.querySelector(".line.unmatched");
		e?.scrollIntoView({
			behavior: "smooth",
			block: "center"
		}), e?.querySelector("itadaki-combo")?.focus({ preventScroll: !0 });
	}
	get newIngredientsUsed() {
		let e = new Set(this._r.ingredients.map((e) => e.ingredient_id));
		return this._new.filter((t) => e.has(t.id));
	}
	get newTagsUsed() {
		return this._newTags.filter((e) => this._r.tags.includes(e.id));
	}
	get suggestedTagsLeft() {
		return this._suggested;
	}
	get _allTags() {
		return [...this.tags || [], ...this._newTags];
	}
	_createTag(e) {
		let t = {
			id: di(e, new Set(this._allTags.map((e) => e.id)), "tag"),
			kind: "recipe",
			localized: { [this._r.language]: {
				name: e,
				plural: null,
				aliases: []
			} }
		};
		this._newTags = [...this._newTags, t], this._set("tags", [...this._r.tags, t.id]);
	}
	_useSuggestion(e) {
		this._suggested = this._suggested.filter((t) => t !== e);
		let t = ui(this._allTags, e);
		t ? this._r.tags.includes(t.id) || this._set("tags", [...this._r.tags, t.id]) : this._createTag(e);
	}
	_create(e, t) {
		let n = {
			id: di(t, new Set([...this.ingredients, ...this._new].map((e) => e.id))),
			localized: { [this._r.language]: {
				name: t,
				plural: null,
				aliases: []
			} },
			density: null
		};
		this._new = [...this._new, n], this._setItem("ingredients", e, "ingredient_id", n.id);
	}
	_replaceNew(e, t) {
		this._set("ingredients", this._r.ingredients.map((n) => n.ingredient_id === e ? {
			...n,
			ingredient_id: t
		} : n));
	}
	_rename(e, t, n) {
		this._new = this._new.map((r) => {
			if (r.id !== e) return r;
			let i = { ...r.localized };
			return n.trim() ? i[t] = {
				...i[t] || {
					plural: null,
					aliases: []
				},
				name: n.trim()
			} : delete i[t], {
				...r,
				localized: i
			};
		});
	}
	updated(e) {
		if (e.has("_r")) {
			let e = this._r.ingredients.filter(s0).length;
			e !== this._unmatchedCount && (this._unmatchedCount = e, this.dispatchEvent(new CustomEvent("unmatched-changed", { detail: { count: e } })));
		}
		this._sortables ??= /* @__PURE__ */ new WeakMap();
		for (let e of this.renderRoot.querySelectorAll(".items")) {
			if (this._sortables.has(e)) continue;
			let t;
			this._sortables.set(e, Q.create(e, {
				group: e.dataset.list,
				handle: ".handle",
				draggable: ".item",
				animation: 150,
				onStart: (e) => t = e.item.nextSibling,
				onEnd: (e) => {
					e.from.insertBefore(e.item, t);
					let n = e.from.dataset.list, r = Number(e.from.dataset.block), i = Number(e.to.dataset.block);
					(r !== i || e.oldDraggableIndex !== e.newDraggableIndex) && this._set(n, t0(this._r[n], r, e.oldDraggableIndex, i, e.newDraggableIndex));
				}
			}));
		}
	}
	async _upload(e) {
		let t = e.target.files[0];
		if (e.target.value = "", t) {
			this._uploading = !0, this._imageError = void 0;
			try {
				let { image_url: e } = await this.api.call("upload_image", { data: await eg(t) });
				this._set("image_url", e);
			} catch (e) {
				this._imageError = this.t.error(e);
			} finally {
				this._uploading = !1;
			}
		}
	}
	_photo() {
		let e = this.t, t = this._r.image_url, n = t && !t.startsWith("/api/itadaki/images/") ? t : "";
		return D`
      <label>${e("photo")}</label>
      ${t ? D`<img class="photo" src=${t} alt="" referrerpolicy="no-referrer" />` : O}
      <input id="file" type="file" accept="image/*" hidden @change=${this._upload} />
      <div class="row">
        <button class="btn quiet" ?disabled=${this._uploading} @click=${() => this.renderRoot.querySelector("#file").click()}>
          ${e(t ? "changePhoto" : "addPhoto")}</button>
        ${t ? D`<button class="btn danger" ?disabled=${this._uploading} @click=${() => this._set("image_url", null)}>${e("removePhoto")}</button>` : O}
      </div>
      <itadaki-text class="photo-link" type="url" .value=${n} placeholder=${e("photoLink")}
        @change=${(e) => (e.target.value.trim() || n) && this._set("image_url", e.target.value.trim() || null)}></itadaki-text>
      ${this._uploading ? D`<itadaki-busy></itadaki-busy>` : O}
      ${this._imageError ? D`<div class="error">${this._imageError}</div>` : O}
    `;
	}
	_languagePicker() {
		let e = this._r;
		return D`<label>${this.t("language")}</label>
      <select @change=${(e) => this._set("language", e.target.value)}>
        ${[.../* @__PURE__ */ new Set([e.language, ...this.languages])].map((t) => D`<option value=${t} ?selected=${t === e.language}>${this.t.langName(t)}</option>`)}
      </select>`;
	}
	_set(e, t) {
		this._r = {
			...this._r,
			[e]: t
		};
	}
	_setItem(e, t, n, r) {
		let i = this._r[e].map((e, i) => i === t ? {
			...e,
			[n]: r
		} : e);
		this._set(e, i);
	}
	_remove(e, t) {
		this._set(e, this._r[e].filter((e, n) => n !== t));
	}
	_blocks(e, t, n, r) {
		let i = this.t, a = this._r[e], o = (t) => D`<span class="tools">
      <button class="x" title="▲" @click=${() => this._set(e, e0(a, t, -1))}>▲</button>
      <button class="x" title="▼" @click=${() => this._set(e, e0(a, t, 1))}>▼</button>
      ${e === "steps" ? D`<button class="x" title=${i("makeHeading")} @click=${() => this._set(e, function(e, t) {
			let n = e[t].text.trim().replace(/[:：]$/, ""), r = e.filter((e, n) => n !== t), i = d1(r).find((e) => t >= e.start && t <= e.end);
			return i ? r.map((e, r) => r >= t && r <= i.end ? {
				...e,
				section: n
			} : e) : r;
		}(a, t))}>H</button>` : O}
      <button class="x del" title=${i("remove")} @click=${() => this._remove(e, t)}>×</button>
    </span>`, s = d1(a);
		return D`
      ${s.map((c, l) => D`<div class="block ${c.section ? "named" : ""}">
          <div class="row">
            <itadaki-text class="block-title" .value=${c.section || ""} placeholder=${i("sectionPlaceholder")}
              @change=${(t) => this._set(e, function(e, t, n) {
			let r = n.trim() || null;
			return e.map((e, n) => n >= t.start && n <= t.end ? {
				...e,
				section: r
			} : e);
		}(a, c, t.target.value))}></itadaki-text>
            ${e === "steps" && c.section ? D`<button class="x" title=${i("headingToStep")} @click=${() => this._set(e, function(e, t) {
			let n = d1(e).find((e) => e.end === t.start - 1), r = n ? n.section : null, i = {
				text: t.section,
				section: r
			}, a = e.map((e, n) => n >= t.start && n <= t.end ? {
				...e,
				section: r
			} : e);
			return a.splice(t.start, 0, i), a;
		}(a, c))}>↧</button>` : O}
          </div>
          <div class="items" data-list=${e} data-block=${l}>
            ${tc(a.slice(c.start, c.end + 1), (e) => e._key, (n, r) => D`${this._ghosts(e, c.start + r)}<div class="item">
                <span class="handle" title=${i("drag")}>⋮⋮</span>${t(n, c.start + r, o(c.start + r))}
              </div>`)}
            ${l === s.length - 1 ? this._ghosts(e, a.length) : O}
          </div>
          <button class="btn quiet" @click=${() => this._set(e, function(e, t, n) {
			let r = [...e];
			return r.splice(t.end + 1, 0, {
				...n,
				section: t.section
			}), r;
		}(a, c, a0(n())))}>+ ${r}</button>
        </div>`)}
      ${s.length ? O : this._ghosts(e, 0)}
      <button class="btn quiet" @click=${() => {
			let t = a.length ? prompt(i("newSection"))?.trim() : null;
			t !== void 0 && t !== "" && this._set(e, [...a, a0({
				...n(),
				section: t
			})]);
		}}>+ ${a.length ? i("addSection") : r}</button>
    `;
	}
	render() {
		let e = this.t, t = this._r, n = t.language, r = (e, t) => j(e, n).localeCompare(j(t, n)), i = [...this.ingredients].sort(r), a = [...this.ingredients, ...this._new].sort(r), o = [...this.units].sort((e, t) => j(e, n).localeCompare(j(t, n))), s = (e, n, r = "text") => D`<div>
      <label>${n}</label>
      ${r === "number" ? D`<input type="number" .value=${t[e] ?? ""} @input=${(t) => this._set(e, r0(t.target.value))} />` : D`<itadaki-text .value=${t[e] ?? ""} @input=${(t) => this._set(e, t.target.value)}></itadaki-text>`}
      ${this._fieldChange(e)}
    </div>`, c = or(n, ar(this.languages, n, this.uiLang)), l = [.../* @__PURE__ */ new Set([n, ...this.languages])], u = new Map(a.map((e) => [e.id, e])), d = this.newIngredientsUsed;
		return D`
      ${this._changesBar()}
      <div class="card about"><div class="split"><div>
        ${s("title", e("title"))}
        ${this.fixedLanguage ? O : this._languagePicker()}
        <label>${e("description")}</label>
        <textarea rows="2" .value=${t.description || ""} @input=${(e) => this._set("description", e.target.value)}></textarea>
        ${this._fieldChange("description")}
        <div class="grid2">
          <div class="wide">
            <label>${e("yield")}</label>
            <div class="yield">
              <input type="number" aria-label=${e("yieldAmount")} .value=${t.yield_quantity ?? ""}
                @input=${(e) => this._set("yield_quantity", r0(e.target.value))} />
              <select @change=${(e) => this._set("yield_unit_id", e.target.value || null)}>
                <option value="" ?selected=${!t.yield_unit_id}>${e("people")}</option>
                ${o.map((e) => D`<option value=${e.id} ?selected=${e.id === t.yield_unit_id}>${j(e, n)}</option>`)}
              </select>
            </div>
            ${this._fieldChange("yield")}
          </div>
          ${s("prep_minutes", e("prepMinutes"), "number")}
          ${s("cook_minutes", e("cookMinutes"), "number")}
          ${s("total_minutes", e("totalMinutes"), "number")}
        </div>
      </div><div>${this._photo()}</div></div></div>

      ${d.length ? D`<div class="card">
            <h2>${e("newIngredients")}</h2>
            <div class="muted">${e("newIngredientsExplain")}</div>
            <div class="names head">
              ${l.map((t) => D`<label>${e.langName(t)}${t === n ? D` · ${e("usedAs")}` : O}</label>`)}
              <label>${e("useExisting")}</label>
            </div>
            ${tc(d, (e) => e.id, (t) => D`<div class="names">
                ${l.map((e) => D`<itadaki-text .value=${t.localized[e]?.name || ""}
                    @change=${(n) => this._rename(t.id, e, n.target.value)}></itadaki-text>`)}
                <itadaki-combo .entries=${i} .hint=${c} noCreate placeholder=${e("ingredientSearch")}
                  @pick=${(e) => this._replaceNew(t.id, e.detail.id)}></itadaki-combo>
              </div>`)}
          </div>` : O}

      <div class="card">
        <h2>${e("ingredients")}</h2>
        <div class="line head">
          <span>${e("ingredient")}</span><span>${e("amount")}</span>
          <span>${e("unit")}</span><span>${e("lineNote")}</span><span></span>
        </div>
        ${this._blocks("ingredients", (t, r, i) => D`<div class="line ${s0(t) ? "unmatched" : ""}">
                ${t._raw ? D`<div class="raw muted">${t._raw}</div>` : O}
                <itadaki-combo .entries=${a} .hint=${c} value=${t.ingredient_id ?? ""}
                  .label=${u.has(t.ingredient_id) ? j(u.get(t.ingredient_id), n) : ""}
                  ?invalid=${!u.has(t.ingredient_id)} placeholder=${e("ingredientSearch")} createLabel=${e("create")}
                  @pick=${(e) => this._setItem("ingredients", r, "ingredient_id", e.detail.id)}
                  @create=${(e) => this._create(r, e.detail.name)}></itadaki-combo>
                <input type="number" step="any" .value=${n0(t.quantity) ?? ""} placeholder=${e("amount")}
                  @input=${(e) => this._setItem("ingredients", r, "quantity", r0(e.target.value))} />
                <select @change=${(e) => this._setItem("ingredients", r, "unit_id", e.target.value || null)}>
                  <option value="" ?selected=${!t.unit_id}>—</option>
                  ${o.map((e) => D`<option value=${e.id} ?selected=${e.id === t.unit_id}>${j(e, n)}</option>`)}
                </select>
                <itadaki-text .value=${t.note || ""} placeholder=${e("lineNote")}
                  @input=${(e) => this._setItem("ingredients", r, "note", ((e) => e && e.trim() ? e.trim() : null)(e.target.value))}></itadaki-text>
                ${i}
                ${this._itemChange("ingredients", r)}
              </div>`, () => ({
			ingredient_id: null,
			quantity: null,
			unit_id: null,
			note: null
		}), e("addLine"))}
      </div>

      <div class="card">
        <h2>${e("steps")}</h2>
        ${this._blocks("steps", (e, t, n) => D`<div class="step">
            <textarea rows="2" .value=${e.text} @input=${(e) => this._setItem("steps", t, "text", e.target.value)}></textarea>
            ${n}
            ${this._itemChange("steps", t)}
          </div>`, () => ({ text: "" }), e("addStep"))}
      </div>

      <div class="card">
        <label>${e("notes")}</label>
        <textarea rows="3" .value=${t.notes || ""} @input=${(e) => this._set("notes", e.target.value)}></textarea>
        ${this._fieldChange("notes")}
        <label>${e("tags")}</label>
        <itadaki-tags .entries=${this._allTags.sort(r)} .value=${t.tags} lang=${n} .hint=${c} .t=${e}
          placeholder=${e("tagSearch")} createLabel=${e("create")}
          @change=${(e) => this._set("tags", e.detail.value)} @create=${(e) => this._createTag(e.detail.name)}></itadaki-tags>
        ${this._suggested.length ? D`<div class="row suggested">
              <span class="muted">${e("pageTags")}</span>
              ${this._suggested.map((e) => D`<button class="chip" @click=${() => this._useSuggestion(e)}>+ ${e}</button>`)}
            </div>` : O}
      </div>
    `;
	}
};
customElements.define("itadaki-editor", c0);
// src/views/draft.js
var l0 = class extends k {
	static properties = {
		api: { attribute: !1 },
		t: { attribute: !1 },
		lang: {},
		languages: { attribute: !1 },
		ai: { type: Boolean },
		instructions: { attribute: !1 },
		draftId: {},
		_task: { state: !0 },
		_unmatched: { state: !0 },
		_entry: { state: !0 },
		_catalog: { state: !0 },
		_base: { state: !0 },
		_busy: { state: !0 },
		_error: { state: !0 }
	};
	static styles = [A, o`
      .head { margin-bottom: 16px; }
      .actions { margin: 16px 0; }
    `];
	connectedCallback() {
		super.connectedCallback(), this._unsubscribe = this.api.subscribeDrafts((e) => {
			e.draft_id === this.draftId && (e.status === "saved" ? M(this, {
				view: "recipe",
				id: e.recipe_id,
				replace: !0
			}) : this._load());
		});
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._unsubscribe?.then((e) => e());
	}
	updated(e) {
		e.has("draftId") && this._load();
	}
	async _load() {
		try {
			let e = await this.api.call("get_draft", { draft_id: this.draftId });
			if (e.status === "ready" && !this._catalog) {
				let [e, t, n] = await Promise.all([
					"ingredients",
					"units",
					"recipe_tags"
				].map((e) => ir(this.api, e)));
				this._catalog = {
					ingredients: e,
					units: t,
					tags: n
				};
			}
			this._base = await this._loadBase(e), this._entry = e, this._error = void 0;
		} catch (e) {
			this._error = this.t.error(e);
		}
	}
	async _loadBase(e) {
		let t = e.status === "ready" ? e.draft : null, n = t?.updates_id || t?.parent_id;
		if (n) return this.api.call("get_recipe", { recipe_id: n }).catch(() => void 0);
	}
	_edited() {
		let e = this.renderRoot.querySelector("itadaki-editor");
		return {
			...structuredClone(this._entry.draft),
			recipe: e.value,
			new_ingredients: e.newIngredientsUsed,
			new_tags: e.newTagsUsed,
			suggested_tags: e.suggestedTagsLeft,
			raw_lines: e.unmatchedLines
		};
	}
	async _save() {
		await this._act(async () => {
			let { recipe: e } = await this.api.call("save_draft", {
				draft_id: this.draftId,
				draft: this._edited()
			});
			M(this, {
				view: "recipe",
				id: e.id,
				replace: !0
			});
		});
	}
	async _runTask(e) {
		let { note: t } = e.detail, n = {
			draft_id: this.draftId,
			draft: this._edited()
		};
		this._task === "adapt" ? n.instruction = t : t && (n.note = t);
		let r = {
			adapt: "adapt_draft",
			structure: "structure_draft",
			tag: "tag_draft"
		}[this._task];
		await this._act(() => this.api.call(r, n)), this._task = void 0, await this._load();
	}
	async _discard() {
		await this._act(async () => {
			await this.api.call("discard_draft", { draft_id: this.draftId }), M(this, { view: "back" });
		});
	}
	async _act(e) {
		this._busy = !0, this._error = void 0;
		try {
			await e();
		} catch (e) {
			this._error = this.t.error(e);
		} finally {
			this._busy = !1;
		}
	}
	render() {
		return D`<itadaki-page .t=${this.t} header=${this._entry ? this.t.action(this._entry.action) : ""}>${this._actions()}${this._content()}</itadaki-page>`;
	}
	_content() {
		let e = this.t, t = this._entry;
		if (!t) return this._error ? D`<div class="error">${this._error}</div>` : D`<itadaki-busy></itadaki-busy>`;
		let n = t.draft, r = t.status === "ready";
		if (!n) return D`
        <div class="card head">
          <h2>${t.title}</h2>
          ${this._request(t)}
          ${t.status === "working" ? D`<itadaki-busy .text=${e("workingLeave")}></itadaki-busy>` : O}
          ${t.error ? D`<div class="error">${t.error}</div>` : O}
          ${t.status === "failed" ? D`<button class="btn quiet" @click=${this._discard}>${e("discard")}</button>` : O}
        </div>
      `;
		let i = n.recipe, a = {
			...i,
			ingredients: [...i.ingredients, ...n.raw_lines.map((e) => ({ section: e.section }))]
		}, o = [...t.lines || [], ...n.raw_lines.map((e) => ({ name: e.text }))];
		return r ? this._renderReview(n) : D`
      <div class="card head">
        <h2>${t.title}</h2>
        ${this._request(t)}
        ${t.status === "working" ? D`<itadaki-busy .text=${e("workingLeave")}></itadaki-busy>` : O}
        ${t.error ? D`<div class="error">${t.error}</div>` : O}
        ${t.status === "failed" ? D`<button class="btn quiet" @click=${this._discard}>${e("discard")}</button>` : O}
      </div>
      <itadaki-body .recipe=${a} .lines=${o} .t=${e}></itadaki-body>
    `;
	}
	_request(e) {
		let t = this.t, n = ra(t, e);
		return D`<div class="muted" style="margin-bottom:8px">${t.action(e.action)}${n ? D` · ${n}` : O}</div>`;
	}
	_reviewRecipe(e) {
		return this._reviewOf !== e && (this._reviewOf = e, this._review = {
			...e.recipe,
			ingredients: [...e.recipe.ingredients, ...e.raw_lines.map((e) => ({
				ingredient_id: null,
				quantity: null,
				unit_id: null,
				note: null,
				section: e.section,
				_raw: e.text
			}))]
		}), this._review;
	}
	_renderReview(e) {
		let t = this.t, n = this._reviewRecipe(e);
		return D`
      <div class="card head">
        <h2>${t("review")} · ${t.langName(n.language)}</h2>
        ${this._request(this._entry)}
        <div class="muted" style="font-size:0.8rem">
          ${t("tokens", {
			in: e.usage.prompt_tokens,
			out: e.usage.completion_tokens
		})}
        </div>
        ${this._entry.error ? D`<div class="error">${t("aiFailedKept", { error: this._entry.error })}</div>` : O}
      </div>

      ${this._unmatched && this._task !== "structure" ? this._matchCard() : O}
      ${this._task ? this._taskCard() : O}

      <itadaki-editor @unmatched-changed=${(e) => this._unmatched = e.detail.count} .api=${this.api} .languages=${this.languages} .recipe=${n} .t=${t} uiLang=${this.lang} .units=${this._catalog.units}
        .ingredients=${this._catalog.ingredients} .newIngredients=${e.new_ingredients}
        .tags=${this._catalog.tags} .newTags=${e.new_tags} .suggestedTags=${e.suggested_tags}
        ?fixedLanguage=${!!(e.updates_id || e.parent_id)} .base=${this._base}></itadaki-editor>

      <div class="row actions">
        <button class="btn" ?disabled=${this._busy} @click=${this._save}>${t("save")}</button>
        <button class="btn quiet" ?disabled=${this._busy} @click=${this._discard}>${t("discard")}</button>
      </div>
      ${this._busy ? D`<itadaki-busy></itadaki-busy>` : O}
      ${this._error ? D`<div class="error">${this._error}</div>` : O}
    `;
	}
	_matchCard() {
		let e = this.t, t = () => this.renderRoot.querySelector("itadaki-editor");
		return D`<div class="card actions">
      <h2>${e("matchTitle", { n: this._unmatched })}</h2>
      <div class="muted">${e("matchExplain")} ${e(this.ai ? "matchHowAi" : "matchHowHand")}</div>
      <div class="row" style="margin-top:12px">
        ${this.ai ? D`<button class="btn" ?disabled=${this._busy} @click=${() => this._task = "structure"}>${e("structureAi")}</button>` : O}
        <button class="btn quiet" @click=${() => t().showUnmatched()}>${e("matchByHand")}</button>
      </div>
    </div>`;
	}
	_actions() {
		let e = this.t, t = this._entry;
		if (!this.ai || t?.status !== "ready") return O;
		let n = (e) => () => this._task = this._task === e ? void 0 : e;
		return D`
      ${ni("tag", e("tagAi"), n("tag"), this._busy)}
      ${ni("adapt", e("adaptAi"), n("adapt"), this._busy)}
    `;
	}
	_taskCard() {
		let e = this.t, t = this._task === "adapt", n = {
			adapt: e("adaptAi"),
			structure: e("structureAi"),
			tag: e("tagAi")
		}[this._task], r = {
			structure: e("matchExplain"),
			tag: e("tagAiExplain")
		}[this._task];
		return D`<itadaki-ai-run class="actions" .t=${e} cancellable ?noteRequired=${t} ?disabled=${this._busy}
      heading=${n} .standing=${this.instructions[this._task]}
      @run=${this._runTask} @cancel=${() => this._task = void 0}>
      ${r ? D`<div class="muted">${r}</div>` : O}
    </itadaki-ai-run>`;
	}
};
customElements.define("itadaki-draft", l0);
// src/views/edit.js
var u0 = class extends k {
	static properties = {
		api: { attribute: !1 },
		t: { attribute: !1 },
		lang: {},
		languages: { attribute: !1 },
		recipeId: {},
		_data: { state: !0 },
		_busy: { state: !0 },
		_error: { state: !0 }
	};
	static styles = [A];
	willUpdate(e) {
		(e.has("recipeId") || !this.hasUpdated) && this._load();
	}
	_blank() {
		return {
			language: this.languages.includes(this.lang) ? this.lang : this.languages[0],
			title: "",
			description: "",
			yield_quantity: null,
			yield_unit_id: null,
			prep_minutes: null,
			cook_minutes: null,
			total_minutes: null,
			ingredients: [],
			steps: [],
			notes: "",
			tags: [],
			image_url: null,
			source_url: null
		};
	}
	async _load() {
		try {
			let [e, t, n, r] = await Promise.all([
				this.recipeId ? this.api.call("get_recipe", { recipe_id: this.recipeId }).then((e) => e.recipe) : this._blank(),
				ir(this.api, "ingredients"),
				ir(this.api, "units"),
				ir(this.api, "recipe_tags")
			]);
			this._data = {
				recipe: e,
				ingredients: t,
				units: n,
				tags: r
			};
		} catch (e) {
			this._error = this.t.error(e);
		}
	}
	async _save() {
		let e = this.renderRoot.querySelector("itadaki-editor"), t = {
			recipe: e.value,
			updates_id: this.recipeId,
			new_ingredients: e.newIngredientsUsed,
			new_tags: e.newTagsUsed
		};
		this._busy = !0, this._error = void 0;
		try {
			let { recipe: e } = await this.api.call("apply_draft", { draft: t });
			M(this, this.recipeId ? { view: "back" } : {
				view: "recipe",
				id: e.id,
				replace: !0
			});
		} catch (e) {
			this._error = this.t.error(e);
		} finally {
			this._busy = !1;
		}
	}
	render() {
		return D`<itadaki-page .t=${this.t} header=${this.t(this.recipeId ? "edit" : "newRecipe")}>${this._content()}</itadaki-page>`;
	}
	_content() {
		let e = this.t;
		return this._data ? D`
      <itadaki-editor .api=${this.api} .languages=${this.languages} .recipe=${this._data.recipe} uiLang=${this.lang} .ingredients=${this._data.ingredients}
        .units=${this._data.units} .tags=${this._data.tags} .t=${e} ?fixedLanguage=${!!this.recipeId}></itadaki-editor>
      <div class="row" style="margin:16px 0">
        <button class="btn" ?disabled=${this._busy} @click=${this._save}>${e("save")}</button>
        <button class="btn quiet" ?disabled=${this._busy}
          @click=${() => M(this, { view: "back" })}>
          ${e("cancel")}</button>
      </div>
      ${this._busy ? D`<itadaki-busy></itadaki-busy>` : O}
      ${this._error ? D`<div class="error">${this._error}</div>` : O}
    ` : this._error ? D`<div class="error">${this._error}</div>` : D`<itadaki-busy></itadaki-busy>`;
	}
};
customElements.define("itadaki-edit", u0);
// src/views/entry.js
var d0 = [
	"mass",
	"volume",
	"count",
	"other"
], ev = [
	"metric",
	"us",
	"imperial",
	"japanese"
], tv = (e) => e === "" || e == null ? null : Number(e), nv = class extends k {
	static properties = {
		api: { attribute: !1 },
		t: { attribute: !1 },
		lang: {},
		languages: { attribute: !1 },
		kind: {},
		entry: { attribute: !1 },
		entries: { attribute: !1 },
		usedBy: { attribute: !1 },
		tags: { attribute: !1 },
		_e: { state: !0 },
		_busy: { state: !0 },
		_error: { state: !0 }
	};
	static styles = [A, o`
      :host { display: block; padding: 8px 0 16px; container-type: inline-size; }
      .lang { margin-bottom: 12px; }
      .lang-name { font-weight: 600; margin-top: 8px; }
      .fields { display: grid; gap: 0 12px; grid-template-columns: 1fr; }
      @container (min-width: 560px) {
        .fields { grid-template-columns: 1fr 1fr 2fr; }
        .fields.single { grid-template-columns: 1fr 2fr; }
      }
      .grid2 { display: grid; gap: 12px; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); }
      .actions { margin-top: 16px; }
      .merge { margin-top: 16px; max-width: 420px; }
    `];
	willUpdate(e) {
		if (e.has("entry")) {
			let e = structuredClone(this.entry) || {
				localized: {},
				density: null,
				tags: [],
				dimension: "other",
				factor: null,
				systems: []
			}, t = [.../* @__PURE__ */ new Set([...this.languages, ...Object.keys(e.localized)])];
			e.localized = Object.fromEntries(t.map((t) => {
				let n = e.localized[t];
				return [t, {
					name: n?.name || "",
					plural: n?.plural || "",
					aliases: (n?.aliases || []).join(", ")
				}];
			})), this._e = e;
		}
	}
	get _isUnit() {
		return this.kind === "units";
	}
	get _catalog() {
		return rr[this.kind];
	}
	_hasPlural(e) {
		return !this._catalog.tagKind && ((e) => !lr.has(e.split("-")[0]))(e);
	}
	async _createTag(e) {
		try {
			let { tag: t } = await this.api.call("upsert_tag", { tag: {
				kind: "ingredient",
				localized: { [this.lang]: {
					name: e,
					aliases: []
				} }
			} });
			this.dispatchEvent(new CustomEvent("tag-created", { detail: t })), this._set("tags", [...this._e.tags, t.id]);
		} catch (e) {
			this._error = this.t.error(e);
		}
	}
	_set(e, t) {
		this._e = {
			...this._e,
			[e]: t
		};
	}
	_setName(e, t, n) {
		this._set("localized", {
			...this._e.localized,
			[e]: {
				...this._e.localized[e],
				[t]: n
			}
		});
	}
	_payload() {
		let e = this._e, t = Object.fromEntries(Object.entries(e.localized).map(([e, t]) => [e, t.name.trim() ? {
			name: t.name.trim(),
			plural: this._hasPlural(e) && t.plural.trim() || null,
			aliases: t.aliases.split(/[,、]/).map((e) => e.trim()).filter(Boolean)
		} : null])), n = Object.values(t).find(Boolean)?.name ?? "", { tagKind: r } = this._catalog, i = this.entry?.id ?? (r ? void 0 : di(n, new Set(this.entries.map((e) => e.id))));
		if (r) return {
			id: i,
			localized: t,
			kind: r
		};
		if (!this._isUnit) return {
			id: i,
			localized: t,
			density: tv(e.density),
			tags: e.tags
		};
		let a = e.dimension;
		return {
			id: i,
			localized: t,
			dimension: a,
			factor: a === "other" ? null : tv(e.factor),
			systems: e.systems
		};
	}
	async _act(e) {
		this._busy = !0, this._error = void 0;
		try {
			await e(), this.dispatchEvent(new CustomEvent("changed"));
		} catch (e) {
			this._error = this.t.error(e);
		} finally {
			this._busy = !1;
		}
	}
	_save() {
		let [e, t] = this._catalog.upsert;
		this._act(() => this.api.call(e, { [t]: this._payload() }));
	}
	_delete() {
		let e = j(this.entry, this.lang), t = this.usedBy?.length ? this.t("confirmDeleteTag", {
			name: e,
			n: this.usedBy.length
		}) : this.t("confirmDeleteEntry", { name: e });
		if (!confirm(t)) return;
		let [n, r] = this._catalog.remove;
		this._act(() => this.api.call(n, { [r]: this.entry.id }));
	}
	_merge(e) {
		let t = this.entries.find((t) => t.id === e), n = {
			from: j(this.entry, this.lang),
			to: j(t, this.lang)
		};
		confirm(this.t("confirmMerge", n)) && this._act(() => this.api.call(this._catalog.merge, {
			source_id: this.entry.id,
			target_id: e
		}));
	}
	render() {
		let e = this.t, t = this._e, n = this.usedBy || [], { tagKind: r } = this._catalog, i = this.entry && (r || !n.length);
		return D`
      ${Object.entries(t.localized).map(([t, n]) => {
			let r = (e, r) => D`<div>
          <label>${r}</label>
          <itadaki-text .value=${n[e]} @input=${(n) => this._setName(t, e, n.target.value)}></itadaki-text>
        </div>`;
			return D`<div class="lang">
          <div class="lang-name">${e.langName(t)}</div>
          <div class="fields ${this._hasPlural(t) ? "" : "single"}">
            ${r("name", e("name"))}
            ${this._hasPlural(t) ? r("plural", e("plural")) : O}
            ${r("aliases", e("aliases"))}
          </div>
        </div>`;
		})}

      ${r ? O : this._measures(t)}

      ${n.length ? D`<label>${e(r === "ingredient" ? "usedByIngredients" : "usedBy", { n: n.length })}</label>
            <div class="row">
              ${n.map((e) => e.title ? D`<button class="chip" @click=${() => M(this, {
			view: "recipe",
			id: e.id
		})}>${e.title}</button>` : D`<span class="chip">${j(e, this.lang)}</span>`)}
            </div>` : O}

      <div class="row actions">
        <button class="btn" ?disabled=${this._busy} @click=${this._save}>${e("save")}</button>
        <button class="btn quiet" ?disabled=${this._busy} @click=${() => this.dispatchEvent(new CustomEvent("cancel"))}>${e("cancel")}</button>
        ${i ? D`<button class="btn danger" ?disabled=${this._busy} @click=${this._delete}>${e("delete")}</button>` : O}
      </div>

      ${this.entry ? D`<div class="merge">
            <label>${e("mergeInto")}</label>
            <itadaki-combo noCreate .entries=${this.entries.filter((e) => e.id !== this.entry.id)}
              .hint=${or(this.lang, ar(this.languages, this.lang))} placeholder=${e("catalogSearch")}
              @pick=${(e) => this._merge(e.detail.id)}></itadaki-combo>
            <div class="muted" style="font-size:0.85rem;margin-top:6px">${e("mergeHint")}</div>
          </div>` : O}
      ${this._busy ? D`<itadaki-busy></itadaki-busy>` : O}
      ${this._error ? D`<div class="error">${this._error}</div>` : O}
    `;
	}
	_measures(e) {
		let t = this.t;
		return D`
      <div class="grid2">
        ${this._isUnit ? D`<div>
                <label>${t("dimension")}</label>
                <select @change=${(e) => this._set("dimension", e.target.value)}>
                  ${d0.map((n) => D`<option value=${n} ?selected=${n === e.dimension}>${t(`dim_${n}`)}</option>`)}
                </select>
              </div>
              ${e.dimension === "other" ? O : D`<div>
                    <label>${t("factor", { base: sr[e.dimension] ?? t("items") })}</label>
                    <input type="number" step="any" .value=${e.factor ?? ""} @input=${(e) => this._set("factor", e.target.value)} />
                  </div>`}` : D`<div>
              <label>${t("density")}</label>
              <input type="number" step="any" .value=${e.density ?? ""} @input=${(e) => this._set("density", e.target.value)} />
            </div>`}
      </div>
      ${this._isUnit ? D`<label>${t("systems")}</label>
            <div class="row">
              ${ev.map((n) => D`<button class="chip ${e.systems.includes(n) ? "active" : ""}"
                  @click=${() => this._set("systems", e.systems.includes(n) ? e.systems.filter((e) => e !== n) : [...e.systems, n])}>
                  ${t(`sys_${n}`)}</button>`)}
            </div>` : O}
      ${this.kind === "ingredients" ? D`<label>${t("tags")}</label>
            <itadaki-tags .entries=${this.tags || []} .value=${e.tags} lang=${this.lang} .t=${t}
              placeholder=${t("tagSearch")} createLabel=${t("create")}
              @change=${(e) => this._set("tags", e.detail.value)} @create=${(e) => this._createTag(e.detail.name)}></itadaki-tags>` : O}
    `;
	}
};
customElements.define("itadaki-entry", nv);
// src/views/catalog.js
var rv = class extends k {
	static properties = {
		api: { attribute: !1 },
		t: { attribute: !1 },
		lang: {},
		languages: { attribute: !1 },
		kind: {},
		_entries: { state: !0 },
		_usage: { state: !0 },
		_query: { state: !0 },
		_tags: { state: !0 },
		_tagFilter: { state: !0 },
		_open: { state: !0 },
		_error: { state: !0 }
	};
	static styles = [A, o`
      .tools { display: flex; gap: 12px; margin-bottom: 20px; }
      .tools itadaki-text { flex: 1; }
      .card { padding: 0; overflow-x: auto; container-type: inline-size; }
      table { width: 100%; border-collapse: collapse; }
      th { text-align: left; font-weight: 600; font-size: 0.8rem; color: var(--it-muted); white-space: nowrap; }
      th, td { padding: 10px 12px; vertical-align: top; }
      th:first-child, td:first-child { padding-left: 20px; }
      tbody tr { border-top: var(--it-row-rule); }
      tr.entry { cursor: pointer; }
      tr.entry:hover, tr.entry.open { background: var(--it-soft); }
      tr.form { border-top: none; }
      tr.form td { padding: 0 0 8px; }
      /* The table may scroll sideways; its form stays within the visible width. */
      .pinned { position: sticky; left: 20px; width: calc(100cqw - 40px); }
      .name { font-weight: 600; }
      .aliases { color: var(--it-muted); font-size: 0.9rem; min-width: 120px; }
      .num { white-space: nowrap; }
      .tag-filter { margin: -8px 0 20px; max-width: 480px; }
    `];
	connectedCallback() {
		super.connectedCallback(), this._query = "";
	}
	willUpdate(e) {
		e.has("kind") && (this._entries = void 0, this._tags = [], this._tagFilter = [], this._open = void 0, this._load());
	}
	get _isIngredient() {
		return this.kind === "ingredients";
	}
	async _load() {
		try {
			let [e, t, n] = await Promise.all([
				ir(this.api, this.kind),
				this.api.call("catalog_usage"),
				this._isIngredient ? ir(this.api, "ingredient_tags") : []
			]);
			this._entries = e.sort(cr(this.lang)), this._usage = t[this.kind], this._tags = n.sort(cr(this.lang)), this._error = void 0;
		} catch (e) {
			this._error = this.t.error(e);
		}
	}
	_changed() {
		this._open = void 0, this._load();
	}
	_toggle(e) {
		this._open = this._open === e ? void 0 : e;
	}
	_form(e) {
		return D`<itadaki-entry .api=${this.api} .t=${this.t} lang=${this.lang} .languages=${this.languages} kind=${this.kind} .entry=${e}
      .entries=${this._entries} .usedBy=${e ? this._usage[e.id] : []} .tags=${this._tags}
      @tag-created=${(e) => this._tags = [...this._tags, e.detail].sort(cr(this.lang))}
      @changed=${this._changed} @cancel=${() => this._open = void 0}></itadaki-entry>`;
	}
	_columns() {
		let e = this.t;
		if (this._isIngredient) {
			let t = new Map(this._tags.map((e) => [e.id, e])), n = (e) => e.tags.map((e) => t.has(e) ? j(t.get(e), this.lang) : e).join(", ");
			return {
				heads: [e("density"), e("tags")],
				cells: (e) => [e.density ?? "", n(e)]
			};
		}
		return this.kind === "units" ? {
			heads: [
				e("dimension"),
				e("size"),
				e("systems")
			],
			cells: (t) => [
				e(`dim_${t.dimension}`),
				t.factor == null ? "" : `${t.factor} ${sr[t.dimension] ?? e("items")}`,
				t.systems.map((t) => e(`sys_${t}`)).join(", ")
			]
		} : {
			heads: [],
			cells: () => []
		};
	}
	render() {
		return D`<itadaki-page .t=${this.t} header=${this.t(this.kind)}>${this._content()}</itadaki-page>`;
	}
	_content() {
		let e = this.t, t = li((this._entries || []).filter((e) => this._tagFilter.every((t) => e.tags.includes(t))), this._query, 1e400), n = this.languages.includes(this.lang) ? [this.lang, ...this.languages.filter((e) => e !== this.lang)] : this.languages, r = this._columns(), i = n.length * 2 + r.heads.length + 1;
		return D`
      <div class="tools">
        <itadaki-text .value=${this._query} placeholder=${e("catalogSearch")} @input=${(e) => this._query = e.target.value}></itadaki-text>
        <button class="btn" @click=${() => this._toggle("new")}>+ ${e("newEntry")}</button>
      </div>
      ${this._isIngredient && this._tags.length ? D`<itadaki-tags class="tag-filter" .entries=${this._tags} .value=${this._tagFilter} lang=${this.lang} .t=${e}
            placeholder=${e("tagFilter")} @change=${(e) => this._tagFilter = e.detail.value}></itadaki-tags>` : O}
      ${this._error ? D`<div class="error">${this._error}</div>` : O}
      ${this._open === "new" ? D`<div class="card" style="margin-bottom:16px;padding:20px">${this._form(null)}</div>` : O}
      ${this._entries ? D`<div class="card">
            <table>
              <thead>
                <tr>
                  ${n.map((t) => D`<th>${e.langName(t)}</th><th>${e("otherNames")}</th>`)}
                  ${r.heads.map((e) => D`<th>${e}</th>`)}
                  <th>${e(this.kind === "ingredient_tags" ? "ingredients" : "recipes")}</th>
                </tr>
              </thead>
              <tbody>
                ${t.map((t) => D`
                    <tr class="entry ${this._open === t.id ? "open" : ""}" @click=${() => this._toggle(t.id)}>
                      ${n.map((e) => {
			let n = t.localized[e];
			return D`<td>
                            <span class="name">${n?.name ?? ""}</span>
                            ${n?.plural ? D`<span class="muted"> · ${n.plural}</span>` : O}
                          </td>
                          <td class="aliases">${(n?.aliases || []).join(", ")}</td>`;
		})}
                      ${r.cells(t).map((e) => D`<td class="num">${e}</td>`)}
                      <td class="num">${this._usage[t.id]?.length || D`<span class="muted">${e("unused")}</span>`}</td>
                    </tr>
                    ${this._open === t.id ? D`<tr class="form"><td colspan=${i}><div class="pinned">${this._form(t)}</div></td></tr>` : O}
                  `)}
              </tbody>
            </table>
          </div>` : O}
    `;
	}
};
customElements.define("itadaki-catalog", rv);
// src/views/manage.js
var iv = [
	[{
		target: {
			view: "catalog",
			id: "ingredients"
		},
		key: "ingredients",
		icon: "list"
	}, {
		target: {
			view: "catalog",
			id: "units"
		},
		key: "units",
		icon: "ruler"
	}],
	[{
		target: {
			view: "catalog",
			id: "recipe_tags"
		},
		key: "recipe_tags",
		icon: "tag"
	}, {
		target: {
			view: "catalog",
			id: "ingredient_tags"
		},
		key: "ingredient_tags",
		icon: "tag"
	}],
	[
		{
			target: { view: "languages" },
			key: "languages",
			icon: "translate"
		},
		{
			target: { view: "ai" },
			key: "ai",
			icon: "adapt"
		},
		{
			target: { view: "shopping" },
			key: "shoppingList",
			icon: "cart"
		},
		{
			target: { view: "storage" },
			key: "storage",
			icon: "database"
		}
	]
], av = class extends k {
	static properties = { t: { attribute: !1 } };
	static styles = [A, o`
      .card { max-width: 640px; margin: 0 auto; padding: 8px 0; }
      .item {
        display: flex; align-items: center; gap: 16px; width: 100%; padding: 12px 16px;
        background: none; border: none; font: inherit; color: inherit; text-align: left; cursor: pointer;
      }
      .item:hover { background: var(--it-soft); }
      .badge { display: flex; padding: 8px; border-radius: 50%; background: var(--it-soft); color: var(--it-accent); }
      .badge svg, .chevron svg { width: 24px; height: 24px; fill: currentColor; }
      .name { flex: 1; min-width: 0; font-weight: 500; }
      hr { border: none; border-top: 1px solid var(--it-divider); margin: 8px 0; }
      .chevron { display: flex; color: var(--it-muted); }
    `];
	render() {
		let e = this.t;
		return D`
      <itadaki-page .t=${e} header=${e("manage")}>
        <div class="card">
          ${iv.map((t, n) => D`${n ? D`<hr />` : O}${t.map((t) => D`<button class="item" @click=${() => M(this, t.target)}>
                <span class="badge">${N(t.icon)}</span>
                <span class="name">${e(t.key)}</span>
                <span class="chevron">${N("chevron")}</span>
              </button>`)}`)}
        </div>
      </itadaki-page>
    `;
	}
};
customElements.define("itadaki-manage", av);
// src/views/languages.js
var ov = class extends k {
	static properties = {
		api: { attribute: !1 },
		t: { attribute: !1 },
		languages: { attribute: !1 },
		_code: { state: !0 },
		_busy: { state: !0 },
		_error: { state: !0 }
	};
	static styles = [A, o`
      .card { max-width: 640px; margin: 0 auto; }
      .lang { display: flex; align-items: center; gap: 12px; padding: 4px 0; border-bottom: var(--it-row-rule); }
      .lang .name { flex: 1; }
      .lang .icon { padding: 8px; }
      .add { margin-top: 16px; flex-wrap: nowrap; }
      .add itadaki-text { flex: 1; }
    `];
	constructor() {
		super(), this._code = "";
	}
	async _save(e) {
		this._busy = !0, this._error = void 0;
		try {
			let t = await this.api.call("update_settings", { languages: e });
			this._code = "", this.dispatchEvent(new CustomEvent("settings-changed", {
				detail: { languages: t.languages },
				bubbles: !0,
				composed: !0
			}));
		} catch (e) {
			this._error = this.t.error(e);
		} finally {
			this._busy = !1;
		}
	}
	render() {
		let e = this.t, t = this._code.trim().toLowerCase();
		return D`
      <itadaki-page .t=${e} header=${e("languages")}>
        <div class="card">
          <div class="muted" style="margin-bottom:12px">${e("languagesHint")}</div>
          ${this.languages.map((t) => D`<div class="lang">
              <span class="name">${e.langName(t)}</span>
              <span class="muted">${t}</span>
              <button class="icon" ?disabled=${this._busy || this.languages.length === 1} aria-label=${e("remove")} title=${e("remove")}
                @click=${() => this._save(this.languages.filter((e) => e !== t))}>${N("close")}</button>
            </div>`)}
          <div class="row add">
            <itadaki-text .value=${this._code} placeholder=${e("languageCode")} @input=${(e) => this._code = e.target.value}></itadaki-text>
            <button class="btn" ?disabled=${this._busy || !t || this.languages.includes(t)}
              @click=${() => this._save([...this.languages, t])}>${e("add")}</button>
          </div>
          ${t ? D`<div class="muted" style="margin-top:6px">${e.langName(t)}</div>` : O}
          ${this._error ? D`<div class="error">${this._error}</div>` : O}
        </div>
      </itadaki-page>
    `;
	}
};
customElements.define("itadaki-languages", ov);
// src/views/ai.js
var sv = [
	"extract",
	"structure",
	"translate",
	"adapt",
	"tag"
], cv = [
	"schema",
	"json",
	"off"
], lv = class extends k {
	static properties = {
		api: { attribute: !1 },
		t: { attribute: !1 },
		_s: { state: !0 },
		_instructions: { state: !0 },
		_key: { state: !0 },
		_extra: { state: !0 },
		_busy: { state: !0 },
		_error: { state: !0 },
		_saved: { state: !0 }
	};
	static styles = [A, o`
      .card { max-width: 640px; margin: 0 auto; }
      .status { margin: 12px 0 4px; font-weight: 500; }
      details { margin-top: 16px; }
      summary { cursor: pointer; color: var(--it-muted); }
      details textarea { font-family: monospace; font-size: 0.85rem; }
      .section { margin-top: 24px; }
      .hint { font-size: 0.8rem; margin-top: 4px; word-break: break-all; }
      .actions { margin-top: 20px; }
    `];
	connectedCallback() {
		super.connectedCallback(), this._load();
	}
	async _load() {
		try {
			let [e, t] = await Promise.all([this.api.call("get_ai_settings"), this.api.call("get_settings")]);
			this._instructions = t.instructions, this._show(e);
		} catch (e) {
			this._error = this.t.error(e);
		}
	}
	_show(e) {
		this._s = e, this._key = "", this._extra = Object.keys(e.extra_body).length ? JSON.stringify(e.extra_body, null, 2) : "";
	}
	_set(e, t) {
		this._saved = !1, this._s = {
			...this._s,
			[e]: t
		};
	}
	async _save() {
		let e;
		try {
			if (typeof (e = this._extra.trim() ? JSON.parse(this._extra) : {}) != "object" || Array.isArray(e) || e === null) throw Error();
		} catch {
			this._error = this.t("invalidJson");
			return;
		}
		let t = this._s, n = {
			base_url: t.base_url,
			model: t.model,
			models: t.models,
			structured_output: t.structured_output,
			extra_body: e,
			...this._key.trim() ? { api_key: this._key.trim() } : {}
		};
		this._busy = !0, this._error = void 0;
		try {
			let [e, t] = await Promise.all([this.api.call("update_ai_settings", n), this.api.call("update_settings", { instructions: this._instructions })]);
			this._show(e), this._instructions = t.instructions, this._saved = !0;
			let r = {
				ai: e.enabled,
				instructions: t.instructions
			};
			this.dispatchEvent(new CustomEvent("settings-changed", {
				detail: r,
				bubbles: !0,
				composed: !0
			}));
		} catch (e) {
			this._error = this.t.error(e);
		} finally {
			this._busy = !1;
		}
	}
	render() {
		let e = this.t;
		return D`<itadaki-page .t=${e} header=${e("ai")}>${this._s ? this._form() : this._error ? D`<div class="error">${this._error}</div>` : D`<itadaki-busy></itadaki-busy>`}</itadaki-page>`;
	}
	_form() {
		let e = this.t, t = this._s, n = (e, n, r = "text") => D`<label>${n}</label>
      <itadaki-text type=${r} .value=${t[e]} @input=${(t) => this._set(e, t.target.value)}></itadaki-text>`;
		return D`
      <div class="card">
        <div class="muted">${e("aiHint")}</div>
        <div class="status">${t.enabled ? e("aiOn") : e("aiOff")}</div>
        ${n("base_url", e("apiUrl"), "url")}
        <label>${e("apiKey")}</label>
        <itadaki-text type="password" .value=${this._key} @input=${(e) => (this._key = e.target.value, this._saved = !1)}></itadaki-text>
        ${t.api_key_set ? D`<div class="muted hint">${e("apiKeySet")}</div>` : O}
        ${n("model", e("model"))}

        <h2 class="section">${e("standing")}</h2>
        <div class="muted" style="font-size:0.85rem">${e("standingHint")}</div>
        ${sv.map((t) => D`<label>${e("instructionsFor", { action: e(`task_${t}`) })}</label>
            <textarea rows="2" .value=${this._instructions[t] || ""}
              @input=${(e) => (this._instructions = {
			...this._instructions,
			[t]: e.target.value
		}, this._saved = !1)}></textarea>`)}

        <details>
          <summary>${e("advanced")}</summary>
          <label>${e("jsonMode")}</label>
          <select @change=${(e) => this._set("structured_output", e.target.value)}>
            ${cv.map((n) => D`<option value=${n} ?selected=${n === t.structured_output}>${e(`json_${n}`)}</option>`)}
          </select>
          <label>${e("extraBody")}</label>
          <textarea rows="3" .value=${this._extra} @input=${(e) => (this._extra = e.target.value, this._saved = !1)}></textarea>
          <div class="muted hint">${e("extraBodyHint")}</div>
          ${sv.map((n) => D`<label>${e("modelFor", { action: e(`task_${n}`) })}</label>
              <itadaki-text .value=${t.models[n] || ""} placeholder=${e("modelDefault")}
                @input=${(e) => this._set("models", {
			...t.models,
			[n]: e.target.value.trim()
		})}></itadaki-text>`)}
        </details>

        <div class="row actions">
          <button class="btn" ?disabled=${this._busy} @click=${this._save}>${e("save")}</button>
          ${this._saved ? D`<span class="muted">${e("saved")}</span>` : O}
        </div>
        ${this._busy ? D`<itadaki-busy></itadaki-busy>` : O}
        ${this._error ? D`<div class="error">${this._error}</div>` : O}
      </div>
    `;
	}
};
customElements.define("itadaki-ai", lv);
// src/views/shopping-settings.js
var uv = class extends k {
	static properties = {
		api: { attribute: !1 },
		t: { attribute: !1 },
		_s: { state: !0 },
		_busy: { state: !0 },
		_error: { state: !0 },
		_saved: { state: !0 }
	};
	static styles = [A, o`
      .card { max-width: 640px; margin: 0 auto; }
    `];
	async connectedCallback() {
		super.connectedCallback();
		try {
			this._s = await this.api.call("get_shopping_settings");
		} catch (e) {
			this._error = this.t.error(e);
		}
	}
	async _save(e) {
		this._busy = !0, this._error = void 0, this._saved = !1;
		try {
			this._s = await this.api.call("update_shopping_settings", { list: e }), this._saved = !0;
		} catch (e) {
			this._error = this.t.error(e);
		} finally {
			this._busy = !1;
		}
	}
	render() {
		let e = this.t, t = this._s;
		return D`
      <itadaki-page .t=${e} header=${e("shoppingList")}>
        <div class="card">
          <div class="muted">${e("shoppingHint")}</div>
          ${t ? t.lists.length ? D`<label>${e("defaultList")}</label>
                  <select ?disabled=${this._busy} @change=${(e) => this._save(e.target.value)}>
                    ${t.lists.map((e) => D`<option value=${e.entity_id} ?selected=${e.entity_id === t.list}>${e.name}</option>`)}
                  </select>` : D`<div class="error">${e("noTodoLists")}</div>` : this._error ? O : D`<itadaki-busy></itadaki-busy>`}
          ${this._saved ? D`<div class="muted" style="margin-top:8px">${e("saved")}</div>` : O}
          ${this._error ? D`<div class="error">${this._error}</div>` : O}
        </div>
      </itadaki-page>
    `;
	}
};
customElements.define("itadaki-shopping-settings", uv);
// src/views/storage.js
var dv = [
	"recipes",
	"drafts",
	"ingredients",
	"units",
	"tags"
], ey = [
	"stored",
	"linked",
	"none"
], ty = class extends k {
	static properties = {
		api: { attribute: !1 },
		t: { attribute: !1 },
		lang: {},
		_usage: { state: !0 },
		_busy: { state: !0 },
		_result: { state: !0 },
		_error: { state: !0 }
	};
	static styles = [A, o`
      .card { max-width: 640px; margin: 0 auto 16px; }
      .line { display: flex; justify-content: space-between; gap: 16px; padding: 10px 0; border-bottom: var(--it-row-rule); }
      .line:last-of-type { border-bottom: none; }
      .value { font-variant-numeric: tabular-nums; white-space: nowrap; }
      .actions { margin-top: 12px; }
      .hint { margin-top: 8px; font-size: 0.9rem; }
    `];
	connectedCallback() {
		super.connectedCallback(), this._load();
	}
	async _load() {
		try {
			this._usage = await this.api.call("storage_usage");
		} catch (e) {
			this._error = this.t.error(e);
		}
	}
	async _storePhotos() {
		let e = this.t;
		this._busy = !0, this._result = this._error = void 0;
		try {
			let { stored: t, failed: n } = await this.api.call("store_linked_photos");
			this._result = [e("storedPhotosN", { n: t }), n.length ? e("photosFailed", { titles: n.join(", ") }) : ""], await this._load();
		} catch (t) {
			this._error = e.error(t);
		} finally {
			this._busy = !1;
		}
	}
	_size(e) {
		let [t, n] = e >= 1e6 ? [e / 1e6, "megabyte"] : [e / 1e3, "kilobyte"];
		return new Intl.NumberFormat(this.lang, {
			style: "unit",
			unit: n,
			maximumFractionDigits: 1
		}).format(t);
	}
	_line(e, t) {
		return D`<div class="line"><span>${e}</span><span class="value muted">${t}</span></div>`;
	}
	render() {
		let e = this.t, t = this._usage;
		return D`<itadaki-page .t=${e} header=${e("storage")}>
      ${this._error ? D`<div class="card error">${this._error}</div>` : O}
      ${t ? this._content(t) : this._error ? O : D`<itadaki-busy></itadaki-busy>`}
    </itadaki-page>`;
	}
	_content(e) {
		let t = this.t, n = (e) => t("countBytes", {
			n: e.count,
			size: this._size(e.bytes)
		}), r = e.recipe_photos.linked;
		return D`
      <div class="card">
        <h2>${t("library")}</h2>
        ${this._line(t("database"), this._size(e.database_bytes))}
        ${dv.map((n) => this._line(t(n), e[n]))}
        ${this._line(t("photos"), n(e.images))}
        ${this._line(t("thumbnails"), n(e.thumbnails))}
      </div>
      <div class="card">
        <h2>${t("recipePhotos")}</h2>
        ${ey.map((n) => this._line(t(`photo_${n}`), e.recipe_photos[n]))}
        <div class="muted hint">${t("linkedPhotosHint")}</div>
        <div class="row actions">
          <button class="btn quiet" ?disabled=${this._busy || !r} @click=${this._storePhotos}>${t("storePhotos")}</button>
        </div>
        ${this._busy ? D`<itadaki-busy></itadaki-busy>` : O}
        ${this._result ? this._result.filter(Boolean).map((e) => D`<p>${e}</p>`) : O}
      </div>
    `;
	}
};
customElements.define("itadaki-storage", ty);
// src/main.js
var ny = /* @__PURE__ */ new Set([
	"manage",
	"languages",
	"catalog",
	"ai",
	"shopping",
	"storage"
]), ry = class extends k {
	static properties = {
		hass: { attribute: !1 },
		narrow: { type: Boolean },
		route: { attribute: !1 },
		_settings: { state: !0 },
		_error: { state: !0 }
	};
	static styles = [A, o`
      :host { display: block; min-height: 100vh; background: var(--primary-background-color, #f2f2f7); }
    `];
	constructor() {
		super(), this.api = (
		// src/transport.js
		function(e) {
			return {
				async call(t, n = {}) {
					try {
						return (await e().callWS({
							type: "call_service",
							domain: "itadaki",
							service: t,
							service_data: n,
							return_response: !0
						})).response;
					} catch (e) {
						let t = (e?.message || String(e)).replace(/^Validation error: /, ""), n = e?.translation_domain === "itadaki";
						throw Object.assign(Error(t), n ? {
							key: e.translation_key,
							params: e.translation_placeholders
						} : {});
					}
				},
				subscribeDrafts(t) {
					return e().connection.subscribeMessage(t, { type: "itadaki/subscribe_drafts" });
				}
			};
		})(() => this.hass);
	}
	willUpdate() {
		this.hass && !this._loading && (this._loading = Promise.all([this.api.call("get_settings"), this.api.call("get_ai_settings")]).then(([e, t]) => this._settings = {
			languages: e.languages,
			instructions: e.instructions,
			ai: t.enabled
		}).catch((e) => this._error = e));
	}
	get _prefix() {
		return this.route?.prefix ?? "/itadaki";
	}
	_navigate(e) {
		let { view: t, replace: n } = e.detail;
		t === "back" ? function(e) {
			(history.state?.itadakiDepth ?? 0) > 0 ? history.back() : ei(e, { view: "list" }, !0);
		}(this._prefix) : ei(this._prefix, e.detail, n);
	}
	render() {
		if (!this.hass) return O;
		let e = function(e) {
			let t = (e?.locale?.language || e?.language || "en").split("-")[0];
			return nr[t] ? t : "en";
		}(this.hass), t = function(e) {
			let t = nr[e], n = (e, t = {}) => String(e).replace(/\{(\w+)\}/g, (e, n) => t[n] ?? ""), r = (e, r) => n(t[e] ?? nr.en[e] ?? e, r), i = new Intl.DisplayNames([e], { type: "language" });
			return r.langName = (e) => {
				try {
					return i.of(e);
				} catch {
					return e.toUpperCase();
				}
			}, r.status = (e) => t.status[e] || e, r.action = (e) => t.action[e] || e, r.error = (e) => t.errors[e?.key] ? n(t.errors[e.key], e.params) : e?.message || String(e), r;
		}(e);
		return D`
      <div @navigate=${this._navigate} @settings-changed=${(e) => this._settings = {
			...this._settings,
			...e.detail
		}}>
        ${this._settings ? this._screen(dr(this.route?.path, location.search), t, e) : D`<itadaki-page .t=${t} home ?narrow=${this.narrow}>
              ${this._error ? D`<div class="error">${t.error(this._error)}</div>` : O}
            </itadaki-page>`}
      </div>
    `;
	}
	_screen(e, t, n) {
		let { languages: r, instructions: i, ai: a } = this._settings, o = !!this.hass.user?.is_admin;
		switch (!o && ny.has(e.view) && (e = { view: "list" }), e.view) {
			case "recipe": return D`<itadaki-recipe .api=${this.api} .t=${t} lang=${n} .languages=${r} ?ai=${a} .instructions=${i} .recipeId=${e.id}></itadaki-recipe>`;
			case "add": return D`<itadaki-import .api=${this.api} .t=${t} .url=${e.url ?? ""} ?ai=${a} .instructions=${i}></itadaki-import>`;
			case "new":
			case "edit": return D`<itadaki-edit .api=${this.api} .t=${t} lang=${n} .languages=${r} .recipeId=${e.id}></itadaki-edit>`;
			case "draft": return D`<itadaki-draft .api=${this.api} .t=${t} lang=${n} .languages=${r} ?ai=${a} .instructions=${i} .draftId=${e.id}></itadaki-draft>`;
			case "manage": return D`<itadaki-manage .t=${t}></itadaki-manage>`;
			case "storage": return D`<itadaki-storage .api=${this.api} .t=${t} lang=${n}></itadaki-storage>`;
			case "languages": return D`<itadaki-languages .api=${this.api} .t=${t} .languages=${r}></itadaki-languages>`;
			case "ai": return D`<itadaki-ai .api=${this.api} .t=${t}></itadaki-ai>`;
			case "shopping": return D`<itadaki-shopping-settings .api=${this.api} .t=${t}></itadaki-shopping-settings>`;
			case "catalog": return D`<itadaki-catalog .api=${this.api} .t=${t} lang=${n} .languages=${r} kind=${e.id}></itadaki-catalog>`;
			default: return D`<itadaki-list .api=${this.api} .t=${t} lang=${n} ?narrow=${this.narrow} ?admin=${o}
        ?ai=${a} .languages=${r} .instructions=${i}></itadaki-list>`;
		}
	}
};
customElements.define("itadaki-panel", ry);
