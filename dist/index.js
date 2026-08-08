import { $ as e, A as t, B as n, Ct as r, D as i, F as a, G as o, H as s, I as c, J as l, K as u, L as d, M as f, N as p, O as m, P as h, Q as g, R as _, St as v, U as y, V as b, W as x, X as S, Y as C, Z as w, _t as T, at as E, bt as D, ct as O, d as k, dt as A, et as j, ft as M, gt as N, ht as P, it as ee, j as te, k as ne, lt as re, m as ie, mt as ae, nt as oe, pt as F, q as se, rt as ce, st as le, t as ue, tt as de, ut as fe, vt as pe, wt as I, xt as L, yt as me, z as he } from "./starfield-bake-registry-vyY9O_D4.js";
import * as R from "three";
import * as ge from "three/tsl";
import { Fn as _e, If as ve, Loop as ye, acos as be, cameraPosition as xe, cameraProjectionMatrixInverse as Se, cameraWorldMatrix as Ce, clamp as we, cos as Te, dFdx as Ee, dFdy as De, dot as Oe, exp as z, float as B, int as ke, length as Ae, log2 as je, max as V, min as Me, mix as Ne, modelViewProjection as Pe, normalize as Fe, positionGeometry as Ie, positionWorld as Le, pow as Re, screenUV as ze, select as Be, sin as Ve, smoothstep as He, sqrt as Ue, struct as We, sub as Ge, texture as Ke, time as qe, uniform as H, vec2 as U, vec3 as Je, vec4 as Ye, wgslFn as W } from "three/tsl";
import * as G from "three/webgpu";
import { Color as Xe, NodeMaterial as Ze, Vector3 as Qe } from "three/webgpu";
//#region src/image-placement-transform.ts
var $e = [
	0,
	1,
	0
], et = [
	0,
	0,
	-1
], tt = [
	1,
	0,
	0
], nt = [
	0,
	1,
	0
], rt = 89.9;
function it(e, t, n) {
	return Math.min(n, Math.max(t, e));
}
function at(e) {
	return e * Math.PI / 180;
}
function ot(e) {
	return e * 180 / Math.PI;
}
function st(e) {
	return ((e + 180) % 360 + 360) % 360 - 180;
}
function ct(e) {
	return (Math.round(e) % 360 + 360) % 360;
}
function lt(e, t) {
	return e[0] * t[0] + e[1] * t[1] + e[2] * t[2];
}
function ut(e, t) {
	return [
		e[0] - t[0],
		e[1] - t[1],
		e[2] - t[2]
	];
}
function dt(e, t) {
	return [
		e[0] * t,
		e[1] * t,
		e[2] * t
	];
}
function ft(e, t) {
	return [
		e[0] + t[0],
		e[1] + t[1],
		e[2] + t[2]
	];
}
function pt(e, t) {
	return [
		e[1] * t[2] - e[2] * t[1],
		e[2] * t[0] - e[0] * t[2],
		e[0] * t[1] - e[1] * t[0]
	];
}
function K(e, t = et) {
	if (Array.isArray(e) && e.length === 3 && e.every((e) => typeof e == "number" && Number.isFinite(e))) {
		let t = Math.hypot(e[0], e[1], e[2]);
		if (t > 1e-6) return [
			e[0] / t,
			e[1] / t,
			e[2] / t
		];
	}
	return t;
}
function mt(e, t, n) {
	let r = at(n), i = Math.cos(r), a = Math.sin(r), o = K(t);
	return K(ft(ft(dt(e, i), dt(pt(o, e), a)), dt(o, lt(o, e) * (1 - i))), e);
}
function ht(e, t = $e, n = 0) {
	let r = K(e), i = ut(K(t, $e), dt(r, lt(K(t, $e), r)));
	if (Math.hypot(i[0], i[1], i[2]) < 1e-6) {
		let e = Math.abs(r[1]) > .98 ? [
			0,
			0,
			1
		] : $e;
		i = ut(e, dt(r, lt(e, r)));
	}
	return i = K(i, nt), {
		tangentX: mt(K(pt(r, i), tt), r, n),
		tangentY: mt(i, r, n)
	};
}
function gt({ angularHeight: e, angularWidth: t, baseAngularHeight: n, baseAngularWidth: r, centerDirection: i, rotation: a = 0, upDirection: o = $e }) {
	let s = K(i), c = ct(a), { tangentX: l, tangentY: u } = ht(s, o, c), d = Math.max(1e-4, e), f = Math.max(1e-4, t);
	return {
		angularHeight: d,
		angularWidth: f,
		baseAngularHeight: Math.max(1e-4, n ?? d),
		baseAngularWidth: Math.max(1e-4, r ?? f),
		centerDirection: s,
		projection: "angular-decal",
		rotation: c,
		tangentX: l,
		tangentY: u
	};
}
function _t(e) {
	let t = e, n = K(t?.centerDirection ?? t?.normal ?? t?.center, et), r = Array.isArray(t?.center) ? Math.max(1e-4, Math.hypot(t.center[0], t.center[1], t.center[2])) : 1, i = typeof t?.angularWidth == "number" ? t.angularWidth : 2 * Math.atan(Math.max(1e-4, t?.width ?? .4) / (2 * r)), a = typeof t?.angularHeight == "number" ? t.angularHeight : 2 * Math.atan(Math.max(1e-4, t?.height ?? .3) / (2 * r));
	return gt({
		angularHeight: a,
		angularWidth: i,
		baseAngularHeight: typeof t?.baseAngularHeight == "number" ? t.baseAngularHeight : a,
		baseAngularWidth: typeof t?.baseAngularWidth == "number" ? t.baseAngularWidth : i,
		centerDirection: n,
		rotation: typeof t?.rotation == "number" ? t.rotation : 0
	});
}
function vt(e) {
	let t = K(e.centerDirection);
	return {
		x: st(ot(Math.atan2(t[0], -t[2]))),
		y: ot(Math.asin(it(t[1], -1, 1)))
	};
}
function yt(e) {
	let t = at(e.x), n = at(it(e.y, -89.9, rt)), r = Math.cos(n);
	return K([
		Math.sin(t) * r,
		Math.sin(n),
		-Math.cos(t) * r
	]);
}
function bt(e, t, n) {
	let r = _t(e);
	return gt({
		angularHeight: r.angularHeight,
		angularWidth: r.angularWidth,
		baseAngularHeight: r.baseAngularHeight,
		baseAngularWidth: r.baseAngularWidth,
		centerDirection: yt(t),
		rotation: r.rotation,
		upDirection: n?.upDirection
	});
}
function xt(e) {
	let t = _t(e);
	return {
		x: t.angularWidth / t.baseAngularWidth,
		y: t.angularHeight / t.baseAngularHeight
	};
}
function St(e, t) {
	let n = _t(e);
	return {
		...n,
		angularHeight: Math.max(1e-4, n.baseAngularHeight * Math.max(1e-4, t.y)),
		angularWidth: Math.max(1e-4, n.baseAngularWidth * Math.max(1e-4, t.x))
	};
}
function Ct(e) {
	return _t(e).rotation;
}
function wt(e, t) {
	let n = _t(e);
	return gt({
		angularHeight: n.angularHeight,
		angularWidth: n.angularWidth,
		baseAngularHeight: n.baseAngularHeight,
		baseAngularWidth: n.baseAngularWidth,
		centerDirection: n.centerDirection,
		rotation: t
	});
}
function Tt(e, t) {
	let n = _t(t), r = K(e), i = lt(r, n.centerDirection);
	if (i <= 0) return null;
	let a = lt(r, n.tangentX) / i, o = lt(r, n.tangentY) / i, s = Math.tan(n.angularWidth / 2), c = Math.tan(n.angularHeight / 2);
	return s <= 0 || c <= 0 || a < -s || a > s || o < -c || o > c ? null : {
		u: a / (2 * s) + .5,
		v: .5 - o / (2 * c)
	};
}
//#endregion
//#region src/layer-addons/builtins/moon/params.ts
var Et = 128, Dt = 2048, Ot = 2 * Math.atan(1 / 4), kt = {
	realistic: 1,
	cartoon: 1
};
function At(e = [
	0,
	0,
	-1
]) {
	return {
		placement: gt({
			angularHeight: Ot,
			angularWidth: Ot,
			centerDirection: K(e)
		}),
		resolutionMode: "auto",
		photometryModel: "hapke-wac-643",
		lightLayerId: null,
		phase: .5,
		sunTilt: .12,
		bodyRotation: 0,
		bodyTilt: 0,
		craterFreq: 7,
		craterDepth: .012,
		maria: .42,
		mariaDepth: .004,
		regolith: .5,
		rays: 1,
		exposure: kt.realistic,
		shadowSoftness: 0,
		style: "realistic",
		cartoonLightIntensity: 1,
		cartoonFill: 0,
		cartoonNightStrength: .3,
		cartoonCraters: 44,
		cartoonCraterSize: .13,
		cartoonWobble: .34,
		cartoonRelief: .42,
		cartoonForm: .5,
		cartoonSunLean: .35,
		cartoonOutline: .12,
		cartoonSoftness: .1,
		cartoonShadowSize: 0,
		cartoonEdgeGlow: 0,
		cartoonCrop: !1,
		baseColor: "#d3dde3",
		mareColor: "#a6b8c2",
		nightColor: "#1b2740"
	};
}
function jt(e) {
	return {
		...e,
		placement: _t(e.placement)
	};
}
function Mt(e) {
	let t = At(e?.placement?.centerDirection), n = e ?? {}, r = {
		...t,
		...n
	};
	return jt({
		placement: _t(r.placement),
		resolutionMode: r.resolutionMode,
		photometryModel: "hapke-wac-643",
		lightLayerId: typeof r.lightLayerId == "string" ? r.lightLayerId : null,
		...r.resolvedLightDirection ? { resolvedLightDirection: K(r.resolvedLightDirection) } : {},
		phase: r.phase,
		sunTilt: r.sunTilt,
		bodyRotation: r.bodyRotation,
		bodyTilt: r.bodyTilt,
		craterFreq: r.craterFreq,
		craterDepth: r.craterDepth,
		maria: r.maria,
		mariaDepth: r.mariaDepth,
		regolith: r.regolith,
		rays: r.rays,
		exposure: r.exposure,
		shadowSoftness: Math.min(Math.max(r.shadowSoftness, 0), 1),
		style: r.style,
		cartoonLightIntensity: n.cartoonLightIntensity ?? n.lightIntensity ?? t.cartoonLightIntensity,
		cartoonFill: n.cartoonFill ?? n.ambient ?? t.cartoonFill,
		cartoonNightStrength: n.cartoonNightStrength ?? (typeof n.earthshine == "number" ? n.earthshine * 6 : t.cartoonNightStrength),
		cartoonCraters: r.cartoonCraters,
		cartoonCraterSize: r.cartoonCraterSize,
		cartoonWobble: r.cartoonWobble,
		cartoonRelief: r.cartoonRelief,
		cartoonForm: r.cartoonForm,
		cartoonSunLean: r.cartoonSunLean,
		cartoonOutline: r.cartoonOutline,
		cartoonSoftness: r.cartoonSoftness,
		cartoonShadowSize: r.cartoonShadowSize,
		cartoonEdgeGlow: r.cartoonEdgeGlow,
		cartoonCrop: r.cartoonCrop,
		baseColor: r.baseColor,
		mareColor: r.mareColor,
		nightColor: r.nightColor
	});
}
//#endregion
//#region src/manifest.ts
var Nt = { type: "box" };
function Pt(e) {
	let t = Math.hypot(e[0], e[1], e[2]);
	return !Number.isFinite(t) || t <= 1e-8 ? [
		0,
		1,
		0
	] : [
		e[0] / t,
		e[1] / t,
		e[2] / t
	];
}
function Ft(e) {
	let t = /* @__PURE__ */ new Map(), n = (e) => {
		e.forEach((e) => {
			e.type === "group" ? n(e.children) : t.set(e.id, e);
		});
	};
	return n(e), t;
}
function It(e) {
	let t = Ft(e.nodes), n = (e, n) => {
		let r = (e) => {
			let { resolvedLightDirection: t, ...n } = e;
			return n;
		};
		if (!e.lightLayerId) return r(e);
		if (e.lightLayerId === n) return {
			...r(e),
			lightLayerId: null
		};
		let i = t.get(e.lightLayerId);
		if (!i) return {
			...r(e),
			lightLayerId: null
		};
		let a = L(i.type);
		if (!a) return e;
		let o = a.getLightSource?.(i.params) ?? null;
		return o ? {
			...r(e),
			resolvedLightDirection: Pt(o.direction)
		} : {
			...r(e),
			lightLayerId: null
		};
	}, r = (e) => e.map((e) => e.type === "group" ? {
		...e,
		children: r(e.children)
	} : e.type === "moon" ? {
		...e,
		params: n(e.params, e.id)
	} : e);
	return {
		...e,
		nodes: r(e.nodes)
	};
}
function Lt(e) {
	let t = Ft(e.nodes), n = (e, n) => {
		let r = (e) => {
			let { resolvedOccluderAngularRadius: t, resolvedOccluderDirection: n, ...r } = e;
			return r;
		};
		if (!e.occluderLayerId) return r(e);
		if (e.occluderLayerId === n) return {
			...r(e),
			occluderLayerId: null
		};
		let i = t.get(e.occluderLayerId);
		if (!i) return {
			...r(e),
			occluderLayerId: null
		};
		let a = L(i.type);
		if (!a) return e;
		let o = a.getLightSource?.(i.params) ?? null;
		return o ? {
			...r(e),
			resolvedOccluderAngularRadius: o.angularRadius ?? 0,
			resolvedOccluderDirection: Pt(o.direction)
		} : {
			...r(e),
			occluderLayerId: null
		};
	}, r = (e) => e.map((e) => e.type === "group" ? {
		...e,
		children: r(e.children)
	} : e.type === "sun" ? {
		...e,
		params: n(e.params, e.id)
	} : e);
	return {
		...e,
		nodes: r(e.nodes)
	};
}
function Rt(e) {
	return zt(Lt(It(e)));
}
function zt(e) {
	let t = Ft(e.nodes), n = (e) => {
		let { resolvedAngularRadius: t, resolvedIntensityScale: n, resolvedSourceDisc: r, ...i } = e;
		return i;
	}, r = (e) => {
		let r = (t) => ({
			...n(e),
			direction: Pt(e.direction),
			directionLayerId: t
		});
		if (!e.directionLayerId) return r(null);
		let i = t.get(e.directionLayerId);
		if (!i) return r(null);
		let a = L(i.type);
		if (!a) return {
			...e,
			direction: Pt(e.direction)
		};
		let o = a.getLightSource?.(i.params) ?? null;
		return o ? {
			...n(e),
			direction: Pt(o.direction),
			directionLayerId: e.directionLayerId,
			...o.intensityScale === void 0 ? {} : { resolvedIntensityScale: o.intensityScale },
			...o.angularRadius ? { resolvedAngularRadius: o.angularRadius } : {},
			...o.rendersOwnDisc ? { resolvedSourceDisc: !0 } : {}
		} : r(null);
	}, i = (e) => e.map((e) => e.type === "group" ? {
		...e,
		children: i(e.children)
	} : e.type === "moon" ? {
		...e,
		params: Mt(e.params)
	} : e.type === "clouds" ? {
		...e,
		params: {
			...e.params,
			moon: r(e.params.moon),
			sun: r(e.params.sun)
		}
	} : e);
	return {
		...e,
		nodes: i(e.nodes)
	};
}
function Bt(e) {
	return e.version === 2 ? Rt({
		...e,
		geometry: e.geometry ?? Nt
	}) : Rt({
		composition: e.composition,
		geometry: Nt,
		nodes: e.layers.map((e) => ({ ...e })),
		version: 2
	});
}
//#endregion
//#region src/skybox/geometry.ts
function Vt(e) {
	return e ?? Nt;
}
function Ht(e = Nt) {
	return Vt(e).type === "sphere" ? new R.SphereGeometry(1, 64, 32) : new R.BoxGeometry(1, 1, 1);
}
function Ut(e = 1, t = 25, n = 25) {
	let r = [], i = (t, n) => {
		r.push(e * Math.sin(n) * Math.cos(t), e * Math.cos(n), e * Math.sin(n) * Math.sin(t));
	};
	for (let e = 0; e < t; e += 1) {
		let r = e / t * Math.PI * 2;
		for (let e = 0; e < n; e += 1) {
			let t = e / n * Math.PI, a = (e + 1) / n * Math.PI;
			i(r, t), i(r, a);
		}
	}
	for (let e = 1; e < n; e += 1) {
		let r = e / n * Math.PI;
		for (let e = 0; e < t; e += 1) {
			let n = e / t * Math.PI * 2, a = (e + 1) / t * Math.PI * 2;
			i(n, r), i(a, r);
		}
	}
	return new R.BufferGeometry().setAttribute("position", new R.Float32BufferAttribute(r, 3));
}
function Wt(e = Nt) {
	if (Vt(e).type === "sphere") return Ut();
	let t = new R.BoxGeometry(1, 1, 1), n = new R.EdgesGeometry(t);
	return t.dispose(), n;
}
//#endregion
//#region src/layer-addons/shader-codegen.ts
function q(e) {
	return Number.isFinite(e) ? e.toFixed(8) : "0.0";
}
function Gt(e) {
	return `vec3<f32>(${q(e)})`;
}
function Kt(e, t, n) {
	return `var ${e}: ${t} = ${n};`;
}
function qt(e, t, n) {
	return `select(${n}, ${t}, ${e})`;
}
function Jt() {
	return "effectColor = vec4<f32>(0.0, 0.0, 0.0, 0.0);";
}
//#endregion
//#region src/layer-addons/builtins/clouds/mipped-texture.ts
function Yt(e, t, n, r) {
	let i = new G.DataTexture(e, t, n);
	return i.format = G.RedFormat, i.type = G.UnsignedByteType, i.wrapS = r, i.wrapT = r, i.minFilter = G.LinearMipmapLinearFilter, i.magFilter = G.LinearFilter, i.generateMipmaps = !0, i.unpackAlignment = 1, i.needsUpdate = !0, i;
}
//#endregion
//#region src/layer-addons/builtins/clouds/cloud-field.ts
var Xt = {
	size: 512,
	tiles: 6,
	octaves: 5,
	persistence: .5,
	seed: 11
};
function Zt(e, t) {
	return Math.max(1, Math.floor(Math.log2(e / (4 * t))) + 1);
}
function Qt(e) {
	let t = new Uint8Array(512), n = new Uint8Array(256);
	for (let e = 0; e < 256; e += 1) n[e] = e;
	let r = e | 0, i = () => {
		r = r + 1831565813 | 0;
		let e = Math.imul(r ^ r >>> 15, 1 | r);
		return e = e + Math.imul(e ^ e >>> 7, 61 | e) ^ e, ((e ^ e >>> 14) >>> 0) / 4294967296;
	};
	for (let e = 255; e > 0; --e) {
		let t = Math.floor(i() * (e + 1)), r = n[e];
		n[e] = n[t], n[t] = r;
	}
	for (let e = 0; e < 512; e += 1) t[e] = n[e & 255];
	return t;
}
var $t = [
	1,
	-1,
	1,
	-1,
	1,
	-1,
	0,
	0
], en = [
	1,
	1,
	-1,
	-1,
	0,
	0,
	1,
	-1
], tn = (e) => e * e * e * (e * (e * 6 - 15) + 10), nn = (e, t, n) => e + (t - e) * n;
function rn(e, t, n, r) {
	let i = Math.floor(t), a = Math.floor(n), o = t - i, s = n - a, c = (e) => (e % r + r) % r, l = c(i), u = c(i + 1), d = c(a), f = c(a + 1), p = (t, n, r, i) => {
		let a = e[e[t & 255] + n & 255] & 7;
		return $t[a] * r + en[a] * i;
	}, m = tn(o), h = tn(s);
	return nn(nn(p(l, d, o, s), p(u, d, o - 1, s), m), nn(p(l, f, o, s - 1), p(u, f, o - 1, s - 1), m), h);
}
function an(e) {
	let { size: t, tiles: n, persistence: r, seed: i } = e, a = Math.min(e.octaves, Zt(t, n)), o = Qt(i), s = new Float32Array(t * t), c = Infinity, l = -Infinity, u = 0;
	for (let e = 0; e < t; e += 1) {
		let i = e / t;
		for (let e = 0; e < t; e += 1) {
			let d = e / t, f = n, p = 1, m = 0, h = 0;
			for (let e = 0; e < a; e += 1) m += rn(o, d * f, i * f, f) * p, h += p, f *= 2, p *= r;
			let g = m / h;
			g < c && (c = g), g > l && (l = g), s[u] = g, u += 1;
		}
	}
	let d = l - c || 1, f = new Uint8Array(t * t);
	for (let e = 0; e < s.length; e += 1) f[e] = Math.round((s[e] - c) / d * 255);
	return Yt(f, t, t, G.RepeatWrapping);
}
//#endregion
//#region src/layer-addons/builtins/clouds/custom-sky-model.ts
var on = _e(([e]) => B(.75).mul(B(1).add(e.mul(e)))), sn = _e(([e, t]) => {
	let n = e.mul(e);
	return B(1.5).mul(B(1).sub(n).div(B(2).add(n))).mul(B(1).add(t.mul(t))).div(Re(V(B(1).add(n).sub(B(2).mul(e).mul(t)), 1e-4), 1.5));
});
function cn(e) {
	return {
		direction: H(new Qe(0, 1, 0)),
		intensity: H(e.intensity),
		tint: H(new Xe(e.tint)),
		showDisc: H(+!!e.showDisc),
		angularRadius: H(0)
	};
}
function ln(e) {
	return {
		enabled: H(1),
		altitude: H(e.altitude),
		featureSize: H(e.featureSize),
		speed: H(e.speed),
		morphBlend: H(e.morphBlend),
		morphScale: H(e.morphScale),
		morphSpeed: H(e.morphSpeed),
		coverage: H(e.coverage),
		density: H(e.density),
		phaseG: H(e.phaseG),
		seed: H(e.seed)
	};
}
var un = We({
	debugColor: "vec3",
	radiance: "vec3",
	transmission: "vec3"
}, "CustomSkySample");
function dn(e, t = {}) {
	let n = {
		kr: H(.0025),
		km: H(.001),
		sun: cn({
			intensity: 20,
			tint: "#ffffff",
			showDisc: !0
		}),
		moon: cn({
			intensity: .2,
			tint: "#fff2e0",
			showDisc: !0
		}),
		mieDirectionalG: H(-.99),
		wavelength: H(new Qe(.65, .57, .475)),
		eyeHeight: H(.001),
		mistDensity: H(.04),
		mistHeight: H(.003),
		samples: H(ke(5)),
		exposure: H(2),
		up: H(new Qe(0, 1, 0)),
		cloudLow: ln({
			altitude: .015,
			featureSize: .05,
			speed: 1e-4,
			morphBlend: .45,
			morphScale: 1.7,
			morphSpeed: -12e-5,
			coverage: .55,
			density: .7,
			phaseG: .7,
			seed: 0
		}),
		cloudHigh: ln({
			altitude: .045,
			featureSize: .09,
			speed: 9e-5,
			morphBlend: .35,
			morphScale: 1.6,
			morphSpeed: -6e-5,
			coverage: .5,
			density: .45,
			phaseG: .7,
			seed: 41.3
		}),
		fieldSize: H(512),
		debugLayers: H(0)
	}, r = [n.sun, n.moon], i = 10.25, a = 4 * Math.PI, o = .08, s = 1.9, c = Math.cos(s), l = Math.sin(s), u = Ke(e), d = _e(([e]) => {
		let t = B(1).sub(e), n = B(-.00287).add(t.mul(B(.459).add(t.mul(B(3.83).add(t.mul(B(-6.8).add(t.mul(5.25))))))));
		return B(.25).mul(z(Me(n, 12)));
	}), f = _e(() => {
		let e = Pe;
		return e.z.assign(e.w), e;
	})(), p = _e(() => {
		let e = Je(1).div(Re(n.wavelength, Je(4))), f = e.mul(n.kr.mul(a)).add(n.km.mul(a)), p = Fe(t.direction ?? Le.sub(xe)), m = t.time ?? qe, h = B(10).add(n.eyeHeight), g = n.up.mul(h), _ = Je(p.x, V(p.y, 0), p.z), v = _.div(V(Ae(_), 1e-4)), y = B(2).mul(Oe(g, v)), b = Oe(g, g).sub(i * i), x = B(.5).mul(y.negate().add(Ue(V(y.mul(y).sub(b.mul(4)), 0)))), S = z(B(16).mul(B(10).sub(h))), C = Oe(v, g).div(h), w = S.mul(d(C));
		function T(e) {
			let t = Fe(e.direction), r = e.tint.mul(e.intensity), i = Oe(p, t), a = i.negate(), o = e.angularRadius, s = Te(V(be(we(i, -1, 1)).sub(o), 0)), c = Be(o.greaterThan(0), s, i), l = c.negate(), u = Oe(t, n.up), m = B(1).div(t.y.abs().add(.15)), h = U(t.x, t.z).mul(m), g = m, _ = z(f.mul(S.mul(d(u))).negate()), v = V(V(_.r, _.g), _.b);
			return {
				light: e,
				dir: t,
				irradiance: r,
				cosTheta: i,
				phaseCos: a,
				cosThetaEff: c,
				phaseCosEff: l,
				cosZenith: u,
				slope: h,
				pathLength: g,
				groundTransmit: _,
				relevant: e.intensity.mul(v).greaterThan(1e-4),
				frontColor: Je(0).toVar()
			};
		}
		let E = r.map(T), D = B(n.samples), O = x.div(D), k = O.mul(4), A = v.mul(O), j = g.add(A.mul(.5)).toVar();
		ye({
			start: ke(0),
			end: n.samples
		}, () => {
			let e = V(Ae(j), 1e-4), t = z(B(16).mul(B(10).sub(e))), n = d(Oe(v, j).div(e));
			for (let r of E) {
				let i = Oe(r.dir, j).div(e), a = w.add(t.mul(d(i).sub(n))), o = z(f.mul(V(a, 0)).negate());
				r.frontColor.addAssign(o.mul(t.mul(k)));
			}
			j.addAssign(A);
		});
		let M = Je(0).toVar(), N = Je(0).toVar();
		for (let t of E) {
			let r = t.frontColor.mul(e.mul(n.kr)).mul(t.irradiance), i = t.frontColor.mul(n.km).mul(t.irradiance), a = on(t.phaseCos).mul(r);
			N.addAssign(a), M.addAssign(a.add(sn(n.mieDirectionalG, t.phaseCosEff).mul(i)));
		}
		let P = z(f.mul(S.mul(d(Oe(p, g).div(h)))).negate()), ee = E.reduce((e, t) => e.add(t.irradiance.mul(He(.9999566769464484, .9999766769464484, t.cosTheta).mul(t.light.showDisc))), Je(0)).mul(P).mul(He(B(-.0093), B(0), p.y));
		function te(e, t, n, r, i) {
			let a = u.sample(e).level(n).r, o = u.sample(t).level(r).r;
			return {
				a,
				b: o,
				level: Ne(a, o, i.blend).mul(i.norm).add(i.bias)
			};
		}
		function ne(e, t, n, r, i, a, o) {
			let { a: s, b: c, level: l } = te(e, t, n, r, a), d = U(s.sub(.5), c.sub(.5)).mul(1), f = u.sample(e.mul(5).add(.37).add(d)).level(i).r, p = V(l.sub(Ge(1, o.coverage)), 0), m = o.density.mul(10), h = z(p.mul(m).negate());
			return V(p.sub(f.mul(.12).mul(h)), 0).mul(m);
		}
		function re(e, t, n, r, i, a) {
			let { level: o } = te(e, t, n.add(2), r.add(2), i);
			return V(o.sub(Ge(1, a)), 0);
		}
		function ie(e) {
			return je(V(V(Ae(Ee(e)), Ae(De(e))).mul(n.fieldSize), 1e-6));
		}
		function ae(e) {
			let t = V(B(10).add(e), h.add(1e-4)), n = B(2).mul(Oe(g, p)), r = Oe(g, g).sub(t.mul(t)), i = B(.5).mul(n.negate().add(Ue(V(n.mul(n).sub(r.mul(4)), 0))));
			return {
				worldXZ: g.add(p.mul(i)).xz,
				t: i,
				shellRadius: t
			};
		}
		function oe(e, t, n, r, i) {
			let a = Te(t), o = Ve(t);
			return U(e.x.mul(a).sub(e.y.mul(o)), e.x.mul(o).add(e.y.mul(a))).add(m.mul(n)).div(r).add(i);
		}
		function F(e, t) {
			return {
				uvA: oe(e, t.seed, t.speed, t.featureSize, t.seed),
				uvB: oe(e, t.seed.add(s), t.morphSpeed, t.featureSize.mul(t.morphScale), t.seed.add(17.31))
			};
		}
		function se(e) {
			let { worldXZ: t, t: n, shellRadius: r } = ae(e.altitude), { uvA: i, uvB: a } = F(t, e), o = e.morphBlend, s = B(1).div(Ue(Ge(1, o).mul(Ge(1, o)).add(o.mul(o)))), c = {
				blend: o,
				norm: s,
				bias: B(.5).mul(Ge(1, s))
			}, l = z(B(16).mul(B(10).sub(r))), u = Oe(g, p).add(n).div(r), m = V(w.sub(l.mul(d(u))), 0), h = z(f.mul(m).negate()), _ = ie(i), v = ie(a);
			return {
				worldXZ: t,
				uvA: i,
				uvB: a,
				lodA: V(_, 0),
				lodB: V(v, 0),
				lodDetail: V(_.add(Math.log2(7)), 0),
				morph: c,
				shellDensity: l,
				airTransmit: h
			};
		}
		function ce(e, t, n, r) {
			let { worldXZ: i, uvA: a, uvB: s, lodA: u, lodB: p, lodDetail: m, morph: h, shellDensity: g, airTransmit: _ } = t, v = ne(a, s, u, p, m, h, e), y = Ge(1, z(v.negate())).toVar(), b = y.mul(Ge(2, y)), x = n.altitude.sub(e.altitude), S = V(x, 0), C = He(B(0), B(.01), x).mul(n.enabled), w = u.add(je(e.featureSize.div(n.featureSize))), T = w.sub(je(n.morphScale)), D = Je(0).toVar();
			for (let t of E) ve(t.relevant, () => {
				let m = t.slope.div(e.featureSize).mul(o), _ = U(t.slope.x.mul(c).sub(t.slope.y.mul(l)), t.slope.x.mul(l).add(t.slope.y.mul(c))).div(e.featureSize.mul(e.morphScale)).mul(o), v = U(a).toVar(), y = U(s).toVar(), x = B(0).toVar();
				ye(4, () => {
					v.addAssign(m), y.addAssign(_), x.addAssign(re(v, y, u, p, h, e.coverage));
				});
				let E = x.mul(1 / 4).mul(e.density).mul(10).mul(t.pathLength).toVar(), O = F(i.add(t.slope.mul(S)), n);
				E.addAssign(re(O.uvA, O.uvB, w, T, r.morph, n.coverage).mul(n.density).mul(10).mul(.2).mul(t.pathLength).mul(C));
				let k = t.irradiance.mul(z(f.mul(g.mul(d(t.cosZenith))).negate())), A = B(0);
				for (let n = 0; n < 3; n += 1) A = A.add(B(.6 ** n).mul(sn(e.phaseG.mul(.75 ** n), t.cosThetaEff)).mul(z(E.mul(.5 ** n).negate())));
				let j = He(e.phaseG.sub(.3), Me(e.phaseG.add(.2), .98), t.cosThetaEff);
				D.addAssign(k.mul(.06).mul(A).mul(Ne(b, B(1), j)));
			});
			let O = N.mul(.9).mul(z(v.mul(.25).negate()));
			return {
				color: D.add(O).mul(_).add(N.mul(Ge(1, _))),
				alpha: y
			};
		}
		let le = se(n.cloudLow), ue = se(n.cloudHigh), de = B(0).toVar(), fe = B(0).toVar(), pe = Je(0).toVar(), I = Je(0).toVar();
		ve(p.y.greaterThan(0).and(n.cloudHigh.enabled.greaterThan(0)).and(n.cloudHigh.coverage.greaterThan(0)), () => {
			let e = ce(n.cloudHigh, ue, n.cloudLow, le);
			fe.assign(e.alpha), I.assign(e.color);
		}), ve(p.y.greaterThan(0).and(n.cloudLow.enabled.greaterThan(0)).and(n.cloudLow.coverage.greaterThan(0)), () => {
			let e = ce(n.cloudLow, le, n.cloudHigh, ue);
			de.assign(e.alpha), pe.assign(e.color);
		});
		let L = n.cloudHigh.altitude.greaterThanEqual(n.cloudLow.altitude), me = Be(L, I, pe), he = Be(L, fe, de), R = Be(L, pe, I), ge = Be(L, de, fe);
		M.assign(Ne(M, me, he)), M.assign(Ne(M, R, ge)), M.addAssign(ee.mul(Ge(1, he)).mul(Ge(1, ge)));
		let _e = z(n.mistDensity.mul(z(n.eyeHeight.div(n.mistHeight).negate())).div(V(p.y, .015)).negate()), Se = E.reduce((e, t) => e.add(t.irradiance.mul(t.groundTransmit).mul(B(.05).add(sn(B(-.5), t.phaseCosEff).mul(.02)))), Je(0));
		M.assign(M.mul(_e).add(Se.mul(Ge(1, _e))));
		let Ce = Je(de, fe, de.mul(fe)), Pe = Ge(1, he).mul(Ge(1, ge));
		return un(Ce, M, P.mul(Pe).mul(_e));
	})(), m = _e(() => {
		let e = p;
		return Ye(Ne(Ge(1, z(e.get("radiance").mul(n.exposure).negate())), e.get("debugColor"), n.debugLayers), 1);
	})();
	function h(e) {
		u.value = e;
	}
	return {
		colorNode: m,
		sampleNode: p,
		uniforms: n,
		setFieldTexture: h,
		vertexNode: f
	};
}
//#endregion
//#region src/layer-addons/builtins/clouds.ts
function fn(e, t) {
	let n = R.MathUtils.degToRad(90 - e), r = R.MathUtils.degToRad(t), i = new R.Vector3().setFromSphericalCoords(1, n, r);
	return [
		i.x,
		i.y,
		i.z
	];
}
var pn = {
	direction: fn(18, 180),
	directionLayerId: null,
	disc: !0,
	intensity: 20,
	tint: "#ffffff"
}, mn = {
	cloudHigh: {
		altitude: .045,
		coverage: .5,
		density: .45,
		enabled: !0,
		featureSize: .09,
		morphBlend: .35,
		morphScale: 1.6,
		morphSpeed: -6e-5,
		phaseG: .7,
		speed: 9e-5
	},
	cloudLow: {
		altitude: .015,
		coverage: .55,
		density: .7,
		enabled: !0,
		featureSize: .05,
		morphBlend: .45,
		morphScale: 1.7,
		morphSpeed: -12e-5,
		phaseG: .7,
		speed: 1e-4
	},
	debugLayers: !1,
	exposure: 2,
	eyeHeight: .001,
	field: Xt,
	km: .001,
	kr: .0025,
	mieDirectionalG: -.99,
	mistDensity: .04,
	mistHeight: .003,
	moon: {
		direction: fn(-30, 0),
		directionLayerId: null,
		disc: !0,
		intensity: .2,
		tint: "#fff2e0"
	},
	motionMode: "static",
	samples: 5,
	sun: pn,
	time: 0
}, hn = {
	cloudHigh: {
		altitude: .045,
		coverage: .48,
		density: .2,
		enabled: !0,
		featureSize: .09,
		morphBlend: .3,
		morphScale: 1.6,
		morphSpeed: -5e-5,
		phaseG: .44,
		speed: 9e-5
	},
	cloudLow: {
		altitude: .015,
		coverage: .66,
		density: .74,
		enabled: !0,
		featureSize: .225,
		morphBlend: .4,
		morphScale: 2,
		morphSpeed: -15e-5,
		phaseG: .83,
		speed: 22e-5
	},
	debugLayers: !1,
	exposure: 1,
	eyeHeight: .001,
	field: Xt,
	km: .0104,
	kr: 7e-4,
	mieDirectionalG: -.956,
	mistDensity: .12,
	mistHeight: .004,
	moon: {
		direction: fn(11.1, 180),
		directionLayerId: null,
		disc: !1,
		intensity: 1.1,
		tint: "#bbdafb"
	},
	motionMode: "static",
	samples: 9,
	sun: {
		direction: fn(-12.8, 180),
		directionLayerId: null,
		disc: !1,
		intensity: 0,
		tint: "#ffffff"
	},
	time: 0
};
function gn(e) {
	return {
		...e,
		cloudHigh: { ...e.cloudHigh },
		cloudLow: { ...e.cloudLow },
		field: { ...e.field },
		moon: {
			...e.moon,
			direction: [...e.moon.direction]
		},
		sun: {
			...e.sun,
			direction: [...e.sun.direction]
		}
	};
}
function _n() {
	return gn(mn);
}
function vn(e) {
	return [
		e.size,
		e.tiles,
		e.octaves,
		e.persistence,
		e.seed
	].join(":");
}
function yn(e) {
	return {
		octaves: e.octaves,
		persistence: e.persistence,
		seed: e.seed,
		size: e.size,
		tiles: e.tiles
	};
}
function bn(e, t) {
	let n = /* @__PURE__ */ new Set(), r = !1, i = (e) => {
		e.forEach((e) => {
			if (e.type === "group") {
				i(e.children);
				return;
			}
			if (e.type !== "clouds") return;
			n.add(e.id);
			let a = vn(e.params.field), o = t.get(e.id);
			if (o?.userData.cloudFieldKey === a || !e.enabled) return;
			let s = an(yn(e.params.field));
			s.name = `Cloud field ${e.id}`, s.userData.cloudFieldKey = a, t.set(e.id, s), o?.dispose(), r = !0;
		});
	};
	return i(e.nodes), Array.from(t.entries()).forEach(([e, i]) => {
		n.has(e) || (i.dispose(), t.delete(e), r = !0);
	}), r;
}
function xn(e) {
	e.forEach((e) => e.dispose()), e.clear();
}
function Sn(e, t) {
	e?.sampleData.forEach((e, n) => {
		let r = t.get(n);
		r && e.model.setFieldTexture(r);
	});
}
function Cn(e, t) {
	t.direction.value.set(...e.direction).normalize(), t.intensity.value = e.intensity * (e.resolvedIntensityScale ?? 1), t.tint.value.set(e.tint), t.showDisc.value = e.disc && !e.resolvedSourceDisc ? 1 : 0, t.angularRadius.value = e.resolvedAngularRadius ?? 0;
}
function wn(e, t) {
	t.enabled.value = +!!e.enabled, t.altitude.value = e.altitude, t.featureSize.value = e.featureSize, t.speed.value = e.speed, t.morphBlend.value = e.morphBlend, t.morphScale.value = e.morphScale, t.morphSpeed.value = e.morphSpeed, t.coverage.value = e.coverage, t.density.value = e.density, t.phaseG.value = e.phaseG;
}
function Tn(e, t) {
	e.uniforms.kr.value = t.kr, e.uniforms.km.value = t.km, e.uniforms.mieDirectionalG.value = t.mieDirectionalG, e.uniforms.samples.value = Math.round(t.samples), e.uniforms.eyeHeight.value = t.eyeHeight, e.uniforms.mistDensity.value = t.mistDensity, e.uniforms.mistHeight.value = t.mistHeight, e.uniforms.exposure.value = t.exposure, e.uniforms.fieldSize.value = t.field.size, e.uniforms.debugLayers.value = +!!t.debugLayers, Cn(t.sun, e.uniforms.sun), Cn(t.moon, e.uniforms.moon), wn(t.cloudLow, e.uniforms.cloudLow), wn(t.cloudHigh, e.uniforms.cloudHigh);
}
function En(e) {
	let t = [], n = (e) => {
		e.forEach((e) => {
			if (e.enabled) {
				if (e.type === "group") n(e.children);
				else if (e.type === "clouds") {
					let n = t.length;
					t.push({
						index: n,
						layer: e,
						parameterPrefix: `cloudsLayer${n}`
					});
				}
			}
		});
	};
	return n(e), t;
}
function Dn(e) {
	return e.map((e) => ({
		layerId: e.layer.id,
		model: null,
		motionMode: e.layer.params.motionMode,
		time: null
	}));
}
function On({ bindings: e, direction: t, resourceTextures: n, uniforms: r }) {
	let i = /* @__PURE__ */ new Map(), a = {}, o = {};
	return e.forEach((e, s) => {
		let c = e.layer.params, l = n.get(e.layer.id);
		if (!l) return;
		let u = H(c.time), d = dn(l, {
			direction: t,
			time: u
		});
		Tn(d, c), r[s].model = d, r[s].time = u;
		let f = {
			model: d,
			sampleNode: d.sampleNode,
			time: u
		};
		i.set(e.layer.id, f), a[e.layer.id] = d.sampleNode, o[e.layer.id] = l;
	}), {
		sampleData: i,
		sampleNodesByLayerId: a,
		textureSlots: o
	};
}
function kn(e, t) {
	let n = e.find((e) => e.layerId === t.id);
	n?.model && (Tn(n.model, t.params), n.motionMode = t.params.motionMode, t.params.motionMode === "static" && n.time && (n.time.value = t.params.time));
}
function An(e, t) {
	e.forEach((e) => {
		e.time && e.motionMode === "dynamic" && (e.time.value = t);
	});
}
function jn(e) {
	let t = e.parameterPrefix;
	return `{
    let cloudsRadiance = ${t}Radiance;
    let cloudsTransmission = ${t}Transmission;
    let cloudsPhysical = vec3<f32>(1.0) - exp(
      -${t}Exposure * (cloudsRadiance + composedColor * cloudsTransmission)
    );
    let cloudsMapped = mix(cloudsPhysical, ${t}DebugColor, ${t}DebugLayers);
    // The source model deliberately writes its HDR curve straight to a
    // Linear-sRGB canvas. Skybox Studio writes through an sRGB output
    // transform, so decode that exact display value here to avoid applying
    // an extra gamma curve in the host renderer.
    let cloudsMappedClamped = clamp(cloudsMapped, vec3<f32>(0.0), vec3<f32>(1.0));
    let cloudsSceneLinear = select(
      pow(
        (cloudsMappedClamped + vec3<f32>(0.055)) / vec3<f32>(1.055),
        vec3<f32>(2.4)
      ),
      cloudsMappedClamped / vec3<f32>(12.92),
      cloudsMappedClamped <= vec3<f32>(0.04045)
    );
    effectColor = vec4<f32>(cloudsSceneLinear, 1.0);
  }`;
}
var Mn = {
	collect: En,
	createCoverageExpression: (e, t, n) => {
		let r = n.bindingsByLayerId.get(e.id), i = n.opacityRef ?? (e.opacity / 100).toFixed(8);
		return r ? `transmissionAbove = transmissionAbove * mix(
          vec3<f32>(1.0),
          ${r.parameterPrefix}Transmission,
          vec3<f32>(${i})
        );` : "";
	},
	createParameterDeclarations: (e) => e.flatMap((e) => [
		`,\n      ${e.parameterPrefix}DebugColor: vec3<f32>`,
		`,\n      ${e.parameterPrefix}DebugLayers: f32`,
		`,\n      ${e.parameterPrefix}Exposure: f32`,
		`,\n      ${e.parameterPrefix}Radiance: vec3<f32>`,
		`,\n      ${e.parameterPrefix}Transmission: vec3<f32>`
	]).join(""),
	createSampleExpression: (e, t, n) => {
		let r = n.bindingsByLayerId.get(e.id);
		return r ? jn(r) : Jt();
	},
	createSampleNodes: On,
	createSampleParameters: (e, t, n) => {
		let r = n;
		return Object.fromEntries(e.flatMap((e) => {
			let n = t[e.index].model, i = r?.sampleData.get(e.layer.id)?.sampleNode;
			return !n || !i ? [] : [
				[`${e.parameterPrefix}DebugColor`, i.get("debugColor")],
				[`${e.parameterPrefix}DebugLayers`, n.uniforms.debugLayers],
				[`${e.parameterPrefix}Exposure`, n.uniforms.exposure],
				[`${e.parameterPrefix}Radiance`, i.get("radiance")],
				[`${e.parameterPrefix}Transmission`, i.get("transmission")]
			];
		}));
	},
	createUniforms: Dn,
	getTopologyKey: () => ({}),
	type: "clouds",
	updateTime: An,
	updateUniforms: kn
};
I({
	type: "clouds",
	updateLive: (e, t) => e.applyLayerParams(t),
	wgsl: Mn,
	getTopologyKey: (e) => Mn.getTopologyKey(e),
	consumesLightSources: !0,
	isAnimated: (e) => e.params.motionMode === "dynamic"
});
//#endregion
//#region src/skybox/stops.ts
function Nn(e) {
	return [...e.stops].map((e) => ({
		color: e.color,
		midpoint: F((e.midpoint ?? 50) / 100, .01, .99),
		opacity: F(e.opacity / 100),
		t: F(e.location / 100)
	})).sort((e, t) => e.t - t.t);
}
function Pn(e) {
	let [t, n, r] = me(e.color);
	return new R.Vector4(t, n, r, e.opacity);
}
//#endregion
//#region src/layer-addons/builtins/gradient.ts
function Fn(e) {
	let t = e * Math.PI / 180;
	return [
		Math.sin(t),
		Math.cos(t),
		0
	];
}
function In(e, t) {
	let n = Fn(t.rotation), r = e[0] * n[0] + e[1] * n[1] + e[2] * n[2];
	return ee(oe(t.stops), r * .5 + .5);
}
function Ln(e) {
	let t = e * Math.PI / 180;
	return new R.Vector3(Math.sin(t), Math.cos(t), 0).normalize();
}
function Rn(e) {
	return e.map((e) => {
		let t = Nn(e.layer.params);
		return {
			axis: H(Ln(e.layer.params.rotation)),
			layerId: e.layer.id,
			stops: Array.from({ length: e.stopCount }, (e, n) => {
				let r = t[n] ?? {
					color: "#000000",
					midpoint: .5,
					opacity: 0,
					t: 0
				};
				return {
					color: H(Pn(r)),
					midpoint: H(r.midpoint),
					t: H(r.t)
				};
			})
		};
	});
}
function zn(e, t) {
	let n = e.find((e) => e.layerId === t.id);
	if (!n) return;
	let r = Nn(t.params);
	n.axis.value.copy(Ln(t.params.rotation)), n.stops.forEach((e, t) => {
		let n = r[t] ?? {
			color: "#000000",
			midpoint: .5,
			opacity: 0,
			t: 0
		};
		e.color.value.copy(Pn(n)), e.midpoint.value = n.midpoint, e.t.value = n.t;
	});
}
function Bn(e) {
	let t = [];
	function n(e) {
		e.forEach((e) => {
			if (e.enabled) {
				if (e.type === "group") {
					n(e.children);
					return;
				}
				if (e.type === "gradient") {
					let n = t.length;
					t.push({
						index: n,
						layer: e,
						parameterPrefix: `gradientLayer${n}`,
						stopCount: e.params.stops.length
					});
				}
			}
		});
	}
	return n(e), t;
}
function Vn(e) {
	if (e.stopCount === 0) return "effectColor = vec4<f32>(0.0, 0.0, 0.0, 0.0);";
	let t = Array.from({ length: Math.max(0, e.stopCount - 1) }, (t, n) => {
		let r = `${e.parameterPrefix}StopT${n}`, i = `${e.parameterPrefix}StopT${n + 1}`, a = `localT${n}`, o = `segmentMidpoint${n}`, s = `midpointT${n}`, c = `${e.parameterPrefix}StopMidpoint${n}`, l = `${a} / max(${o} * 2.0, 0.00001)`, u = `select(${`0.5 + (${a} - ${o}) / max((1.0 - ${o}) * 2.0, 0.00001)`}, ${l}, ${a} <= ${o})`;
		return `${n === 0 ? "if" : "else if"} (gradientT <= ${i}) {
      let ${a}: f32 = clamp((gradientT - ${r}) / max(${i} - ${r}, 0.00001), 0.0, 1.0);
      let ${o}: f32 = clamp(${c}, 0.01, 0.99);
      let ${s}: f32 = ${u};
      effectColor = mix(${e.parameterPrefix}StopColor${n}, ${e.parameterPrefix}StopColor${n + 1}, ${s});
    }`;
	}), n = e.stopCount - 1;
	return `{
    let gradientAxis = normalize(${e.parameterPrefix}Axis);
    let gradientT = dot(direction, gradientAxis) * 0.5 + 0.5;
    ${t.join("\n")}
    ${t.length > 0 ? "else" : ""} {
      effectColor = ${e.parameterPrefix}StopColor${n};
    }
  }`;
}
var Hn = {
	collect: Bn,
	createParameterDeclarations: (e) => e.flatMap((e) => [`,
      ${e.parameterPrefix}Axis: vec3<f32>`, ...Array.from({ length: e.stopCount }, (t, n) => [
		`,
      ${e.parameterPrefix}StopColor${n}: vec4<f32>`,
		`,
      ${e.parameterPrefix}StopMidpoint${n}: f32`,
		`,
      ${e.parameterPrefix}StopT${n}: f32`
	]).flat()]).join(""),
	createSampleExpression: (e, t, n) => {
		let r = n.bindingsByLayerId.get(e.id);
		return r ? Vn(r) : Jt();
	},
	createSampleParameters: (e, t) => Object.fromEntries(e.flatMap((e) => {
		let n = t[e.index];
		return [[`${e.parameterPrefix}Axis`, n.axis], ...Array.from({ length: e.stopCount }, (t, r) => [
			[`${e.parameterPrefix}StopColor${r}`, n.stops[r].color],
			[`${e.parameterPrefix}StopMidpoint${r}`, n.stops[r].midpoint],
			[`${e.parameterPrefix}StopT${r}`, n.stops[r].t]
		]).flat()];
	})),
	createUniforms: Rn,
	getTopologyKey: (e) => ({
		mode: e.params.mode,
		stopCount: e.params.stops.length
	}),
	type: "gradient",
	updateUniforms: zn
};
I({
	type: "gradient",
	sampleCpu: (e, t) => In(e, t),
	updateLive: (e, t) => e.applyLayerParams(t),
	wgsl: Hn,
	getTopologyKey: (e) => Hn.getTopologyKey(e)
});
//#endregion
//#region src/skybox/colors.ts
function Un(e) {
	let [t, n, r] = me(e);
	return new R.Vector3(t, n, r);
}
//#endregion
//#region src/layer-addons/builtins/field-gradient.ts
function Wn(e, t) {
	if (t.anchors.length === 0) return [
		0,
		0,
		0,
		0
	];
	let n = A(e, F(t.amplitude, 0, .6), Math.max(1e-4, t.frequency)), r = 0, i = 0, a = 0, o = 0;
	return t.anchors.forEach((e) => {
		let s = l(n, w(e.x, e.y)), c = t.mode === "gaussian" ? Math.exp(-(s * s) / (2 * (.46 / t.power) ** 2)) : 1 / (s + 5e-4) ** t.power, u = me(e.color);
		r += u[0] * c, i += u[1] * c, a += u[2] * c, o += c;
	}), o <= 0 ? [
		0,
		0,
		0,
		0
	] : [
		r / o,
		i / o,
		a / o,
		1
	];
}
function Gn(e) {
	return +(e === "gaussian");
}
function Kn(e, t) {
	let n = (F(e) - .5) * Math.PI * 2, r = (.5 - F(t)) * Math.PI, i = Math.cos(r);
	return new R.Vector3(i * Math.cos(n), Math.sin(r), i * Math.sin(n)).normalize();
}
function qn(e) {
	return e.map((e) => ({
		amplitude: H(F(e.layer.params.amplitude, 0, .6)),
		anchors: Array.from({ length: e.anchorCount }, (t, n) => {
			let r = e.layer.params.anchors[n] ?? {
				color: "#000000",
				x: .5,
				y: .5
			};
			return {
				color: H(Un(r.color)),
				direction: H(Kn(r.x, r.y))
			};
		}),
		frequency: H(Math.max(1e-4, e.layer.params.frequency)),
		layerId: e.layer.id,
		mode: H(Gn(e.layer.params.mode)),
		power: H(Math.max(1e-4, e.layer.params.power))
	}));
}
function Jn(e, t) {
	let n = e.find((e) => e.layerId === t.id);
	n && (n.amplitude.value = F(t.params.amplitude, 0, .6), n.frequency.value = Math.max(1e-4, t.params.frequency), n.mode.value = Gn(t.params.mode), n.power.value = Math.max(1e-4, t.params.power), n.anchors.forEach((e, n) => {
		let r = t.params.anchors[n] ?? {
			color: "#000000",
			x: .5,
			y: .5
		};
		e.color.value.copy(Un(r.color)), e.direction.value.copy(Kn(r.x, r.y));
	}));
}
function Yn(e) {
	let t = [];
	function n(e) {
		e.forEach((e) => {
			if (e.enabled) {
				if (e.type === "group") {
					n(e.children);
					return;
				}
				if (e.type === "field-gradient") {
					let n = t.length;
					t.push({
						anchorCount: e.params.anchors.length,
						index: n,
						layer: e,
						parameterPrefix: `fieldGradientLayer${n}`
					});
				}
			}
		});
	}
	return n(e), t;
}
function Xn(e) {
	if (e.anchorCount === 0) return "effectColor = vec4<f32>(0.0, 0.0, 0.0, 0.0);";
	let t = Array.from({ length: e.anchorCount }, (t, n) => `{
        let anchorDirection = normalize(${e.parameterPrefix}AnchorDirection${n});
        let anchorDistance = 1.0 - clamp(dot(fieldDirection, anchorDirection), -1.0, 1.0);
        let fieldSigma = 0.46 / max(${e.parameterPrefix}Power, 0.0001);
        let inverseDistanceWeight = 1.0 / pow(anchorDistance + 0.0005, max(${e.parameterPrefix}Power, 0.0001));
        let gaussianWeight = exp(-(anchorDistance * anchorDistance) / max(2.0 * fieldSigma * fieldSigma, 0.000001));
        let weight = select(inverseDistanceWeight, gaussianWeight, ${e.parameterPrefix}Mode > 0.5);
        weightedColor += ${e.parameterPrefix}AnchorColor${n} * weight;
        weightSum += weight;
      }`).join("\n");
	return `{
    let warpAmplitude = clamp(${e.parameterPrefix}Amplitude, 0.0, 0.6);
    let warpFrequency = max(${e.parameterPrefix}Frequency, 0.0001);
    ${Kt("fieldDirection", "vec3<f32>", "direction")}
    let warpScale = warpAmplitude;
    if (warpScale > 0.0) {
      let warpX = sin((direction.y * warpFrequency + 0.23) * ${q(Math.PI * 2)}) * cos((direction.z * warpFrequency + 0.41) * ${q(Math.PI * 2)});
      let warpY = cos((direction.z * warpFrequency + 0.17) * ${q(Math.PI * 2)}) * sin((direction.x * warpFrequency + 0.37) * ${q(Math.PI * 2)});
      let warpZ = sin((direction.x * warpFrequency - 0.31) * ${q(Math.PI * 2)}) * cos((direction.y * warpFrequency + 0.29) * ${q(Math.PI * 2)});
      fieldDirection = normalize(direction + vec3<f32>(warpX, warpY, warpZ) * warpScale);
    }
    ${Kt("weightedColor", "vec3<f32>", "vec3<f32>(0.0)")}
    ${Kt("weightSum", "f32", "0.0")}
    ${t}
    if (weightSum > 0.0) {
      effectColor = vec4<f32>(weightedColor / weightSum, 1.0);
    } else {
      effectColor = vec4<f32>(0.0, 0.0, 0.0, 0.0);
    }
  }`;
}
var Zn = {
	collect: Yn,
	createParameterDeclarations: (e) => e.flatMap((e) => [
		`,
      ${e.parameterPrefix}Amplitude: f32`,
		`,
      ${e.parameterPrefix}Frequency: f32`,
		`,
      ${e.parameterPrefix}Mode: f32`,
		`,
      ${e.parameterPrefix}Power: f32`,
		...Array.from({ length: e.anchorCount }, (t, n) => [`,
      ${e.parameterPrefix}AnchorDirection${n}: vec3<f32>`, `,
      ${e.parameterPrefix}AnchorColor${n}: vec3<f32>`]).flat()
	]).join(""),
	createSampleExpression: (e, t, n) => {
		let r = n.bindingsByLayerId.get(e.id);
		return r ? Xn(r) : Jt();
	},
	createSampleParameters: (e, t) => Object.fromEntries(e.flatMap((e) => {
		let n = t[e.index];
		return [
			[`${e.parameterPrefix}Amplitude`, n.amplitude],
			[`${e.parameterPrefix}Frequency`, n.frequency],
			[`${e.parameterPrefix}Mode`, n.mode],
			[`${e.parameterPrefix}Power`, n.power],
			...Array.from({ length: e.anchorCount }, (t, r) => [[`${e.parameterPrefix}AnchorDirection${r}`, n.anchors[r].direction], [`${e.parameterPrefix}AnchorColor${r}`, n.anchors[r].color]]).flat()
		];
	})),
	createUniforms: qn,
	getTopologyKey: (e) => ({ anchorCount: e.params.anchors.length }),
	type: "field-gradient",
	updateUniforms: Jn
};
I({
	type: "field-gradient",
	sampleCpu: (e, t) => Wn(e, t),
	updateLive: (e, t) => e.applyLayerParams(t),
	wgsl: Zn,
	getTopologyKey: (e) => Zn.getTopologyKey(e)
});
//#endregion
//#region src/skybox/empty-texture.ts
var Qn = new R.DataTexture(new Uint8Array([
	0,
	0,
	0,
	0
]), 1, 1, R.RGBAFormat);
Qn.colorSpace = R.SRGBColorSpace, Qn.needsUpdate = !0;
//#endregion
//#region src/skybox/overlay.ts
var $n = .18, er = .75, tr = 1.75, nr = 1e-4, rr = .01;
//#endregion
//#region src/layer-addons/builtins/image.ts
function ir(e, t) {
	let n = t.placement;
	if (!n || !t.pixels || t.width <= 0 || t.height <= 0) return [
		0,
		0,
		0,
		0
	];
	let r = Tt(e, n);
	if (!r) return [
		0,
		0,
		0,
		0
	];
	let { u: i, v: a } = r;
	if (i < 0 || i > 1 || a < 0 || a > 1) return [
		0,
		0,
		0,
		0
	];
	let o = i * (t.width - 1), s = a * (t.height - 1), c = Math.floor(o), l = Math.floor(s), u = c + 1, d = l + 1, f = o - c, p = s - l;
	return j(j(E(t, c, l), E(t, u, l), f), j(E(t, c, d), E(t, u, d), f), p);
}
function ar(e) {
	if (!e) return {
		centerDirection: new R.Vector3(0, 0, -1),
		halfSize: new R.Vector2(0, 0),
		tangentX: new R.Vector3(1, 0, 0),
		tangentY: new R.Vector3(0, 1, 0)
	};
	let t = _t(e);
	return {
		centerDirection: new R.Vector3(...t.centerDirection),
		halfSize: new R.Vector2(Math.max(0, Math.tan(t.angularWidth / 2)), Math.max(0, Math.tan(t.angularHeight / 2))),
		tangentX: new R.Vector3(...t.tangentX),
		tangentY: new R.Vector3(...t.tangentY)
	};
}
function or(e) {
	return e.map((e) => {
		let t = ar(e.layer.params.placement);
		return {
			centerDirection: H(t.centerDirection),
			halfSize: H(t.halfSize),
			layerId: e.layer.id,
			tangentX: H(t.tangentX),
			tangentY: H(t.tangentY)
		};
	});
}
function sr(e, t, n) {
	let r = e.find((e) => e.layerId === t);
	if (!r) return;
	let i = ar(n);
	r.centerDirection.value.copy(i.centerDirection), r.tangentX.value.copy(i.tangentX), r.tangentY.value.copy(i.tangentY), r.halfSize.value.copy(i.halfSize);
}
function cr(e, t) {
	e.userData.applyImageLayerPlacement = t;
}
function lr(e) {
	let t = [];
	function n(e) {
		e.forEach((e) => {
			if (e.enabled) {
				if (e.type === "group") {
					n(e.children);
					return;
				}
				if (e.type === "image") {
					let n = t.length;
					t.push({
						index: n,
						layer: e,
						parameterName: `imageLayer${n}`
					});
				}
			}
		});
	}
	return n(e), t;
}
function ur(e, t) {
	let { width: n, height: r } = e.layer.params;
	return n <= 0 || r <= 0 ? "return vec4<f32>(0.0, 0.0, 0.0, 0.0);" : `
      let imageDirection = normalize(direction);
      let imageDenom = dot(imageDirection, ${t.centerDirection});
      let safeImageDenom = max(imageDenom, 0.000001);
      let projectedX = dot(imageDirection, ${t.tangentX}) / safeImageDenom;
      let projectedY = dot(imageDirection, ${t.tangentY}) / safeImageDenom;
      let imageU = projectedX / max(${t.halfSize}.x * 2.0, 0.000001) + 0.5;
      let imageV = 0.5 - projectedY / max(${t.halfSize}.y * 2.0, 0.000001);
      let imageEdgeDistance = min(min(imageU, 1.0 - imageU), min(imageV, 1.0 - imageV));
      let imageEdgeWidth = clamp(fwidth(imageEdgeDistance), 0.000001, ${q(rr)});
      let imageHardInside = step(${q(nr)}, imageDenom) *
        step(0.0, ${t.halfSize}.x) *
        step(0.0, ${t.halfSize}.y);
      let imageNearRect = step(-imageEdgeWidth, imageEdgeDistance);
      let imageValid = imageHardInside *
        imageNearRect *
        smoothstep(-imageEdgeWidth, imageEdgeWidth, imageEdgeDistance);
      return vec4<f32>(imageU, imageV, imageValid, 0.0);
    `;
}
function dr(e) {
	return W(`
    fn skyboxStudioImageSampleInfo${e.index}(
      direction: vec3<f32>,
      imageCenterDirection: vec3<f32>,
      imageTangentX: vec3<f32>,
      imageTangentY: vec3<f32>,
      imageHalfSize: vec2<f32>
    ) -> vec4<f32> {
      ${ur(e, {
		centerDirection: "imageCenterDirection",
		halfSize: "imageHalfSize",
		tangentX: "imageTangentX",
		tangentY: "imageTangentY"
	})}
    }
  `);
}
var fr = W("\n  fn skyboxStudioApplyImageMask(color: vec4<f32>, valid: f32) -> vec4<f32> {\n    return vec4<f32>(color.rgb, color.a * valid);\n  }\n");
function pr(e, t) {
	return e.get(t.id) ?? Qn;
}
function mr(e, t) {
	e.forEach((e, n) => {
		e.textureNode.value = t.get(n) ?? Qn;
	});
}
function hr(e, t, n, r) {
	let i = /* @__PURE__ */ new Map();
	return {
		sampleData: i,
		sampleNodes: Object.fromEntries(e.map((e) => {
			let a = r[e.index], o = dr(e)({
				direction: t,
				imageCenterDirection: a.centerDirection,
				imageHalfSize: a.halfSize,
				imageTangentX: a.tangentX,
				imageTangentY: a.tangentY
			}), s = U(o.x, o.y), c = Ke(pr(n, e.layer), s).setName(`imageTexture${e.index}`);
			c.getUniformHash = () => `skybox-image-texture:${e.layer.id}`;
			let l = fr({
				color: c,
				valid: o.z
			});
			return i.set(e.layer.id, {
				sampleInfo: o,
				sampleNode: l,
				textureNode: c
			}), [e.parameterName, l];
		}))
	};
}
var gr = {
	collect: lr,
	createParameterDeclarations: (e) => e.map((e) => `,
      ${e.parameterName}: vec4<f32>`).join(""),
	createSampleExpression: (e, t, n) => {
		let r = n.bindingsByLayerId.get(e.id);
		return r ? `effectColor = ${r.parameterName};` : Jt();
	},
	createSampleNodes: ({ bindings: e, direction: t, imageTextures: n, uniforms: r }) => {
		let i = hr(e, t, n, r);
		return {
			editorProjectionByLayerId: new Map(Array.from(i.sampleData.entries()).map(([e, t]) => [e, {
				uv: U(t.sampleInfo.x, t.sampleInfo.y),
				valid: t.sampleInfo.z
			}])),
			sampleData: i.sampleData,
			sampleNodesByLayerId: Object.fromEntries(e.map((e) => [e.layer.id, i.sampleNodes[e.parameterName]])),
			sampleNodesByParameterName: i.sampleNodes,
			textureSlots: Object.fromEntries(Array.from(i.sampleData.entries()).map(([e, t]) => [e, t.textureNode]))
		};
	},
	createSampleParameters: (e, t, n) => n?.sampleNodesByParameterName ?? {},
	createUniforms: or,
	getTopologyKey: (e) => ({
		hasPlacement: !!e.params.placement,
		hasSrc: !!e.params.src,
		height: e.params.height,
		width: e.params.width
	}),
	type: "image",
	updateUniforms: (e, t) => sr(e, t.id, t.params.placement)
};
I({
	type: "image",
	sampleCpu: (e, t) => ir(e, t),
	updateLive: (e, t) => e.applyImagePlacement(t.id, t.params.placement),
	wgsl: gr,
	wgslEditorOverlay: !0,
	getTopologyKey: (e) => gr.getTopologyKey(e),
	getLightSource: (e) => {
		let t = e.placement;
		return t ? { direction: [...t.centerDirection] } : null;
	}
});
//#endregion
//#region src/layer-addons/builtins/moon/disc.ts
var _r = .94;
//#endregion
//#region src/layer-addons/builtins/moon/light-source.ts
function vr(e) {
	let t = 180 / Math.PI * Math.min(Math.max(e, 0), Math.PI);
	return 10 ** (-.4 * (.026 * t + 4e-9 * t ** 4));
}
function yr(e) {
	return Math.min(Math.abs(e - .5) * 2 * Math.PI, Math.PI);
}
function br(e) {
	let t = e.resolvedLightDirection;
	if (!e.lightLayerId || !t) return null;
	let n = _t(e.placement), r = n.centerDirection, i = t[0] * n.tangentX[0] + t[1] * n.tangentX[1] + t[2] * n.tangentX[2], a = t[0] * n.tangentY[0] + t[1] * n.tangentY[1] + t[2] * n.tangentY[2], o = -(t[0] * r[0] + t[1] * r[1] + t[2] * r[2]), s = Math.hypot(i, a, o);
	return s > 1e-6 ? [
		i / s,
		a / s,
		o / s
	] : null;
}
var xr = Math.tan(Ot / 2), Sr = 16;
function Cr(e) {
	let t = _t(e.placement), n = Math.tan(Math.min(t.angularWidth, Math.PI * .9) / 2) * Math.tan(Math.min(t.angularHeight, Math.PI * .9) / 2) / (xr * xr), r = br(e), i = vr(r ? Math.acos(Math.min(Math.max(r[2], -1), 1)) : yr(e.phase)) * n * Math.max(e.exposure, 0);
	return {
		direction: [...t.centerDirection],
		intensityScale: Number.isFinite(i) ? Math.min(Math.max(i, 0), 16) : 1,
		angularRadius: .5 * _r * Math.min(t.angularWidth, t.angularHeight),
		rendersOwnDisc: !0
	};
}
//#endregion
//#region src/layer-addons/builtins/moon.ts
function wr(e) {
	let t = _t(e);
	return {
		centerDirection: new R.Vector3(...t.centerDirection),
		halfSize: new R.Vector2(Math.max(0, Math.tan(t.angularWidth / 2)), Math.max(0, Math.tan(t.angularHeight / 2))),
		tangentX: new R.Vector3(...t.tangentX),
		tangentY: new R.Vector3(...t.tangentY)
	};
}
function Tr(e) {
	return e.map((e) => {
		let t = wr(e.layer.params.placement);
		return {
			centerDirection: H(t.centerDirection),
			halfSize: H(t.halfSize),
			layerId: e.layer.id,
			tangentX: H(t.tangentX),
			tangentY: H(t.tangentY)
		};
	});
}
function Er(e, t, n) {
	let r = e.find((e) => e.layerId === t);
	if (!r) return;
	let i = wr(n);
	r.centerDirection.value.copy(i.centerDirection), r.halfSize.value.copy(i.halfSize), r.tangentX.value.copy(i.tangentX), r.tangentY.value.copy(i.tangentY);
}
function Dr(e) {
	let t = [], n = (e) => {
		e.forEach((e) => {
			if (e.enabled) {
				if (e.type === "group") n(e.children);
				else if (e.type === "moon") {
					let n = t.length;
					t.push({
						index: n,
						layer: e,
						parameterName: `moonLayer${n}`
					});
				}
			}
		});
	};
	return n(e), t;
}
var Or = W(`
  fn skyboxStudioMoonSampleInfo(
    direction: vec3<f32>,
    centerDirection: vec3<f32>,
    tangentX: vec3<f32>,
    tangentY: vec3<f32>,
    halfSize: vec2<f32>
  ) -> vec4<f32> {
    let sampleDirection = normalize(direction);
    let denom = dot(sampleDirection, centerDirection);
    let safeDenom = max(denom, 0.000001);
    let projectedX = dot(sampleDirection, tangentX) / safeDenom;
    let projectedY = dot(sampleDirection, tangentY) / safeDenom;
    let u = projectedX / max(halfSize.x * 2.0, 0.000001) + 0.5;
    let v = projectedY / max(halfSize.y * 2.0, 0.000001) + 0.5;
    let edgeDistance = min(min(u, 1.0 - u), min(v, 1.0 - v));
    let edgeWidth = clamp(fwidth(edgeDistance), 0.000001, ${q(.05)});
    let valid = step(0.000001, denom) *
      step(0.0, halfSize.x) *
      step(0.0, halfSize.y) *
      step(-edgeWidth, edgeDistance) *
      smoothstep(-edgeWidth, edgeWidth, edgeDistance);
    return vec4<f32>(u, v, valid, 0.0);
  }
`), kr = W("\n  fn skyboxStudioApplyMoonMask(color: vec4<f32>, valid: f32) -> vec4<f32> {\n    return vec4<f32>(color.rgb, color.a * valid);\n  }\n");
function Ar(e, t) {
	e?.sampleData.forEach((e, n) => {
		e.textureNode.value = t.get(n) ?? Qn;
	});
}
I({
	type: "moon",
	getTopologyKey: () => ({}),
	updateLive: (e, t) => {
		e.applyLayerParams(t), e.scheduleResourceBake(t.id, t.params);
	},
	wgsl: {
		collect: Dr,
		createParameterDeclarations: (e) => e.map((e) => `,\n      ${e.parameterName}: vec4<f32>`).join(""),
		createSampleExpression: (e, t, n) => {
			let r = n.bindingsByLayerId.get(e.id);
			return r ? `effectColor = ${r.parameterName};` : Jt();
		},
		createSampleNodes: ({ bindings: e, direction: t, resourceTextures: n, uniforms: r }) => {
			let i = /* @__PURE__ */ new Map(), a = Object.fromEntries(e.map((e) => {
				let a = r[e.index], o = Or({
					centerDirection: a.centerDirection,
					direction: t,
					halfSize: a.halfSize,
					tangentX: a.tangentX,
					tangentY: a.tangentY
				}), s = Ke(n.get(e.layer.id) ?? Qn, U(o.x, o.y)).setName(`moonTexture${e.index}`);
				s.getUniformHash = () => `skybox-moon-texture:${e.layer.id}`;
				let c = kr({
					color: s,
					valid: o.z
				});
				return i.set(e.layer.id, {
					sampleInfo: o,
					sampleNode: c,
					textureNode: s
				}), [e.parameterName, c];
			}));
			return {
				editorProjectionByLayerId: new Map(Array.from(i.entries()).map(([e, t]) => [e, {
					uv: U(t.sampleInfo.x, t.sampleInfo.y),
					valid: t.sampleInfo.z
				}])),
				sampleData: i,
				sampleNodesByParameterName: a,
				textureSlots: Object.fromEntries(Array.from(i.entries()).map(([e, t]) => [e, t.textureNode]))
			};
		},
		createSampleParameters: (e, t, n) => n?.sampleNodesByParameterName ?? {},
		createUniforms: Tr,
		getTopologyKey: () => ({}),
		type: "moon",
		updateUniforms: (e, t) => Er(e, t.id, t.params.placement)
	},
	wgslEditorOverlay: !0,
	getLightSource: (e) => Cr(e),
	consumesLightSources: !0
});
//#endregion
//#region src/spot-transform.ts
var jr = Math.PI / 12;
function J(e, t, n) {
	return Math.min(n, Math.max(t, e));
}
function Mr(e) {
	return e * 180 / Math.PI;
}
function Nr(e) {
	return ((e + 180) % 360 + 360) % 360 - 180;
}
function Pr() {
	return {
		angularRadius: jr,
		baseAngularRadius: jr,
		brightness: 1,
		centerDirection: [
			0,
			0,
			-1
		],
		colorMode: "light",
		coreRadius: .16,
		coreSoftness: 2.25,
		dispersion: .88,
		dogSpread: .055,
		dogStrength: .64,
		dogStretch: .18,
		glareSize: .34,
		glareStrength: .48,
		glow: .5,
		glowSize: .55,
		glowStrength: .35,
		halo: .25,
		haloInnerWidth: .014,
		haloOuterWidth: .07,
		haloRadius: .42,
		haloStrength: .58,
		lightColor: "#ffffff",
		stops: [{
			color: "#ffffff",
			location: 0,
			midpoint: 50,
			opacity: 100
		}, {
			color: "#ffffff",
			location: 100,
			midpoint: 50,
			opacity: 0
		}]
	};
}
function Fr(e) {
	let t = e, n = Pr(), r = Math.max(1e-4, typeof t?.baseAngularRadius == "number" ? t.baseAngularRadius : n.baseAngularRadius);
	return {
		angularRadius: Math.max(1e-4, typeof t?.angularRadius == "number" ? t.angularRadius : r),
		baseAngularRadius: r,
		brightness: Math.max(0, typeof t?.brightness == "number" ? t.brightness : n.brightness),
		centerDirection: K(t?.centerDirection, n.centerDirection),
		colorMode: t?.colorMode === "gradient" ? "gradient" : "light",
		coreRadius: J(typeof t?.coreRadius == "number" ? t.coreRadius : n.coreRadius, .01, .7),
		coreSoftness: J(typeof t?.coreSoftness == "number" ? t.coreSoftness : n.coreSoftness, .4, 6),
		dispersion: J(typeof t?.dispersion == "number" ? t.dispersion : n.dispersion, 0, 1),
		dogSpread: J(typeof t?.dogSpread == "number" ? t.dogSpread : n.dogSpread, .015, .18),
		dogStrength: J(typeof t?.dogStrength == "number" ? t.dogStrength : n.dogStrength, 0, 1.8),
		dogStretch: J(typeof t?.dogStretch == "number" ? t.dogStretch : n.dogStretch, 0, .55),
		glareSize: J(typeof t?.glareSize == "number" ? t.glareSize : n.glareSize, .03, 1.1),
		glareStrength: J(typeof t?.glareStrength == "number" ? t.glareStrength : n.glareStrength, 0, 1.4),
		glow: J(typeof t?.glow == "number" ? t.glow : n.glow, 0, 1),
		glowSize: J(typeof t?.glowSize == "number" ? t.glowSize : n.glowSize, .05, 1.4),
		glowStrength: J(typeof t?.glowStrength == "number" ? t.glowStrength : n.glowStrength, 0, 1),
		halo: J(typeof t?.halo == "number" ? t.halo : n.halo, 0, 1),
		haloInnerWidth: J(typeof t?.haloInnerWidth == "number" ? t.haloInnerWidth : n.haloInnerWidth, .003, .09),
		haloOuterWidth: J(typeof t?.haloOuterWidth == "number" ? t.haloOuterWidth : n.haloOuterWidth, .01, .24),
		haloRadius: J(typeof t?.haloRadius == "number" ? t.haloRadius : n.haloRadius, .04, 1),
		haloStrength: J(typeof t?.haloStrength == "number" ? t.haloStrength : n.haloStrength, 0, 1.4),
		lightColor: typeof t?.lightColor == "string" ? t.lightColor : n.lightColor,
		stops: (t?.stops?.length ? t.stops : n.stops).map((e) => ({
			color: e.color,
			location: J(e.location, 0, 100),
			midpoint: J(e.midpoint ?? 50, 1, 99),
			opacity: J(e.opacity, 0, 100)
		}))
	};
}
function Ir(e) {
	let t = K(e.centerDirection);
	return {
		x: Nr(Mr(Math.atan2(t[0], -t[2]))),
		y: Mr(Math.asin(J(t[1], -1, 1)))
	};
}
function Lr(e, t) {
	return {
		...Fr(e),
		centerDirection: yt({
			x: t.x,
			y: J(t.y, -rt, rt)
		})
	};
}
function Rr(e) {
	let t = Fr(e);
	return t.angularRadius / t.baseAngularRadius;
}
function zr(e, t) {
	let n = Fr(e);
	return {
		...n,
		angularRadius: Math.max(1e-4, n.baseAngularRadius * Math.max(1e-4, t))
	};
}
function Br(e, t) {
	let n = Fr(t), r = K(e), i = K(n.centerDirection), a = r[0] * i[0] + r[1] * i[1] + r[2] * i[2];
	return Math.acos(J(a, -1, 1)) <= n.angularRadius;
}
//#endregion
//#region src/skybox/editor-presentation.ts
var Vr = {
	hoveredLayerId: null,
	selectedLayerId: null
};
function Hr(e, t) {
	return +(t === e);
}
function Ur(e, t) {
	return +(t === e);
}
function Wr(e, t) {
	return Math.max(Hr(e, t.hoveredLayerId), Ur(e, t.selectedLayerId));
}
function Gr(e, t) {
	return e.map((e) => ({
		active: H(Wr(e.layer.id, t)),
		layerId: e.layer.id
	}));
}
function Kr(e, t) {
	e.forEach((e) => {
		e.active.value = Wr(e.layerId, t);
	});
}
function qr(e, t) {
	e.userData.applyEditorLayerState = t;
}
var Jr = W(`
  fn skyboxStudioApplyImageEditorRectOverlay(
    color: vec4<f32>,
    uv: vec2<f32>,
    valid: f32,
    activeValue: f32
  ) -> vec4<f32> {
    let activeAmount = clamp(activeValue, 0.0, 1.0);
    let rectCoverage = valid * activeAmount;
    let edgeDistance = min(min(uv.x, 1.0 - uv.x), min(uv.y, 1.0 - uv.y));
    let edgeWidth = clamp(fwidth(edgeDistance), 0.000001, ${q(rr)});
    let bounds = rectCoverage * (
      1.0 - smoothstep(
        edgeWidth * ${q(er)},
        edgeWidth * ${q(tr)},
        edgeDistance
      )
    );
    let rectAlpha = rectCoverage * ${q($n)};
    let overlayAlpha = max(rectAlpha, bounds);
    return vec4<f32>(
      mix(color.rgb, vec3<f32>(1.0, 0.0, 0.0), overlayAlpha),
      color.a
    );
  }
`), Yr = W(`
  fn skyboxStudioSpotEditorRectInfo(
    direction: vec3<f32>,
    spotCenterDirection: vec3<f32>,
    spotRadius: f32
  ) -> vec4<f32> {
    let spotDirection = normalize(direction);
    let spotCenter = normalize(spotCenterDirection);
    let spotTangentX = normalize(cross(vec3<f32>(0.0, 1.0, 0.0), spotCenter));
    let spotTangentY = normalize(cross(spotCenter, spotTangentX));
    let spotDenom = dot(spotDirection, spotCenter);
    let safeSpotDenom = max(spotDenom, 0.000001);
    let spotLocalX = dot(spotDirection, spotTangentX) / safeSpotDenom / max(spotRadius, 0.0001);
    let spotLocalY = dot(spotDirection, spotTangentY) / safeSpotDenom / max(spotRadius, 0.0001);
    let spotU = spotLocalX * 0.5 + 0.5;
    let spotV = 0.5 - spotLocalY * 0.5;
    let spotEdgeDistance = min(min(spotU, 1.0 - spotU), min(spotV, 1.0 - spotV));
    let spotEdgeWidth = clamp(fwidth(spotEdgeDistance), 0.000001, ${q(rr)});
    let spotValid = step(${q(nr)}, spotDenom) *
      step(-spotEdgeWidth, spotEdgeDistance) *
      smoothstep(-spotEdgeWidth, spotEdgeWidth, spotEdgeDistance);

    return vec4<f32>(spotU, spotV, spotValid, 0.0);
  }
`);
//#endregion
//#region src/layer-addons/builtins/spot.ts
function Xr(t, n) {
	let r = Fr(n), i = de(t), a = de(r.centerDirection), o = S(i, a), s = Math.acos(F(o, -1, 1)), c = Math.max(r.angularRadius, 1e-4), l = s / c;
	if (r.colorMode === "gradient") return l > 1 ? [
		0,
		0,
		0,
		0
	] : ee(oe(r.stops), l);
	let u = ce(t, a, c), d = u.d, f = me(r.lightColor), p = r.brightness, m = F(1 - d / r.coreRadius) ** +r.coreSoftness, h = F(1 - d / r.glowSize) ** 2 * r.glowStrength, g = F(1 - d / r.glareSize) ** 1.15 * r.glareStrength, _ = (m + h + g) * p, v = le(f, _);
	v = se(v, [
		Math.max(_ - 1, 0),
		Math.max(_ - 1, 0),
		Math.max(_ - 1, 0)
	]);
	let y = Math.max(r.haloInnerWidth, 1e-4), b = Math.max(r.haloOuterWidth, 1e-4), x = d - r.haloRadius, w = Math.exp(-fe(x / (x < 0 ? y : b))), T = C(e([
		1,
		1,
		1
	], re(F((d - (r.haloRadius - y)) / (y + b))), r.dispersion), f), E = w * r.haloStrength * p;
	v = se(v, le(T, E)), v = se(v, le([
		1,
		1,
		1
	], Math.max(E - 1.2, 0) * .22));
	let D = Math.abs(u.y), k = Math.abs(u.x), A = Math.exp(-fe((k - r.haloRadius) / Math.max(r.dogSpread, 1e-4))) * Math.exp(-fe(D / Math.max(r.dogSpread * .72, 1e-4))), j = O(r.haloRadius, r.haloRadius + Math.max(r.dogStretch, 1e-4), k) * (1 - O(r.haloRadius + Math.max(r.dogStretch, 1e-4), r.haloRadius + Math.max(r.dogStretch * 2.2, 1e-4), k)) * Math.exp(-fe(D / Math.max(r.dogSpread * .9, 1e-4))), M = C(e([
		1,
		1,
		1
	], re(F((k - (r.haloRadius - r.dogSpread * 1.4)) / Math.max(r.dogSpread * 3.5, 1e-4))), r.dispersion), f), N = (A + j * .28) * r.dogStrength * p;
	v = se(v, le(M, N)), v = se(v, le([
		1,
		1,
		1
	], Math.max(N - 1.1, 0) * .18));
	let P = F(Math.max(v[0], v[1], v[2]));
	return P <= 1e-5 ? [
		0,
		0,
		0,
		0
	] : [
		v[0] / P,
		v[1] / P,
		v[2] / P,
		P
	];
}
function Zr(e) {
	return +(e === "gradient");
}
function Qr(e) {
	let t = Fr(e);
	return {
		brightness: Math.max(0, t.brightness),
		centerDirection: new R.Vector3(...t.centerDirection).normalize(),
		coreRadius: t.coreRadius,
		coreSoftness: t.coreSoftness,
		dispersion: t.dispersion,
		dogSpread: t.dogSpread,
		dogStrength: t.dogStrength,
		dogStretch: t.dogStretch,
		glareSize: t.glareSize,
		glareStrength: t.glareStrength,
		glowSize: t.glowSize,
		glowStrength: t.glowStrength,
		haloInnerWidth: t.haloInnerWidth,
		haloOuterWidth: t.haloOuterWidth,
		haloRadius: t.haloRadius,
		haloStrength: t.haloStrength,
		lightColor: Un(t.lightColor),
		mode: Zr(t.colorMode),
		radius: Math.max(1e-4, t.angularRadius),
		stops: Nn(t)
	};
}
function $r(e) {
	return e.map((e) => {
		let t = Qr(e.layer.params);
		return {
			brightness: H(t.brightness),
			centerDirection: H(t.centerDirection),
			coreRadius: H(t.coreRadius),
			coreSoftness: H(t.coreSoftness),
			dispersion: H(t.dispersion),
			dogSpread: H(t.dogSpread),
			dogStrength: H(t.dogStrength),
			dogStretch: H(t.dogStretch),
			glareSize: H(t.glareSize),
			glareStrength: H(t.glareStrength),
			glowSize: H(t.glowSize),
			glowStrength: H(t.glowStrength),
			haloInnerWidth: H(t.haloInnerWidth),
			haloOuterWidth: H(t.haloOuterWidth),
			haloRadius: H(t.haloRadius),
			haloStrength: H(t.haloStrength),
			layerId: e.layer.id,
			lightColor: H(t.lightColor),
			mode: H(t.mode),
			radius: H(t.radius),
			stops: Array.from({ length: e.stopCount }, (e, n) => {
				let r = t.stops[n] ?? {
					color: "#000000",
					midpoint: .5,
					opacity: 0,
					t: 0
				};
				return {
					color: H(Pn(r)),
					midpoint: H(r.midpoint),
					t: H(r.t)
				};
			})
		};
	});
}
function ei(e, t) {
	let n = e.find((e) => e.layerId === t.id);
	if (!n) return;
	let r = Qr(t.params);
	n.brightness.value = r.brightness, n.centerDirection.value.copy(r.centerDirection), n.coreRadius.value = r.coreRadius, n.coreSoftness.value = r.coreSoftness, n.dispersion.value = r.dispersion, n.dogSpread.value = r.dogSpread, n.dogStrength.value = r.dogStrength, n.dogStretch.value = r.dogStretch, n.glareSize.value = r.glareSize, n.glareStrength.value = r.glareStrength, n.glowSize.value = r.glowSize, n.glowStrength.value = r.glowStrength, n.haloInnerWidth.value = r.haloInnerWidth, n.haloOuterWidth.value = r.haloOuterWidth, n.haloRadius.value = r.haloRadius, n.haloStrength.value = r.haloStrength, n.lightColor.value.copy(r.lightColor), n.mode.value = r.mode, n.radius.value = r.radius, n.stops.forEach((e, t) => {
		let n = r.stops[t] ?? {
			color: "#000000",
			midpoint: .5,
			opacity: 0,
			t: 0
		};
		e.color.value.copy(Pn(n)), e.midpoint.value = n.midpoint, e.t.value = n.t;
	});
}
function ti(e) {
	let t = [];
	function n(e) {
		e.forEach((e) => {
			if (e.enabled) {
				if (e.type === "group") {
					n(e.children);
					return;
				}
				if (e.type === "spot") {
					let n = t.length;
					t.push({
						index: n,
						layer: e,
						parameterPrefix: `spotLayer${n}`,
						stopCount: e.params.stops.length
					});
				}
			}
		});
	}
	return n(e), t;
}
function ni(e) {
	let t = Array.from({ length: Math.max(0, e.stopCount - 1) }, (t, n) => {
		let r = `${e.parameterPrefix}StopT${n}`, i = `${e.parameterPrefix}StopT${n + 1}`, a = `spotLocalT${n}`, o = `spotSegmentMidpoint${n}`, s = `spotMidpointT${n}`, c = `${e.parameterPrefix}StopMidpoint${n}`, l = `${a} / max(${o} * 2.0, 0.00001)`, u = `select(${`0.5 + (${a} - ${o}) / max((1.0 - ${o}) * 2.0, 0.00001)`}, ${l}, ${a} <= ${o})`;
		return `${n === 0 ? "if" : "else if"} (spotT <= ${i}) {
        let ${a}: f32 = clamp((spotT - ${r}) / max(${i} - ${r}, 0.00001), 0.0, 1.0);
        let ${o}: f32 = clamp(${c}, 0.01, 0.99);
        let ${s}: f32 = ${u};
        effectColor = mix(${e.parameterPrefix}StopColor${n}, ${e.parameterPrefix}StopColor${n + 1}, ${s});
      }`;
	}), n = Math.max(0, e.stopCount - 1);
	return e.stopCount === 0 ? "" : `if (spotT <= 1.0) {
      ${t.join("\n")}
      ${t.length > 0 ? "else" : ""} {
        effectColor = ${e.parameterPrefix}StopColor${n};
      }
    }`;
}
function ri(e) {
	let t = `${e.parameterPrefix}Mode > 0.5`, n = ni(e);
	return `{
    let spotCenter = normalize(${e.parameterPrefix}CenterDirection);
    let spotDot = clamp(dot(normalize(direction), spotCenter), -1.0, 1.0);
    let spotT = acos(spotDot) / max(${e.parameterPrefix}Radius, 0.0001);
    if (${t}) {
      ${n || "effectColor = vec4<f32>(0.0, 0.0, 0.0, 0.0);"}
    } else {
      let spotTangentX = normalize(cross(vec3<f32>(0.0, 1.0, 0.0), spotCenter));
      let spotTangentY = normalize(cross(spotCenter, spotTangentX));
      let spotDenom = max(dot(normalize(direction), spotCenter), 0.000001);
      let spotLocalX = dot(normalize(direction), spotTangentX) / spotDenom / max(${e.parameterPrefix}Radius, 0.0001);
      let spotLocalY = dot(normalize(direction), spotTangentY) / spotDenom / max(${e.parameterPrefix}Radius, 0.0001);
      let spotD = length(vec2<f32>(spotLocalX, spotLocalY));

      let spotCore = pow(clamp(1.0 - spotD / ${e.parameterPrefix}CoreRadius, 0.0, 1.0), ${e.parameterPrefix}CoreSoftness);
      let spotGlow = pow(clamp(1.0 - spotD / ${e.parameterPrefix}GlowSize, 0.0, 1.0), 2.0) * ${e.parameterPrefix}GlowStrength;
      let spotGlare = pow(clamp(1.0 - spotD / ${e.parameterPrefix}GlareSize, 0.0, 1.0), 1.15) * ${e.parameterPrefix}GlareStrength;
      let spotMonoLight = (spotCore + spotGlow + spotGlare) * ${e.parameterPrefix}Brightness;
      ${Kt("spotColor", "vec3<f32>", `${e.parameterPrefix}LightColor * spotMonoLight + vec3<f32>(max(spotMonoLight - 1.0, 0.0))`)}

      let spotHaloInner = max(${e.parameterPrefix}HaloInnerWidth, 0.0001);
      let spotHaloOuter = max(${e.parameterPrefix}HaloOuterWidth, 0.0001);
      let spotHaloDelta = spotD - ${e.parameterPrefix}HaloRadius;
      let spotHaloWidth = select(spotHaloOuter, spotHaloInner, spotHaloDelta < 0.0);
      let spotHaloEnvelope = exp(-pow(spotHaloDelta / spotHaloWidth, 2.0));
      let spotHaloT = clamp((spotD - (${e.parameterPrefix}HaloRadius - spotHaloInner)) / (spotHaloInner + spotHaloOuter), 0.0, 1.0);
      ${Kt("spotSpectrum", "vec3<f32>", "vec3<f32>(1.0, 0.12, 0.05)")}
      spotSpectrum = mix(spotSpectrum, vec3<f32>(1.0, 0.55, 0.10), smoothstep(0.00, 0.28, spotHaloT));
      spotSpectrum = mix(spotSpectrum, vec3<f32>(1.0, 0.93, 0.60), smoothstep(0.22, 0.45, spotHaloT));
      spotSpectrum = mix(spotSpectrum, vec3<f32>(1.0), smoothstep(0.42, 0.60, spotHaloT));
      spotSpectrum = mix(spotSpectrum, vec3<f32>(0.55, 0.80, 1.0), smoothstep(0.62, 0.85, spotHaloT));
      spotSpectrum = mix(spotSpectrum, vec3<f32>(0.35, 0.50, 1.0), smoothstep(0.85, 1.00, spotHaloT));
      let spotHaloLayerColor = mix(vec3<f32>(1.0), spotSpectrum, ${e.parameterPrefix}Dispersion);
      let spotHaloTinted = spotHaloLayerColor * mix(vec3<f32>(1.0), ${e.parameterPrefix}LightColor, 0.82);
      let spotHaloColor = mix(${e.parameterPrefix}LightColor, spotHaloTinted, 0.82);
      let spotHaloLight = spotHaloEnvelope * ${e.parameterPrefix}HaloStrength * ${e.parameterPrefix}Brightness;
      spotColor += spotHaloColor * spotHaloLight + vec3<f32>(max(spotHaloLight - 1.2, 0.0) * 0.22);

      let spotAxisDistance = abs(spotLocalY);
      let spotDogX = abs(spotLocalX);
      let spotDogBody = exp(-pow((spotDogX - ${e.parameterPrefix}HaloRadius) / max(${e.parameterPrefix}DogSpread, 0.0001), 2.0)) *
        exp(-pow(spotAxisDistance / max(${e.parameterPrefix}DogSpread * 0.72, 0.0001), 2.0));
      let spotDogTail = smoothstep(${e.parameterPrefix}HaloRadius, ${e.parameterPrefix}HaloRadius + max(${e.parameterPrefix}DogStretch, 0.0001), spotDogX) *
        (1.0 - smoothstep(${e.parameterPrefix}HaloRadius + max(${e.parameterPrefix}DogStretch, 0.0001), ${e.parameterPrefix}HaloRadius + max(${e.parameterPrefix}DogStretch * 2.2, 0.0001), spotDogX)) *
        exp(-pow(spotAxisDistance / max(${e.parameterPrefix}DogSpread * 0.9, 0.0001), 2.0));
      let spotDogT = clamp((spotDogX - (${e.parameterPrefix}HaloRadius - ${e.parameterPrefix}DogSpread * 1.4)) / max(${e.parameterPrefix}DogSpread * 3.5, 0.0001), 0.0, 1.0);
      ${Kt("spotDogSpectrum", "vec3<f32>", "vec3<f32>(1.0, 0.12, 0.05)")}
      spotDogSpectrum = mix(spotDogSpectrum, vec3<f32>(1.0, 0.55, 0.10), smoothstep(0.00, 0.28, spotDogT));
      spotDogSpectrum = mix(spotDogSpectrum, vec3<f32>(1.0, 0.93, 0.60), smoothstep(0.22, 0.45, spotDogT));
      spotDogSpectrum = mix(spotDogSpectrum, vec3<f32>(1.0), smoothstep(0.42, 0.60, spotDogT));
      spotDogSpectrum = mix(spotDogSpectrum, vec3<f32>(0.55, 0.80, 1.0), smoothstep(0.62, 0.85, spotDogT));
      spotDogSpectrum = mix(spotDogSpectrum, vec3<f32>(0.35, 0.50, 1.0), smoothstep(0.85, 1.00, spotDogT));
      let spotDogLayerColor = mix(vec3<f32>(1.0), spotDogSpectrum, ${e.parameterPrefix}Dispersion);
      let spotDogTinted = spotDogLayerColor * mix(vec3<f32>(1.0), ${e.parameterPrefix}LightColor, 0.82);
      let spotDogColor = mix(${e.parameterPrefix}LightColor, spotDogTinted, 0.82);
      let spotDogLight = (spotDogBody + spotDogTail * 0.28) * ${e.parameterPrefix}DogStrength * ${e.parameterPrefix}Brightness;
      spotColor += spotDogColor * spotDogLight + vec3<f32>(max(spotDogLight - 1.1, 0.0) * 0.18);

      let spotAlpha = clamp(max(max(spotColor.r, spotColor.g), spotColor.b), 0.0, 1.0);
      effectColor = vec4<f32>(spotColor / max(spotAlpha, 0.00001), spotAlpha);
    }
  }`;
}
var ii = {
	collect: ti,
	createParameterDeclarations: (e) => e.flatMap((e) => [
		`,
      ${e.parameterPrefix}CenterDirection: vec3<f32>`,
		`,
      ${e.parameterPrefix}Radius: f32`,
		`,
      ${e.parameterPrefix}Mode: f32`,
		`,
      ${e.parameterPrefix}LightColor: vec3<f32>`,
		`,
      ${e.parameterPrefix}Brightness: f32`,
		`,
      ${e.parameterPrefix}CoreRadius: f32`,
		`,
      ${e.parameterPrefix}CoreSoftness: f32`,
		`,
      ${e.parameterPrefix}Dispersion: f32`,
		`,
      ${e.parameterPrefix}DogSpread: f32`,
		`,
      ${e.parameterPrefix}DogStrength: f32`,
		`,
      ${e.parameterPrefix}DogStretch: f32`,
		`,
      ${e.parameterPrefix}GlareSize: f32`,
		`,
      ${e.parameterPrefix}GlareStrength: f32`,
		`,
      ${e.parameterPrefix}GlowSize: f32`,
		`,
      ${e.parameterPrefix}GlowStrength: f32`,
		`,
      ${e.parameterPrefix}HaloInnerWidth: f32`,
		`,
      ${e.parameterPrefix}HaloOuterWidth: f32`,
		`,
      ${e.parameterPrefix}HaloRadius: f32`,
		`,
      ${e.parameterPrefix}HaloStrength: f32`,
		...Array.from({ length: e.stopCount }, (t, n) => [
			`,
      ${e.parameterPrefix}StopColor${n}: vec4<f32>`,
			`,
      ${e.parameterPrefix}StopMidpoint${n}: f32`,
			`,
      ${e.parameterPrefix}StopT${n}: f32`
		]).flat()
	]).join(""),
	createSampleExpression: (e, t, n) => {
		let r = n.bindingsByLayerId.get(e.id);
		return r ? ri(r) : Jt();
	},
	createSampleNodes: ({ bindings: e, direction: t, uniforms: n }) => ({ editorProjectionByLayerId: new Map(e.map((e) => {
		let r = n[e.index], i = Yr({
			direction: t,
			spotCenterDirection: r.centerDirection,
			spotRadius: r.radius
		});
		return [e.layer.id, {
			uv: U(i.x, i.y),
			valid: i.z
		}];
	})) }),
	createSampleParameters: (e, t) => Object.fromEntries(e.flatMap((e) => {
		let n = t[e.index];
		return [
			[`${e.parameterPrefix}CenterDirection`, n.centerDirection],
			[`${e.parameterPrefix}Radius`, n.radius],
			[`${e.parameterPrefix}Mode`, n.mode],
			[`${e.parameterPrefix}LightColor`, n.lightColor],
			[`${e.parameterPrefix}Brightness`, n.brightness],
			[`${e.parameterPrefix}CoreRadius`, n.coreRadius],
			[`${e.parameterPrefix}CoreSoftness`, n.coreSoftness],
			[`${e.parameterPrefix}Dispersion`, n.dispersion],
			[`${e.parameterPrefix}DogSpread`, n.dogSpread],
			[`${e.parameterPrefix}DogStrength`, n.dogStrength],
			[`${e.parameterPrefix}DogStretch`, n.dogStretch],
			[`${e.parameterPrefix}GlareSize`, n.glareSize],
			[`${e.parameterPrefix}GlareStrength`, n.glareStrength],
			[`${e.parameterPrefix}GlowSize`, n.glowSize],
			[`${e.parameterPrefix}GlowStrength`, n.glowStrength],
			[`${e.parameterPrefix}HaloInnerWidth`, n.haloInnerWidth],
			[`${e.parameterPrefix}HaloOuterWidth`, n.haloOuterWidth],
			[`${e.parameterPrefix}HaloRadius`, n.haloRadius],
			[`${e.parameterPrefix}HaloStrength`, n.haloStrength],
			...Array.from({ length: e.stopCount }, (t, r) => [
				[`${e.parameterPrefix}StopColor${r}`, n.stops[r].color],
				[`${e.parameterPrefix}StopMidpoint${r}`, n.stops[r].midpoint],
				[`${e.parameterPrefix}StopT${r}`, n.stops[r].t]
			]).flat()
		];
	})),
	createUniforms: $r,
	getTopologyKey: (e) => ({ stopCount: e.params.stops.length }),
	type: "spot",
	updateUniforms: ei
};
I({
	type: "spot",
	sampleCpu: (e, t) => Xr(e, t),
	updateLive: (e, t) => e.applyLayerParams(t),
	wgsl: ii,
	wgslEditorOverlay: !0,
	getTopologyKey: (e) => ii.getTopologyKey(e),
	getLightSource: (e) => ({ direction: [...e.centerDirection] })
});
//#endregion
//#region src/sun-transform.ts
var ai = Math.PI / 12;
function oi(e, t, n) {
	return Math.min(n, Math.max(t, e));
}
function si(e) {
	return e * 180 / Math.PI;
}
function ci(e) {
	return ((e + 180) % 360 + 360) % 360 - 180;
}
function li() {
	return {
		angularRadius: ai,
		aureoleReach: 15,
		aureoleStrength: 1.2,
		baseAngularRadius: ai,
		centerDirection: [
			0,
			0,
			-1
		],
		coronaAxis: 1.1,
		coronaGain: 20,
		coronaSeed: 37,
		coronaStructure: .85,
		exposure: 0,
		occluderLayerId: null
	};
}
function ui(e) {
	let t = e, n = li(), r = Math.max(1e-4, typeof t?.baseAngularRadius == "number" ? t.baseAngularRadius : n.baseAngularRadius);
	return {
		angularRadius: Math.max(1e-4, typeof t?.angularRadius == "number" ? t.angularRadius : r),
		aureoleReach: oi(typeof t?.aureoleReach == "number" ? t.aureoleReach : n.aureoleReach, 1.2, 30),
		aureoleStrength: oi(typeof t?.aureoleStrength == "number" ? t.aureoleStrength : n.aureoleStrength, 0, 6),
		baseAngularRadius: r,
		centerDirection: K(t?.centerDirection, n.centerDirection),
		coronaAxis: oi(typeof t?.coronaAxis == "number" ? t.coronaAxis : n.coronaAxis, 0, Math.PI),
		coronaGain: oi(typeof t?.coronaGain == "number" ? t.coronaGain : n.coronaGain, 0, 26),
		coronaSeed: oi(typeof t?.coronaSeed == "number" ? t.coronaSeed : n.coronaSeed, 0, 100),
		coronaStructure: oi(typeof t?.coronaStructure == "number" ? t.coronaStructure : n.coronaStructure, 0, 1),
		exposure: oi(typeof t?.exposure == "number" ? t.exposure : n.exposure, -2, 24),
		occluderLayerId: typeof t?.occluderLayerId == "string" ? t.occluderLayerId : null,
		...typeof t?.resolvedOccluderAngularRadius == "number" ? { resolvedOccluderAngularRadius: t.resolvedOccluderAngularRadius } : {},
		...t?.resolvedOccluderDirection ? { resolvedOccluderDirection: K(t.resolvedOccluderDirection) } : {}
	};
}
function di(e) {
	let t = K(e.centerDirection);
	return {
		x: ci(si(Math.atan2(t[0], -t[2]))),
		y: si(Math.asin(oi(t[1], -1, 1)))
	};
}
function fi(e, t) {
	return {
		...ui(e),
		centerDirection: yt({
			x: t.x,
			y: oi(t.y, -rt, rt)
		})
	};
}
function pi(e) {
	let t = ui(e);
	return t.angularRadius / t.baseAngularRadius;
}
function mi(e, t) {
	let n = ui(e);
	return {
		...n,
		angularRadius: Math.max(1e-4, n.baseAngularRadius * Math.max(1e-4, t))
	};
}
function hi(e, t) {
	let n = ui(t), r = K(e), i = K(n.centerDirection), a = r[0] * i[0] + r[1] * i[1] + r[2] * i[2];
	return Math.acos(oi(a, -1, 1)) <= n.angularRadius;
}
//#endregion
//#region src/layer-addons/builtins/sun/eclipse.ts
function gi(e, t, n) {
	return Math.min(n, Math.max(t, e));
}
var _i = 16;
function vi(e, t) {
	if (!(Number.isFinite(e) && Number.isFinite(t)) || t <= 0) return 0;
	let n = Math.max(e, 0);
	if (n >= 1 + t) return 0;
	if (t >= 1 && n <= t - 1) return 1;
	if (t < 1 && n <= 1 - t) return t * t;
	let r = Math.acos(gi((n * n + 1 - t * t) / (2 * n), -1, 1)), i = Math.acos(gi((n * n + t * t - 1) / (2 * n * t), -1, 1)), a = .5 * Math.sqrt(Math.max((1 + t - n) * (n + 1 - t) * (n - 1 + t) * (n + 1 + t), 0));
	return gi((r + t * t * i - a) / Math.PI, 0, 1);
}
var yi = {
	active: 0,
	coverage: 0,
	occLocalX: 0,
	occLocalY: 0,
	occRadiusD: 0
};
function bi(e) {
	let t = ui(e), n = t.resolvedOccluderDirection, r = t.resolvedOccluderAngularRadius ?? 0;
	if (!n || !(r > 0)) return yi;
	let i = de(t.centerDirection), a = de(n), o = S(i, a), s = Math.max(t.angularRadius, 1e-6), c = Math.acos(gi(o, -1, 1)) / s, l = r / s;
	if (o <= .05 || c >= 1 + l + 4) return yi;
	let u = vi(c, l), d = ce(a, i, t.angularRadius), f = Math.tan(r) / t.angularRadius;
	return {
		active: 1,
		coverage: u,
		occLocalX: d.x,
		occLocalY: d.y,
		occRadiusD: f
	};
}
var xi = Math.tan(Math.PI / 24);
function Si(e) {
	let t = ui(e), n = bi(t), r = Math.tan(Math.min(t.angularRadius, Math.PI * .9) / 2), i = r * r / (xi * xi), a = 2 ** t.exposure * i * (1 - n.coverage);
	return {
		direction: [...de(t.centerDirection)],
		intensityScale: Number.isFinite(a) ? gi(a, 0, 16) : 1,
		angularRadius: t.angularRadius,
		rendersOwnDisc: !0
	};
}
//#endregion
//#region src/layer-addons/builtins/sun.ts
var Ci = Math.PI * 2, wi = [
	.52,
	.68,
	.82
], Ti = 4, Ei = 10, Di = 6, Oi = .008, ki = 16, Ai = .02;
function ji(e, t) {
	let n = e * 123.34 % 1, r = t * 456.21 % 1;
	n = n < 0 ? n + 1 : n, r = r < 0 ? r + 1 : r;
	let i = n * (n + 45.32) + r * (r + 45.32);
	n += i, r += i;
	let a = n * r % 1;
	return a < 0 ? a + 1 : a;
}
function Mi(e, t) {
	let n = Math.floor(e), r = Math.floor(t), i = e - n, a = t - r;
	i = i * i * (3 - 2 * i), a = a * a * (3 - 2 * a);
	let o = ji(n, r), s = ji(n + 1, r), c = ji(n, r + 1), l = ji(n + 1, r + 1);
	return o + (s - o) * i + (c - o + (o - s + l - c) * i) * a;
}
function Ni(e, t, n) {
	let r = 0, i = 0, a = .5, o = e, s = t;
	for (let e = 0; e < 5 && !(e >= n); e += 1) r += a * Mi(o, s), i += a, o *= 2.03, s *= 2.03, a *= .5;
	return r / Math.max(i, 1e-5);
}
function Pi(e, t, n, r, i) {
	let a = Math.log(t), o = e + (Ni(Math.cos(e) * 4 + n + 77, Math.sin(e) * 4 + n * 1.9, 2) - .5) * .14 * (1 - Math.exp(-2 * a)), s = Ni(Math.cos(o) * 4 + n, Math.sin(o) * 4 + 1.7 * n, 4), c = (1 - Math.abs(2 * s - 1)) ** 3, l = 2.5 + 8 * Ni(Math.cos(e) * 4 + n + 31, Math.sin(e) * 4 + n - 12, 2), u = c * (1 - O(.4 * l, l, t)), d = Ni(Math.cos(e) * 26 + 7 + 1.3 * n, Math.sin(e) * 26 + n, 3), f = (1 - Math.abs(2 * d - 1)) ** 4 * (1 - O(1.08, 2.2, t)), p = O(.18, .72, Ni(Math.cos(e) * 2 + n + 50, Math.sin(e) * 2 + n * .7, 2)), m = Math.abs(Math.cos(e - r)), h = Math.abs(Math.sin(e - r));
	f *= .1 + .9 * m * m * m * m, u *= .25 + .75 * h * h;
	let g = i, _ = 1 + g * ((.12 + 2.8 * u) * (.2 + .8 * p) - 1), v = 1 + g * (.3 + 2.4 * f - 1), y = .0532 * t ** -2.5 * _, b = 1.425 * t ** -7 * _ * v, x = 2.565 * t ** -17 * (1 + g * (.8 + .4 * f - 1)), S = (y + b + x) * 1e-6;
	return [
		S,
		.985 * S,
		.96 * S
	];
}
function Fi(e, t, n) {
	if (t < 1e-9) return e < n ? Math.PI : 0;
	let r = (e * e + t * t - n * n) / (2 * e * t);
	return r <= -1 ? Math.PI : r >= 1 ? 0 : Math.acos(r);
}
function Ii(e, t, n) {
	let r = 2 * Math.min(e, t), i = F(e + t - n, 0, r), a = F(e + t - (Ci - n), 0, r);
	return Math.min(i + a, r);
}
function Li(e, t, n, r, i, a) {
	let o = Fi(e, n, i), s = [
		0,
		0,
		0
	];
	for (let n = Ti; n >= 1; --n) {
		let i = (n - .5) / Ti, c = (n + .5) / Ti, l = Math.sqrt(Math.max(0, 1 - i * i)), u = Math.sqrt(Math.max(0, 1 - c * c)), d = Fi(e, t, n / Ti * r), f = 2 * d - Ii(d, o, a);
		for (let e = 0; e < 3; e += 1) {
			let t = 1 - wi[e] * (1 - l), r = n === Ti ? 0 : 1 - wi[e] * (1 - u);
			s[e] += (t - r) * f;
		}
	}
	return s;
}
function Ri(e, t, n = 0) {
	let r = ui(t), i = bi(r), a = de(r.centerDirection), o = Math.max(r.angularRadius, 1e-4), s = +(S(de(e), a) > 0), c = ce(e, a, o), l = Math.tan(o) / o, u = r.coronaSeed + n * Ai, d = c.d, f = c.x - i.occLocalX, p = c.y - i.occLocalY, m = Math.hypot(f, p), h = 1 - O(l - Oi, l + Oi, d), g = i.active * (1 - O(i.occRadiusD - Oi, i.occRadiusD + Oi, m)), _ = F(d / l), v = Math.sqrt(Math.max(0, 1 - _ * _)), y = h * (1 - g), b = 0;
	d > 1e-9 && m > 1e-9 && (b = Math.acos(F((c.x * f + c.y * p) / (d * m), -1, 1)));
	let x = r.aureoleReach * l, C = Math.max(.25 * Oi, 1e-7), w = [];
	for (let e = 1; e <= Ti; e += 1) {
		let t = e / Ti * l;
		w.push(F(Math.abs(d - t), C, x)), w.push(F(d + t, C, x));
	}
	w.push(F(Math.abs(m - i.occRadiusD), C, x)), w.push(F(m + i.occRadiusD, C, x)), w.sort((e, t) => e - t);
	let T = [
		0,
		0,
		0
	], E = 0, D = C;
	for (let e = 0; e <= Ei; e += 1) {
		let t = e < Ei ? w[e] : x;
		if (t > D) {
			let e = Math.log(t / D);
			for (let t = 0; t < Di; t += 1) {
				let n = (t + .5) / Di, r = D * Math.exp(e * n), a = (1 - O(.25 * x, x, r)) * e / Di, o = Li(r, d, m, l, i.occRadiusD, b);
				T[0] += o[0] * a, T[1] += o[1] * a, T[2] += o[2] * a, E += a;
			}
			D = t;
		}
	}
	let k = Math.max(E, 1e-6) * Ci, A = [
		0,
		0,
		0
	];
	d > 1e-9 && (A = Pi(Math.atan2(c.y, c.x), Math.max(d / l, 1), u, r.coronaAxis, r.coronaStructure));
	let j = 2 ** r.exposure, M = 2 ** (r.exposure + r.coronaGain) * (1 - g), N = [
		0,
		0,
		0
	];
	for (let e = 0; e < 3; e += 1) {
		let t = ((1 - wi[e] * (1 - v)) * y + r.aureoleStrength * T[e] / k) * j + A[e] * M;
		N[e] = t * (1 + t / ki) / (1 + t) * s;
	}
	let P = F(Math.max(N[0], N[1], N[2])), ee = F(Math.max(P, y * s));
	return ee <= 1e-5 ? [
		0,
		0,
		0,
		0
	] : [
		N[0] / ee,
		N[1] / ee,
		N[2] / ee,
		ee
	];
}
var zi = W("\n  fn skyboxStudioSunCorona(\n    phi: f32,\n    x: f32,\n    seed: f32,\n    axis: f32,\n    structure: f32\n  ) -> vec3<f32> {\n    let lx = log(x);\n    let unit = vec2<f32>(cos(phi), sin(phi));\n\n    let driftN = skyboxStudioSunFbm(unit * 4.0 + vec2<f32>(seed + 77.0, seed * 1.9), 2);\n    let lean = (driftN - 0.5) * 0.14 * (1.0 - exp(-2.0 * lx));\n\n    let leaned = vec2<f32>(cos(phi + lean), sin(phi + lean));\n    let nS = skyboxStudioSunFbm(leaned * 4.0 + vec2<f32>(seed, 1.7 * seed), 4);\n    let ridgeS = pow(1.0 - abs(2.0 * nS - 1.0), 3.0);\n    let reach = 2.5 + 8.0 * skyboxStudioSunFbm(unit * 4.0 + vec2<f32>(seed + 31.0, seed - 12.0), 2);\n    var streamer = ridgeS * (1.0 - smoothstep(0.4 * reach, reach, x));\n\n    let nP = skyboxStudioSunFbm(unit * 26.0 + vec2<f32>(7.0 + 1.3 * seed, seed), 3);\n    var plume = pow(1.0 - abs(2.0 * nP - 1.0), 4.0) * (1.0 - smoothstep(1.08, 2.2, x));\n\n    let holes = smoothstep(0.18, 0.72,\n      skyboxStudioSunFbm(unit * 2.0 + vec2<f32>(seed + 50.0, seed * 0.7), 2));\n\n    let ca = abs(cos(phi - axis));\n    let sa = abs(sin(phi - axis));\n    plume = plume * mix(0.10, 1.0, ca * ca * ca * ca);\n    streamer = streamer * mix(0.25, 1.0, sa * sa);\n\n    let S = mix(1.0, (0.12 + 2.8 * streamer) * mix(0.20, 1.0, holes), structure);\n    let P = mix(1.0, 0.30 + 2.4 * plume, structure);\n\n    let f = 0.0532 * pow(x, -2.5) * S;\n    let k1 = 1.425 * pow(x, -7.0) * S * P;\n    let k2 = 2.565 * pow(x, -17.0) * mix(1.0, 0.80 + 0.4 * plume, structure);\n    return vec3<f32>(1.0, 0.985, 0.96) * (f + k1 + k2) * 0.000001;\n  }\n", [W("\n  fn skyboxStudioSunFbm(p: vec2<f32>, octaves: i32) -> f32 {\n    var s = 0.0;\n    var n = 0.0;\n    var a = 0.5;\n    var q = p;\n    for (var i: i32 = 0; i < 5; i++) {\n      if (i >= octaves) { break; }\n      s = s + a * skyboxStudioSunVnoise(q);\n      n = n + a;\n      q = q * 2.03;\n      a = a * 0.5;\n    }\n    return s / max(n, 0.00001);\n  }\n", [W("\n  fn skyboxStudioSunVnoise(p: vec2<f32>) -> f32 {\n    let i = floor(p);\n    var f = fract(p);\n    f = f * f * (3.0 - 2.0 * f);\n    let a = skyboxStudioSunHash21(i);\n    let b = skyboxStudioSunHash21(i + vec2<f32>(1.0, 0.0));\n    let c = skyboxStudioSunHash21(i + vec2<f32>(0.0, 1.0));\n    let d = skyboxStudioSunHash21(i + vec2<f32>(1.0, 1.0));\n    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);\n  }\n", [W("\n  fn skyboxStudioSunHash21(p: vec2<f32>) -> f32 {\n    var q = fract(p * vec2<f32>(123.34, 456.21));\n    q = q + dot(q, q + 45.32);\n    return fract(q.x * q.y);\n  }\n")])])]), Bi = W("\n  fn skyboxStudioSunLitMeasure(\n    r: f32,\n    ds: f32,\n    dm: f32,\n    sunR: f32,\n    moonR: f32,\n    delta: f32\n  ) -> vec3<f32> {\n    let LIMB = vec3<f32>(0.52, 0.68, 0.82);\n    let moonArc = skyboxStudioSunArcHalf(r, dm, moonR);\n    var lit = vec3<f32>(0.0);\n    for (var k: i32 = 4; k >= 1; k--) {\n      let tA = (f32(k) - 0.5) / 4.0;\n      let tB = (f32(k) + 0.5) / 4.0;\n      let iA = vec3<f32>(1.0) - LIMB * (1.0 - sqrt(max(0.0, 1.0 - tA * tA)));\n      var iB = vec3<f32>(0.0);\n      if (k != 4) {\n        iB = vec3<f32>(1.0) - LIMB * (1.0 - sqrt(max(0.0, 1.0 - tB * tB)));\n      }\n      let sunArc = skyboxStudioSunArcHalf(r, ds, (f32(k) / 4.0) * sunR);\n      lit = lit + (iA - iB) * (2.0 * sunArc - skyboxStudioSunArcOverlap(sunArc, moonArc, delta));\n    }\n    return lit;\n  }\n", [W("\n  fn skyboxStudioSunArcHalf(r: f32, d: f32, bigR: f32) -> f32 {\n    if (d < 0.000000001) {\n      return select(0.0, 3.14159265359, r < bigR);\n    }\n    let c = (r * r + d * d - bigR * bigR) / (2.0 * r * d);\n    if (c <= -1.0) { return 3.14159265359; }\n    if (c >= 1.0) { return 0.0; }\n    return acos(c);\n  }\n"), W("\n  fn skyboxStudioSunArcOverlap(a: f32, b: f32, delta: f32) -> f32 {\n    let mn = 2.0 * min(a, b);\n    let o1 = clamp(a + b - delta, 0.0, mn);\n    let o2 = clamp(a + b - (6.28318530718 - delta), 0.0, mn);\n    return min(o1 + o2, mn);\n  }\n")]), Vi = W(`
  fn skyboxStudioSunSample(
    direction: vec3<f32>,
    centerDirection: vec3<f32>,
    radius: f32,
    sunRD: f32,
    aureoleStrength: f32,
    reachD: f32,
    exposure: f32,
    coronaGain: f32,
    coronaStructure: f32,
    seed: f32,
    axis: f32,
    eclipseActive: f32,
    occLocalX: f32,
    occLocalY: f32,
    occRadiusD: f32
  ) -> vec4<f32> {
    let sunCenter = normalize(centerDirection);
    let tangentX = normalize(cross(vec3<f32>(0.0, 1.0, 0.0), sunCenter));
    let tangentY = normalize(cross(sunCenter, tangentX));
    let facing = select(0.0, 1.0, dot(normalize(direction), sunCenter) > 0.0);
    let denom = max(dot(normalize(direction), sunCenter), 0.000001);
    let p = vec2<f32>(
      dot(normalize(direction), tangentX) / denom / max(radius, 0.0001),
      dot(normalize(direction), tangentY) / denom / max(radius, 0.0001)
    );

    let occPos = vec2<f32>(occLocalX, occLocalY);
    let ds = length(p);
    let dm = length(p - occPos);
    let e = ${Oi};

    let sunMask = 1.0 - smoothstep(sunRD - e, sunRD + e, ds);
    let moonMask = eclipseActive * (1.0 - smoothstep(occRadiusD - e, occRadiusD + e, dm));
    let t = clamp(ds / sunRD, 0.0, 1.0);
    let mu = sqrt(max(0.0, 1.0 - t * t));
    let LIMB = vec3<f32>(0.52, 0.68, 0.82);
    let diskFactor = sunMask * (1.0 - moonMask);
    let disk = (vec3<f32>(1.0) - LIMB * (1.0 - mu)) * diskFactor;

    var delta = 0.0;
    if (ds > 0.000000001 && dm > 0.000000001) {
      delta = acos(clamp(dot(-p / ds, (occPos - p) / dm), -1.0, 1.0));
    }

    let rMax = reachD;
    let rMin = max(0.25 * e, 0.0000001);

    var bp: array<f32, 10>;
    for (var k: i32 = 1; k <= 4; k++) {
      let shellRadius = (f32(k) / 4.0) * sunRD;
      bp[2 * (k - 1)] = clamp(abs(ds - shellRadius), rMin, rMax);
      bp[2 * (k - 1) + 1] = clamp(ds + shellRadius, rMin, rMax);
    }
    bp[8] = clamp(abs(dm - occRadiusD), rMin, rMax);
    bp[9] = clamp(dm + occRadiusD, rMin, rMax);

    for (var i: i32 = 1; i < 10; i++) {
      let key = bp[i];
      var j: i32 = i - 1;
      loop {
        if (j < 0) { break; }
        if (bp[j] <= key) { break; }
        bp[j + 1] = bp[j];
        j = j - 1;
      }
      bp[j + 1] = key;
    }

    var aureole = vec3<f32>(0.0);
    var total = 0.0;
    var prev = rMin;
    for (var i: i32 = 0; i <= 10; i++) {
      var next = rMax;
      if (i < 10) { next = bp[i]; }
      if (next > prev) {
        let logWidth = log(next / prev);
        for (var s: i32 = 0; s < 6; s++) {
          let f = (f32(s) + 0.5) / 6.0;
          let r = prev * exp(logWidth * f);
          let w = 1.0 - smoothstep(0.25 * rMax, rMax, r);
          let dw = w * logWidth / 6.0;
          aureole = aureole + skyboxStudioSunLitMeasure(r, ds, dm, sunRD, occRadiusD, delta) * dw;
          total = total + dw;
        }
        prev = next;
      }
    }
    aureole = aureole / (max(total, 0.000001) * 6.28318530718);

    var corona = vec3<f32>(0.0);
    if (ds > 0.000000001) {
      corona = skyboxStudioSunCorona(atan2(p.y, p.x), max(ds / sunRD, 1.0), seed, axis, coronaStructure);
    }

    var c = (disk + aureoleStrength * aureole) * exp2(exposure)
          + corona * exp2(exposure + coronaGain) * (1.0 - moonMask);
    c = c * (1.0 + c / ${ki}.0) / (1.0 + c) * facing;

    let chromaticAlpha = clamp(max(max(c.r, c.g), c.b), 0.0, 1.0);
    let alpha = clamp(max(chromaticAlpha, diskFactor * facing), 0.0, 1.0);
    return vec4<f32>(c / max(alpha, 0.00001), alpha);
  }
`, [Bi, zi]);
function Hi(e) {
	let t = ui(e), n = bi(t), r = Math.max(t.angularRadius, 1e-4), i = Math.tan(r) / r;
	return {
		aureoleStrength: t.aureoleStrength,
		centerDirection: new R.Vector3(...t.centerDirection).normalize(),
		coronaAxis: t.coronaAxis,
		coronaGain: t.coronaGain,
		coronaSeed: t.coronaSeed,
		coronaStructure: t.coronaStructure,
		eclipseActive: n.active,
		exposure: t.exposure,
		occLocalX: n.occLocalX,
		occLocalY: n.occLocalY,
		occRadiusD: n.occRadiusD,
		radius: r,
		reachD: t.aureoleReach * i,
		sunRadiusD: i
	};
}
function Ui(e) {
	return e.map((e) => {
		let t = Hi(e.layer.params);
		return {
			aureoleStrength: H(t.aureoleStrength),
			centerDirection: H(t.centerDirection),
			coronaAxis: H(t.coronaAxis),
			coronaGain: H(t.coronaGain),
			coronaStructure: H(t.coronaStructure),
			eclipseActive: H(t.eclipseActive),
			exposure: H(t.exposure),
			layerId: e.layer.id,
			occLocalX: H(t.occLocalX),
			occLocalY: H(t.occLocalY),
			occRadiusD: H(t.occRadiusD),
			radius: H(t.radius),
			reachD: H(t.reachD),
			seed: H(t.coronaSeed),
			seedBase: t.coronaSeed,
			sunRadiusD: H(t.sunRadiusD)
		};
	});
}
function Wi(e, t) {
	let n = e.find((e) => e.layerId === t.id);
	if (!n) return;
	let r = Hi(t.params);
	n.aureoleStrength.value = r.aureoleStrength, n.centerDirection.value.copy(r.centerDirection), n.coronaAxis.value = r.coronaAxis, n.coronaGain.value = r.coronaGain, n.coronaStructure.value = r.coronaStructure, n.eclipseActive.value = r.eclipseActive, n.exposure.value = r.exposure, n.occLocalX.value = r.occLocalX, n.occLocalY.value = r.occLocalY, n.occRadiusD.value = r.occRadiusD, n.radius.value = r.radius, n.reachD.value = r.reachD, n.seedBase = r.coronaSeed, n.seed.value = r.coronaSeed, n.sunRadiusD.value = r.sunRadiusD;
}
function Gi(e, t) {
	e.forEach((e) => {
		e.seed.value = e.seedBase + t * Ai;
	});
}
function Ki(e) {
	let t = [];
	function n(e) {
		e.forEach((e) => {
			if (e.enabled) {
				if (e.type === "group") {
					n(e.children);
					return;
				}
				if (e.type === "sun") {
					let n = t.length;
					t.push({
						index: n,
						layer: e,
						parameterName: `sunLayer${n}`
					});
				}
			}
		});
	}
	return n(e), t;
}
I({
	type: "sun",
	sampleCpu: (e, t) => Ri(e, t),
	updateLive: (e, t) => e.applyLayerParams(t),
	wgsl: {
		collect: Ki,
		createParameterDeclarations: (e) => e.map((e) => `,\n      ${e.parameterName}: vec4<f32>`).join(""),
		createSampleExpression: (e, t, n) => {
			let r = n.bindingsByLayerId.get(e.id);
			return r ? `effectColor = ${r.parameterName};` : Jt();
		},
		createSampleNodes: ({ bindings: e, direction: t, uniforms: n }) => {
			let r = Object.fromEntries(e.map((e) => {
				let r = n[e.index], i = Vi({
					direction: t,
					centerDirection: r.centerDirection,
					radius: r.radius,
					sunRD: r.sunRadiusD,
					aureoleStrength: r.aureoleStrength,
					reachD: r.reachD,
					exposure: r.exposure,
					coronaGain: r.coronaGain,
					coronaStructure: r.coronaStructure,
					seed: r.seed,
					axis: r.coronaAxis,
					eclipseActive: r.eclipseActive,
					occLocalX: r.occLocalX,
					occLocalY: r.occLocalY,
					occRadiusD: r.occRadiusD
				});
				return [e.parameterName, i];
			}));
			return {
				editorProjectionByLayerId: new Map(e.map((e) => {
					let r = n[e.index], i = Yr({
						direction: t,
						spotCenterDirection: r.centerDirection,
						spotRadius: r.radius
					});
					return [e.layer.id, {
						uv: U(i.x, i.y),
						valid: i.z
					}];
				})),
				sampleNodesByParameterName: r
			};
		},
		createSampleParameters: (e, t, n) => n?.sampleNodesByParameterName ?? {},
		createUniforms: Ui,
		getTopologyKey: () => ({}),
		type: "sun",
		updateTime: Gi,
		updateUniforms: Wi
	},
	wgslEditorOverlay: !0,
	getTopologyKey: () => ({}),
	getLightSource: (e) => Si(e),
	consumesLightSources: !0,
	isAnimated: () => !0
});
//#endregion
//#region src/layer-addons/builtins/starfield.ts
function qi(e) {
	let t = [];
	function n(e) {
		e.forEach((e) => {
			if (e.enabled) {
				if (e.type === "group") {
					n(e.children);
					return;
				}
				if (e.type === "starfield") {
					let n = t.length;
					t.push({
						index: n,
						layer: e,
						parameterName: `starfieldLayer${n}`
					});
				}
			}
		});
	}
	return n(e), t;
}
function Ji(e) {
	e.userData.starfieldRenderTarget || e.dispose();
}
function Yi(e, t) {
	return e.get(t.id) ?? Qn;
}
function Xi(e, t) {
	e.forEach((e, n) => {
		e.textureNode.value = t.get(n) ?? Qn;
	});
}
function Zi(e, t) {
	e.forEach((e, n) => {
		e.screenTextureNode.value = t.get(n) ?? Qn;
	});
}
var Qi = W("\n  fn skyboxStudioDirectionToSourceStarfieldUv(direction: vec3<f32>) -> vec2<f32> {\n    let normalizedDirection = normalize(direction);\n    let theta = atan2(normalizedDirection.x, normalizedDirection.z);\n    let u = fract(theta / 6.283185307179586 + 0.5);\n    let v = acos(clamp(normalizedDirection.y, -1.0, 1.0)) / 3.141592653589793;\n\n    return vec2<f32>(u, v);\n  }\n"), $i = W("\n  fn skyboxStudioCombineStarfieldSample(\n    backdrop: vec4<f32>,\n    screenStars: vec4<f32>\n  ) -> vec4<f32> {\n    return vec4<f32>(backdrop.rgb + screenStars.rgb, max(backdrop.a, screenStars.a));\n  }\n");
I({
	type: "starfield",
	updateLive: (e, t) => {
		e.applyLayerParams(t), e.scheduleResourceBake(t.id, t.params);
	},
	wgsl: {
		collect: qi,
		createParameterDeclarations: (e) => e.map((e) => `,
      ${e.parameterName}: vec4<f32>`).join(""),
		createSampleExpression: (e, t, n) => {
			let r = n.bindingsByLayerId.get(e.id);
			return r ? `effectColor = ${r.parameterName};` : Jt();
		},
		createSampleNodes: ({ bindings: e, direction: t, imageTextures: n, resourceTextures: r }) => {
			let i = n, a = /* @__PURE__ */ new Map(), o = Object.fromEntries(e.map((e) => {
				let n = Qi({ direction: t }), o = Ke(Yi(i, e.layer), n).setName(`starfieldTexture${e.index}`);
				o.getUniformHash = () => `skybox-starfield-texture:${e.layer.id}`;
				let s = Ke(r.get(e.layer.id) ?? Qn, ze).setName(`starfieldScreenTexture${e.index}`);
				s.getUniformHash = () => `skybox-starfield-screen-texture:${e.layer.id}`;
				let c = $i({
					backdrop: o,
					screenStars: s
				});
				return a.set(e.layer.id, {
					sampleNode: c,
					screenTextureNode: s,
					textureNode: o
				}), [e.parameterName, c];
			}));
			return {
				sampleData: a,
				sampleNodesByLayerId: Object.fromEntries(e.map((e) => [e.layer.id, o[e.parameterName]])),
				sampleNodesByParameterName: o,
				textureSlots: Object.fromEntries(Array.from(a.entries()).map(([e, t]) => [e, t.textureNode]))
			};
		},
		createSampleParameters: (e, t, n) => n?.sampleNodesByParameterName ?? {},
		createUniforms: () => [],
		getTopologyKey: () => ({}),
		type: "starfield",
		updateUniforms: () => {}
	},
	getTopologyKey: () => ({})
});
//#endregion
//#region src/evaluator.ts
function ea(e, t, n = {}) {
	let r = L(t.type);
	return r?.sampleCpu ? r.sampleCpu(e, t.params, {
		layerId: t.id,
		sampleHeight: n.sampleHeight,
		starfieldBakes: n.starfieldBakes
	}) : [
		0,
		0,
		0,
		0
	];
}
function ta(e, t, n = {}) {
	return t.filter((e) => e.enabled).reverse().reduce((t, r) => {
		let i = r.type === "group" ? [...ta(e, r.children, n), 1] : ea(e, r, n), a = F(i[3] * (r.opacity / 100));
		return P(t, [
			i[0],
			i[1],
			i[2]
		], a, r.blendMode);
	}, [
		0,
		0,
		0
	]);
}
function na(e, t) {
	for (let n of e) if (n.type === "group") {
		if (n.id === t) return n;
		let e = na(n.children, t);
		if (e) return e;
	}
	return null;
}
function ra(e, t, n = {}) {
	let r = Bt(e), i = n.targetGroupId ? na(r.nodes, n.targetGroupId) : null;
	return ta(t, n.targetGroupId ? i ? [i] : [] : r.nodes, n);
}
//#endregion
//#region src/baking/bake.ts
var ia = 1024, aa = "0.1.1", oa = /* @__PURE__ */ new Map(), sa = /* @__PURE__ */ new Map();
function ca(e = {}) {
	let t = Math.max(.1, e.dpr ?? 1), n = Math.max(1, Math.floor((e.width ?? 1024) * t)), r = Math.max(1, Math.floor((e.height ?? n / 2) * t));
	return {
		cache: e.cache ?? !0,
		dpr: t,
		height: r,
		targetGroupId: e.targetGroupId,
		width: n
	};
}
function la(e, t) {
	return N(JSON.stringify({
		manifest: e,
		options: t,
		runtimeVersion: aa
	}));
}
function ua() {
	oa.clear(), sa.clear();
}
function da(e, t = []) {
	return e.forEach((e) => {
		if (e.enabled) {
			if (e.type === "group") {
				da(e.children, t);
				return;
			}
			e.type === "starfield" && t.push(e);
		}
	}), t;
}
function fa(e, t) {
	for (let n of e) {
		if (n.type !== "group") continue;
		if (n.id === t) return n;
		let e = fa(n.children, t);
		if (e) return e;
	}
	return null;
}
function pa(e) {
	return e.some((e) => e.enabled && (e.type === "moon" || e.type === "group" && pa(e.children)));
}
function ma(e, t, n, r, i) {
	let a = da(r ? fa(e.nodes, r)?.children ?? [] : e.nodes);
	if (a.length === 0) return;
	let o = /* @__PURE__ */ new Map();
	return a.forEach((e) => {
		let r = i?.get(e.id);
		if (r) {
			o.set(e.id, r);
			return;
		}
		let a = ie(e.params, t, n), s = sa.get(a), c = s ?? k(e.params, t, n);
		s || sa.set(a, c), o.set(e.id, c);
	}), o;
}
function ha(e, t = {}) {
	let n = Bt(e), r = ca(t);
	if (pa(r.targetGroupId ? fa(n.nodes, r.targetGroupId)?.children ?? [] : n.nodes)) throw Error("Moon layers require WebGPU compute and are not supported by the CPU baker.");
	let i = r.cache ? la(n, r) : null;
	if (i) {
		let e = oa.get(i);
		if (e) return {
			...e,
			data: new Uint8ClampedArray(e.data)
		};
	}
	let { height: a, targetGroupId: o, width: s } = r, c = ma(n, s, a, o, t.starfieldBakes), l = new Uint8ClampedArray(s * a * 4);
	for (let e = 0; e < a; e += 1) {
		let t = (e + .5) / a;
		for (let r = 0; r < s; r += 1) {
			let [i, u, d] = pe(ra(n, g((r + .5) / s, t), {
				sampleHeight: a,
				starfieldBakes: c,
				targetGroupId: o
			})), f = (e * s + r) * 4;
			l[f] = i, l[f + 1] = u, l[f + 2] = d, l[f + 3] = 255;
		}
	}
	let u = {
		data: l,
		height: a,
		width: s
	};
	return i && oa.set(i, {
		...u,
		data: new Uint8ClampedArray(l)
	}), u;
}
//#endregion
//#region src/skybox/equirect-orientation.ts
var ga = "\n  let n = normalize(direction);\n  let longitude = atan2(n.x, -n.z);\n  let latitude = asin(clamp(n.y, -1.0, 1.0));\n  let fullUv = vec2<f32>(\n    longitude / 6.283185307179586 + 0.5,\n    latitude / 3.141592653589793 + 0.5\n  );\n", _a = W(`
  fn skyboxStudioDirectionToEquirectUv(direction: vec3<f32>) -> vec2<f32> {
    ${ga}
    return fullUv;
  }
`);
W("\n  fn skyboxStudioEquirectUvToDirection(uv: vec2<f32>) -> vec3<f32> {\n    let lambda = (uv.x - 0.5) * 6.283185307179586;\n    let phi = (uv.y - 0.5) * 3.141592653589793;\n    let cosPhi = cos(phi);\n\n    return normalize(vec3<f32>(cosPhi * sin(lambda), sin(phi), -cosPhi * cos(lambda)));\n  }\n");
var va = W("\n  fn skyboxStudioCoverageUvToDirection(\n    quadUv: vec2<f32>,\n    uvMin: vec2<f32>,\n    uvSize: vec2<f32>,\n    flipV: f32\n  ) -> vec3<f32> {\n    let v = mix(quadUv.y, 1.0 - quadUv.y, flipV);\n    // fract on U so a band straddling the +/-180 seam (uvMin + uvSize > 1) wraps correctly.\n    let u = fract(uvMin.x + quadUv.x * uvSize.x);\n    let uv = vec2<f32>(u, uvMin.y + v * uvSize.y);\n    let lambda = (uv.x - 0.5) * 6.283185307179586;\n    let phi = (uv.y - 0.5) * 3.141592653589793;\n    let cosPhi = cos(phi);\n\n    return normalize(vec3<f32>(cosPhi * sin(lambda), sin(phi), -cosPhi * cos(lambda)));\n  }\n"), ya = W(`
  fn skyboxStudioCoverageSampleUv(
    direction: vec3<f32>,
    uvMin: vec2<f32>,
    uvSize: vec2<f32>,
    fullAxis: vec2<f32>,
    edgeFalloff: vec2<f32>
  ) -> vec3<f32> {
    ${ga}
    let u = fract(fullUv.x - uvMin.x) / max(uvSize.x, 1e-6);
    let v = (fullUv.y - uvMin.y) / max(uvSize.y, 1e-6);
    let eu = max(edgeFalloff.x, 1e-6);
    let ev = max(edgeFalloff.y, 1e-6);
    let maskU = smoothstep(0.0, eu, u) * (1.0 - smoothstep(1.0 - eu, 1.0, u));
    let maskV = smoothstep(0.0, ev, v) * (1.0 - smoothstep(1.0 - ev, 1.0, v));

    return vec3<f32>(
      u,
      v,
      mix(maskU, 1.0, fullAxis.x) * mix(maskV, 1.0, fullAxis.y)
    );
  }
`), ba = 2;
function xa(e) {
	return new R.Vector2(2 / Math.max(1, e.config.azimuthSpanDeg), 2 / Math.max(1, e.config.altitudeSpanDeg));
}
function Sa(e) {
	return new R.Vector2(+!!e.wrapsHorizontally, +(e.config.altitudeSpanDeg >= 179.999));
}
var Ca = /* @__PURE__ */ new WeakMap(), wa = !1;
function Ta(e) {
	let t = e;
	return !!(t && typeof t.render == "function" && typeof t.setRenderTarget == "function" && typeof t.getRenderTarget == "function" && typeof t.readRenderTargetPixelsAsync == "function");
}
function Ea(e) {
	if (!Ta(e)) return wa || (wa = !0, console.warn("skybox-studio-runtime: renderer cannot read back pixels, assuming no equirect V flip.")), Promise.resolve({ flipV: !1 });
	let t = Ca.get(e);
	if (t) return t;
	let n = Da(e).catch((e) => (console.warn("skybox-studio-runtime: equirect orientation probe failed.", e), { flipV: !1 }));
	return Ca.set(e, n), n;
}
async function Da(e) {
	let t = new R.Scene(), n = new R.OrthographicCamera(-1, 1, 1, -1, 0, 1), r = new R.PlaneGeometry(2, 2), i = Oa(4, 4), a = Oa(1, 1), o = new Ze(), s = Ie.xy.mul(.5).add(.5);
	o.side = R.DoubleSide, o.depthTest = !1, o.depthWrite = !1, o.colorNode = Ye(s.y, s.y, s.y, 1);
	let c = new Ze();
	c.side = R.DoubleSide, c.depthTest = !1, c.depthWrite = !1;
	let l = e.getRenderTarget(), u = e.autoClear;
	try {
		let s = new R.Mesh(r, o);
		s.frustumCulled = !1, t.add(s), e.autoClear = !0, e.setRenderTarget(i), e.render(t, n), c.colorNode = Ke(i.texture, U(.5, 1)), s.material = c, e.setRenderTarget(a), e.render(t, n);
		let l = await e.readRenderTargetPixelsAsync(a, 0, 0, 1, 1), u = new Uint8Array(l.buffer, l.byteOffset, l.byteLength);
		return t.remove(s), { flipV: u[0] < 128 };
	} finally {
		e.setRenderTarget(l), e.autoClear = u, i.dispose(), a.dispose(), r.dispose(), o.dispose(), c.dispose();
	}
}
function Oa(e, t) {
	let n = new R.RenderTarget(e, t, {
		depthBuffer: !1,
		format: R.RGBAFormat,
		generateMipmaps: !1,
		magFilter: R.NearestFilter,
		minFilter: R.NearestFilter,
		stencilBuffer: !1,
		type: R.UnsignedByteType
	});
	return n.texture.colorSpace = R.NoColorSpace, n.texture.generateMipmaps = !1, n;
}
//#endregion
//#region src/skybox/composition.ts
function ka(e) {
	return e.filter((e) => e.enabled).reverse();
}
function Aa(e) {
	switch (e) {
		case "darken": return 1;
		case "multiply": return 2;
		case "color-burn": return 3;
		case "lighten": return 4;
		case "screen": return 5;
		case "color-dodge": return 6;
		case "overlay": return 7;
		case "soft-light": return 8;
		case "hard-light": return 9;
		case "difference": return 10;
		case "exclusion": return 11;
		default: return 0;
	}
}
function ja(e) {
	return {
		blendMode: Aa(e.blendMode),
		opacity: F(e.opacity / 100)
	};
}
function Ma(e) {
	return `select(1.055 * pow(${e}, ${Gt(1 / 2.4)}) - ${Gt(.055)}, ${e} * 12.92, ${e} <= ${Gt(.0031308)})`;
}
function Na(e) {
	return `select(pow((${e} + ${Gt(.055)}) / ${Gt(1.055)}, ${Gt(2.4)}), ${e} / 12.92, ${e} <= ${Gt(.04045)})`;
}
function Pa(e) {
	let t = Gt(1), n = Gt(.5), r = Gt(0), i = "blendSource", a = "blendBackdrop";
	switch (e) {
		case "darken": return `min(${a}, ${i})`;
		case "multiply": return `${a} * ${i}`;
		case "color-burn": return qt(`${a} == ${t}`, t, qt(`${i} == ${r}`, r, `${t} - min(${t}, (${t} - ${a}) / ${i})`));
		case "lighten": return `max(${a}, ${i})`;
		case "screen": return `${a} + ${i} - ${a} * ${i}`;
		case "color-dodge": return qt(`${a} == ${r}`, r, qt(`${i} == ${t}`, t, `min(${t}, ${a} / (${t} - ${i}))`));
		case "overlay": return qt(`${a} <= ${n}`, `2.0 * ${a} * ${i}`, `${t} - 2.0 * (${t} - ${a}) * (${t} - ${i})`);
		case "soft-light": return qt(`${i} <= ${n}`, `${a} - (${t} - 2.0 * ${i}) * ${a} * (${t} - ${a})`, `${a} + (2.0 * ${i} - ${t}) * (softLightD - ${a})`);
		case "hard-light": return qt(`${i} <= ${n}`, `2.0 * ${a} * ${i}`, `${a} + (2.0 * ${i} - ${t}) - ${a} * (2.0 * ${i} - ${t})`);
		case "difference": return `abs(${a} - ${i})`;
		case "exclusion": return `${a} + ${i} - 2.0 * ${a} * ${i}`;
		default: return i;
	}
}
function Fa() {
	return `let softLightD = ${qt("blendBackdrop <= vec3<f32>(0.25)", "((16.0 * blendBackdrop - vec3<f32>(12.0)) * blendBackdrop + vec3<f32>(4.0)) * blendBackdrop", "sqrt(blendBackdrop)")};`;
}
function Ia(e, t) {
	let n = Aa(t);
	return `${e} >= ${q(n - .5)} && ${e} < ${q(n + .5)}`;
}
function La(e) {
	let t = [
		"darken",
		"multiply",
		"color-burn",
		"lighten",
		"screen",
		"color-dodge",
		"overlay",
		"soft-light",
		"hard-light",
		"difference",
		"exclusion"
	].map((t, n) => `${n === 0 ? "if" : "else if"} (${Ia(e, t)}) {
            blendedSrgb = ${Pa(t)};
          }`).join("\n");
	return `let blendSourceLinear = clamp(effectColor.rgb, vec3<f32>(0.0), vec3<f32>(1.0));
        ${Kt("blendedColor", "vec3<f32>", "blendSourceLinear")}
        if (${e} >= ${q(.5)}) {
          let blendBackdropLinear = clamp(composedColor, vec3<f32>(0.0), vec3<f32>(1.0));
          let blendBackdrop = ${Ma("blendBackdropLinear")};
          let blendSource = ${Ma("blendSourceLinear")};
          ${Fa()}
          ${Kt("blendedSrgb", "vec3<f32>", "blendSource")}
          ${t}
          let blendedSrgbClamped = clamp(blendedSrgb, vec3<f32>(0.0), vec3<f32>(1.0));
          blendedColor = ${Na("blendedSrgbClamped")};
        }`;
}
function Ra(e, t, n, r = 0) {
	return ka(e).map((e, i) => {
		let a = e.type === "group" ? `effectColor = vec4<f32>(groupColor${r}_${i}, 1.0);` : Ba(e, n), o = `groupColor${r}_${i}`, s = t.get(e.id), c = s ? `${s.parameterPrefix}Opacity` : q(e.opacity / 100), l = s ? `${s.parameterPrefix}BlendMode` : q(Aa(e.blendMode));
		return `{
        ${e.type === "group" ? `${Kt(o, "vec3<f32>", "vec3<f32>(0.0)")}
        {
          ${Kt("previousComposedColor", "vec3<f32>", "composedColor")}
          composedColor = vec3<f32>(0.0);
          ${Ra(e.children, t, n, r + 1)}
          ${o} = composedColor;
          composedColor = previousComposedColor;
        }` : ""}
        ${Kt("effectColor", "vec4<f32>", "vec4<f32>(0.0)")}
        ${a}
        let sourceAlpha = clamp(effectColor.a * ${c}, 0.0, 1.0);
        ${La(l)}
        composedColor = clamp(
          blendedColor * sourceAlpha + composedColor * (1.0 - sourceAlpha),
          vec3<f32>(0.0),
          vec3<f32>(1.0)
        );
      }`;
	}).join("\n");
}
function za(e) {
	return new Map(e.map((e) => [e.layer.id, e]));
}
function Ba(e, t) {
	let n = t.adapters.get(e.type);
	return n ? n.adapter.createSampleExpression(e, "wgsl", { bindingsByLayerId: n.bindingsByLayerId }) : Jt();
}
//#endregion
//#region src/skybox/materials.ts
function Va(e) {
	return e.map((e) => {
		let t = ja(e.node);
		return {
			blendMode: H(t.blendMode),
			nodeId: e.node.id,
			opacity: H(t.opacity)
		};
	});
}
function Ha(e, t) {
	for (let n of e) if (n.enabled) {
		if (n.id === t) return n;
		if (n.type === "group") {
			let e = Ha(n.children, t);
			if (e) return e;
		}
	}
	return null;
}
function Ua(e, t) {
	e.forEach((e) => {
		let n = Ha(t.nodes, e.nodeId);
		if (!n) return;
		let r = ja(n);
		e.opacity.value = r.opacity, e.blendMode.value = r.blendMode;
	});
}
function Wa(e, t) {
	let n = e.find((e) => e.nodeId === t.id);
	if (!n) return;
	let r = ja(t);
	n.opacity.value = r.opacity, n.blendMode.value = r.blendMode;
}
function Ga(e, t) {
	e.userData.applyCompositionParams = t;
}
function Ka(e, t) {
	e.userData.applyLayerComposition = t;
}
function qa(e) {
	let t = [];
	function n(e) {
		ka(e).forEach((e) => {
			let r = t.length;
			t.push({
				index: r,
				node: e,
				parameterPrefix: `compositionNode${r}`
			}), e.type === "group" && n(e.children);
		});
	}
	return n(e), t;
}
function Ja(e) {
	return new Map(e.map((e) => [e.node.id, e]));
}
function Ya() {
	return v().map((e) => e.wgsl).filter((e) => !!e);
}
function Xa(e, t, n, r, i, a, o, s) {
	let c = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), u = {}, d = {};
	return Ya().forEach((a) => {
		let f = a.collect(e.nodes), p = a.createUniforms(f), m = a.createSampleNodes?.({
			bindings: f,
			direction: t,
			imageTextures: a.type === "starfield" ? r : n,
			resourceTextures: a.type === "clouds" ? o : a.type === "moon" ? s : a.type === "starfield" ? i : /* @__PURE__ */ new Map(),
			uniforms: p
		}), h = {
			adapter: a,
			bindings: f,
			bindingsByLayerId: za(f),
			samples: m,
			uniforms: p
		};
		m?.editorProjectionByLayerId && m.editorProjectionByLayerId.forEach((e, t) => {
			l.set(t, e);
		}), m?.textureSlots && Object.assign(d, m.textureSlots), Object.assign(u, a.createSampleParameters?.(f, p, m) ?? {}), c.set(a.type, h);
	}), {
		adapters: c,
		editorProjectionByLayerId: l,
		sampleParameters: u,
		textureSlotsByLayerId: d
	};
}
function Za(e, t) {
	return e.adapters.get(t);
}
function Qa(e, t) {
	e.forEach((e) => {
		if (e.enabled) {
			if (e.type === "group") {
				Qa(e.children, t);
				return;
			}
			t(e);
		}
	});
}
function $a(e, t) {
	let n = e.adapters.get(t.type);
	n && n.adapter.updateUniforms(n.uniforms, t);
}
function eo(e, t, n) {
	let r = Ja(n), i = Ra(e.nodes, r, t);
	return W(`
    fn skyboxStudioSample(
      direction: vec3<f32>${Array.from(t.adapters.values()).map((e) => e.adapter.createParameterDeclarations(e.bindings)).join("")}${n.flatMap((e) => [`,
      ${e.parameterPrefix}Opacity: f32`, `,
      ${e.parameterPrefix}BlendMode: f32`]).join("")}
    ) -> vec4<f32> {
      var composedColor = vec3<f32>(0.0);
      ${i}
      return vec4<f32>(composedColor, 1.0);
    }
  `);
}
function to(e, t, n, r, i, a, o, s) {
	let c = qa(e.nodes), l = Va(c), u = Xa(e, t, n, r, i, a, o, s), d = Za(u, "image"), f = d?.uniforms ?? [], p = d?.samples, m = Za(u, "starfield")?.samples;
	return {
		colorNode: eo(e, u, c)({
			direction: t,
			...u.sampleParameters,
			...Object.fromEntries(c.flatMap((e) => {
				let t = l[e.index];
				return [[`${e.parameterPrefix}Opacity`, t.opacity], [`${e.parameterPrefix}BlendMode`, t.blendMode]];
			}))
		}),
		compositionUniforms: l,
		imageSamples: p,
		imageUniforms: f,
		layerRuntime: u,
		starfieldSamples: m
	};
}
function no() {
	let e = ze.mul(2).sub(1), t = Se.mul(Ye(e.x, e.y.negate(), 1, 1)), n = t.xyz.div(t.w), r = Ce.mul(Ye(n, 0)).xyz;
	return Fe(r);
}
function ro(e, t, n, r, i, a, o, s, c) {
	let l = new Ze(), u = _e(() => {
		let e = Pe;
		return e.z.assign(e.w), e;
	})();
	l.side = R.BackSide, l.depthTest = !1, l.depthWrite = !1, l.vertexNode = u;
	let { colorNode: d, compositionUniforms: f, imageSamples: p, imageUniforms: m, layerRuntime: h, starfieldSamples: g } = to(e, no(), n, r, i, a, o, s), _ = c ? v().flatMap((e) => {
		let n = h.adapters.get(e.type);
		if (!e.wgslEditorOverlay || !n) return [];
		let r = n.bindings;
		return [{
			bindings: r,
			editorUniforms: Gr(r, t)
		}];
	}) : [], y = d;
	return _.forEach(({ bindings: e, editorUniforms: t }) => {
		e.forEach((e, n) => {
			let r = h.editorProjectionByLayerId.get(e.layer.id);
			r && (y = Jr({
				color: y,
				activeValue: t[n].active,
				uv: r.uv,
				valid: r.valid
			}));
		});
	}), l.colorNode = y, _.length > 0 && qr(l, (e) => {
		_.forEach(({ editorUniforms: t }) => Kr(t, e));
	}), l.userData.webGpuLayerRuntime = h, l.userData.applyLayerParams = (e) => $a(h, e), Ga(l, (e) => Ua(f, e)), Ka(l, (e) => Wa(f, e)), cr(l, (e, t) => sr(m, e, t)), l.userData.applyImageTextures = (e) => mr(p?.sampleData ?? /* @__PURE__ */ new Map(), e), l.userData.applyStarfieldTextures = (e) => Xi(g?.sampleData ?? /* @__PURE__ */ new Map(), e), l.userData.applyStarfieldScreenTextures = (e) => Zi(g?.sampleData ?? /* @__PURE__ */ new Map(), e), l.userData.applyCloudFieldTextures = (e) => {
		Sn(h.adapters.get("clouds")?.samples, e);
	}, l.userData.applyMoonTextures = (e) => {
		Ar(h.adapters.get("moon")?.samples, e);
	}, l.userData.applyTime = (e) => {
		h.adapters.forEach((t) => {
			t.adapter.updateTime?.(t.uniforms, e);
		});
	}, l.userData.debugImageTextureSlots = h.textureSlotsByLayerId, l.userData.debugStarfieldScreenTextureSlots = Object.fromEntries(Array.from(g?.sampleData.entries() ?? []).map(([e, t]) => [e, t.screenTextureNode])), l.userData.debugStarfieldSampleNodes = Object.fromEntries(Array.from(g?.sampleData.entries() ?? []).map(([e, t]) => [e, t.sampleNode])), l;
}
function io(e, t, n, r, i, a = {}) {
	let s = new Ze();
	s.side = R.DoubleSide, s.depthTest = !1, s.depthWrite = !1;
	let c = u(o(a.coverage)), l = Ie.xy.mul(.5).add(.5), { colorNode: d } = to(e, Fe(va({
		flipV: +!!a.flipY,
		quadUv: l,
		uvMin: U(c.uvMin.x, c.uvMin.y),
		uvSize: U(c.uvSize.x, c.uvSize.y)
	})), t, n, /* @__PURE__ */ new Map(), /* @__PURE__ */ new Map(), r, i);
	return s.colorNode = d, s;
}
function ao({ coverage: e, remainderTexture: t, texture: n }) {
	let r = new Ze(), i = _e(() => {
		let e = Pe;
		return e.z.assign(e.w), e;
	})(), a = no();
	if (r.side = R.BackSide, r.depthTest = !1, r.depthWrite = !1, r.fog = !1, r.vertexNode = i, y(e) || !t) return r.colorNode = Ke(n, U(_a({ direction: a }))), r;
	let o = xa(e), s = Sa(e), c = u(e), l = ya({
		direction: a,
		edgeFalloff: U(o.x, o.y),
		fullAxis: U(s.x, s.y),
		uvMin: U(c.uvMin.x, c.uvMin.y),
		uvSize: U(c.uvSize.x, c.uvSize.y)
	}), d = Ke(n, U(l.x, l.y)), f = Ke(t, U(_a({ direction: a }))), p = l.z;
	return r.colorNode = d.mul(p).add(f.mul(p.oneMinus())), r;
}
function oo(e, t) {
	if (typeof document < "u") {
		let n = document.createElement("canvas");
		return n.width = e, n.height = t, n;
	}
	return new OffscreenCanvas(e, t);
}
function so(e, t = {}) {
	let n = ha(e, t), r = oo(n.width, n.height), i = r.getContext("2d");
	if (!i || !("putImageData" in i)) throw Error("Skybox runtime: unable to create a 2D canvas context for baking.");
	i.putImageData(new ImageData(n.data, n.width, n.height), 0, 0);
	let a = new R.CanvasTexture(r);
	return a.mapping = R.EquirectangularReflectionMapping, a.wrapS = R.RepeatWrapping, a.wrapT = R.ClampToEdgeWrapping, a.colorSpace = R.SRGBColorSpace, a.flipY = !1, a.needsUpdate = !0, a;
}
function co(e) {
	return ao({
		coverage: o(),
		remainderTexture: null,
		texture: e
	});
}
function lo(e) {
	return e === "static" || e === "baked-texture" ? "static" : "dynamic";
}
function uo(e, t, n) {
	let r = (e) => e.type === "group" ? {
		children: e.children.map(r),
		enabled: e.enabled,
		id: e.id,
		type: e.type
	} : {
		enabled: e.enabled,
		id: e.id,
		topology: L(e.type)?.getTopologyKey?.(e) ?? null,
		type: e.type
	};
	return JSON.stringify({
		editorPresentationEnabled: n,
		geometry: e.geometry?.type ?? Nt.type,
		nodes: e.nodes.map(r),
		renderMode: t
	});
}
function fo(e, t) {
	for (let n of e) {
		if (n.id === t) return n;
		if (n.type === "group") {
			let e = fo(n.children, t);
			if (e) return e;
		}
	}
	return null;
}
//#endregion
//#region src/layer-addons/builtins/moon/photometry.ts
var po = {
	b: .23,
	c: .37,
	oppositionAmplitude: 1.7,
	oppositionWidth: .08,
	singleScatteringAlbedo: .42
}, mo = {
	b: .26,
	c: .08,
	oppositionAmplitude: 2,
	oppositionWidth: .05,
	singleScatteringAlbedo: .24
}, ho = {
	b: .24,
	c: .32,
	oppositionAmplitude: 1.7,
	oppositionWidth: .07,
	singleScatteringAlbedo: .38
}, go = 23.4 * Math.PI / 180, _o = .266 * Math.PI / 180, vo = .434 * (6371 / 384400) ** 2, Y = 1e-10;
function yo(e, t, n) {
	return Math.min(n, Math.max(t, e));
}
function bo(e, t) {
	return (1 + 2 * e) / (1 + 2 * e * t);
}
function xo({ cosPhase: e, material: t, mu: n, mu0: r }) {
	if (r = yo(r, 0, 1), n = yo(n, 0, 1), r <= Y || n <= Y) return 0;
	let i = Math.acos(yo(e, -1, 1)), a = Math.cos(i), o = Math.tan(i / 2), s = t.oppositionAmplitude / (1 + o / t.oppositionWidth), c = t.b * t.b, l = 1 - c, u = l / Math.max((1 - 2 * t.b * a + c) ** 1.5, Y), d = l / Math.max((1 + 2 * t.b * a + c) ** 1.5, Y), f = .5 * (1 + t.c) * u + .5 * (1 - t.c) * d, p = go, m = Math.cos(p), h = Math.sin(p), g = m / Math.max(h, Y), _ = g * g, v = h / Math.max(m, Y), y = Math.sqrt(1 + Math.PI * v * v), b = 1 / y, x = Math.sqrt(Math.max(1 - r * r, 0)), S = r / Math.max(x, Y), C = Math.exp(-_ * S * S / Math.PI), w = Math.exp(-2 * g * S / Math.PI), T = b * (r + x * v * C / Math.max(2 - w, Y)), E = Math.sqrt(Math.max(1 - n * n, 0)), D = n / Math.max(E, Y), O = Math.exp(-_ * D * D / Math.PI), k = Math.exp(-2 * g * D / Math.PI), A = b * (n + E * v * O / Math.max(2 - k, Y)), j = x * E, M = j <= Y ? 1 : yo((a - n * r) / j, -1, 1), N = Math.acos(M), P = N / 2, ee = P >= Math.PI / 2 ? 0 : Math.exp(-2 * Math.tan(P)), te = Math.sin(P) ** 2, ne = N / Math.PI, re, ie, ae;
	if (r >= n) {
		ae = b * r / Math.max(T, Y);
		let e = Math.max(2 - k - ne * w, Y), t = te * C;
		re = b * (r + x * v * (M * O + t) / e), ie = b * (n + E * v * (O - t) / e);
	} else {
		ae = b * n / Math.max(A, Y);
		let e = Math.max(2 - w - ne * k, Y), t = te * O;
		re = b * (r + x * v * (C - t) / e), ie = b * (n + E * v * (M * C + t) / e);
	}
	re = Math.max(re, Y), ie = Math.max(ie, Y);
	let oe = Math.sqrt(Math.max(1 - t.singleScatteringAlbedo, 0)), F = bo(re, oe) * bo(ie, oe), se = (1 + s) * f - 1 + F, ce = t.singleScatteringAlbedo / 4 * re / (re + ie) * se, le = ie * r / Math.max(A * T * y * (1 - ee + ee * ae), Y);
	return Math.max(ce * le, 0);
}
var So = xo({
	cosPhase: 1,
	material: ho,
	mu: 1,
	mu0: 1
}), { Fn: Co, float: X, vec3: wo, vec4: To, Loop: Eo, floor: Do, fract: Oo, sin: ko, exp: Ao, dot: jo, length: Mo, min: No, max: Po, mix: Fo, smoothstep: Io, clamp: Lo, pow: Ro, mx_fractal_noise_float: zo, mx_noise_float: Bo } = ge, Vo = /* @__PURE__ */ Co(([e]) => Oo(ko(To(jo(e, wo(127.1, 311.7, 74.7)), jo(e, wo(269.5, 183.3, 246.1)), jo(e, wo(113.5, 271.9, 124.6)), jo(e, wo(419.2, 371.9, 168.2)))).mul(43758.5453123))), Ho = /* @__PURE__ */ Co(([e, t, n, r]) => {
	let i = e.mul(t).add(r), a = Do(i), o = X(0).toVar(), s = X(0).toVar(), c = X(0).toVar(), l = X(0).toVar();
	return Eo(27, ({ i: e }) => {
		let t = X(e), r = wo(t.mod(3).sub(1), t.div(3).floor().mod(3).sub(1), t.div(9).floor().sub(1)), u = a.add(r), d = Vo(u), f = u.add(d.xyz), p = Mo(i.sub(f)), m = Ro(d.w, X(2.2)).mul(.62).add(.14), h = Oo(d.x.mul(7.13).add(d.z.mul(3.71))), g = p.div(m), _ = Lo(g, 0, 1), v = _.mul(_).oneMinus().negate(), y = g.sub(1), b = Ao(y.mul(y).mul(-26)).mul(Io(0, .45, g)), x = Io(2.6, 1.05, g).mul(Io(.95, 1.2, g)), S = n.mul(Fo(X(.5), X(1), h));
		o.assign(No(o, v.mul(S))), s.addAssign(b.mul(S).mul(.45)), c.addAssign(x.mul(S).mul(.1));
		let C = Ro(Bo(i.sub(f).div(Po(p, 1e-4)).mul(9).add(u)).mul(.5).add(.5), X(4)).mul(Io(7, 1.1, g));
		l.addAssign(b.add(C.mul(.8)).mul(Io(.55, .95, h)));
	}), To(o.add(s).add(c), s, l, X(0));
});
function Uo(e, t) {
	let n = Ho(e, t.craterFreq, t.craterDepth, wo(0, 0, 0)), r = Ho(e, t.craterFreq.mul(2.7), t.craterDepth.mul(.45), wo(11.3, 4.7, 19.1)), i = Ho(e, t.craterFreq.mul(7.1), t.craterDepth.mul(.18), wo(31.7, 23.9, 7.5)), a = zo(e.mul(1.7).add(wo(5, 1.7, 9.3)), 4, 2, .55).mul(.5).add(.5), o = Fo(X(.78), X(.18), t.maria), s = Io(o, o.add(.13), a), c = zo(e.mul(t.craterFreq.mul(16)), 4, 2, .5).mul(t.regolith).mul(t.craterDepth).mul(.28), l = n.x.add(r.x.mul(Fo(X(1), X(.45), s))).add(i.x.mul(Fo(X(1), X(.2), s))).add(c.mul(Fo(X(1), X(.4), s))).sub(s.mul(t.mariaDepth)), u = n.z.add(r.z.mul(.7)).add(i.z.mul(.4));
	return To(l, zo(e.mul(3.1).add(wo(17, 3, 21)), 3, 2, .5).mul(.07), s, u);
}
function Wo(e, t, n) {
	let r = t.cos(), i = t.sin(), a = wo(e.x, e.y.mul(r).sub(e.z.mul(i)), e.y.mul(i).add(e.z.mul(r))), o = n.cos(), s = n.sin();
	return wo(a.x.mul(o).add(a.z.mul(s)), a.y, a.z.mul(o).sub(a.x.mul(s)));
}
//#endregion
//#region src/layer-addons/builtins/moon/tsl/cartoon.ts
var { float: Go, vec2: Ko, vec3: qo, vec4: Jo, Loop: Yo, acos: Xo, sqrt: Zo, cos: Qo, sin: $o, dot: es, abs: ts, min: ns, max: rs, mix: is, smoothstep: as, clamp: os, normalize: ss, step: cs, length: ls, pow: us, mx_fractal_noise_float: ds, mx_noise_float: fs } = ge, ps = 2.399963229728653;
function ms(e, t, n, r, i, a, o, s) {
	let c = ds(t.mul(2.3).add(qo(5, 1.7, 9.3)), 4, 2.2, .5).mul(.5).add(.5), l = is(Go(.7), Go(.34), s.maria), u = as(l, l.add(.05), c), d = is(s.baseColor, s.mareColor, u), f = Go(0).toVar(), p = Go(0).toVar(), m = rs(s.cartoonCraters, 1);
	Yo(64, ({ i: e }) => {
		let n = Go(e), i = cs(n, m.sub(.5)), o = n.mul(2).add(1).div(m).oneMinus(), c = Zo(rs(o.mul(o).oneMinus(), 0)), l = n.mul(ps), u = qo(Qo(l).mul(c), o, $o(l).mul(c)), d = Vo(qo(n, n.mul(.37), 3.1)), h = ss(u.add(d.xyz.sub(.5).mul(.22))), g = s.cartoonCraterSize.mul(us(d.w, Go(1.9)).mul(1.5).add(.16)), _ = ss(t.sub(h.mul(es(t, h))).add(1e-5)), v = Xo(os(es(t, h), -1, 1)), y = fs(_.mul(1.15).add(h.mul(11))), b = g.mul(Go(1).add(y.mul(s.cartoonWobble))), x = as(b.mul(.94), b, v).oneMinus(), S = r.sub(h.mul(es(r, h))), C = es(_, ss(is(a.sub(h.mul(es(a, h))), S, as(.25, .8, ls(S)).mul(s.cartoonSunLean)).add(1e-5))), w = as(b.mul(.25), b.mul(.72), v).mul(x), T = w.mul(as(-.5, .2, C).oneMinus()), E = w.mul(as(-.2, .5, C)), D = x.mul(.3).add(T.mul(.45)).sub(E.mul(1.1));
		f.addAssign(D.mul(s.cartoonRelief).mul(i));
		let O = b.mul(.05).add(.003), k = ts(v.sub(b)).div(O).oneMinus().clamp(0, 1);
		p.addAssign(k.mul(i));
	});
	let h = es(n, o).mul(.5).add(.5), g = is(s.cartoonForm.oneMinus(), 1, as(.1, .95, h)), _ = is(d.mul(Go(1).add(f.clamp(-.8, .8))).mul(g), s.mareColor.mul(.22), ns(p, 1).mul(s.cartoonOutline).clamp(0, 1)), v = s.cartoonSoftness.mul(.4).add(.012), y = es(n, i), b = ss(Ko(i.x, i.y).add(1e-4)), x = rs(s.cartoonShadowSize, .001), S = b.mul(is(x.sub(1), x.add(1), s.phaseT).negate()), C = is(y, ls(e.sub(S)).sub(x), as(0, .15, s.cartoonShadowSize)), w = as(v.negate(), v, C), T = as(v, v.add(.13), C).oneMinus().mul(w).mul(s.cartoonEdgeGlow), E = _.add(_.mul(T)).mul(s.cartoonLightIntensity).add(_.mul(s.cartoonFill)), D = is(is(s.nightColor.mul(s.cartoonNightStrength), E, w), E, s.cartoonCrop), O = is(Go(1), w, s.cartoonCrop);
	return Jo(D.mul(s.exposure), O);
}
//#endregion
//#region src/layer-addons/builtins/moon/tsl/hapke.ts
var { acos: hs, clamp: gs, cos: _s, exp: vs, float: ys, max: Z, min: bs, mix: xs, pow: Ss, select: Cs, sin: ws, sqrt: Ts, step: Es, tan: Ds } = ge, Os = Math.PI, Q = 1e-6;
function ks(e, t) {
	return e.mul(2).add(1).div(e.mul(t).mul(2).add(1));
}
function As(e, t, n) {
	let r = (t, n) => xs(ys(t), ys(n), e), i = gs(n, 0, 1).mul(.25).add(1), a = r(po.singleScatteringAlbedo, mo.singleScatteringAlbedo).mul(t.clamp(-.07, .07).add(1)).mul(i).clamp(.02, .95);
	return {
		b: r(po.b, mo.b),
		c: r(po.c, mo.c),
		oppositionAmplitude: r(po.oppositionAmplitude, mo.oppositionAmplitude),
		oppositionWidth: r(po.oppositionWidth, mo.oppositionWidth),
		singleScatteringAlbedo: a
	};
}
function js({ cosPhase: e, material: t, mu: n, mu0: r }) {
	let i = gs(r, 0, 1), a = gs(n, 0, 1), o = gs(e, -1, 1), s = hs(o), c = t.oppositionAmplitude.div(Ds(s.mul(.5)).div(t.oppositionWidth).add(1)), l = t.b.mul(t.b), u = l.oneMinus(), d = u.div(Ss(Z(ys(1).sub(t.b.mul(o).mul(2)).add(l), Q), 1.5)), f = u.div(Ss(Z(ys(1).add(t.b.mul(o).mul(2)).add(l), Q), 1.5)), p = t.c.add(1).mul(.5).mul(d).add(t.c.oneMinus().mul(.5).mul(f)), m = Math.cos(go), h = Math.sin(go), g = m / h, _ = g * g, v = h / m, y = Math.sqrt(1 + Os * v * v), b = 1 / y, x = Ts(Z(i.mul(i).oneMinus(), 0)), S = i.div(Z(x, Q)), C = vs(S.mul(S).mul(-_ / Os)), w = vs(S.mul(-2 * g / Os)), T = i.add(x.mul(v).mul(C).div(Z(w.oneMinus().add(1), Q))).mul(b), E = Ts(Z(a.mul(a).oneMinus(), 0)), D = a.div(Z(E, Q)), O = vs(D.mul(D).mul(-_ / Os)), k = vs(D.mul(-2 * g / Os)), A = a.add(E.mul(v).mul(O).div(Z(k.oneMinus().add(1), Q))).mul(b), j = x.mul(E), M = Cs(j.lessThanEqual(Q), ys(1), gs(o.sub(a.mul(i)).div(Z(j, Q)), -1, 1)), N = hs(M), P = N.mul(.5), ee = vs(Ds(bs(P, Os / 2 - 1e-4)).mul(-2)), te = ws(P), ne = te.mul(te), re = N.div(Os), ie = i.greaterThanEqual(a), ae = Cs(ie, i.mul(b).div(Z(T, Q)), a.mul(b).div(Z(A, Q))), oe = Z(ys(2).sub(k).sub(re.mul(w)), Q), F = ne.mul(C), se = i.add(x.mul(v).mul(M.mul(O).add(F)).div(oe)).mul(b), ce = a.add(E.mul(v).mul(O.sub(F)).div(oe)).mul(b), le = Z(ys(2).sub(w).sub(re.mul(k)), Q), ue = ne.mul(O), de = i.add(x.mul(v).mul(C.sub(ue)).div(le)).mul(b), fe = a.add(E.mul(v).mul(M.mul(C).add(ue)).div(le)).mul(b), pe = Z(Cs(ie, se, de), Q), I = Z(Cs(ie, ce, fe), Q), L = Ts(Z(t.singleScatteringAlbedo.oneMinus(), 0)), me = ks(pe, L).mul(ks(I, L)), he = c.add(1).mul(p).sub(1).add(me), R = t.singleScatteringAlbedo.mul(.25).mul(pe.div(pe.add(I))).mul(he), ge = I.mul(i).div(Z(A.mul(T).mul(y).mul(ee.oneMinus().add(ee.mul(ae))), Q)), _e = Es(Q, i).mul(Es(Q, a));
	return Z(R.mul(ge), 0).mul(_e);
}
function Ms(e) {
	return e.div(So);
}
function Ns(e) {
	let t = ys(Os).sub(e);
	return Z(ws(t).add(ys(Os).sub(t).mul(_s(t))).div(Os), 0).mul(vo);
}
//#endregion
//#region src/layer-addons/builtins/moon/baker.ts
var { Fn: Ps, instanceIndex: Fs, uniform: $, textureStore: Is, textureLoad: Ls, int: Rs, float: zs, vec2: Bs, vec3: Vs, vec4: Hs, ivec2: Us, floor: Ws, sqrt: Gs, length: Ks, dot: qs, min: Js, max: Ys, mix: Xs, clamp: Zs, smoothstep: Qs, normalize: $s, acos: ec } = ge, tc = 24, nc = .76 * 2.6, rc = Math.tan(_o), ic = class {
	constructor(e, t) {
		this.realisticPasses = [], this.cartoonPasses = [], this.renderer = e, this.size = t.resolution, this.U = {
			craterFreq: $(t.craterFreq),
			craterDepth: $(t.craterDepth),
			maria: $(t.maria),
			mariaDepth: $(t.mariaDepth),
			regolith: $(t.regolith),
			rays: $(t.rays),
			tilt: $(t.bodyTilt),
			rotation: $(t.bodyRotation),
			exposure: $(t.exposure),
			shadowSoftness: $(t.shadowSoftness),
			sunDir: $(new G.Vector3(0, 0, 1)),
			phaseT: $(1),
			cartoonLightIntensity: $(t.cartoonLightIntensity),
			cartoonFill: $(t.cartoonFill),
			cartoonNightStrength: $(t.cartoonNightStrength),
			cartoonCraters: $(t.cartoonCraters),
			cartoonCraterSize: $(t.cartoonCraterSize),
			cartoonWobble: $(t.cartoonWobble),
			cartoonRelief: $(t.cartoonRelief),
			cartoonForm: $(t.cartoonForm),
			cartoonSunLean: $(t.cartoonSunLean),
			cartoonOutline: $(t.cartoonOutline),
			cartoonSoftness: $(t.cartoonSoftness),
			cartoonShadowSize: $(t.cartoonShadowSize),
			cartoonEdgeGlow: $(t.cartoonEdgeGlow),
			cartoonCrop: $(+!!t.cartoonCrop),
			baseColor: $(new G.Color(t.baseColor)),
			mareColor: $(new G.Color(t.mareColor)),
			nightColor: $(new G.Color(t.nightColor))
		}, this.build(), this.setSun(t);
	}
	build() {
		let e = this.size;
		this.terrainTex = new G.StorageTexture(e, e), this.terrainTex.type = G.FloatType, this.deriveTex = new G.StorageTexture(e, e), this.deriveTex.type = G.FloatType, this.outputTex = new G.StorageTexture(e, e), this.outputTex.type = G.HalfFloatType, this.outputTex.colorSpace = G.NoColorSpace, this.outputTex.minFilter = G.LinearFilter, this.outputTex.magFilter = G.LinearFilter, this.outputTex.wrapS = G.ClampToEdgeWrapping, this.outputTex.wrapT = G.ClampToEdgeWrapping;
		let t = this.U, n = (t, n) => Bs(t.add(.5).div(e), n.add(.5).div(e)).sub(.5).mul(2 / _r), r = (t) => Us(Zs(Ws(t.mul(_r * .5).add(.5).mul(e)), Bs(0), Bs(e - 1))), i = (e) => Ls(this.terrainTex, r(e)).x, a = (t, n) => Us(Zs(t, Rs(0), Rs(e - 1)), Zs(n, Rs(0), Rs(e - 1))), o = () => {
			let t = Rs(Fs.mod(e)), r = Rs(Fs.div(e)), i = n(zs(t), zs(r)), a = Ks(i), o = i.div(Ys(a, 1)), s = Gs(Ys(qs(o, o).oneMinus(), 0));
			return {
				x: t,
				y: r,
				p: i,
				r: a,
				pc: o,
				z: s,
				n: Vs(o.x, o.y, s)
			};
		}, s = Ps(() => {
			let { x: e, y: n, n: r } = o(), i = Wo(r, t.tilt, t.rotation);
			Is(this.terrainTex, Us(e, n), Uo(i, t)).toWriteOnly();
		})().compute(e * e), c = Ps(() => {
			let { x: t, y: n, pc: r, z: i, n: s } = o(), c = (e, t) => Ls(this.terrainTex, a(e, t)).x, l = 2 / (e * _r), u = c(t.add(1), n).sub(c(t.sub(1), n)).div(2 * l), d = c(t, n.add(1)).sub(c(t, n.sub(1))).div(2 * l), f = Ys(i, .06), p = f.mul(f), m = r.x, h = r.y, g = p.add(h.mul(h)).mul(u).sub(m.mul(h).mul(d)), _ = p.add(m.mul(m)).mul(d).sub(m.mul(h).mul(u)), v = Vs(g, _, g.mul(m).add(_.mul(h)).div(f).negate()), y = Qs(0, .22, i), b = $s(s.sub(v.mul(y)));
			Is(this.deriveTex, Us(t, n), Hs(b, 1)).toWriteOnly();
		})().compute(e * e), l = Ps(() => {
			let { x: n, y: r, r: a, pc: s, n: c } = o(), l = Ls(this.terrainTex, Us(n, r)), u = Ls(this.deriveTex, Us(n, r)), d = l.x, f = l.y, p = l.z, m = l.w.mul(t.rays), h = u.xyz, g = t.sunDir, _ = Vs(0, 0, 1), v = qs(h, g), y = qs(c, g), b = qs(h, _), x = Zs(qs(g, _), -1, 1), S = ec(x), C = As(p, f, m), w = $s(g.sub(c.mul(y)).add(Vs(1e-6, 0, 0))), T = y.div(Gs(Ys(y.mul(y).oneMinus(), 1e-4))), E = Zs(zs(nc).div(Ys(t.craterFreq, .1)), .11, .4), D = t.shadowSoftness, O = D.mul(60).add(1), k = zs(1).toVar();
			for (let e = 1; e <= tc; e++) {
				let t = E.mul(e / tc), n = i(s.add(w.xy.mul(t))).sub(t.mul(t).mul(.5)), r = d.add(t.mul(T)), a = Ys(t.mul(rc).mul(O), 1e-5);
				k.assign(Js(k, Qs(a.negate(), a, r.sub(n))));
			}
			let A = D.mul(.4), j = v.add(Gs(v.mul(v).add(A.mul(A)))).mul(.5), M = v.add(D.mul(Ys(j.sub(v), 0))), N = D.mul(Qs(zs(-.25), zs(.15), y).oneMinus()), P = Xs(k, zs(1), N), ee = js({
				cosPhase: x,
				material: C,
				mu: b,
				mu0: M
			}).mul(P), te = js({
				cosPhase: 1,
				material: C,
				mu: b,
				mu0: b
			}).mul(Ns(S)), ne = Vs(Ms(ee.add(te)).mul(t.exposure)), re = Qs(1, 1 - 2 / (e * _r) * 1.5, a);
			Is(this.outputTex, Us(n, r), Hs(ne, re)).toWriteOnly();
		})().compute(e * e), u = Ps(() => {
			let { x: n, y: r, p: i, r: a, n: s } = o(), c = Wo(s, t.tilt, t.rotation), l = Wo(t.sunDir, t.tilt, t.rotation), u = $s(Vs(-.48, .62, .62)), d = Wo(u, t.tilt, t.rotation), f = ms(i, c, s, l, t.sunDir, d, u, t), p = Qs(.93, 1, a), m = Xs(f.xyz, t.mareColor.mul(.22), p.mul(t.cartoonOutline)), h = Qs(1, 1 - 2 / (e * _r) * 1.5, a).mul(f.w);
			Is(this.outputTex, Us(n, r), Hs(m, h)).toWriteOnly();
		})().compute(e * e);
		this.realisticPasses = [
			s,
			c,
			l
		], this.cartoonPasses = [u];
	}
	setSun(e) {
		let t = br(e);
		if (t) {
			this.U.sunDir.value.set(t[0], t[1], t[2]), this.U.phaseT.value = (1 + t[2]) * .5;
			return;
		}
		let n = (e.phase - .5) * Math.PI * 2;
		this.U.sunDir.value.set(Math.sin(n), e.sunTilt, Math.cos(n)).normalize(), this.U.phaseT.value = (1 - Math.cos(e.phase * Math.PI * 2)) * .5;
	}
	sync(e) {
		for (let t of Object.keys(this.U)) {
			if (t === "sunDir") continue;
			let n = e[t === "tilt" ? "bodyTilt" : t === "rotation" ? "bodyRotation" : t];
			typeof n == "number" ? this.U[t].value = n : typeof n == "boolean" ? this.U[t].value = +!!n : typeof n == "string" && this.U[t].value.set(n);
		}
		this.setSun(e);
	}
	setResolution(e) {
		e !== this.size && (this.dispose(), this.size = e, this.build());
	}
	async bake(e) {
		this.sync(e);
		let t = e.style === "cartoon" ? this.cartoonPasses : this.realisticPasses, n = performance.now();
		for (let e of t) await this.renderer.computeAsync(e);
		return performance.now() - n;
	}
	dispose() {
		this.terrainTex?.dispose(), this.deriveTex?.dispose(), this.outputTex?.dispose(), this.realisticPasses = [], this.cartoonPasses = [];
	}
};
//#endregion
//#region src/layer-addons/builtins/moon/service.ts
function ac(e) {
	return !!(e && typeof e.computeAsync == "function");
}
function oc(e) {
	return 2 ** Math.ceil(Math.log2(Math.max(1, e)));
}
function sc(e, t) {
	if (e.resolutionMode !== "auto") return Number(e.resolutionMode);
	let n = Math.max(e.placement.angularHeight, e.placement.angularWidth), r = oc((t.kind === "equirect" ? n / Math.PI * Math.max(1, t.height) : Math.tan(n / 2) / Math.max(Math.tan(t.verticalFovRadians / 2), 1e-6) * Math.max(1, t.renderHeight)) / _r);
	return Math.min(Dt, Math.max(128, r));
}
function cc(e, t) {
	let n = Mt(e), { placement: r, resolutionMode: i, ...a } = n, o = br(n);
	return JSON.stringify({
		appearance: a,
		frameLight: o ? o.map((e) => Math.round(e * 8192) / 8192) : null,
		resolution: t
	});
}
function lc(e, t = []) {
	return e.forEach((e) => {
		e.enabled && (e.type === "group" ? lc(e.children, t) : e.type === "moon" && t.push(e));
	}), t;
}
var uc = class {
	#e;
	#t = /* @__PURE__ */ new Map();
	#n = !1;
	constructor(e) {
		if (!ac(e)) throw Error("Moon layers require a WebGPU renderer with compute support.");
		this.#e = e;
	}
	canBake() {
		return !this.#n;
	}
	async bakeLayer(e, t, n) {
		if (this.#n) throw Error("Moon bake service has been disposed.");
		let r = Mt(t), i = sc(r, n), a = {
			key: cc(r, i),
			params: {
				...r,
				resolution: i
			},
			resolution: i
		}, o = this.#t.get(e);
		if (o ? (o.request = a, o.disposeRequested = !1) : (o = {
			baker: null,
			bakerResolution: 0,
			completedKey: "",
			disposeRequested: !1,
			request: a,
			running: null
		}, this.#t.set(e, o)), !o.running && o.completedKey !== a.key && (o.running = this.#r(e, o)), await o.running, !o.baker || o.disposeRequested) throw Error("Moon layer was disposed before its bake completed.");
		return o.baker.outputTex;
	}
	async bakeManifest(e, t) {
		let n = lc(e), r = new Set(n.map((e) => e.id));
		this.#t.forEach((e, t) => {
			r.has(t) || this.disposeLayer(t);
		});
		let i = /* @__PURE__ */ new Map();
		for (let e of n) i.set(e.id, await this.bakeLayer(e.id, e.params, t));
		return i;
	}
	disposeLayer(e) {
		let t = this.#t.get(e);
		t && (t.disposeRequested = !0, t.running || (t.baker?.dispose(), this.#t.delete(e)));
	}
	dispose() {
		this.#n = !0, this.#t.forEach((e, t) => {
			e.disposeRequested = !0, e.running || (e.baker?.dispose(), this.#t.delete(t));
		});
	}
	async #r(e, t) {
		try {
			for (; !t.disposeRequested && t.completedKey !== t.request.key;) {
				let e = t.request, n = t.baker, r = null;
				if ((!n || t.bakerResolution !== e.resolution) && (r = new ic(this.#e, e.params), n = r), await n.bake(e.params), t.disposeRequested) {
					r?.dispose();
					break;
				}
				r && (t.baker?.dispose(), t.baker = r, t.bakerResolution = e.resolution), t.completedKey = e.key;
			}
		} finally {
			t.running = null, t.disposeRequested && (t.baker?.dispose(), this.#t.delete(e));
		}
	}
};
function dc(e) {
	return ac(e) ? new uc(e) : null;
}
//#endregion
//#region src/baking/skybox-gpu-bake.ts
function fc(e) {
	let t = e;
	return !!(t && typeof t.render == "function" && typeof t.setRenderTarget == "function" && typeof t.getRenderTarget == "function");
}
function pc(e) {
	return e.some((e) => e.enabled && (e.type === "moon" || e.type === "group" && pc(e.children)));
}
function mc(e, t, n, r, i) {
	let a = new R.RenderTarget(e, t, {
		depthBuffer: !1,
		format: R.RGBAFormat,
		generateMipmaps: i,
		magFilter: R.LinearFilter,
		minFilter: i ? R.LinearMipmapLinearFilter : R.LinearFilter,
		stencilBuffer: !1,
		type: n ? r ? R.FloatType : R.HalfFloatType : R.UnsignedByteType,
		wrapS: R.RepeatWrapping,
		wrapT: R.ClampToEdgeWrapping
	});
	return a.texture.name = "GPU baked skybox composition", a.texture.colorSpace = n ? R.LinearSRGBColorSpace : R.SRGBColorSpace, a.texture.generateMipmaps = i, i && (a.texture.anisotropy = 8), a;
}
var hc = class {
	#e;
	#t = new R.Scene();
	#n = new R.OrthographicCamera(-1, 1, 1, -1, 0, 1);
	#r = new R.PlaneGeometry(2, 2);
	#i;
	constructor(e) {
		this.#e = e, this.#i = dc(e);
	}
	canBake() {
		return fc(this.#e);
	}
	async prepareMoonTextures(e, t) {
		let n = Bt(e);
		if (!pc(n.nodes)) return /* @__PURE__ */ new Map();
		if (!this.#i) throw Error("Moon layers require WebGPU compute support for GPU export.");
		return this.#i.bakeManifest(n.nodes, {
			height: Math.max(1, Math.floor(t)),
			kind: "equirect"
		});
	}
	bakeRenderTarget(e, t) {
		let n = Math.max(1, Math.floor(t.width)), r = Math.max(1, Math.floor(t.height)), i = Bt(e);
		if (pc(i.nodes) && !t.moonTextures) throw Error("Moon textures are not prepared. Await prepareMoonTextures() before bakeRenderTarget().");
		let a = t.cloudFieldTextures ? null : /* @__PURE__ */ new Map(), o = t.cloudFieldTextures ?? a ?? /* @__PURE__ */ new Map();
		a && bn(i, a);
		let s = io(i, t.imageTextures ?? /* @__PURE__ */ new Map(), t.starfieldTextures ?? /* @__PURE__ */ new Map(), o, t.moonTextures ?? /* @__PURE__ */ new Map(), {
			coverage: t.coverage,
			flipY: t.flipY
		}), c = mc(n, r, !!t.hdr, !!t.float, !!t.generateMipmaps), l = new R.Mesh(this.#r, s);
		l.frustumCulled = !1;
		let u = this.#e.getRenderTarget(), d = this.#e.autoClear, f = new R.Color(), p = this.#e.getClearAlpha();
		this.#e.getClearColor(f);
		try {
			this.#t.clear(), this.#t.add(l), this.#e.autoClear = !0, this.#e.setClearColor(0, 0), this.#e.setRenderTarget(c), this.#e.clear(), this.#e.render(this.#t, this.#n), this.#t.remove(l);
		} finally {
			this.#e.setRenderTarget(u), this.#e.autoClear = d, this.#e.setClearColor(f, p);
		}
		return {
			height: r,
			target: c,
			width: n,
			dispose: () => {
				s.dispose(), c.dispose(), a && xn(a);
			}
		};
	}
	async bakeImageData(e, t) {
		let n = t.moonTextures ?? await this.prepareMoonTextures(e, t.height), { dispose: r, height: i, target: a, width: o } = this.bakeRenderTarget(e, {
			...t,
			hdr: !1,
			moonTextures: n
		});
		try {
			return {
				data: await this.#a(a, o, i),
				height: i,
				width: o
			};
		} finally {
			r();
		}
	}
	dispose() {
		this.#r.dispose(), this.#i?.dispose(), this.#i = null;
	}
	async #a(e, t, n) {
		let r = new Uint8Array(t * n * 4);
		if (this.#e.readRenderTargetPixelsAsync) {
			let i = await this.#e.readRenderTargetPixelsAsync(e, 0, 0, t, n);
			r.set(new Uint8Array(i.buffer, i.byteOffset, i.byteLength));
		} else if (this.#e.readRenderTargetPixels) this.#e.readRenderTargetPixels(e, 0, 0, t, n, r);
		else throw Error("GPU skybox bake readback is not available.");
		return new Uint8ClampedArray(r.buffer);
	}
};
function gc(e) {
	return fc(e) ? new hc(e) : null;
}
//#endregion
//#region src/skybox/static-bake.ts
var _c = 150, vc = class {
	#e = null;
	#t = null;
	#n = !1;
	#r = 0;
	#i = null;
	#a;
	#o = i;
	#s = null;
	#c = null;
	constructor(e) {
		this.#a = e;
	}
	getInfo() {
		return this.#e?.info ?? null;
	}
	isActive() {
		return this.#e !== null;
	}
	setQuality(e) {
		let t = a(e);
		t !== this.#o && (this.#o = t, this.invalidate());
	}
	setCoverage(e) {
		this.#t = e, this.invalidate();
	}
	setHdr(e) {
		this.#i = e, this.invalidate();
	}
	setEnabled(e) {
		this.#n = e;
	}
	invalidate() {
		this.#n && this.schedule();
	}
	resolveViewport() {
		this.#e && c(this.#e.info, this.solveLayout()) && this.schedule();
	}
	schedule() {
		this.#c && clearTimeout(this.#c), this.#c = setTimeout(() => {
			this.#c = null, this.enter();
		}, _c);
	}
	solveLayout() {
		let e = this.#a.getManifest().staticBake, n = this.#o;
		return t({
			budgetBytes: m[n].budgetBytes,
			coverage: this.#t ?? e?.coverage,
			hdr: this.#i ?? e?.hdr ?? !1,
			maxTextureSize: _(this.#a.getRenderer()),
			mipmapped: !1,
			quality: n,
			viewport: this.#a.getViewport()
		});
	}
	async enter() {
		if (!this.#n) return;
		let e = ++this.#r, t = this.#a.getRenderer();
		if (!t) {
			this.#a.dispatchStaticBakeEvent("staticbakeerror", { error: /* @__PURE__ */ Error("Static render mode requires a renderer. Call setRenderer() first.") });
			return;
		}
		if (this.#s ??= gc(t), !this.#s) {
			this.#a.dispatchStaticBakeEvent("staticbakeerror", { error: /* @__PURE__ */ Error("Static render mode requires a renderer with render-target support.") });
			return;
		}
		let n = this.solveLayout();
		this.#a.dispatchStaticBakeEvent("staticbakestart", { layout: n });
		let r = yc(), i = this.bakeStarfieldWithStars(n), a = /* @__PURE__ */ new Map();
		try {
			let s = n.height / Math.max(1e-6, n.coverageUvSize.y);
			if (a = await this.#s.prepareMoonTextures(this.#a.getManifest(), s), this.isStale(e)) return;
			let { flipV: c } = await Ea(t);
			if (this.isStale(e)) return;
			let l = this.renderBake(n, a, i.textures, c), u = n.remainderHeight > 0 ? this.renderRemainder(n, a, i.textures, c) : null;
			if (this.isStale(e)) {
				l.dispose(), u?.dispose();
				return;
			}
			let d = ao({
				coverage: o(n.coverage),
				remainderTexture: u?.target.texture ?? null,
				texture: l.target.texture
			});
			this.disposeActive(), this.#e = {
				baked: l,
				info: {
					...n,
					bakeDurationMs: yc() - r
				},
				remainder: u
			}, this.#a.installStaticMaterial(d), this.#a.dispatchStaticBakeEvent("staticbakechange", { info: this.#e.info });
		} catch (e) {
			this.#a.dispatchStaticBakeEvent("staticbakeerror", { error: e });
		} finally {
			i.dispose(), a.clear();
		}
	}
	exit() {
		this.#n = !1, this.#r += 1, this.#c &&= (clearTimeout(this.#c), null);
		let e = this.#e !== null;
		this.disposeActive(), e && (this.#a.restoreLiveMaterial(), this.#a.dispatchStaticBakeEvent("staticbakechange", { info: null }));
	}
	dispose() {
		this.exit(), this.#s?.dispose(), this.#s = null;
	}
	isStale(e) {
		return e !== this.#r;
	}
	disposeActive() {
		this.#e?.baked.dispose(), this.#e?.remainder?.dispose(), this.#e = null;
	}
	renderBake(e, t, n, r) {
		return this.withoutToneMapping(() => this.#s.bakeRenderTarget(this.#a.getManifest(), {
			cloudFieldTextures: this.#a.getCloudFieldTextures(),
			coverage: e.coverage,
			flipY: r,
			generateMipmaps: e.mipmapped,
			hdr: e.hdr,
			height: e.height,
			imageTextures: this.#a.getImageTextures(),
			moonTextures: t,
			starfieldTextures: n,
			width: e.width
		}));
	}
	renderRemainder(e, t, n, r) {
		return this.withoutToneMapping(() => this.#s.bakeRenderTarget(this.#a.getManifest(), {
			cloudFieldTextures: this.#a.getCloudFieldTextures(),
			flipY: r,
			height: e.remainderHeight,
			imageTextures: this.#a.getImageTextures(),
			moonTextures: t,
			starfieldTextures: n,
			width: e.remainderHeight * 2
		}));
	}
	withoutToneMapping(e) {
		let t = this.#a.getRenderer();
		if (!t || t.toneMapping === void 0) return e();
		let n = t.toneMapping, r = t.toneMappingExposure;
		t.toneMapping = R.NoToneMapping;
		try {
			return e();
		} finally {
			t.toneMapping = n, t.toneMappingExposure = r;
		}
	}
	bakeStarfieldWithStars(e) {
		let t = /* @__PURE__ */ new Map(), n = null;
		try {
			n = ue(this.#a.getRenderer());
		} catch {
			n = null;
		}
		return n?.bakeTexture && Qa(this.#a.getManifest().nodes, (r) => {
			if (r.type !== "starfield") return;
			let i = r.params, a = n.createBakeKey(i, e.width, null);
			t.set(r.id, n.bakeTexture(i, a, e.width, null));
		}), {
			dispose: () => {
				t.forEach((e) => Ji(e)), t.clear(), n?.dispose();
			},
			textures: t
		};
	}
};
function yc() {
	return typeof performance < "u" ? performance.now() : Date.now();
}
//#endregion
//#region src/skybox.ts
var bc = { starsOmitted: !0 }, xc = R.MathUtils.degToRad(50), Sc = 1024, Cc = {
	composition: {
		mode: "alpha-over",
		order: "bottom-to-top"
	},
	geometry: Nt,
	nodes: [],
	version: 2
}, wc = class extends R.Mesh {
	#e = {};
	#t = /* @__PURE__ */ new Map();
	#n = { ...Vr };
	#r = !1;
	#i = Nt;
	#a = /* @__PURE__ */ new Map();
	#o = /* @__PURE__ */ new Map();
	#s = {
		applyLayerParams: (e) => {
			this.material.userData.applyLayerParams?.(e);
		},
		applyImagePlacement: (e, t) => {
			this.#a.set(e, t), this.material.userData.applyImageLayerPlacement?.(e, t);
		},
		scheduleResourceBake: (e, t) => {
			let n = fo(this.#l.nodes, e);
			n?.type === "starfield" ? this.scheduleStarfieldTextureBake(e, t) : n?.type === "moon" && this.scheduleMoonTextureBake(e, t);
		}
	};
	#c = null;
	#l = Cc;
	#u = null;
	#d = new vc({
		dispatchStaticBakeEvent: (e, t) => {
			this.dispatchEvent({
				type: e,
				...t
			});
		},
		getCloudFieldTextures: () => this.#t,
		getImageTextures: () => this.#o,
		getManifest: () => this.#l,
		getRenderer: () => this.#_,
		getViewport: () => ({
			devicePixelRatio: this.#y?.devicePixelRatio ?? he(this.#_),
			renderHeight: this.#y?.renderHeight ?? Sc,
			verticalFovRadians: this.#y?.verticalFovRadians ?? xc
		}),
		installStaticMaterial: (e) => {
			this.disposeStarfieldGlints(), this.replaceMaterial(e), this.#u = null;
		},
		restoreLiveMaterial: () => {
			this.#u = null, this.setManifest(this.#l);
		}
	});
	#f = /* @__PURE__ */ new Map();
	#p = null;
	#m = /* @__PURE__ */ new Map();
	#h = null;
	#g = "auto";
	#_ = null;
	#v = null;
	#y = null;
	#b = /* @__PURE__ */ new Map();
	#x = /* @__PURE__ */ new Map();
	#S = /* @__PURE__ */ new Map();
	#C = /* @__PURE__ */ new Map();
	#w = 0;
	#T = /* @__PURE__ */ new Map();
	#E = new R.Vector2();
	#D = new R.Quaternion();
	#O = new R.Color();
	constructor() {
		super(Ht(Nt), ro(Cc, Vr, /* @__PURE__ */ new Map(), /* @__PURE__ */ new Map(), /* @__PURE__ */ new Map(), /* @__PURE__ */ new Map(), /* @__PURE__ */ new Map(), /* @__PURE__ */ new Map(), !1)), this.frustumCulled = !1, this.renderOrder = -1, this.onBeforeRender = ((e, t, n) => {
			this.renderStarfieldGlintTargets(e, n);
		});
	}
	fromManifest(e) {
		return this.#l = Bt(e), this.applyGeometry(this.#l.geometry ?? Nt), this;
	}
	setGeometry(e) {
		return this.applyGeometry(e), this;
	}
	setBakeOptions(e) {
		return this.#e = {
			...this.#e,
			...e
		}, this;
	}
	setRenderer(e) {
		return this.#_ = e, this.#v?.dispose(), this.#v = ue(e), this.disposeMoonTextures(), this.#p = dc(e), this.syncMoonTextures(), this.#T.forEach((e) => {
			e.dirty = !0;
		}), this;
	}
	setRenderMode(e) {
		let t = lo(this.#g), n = lo(e);
		return this.#g = e, t === n || (n === "static" ? this.#c ? (this.replaceMaterial(co(this.#c)), this.#u = null) : (this.#d.setEnabled(!0), this.#d.enter()) : this.#d.exit()), this;
	}
	getRenderMode() {
		return lo(this.#g);
	}
	setTime(e) {
		return !Number.isFinite(e) || this.#w === e ? this : (this.#w = e, this.material.userData.applyTime?.(e), this);
	}
	update(e) {
		return lo(this.#g) === "dynamic" ? this.setTime(e) : (Number.isFinite(e) && (this.#w = e), this);
	}
	isAnimated() {
		if (lo(this.#g) !== "dynamic") return !1;
		let e = !1;
		return Qa(this.#l.nodes, (t) => {
			e ||= L(t.type)?.isAnimated?.(t) ?? !1;
		}), e;
	}
	setViewport(e) {
		let t = e && e.renderHeight > 0 && e.verticalFovRadians > 0 ? {
			devicePixelRatio: e.devicePixelRatio,
			renderHeight: e.renderHeight,
			verticalFovRadians: e.verticalFovRadians
		} : null, n = this.#y?.renderHeight !== t?.renderHeight || this.#y?.verticalFovRadians !== t?.verticalFovRadians;
		return this.#y = t, n && (this.#T.forEach((e) => {
			e.handle.setViewport(t), e.dirty = !0;
		}), this.syncMoonTextures()), this.#d.resolveViewport(), this;
	}
	setStarGlintViewport(e) {
		return this.setViewport(e);
	}
	setImageTexture(e, t) {
		return t ? this.#o.set(e, t) : this.#o.delete(e), this.material.userData.applyImageTextures?.(this.#o), this;
	}
	setImageTextures(e) {
		return this.#o.clear(), Object.entries(e).forEach(([e, t]) => {
			t && this.#o.set(e, t);
		}), this.material.userData.applyImageTextures?.(this.#o), this;
	}
	refreshImageTextureBindings() {
		return this.#u = null, this.setManifest(this.#l), this;
	}
	refreshStarfieldTextureBindings() {
		this.material.userData.applyStarfieldTextures?.(this.#S);
	}
	otherOverridingSetup() {
		return this;
	}
	load(e) {
		return e && (this.#_ = e), this.setManifest(this.#l), this;
	}
	applyGeometry(e) {
		let t = Vt(e);
		if (this.#i.type === t.type && this.geometry) return;
		let n = this.geometry;
		this.#i = t, this.geometry = Ht(t), n.dispose();
	}
	disposeOwnedTexture() {
		this.#h?.dispose(), this.#h = null;
	}
	disposeStarfieldTextures() {
		this.#b.forEach((e) => {
			clearTimeout(e);
		}), this.#b.clear(), this.#S.forEach((e) => Ji(e)), this.#S.clear(), this.#x.clear(), this.#v?.dispose(), this.#v = null;
	}
	disposeMoonTextures() {
		this.#f.forEach((e) => {
			clearTimeout(e);
		}), this.#f.clear(), this.#m.clear(), this.#p?.dispose(), this.#p = null;
	}
	getMoonBakeTarget() {
		return {
			kind: "viewport",
			renderHeight: this.#y?.renderHeight ?? Sc,
			verticalFovRadians: this.#y?.verticalFovRadians ?? xc
		};
	}
	syncMoonTextures() {
		let e = /* @__PURE__ */ new Set();
		Qa(this.#l.nodes, (t) => {
			t.type === "moon" && (e.add(t.id), this.scheduleMoonTextureBake(t.id, t.params));
		}), Array.from(this.#m.keys()).forEach((t) => {
			e.has(t) || (this.#p?.disposeLayer(t), this.#m.delete(t));
		}), Array.from(this.#f.entries()).forEach(([t, n]) => {
			e.has(t) || (clearTimeout(n), this.#f.delete(t));
		}), this.material.userData.applyMoonTextures?.(this.#m);
	}
	scheduleMoonTextureBake(e, t) {
		let n = this.#f.get(e);
		n && clearTimeout(n);
		let r = setTimeout(async () => {
			this.#f.delete(e);
			let t = fo(this.#l.nodes, e);
			if (t?.type !== "moon") return;
			!this.#p && this.#_ && (this.#p = dc(this.#_));
			let n = this.#p;
			if (n?.canBake()) try {
				let r = this.#m.get(e), i = await n.bakeLayer(e, t.params, this.getMoonBakeTarget());
				if (n !== this.#p) return;
				if (fo(this.#l.nodes, e)?.type !== "moon") {
					n.disposeLayer(e);
					return;
				}
				this.#m.set(e, i), r ? this.material.userData.applyMoonTextures?.(this.#m) : (this.#u = null, this.setManifest(this.#l)), this.dispatchEvent({ type: "moontexturechange" });
			} catch (t) {
				n === this.#p && console.error(`Failed to bake Moon layer ${e}.`, t);
			}
		}, 150);
		this.#f.set(e, r);
	}
	disposeStarfieldGlints() {
		this.#T.forEach((e) => {
			e.scene.remove(e.handle.object), e.handle.dispose(), e.target.dispose();
		}), this.#T.clear(), this.#C.clear();
	}
	disposeStarfieldGlint(e) {
		let t = this.#T.get(e);
		t && (t.scene.remove(t.handle.object), t.handle.dispose(), t.target.dispose(), this.#T.delete(e), this.#C.delete(e), this.material.userData.applyStarfieldScreenTextures?.(this.#C));
	}
	createStarfieldGlintTarget(e) {
		let t = new R.RenderTarget(1, 1, {
			depthBuffer: !1,
			format: R.RGBAFormat,
			generateMipmaps: !1,
			magFilter: R.LinearFilter,
			minFilter: R.LinearFilter,
			stencilBuffer: !1,
			type: R.UnsignedByteType
		});
		return t.texture.colorSpace = R.SRGBColorSpace, t.texture.generateMipmaps = !1, t.texture.name = `Starfield screen target ${e}`, t;
	}
	syncStarfieldGlint(e, t) {
		let n = this.#v;
		if (!n?.createGlints || lo(this.#g) !== "dynamic") {
			this.disposeStarfieldGlint(e);
			return;
		}
		let r = n.glintGeometryKey(t), i = this.#T.get(e);
		if (i) {
			if (i.geometryKey === r) {
				i.handle.setParams(t), i.handle.setCoverageTexture(null), i.dirty = !0;
				return;
			}
			i.scene.remove(i.handle.object), i.handle.dispose();
			let e = n.createGlints(t);
			e.setViewport(this.#y), e.setCoverageTexture(null), i.scene.add(e.object), i.handle = e, i.geometryKey = r, i.dirty = !0;
			return;
		}
		let a = n.createGlints(t), o = new R.Scene(), s = this.createStarfieldGlintTarget(e);
		a.setViewport(this.#y), a.setCoverageTexture(null), o.add(a.object), this.#T.set(e, {
			cameraQuaternion: new R.Quaternion(),
			dirty: !0,
			geometryKey: r,
			handle: a,
			hasCameraState: !1,
			projectionMatrix: new R.Matrix4(),
			scene: o,
			target: s
		}), this.#C.set(e, s.texture), this.material.userData.applyStarfieldScreenTextures?.(this.#C);
	}
	renderStarfieldGlintTargets(e, t) {
		let n = e;
		if (this.#T.size === 0 || typeof n.setRenderTarget != "function") return;
		n.getDrawingBufferSize?.(this.#E);
		let r = this.#T.values().next().value?.target, i = Math.max(1, Math.floor(this.#E.x || r?.width || 1)), a = Math.max(1, Math.floor(this.#E.y || r?.height || 1));
		t.getWorldQuaternion(this.#D);
		let o = Array.from(this.#T.values()).filter((e) => ((e.target.width !== i || e.target.height !== a) && (e.target.setSize(i, a), e.dirty = !0), (!e.hasCameraState || !e.cameraQuaternion.equals(this.#D) || !e.projectionMatrix.equals(t.projectionMatrix)) && (e.dirty = !0), e.dirty));
		if (o.length === 0) return;
		let s = n.getRenderTarget(), c = n.autoClear, l = n.getClearAlpha?.() ?? 1, u = n.getClearColor?.(this.#O)?.clone();
		n.autoClear = !0, n.setClearColor?.(0, 0), o.forEach((e) => {
			n.setRenderTarget(e.target), n.render(e.scene, t), e.cameraQuaternion.copy(this.#D), e.projectionMatrix.copy(t.projectionMatrix), e.hasCameraState = !0, e.dirty = !1;
		}), n.setRenderTarget(s), u && n.setClearColor?.(u, l), n.autoClear = c;
	}
	syncStarfieldTextures() {
		let e = /* @__PURE__ */ new Set();
		Qa(this.#l.nodes, (t) => {
			if (t.type !== "starfield") return;
			e.add(t.id), this.syncStarfieldGlint(t.id, t.params);
			let n = this.#v?.createBakeKey(t.params, void 0, null, bc) ?? "";
			this.#x.get(t.id) !== n && this.scheduleStarfieldTextureBake(t.id, t.params);
		}), Array.from(this.#S.keys()).forEach((t) => {
			if (e.has(t)) return;
			let n = this.#S.get(t);
			n && Ji(n), this.#S.delete(t), this.#x.delete(t);
		}), Array.from(this.#T.keys()).forEach((t) => {
			e.has(t) || this.disposeStarfieldGlint(t);
		}), Array.from(this.#b.entries()).forEach(([t, n]) => {
			e.has(t) || (clearTimeout(n), this.#b.delete(t));
		});
	}
	scheduleStarfieldTextureBake(e, t) {
		this.syncStarfieldGlint(e, t);
		let n = this.#v?.createBakeKey(t, void 0, null, bc) ?? "";
		if (this.#x.get(e) === n) return;
		let r = this.#b.get(e);
		r && clearTimeout(r);
		let i = setTimeout(() => {
			this.#b.delete(e);
			let t = fo(this.#l.nodes, e);
			if (t?.type !== "starfield") return;
			let r = this.#v?.createBakeKey(t.params, void 0, null, bc) ?? "";
			if (r !== n) {
				this.scheduleStarfieldTextureBake(e, t.params);
				return;
			}
			if (!this.#v && this.#_ && (this.#v = ue(this.#_)), !this.#v?.canBake()) return;
			let i = this.#v.bakeTexture(t.params, r, void 0, null, bc), a = this.#S.get(e);
			a && a !== i && Ji(a), this.#S.set(e, i), this.#x.set(e, r), a ? this.refreshStarfieldTextureBindings() : (this.#u = null, this.setManifest(this.#l)), this.dispatchEvent({ type: "starfieldtexturechange" });
		}, 150);
		this.#b.set(e, i);
	}
	replaceMaterial(e, t = null) {
		let n = this.material;
		this.material = e, e.userData.applyEditorLayerState?.(this.#n), this.#a.forEach((t, n) => {
			e.userData.applyImageLayerPlacement?.(n, t);
		}), e.userData.applyStarfieldTextures?.(this.#S), e.userData.applyStarfieldScreenTextures?.(this.#C), e.userData.applyCloudFieldTextures?.(this.#t), e.userData.applyMoonTextures?.(this.#m), e.userData.applyTime?.(this.#w), n.dispose(), this.disposeOwnedTexture(), this.#h = t;
	}
	applyLiveManifestUniformUpdates() {
		this.material.userData.applyCompositionParams?.(this.#l), this.material.userData.applyLayerParams && Qa(this.#l.nodes, this.material.userData.applyLayerParams), this.material.userData.applyImageTextures?.(this.#o), this.material.userData.applyStarfieldTextures?.(this.#S), this.material.userData.applyStarfieldScreenTextures?.(this.#C), this.material.userData.applyCloudFieldTextures?.(this.#t), this.material.userData.applyMoonTextures?.(this.#m), this.material.userData.applyTime?.(this.#w), this.material.userData.applyEditorLayerState?.(this.#n), this.#a.forEach((e, t) => {
			this.material.userData.applyImageLayerPlacement?.(t, e);
		});
	}
	setEditorPresentationEnabled(e) {
		return this.#r === e ? this : (this.#r = e, this.#u = null, this.setManifest(this.#l), this);
	}
	setEditorLayerState(e) {
		let t = {
			...this.#n,
			...e
		};
		return t.hoveredLayerId === this.#n.hoveredLayerId && t.selectedLayerId === this.#n.selectedLayerId ? this : (this.#n = t, this.material.userData.applyEditorLayerState?.(this.#n), this);
	}
	setEditorImageState(e) {
		let t = {};
		return Object.prototype.hasOwnProperty.call(e, "hoveredImageLayerId") && (t.hoveredLayerId = e.hoveredImageLayerId ?? null), Object.prototype.hasOwnProperty.call(e, "selectedImageLayerId") && (t.selectedLayerId = e.selectedImageLayerId ?? null), this.setEditorLayerState(t);
	}
	setHoveredImageLayerId(e) {
		return this.setEditorLayerState({ hoveredLayerId: e }), this;
	}
	setImageLayerPlacement(e, t) {
		return this.updateImageLayerPlacement(e, t);
	}
	updateImageLayerPlacement(e, t) {
		let n = fo(this.#l.nodes, e);
		return n?.type === "image" && (n.params = {
			...n.params,
			placement: t
		}), this.#a.set(e, t), this.material.userData.applyImageLayerPlacement?.(e, t), this.#l = Rt(this.#l), Qa(this.#l.nodes, (t) => {
			if (t.id === e) return;
			let n = L(t.type);
			n?.consumesLightSources && n.updateLive?.(this.#s, t);
		}), this;
	}
	updateLayerComposition(e, t) {
		let n = fo(this.#l.nodes, e);
		return n ? (t.blendMode !== void 0 && (n.blendMode = t.blendMode), t.opacity !== void 0 && (n.opacity = t.opacity), this.material.userData.applyLayerComposition?.(n), this) : this;
	}
	updateLayer(e, t) {
		let n = fo(this.#l.nodes, e);
		if (!n || n.type === "group") return this;
		n.params = t, this.#l = Rt(this.#l);
		let r = fo(this.#l.nodes, e);
		return !r || r.type === "group" ? this : (bn(this.#l, this.#t) && this.material.userData.applyCloudFieldTextures?.(this.#t), L(r.type)?.updateLive?.(this.#s, r), L(r.type)?.getLightSource && Qa(this.#l.nodes, (t) => {
			if (t.id === e) return;
			let n = L(t.type);
			n?.consumesLightSources && n.updateLive?.(this.#s, t);
		}), this.material.userData.applyTime?.(this.#w), this);
	}
	updateGradientLayer(e, t) {
		return this.updateLayer(e, t);
	}
	updateFieldGradientLayer(e, t) {
		return this.updateLayer(e, t);
	}
	updateSpotLayer(e, t) {
		return this.updateLayer(e, t);
	}
	updateStarfieldLayer(e, t) {
		return this.updateLayer(e, t);
	}
	updateMoonLayer(e, t) {
		return this.updateLayer(e, t);
	}
	setManifest(e) {
		let t = Bt(e);
		this.#l = t, this.applyGeometry(this.#l.geometry ?? this.#i), bn(this.#l, this.#t), this.syncStarfieldTextures(), this.syncMoonTextures();
		let n = lo(this.#g);
		if (n === "static") return this.#d.invalidate(), this;
		let r = uo(this.#l, n, this.#r);
		return this.#u === r ? (this.applyLiveManifestUniformUpdates(), this) : (this.replaceMaterial(ro(this.#l, this.#n, this.#o, this.#S, this.#C, /* @__PURE__ */ new Map(), this.#t, this.#m, this.#r)), this.#u = r, this.material.userData.applyTime?.(this.#w), this);
	}
	setBakedTexture(e) {
		return this.#c = e, this.replaceMaterial(co(e)), this.#u = null, this;
	}
	getStaticBakeInfo() {
		return this.#d.getInfo();
	}
	setStaticQuality(e) {
		return this.#d.setQuality(e), this;
	}
	setStaticCoverage(e) {
		return this.#d.setCoverage(e), this;
	}
	setStaticHdr(e) {
		return this.#d.setHdr(e), this;
	}
	invalidateBakeCache() {
		return ua(), this;
	}
	dispose() {
		this.#d.dispose(), this.geometry.dispose(), this.material.dispose(), this.disposeOwnedTexture(), xn(this.#t), this.disposeMoonTextures(), this.disposeStarfieldTextures(), this.disposeStarfieldGlints();
	}
}, Tc = class extends Error {
	constructor(e, t) {
		super(e), this.name = "LoaderAssetError", this.entry = t.entry ?? null, this.event = t.event, this.id = t.id, this.phase = t.phase, this.src = t.src;
	}
}, Ec = class {
	#e = {
		total: 0,
		loaded: 0,
		failed: 0,
		pending: 0
	};
	#t = /* @__PURE__ */ new Map();
	#n = /* @__PURE__ */ new Map();
	#r = /* @__PURE__ */ new Map();
	#i = {
		loaded: 0,
		failed: 0
	};
	#a = {
		complete: [],
		error: [],
		progress: [],
		start: []
	};
	#o = /* @__PURE__ */ new Map();
	register(e, t) {
		this.#n.set(e, t), typeof t.install == "function" && t.install(this);
	}
	setManifest(e) {
		for (let t of e) {
			if (!t.id) continue;
			this.#o.set(t.id, t);
			let e = this.#r.get(t.id);
			e && this.#y(e.src) !== this.#y(t.src) && (e.stale = !0);
		}
	}
	async load(e) {
		let t = this.#c(e);
		this.setManifest(t);
		let n = t.filter((e) => !e.lazy).map((e) => this.#m(e));
		this.#e = {
			failed: 0,
			loaded: 0,
			pending: n.length,
			total: n.length
		}, this.#_("start", { ...this.#e }), await Promise.allSettled(n), this.#_("complete", { ...this.#e });
	}
	async loadAsset(e, t, n) {
		try {
			let r = await this.#s(e, t);
			return n?.(null, r), r;
		} catch (e) {
			let t = this.#v(e);
			throw n?.(t), t;
		}
	}
	loadTexture(e, t) {
		return this.loadAsset("texture", e, t);
	}
	onProgress(e) {
		return this.#g("progress", e);
	}
	onError(e) {
		return this.#g("error", e);
	}
	onStart(e) {
		return this.#g("start", e);
	}
	onComplete(e) {
		return this.#g("complete", e);
	}
	async #s(e, t) {
		let n = this.#o.get(t) ?? null;
		if (!n && !this.#b(t)) {
			let e = this.#o.size === 0, n = new Tc(e ? `No manifest loaded. Cannot resolve id: "${t}"` : `Manifest loaded but id not found: "${t}". Available ids: ${[...this.#o.keys()].join(", ")}`, {
				id: t,
				phase: e ? "no-manifest" : "id-not-found"
			});
			throw this.#h(n, null), n;
		}
		let r = n ? n.src : t, i = n ? n.type : e, a = n ? n.id : this.#y(r), o = this.#y(r), s = this.#d(a, o);
		if (s.found) return s.data;
		let c = this.#f(a, o, r);
		if (c) return c;
		let l = this.#p(i, r, n).then((e) => (this.#t.set(a, e), o !== a && this.#t.set(o, e), this.#r.delete(a), o !== a && this.#r.delete(o), this.#i.loaded += 1, n && (this.#e.loaded += 1, --this.#e.pending), this.#_("progress", {
			...this.#e,
			data: e,
			entry: n,
			lifetime: { ...this.#i }
		}), e)).catch((e) => {
			let t = this.#v(e);
			throw this.#r.delete(a), o !== a && this.#r.delete(o), this.#h(t, n), t;
		}), u = {
			promise: l,
			src: r,
			entry: n
		};
		return this.#r.set(a, u), o !== a && this.#r.set(o, u), l;
	}
	#c(e) {
		return Array.isArray(e) ? e.map((e) => this.#l(e)) : "assets" in e ? e.assets.map((e) => this.#l(e)) : [this.#l(e)];
	}
	#l(e) {
		if (!this.#u(e)) throw new Tc("Invalid manifest entry.", { phase: "manifest-parse-error" });
		return e;
	}
	#u(e) {
		if (!e || typeof e != "object") return !1;
		let t = e;
		return typeof t.id == "string" && typeof t.type == "string" && (typeof t.src == "string" || Array.isArray(t.src) && t.src.every((e) => typeof e == "string"));
	}
	#d(e, t) {
		if (this.#t.has(e)) return {
			data: this.#t.get(e),
			found: !0
		};
		if (t !== e && this.#t.has(t)) {
			let n = this.#t.get(t);
			return this.#t.set(e, n), {
				data: n,
				found: !0
			};
		}
		return { found: !1 };
	}
	#f(e, t, n) {
		let r = this.#r.get(e);
		if (r && !r.stale && this.#y(r.src) === this.#y(n)) return r.promise;
		let i = this.#r.get(t);
		return i && !i.stale && this.#y(i.src) === this.#y(n) ? (this.#r.set(e, i), i.promise) : null;
	}
	async #p(e, t, n) {
		let r = this.#n.get(e);
		if (!r) throw new Tc(`No loader registered for type: ${e}`, {
			entry: n,
			phase: "missing-extension",
			src: t
		});
		return await new r(this).load(t, n);
	}
	async #m(e) {
		return await this.loadAsset(e.type, e.id || this.#y(e.src));
	}
	#h(e, t) {
		this.#i.failed += 1, t && (this.#e.failed += 1, --this.#e.pending);
		let n = {
			...this.#e,
			entry: t,
			error: e,
			lifetime: { ...this.#i }
		};
		this.#_("error", n), this.#_("progress", n);
	}
	#g(e, t) {
		return this.#a[e].push(t), () => {
			let n = this.#a[e], r = n.indexOf(t);
			r !== -1 && n.splice(r, 1);
		};
	}
	#_(e, t) {
		for (let n of this.#a[e]) try {
			n(t);
		} catch (e) {
			console.error(e);
		}
	}
	#v(e) {
		return e instanceof Error ? e : Error(String(e));
	}
	#y(e) {
		return typeof e == "string" ? e : JSON.stringify(e);
	}
	#b(e) {
		return !!(/^(https?:|blob:|data:)/.test(e) || /^(https?:)?\/\//.test(e) || /\.[a-zA-Z0-9]{1,5}$/.test(e) || e.startsWith("/") || e.startsWith("./") || e.startsWith("../"));
	}
};
//#endregion
//#region src/loader/extensions/texture.ts
function Dc(e) {
	return e.colorSpace = R.SRGBColorSpace, e.wrapS = R.ClampToEdgeWrapping, e.wrapT = R.ClampToEdgeWrapping, e.flipY = !1, e.minFilter = R.LinearMipmapLinearFilter, e.magFilter = R.LinearFilter, e.generateMipmaps = !0, e.needsUpdate = !0, e;
}
var Oc = class {
	static {
		this.type = "texture";
	}
	#e = new R.TextureLoader();
	async load(e, t) {
		let n = Array.isArray(e) ? e : [e], r = null;
		for (let e of n) try {
			return Dc(await this.#e.loadAsync(e));
		} catch (n) {
			r = new Tc(`Failed to load texture: ${e}`, {
				entry: t,
				event: n,
				phase: "network-error",
				src: e
			});
		}
		throw r ?? new Tc(`No texture sources for entry ${t?.id ?? "?"}`, {
			entry: t,
			phase: "network-error",
			src: e
		});
	}
}, kc = "manifest.json";
function Ac(e) {
	let t = [], n = (e) => {
		for (let r of e) r.type === "group" ? n(r.children) : r.type === "image" && t.push(r);
	};
	return n(e.nodes), t;
}
function jc(e) {
	switch (e.slice(e.lastIndexOf(".") + 1).toLowerCase()) {
		case "jpg":
		case "jpeg": return "image/jpeg";
		case "webp": return "image/webp";
		default: return "image/png";
	}
}
function Mc(e, t) {
	let n = e.slice();
	return URL.createObjectURL(new Blob([n], { type: t }));
}
async function Nc(e) {
	if (typeof e == "string") {
		let t = await fetch(e);
		if (!t.ok) throw Error(`Could not fetch zip bundle (${t.status} ${t.statusText}).`);
		return new Uint8Array(await t.arrayBuffer());
	}
	return e instanceof Uint8Array ? e : e instanceof ArrayBuffer ? new Uint8Array(e) : new Uint8Array(await e.arrayBuffer());
}
async function Pc(e) {
	let t = e.slice(), n = new Blob([t]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
	return new Uint8Array(await new Response(n).arrayBuffer());
}
var Fc = 101010256, Ic = 33639248, Lc = 67324752, Rc = 22, zc = 65535;
function Bc(e) {
	let t = Math.max(0, e.byteLength - Rc - zc);
	for (let n = e.byteLength - Rc; n >= t; --n) if (e.getUint32(n, !0) === Fc) return n;
	return -1;
}
async function Vc(e) {
	let t = new DataView(e.buffer, e.byteOffset, e.byteLength), n = Bc(t);
	if (n < 0) throw Error("Invalid zip bundle: end-of-central-directory record not found.");
	let r = t.getUint16(n + 10, !0), i = t.getUint32(n + 16, !0), a = new TextDecoder(), o = [];
	for (let n = 0; n < r; n += 1) {
		if (t.getUint32(i, !0) !== Ic) throw Error("Invalid zip bundle: malformed central directory.");
		let n = t.getUint16(i + 10, !0), r = t.getUint32(i + 20, !0), s = t.getUint16(i + 28, !0), c = t.getUint16(i + 30, !0), l = t.getUint16(i + 32, !0), u = t.getUint32(i + 42, !0), d = a.decode(e.subarray(i + 46, i + 46 + s));
		if (t.getUint32(u, !0) !== Lc) throw Error(`Invalid zip bundle: bad local header for "${d}".`);
		let f = t.getUint16(u + 26, !0), p = t.getUint16(u + 28, !0), m = u + 30 + f + p, h = e.subarray(m, m + r);
		if (n === 0) o.push(Promise.resolve([d, h]));
		else if (n === 8) o.push(Pc(h).then((e) => [d, e]));
		else throw Error(`Unsupported zip compression method ${n} for "${d}".`);
		i += 46 + s + c + l;
	}
	return Object.fromEntries(await Promise.all(o));
}
async function Hc(e, t = {}) {
	let n = t.toAssetUrl ?? Mc, r = await Vc(await Nc(e)), i = r[kc];
	if (!i) throw Error(`Zip bundle is missing ${kc}.`);
	let a = JSON.parse(new TextDecoder().decode(i)), o = Bt(a), s = a.assets ?? {}, c = /* @__PURE__ */ new Map(), l = [];
	for (let [e, t] of Object.entries(r)) {
		if (e === kc) continue;
		let r = n(t, s[e]?.mimeType ?? jc(e), e);
		c.set(e, r), l.push(r);
	}
	return {
		manifest: o,
		resolveAssetUrl: (e) => c.get(e) ?? e,
		dispose: () => {
			for (let e of l) e.startsWith("blob:") && typeof URL < "u" && URL.revokeObjectURL && URL.revokeObjectURL(e);
			c.clear(), l.length = 0;
		}
	};
}
async function Uc(e) {
	let t = await fetch(new URL(kc, e).href);
	if (!t.ok) throw Error(`Could not load ${kc} (${t.status}).`);
	return {
		manifest: Bt(await t.json()),
		resolveAssetUrl: (t) => new URL(t, e).href,
		dispose: () => {}
	};
}
async function Wc(e, t) {
	let n = t.split("/").filter(Boolean), r = e;
	for (let e = 0; e < n.length - 1; e += 1) r = await r.getDirectoryHandle(n[e]);
	let i = await r.getFileHandle(n[n.length - 1]);
	return URL.createObjectURL(await i.getFile());
}
async function Gc(e) {
	let t = await (await e.getFileHandle(kc)).getFile(), n = Bt(JSON.parse(await t.text())), r = /* @__PURE__ */ new Map();
	for (let t of Ac(n)) t.params.src && r.set(t.params.src, await Wc(e, t.params.src));
	return {
		manifest: n,
		resolveAssetUrl: (e) => r.get(e) ?? e,
		dispose: () => {
			for (let e of r.values()) typeof URL < "u" && URL.revokeObjectURL && URL.revokeObjectURL(e);
			r.clear();
		}
	};
}
async function Kc(e) {
	let t = structuredClone(e.manifest);
	for (let n of Ac(t)) {
		if (!n.params.src) continue;
		let t = await (await fetch(e.resolveAssetUrl(n.params.src))).blob(), r = await createImageBitmap(t), i = document.createElement("canvas");
		i.width = r.width, i.height = r.height;
		let a = i.getContext("2d");
		if (!a) {
			r.close();
			continue;
		}
		a.drawImage(r, 0, 0), r.close(), n.params.pixels = Array.from(a.getImageData(0, 0, i.width, i.height).data), n.params.width = i.width, n.params.height = i.height;
	}
	return t;
}
//#endregion
//#region src/loader/skybox-bundle.ts
function qc() {
	let e = new Ec();
	return e.register(Oc.type, Oc), e;
}
async function Jc(e, t = {}) {
	let n = t.loader ?? qc(), r = Ac(e.manifest).filter((e) => e.enabled && e.params.src), i = r.map((t) => ({
		id: t.id,
		src: e.resolveAssetUrl(t.params.src),
		type: Oc.type
	})), a = t.onProgress ? n.onProgress(t.onProgress) : null;
	try {
		await n.load(i);
	} finally {
		a?.();
	}
	let o = /* @__PURE__ */ new Map();
	return await Promise.all(r.map(async (e) => {
		try {
			o.set(e.id, await n.loadAsset(Oc.type, e.id));
		} catch {}
	})), o;
}
function Yc(e) {
	return typeof e == "object" && !!e && "manifest" in e && typeof e.resolveAssetUrl == "function";
}
async function Xc(e, t = {}) {
	let { onProgress: n, ...r } = t, i = !Yc(e), a = Yc(e) ? e : await Hc(e, r), o = qc(), s = await Jc(a, {
		loader: o,
		onProgress: n
	});
	return {
		bundle: a,
		imageTextures: s,
		loader: o,
		manifest: a.manifest,
		dispose: () => {
			s.forEach((e) => e.dispose()), s.clear(), i && a.dispose();
		}
	};
}
//#endregion
export { ba as COVERAGE_EDGE_FALLOFF_DEG, ia as DEFAULT_BAKE_WIDTH, d as DEFAULT_MAX_TEXTURE_SIZE, Ot as DEFAULT_MOON_SPRITE_ANGULAR_SIZE, mn as DEFAULT_SKYBOX_CLOUDS_PARAMS, n as DEFAULT_SKYBOX_COVERAGE, jr as DEFAULT_SPOT_BASE_ANGULAR_RADIUS, i as DEFAULT_STATIC_BAKE_QUALITY, ai as DEFAULT_SUN_BASE_ANGULAR_RADIUS, hn as FULL_MOON_SKYBOX_CLOUDS_PARAMS, rt as IMAGE_PLACEMENT_ELEVATION_LIMIT, Ec as Loader, Tc as LoaderAssetError, Sr as MOON_LIGHT_INTENSITY_SCALE_MAX, Dt as MOON_RESOLUTION_MAX, Et as MOON_RESOLUTION_MIN, kt as MOON_STYLE_EXPOSURE, uc as MoonGpuBakeService, b as SKYBOX_COVERAGE_CONTROLS, s as SKYBOX_COVERAGE_PRESETS, m as STATIC_BAKE_QUALITY_PRESETS, _i as SUN_LIGHT_INTENSITY_SCALE_MAX, wc as Skybox, hc as SkyboxGpuBakeService, Oc as TextureLoaderExtension, ne as alignTexels, ha as bakeSkyboxImageData, M as blendChannel, F as clamp, gn as cloneSkyboxCloudsParams, jt as cloneSkyboxMoonParams, Ac as collectImageLayers, ae as compositeBlendChannel, P as compositeOver, Cr as computeMoonLightSource, vi as computeSunEclipseCoverage, bi as computeSunEclipseGeometry, Si as computeSunLightSource, Dc as configureSkyboxImageTexture, gt as createAngularDecalPlacement, la as createBakeCacheKey, so as createBakedSkyboxTexture, _n as createDefaultSkyboxCloudsParams, At as createDefaultSkyboxMoonParams, Pr as createDefaultSpotParams, li as createDefaultSunParams, ht as createImagePlacementTangents, cc as createMoonBakeKey, dc as createMoonGpuBakeService, Ht as createSkyboxGeometry, gc as createSkyboxGpuBakeService, Wt as createSkyboxWireGeometry, t as createStaticBakeLayout, te as createStaticBakeLayoutKey, br as deriveMoonFrameLight, yt as directionFromPosition, f as estimateTextureBytes, ra as evaluateSkyboxDirection, L as getLayerRuntimeAdapter, v as getLayerRuntimeAdapters, p as getStaticBakeQualityPreset, h as idealEquirectHeightForViewport, ua as invalidateBakeCache, y as isFullSkyboxCoverage, r as isRegisteredLayerType, T as linearChannelToSrgb, pe as linearRgbToSrgbBytes, Gc as loadBundleFromDirectory, Uc as loadBundleFromUrl, Hc as loadBundleFromZip, Xc as loadSkyboxBundle, Jc as loadSkyboxImageTextures, Bt as migrateManifestToV2, vr as moonPhaseBrightness, _t as normalizeImagePlacement, x as normalizeSkyboxClip, o as normalizeSkyboxCoverage, Mt as normalizeSkyboxMoonParams, Fr as normalizeSpotParams, a as normalizeStaticBakeQuality, ui as normalizeSunParams, K as normalizeVector, me as parseHexColor, bt as placementFromPosition, wt as placementFromRotation, St as placementFromScale, vt as positionFromPlacement, Ir as positionFromSpot, di as positionFromSun, Tt as projectDirectionToImageUv, Rr as radiusScaleFromSpot, pi as radiusScaleFromSun, I as registerLayerRuntimeAdapter, Kc as rehydrateImagePixels, _ as rendererMaxTextureSize, he as rendererPixelRatio, ca as resolveBakeOptions, Rt as resolveCloudLightReferences, Ea as resolveEquirectOrientation, sc as resolveMoonBakeResolution, Ct as rotationFromPlacement, xt as scaleFromPlacement, c as shouldRelayoutStaticBake, Br as spotContainsDirection, Lr as spotFromPosition, zr as spotFromRadiusScale, D as srgbChannelToLinear, hi as sunContainsDirection, fi as sunFromPosition, mi as sunFromRadiusScale };
