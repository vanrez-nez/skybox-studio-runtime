import { $ as e, A as t, D as n, F as r, G as i, H as a, I as o, J as s, K as c, L as l, M as u, N as d, O as f, P as p, Q as m, R as h, U as g, V as _, W as v, X as y, Y as b, Z as x, d as S, et as C, it as w, j as T, k as E, m as D, nt as O, q as k, rt as A, t as j, tt as M, z as N } from "./starfield-bake-registry-D5mi0bgU.js";
import * as P from "three";
import * as ee from "three/tsl";
import { Fn as F, If as te, Loop as I, acos as L, cameraPosition as ne, cameraProjectionMatrixInverse as re, cameraWorldMatrix as ie, clamp as ae, cos as oe, dFdx as se, dFdy as ce, dot as le, exp as R, float as z, int as ue, length as de, log2 as fe, max as B, min as pe, mix as me, modelViewProjection as he, normalize as ge, positionGeometry as _e, positionWorld as ve, pow as ye, screenUV as be, select as xe, sin as Se, smoothstep as Ce, sqrt as we, struct as Te, sub as V, texture as Ee, time as De, uniform as H, vec2 as Oe, vec3 as ke, vec4 as Ae, wgslFn as U } from "three/tsl";
import * as W from "three/webgpu";
import { Color as je, NodeMaterial as Me, Vector3 as Ne } from "three/webgpu";
//#region src/image-placement-transform.ts
var Pe = [
	0,
	1,
	0
], Fe = [
	0,
	0,
	-1
], Ie = [
	1,
	0,
	0
], Le = [
	0,
	1,
	0
], Re = 89.9;
function ze(e, t, n) {
	return Math.min(n, Math.max(t, e));
}
function Be(e) {
	return e * Math.PI / 180;
}
function Ve(e) {
	return e * 180 / Math.PI;
}
function He(e) {
	return ((e + 180) % 360 + 360) % 360 - 180;
}
function Ue(e) {
	return (Math.round(e) % 360 + 360) % 360;
}
function We(e, t) {
	return e[0] * t[0] + e[1] * t[1] + e[2] * t[2];
}
function Ge(e, t) {
	return [
		e[0] - t[0],
		e[1] - t[1],
		e[2] - t[2]
	];
}
function Ke(e, t) {
	return [
		e[0] * t,
		e[1] * t,
		e[2] * t
	];
}
function qe(e, t) {
	return [
		e[0] + t[0],
		e[1] + t[1],
		e[2] + t[2]
	];
}
function Je(e, t) {
	return [
		e[1] * t[2] - e[2] * t[1],
		e[2] * t[0] - e[0] * t[2],
		e[0] * t[1] - e[1] * t[0]
	];
}
function G(e, t = Fe) {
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
function Ye(e, t, n) {
	let r = Be(n), i = Math.cos(r), a = Math.sin(r), o = G(t);
	return G(qe(qe(Ke(e, i), Ke(Je(o, e), a)), Ke(o, We(o, e) * (1 - i))), e);
}
function Xe(e, t = Pe, n = 0) {
	let r = G(e), i = Ge(G(t, Pe), Ke(r, We(G(t, Pe), r)));
	if (Math.hypot(i[0], i[1], i[2]) < 1e-6) {
		let e = Math.abs(r[1]) > .98 ? [
			0,
			0,
			1
		] : Pe;
		i = Ge(e, Ke(r, We(e, r)));
	}
	return i = G(i, Le), {
		tangentX: Ye(G(Je(r, i), Ie), r, n),
		tangentY: Ye(i, r, n)
	};
}
function Ze({ angularHeight: e, angularWidth: t, baseAngularHeight: n, baseAngularWidth: r, centerDirection: i, rotation: a = 0, upDirection: o = Pe }) {
	let s = G(i), c = Ue(a), { tangentX: l, tangentY: u } = Xe(s, o, c), d = Math.max(1e-4, e), f = Math.max(1e-4, t);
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
function K(e) {
	let t = e, n = G(t?.centerDirection ?? t?.normal ?? t?.center, Fe), r = Array.isArray(t?.center) ? Math.max(1e-4, Math.hypot(t.center[0], t.center[1], t.center[2])) : 1, i = typeof t?.angularWidth == "number" ? t.angularWidth : 2 * Math.atan(Math.max(1e-4, t?.width ?? .4) / (2 * r)), a = typeof t?.angularHeight == "number" ? t.angularHeight : 2 * Math.atan(Math.max(1e-4, t?.height ?? .3) / (2 * r));
	return Ze({
		angularHeight: a,
		angularWidth: i,
		baseAngularHeight: typeof t?.baseAngularHeight == "number" ? t.baseAngularHeight : a,
		baseAngularWidth: typeof t?.baseAngularWidth == "number" ? t.baseAngularWidth : i,
		centerDirection: n,
		rotation: typeof t?.rotation == "number" ? t.rotation : 0
	});
}
function Qe(e) {
	let t = G(e.centerDirection);
	return {
		x: He(Ve(Math.atan2(t[0], -t[2]))),
		y: Ve(Math.asin(ze(t[1], -1, 1)))
	};
}
function $e(e) {
	let t = Be(e.x), n = Be(ze(e.y, -89.9, Re)), r = Math.cos(n);
	return G([
		Math.sin(t) * r,
		Math.sin(n),
		-Math.cos(t) * r
	]);
}
function et(e, t, n) {
	let r = K(e);
	return Ze({
		angularHeight: r.angularHeight,
		angularWidth: r.angularWidth,
		baseAngularHeight: r.baseAngularHeight,
		baseAngularWidth: r.baseAngularWidth,
		centerDirection: $e(t),
		rotation: r.rotation,
		upDirection: n?.upDirection
	});
}
function tt(e) {
	let t = K(e);
	return {
		x: t.angularWidth / t.baseAngularWidth,
		y: t.angularHeight / t.baseAngularHeight
	};
}
function nt(e, t) {
	let n = K(e);
	return {
		...n,
		angularHeight: Math.max(1e-4, n.baseAngularHeight * Math.max(1e-4, t.y)),
		angularWidth: Math.max(1e-4, n.baseAngularWidth * Math.max(1e-4, t.x))
	};
}
function rt(e) {
	return K(e).rotation;
}
function it(e, t) {
	let n = K(e);
	return Ze({
		angularHeight: n.angularHeight,
		angularWidth: n.angularWidth,
		baseAngularHeight: n.baseAngularHeight,
		baseAngularWidth: n.baseAngularWidth,
		centerDirection: n.centerDirection,
		rotation: t
	});
}
function at(e, t) {
	let n = K(t), r = G(e), i = We(r, n.centerDirection);
	if (i <= 0) return null;
	let a = We(r, n.tangentX) / i, o = We(r, n.tangentY) / i, s = Math.tan(n.angularWidth / 2), c = Math.tan(n.angularHeight / 2);
	return s <= 0 || c <= 0 || a < -s || a > s || o < -c || o > c ? null : {
		u: a / (2 * s) + .5,
		v: .5 - o / (2 * c)
	};
}
//#endregion
//#region src/layer-addons/builtins/moon/params.ts
var ot = 128, st = 2048, ct = 2 * Math.atan(1 / 4), lt = {
	realistic: 1,
	cartoon: 1
};
function ut(e = [
	0,
	0,
	-1
]) {
	return {
		placement: Ze({
			angularHeight: ct,
			angularWidth: ct,
			centerDirection: G(e)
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
		exposure: lt.realistic,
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
function dt(e) {
	return {
		...e,
		placement: K(e.placement)
	};
}
function ft(e) {
	let t = ut(e?.placement?.centerDirection), n = e ?? {}, r = {
		...t,
		...n
	};
	return dt({
		placement: K(r.placement),
		resolutionMode: r.resolutionMode,
		photometryModel: "hapke-wac-643",
		lightLayerId: typeof r.lightLayerId == "string" ? r.lightLayerId : null,
		...r.resolvedLightDirection ? { resolvedLightDirection: G(r.resolvedLightDirection) } : {},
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
var pt = { type: "box" };
function mt(e) {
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
function ht(e) {
	let t = /* @__PURE__ */ new Map(), n = (e) => {
		e.forEach((e) => {
			e.type === "group" ? n(e.children) : t.set(e.id, e);
		});
	};
	return n(e), t;
}
function gt(e) {
	let t = ht(e.nodes), n = (e, n) => {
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
		let a = M(i.type);
		if (!a) return e;
		let o = a.getLightSource?.(i.params) ?? null;
		return o ? {
			...r(e),
			resolvedLightDirection: mt(o.direction)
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
function _t(e) {
	let t = ht(e.nodes), n = (e, n) => {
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
		let a = M(i.type);
		if (!a) return e;
		let o = a.getLightSource?.(i.params) ?? null;
		return o ? {
			...r(e),
			resolvedOccluderAngularRadius: o.angularRadius ?? 0,
			resolvedOccluderDirection: mt(o.direction)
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
function vt(e) {
	return yt(_t(gt(e)));
}
function yt(e) {
	let t = ht(e.nodes), n = (e) => {
		let { resolvedAngularRadius: t, resolvedIntensityScale: n, resolvedSourceDisc: r, ...i } = e;
		return i;
	}, r = (e) => {
		let r = (t) => ({
			...n(e),
			direction: mt(e.direction),
			directionLayerId: t
		});
		if (!e.directionLayerId) return r(null);
		let i = t.get(e.directionLayerId);
		if (!i) return r(null);
		let a = M(i.type);
		if (!a) return {
			...e,
			direction: mt(e.direction)
		};
		let o = a.getLightSource?.(i.params) ?? null;
		return o ? {
			...n(e),
			direction: mt(o.direction),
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
		params: ft(e.params)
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
function bt(e) {
	return e.version === 2 ? vt({
		...e,
		geometry: e.geometry ?? pt
	}) : vt({
		composition: e.composition,
		geometry: pt,
		nodes: e.layers.map((e) => ({ ...e })),
		version: 2
	});
}
//#endregion
//#region src/skybox/geometry.ts
function xt(e) {
	return e ?? pt;
}
function St(e = pt) {
	return xt(e).type === "sphere" ? new P.SphereGeometry(1, 64, 32) : new P.BoxGeometry(1, 1, 1);
}
function Ct(e = 1, t = 25, n = 25) {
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
	return new P.BufferGeometry().setAttribute("position", new P.Float32BufferAttribute(r, 3));
}
function wt(e = pt) {
	if (xt(e).type === "sphere") return Ct();
	let t = new P.BoxGeometry(1, 1, 1), n = new P.EdgesGeometry(t);
	return t.dispose(), n;
}
//#endregion
//#region src/layer-addons/shader-codegen.ts
function q(e) {
	return Number.isFinite(e) ? e.toFixed(8) : "0.0";
}
function Tt(e) {
	return `vec3<f32>(${q(e)})`;
}
function Et(e, t, n) {
	return `var ${e}: ${t} = ${n};`;
}
function Dt(e, t, n) {
	return `select(${n}, ${t}, ${e})`;
}
function Ot() {
	return "effectColor = vec4<f32>(0.0, 0.0, 0.0, 0.0);";
}
//#endregion
//#region src/layer-addons/builtins/clouds/mipped-texture.ts
function kt(e, t, n, r) {
	let i = new W.DataTexture(e, t, n);
	return i.format = W.RedFormat, i.type = W.UnsignedByteType, i.wrapS = r, i.wrapT = r, i.minFilter = W.LinearMipmapLinearFilter, i.magFilter = W.LinearFilter, i.generateMipmaps = !0, i.unpackAlignment = 1, i.needsUpdate = !0, i;
}
//#endregion
//#region src/layer-addons/builtins/clouds/cloud-field.ts
var At = {
	size: 512,
	tiles: 6,
	octaves: 5,
	persistence: .5,
	seed: 11
};
function jt(e, t) {
	return Math.max(1, Math.floor(Math.log2(e / (4 * t))) + 1);
}
function Mt(e) {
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
var Nt = [
	1,
	-1,
	1,
	-1,
	1,
	-1,
	0,
	0
], Pt = [
	1,
	1,
	-1,
	-1,
	0,
	0,
	1,
	-1
], Ft = (e) => e * e * e * (e * (e * 6 - 15) + 10), It = (e, t, n) => e + (t - e) * n;
function Lt(e, t, n, r) {
	let i = Math.floor(t), a = Math.floor(n), o = t - i, s = n - a, c = (e) => (e % r + r) % r, l = c(i), u = c(i + 1), d = c(a), f = c(a + 1), p = (t, n, r, i) => {
		let a = e[e[t & 255] + n & 255] & 7;
		return Nt[a] * r + Pt[a] * i;
	}, m = Ft(o), h = Ft(s);
	return It(It(p(l, d, o, s), p(u, d, o - 1, s), m), It(p(l, f, o, s - 1), p(u, f, o - 1, s - 1), m), h);
}
function Rt(e) {
	let { size: t, tiles: n, persistence: r, seed: i } = e, a = Math.min(e.octaves, jt(t, n)), o = Mt(i), s = new Float32Array(t * t), c = Infinity, l = -Infinity, u = 0;
	for (let e = 0; e < t; e += 1) {
		let i = e / t;
		for (let e = 0; e < t; e += 1) {
			let d = e / t, f = n, p = 1, m = 0, h = 0;
			for (let e = 0; e < a; e += 1) m += Lt(o, d * f, i * f, f) * p, h += p, f *= 2, p *= r;
			let g = m / h;
			g < c && (c = g), g > l && (l = g), s[u] = g, u += 1;
		}
	}
	let d = l - c || 1, f = new Uint8Array(t * t);
	for (let e = 0; e < s.length; e += 1) f[e] = Math.round((s[e] - c) / d * 255);
	return kt(f, t, t, W.RepeatWrapping);
}
//#endregion
//#region src/layer-addons/builtins/clouds/custom-sky-model.ts
var zt = F(([e]) => z(.75).mul(z(1).add(e.mul(e)))), Bt = F(([e, t]) => {
	let n = e.mul(e);
	return z(1.5).mul(z(1).sub(n).div(z(2).add(n))).mul(z(1).add(t.mul(t))).div(ye(B(z(1).add(n).sub(z(2).mul(e).mul(t)), 1e-4), 1.5));
});
function Vt(e) {
	return {
		direction: H(new Ne(0, 1, 0)),
		intensity: H(e.intensity),
		tint: H(new je(e.tint)),
		showDisc: H(+!!e.showDisc),
		angularRadius: H(0)
	};
}
function Ht(e) {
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
var Ut = Te({
	debugColor: "vec3",
	radiance: "vec3",
	transmission: "vec3"
}, "CustomSkySample");
function Wt(e, t = {}) {
	let n = {
		kr: H(.0025),
		km: H(.001),
		sun: Vt({
			intensity: 20,
			tint: "#ffffff",
			showDisc: !0
		}),
		moon: Vt({
			intensity: .2,
			tint: "#fff2e0",
			showDisc: !0
		}),
		mieDirectionalG: H(-.99),
		wavelength: H(new Ne(.65, .57, .475)),
		eyeHeight: H(.001),
		mistDensity: H(.04),
		mistHeight: H(.003),
		samples: H(ue(5)),
		exposure: H(2),
		up: H(new Ne(0, 1, 0)),
		cloudLow: Ht({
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
		cloudHigh: Ht({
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
	}, r = [n.sun, n.moon], i = 10.25, a = 4 * Math.PI, o = .08, s = 1.9, c = Math.cos(s), l = Math.sin(s), u = Ee(e), d = F(([e]) => {
		let t = z(1).sub(e), n = z(-.00287).add(t.mul(z(.459).add(t.mul(z(3.83).add(t.mul(z(-6.8).add(t.mul(5.25))))))));
		return z(.25).mul(R(pe(n, 12)));
	}), f = F(() => {
		let e = he;
		return e.z.assign(e.w), e;
	})(), p = F(() => {
		let e = ke(1).div(ye(n.wavelength, ke(4))), f = e.mul(n.kr.mul(a)).add(n.km.mul(a)), p = ge(t.direction ?? ve.sub(ne)), m = t.time ?? De, h = z(10).add(n.eyeHeight), g = n.up.mul(h), _ = ke(p.x, B(p.y, 0), p.z), v = _.div(B(de(_), 1e-4)), y = z(2).mul(le(g, v)), b = le(g, g).sub(i * i), x = z(.5).mul(y.negate().add(we(B(y.mul(y).sub(b.mul(4)), 0)))), S = R(z(16).mul(z(10).sub(h))), C = le(v, g).div(h), w = S.mul(d(C));
		function T(e) {
			let t = ge(e.direction), r = e.tint.mul(e.intensity), i = le(p, t), a = i.negate(), o = e.angularRadius, s = oe(B(L(ae(i, -1, 1)).sub(o), 0)), c = xe(o.greaterThan(0), s, i), l = c.negate(), u = le(t, n.up), m = z(1).div(t.y.abs().add(.15)), h = Oe(t.x, t.z).mul(m), g = m, _ = R(f.mul(S.mul(d(u))).negate()), v = B(B(_.r, _.g), _.b);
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
				frontColor: ke(0).toVar()
			};
		}
		let E = r.map(T), D = z(n.samples), O = x.div(D), k = O.mul(4), A = v.mul(O), j = g.add(A.mul(.5)).toVar();
		I({
			start: ue(0),
			end: n.samples
		}, () => {
			let e = B(de(j), 1e-4), t = R(z(16).mul(z(10).sub(e))), n = d(le(v, j).div(e));
			for (let r of E) {
				let i = le(r.dir, j).div(e), a = w.add(t.mul(d(i).sub(n))), o = R(f.mul(B(a, 0)).negate());
				r.frontColor.addAssign(o.mul(t.mul(k)));
			}
			j.addAssign(A);
		});
		let M = ke(0).toVar(), N = ke(0).toVar();
		for (let t of E) {
			let r = t.frontColor.mul(e.mul(n.kr)).mul(t.irradiance), i = t.frontColor.mul(n.km).mul(t.irradiance), a = zt(t.phaseCos).mul(r);
			N.addAssign(a), M.addAssign(a.add(Bt(n.mieDirectionalG, t.phaseCosEff).mul(i)));
		}
		let P = R(f.mul(S.mul(d(le(p, g).div(h)))).negate()), ee = E.reduce((e, t) => e.add(t.irradiance.mul(Ce(.9999566769464484, .9999766769464484, t.cosTheta).mul(t.light.showDisc))), ke(0)).mul(P).mul(Ce(z(-.0093), z(0), p.y));
		function F(e, t, n, r, i) {
			let a = u.sample(e).level(n).r, o = u.sample(t).level(r).r;
			return {
				a,
				b: o,
				level: me(a, o, i.blend).mul(i.norm).add(i.bias)
			};
		}
		function re(e, t, n, r, i, a, o) {
			let { a: s, b: c, level: l } = F(e, t, n, r, a), d = Oe(s.sub(.5), c.sub(.5)).mul(1), f = u.sample(e.mul(5).add(.37).add(d)).level(i).r, p = B(l.sub(V(1, o.coverage)), 0), m = o.density.mul(10), h = R(p.mul(m).negate());
			return B(p.sub(f.mul(.12).mul(h)), 0).mul(m);
		}
		function ie(e, t, n, r, i, a) {
			let { level: o } = F(e, t, n.add(2), r.add(2), i);
			return B(o.sub(V(1, a)), 0);
		}
		function he(e) {
			return fe(B(B(de(se(e)), de(ce(e))).mul(n.fieldSize), 1e-6));
		}
		function _e(e) {
			let t = B(z(10).add(e), h.add(1e-4)), n = z(2).mul(le(g, p)), r = le(g, g).sub(t.mul(t)), i = z(.5).mul(n.negate().add(we(B(n.mul(n).sub(r.mul(4)), 0))));
			return {
				worldXZ: g.add(p.mul(i)).xz,
				t: i,
				shellRadius: t
			};
		}
		function be(e, t, n, r, i) {
			let a = oe(t), o = Se(t);
			return Oe(e.x.mul(a).sub(e.y.mul(o)), e.x.mul(o).add(e.y.mul(a))).add(m.mul(n)).div(r).add(i);
		}
		function Te(e, t) {
			return {
				uvA: be(e, t.seed, t.speed, t.featureSize, t.seed),
				uvB: be(e, t.seed.add(s), t.morphSpeed, t.featureSize.mul(t.morphScale), t.seed.add(17.31))
			};
		}
		function Ee(e) {
			let { worldXZ: t, t: n, shellRadius: r } = _e(e.altitude), { uvA: i, uvB: a } = Te(t, e), o = e.morphBlend, s = z(1).div(we(V(1, o).mul(V(1, o)).add(o.mul(o)))), c = {
				blend: o,
				norm: s,
				bias: z(.5).mul(V(1, s))
			}, l = R(z(16).mul(z(10).sub(r))), u = le(g, p).add(n).div(r), m = B(w.sub(l.mul(d(u))), 0), h = R(f.mul(m).negate()), _ = he(i), v = he(a);
			return {
				worldXZ: t,
				uvA: i,
				uvB: a,
				lodA: B(_, 0),
				lodB: B(v, 0),
				lodDetail: B(_.add(Math.log2(7)), 0),
				morph: c,
				shellDensity: l,
				airTransmit: h
			};
		}
		function H(e, t, n, r) {
			let { worldXZ: i, uvA: a, uvB: s, lodA: u, lodB: p, lodDetail: m, morph: h, shellDensity: g, airTransmit: _ } = t, v = re(a, s, u, p, m, h, e), y = V(1, R(v.negate())).toVar(), b = y.mul(V(2, y)), x = n.altitude.sub(e.altitude), S = B(x, 0), C = Ce(z(0), z(.01), x).mul(n.enabled), w = u.add(fe(e.featureSize.div(n.featureSize))), T = w.sub(fe(n.morphScale)), D = ke(0).toVar();
			for (let t of E) te(t.relevant, () => {
				let m = t.slope.div(e.featureSize).mul(o), _ = Oe(t.slope.x.mul(c).sub(t.slope.y.mul(l)), t.slope.x.mul(l).add(t.slope.y.mul(c))).div(e.featureSize.mul(e.morphScale)).mul(o), v = Oe(a).toVar(), y = Oe(s).toVar(), x = z(0).toVar();
				I(4, () => {
					v.addAssign(m), y.addAssign(_), x.addAssign(ie(v, y, u, p, h, e.coverage));
				});
				let E = x.mul(1 / 4).mul(e.density).mul(10).mul(t.pathLength).toVar(), O = Te(i.add(t.slope.mul(S)), n);
				E.addAssign(ie(O.uvA, O.uvB, w, T, r.morph, n.coverage).mul(n.density).mul(10).mul(.2).mul(t.pathLength).mul(C));
				let k = t.irradiance.mul(R(f.mul(g.mul(d(t.cosZenith))).negate())), A = z(0);
				for (let n = 0; n < 3; n += 1) A = A.add(z(.6 ** n).mul(Bt(e.phaseG.mul(.75 ** n), t.cosThetaEff)).mul(R(E.mul(.5 ** n).negate())));
				let j = Ce(e.phaseG.sub(.3), pe(e.phaseG.add(.2), .98), t.cosThetaEff);
				D.addAssign(k.mul(.06).mul(A).mul(me(b, z(1), j)));
			});
			let O = N.mul(.9).mul(R(v.mul(.25).negate()));
			return {
				color: D.add(O).mul(_).add(N.mul(V(1, _))),
				alpha: y
			};
		}
		let Ae = Ee(n.cloudLow), U = Ee(n.cloudHigh), W = z(0).toVar(), je = z(0).toVar(), Me = ke(0).toVar(), Ne = ke(0).toVar();
		te(p.y.greaterThan(0).and(n.cloudHigh.enabled.greaterThan(0)).and(n.cloudHigh.coverage.greaterThan(0)), () => {
			let e = H(n.cloudHigh, U, n.cloudLow, Ae);
			je.assign(e.alpha), Ne.assign(e.color);
		}), te(p.y.greaterThan(0).and(n.cloudLow.enabled.greaterThan(0)).and(n.cloudLow.coverage.greaterThan(0)), () => {
			let e = H(n.cloudLow, Ae, n.cloudHigh, U);
			W.assign(e.alpha), Me.assign(e.color);
		});
		let Pe = n.cloudHigh.altitude.greaterThanEqual(n.cloudLow.altitude), Fe = xe(Pe, Ne, Me), Ie = xe(Pe, je, W), Le = xe(Pe, Me, Ne), Re = xe(Pe, W, je);
		M.assign(me(M, Fe, Ie)), M.assign(me(M, Le, Re)), M.addAssign(ee.mul(V(1, Ie)).mul(V(1, Re)));
		let ze = R(n.mistDensity.mul(R(n.eyeHeight.div(n.mistHeight).negate())).div(B(p.y, .015)).negate()), Be = E.reduce((e, t) => e.add(t.irradiance.mul(t.groundTransmit).mul(z(.05).add(Bt(z(-.5), t.phaseCosEff).mul(.02)))), ke(0));
		M.assign(M.mul(ze).add(Be.mul(V(1, ze))));
		let Ve = ke(W, je, W.mul(je)), He = V(1, Ie).mul(V(1, Re));
		return Ut(Ve, M, P.mul(He).mul(ze));
	})(), m = F(() => {
		let e = p;
		return Ae(me(V(1, R(e.get("radiance").mul(n.exposure).negate())), e.get("debugColor"), n.debugLayers), 1);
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
function Gt(e, t) {
	let n = P.MathUtils.degToRad(90 - e), r = P.MathUtils.degToRad(t), i = new P.Vector3().setFromSphericalCoords(1, n, r);
	return [
		i.x,
		i.y,
		i.z
	];
}
var Kt = {
	direction: Gt(18, 180),
	directionLayerId: null,
	disc: !0,
	intensity: 20,
	tint: "#ffffff"
}, qt = {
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
	field: At,
	km: .001,
	kr: .0025,
	mieDirectionalG: -.99,
	mistDensity: .04,
	mistHeight: .003,
	moon: {
		direction: Gt(-30, 0),
		directionLayerId: null,
		disc: !0,
		intensity: .2,
		tint: "#fff2e0"
	},
	motionMode: "static",
	samples: 5,
	sun: Kt,
	time: 0
}, Jt = {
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
	field: At,
	km: .0104,
	kr: 7e-4,
	mieDirectionalG: -.956,
	mistDensity: .12,
	mistHeight: .004,
	moon: {
		direction: Gt(11.1, 180),
		directionLayerId: null,
		disc: !1,
		intensity: 1.1,
		tint: "#bbdafb"
	},
	motionMode: "static",
	samples: 9,
	sun: {
		direction: Gt(-12.8, 180),
		directionLayerId: null,
		disc: !1,
		intensity: 0,
		tint: "#ffffff"
	},
	time: 0
};
function Yt(e) {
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
function Xt() {
	return Yt(qt);
}
function Zt(e) {
	return [
		e.size,
		e.tiles,
		e.octaves,
		e.persistence,
		e.seed
	].join(":");
}
function Qt(e) {
	return {
		octaves: e.octaves,
		persistence: e.persistence,
		seed: e.seed,
		size: e.size,
		tiles: e.tiles
	};
}
function $t(e, t) {
	let n = /* @__PURE__ */ new Set(), r = !1, i = (e) => {
		e.forEach((e) => {
			if (e.type === "group") {
				i(e.children);
				return;
			}
			if (e.type !== "clouds") return;
			n.add(e.id);
			let a = Zt(e.params.field), o = t.get(e.id);
			if (o?.userData.cloudFieldKey === a || !e.enabled) return;
			let s = Rt(Qt(e.params.field));
			s.name = `Cloud field ${e.id}`, s.userData.cloudFieldKey = a, t.set(e.id, s), o?.dispose(), r = !0;
		});
	};
	return i(e.nodes), Array.from(t.entries()).forEach(([e, i]) => {
		n.has(e) || (i.dispose(), t.delete(e), r = !0);
	}), r;
}
function en(e) {
	e.forEach((e) => e.dispose()), e.clear();
}
function tn(e, t) {
	e?.sampleData.forEach((e, n) => {
		let r = t.get(n);
		r && e.model.setFieldTexture(r);
	});
}
function nn(e, t) {
	t.direction.value.set(...e.direction).normalize(), t.intensity.value = e.intensity * (e.resolvedIntensityScale ?? 1), t.tint.value.set(e.tint), t.showDisc.value = e.disc && !e.resolvedSourceDisc ? 1 : 0, t.angularRadius.value = e.resolvedAngularRadius ?? 0;
}
function rn(e, t) {
	t.enabled.value = +!!e.enabled, t.altitude.value = e.altitude, t.featureSize.value = e.featureSize, t.speed.value = e.speed, t.morphBlend.value = e.morphBlend, t.morphScale.value = e.morphScale, t.morphSpeed.value = e.morphSpeed, t.coverage.value = e.coverage, t.density.value = e.density, t.phaseG.value = e.phaseG;
}
function an(e, t) {
	e.uniforms.kr.value = t.kr, e.uniforms.km.value = t.km, e.uniforms.mieDirectionalG.value = t.mieDirectionalG, e.uniforms.samples.value = Math.round(t.samples), e.uniforms.eyeHeight.value = t.eyeHeight, e.uniforms.mistDensity.value = t.mistDensity, e.uniforms.mistHeight.value = t.mistHeight, e.uniforms.exposure.value = t.exposure, e.uniforms.fieldSize.value = t.field.size, e.uniforms.debugLayers.value = +!!t.debugLayers, nn(t.sun, e.uniforms.sun), nn(t.moon, e.uniforms.moon), rn(t.cloudLow, e.uniforms.cloudLow), rn(t.cloudHigh, e.uniforms.cloudHigh);
}
function on(e) {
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
function sn(e) {
	return e.map((e) => ({
		layerId: e.layer.id,
		model: null,
		motionMode: e.layer.params.motionMode,
		time: null
	}));
}
function cn({ bindings: e, direction: t, resourceTextures: n, uniforms: r }) {
	let i = /* @__PURE__ */ new Map(), a = {}, o = {};
	return e.forEach((e, s) => {
		let c = e.layer.params, l = n.get(e.layer.id);
		if (!l) return;
		let u = H(c.time), d = Wt(l, {
			direction: t,
			time: u
		});
		an(d, c), r[s].model = d, r[s].time = u;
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
function ln(e, t) {
	let n = e.find((e) => e.layerId === t.id);
	n?.model && (an(n.model, t.params), n.motionMode = t.params.motionMode, t.params.motionMode === "static" && n.time && (n.time.value = t.params.time));
}
function un(e, t) {
	e.forEach((e) => {
		e.time && e.motionMode === "dynamic" && (e.time.value = t);
	});
}
function dn(e) {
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
var fn = {
	collect: on,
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
		return r ? dn(r) : Ot();
	},
	createSampleNodes: cn,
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
	createUniforms: sn,
	getTopologyKey: () => ({}),
	type: "clouds",
	updateTime: un,
	updateUniforms: ln
};
w({
	type: "clouds",
	updateLive: (e, t) => e.applyLayerParams(t),
	wgsl: fn,
	getTopologyKey: (e) => fn.getTopologyKey(e),
	consumesLightSources: !0
});
//#endregion
//#region src/skybox/stops.ts
function pn(e) {
	return [...e.stops].map((e) => ({
		color: e.color,
		midpoint: k((e.midpoint ?? 50) / 100, .01, .99),
		opacity: k(e.opacity / 100),
		t: k(e.location / 100)
	})).sort((e, t) => e.t - t.t);
}
function mn(t) {
	let [n, r, i] = e(t.color);
	return new P.Vector4(n, r, i, t.opacity);
}
//#endregion
//#region src/layer-addons/builtins/gradient.ts
function hn(e) {
	let t = e * Math.PI / 180;
	return [
		Math.sin(t),
		Math.cos(t),
		0
	];
}
function gn(e, t) {
	let n = hn(t.rotation), r = e[0] * n[0] + e[1] * n[1] + e[2] * n[2];
	return h(o(t.stops), r * .5 + .5);
}
function _n(e) {
	let t = e * Math.PI / 180;
	return new P.Vector3(Math.sin(t), Math.cos(t), 0).normalize();
}
function vn(e) {
	return e.map((e) => {
		let t = pn(e.layer.params);
		return {
			axis: H(_n(e.layer.params.rotation)),
			layerId: e.layer.id,
			stops: Array.from({ length: e.stopCount }, (e, n) => {
				let r = t[n] ?? {
					color: "#000000",
					midpoint: .5,
					opacity: 0,
					t: 0
				};
				return {
					color: H(mn(r)),
					midpoint: H(r.midpoint),
					t: H(r.t)
				};
			})
		};
	});
}
function yn(e, t) {
	let n = e.find((e) => e.layerId === t.id);
	if (!n) return;
	let r = pn(t.params);
	n.axis.value.copy(_n(t.params.rotation)), n.stops.forEach((e, t) => {
		let n = r[t] ?? {
			color: "#000000",
			midpoint: .5,
			opacity: 0,
			t: 0
		};
		e.color.value.copy(mn(n)), e.midpoint.value = n.midpoint, e.t.value = n.t;
	});
}
function bn(e) {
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
function xn(e) {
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
var Sn = {
	collect: bn,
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
		return r ? xn(r) : Ot();
	},
	createSampleParameters: (e, t) => Object.fromEntries(e.flatMap((e) => {
		let n = t[e.index];
		return [[`${e.parameterPrefix}Axis`, n.axis], ...Array.from({ length: e.stopCount }, (t, r) => [
			[`${e.parameterPrefix}StopColor${r}`, n.stops[r].color],
			[`${e.parameterPrefix}StopMidpoint${r}`, n.stops[r].midpoint],
			[`${e.parameterPrefix}StopT${r}`, n.stops[r].t]
		]).flat()];
	})),
	createUniforms: vn,
	getTopologyKey: (e) => ({
		mode: e.params.mode,
		stopCount: e.params.stops.length
	}),
	type: "gradient",
	updateUniforms: yn
};
w({
	type: "gradient",
	sampleCpu: (e, t) => gn(e, t),
	updateLive: (e, t) => e.applyLayerParams(t),
	wgsl: Sn,
	getTopologyKey: (e) => Sn.getTopologyKey(e)
});
//#endregion
//#region src/skybox/colors.ts
function Cn(t) {
	let [n, r, i] = e(t);
	return new P.Vector3(n, r, i);
}
//#endregion
//#region src/layer-addons/builtins/field-gradient.ts
function wn(t, n) {
	if (n.anchors.length === 0) return [
		0,
		0,
		0,
		0
	];
	let r = i(t, k(n.amplitude, 0, .6), Math.max(1e-4, n.frequency)), a = 0, o = 0, s = 0, c = 0;
	return n.anchors.forEach((t) => {
		let i = f(r, T(t.x, t.y)), l = n.mode === "gaussian" ? Math.exp(-(i * i) / (2 * (.46 / n.power) ** 2)) : 1 / (i + 5e-4) ** n.power, u = e(t.color);
		a += u[0] * l, o += u[1] * l, s += u[2] * l, c += l;
	}), c <= 0 ? [
		0,
		0,
		0,
		0
	] : [
		a / c,
		o / c,
		s / c,
		1
	];
}
function Tn(e) {
	return +(e === "gaussian");
}
function En(e, t) {
	let n = (k(e) - .5) * Math.PI * 2, r = (.5 - k(t)) * Math.PI, i = Math.cos(r);
	return new P.Vector3(i * Math.cos(n), Math.sin(r), i * Math.sin(n)).normalize();
}
function Dn(e) {
	return e.map((e) => ({
		amplitude: H(k(e.layer.params.amplitude, 0, .6)),
		anchors: Array.from({ length: e.anchorCount }, (t, n) => {
			let r = e.layer.params.anchors[n] ?? {
				color: "#000000",
				x: .5,
				y: .5
			};
			return {
				color: H(Cn(r.color)),
				direction: H(En(r.x, r.y))
			};
		}),
		frequency: H(Math.max(1e-4, e.layer.params.frequency)),
		layerId: e.layer.id,
		mode: H(Tn(e.layer.params.mode)),
		power: H(Math.max(1e-4, e.layer.params.power))
	}));
}
function On(e, t) {
	let n = e.find((e) => e.layerId === t.id);
	n && (n.amplitude.value = k(t.params.amplitude, 0, .6), n.frequency.value = Math.max(1e-4, t.params.frequency), n.mode.value = Tn(t.params.mode), n.power.value = Math.max(1e-4, t.params.power), n.anchors.forEach((e, n) => {
		let r = t.params.anchors[n] ?? {
			color: "#000000",
			x: .5,
			y: .5
		};
		e.color.value.copy(Cn(r.color)), e.direction.value.copy(En(r.x, r.y));
	}));
}
function kn(e) {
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
function An(e) {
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
    ${Et("fieldDirection", "vec3<f32>", "direction")}
    let warpScale = warpAmplitude;
    if (warpScale > 0.0) {
      let warpX = sin((direction.y * warpFrequency + 0.23) * ${q(Math.PI * 2)}) * cos((direction.z * warpFrequency + 0.41) * ${q(Math.PI * 2)});
      let warpY = cos((direction.z * warpFrequency + 0.17) * ${q(Math.PI * 2)}) * sin((direction.x * warpFrequency + 0.37) * ${q(Math.PI * 2)});
      let warpZ = sin((direction.x * warpFrequency - 0.31) * ${q(Math.PI * 2)}) * cos((direction.y * warpFrequency + 0.29) * ${q(Math.PI * 2)});
      fieldDirection = normalize(direction + vec3<f32>(warpX, warpY, warpZ) * warpScale);
    }
    ${Et("weightedColor", "vec3<f32>", "vec3<f32>(0.0)")}
    ${Et("weightSum", "f32", "0.0")}
    ${t}
    if (weightSum > 0.0) {
      effectColor = vec4<f32>(weightedColor / weightSum, 1.0);
    } else {
      effectColor = vec4<f32>(0.0, 0.0, 0.0, 0.0);
    }
  }`;
}
var jn = {
	collect: kn,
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
		return r ? An(r) : Ot();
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
	createUniforms: Dn,
	getTopologyKey: (e) => ({ anchorCount: e.params.anchors.length }),
	type: "field-gradient",
	updateUniforms: On
};
w({
	type: "field-gradient",
	sampleCpu: (e, t) => wn(e, t),
	updateLive: (e, t) => e.applyLayerParams(t),
	wgsl: jn,
	getTopologyKey: (e) => jn.getTopologyKey(e)
});
//#endregion
//#region src/skybox/empty-texture.ts
var Mn = new P.DataTexture(new Uint8Array([
	0,
	0,
	0,
	0
]), 1, 1, P.RGBAFormat);
Mn.colorSpace = P.SRGBColorSpace, Mn.needsUpdate = !0;
//#endregion
//#region src/skybox/overlay.ts
var Nn = .18, Pn = .75, Fn = 1.75, In = 1e-4, Ln = .01;
//#endregion
//#region src/layer-addons/builtins/image.ts
function Rn(e, t) {
	let n = t.placement;
	if (!n || !t.pixels || t.width <= 0 || t.height <= 0) return [
		0,
		0,
		0,
		0
	];
	let r = at(e, n);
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
	let o = i * (t.width - 1), s = a * (t.height - 1), c = Math.floor(o), l = Math.floor(s), u = c + 1, d = l + 1, f = o - c, m = s - l;
	return p(p(N(t, c, l), N(t, u, l), f), p(N(t, c, d), N(t, u, d), f), m);
}
function zn(e) {
	if (!e) return {
		centerDirection: new P.Vector3(0, 0, -1),
		halfSize: new P.Vector2(0, 0),
		tangentX: new P.Vector3(1, 0, 0),
		tangentY: new P.Vector3(0, 1, 0)
	};
	let t = K(e);
	return {
		centerDirection: new P.Vector3(...t.centerDirection),
		halfSize: new P.Vector2(Math.max(0, Math.tan(t.angularWidth / 2)), Math.max(0, Math.tan(t.angularHeight / 2))),
		tangentX: new P.Vector3(...t.tangentX),
		tangentY: new P.Vector3(...t.tangentY)
	};
}
function Bn(e) {
	return e.map((e) => {
		let t = zn(e.layer.params.placement);
		return {
			centerDirection: H(t.centerDirection),
			halfSize: H(t.halfSize),
			layerId: e.layer.id,
			tangentX: H(t.tangentX),
			tangentY: H(t.tangentY)
		};
	});
}
function Vn(e, t, n) {
	let r = e.find((e) => e.layerId === t);
	if (!r) return;
	let i = zn(n);
	r.centerDirection.value.copy(i.centerDirection), r.tangentX.value.copy(i.tangentX), r.tangentY.value.copy(i.tangentY), r.halfSize.value.copy(i.halfSize);
}
function Hn(e, t) {
	e.userData.applyImageLayerPlacement = t;
}
function Un(e) {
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
function Wn(e, t) {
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
      let imageEdgeWidth = clamp(fwidth(imageEdgeDistance), 0.000001, ${q(Ln)});
      let imageHardInside = step(${q(In)}, imageDenom) *
        step(0.0, ${t.halfSize}.x) *
        step(0.0, ${t.halfSize}.y);
      let imageNearRect = step(-imageEdgeWidth, imageEdgeDistance);
      let imageValid = imageHardInside *
        imageNearRect *
        smoothstep(-imageEdgeWidth, imageEdgeWidth, imageEdgeDistance);
      return vec4<f32>(imageU, imageV, imageValid, 0.0);
    `;
}
function Gn(e) {
	return U(`
    fn skyboxStudioImageSampleInfo${e.index}(
      direction: vec3<f32>,
      imageCenterDirection: vec3<f32>,
      imageTangentX: vec3<f32>,
      imageTangentY: vec3<f32>,
      imageHalfSize: vec2<f32>
    ) -> vec4<f32> {
      ${Wn(e, {
		centerDirection: "imageCenterDirection",
		halfSize: "imageHalfSize",
		tangentX: "imageTangentX",
		tangentY: "imageTangentY"
	})}
    }
  `);
}
var Kn = U("\n  fn skyboxStudioApplyImageMask(color: vec4<f32>, valid: f32) -> vec4<f32> {\n    return vec4<f32>(color.rgb, color.a * valid);\n  }\n");
function qn(e, t) {
	return e.get(t.id) ?? Mn;
}
function Jn(e, t) {
	e.forEach((e, n) => {
		e.textureNode.value = t.get(n) ?? Mn;
	});
}
function Yn(e, t, n, r) {
	let i = /* @__PURE__ */ new Map();
	return {
		sampleData: i,
		sampleNodes: Object.fromEntries(e.map((e) => {
			let a = r[e.index], o = Gn(e)({
				direction: t,
				imageCenterDirection: a.centerDirection,
				imageHalfSize: a.halfSize,
				imageTangentX: a.tangentX,
				imageTangentY: a.tangentY
			}), s = Oe(o.x, o.y), c = Ee(qn(n, e.layer), s).setName(`imageTexture${e.index}`);
			c.getUniformHash = () => `skybox-image-texture:${e.layer.id}`;
			let l = Kn({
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
var Xn = {
	collect: Un,
	createParameterDeclarations: (e) => e.map((e) => `,
      ${e.parameterName}: vec4<f32>`).join(""),
	createSampleExpression: (e, t, n) => {
		let r = n.bindingsByLayerId.get(e.id);
		return r ? `effectColor = ${r.parameterName};` : Ot();
	},
	createSampleNodes: ({ bindings: e, direction: t, imageTextures: n, uniforms: r }) => {
		let i = Yn(e, t, n, r);
		return {
			editorProjectionByLayerId: new Map(Array.from(i.sampleData.entries()).map(([e, t]) => [e, {
				uv: Oe(t.sampleInfo.x, t.sampleInfo.y),
				valid: t.sampleInfo.z
			}])),
			sampleData: i.sampleData,
			sampleNodesByLayerId: Object.fromEntries(e.map((e) => [e.layer.id, i.sampleNodes[e.parameterName]])),
			sampleNodesByParameterName: i.sampleNodes,
			textureSlots: Object.fromEntries(Array.from(i.sampleData.entries()).map(([e, t]) => [e, t.textureNode]))
		};
	},
	createSampleParameters: (e, t, n) => n?.sampleNodesByParameterName ?? {},
	createUniforms: Bn,
	getTopologyKey: (e) => ({
		hasPlacement: !!e.params.placement,
		hasSrc: !!e.params.src,
		height: e.params.height,
		width: e.params.width
	}),
	type: "image",
	updateUniforms: (e, t) => Vn(e, t.id, t.params.placement)
};
w({
	type: "image",
	sampleCpu: (e, t) => Rn(e, t),
	updateLive: (e, t) => e.applyImagePlacement(t.id, t.params.placement),
	wgsl: Xn,
	wgslEditorOverlay: !0,
	getTopologyKey: (e) => Xn.getTopologyKey(e),
	getLightSource: (e) => {
		let t = e.placement;
		return t ? { direction: [...t.centerDirection] } : null;
	}
});
//#endregion
//#region src/layer-addons/builtins/moon/disc.ts
var Zn = .94;
//#endregion
//#region src/layer-addons/builtins/moon/light-source.ts
function Qn(e) {
	let t = 180 / Math.PI * Math.min(Math.max(e, 0), Math.PI);
	return 10 ** (-.4 * (.026 * t + 4e-9 * t ** 4));
}
function $n(e) {
	return Math.min(Math.abs(e - .5) * 2 * Math.PI, Math.PI);
}
function er(e) {
	let t = e.resolvedLightDirection;
	if (!e.lightLayerId || !t) return null;
	let n = K(e.placement), r = n.centerDirection, i = t[0] * n.tangentX[0] + t[1] * n.tangentX[1] + t[2] * n.tangentX[2], a = t[0] * n.tangentY[0] + t[1] * n.tangentY[1] + t[2] * n.tangentY[2], o = -(t[0] * r[0] + t[1] * r[1] + t[2] * r[2]), s = Math.hypot(i, a, o);
	return s > 1e-6 ? [
		i / s,
		a / s,
		o / s
	] : null;
}
var tr = Math.tan(ct / 2), nr = 16;
function rr(e) {
	let t = K(e.placement), n = Math.tan(Math.min(t.angularWidth, Math.PI * .9) / 2) * Math.tan(Math.min(t.angularHeight, Math.PI * .9) / 2) / (tr * tr), r = er(e), i = Qn(r ? Math.acos(Math.min(Math.max(r[2], -1), 1)) : $n(e.phase)) * n * Math.max(e.exposure, 0);
	return {
		direction: [...t.centerDirection],
		intensityScale: Number.isFinite(i) ? Math.min(Math.max(i, 0), 16) : 1,
		angularRadius: .5 * Zn * Math.min(t.angularWidth, t.angularHeight),
		rendersOwnDisc: !0
	};
}
//#endregion
//#region src/layer-addons/builtins/moon.ts
function ir(e) {
	let t = K(e);
	return {
		centerDirection: new P.Vector3(...t.centerDirection),
		halfSize: new P.Vector2(Math.max(0, Math.tan(t.angularWidth / 2)), Math.max(0, Math.tan(t.angularHeight / 2))),
		tangentX: new P.Vector3(...t.tangentX),
		tangentY: new P.Vector3(...t.tangentY)
	};
}
function ar(e) {
	return e.map((e) => {
		let t = ir(e.layer.params.placement);
		return {
			centerDirection: H(t.centerDirection),
			halfSize: H(t.halfSize),
			layerId: e.layer.id,
			tangentX: H(t.tangentX),
			tangentY: H(t.tangentY)
		};
	});
}
function or(e, t, n) {
	let r = e.find((e) => e.layerId === t);
	if (!r) return;
	let i = ir(n);
	r.centerDirection.value.copy(i.centerDirection), r.halfSize.value.copy(i.halfSize), r.tangentX.value.copy(i.tangentX), r.tangentY.value.copy(i.tangentY);
}
function sr(e) {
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
var cr = U(`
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
`), lr = U("\n  fn skyboxStudioApplyMoonMask(color: vec4<f32>, valid: f32) -> vec4<f32> {\n    return vec4<f32>(color.rgb, color.a * valid);\n  }\n");
function ur(e, t) {
	e?.sampleData.forEach((e, n) => {
		e.textureNode.value = t.get(n) ?? Mn;
	});
}
w({
	type: "moon",
	getTopologyKey: () => ({}),
	updateLive: (e, t) => {
		e.applyLayerParams(t), e.scheduleResourceBake(t.id, t.params);
	},
	wgsl: {
		collect: sr,
		createParameterDeclarations: (e) => e.map((e) => `,\n      ${e.parameterName}: vec4<f32>`).join(""),
		createSampleExpression: (e, t, n) => {
			let r = n.bindingsByLayerId.get(e.id);
			return r ? `effectColor = ${r.parameterName};` : Ot();
		},
		createSampleNodes: ({ bindings: e, direction: t, resourceTextures: n, uniforms: r }) => {
			let i = /* @__PURE__ */ new Map(), a = Object.fromEntries(e.map((e) => {
				let a = r[e.index], o = cr({
					centerDirection: a.centerDirection,
					direction: t,
					halfSize: a.halfSize,
					tangentX: a.tangentX,
					tangentY: a.tangentY
				}), s = Ee(n.get(e.layer.id) ?? Mn, Oe(o.x, o.y)).setName(`moonTexture${e.index}`);
				s.getUniformHash = () => `skybox-moon-texture:${e.layer.id}`;
				let c = lr({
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
					uv: Oe(t.sampleInfo.x, t.sampleInfo.y),
					valid: t.sampleInfo.z
				}])),
				sampleData: i,
				sampleNodesByParameterName: a,
				textureSlots: Object.fromEntries(Array.from(i.entries()).map(([e, t]) => [e, t.textureNode]))
			};
		},
		createSampleParameters: (e, t, n) => n?.sampleNodesByParameterName ?? {},
		createUniforms: ar,
		getTopologyKey: () => ({}),
		type: "moon",
		updateUniforms: (e, t) => or(e, t.id, t.params.placement)
	},
	wgslEditorOverlay: !0,
	getLightSource: (e) => rr(e),
	consumesLightSources: !0
});
//#endregion
//#region src/spot-transform.ts
var dr = Math.PI / 12;
function J(e, t, n) {
	return Math.min(n, Math.max(t, e));
}
function fr(e) {
	return e * 180 / Math.PI;
}
function pr(e) {
	return ((e + 180) % 360 + 360) % 360 - 180;
}
function mr() {
	return {
		angularRadius: dr,
		baseAngularRadius: dr,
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
function hr(e) {
	let t = e, n = mr(), r = Math.max(1e-4, typeof t?.baseAngularRadius == "number" ? t.baseAngularRadius : n.baseAngularRadius);
	return {
		angularRadius: Math.max(1e-4, typeof t?.angularRadius == "number" ? t.angularRadius : r),
		baseAngularRadius: r,
		brightness: Math.max(0, typeof t?.brightness == "number" ? t.brightness : n.brightness),
		centerDirection: G(t?.centerDirection, n.centerDirection),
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
function gr(e) {
	let t = G(e.centerDirection);
	return {
		x: pr(fr(Math.atan2(t[0], -t[2]))),
		y: fr(Math.asin(J(t[1], -1, 1)))
	};
}
function _r(e, t) {
	return {
		...hr(e),
		centerDirection: $e({
			x: t.x,
			y: J(t.y, -Re, Re)
		})
	};
}
function vr(e) {
	let t = hr(e);
	return t.angularRadius / t.baseAngularRadius;
}
function yr(e, t) {
	let n = hr(e);
	return {
		...n,
		angularRadius: Math.max(1e-4, n.baseAngularRadius * Math.max(1e-4, t))
	};
}
function br(e, t) {
	let n = hr(t), r = G(e), i = G(n.centerDirection), a = r[0] * i[0] + r[1] * i[1] + r[2] * i[2];
	return Math.acos(J(a, -1, 1)) <= n.angularRadius;
}
//#endregion
//#region src/skybox/editor-presentation.ts
var xr = {
	hoveredLayerId: null,
	selectedLayerId: null
};
function Sr(e, t) {
	return +(t === e);
}
function Cr(e, t) {
	return +(t === e);
}
function wr(e, t) {
	return Math.max(Sr(e, t.hoveredLayerId), Cr(e, t.selectedLayerId));
}
function Tr(e, t) {
	return e.map((e) => ({
		active: H(wr(e.layer.id, t)),
		layerId: e.layer.id
	}));
}
function Er(e, t) {
	e.forEach((e) => {
		e.active.value = wr(e.layerId, t);
	});
}
function Dr(e, t) {
	e.userData.applyEditorLayerState = t;
}
var Or = U(`
  fn skyboxStudioApplyImageEditorRectOverlay(
    color: vec4<f32>,
    uv: vec2<f32>,
    valid: f32,
    activeValue: f32
  ) -> vec4<f32> {
    let activeAmount = clamp(activeValue, 0.0, 1.0);
    let rectCoverage = valid * activeAmount;
    let edgeDistance = min(min(uv.x, 1.0 - uv.x), min(uv.y, 1.0 - uv.y));
    let edgeWidth = clamp(fwidth(edgeDistance), 0.000001, ${q(Ln)});
    let bounds = rectCoverage * (
      1.0 - smoothstep(
        edgeWidth * ${q(Pn)},
        edgeWidth * ${q(Fn)},
        edgeDistance
      )
    );
    let rectAlpha = rectCoverage * ${q(Nn)};
    let overlayAlpha = max(rectAlpha, bounds);
    return vec4<f32>(
      mix(color.rgb, vec3<f32>(1.0, 0.0, 0.0), overlayAlpha),
      color.a
    );
  }
`), kr = U(`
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
    let spotEdgeWidth = clamp(fwidth(spotEdgeDistance), 0.000001, ${q(Ln)});
    let spotValid = step(${q(In)}, spotDenom) *
      step(-spotEdgeWidth, spotEdgeDistance) *
      smoothstep(-spotEdgeWidth, spotEdgeWidth, spotEdgeDistance);

    return vec4<f32>(spotU, spotV, spotValid, 0.0);
  }
`);
//#endregion
//#region src/layer-addons/builtins/spot.ts
function Ar(i, s) {
	let c = hr(s), u = r(i), f = r(c.centerDirection), p = t(u, f), m = Math.acos(k(p, -1, 1)), y = Math.max(c.angularRadius, 1e-4), b = m / y;
	if (c.colorMode === "gradient") return b > 1 ? [
		0,
		0,
		0,
		0
	] : h(o(c.stops), b);
	let x = l(i, f, y), S = x.d, C = e(c.lightColor), w = c.brightness, T = k(1 - S / c.coreRadius) ** +c.coreSoftness, D = k(1 - S / c.glowSize) ** 2 * c.glowStrength, O = k(1 - S / c.glareSize) ** 1.15 * c.glareStrength, A = (T + D + O) * w, j = _(C, A);
	j = n(j, [
		Math.max(A - 1, 0),
		Math.max(A - 1, 0),
		Math.max(A - 1, 0)
	]);
	let M = Math.max(c.haloInnerWidth, 1e-4), N = Math.max(c.haloOuterWidth, 1e-4), P = S - c.haloRadius, ee = Math.exp(-v(P / (P < 0 ? M : N))), F = E(d([
		1,
		1,
		1
	], g(k((S - (c.haloRadius - M)) / (M + N))), c.dispersion), C), te = ee * c.haloStrength * w;
	j = n(j, _(F, te)), j = n(j, _([
		1,
		1,
		1
	], Math.max(te - 1.2, 0) * .22));
	let I = Math.abs(x.y), L = Math.abs(x.x), ne = Math.exp(-v((L - c.haloRadius) / Math.max(c.dogSpread, 1e-4))) * Math.exp(-v(I / Math.max(c.dogSpread * .72, 1e-4))), re = a(c.haloRadius, c.haloRadius + Math.max(c.dogStretch, 1e-4), L) * (1 - a(c.haloRadius + Math.max(c.dogStretch, 1e-4), c.haloRadius + Math.max(c.dogStretch * 2.2, 1e-4), L)) * Math.exp(-v(I / Math.max(c.dogSpread * .9, 1e-4))), ie = E(d([
		1,
		1,
		1
	], g(k((L - (c.haloRadius - c.dogSpread * 1.4)) / Math.max(c.dogSpread * 3.5, 1e-4))), c.dispersion), C), ae = (ne + re * .28) * c.dogStrength * w;
	j = n(j, _(ie, ae)), j = n(j, _([
		1,
		1,
		1
	], Math.max(ae - 1.1, 0) * .18));
	let oe = k(Math.max(j[0], j[1], j[2]));
	return oe <= 1e-5 ? [
		0,
		0,
		0,
		0
	] : [
		j[0] / oe,
		j[1] / oe,
		j[2] / oe,
		oe
	];
}
function jr(e) {
	return +(e === "gradient");
}
function Mr(e) {
	let t = hr(e);
	return {
		brightness: Math.max(0, t.brightness),
		centerDirection: new P.Vector3(...t.centerDirection).normalize(),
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
		lightColor: Cn(t.lightColor),
		mode: jr(t.colorMode),
		radius: Math.max(1e-4, t.angularRadius),
		stops: pn(t)
	};
}
function Nr(e) {
	return e.map((e) => {
		let t = Mr(e.layer.params);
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
					color: H(mn(r)),
					midpoint: H(r.midpoint),
					t: H(r.t)
				};
			})
		};
	});
}
function Pr(e, t) {
	let n = e.find((e) => e.layerId === t.id);
	if (!n) return;
	let r = Mr(t.params);
	n.brightness.value = r.brightness, n.centerDirection.value.copy(r.centerDirection), n.coreRadius.value = r.coreRadius, n.coreSoftness.value = r.coreSoftness, n.dispersion.value = r.dispersion, n.dogSpread.value = r.dogSpread, n.dogStrength.value = r.dogStrength, n.dogStretch.value = r.dogStretch, n.glareSize.value = r.glareSize, n.glareStrength.value = r.glareStrength, n.glowSize.value = r.glowSize, n.glowStrength.value = r.glowStrength, n.haloInnerWidth.value = r.haloInnerWidth, n.haloOuterWidth.value = r.haloOuterWidth, n.haloRadius.value = r.haloRadius, n.haloStrength.value = r.haloStrength, n.lightColor.value.copy(r.lightColor), n.mode.value = r.mode, n.radius.value = r.radius, n.stops.forEach((e, t) => {
		let n = r.stops[t] ?? {
			color: "#000000",
			midpoint: .5,
			opacity: 0,
			t: 0
		};
		e.color.value.copy(mn(n)), e.midpoint.value = n.midpoint, e.t.value = n.t;
	});
}
function Fr(e) {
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
function Ir(e) {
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
function Lr(e) {
	let t = `${e.parameterPrefix}Mode > 0.5`, n = Ir(e);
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
      ${Et("spotColor", "vec3<f32>", `${e.parameterPrefix}LightColor * spotMonoLight + vec3<f32>(max(spotMonoLight - 1.0, 0.0))`)}

      let spotHaloInner = max(${e.parameterPrefix}HaloInnerWidth, 0.0001);
      let spotHaloOuter = max(${e.parameterPrefix}HaloOuterWidth, 0.0001);
      let spotHaloDelta = spotD - ${e.parameterPrefix}HaloRadius;
      let spotHaloWidth = select(spotHaloOuter, spotHaloInner, spotHaloDelta < 0.0);
      let spotHaloEnvelope = exp(-pow(spotHaloDelta / spotHaloWidth, 2.0));
      let spotHaloT = clamp((spotD - (${e.parameterPrefix}HaloRadius - spotHaloInner)) / (spotHaloInner + spotHaloOuter), 0.0, 1.0);
      ${Et("spotSpectrum", "vec3<f32>", "vec3<f32>(1.0, 0.12, 0.05)")}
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
      ${Et("spotDogSpectrum", "vec3<f32>", "vec3<f32>(1.0, 0.12, 0.05)")}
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
var Rr = {
	collect: Fr,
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
		return r ? Lr(r) : Ot();
	},
	createSampleNodes: ({ bindings: e, direction: t, uniforms: n }) => ({ editorProjectionByLayerId: new Map(e.map((e) => {
		let r = n[e.index], i = kr({
			direction: t,
			spotCenterDirection: r.centerDirection,
			spotRadius: r.radius
		});
		return [e.layer.id, {
			uv: Oe(i.x, i.y),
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
	createUniforms: Nr,
	getTopologyKey: (e) => ({ stopCount: e.params.stops.length }),
	type: "spot",
	updateUniforms: Pr
};
w({
	type: "spot",
	sampleCpu: (e, t) => Ar(e, t),
	updateLive: (e, t) => e.applyLayerParams(t),
	wgsl: Rr,
	wgslEditorOverlay: !0,
	getTopologyKey: (e) => Rr.getTopologyKey(e),
	getLightSource: (e) => ({ direction: [...e.centerDirection] })
});
//#endregion
//#region src/sun-transform.ts
var zr = Math.PI / 12;
function Br(e, t, n) {
	return Math.min(n, Math.max(t, e));
}
function Vr(e) {
	return e * 180 / Math.PI;
}
function Hr(e) {
	return ((e + 180) % 360 + 360) % 360 - 180;
}
function Ur() {
	return {
		angularRadius: zr,
		aureoleReach: 15,
		aureoleStrength: 1.2,
		baseAngularRadius: zr,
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
function Wr(e) {
	let t = e, n = Ur(), r = Math.max(1e-4, typeof t?.baseAngularRadius == "number" ? t.baseAngularRadius : n.baseAngularRadius);
	return {
		angularRadius: Math.max(1e-4, typeof t?.angularRadius == "number" ? t.angularRadius : r),
		aureoleReach: Br(typeof t?.aureoleReach == "number" ? t.aureoleReach : n.aureoleReach, 1.2, 30),
		aureoleStrength: Br(typeof t?.aureoleStrength == "number" ? t.aureoleStrength : n.aureoleStrength, 0, 6),
		baseAngularRadius: r,
		centerDirection: G(t?.centerDirection, n.centerDirection),
		coronaAxis: Br(typeof t?.coronaAxis == "number" ? t.coronaAxis : n.coronaAxis, 0, Math.PI),
		coronaGain: Br(typeof t?.coronaGain == "number" ? t.coronaGain : n.coronaGain, 0, 26),
		coronaSeed: Br(typeof t?.coronaSeed == "number" ? t.coronaSeed : n.coronaSeed, 0, 100),
		coronaStructure: Br(typeof t?.coronaStructure == "number" ? t.coronaStructure : n.coronaStructure, 0, 1),
		exposure: Br(typeof t?.exposure == "number" ? t.exposure : n.exposure, -2, 24),
		occluderLayerId: typeof t?.occluderLayerId == "string" ? t.occluderLayerId : null,
		...typeof t?.resolvedOccluderAngularRadius == "number" ? { resolvedOccluderAngularRadius: t.resolvedOccluderAngularRadius } : {},
		...t?.resolvedOccluderDirection ? { resolvedOccluderDirection: G(t.resolvedOccluderDirection) } : {}
	};
}
function Gr(e) {
	let t = G(e.centerDirection);
	return {
		x: Hr(Vr(Math.atan2(t[0], -t[2]))),
		y: Vr(Math.asin(Br(t[1], -1, 1)))
	};
}
function Kr(e, t) {
	return {
		...Wr(e),
		centerDirection: $e({
			x: t.x,
			y: Br(t.y, -Re, Re)
		})
	};
}
function qr(e) {
	let t = Wr(e);
	return t.angularRadius / t.baseAngularRadius;
}
function Jr(e, t) {
	let n = Wr(e);
	return {
		...n,
		angularRadius: Math.max(1e-4, n.baseAngularRadius * Math.max(1e-4, t))
	};
}
function Yr(e, t) {
	let n = Wr(t), r = G(e), i = G(n.centerDirection), a = r[0] * i[0] + r[1] * i[1] + r[2] * i[2];
	return Math.acos(Br(a, -1, 1)) <= n.angularRadius;
}
//#endregion
//#region src/layer-addons/builtins/sun/eclipse.ts
function Xr(e, t, n) {
	return Math.min(n, Math.max(t, e));
}
var Zr = 16;
function Qr(e, t) {
	if (!(Number.isFinite(e) && Number.isFinite(t)) || t <= 0) return 0;
	let n = Math.max(e, 0);
	if (n >= 1 + t) return 0;
	if (t >= 1 && n <= t - 1) return 1;
	if (t < 1 && n <= 1 - t) return t * t;
	let r = Math.acos(Xr((n * n + 1 - t * t) / (2 * n), -1, 1)), i = Math.acos(Xr((n * n + t * t - 1) / (2 * n * t), -1, 1)), a = .5 * Math.sqrt(Math.max((1 + t - n) * (n + 1 - t) * (n - 1 + t) * (n + 1 + t), 0));
	return Xr((r + t * t * i - a) / Math.PI, 0, 1);
}
var $r = {
	active: 0,
	coverage: 0,
	occLocalX: 0,
	occLocalY: 0,
	occRadiusD: 0
};
function ei(e) {
	let n = Wr(e), i = n.resolvedOccluderDirection, a = n.resolvedOccluderAngularRadius ?? 0;
	if (!i || !(a > 0)) return $r;
	let o = r(n.centerDirection), s = r(i), c = t(o, s), u = Math.max(n.angularRadius, 1e-6), d = Math.acos(Xr(c, -1, 1)) / u, f = a / u;
	if (c <= .05 || d >= 1 + f + 4) return $r;
	let p = Qr(d, f), m = l(s, o, n.angularRadius), h = Math.tan(a) / n.angularRadius;
	return {
		active: 1,
		coverage: p,
		occLocalX: m.x,
		occLocalY: m.y,
		occRadiusD: h
	};
}
var ti = Math.tan(Math.PI / 24);
function ni(e) {
	let t = Wr(e), n = ei(t), i = Math.tan(Math.min(t.angularRadius, Math.PI * .9) / 2), a = i * i / (ti * ti), o = 2 ** t.exposure * a * (1 - n.coverage);
	return {
		direction: [...r(t.centerDirection)],
		intensityScale: Number.isFinite(o) ? Xr(o, 0, 16) : 1,
		angularRadius: t.angularRadius,
		rendersOwnDisc: !0
	};
}
//#endregion
//#region src/layer-addons/builtins/sun.ts
var ri = Math.PI * 2, ii = [
	.52,
	.68,
	.82
], ai = 4, oi = 10, si = 6, ci = .008, li = 16, ui = .02;
function di(e, t) {
	let n = e * 123.34 % 1, r = t * 456.21 % 1;
	n = n < 0 ? n + 1 : n, r = r < 0 ? r + 1 : r;
	let i = n * (n + 45.32) + r * (r + 45.32);
	n += i, r += i;
	let a = n * r % 1;
	return a < 0 ? a + 1 : a;
}
function fi(e, t) {
	let n = Math.floor(e), r = Math.floor(t), i = e - n, a = t - r;
	i = i * i * (3 - 2 * i), a = a * a * (3 - 2 * a);
	let o = di(n, r), s = di(n + 1, r), c = di(n, r + 1), l = di(n + 1, r + 1);
	return o + (s - o) * i + (c - o + (o - s + l - c) * i) * a;
}
function pi(e, t, n) {
	let r = 0, i = 0, a = .5, o = e, s = t;
	for (let e = 0; e < 5 && !(e >= n); e += 1) r += a * fi(o, s), i += a, o *= 2.03, s *= 2.03, a *= .5;
	return r / Math.max(i, 1e-5);
}
function mi(e, t, n, r, i) {
	let o = Math.log(t), s = e + (pi(Math.cos(e) * 4 + n + 77, Math.sin(e) * 4 + n * 1.9, 2) - .5) * .14 * (1 - Math.exp(-2 * o)), c = pi(Math.cos(s) * 4 + n, Math.sin(s) * 4 + 1.7 * n, 4), l = (1 - Math.abs(2 * c - 1)) ** 3, u = 2.5 + 8 * pi(Math.cos(e) * 4 + n + 31, Math.sin(e) * 4 + n - 12, 2), d = l * (1 - a(.4 * u, u, t)), f = pi(Math.cos(e) * 26 + 7 + 1.3 * n, Math.sin(e) * 26 + n, 3), p = (1 - Math.abs(2 * f - 1)) ** 4 * (1 - a(1.08, 2.2, t)), m = a(.18, .72, pi(Math.cos(e) * 2 + n + 50, Math.sin(e) * 2 + n * .7, 2)), h = Math.abs(Math.cos(e - r)), g = Math.abs(Math.sin(e - r));
	p *= .1 + .9 * h * h * h * h, d *= .25 + .75 * g * g;
	let _ = i, v = 1 + _ * ((.12 + 2.8 * d) * (.2 + .8 * m) - 1), y = 1 + _ * (.3 + 2.4 * p - 1), b = .0532 * t ** -2.5 * v, x = 1.425 * t ** -7 * v * y, S = 2.565 * t ** -17 * (1 + _ * (.8 + .4 * p - 1)), C = (b + x + S) * 1e-6;
	return [
		C,
		.985 * C,
		.96 * C
	];
}
function hi(e, t, n) {
	if (t < 1e-9) return e < n ? Math.PI : 0;
	let r = (e * e + t * t - n * n) / (2 * e * t);
	return r <= -1 ? Math.PI : r >= 1 ? 0 : Math.acos(r);
}
function gi(e, t, n) {
	let r = 2 * Math.min(e, t), i = k(e + t - n, 0, r), a = k(e + t - (ri - n), 0, r);
	return Math.min(i + a, r);
}
function _i(e, t, n, r, i, a) {
	let o = hi(e, n, i), s = [
		0,
		0,
		0
	];
	for (let n = ai; n >= 1; --n) {
		let i = (n - .5) / ai, c = (n + .5) / ai, l = Math.sqrt(Math.max(0, 1 - i * i)), u = Math.sqrt(Math.max(0, 1 - c * c)), d = hi(e, t, n / ai * r), f = 2 * d - gi(d, o, a);
		for (let e = 0; e < 3; e += 1) {
			let t = 1 - ii[e] * (1 - l), r = n === ai ? 0 : 1 - ii[e] * (1 - u);
			s[e] += (t - r) * f;
		}
	}
	return s;
}
function vi(e, n, i = 0) {
	let o = Wr(n), s = ei(o), c = r(o.centerDirection), u = Math.max(o.angularRadius, 1e-4), d = +(t(r(e), c) > 0), f = l(e, c, u), p = Math.tan(u) / u, m = o.coronaSeed + i * ui, h = f.d, g = f.x - s.occLocalX, _ = f.y - s.occLocalY, v = Math.hypot(g, _), y = 1 - a(p - ci, p + ci, h), b = s.active * (1 - a(s.occRadiusD - ci, s.occRadiusD + ci, v)), x = k(h / p), S = Math.sqrt(Math.max(0, 1 - x * x)), C = y * (1 - b), w = 0;
	h > 1e-9 && v > 1e-9 && (w = Math.acos(k((f.x * g + f.y * _) / (h * v), -1, 1)));
	let T = o.aureoleReach * p, E = Math.max(.25 * ci, 1e-7), D = [];
	for (let e = 1; e <= ai; e += 1) {
		let t = e / ai * p;
		D.push(k(Math.abs(h - t), E, T)), D.push(k(h + t, E, T));
	}
	D.push(k(Math.abs(v - s.occRadiusD), E, T)), D.push(k(v + s.occRadiusD, E, T)), D.sort((e, t) => e - t);
	let O = [
		0,
		0,
		0
	], A = 0, j = E;
	for (let e = 0; e <= oi; e += 1) {
		let t = e < oi ? D[e] : T;
		if (t > j) {
			let e = Math.log(t / j);
			for (let t = 0; t < si; t += 1) {
				let n = (t + .5) / si, r = j * Math.exp(e * n), i = (1 - a(.25 * T, T, r)) * e / si, o = _i(r, h, v, p, s.occRadiusD, w);
				O[0] += o[0] * i, O[1] += o[1] * i, O[2] += o[2] * i, A += i;
			}
			j = t;
		}
	}
	let M = Math.max(A, 1e-6) * ri, N = [
		0,
		0,
		0
	];
	h > 1e-9 && (N = mi(Math.atan2(f.y, f.x), Math.max(h / p, 1), m, o.coronaAxis, o.coronaStructure));
	let P = 2 ** o.exposure, ee = 2 ** (o.exposure + o.coronaGain) * (1 - b), F = [
		0,
		0,
		0
	];
	for (let e = 0; e < 3; e += 1) {
		let t = ((1 - ii[e] * (1 - S)) * C + o.aureoleStrength * O[e] / M) * P + N[e] * ee;
		F[e] = t * (1 + t / li) / (1 + t) * d;
	}
	let te = k(Math.max(F[0], F[1], F[2])), I = k(Math.max(te, C * d));
	return I <= 1e-5 ? [
		0,
		0,
		0,
		0
	] : [
		F[0] / I,
		F[1] / I,
		F[2] / I,
		I
	];
}
var yi = U("\n  fn skyboxStudioSunCorona(\n    phi: f32,\n    x: f32,\n    seed: f32,\n    axis: f32,\n    structure: f32\n  ) -> vec3<f32> {\n    let lx = log(x);\n    let unit = vec2<f32>(cos(phi), sin(phi));\n\n    let driftN = skyboxStudioSunFbm(unit * 4.0 + vec2<f32>(seed + 77.0, seed * 1.9), 2);\n    let lean = (driftN - 0.5) * 0.14 * (1.0 - exp(-2.0 * lx));\n\n    let leaned = vec2<f32>(cos(phi + lean), sin(phi + lean));\n    let nS = skyboxStudioSunFbm(leaned * 4.0 + vec2<f32>(seed, 1.7 * seed), 4);\n    let ridgeS = pow(1.0 - abs(2.0 * nS - 1.0), 3.0);\n    let reach = 2.5 + 8.0 * skyboxStudioSunFbm(unit * 4.0 + vec2<f32>(seed + 31.0, seed - 12.0), 2);\n    var streamer = ridgeS * (1.0 - smoothstep(0.4 * reach, reach, x));\n\n    let nP = skyboxStudioSunFbm(unit * 26.0 + vec2<f32>(7.0 + 1.3 * seed, seed), 3);\n    var plume = pow(1.0 - abs(2.0 * nP - 1.0), 4.0) * (1.0 - smoothstep(1.08, 2.2, x));\n\n    let holes = smoothstep(0.18, 0.72,\n      skyboxStudioSunFbm(unit * 2.0 + vec2<f32>(seed + 50.0, seed * 0.7), 2));\n\n    let ca = abs(cos(phi - axis));\n    let sa = abs(sin(phi - axis));\n    plume = plume * mix(0.10, 1.0, ca * ca * ca * ca);\n    streamer = streamer * mix(0.25, 1.0, sa * sa);\n\n    let S = mix(1.0, (0.12 + 2.8 * streamer) * mix(0.20, 1.0, holes), structure);\n    let P = mix(1.0, 0.30 + 2.4 * plume, structure);\n\n    let f = 0.0532 * pow(x, -2.5) * S;\n    let k1 = 1.425 * pow(x, -7.0) * S * P;\n    let k2 = 2.565 * pow(x, -17.0) * mix(1.0, 0.80 + 0.4 * plume, structure);\n    return vec3<f32>(1.0, 0.985, 0.96) * (f + k1 + k2) * 0.000001;\n  }\n", [U("\n  fn skyboxStudioSunFbm(p: vec2<f32>, octaves: i32) -> f32 {\n    var s = 0.0;\n    var n = 0.0;\n    var a = 0.5;\n    var q = p;\n    for (var i: i32 = 0; i < 5; i++) {\n      if (i >= octaves) { break; }\n      s = s + a * skyboxStudioSunVnoise(q);\n      n = n + a;\n      q = q * 2.03;\n      a = a * 0.5;\n    }\n    return s / max(n, 0.00001);\n  }\n", [U("\n  fn skyboxStudioSunVnoise(p: vec2<f32>) -> f32 {\n    let i = floor(p);\n    var f = fract(p);\n    f = f * f * (3.0 - 2.0 * f);\n    let a = skyboxStudioSunHash21(i);\n    let b = skyboxStudioSunHash21(i + vec2<f32>(1.0, 0.0));\n    let c = skyboxStudioSunHash21(i + vec2<f32>(0.0, 1.0));\n    let d = skyboxStudioSunHash21(i + vec2<f32>(1.0, 1.0));\n    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);\n  }\n", [U("\n  fn skyboxStudioSunHash21(p: vec2<f32>) -> f32 {\n    var q = fract(p * vec2<f32>(123.34, 456.21));\n    q = q + dot(q, q + 45.32);\n    return fract(q.x * q.y);\n  }\n")])])]), bi = U("\n  fn skyboxStudioSunLitMeasure(\n    r: f32,\n    ds: f32,\n    dm: f32,\n    sunR: f32,\n    moonR: f32,\n    delta: f32\n  ) -> vec3<f32> {\n    let LIMB = vec3<f32>(0.52, 0.68, 0.82);\n    let moonArc = skyboxStudioSunArcHalf(r, dm, moonR);\n    var lit = vec3<f32>(0.0);\n    for (var k: i32 = 4; k >= 1; k--) {\n      let tA = (f32(k) - 0.5) / 4.0;\n      let tB = (f32(k) + 0.5) / 4.0;\n      let iA = vec3<f32>(1.0) - LIMB * (1.0 - sqrt(max(0.0, 1.0 - tA * tA)));\n      var iB = vec3<f32>(0.0);\n      if (k != 4) {\n        iB = vec3<f32>(1.0) - LIMB * (1.0 - sqrt(max(0.0, 1.0 - tB * tB)));\n      }\n      let sunArc = skyboxStudioSunArcHalf(r, ds, (f32(k) / 4.0) * sunR);\n      lit = lit + (iA - iB) * (2.0 * sunArc - skyboxStudioSunArcOverlap(sunArc, moonArc, delta));\n    }\n    return lit;\n  }\n", [U("\n  fn skyboxStudioSunArcHalf(r: f32, d: f32, bigR: f32) -> f32 {\n    if (d < 0.000000001) {\n      return select(0.0, 3.14159265359, r < bigR);\n    }\n    let c = (r * r + d * d - bigR * bigR) / (2.0 * r * d);\n    if (c <= -1.0) { return 3.14159265359; }\n    if (c >= 1.0) { return 0.0; }\n    return acos(c);\n  }\n"), U("\n  fn skyboxStudioSunArcOverlap(a: f32, b: f32, delta: f32) -> f32 {\n    let mn = 2.0 * min(a, b);\n    let o1 = clamp(a + b - delta, 0.0, mn);\n    let o2 = clamp(a + b - (6.28318530718 - delta), 0.0, mn);\n    return min(o1 + o2, mn);\n  }\n")]), xi = U(`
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
    let e = ${ci};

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
    c = c * (1.0 + c / ${li}.0) / (1.0 + c) * facing;

    let chromaticAlpha = clamp(max(max(c.r, c.g), c.b), 0.0, 1.0);
    let alpha = clamp(max(chromaticAlpha, diskFactor * facing), 0.0, 1.0);
    return vec4<f32>(c / max(alpha, 0.00001), alpha);
  }
`, [bi, yi]);
function Si(e) {
	let t = Wr(e), n = ei(t), r = Math.max(t.angularRadius, 1e-4), i = Math.tan(r) / r;
	return {
		aureoleStrength: t.aureoleStrength,
		centerDirection: new P.Vector3(...t.centerDirection).normalize(),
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
function Ci(e) {
	return e.map((e) => {
		let t = Si(e.layer.params);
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
function wi(e, t) {
	let n = e.find((e) => e.layerId === t.id);
	if (!n) return;
	let r = Si(t.params);
	n.aureoleStrength.value = r.aureoleStrength, n.centerDirection.value.copy(r.centerDirection), n.coronaAxis.value = r.coronaAxis, n.coronaGain.value = r.coronaGain, n.coronaStructure.value = r.coronaStructure, n.eclipseActive.value = r.eclipseActive, n.exposure.value = r.exposure, n.occLocalX.value = r.occLocalX, n.occLocalY.value = r.occLocalY, n.occRadiusD.value = r.occRadiusD, n.radius.value = r.radius, n.reachD.value = r.reachD, n.seedBase = r.coronaSeed, n.seed.value = r.coronaSeed, n.sunRadiusD.value = r.sunRadiusD;
}
function Ti(e, t) {
	e.forEach((e) => {
		e.seed.value = e.seedBase + t * ui;
	});
}
function Ei(e) {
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
w({
	type: "sun",
	sampleCpu: (e, t) => vi(e, t),
	updateLive: (e, t) => e.applyLayerParams(t),
	wgsl: {
		collect: Ei,
		createParameterDeclarations: (e) => e.map((e) => `,\n      ${e.parameterName}: vec4<f32>`).join(""),
		createSampleExpression: (e, t, n) => {
			let r = n.bindingsByLayerId.get(e.id);
			return r ? `effectColor = ${r.parameterName};` : Ot();
		},
		createSampleNodes: ({ bindings: e, direction: t, uniforms: n }) => {
			let r = Object.fromEntries(e.map((e) => {
				let r = n[e.index], i = xi({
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
					let r = n[e.index], i = kr({
						direction: t,
						spotCenterDirection: r.centerDirection,
						spotRadius: r.radius
					});
					return [e.layer.id, {
						uv: Oe(i.x, i.y),
						valid: i.z
					}];
				})),
				sampleNodesByParameterName: r
			};
		},
		createSampleParameters: (e, t, n) => n?.sampleNodesByParameterName ?? {},
		createUniforms: Ci,
		getTopologyKey: () => ({}),
		type: "sun",
		updateTime: Ti,
		updateUniforms: wi
	},
	wgslEditorOverlay: !0,
	getTopologyKey: () => ({}),
	getLightSource: (e) => ni(e),
	consumesLightSources: !0
});
//#endregion
//#region src/layer-addons/builtins/starfield.ts
function Di(e) {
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
function Oi(e) {
	e.userData.starfieldRenderTarget || e.dispose();
}
function ki(e, t) {
	return e.get(t.id) ?? Mn;
}
function Ai(e, t) {
	e.forEach((e, n) => {
		e.textureNode.value = t.get(n) ?? Mn;
	});
}
function ji(e, t) {
	e.forEach((e, n) => {
		e.screenTextureNode.value = t.get(n) ?? Mn;
	});
}
var Mi = U("\n  fn skyboxStudioDirectionToSourceStarfieldUv(direction: vec3<f32>) -> vec2<f32> {\n    let normalizedDirection = normalize(direction);\n    let theta = atan2(normalizedDirection.x, normalizedDirection.z);\n    let u = fract(theta / 6.283185307179586 + 0.5);\n    let v = acos(clamp(normalizedDirection.y, -1.0, 1.0)) / 3.141592653589793;\n\n    return vec2<f32>(u, v);\n  }\n"), Ni = U("\n  fn skyboxStudioCombineStarfieldSample(\n    backdrop: vec4<f32>,\n    screenStars: vec4<f32>\n  ) -> vec4<f32> {\n    return vec4<f32>(backdrop.rgb + screenStars.rgb, max(backdrop.a, screenStars.a));\n  }\n");
w({
	type: "starfield",
	updateLive: (e, t) => {
		e.applyLayerParams(t), e.scheduleResourceBake(t.id, t.params);
	},
	wgsl: {
		collect: Di,
		createParameterDeclarations: (e) => e.map((e) => `,
      ${e.parameterName}: vec4<f32>`).join(""),
		createSampleExpression: (e, t, n) => {
			let r = n.bindingsByLayerId.get(e.id);
			return r ? `effectColor = ${r.parameterName};` : Ot();
		},
		createSampleNodes: ({ bindings: e, direction: t, imageTextures: n, resourceTextures: r }) => {
			let i = n, a = /* @__PURE__ */ new Map(), o = Object.fromEntries(e.map((e) => {
				let n = Mi({ direction: t }), o = Ee(ki(i, e.layer), n).setName(`starfieldTexture${e.index}`);
				o.getUniformHash = () => `skybox-starfield-texture:${e.layer.id}`;
				let s = Ee(r.get(e.layer.id) ?? Mn, be).setName(`starfieldScreenTexture${e.index}`);
				s.getUniformHash = () => `skybox-starfield-screen-texture:${e.layer.id}`;
				let c = Ni({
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
function Pi(e, t, n = {}) {
	let r = M(t.type);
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
function Fi(e, t, n = {}) {
	return t.filter((e) => e.enabled).reverse().reduce((t, r) => {
		let i = r.type === "group" ? [...Fi(e, r.children, n), 1] : Pi(e, r, n), a = k(i[3] * (r.opacity / 100));
		return b(t, [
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
function Ii(e, t) {
	for (let n of e) if (n.type === "group") {
		if (n.id === t) return n;
		let e = Ii(n.children, t);
		if (e) return e;
	}
	return null;
}
function Li(e, t, n = {}) {
	let r = bt(e), i = n.targetGroupId ? Ii(r.nodes, n.targetGroupId) : null;
	return Fi(t, n.targetGroupId ? i ? [i] : [] : r.nodes, n);
}
//#endregion
//#region src/baking/bake.ts
var Ri = 1024, zi = "0.1.1", Bi = /* @__PURE__ */ new Map(), Vi = /* @__PURE__ */ new Map();
function Hi(e = {}) {
	let t = Math.max(.1, e.dpr ?? 1), n = Math.max(1, Math.floor((e.width ?? 1024) * t)), r = Math.max(1, Math.floor((e.height ?? n / 2) * t));
	return {
		cache: e.cache ?? !0,
		dpr: t,
		height: r,
		targetGroupId: e.targetGroupId,
		width: n
	};
}
function Ui(e, t) {
	return y(JSON.stringify({
		manifest: e,
		options: t,
		runtimeVersion: zi
	}));
}
function Wi() {
	Bi.clear(), Vi.clear();
}
function Gi(e, t = []) {
	return e.forEach((e) => {
		if (e.enabled) {
			if (e.type === "group") {
				Gi(e.children, t);
				return;
			}
			e.type === "starfield" && t.push(e);
		}
	}), t;
}
function Ki(e, t) {
	for (let n of e) {
		if (n.type !== "group") continue;
		if (n.id === t) return n;
		let e = Ki(n.children, t);
		if (e) return e;
	}
	return null;
}
function qi(e) {
	return e.some((e) => e.enabled && (e.type === "moon" || e.type === "group" && qi(e.children)));
}
function Ji(e, t, n, r, i) {
	let a = Gi(r ? Ki(e.nodes, r)?.children ?? [] : e.nodes);
	if (a.length === 0) return;
	let o = /* @__PURE__ */ new Map();
	return a.forEach((e) => {
		let r = i?.get(e.id);
		if (r) {
			o.set(e.id, r);
			return;
		}
		let a = D(e.params, t, n), s = Vi.get(a), c = s ?? S(e.params, t, n);
		s || Vi.set(a, c), o.set(e.id, c);
	}), o;
}
function Yi(e, t = {}) {
	let n = bt(e), r = Hi(t);
	if (qi(r.targetGroupId ? Ki(n.nodes, r.targetGroupId)?.children ?? [] : n.nodes)) throw Error("Moon layers require WebGPU compute and are not supported by the CPU baker.");
	let i = r.cache ? Ui(n, r) : null;
	if (i) {
		let e = Bi.get(i);
		if (e) return {
			...e,
			data: new Uint8ClampedArray(e.data)
		};
	}
	let { height: a, targetGroupId: o, width: s } = r, c = Ji(n, s, a, o, t.starfieldBakes), l = new Uint8ClampedArray(s * a * 4);
	for (let e = 0; e < a; e += 1) {
		let t = (e + .5) / a;
		for (let r = 0; r < s; r += 1) {
			let [i, d, f] = m(Li(n, u((r + .5) / s, t), {
				sampleHeight: a,
				starfieldBakes: c,
				targetGroupId: o
			})), p = (e * s + r) * 4;
			l[p] = i, l[p + 1] = d, l[p + 2] = f, l[p + 3] = 255;
		}
	}
	let d = {
		data: l,
		height: a,
		width: s
	};
	return i && Bi.set(i, {
		...d,
		data: new Uint8ClampedArray(l)
	}), d;
}
//#endregion
//#region src/skybox/composition.ts
function Xi(e) {
	return e.filter((e) => e.enabled).reverse();
}
function Zi(e) {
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
function Qi(e) {
	return {
		blendMode: Zi(e.blendMode),
		opacity: k(e.opacity / 100)
	};
}
function $i(e) {
	return `select(1.055 * pow(${e}, ${Tt(1 / 2.4)}) - ${Tt(.055)}, ${e} * 12.92, ${e} <= ${Tt(.0031308)})`;
}
function ea(e) {
	return `select(pow((${e} + ${Tt(.055)}) / ${Tt(1.055)}, ${Tt(2.4)}), ${e} / 12.92, ${e} <= ${Tt(.04045)})`;
}
function ta(e) {
	let t = Tt(1), n = Tt(.5), r = Tt(0), i = "blendSource", a = "blendBackdrop";
	switch (e) {
		case "darken": return `min(${a}, ${i})`;
		case "multiply": return `${a} * ${i}`;
		case "color-burn": return Dt(`${a} == ${t}`, t, Dt(`${i} == ${r}`, r, `${t} - min(${t}, (${t} - ${a}) / ${i})`));
		case "lighten": return `max(${a}, ${i})`;
		case "screen": return `${a} + ${i} - ${a} * ${i}`;
		case "color-dodge": return Dt(`${a} == ${r}`, r, Dt(`${i} == ${t}`, t, `min(${t}, ${a} / (${t} - ${i}))`));
		case "overlay": return Dt(`${a} <= ${n}`, `2.0 * ${a} * ${i}`, `${t} - 2.0 * (${t} - ${a}) * (${t} - ${i})`);
		case "soft-light": return Dt(`${i} <= ${n}`, `${a} - (${t} - 2.0 * ${i}) * ${a} * (${t} - ${a})`, `${a} + (2.0 * ${i} - ${t}) * (softLightD - ${a})`);
		case "hard-light": return Dt(`${i} <= ${n}`, `2.0 * ${a} * ${i}`, `${a} + (2.0 * ${i} - ${t}) - ${a} * (2.0 * ${i} - ${t})`);
		case "difference": return `abs(${a} - ${i})`;
		case "exclusion": return `${a} + ${i} - 2.0 * ${a} * ${i}`;
		default: return i;
	}
}
function na() {
	return `let softLightD = ${Dt("blendBackdrop <= vec3<f32>(0.25)", "((16.0 * blendBackdrop - vec3<f32>(12.0)) * blendBackdrop + vec3<f32>(4.0)) * blendBackdrop", "sqrt(blendBackdrop)")};`;
}
function ra(e, t) {
	let n = Zi(t);
	return `${e} >= ${q(n - .5)} && ${e} < ${q(n + .5)}`;
}
function ia(e) {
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
	].map((t, n) => `${n === 0 ? "if" : "else if"} (${ra(e, t)}) {
            blendedSrgb = ${ta(t)};
          }`).join("\n");
	return `let blendSourceLinear = clamp(effectColor.rgb, vec3<f32>(0.0), vec3<f32>(1.0));
        ${Et("blendedColor", "vec3<f32>", "blendSourceLinear")}
        if (${e} >= ${q(.5)}) {
          let blendBackdropLinear = clamp(composedColor, vec3<f32>(0.0), vec3<f32>(1.0));
          let blendBackdrop = ${$i("blendBackdropLinear")};
          let blendSource = ${$i("blendSourceLinear")};
          ${na()}
          ${Et("blendedSrgb", "vec3<f32>", "blendSource")}
          ${t}
          let blendedSrgbClamped = clamp(blendedSrgb, vec3<f32>(0.0), vec3<f32>(1.0));
          blendedColor = ${ea("blendedSrgbClamped")};
        }`;
}
function aa(e, t, n, r = 0) {
	return Xi(e).map((e, i) => {
		let a = e.type === "group" ? `effectColor = vec4<f32>(groupColor${r}_${i}, 1.0);` : sa(e, n), o = `groupColor${r}_${i}`, s = t.get(e.id), c = s ? `${s.parameterPrefix}Opacity` : q(e.opacity / 100), l = s ? `${s.parameterPrefix}BlendMode` : q(Zi(e.blendMode));
		return `{
        ${e.type === "group" ? `${Et(o, "vec3<f32>", "vec3<f32>(0.0)")}
        {
          ${Et("previousComposedColor", "vec3<f32>", "composedColor")}
          composedColor = vec3<f32>(0.0);
          ${aa(e.children, t, n, r + 1)}
          ${o} = composedColor;
          composedColor = previousComposedColor;
        }` : ""}
        ${Et("effectColor", "vec4<f32>", "vec4<f32>(0.0)")}
        ${a}
        let sourceAlpha = clamp(effectColor.a * ${c}, 0.0, 1.0);
        ${ia(l)}
        composedColor = clamp(
          blendedColor * sourceAlpha + composedColor * (1.0 - sourceAlpha),
          vec3<f32>(0.0),
          vec3<f32>(1.0)
        );
      }`;
	}).join("\n");
}
function oa(e) {
	return new Map(e.map((e) => [e.layer.id, e]));
}
function sa(e, t) {
	let n = t.adapters.get(e.type);
	return n ? n.adapter.createSampleExpression(e, "wgsl", { bindingsByLayerId: n.bindingsByLayerId }) : Ot();
}
//#endregion
//#region src/skybox/materials.ts
function ca(e) {
	return e.map((e) => {
		let t = Qi(e.node);
		return {
			blendMode: H(t.blendMode),
			nodeId: e.node.id,
			opacity: H(t.opacity)
		};
	});
}
function la(e, t) {
	for (let n of e) if (n.enabled) {
		if (n.id === t) return n;
		if (n.type === "group") {
			let e = la(n.children, t);
			if (e) return e;
		}
	}
	return null;
}
function ua(e, t) {
	e.forEach((e) => {
		let n = la(t.nodes, e.nodeId);
		if (!n) return;
		let r = Qi(n);
		e.opacity.value = r.opacity, e.blendMode.value = r.blendMode;
	});
}
function da(e, t) {
	let n = e.find((e) => e.nodeId === t.id);
	if (!n) return;
	let r = Qi(t);
	n.opacity.value = r.opacity, n.blendMode.value = r.blendMode;
}
function fa(e, t) {
	e.userData.applyCompositionParams = t;
}
function pa(e, t) {
	e.userData.applyLayerComposition = t;
}
function ma(e) {
	let t = [];
	function n(e) {
		Xi(e).forEach((e) => {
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
function ha(e) {
	return new Map(e.map((e) => [e.node.id, e]));
}
function ga() {
	return O().map((e) => e.wgsl).filter((e) => !!e);
}
function _a(e, t, n, r, i, a, o, s) {
	let c = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), u = {}, d = {};
	return ga().forEach((a) => {
		let f = a.collect(e.nodes), p = a.createUniforms(f), m = a.createSampleNodes?.({
			bindings: f,
			direction: t,
			imageTextures: a.type === "starfield" ? r : n,
			resourceTextures: a.type === "clouds" ? o : a.type === "moon" ? s : a.type === "starfield" ? i : /* @__PURE__ */ new Map(),
			uniforms: p
		}), h = {
			adapter: a,
			bindings: f,
			bindingsByLayerId: oa(f),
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
function va(e, t) {
	return e.adapters.get(t);
}
function ya(e, t) {
	e.forEach((e) => {
		if (e.enabled) {
			if (e.type === "group") {
				ya(e.children, t);
				return;
			}
			t(e);
		}
	});
}
function ba(e, t) {
	let n = e.adapters.get(t.type);
	n && n.adapter.updateUniforms(n.uniforms, t);
}
function xa(e, t, n) {
	let r = ha(n), i = aa(e.nodes, r, t);
	return U(`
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
function Sa(e, t, n, r, i, a, o, s) {
	let c = ma(e.nodes), l = ca(c), u = _a(e, t, n, r, i, a, o, s), d = va(u, "image"), f = d?.uniforms ?? [], p = d?.samples, m = va(u, "starfield")?.samples;
	return {
		colorNode: xa(e, u, c)({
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
function Ca() {
	let e = be.mul(2).sub(1), t = re.mul(Ae(e.x, e.y.negate(), 1, 1)), n = t.xyz.div(t.w), r = ie.mul(Ae(n, 0)).xyz;
	return ge(r);
}
function wa(e, t, n, r, i, a, o, s, c) {
	let l = new Me(), u = F(() => {
		let e = he;
		return e.z.assign(e.w), e;
	})();
	l.side = P.BackSide, l.depthTest = !1, l.depthWrite = !1, l.vertexNode = u;
	let { colorNode: d, compositionUniforms: f, imageSamples: p, imageUniforms: m, layerRuntime: h, starfieldSamples: g } = Sa(e, Ca(), n, r, i, a, o, s), _ = c ? O().flatMap((e) => {
		let n = h.adapters.get(e.type);
		if (!e.wgslEditorOverlay || !n) return [];
		let r = n.bindings;
		return [{
			bindings: r,
			editorUniforms: Tr(r, t)
		}];
	}) : [], v = d;
	return _.forEach(({ bindings: e, editorUniforms: t }) => {
		e.forEach((e, n) => {
			let r = h.editorProjectionByLayerId.get(e.layer.id);
			r && (v = Or({
				color: v,
				activeValue: t[n].active,
				uv: r.uv,
				valid: r.valid
			}));
		});
	}), l.colorNode = v, _.length > 0 && Dr(l, (e) => {
		_.forEach(({ editorUniforms: t }) => Er(t, e));
	}), l.userData.webGpuLayerRuntime = h, l.userData.applyLayerParams = (e) => ba(h, e), fa(l, (e) => ua(f, e)), pa(l, (e) => da(f, e)), Hn(l, (e, t) => Vn(m, e, t)), l.userData.applyImageTextures = (e) => Jn(p?.sampleData ?? /* @__PURE__ */ new Map(), e), l.userData.applyStarfieldTextures = (e) => Ai(g?.sampleData ?? /* @__PURE__ */ new Map(), e), l.userData.applyStarfieldScreenTextures = (e) => ji(g?.sampleData ?? /* @__PURE__ */ new Map(), e), l.userData.applyCloudFieldTextures = (e) => {
		tn(h.adapters.get("clouds")?.samples, e);
	}, l.userData.applyMoonTextures = (e) => {
		ur(h.adapters.get("moon")?.samples, e);
	}, l.userData.applyTime = (e) => {
		h.adapters.forEach((t) => {
			t.adapter.updateTime?.(t.uniforms, e);
		});
	}, l.userData.debugImageTextureSlots = h.textureSlotsByLayerId, l.userData.debugStarfieldScreenTextureSlots = Object.fromEntries(Array.from(g?.sampleData.entries() ?? []).map(([e, t]) => [e, t.screenTextureNode])), l.userData.debugStarfieldSampleNodes = Object.fromEntries(Array.from(g?.sampleData.entries() ?? []).map(([e, t]) => [e, t.sampleNode])), l;
}
var Ta = U("\n  fn skyboxStudioDirectionToEquirectUv(direction: vec3<f32>) -> vec2<f32> {\n    let normalizedDirection = normalize(direction);\n    let longitude = atan2(normalizedDirection.x, -normalizedDirection.z);\n    let latitude = asin(clamp(normalizedDirection.y, -1.0, 1.0));\n\n    return vec2<f32>(longitude / 6.283185307179586 + 0.5, latitude / 3.141592653589793 + 0.5);\n  }\n"), Ea = U("\n  fn skyboxStudioEquirectUvToDirection(uv: vec2<f32>) -> vec3<f32> {\n    let lambda = (uv.x - 0.5) * 6.283185307179586;\n    let phi = (uv.y - 0.5) * 3.141592653589793;\n    let cosPhi = cos(phi);\n\n    return normalize(vec3<f32>(cosPhi * sin(lambda), sin(phi), -cosPhi * cos(lambda)));\n  }\n");
function Da(e, t, n, r, i, a = {}) {
	let o = new Me();
	o.side = P.DoubleSide, o.depthTest = !1, o.depthWrite = !1;
	let s = _e.xy.mul(.5).add(.5), { colorNode: c } = Sa(e, ge(Ea({ uv: a.flipY ? Oe(s.x, s.y.oneMinus()) : s })), t, n, /* @__PURE__ */ new Map(), /* @__PURE__ */ new Map(), r, i);
	return o.colorNode = c, o;
}
function Oa(e) {
	let t = new Me(), n = F(() => {
		let e = he;
		return e.z.assign(e.w), e;
	})(), r = Ca();
	return t.side = P.BackSide, t.depthTest = !1, t.depthWrite = !1, t.vertexNode = n, t.colorNode = Ee(e, Ta({ direction: r })), t;
}
function ka(e, t) {
	if (typeof document < "u") {
		let n = document.createElement("canvas");
		return n.width = e, n.height = t, n;
	}
	return new OffscreenCanvas(e, t);
}
function Aa(e, t = {}) {
	let n = Yi(e, t), r = ka(n.width, n.height), i = r.getContext("2d");
	if (!i || !("putImageData" in i)) throw Error("Skybox runtime: unable to create a 2D canvas context for baking.");
	i.putImageData(new ImageData(n.data, n.width, n.height), 0, 0);
	let a = new P.CanvasTexture(r);
	return a.mapping = P.EquirectangularReflectionMapping, a.wrapS = P.RepeatWrapping, a.wrapT = P.ClampToEdgeWrapping, a.colorSpace = P.SRGBColorSpace, a.flipY = !1, a.needsUpdate = !0, a;
}
function ja(e) {
	return Oa(e);
}
function Ma(e) {
	return e === "baked-texture" ? "baked-texture" : "live-webgpu";
}
function Na(e, t, n) {
	let r = (e) => e.type === "group" ? {
		children: e.children.map(r),
		enabled: e.enabled,
		id: e.id,
		type: e.type
	} : {
		enabled: e.enabled,
		id: e.id,
		topology: M(e.type)?.getTopologyKey?.(e) ?? null,
		type: e.type
	};
	return JSON.stringify({
		editorPresentationEnabled: n,
		geometry: e.geometry?.type ?? pt.type,
		nodes: e.nodes.map(r),
		renderMode: t
	});
}
function Pa(e, t) {
	for (let n of e) {
		if (n.id === t) return n;
		if (n.type === "group") {
			let e = Pa(n.children, t);
			if (e) return e;
		}
	}
	return null;
}
//#endregion
//#region src/layer-addons/builtins/moon/photometry.ts
var Fa = {
	b: .23,
	c: .37,
	oppositionAmplitude: 1.7,
	oppositionWidth: .08,
	singleScatteringAlbedo: .42
}, Ia = {
	b: .26,
	c: .08,
	oppositionAmplitude: 2,
	oppositionWidth: .05,
	singleScatteringAlbedo: .24
}, La = {
	b: .24,
	c: .32,
	oppositionAmplitude: 1.7,
	oppositionWidth: .07,
	singleScatteringAlbedo: .38
}, Ra = 23.4 * Math.PI / 180, za = .266 * Math.PI / 180, Ba = .434 * (6371 / 384400) ** 2, Y = 1e-10;
function Va(e, t, n) {
	return Math.min(n, Math.max(t, e));
}
function Ha(e, t) {
	return (1 + 2 * e) / (1 + 2 * e * t);
}
function Ua({ cosPhase: e, material: t, mu: n, mu0: r }) {
	if (r = Va(r, 0, 1), n = Va(n, 0, 1), r <= Y || n <= Y) return 0;
	let i = Math.acos(Va(e, -1, 1)), a = Math.cos(i), o = Math.tan(i / 2), s = t.oppositionAmplitude / (1 + o / t.oppositionWidth), c = t.b * t.b, l = 1 - c, u = l / Math.max((1 - 2 * t.b * a + c) ** 1.5, Y), d = l / Math.max((1 + 2 * t.b * a + c) ** 1.5, Y), f = .5 * (1 + t.c) * u + .5 * (1 - t.c) * d, p = Ra, m = Math.cos(p), h = Math.sin(p), g = m / Math.max(h, Y), _ = g * g, v = h / Math.max(m, Y), y = Math.sqrt(1 + Math.PI * v * v), b = 1 / y, x = Math.sqrt(Math.max(1 - r * r, 0)), S = r / Math.max(x, Y), C = Math.exp(-_ * S * S / Math.PI), w = Math.exp(-2 * g * S / Math.PI), T = b * (r + x * v * C / Math.max(2 - w, Y)), E = Math.sqrt(Math.max(1 - n * n, 0)), D = n / Math.max(E, Y), O = Math.exp(-_ * D * D / Math.PI), k = Math.exp(-2 * g * D / Math.PI), A = b * (n + E * v * O / Math.max(2 - k, Y)), j = x * E, M = j <= Y ? 1 : Va((a - n * r) / j, -1, 1), N = Math.acos(M), P = N / 2, ee = P >= Math.PI / 2 ? 0 : Math.exp(-2 * Math.tan(P)), F = Math.sin(P) ** 2, te = N / Math.PI, I, L, ne;
	if (r >= n) {
		ne = b * r / Math.max(T, Y);
		let e = Math.max(2 - k - te * w, Y), t = F * C;
		I = b * (r + x * v * (M * O + t) / e), L = b * (n + E * v * (O - t) / e);
	} else {
		ne = b * n / Math.max(A, Y);
		let e = Math.max(2 - w - te * k, Y), t = F * O;
		I = b * (r + x * v * (C - t) / e), L = b * (n + E * v * (M * C + t) / e);
	}
	I = Math.max(I, Y), L = Math.max(L, Y);
	let re = Math.sqrt(Math.max(1 - t.singleScatteringAlbedo, 0)), ie = Ha(I, re) * Ha(L, re), ae = (1 + s) * f - 1 + ie, oe = t.singleScatteringAlbedo / 4 * I / (I + L) * ae, se = L * r / Math.max(A * T * y * (1 - ee + ee * ne), Y);
	return Math.max(oe * se, 0);
}
var Wa = Ua({
	cosPhase: 1,
	material: La,
	mu: 1,
	mu0: 1
}), { Fn: Ga, float: X, vec3: Ka, vec4: qa, Loop: Ja, floor: Ya, fract: Xa, sin: Za, exp: Qa, dot: $a, length: eo, min: to, max: no, mix: ro, smoothstep: io, clamp: ao, pow: oo, mx_fractal_noise_float: so, mx_noise_float: co } = ee, lo = /* @__PURE__ */ Ga(([e]) => Xa(Za(qa($a(e, Ka(127.1, 311.7, 74.7)), $a(e, Ka(269.5, 183.3, 246.1)), $a(e, Ka(113.5, 271.9, 124.6)), $a(e, Ka(419.2, 371.9, 168.2)))).mul(43758.5453123))), uo = /* @__PURE__ */ Ga(([e, t, n, r]) => {
	let i = e.mul(t).add(r), a = Ya(i), o = X(0).toVar(), s = X(0).toVar(), c = X(0).toVar(), l = X(0).toVar();
	return Ja(27, ({ i: e }) => {
		let t = X(e), r = Ka(t.mod(3).sub(1), t.div(3).floor().mod(3).sub(1), t.div(9).floor().sub(1)), u = a.add(r), d = lo(u), f = u.add(d.xyz), p = eo(i.sub(f)), m = oo(d.w, X(2.2)).mul(.62).add(.14), h = Xa(d.x.mul(7.13).add(d.z.mul(3.71))), g = p.div(m), _ = ao(g, 0, 1), v = _.mul(_).oneMinus().negate(), y = g.sub(1), b = Qa(y.mul(y).mul(-26)).mul(io(0, .45, g)), x = io(2.6, 1.05, g).mul(io(.95, 1.2, g)), S = n.mul(ro(X(.5), X(1), h));
		o.assign(to(o, v.mul(S))), s.addAssign(b.mul(S).mul(.45)), c.addAssign(x.mul(S).mul(.1));
		let C = oo(co(i.sub(f).div(no(p, 1e-4)).mul(9).add(u)).mul(.5).add(.5), X(4)).mul(io(7, 1.1, g));
		l.addAssign(b.add(C.mul(.8)).mul(io(.55, .95, h)));
	}), qa(o.add(s).add(c), s, l, X(0));
});
function fo(e, t) {
	let n = uo(e, t.craterFreq, t.craterDepth, Ka(0, 0, 0)), r = uo(e, t.craterFreq.mul(2.7), t.craterDepth.mul(.45), Ka(11.3, 4.7, 19.1)), i = uo(e, t.craterFreq.mul(7.1), t.craterDepth.mul(.18), Ka(31.7, 23.9, 7.5)), a = so(e.mul(1.7).add(Ka(5, 1.7, 9.3)), 4, 2, .55).mul(.5).add(.5), o = ro(X(.78), X(.18), t.maria), s = io(o, o.add(.13), a), c = so(e.mul(t.craterFreq.mul(16)), 4, 2, .5).mul(t.regolith).mul(t.craterDepth).mul(.28), l = n.x.add(r.x.mul(ro(X(1), X(.45), s))).add(i.x.mul(ro(X(1), X(.2), s))).add(c.mul(ro(X(1), X(.4), s))).sub(s.mul(t.mariaDepth)), u = n.z.add(r.z.mul(.7)).add(i.z.mul(.4));
	return qa(l, so(e.mul(3.1).add(Ka(17, 3, 21)), 3, 2, .5).mul(.07), s, u);
}
function po(e, t, n) {
	let r = t.cos(), i = t.sin(), a = Ka(e.x, e.y.mul(r).sub(e.z.mul(i)), e.y.mul(i).add(e.z.mul(r))), o = n.cos(), s = n.sin();
	return Ka(a.x.mul(o).add(a.z.mul(s)), a.y, a.z.mul(o).sub(a.x.mul(s)));
}
//#endregion
//#region src/layer-addons/builtins/moon/tsl/cartoon.ts
var { float: mo, vec2: ho, vec3: go, vec4: _o, Loop: vo, acos: yo, sqrt: bo, cos: xo, sin: So, dot: Co, abs: wo, min: To, max: Eo, mix: Do, smoothstep: Oo, clamp: ko, normalize: Ao, step: jo, length: Mo, pow: No, mx_fractal_noise_float: Po, mx_noise_float: Fo } = ee, Io = 2.399963229728653;
function Lo(e, t, n, r, i, a, o, s) {
	let c = Po(t.mul(2.3).add(go(5, 1.7, 9.3)), 4, 2.2, .5).mul(.5).add(.5), l = Do(mo(.7), mo(.34), s.maria), u = Oo(l, l.add(.05), c), d = Do(s.baseColor, s.mareColor, u), f = mo(0).toVar(), p = mo(0).toVar(), m = Eo(s.cartoonCraters, 1);
	vo(64, ({ i: e }) => {
		let n = mo(e), i = jo(n, m.sub(.5)), o = n.mul(2).add(1).div(m).oneMinus(), c = bo(Eo(o.mul(o).oneMinus(), 0)), l = n.mul(Io), u = go(xo(l).mul(c), o, So(l).mul(c)), d = lo(go(n, n.mul(.37), 3.1)), h = Ao(u.add(d.xyz.sub(.5).mul(.22))), g = s.cartoonCraterSize.mul(No(d.w, mo(1.9)).mul(1.5).add(.16)), _ = Ao(t.sub(h.mul(Co(t, h))).add(1e-5)), v = yo(ko(Co(t, h), -1, 1)), y = Fo(_.mul(1.15).add(h.mul(11))), b = g.mul(mo(1).add(y.mul(s.cartoonWobble))), x = Oo(b.mul(.94), b, v).oneMinus(), S = r.sub(h.mul(Co(r, h))), C = Co(_, Ao(Do(a.sub(h.mul(Co(a, h))), S, Oo(.25, .8, Mo(S)).mul(s.cartoonSunLean)).add(1e-5))), w = Oo(b.mul(.25), b.mul(.72), v).mul(x), T = w.mul(Oo(-.5, .2, C).oneMinus()), E = w.mul(Oo(-.2, .5, C)), D = x.mul(.3).add(T.mul(.45)).sub(E.mul(1.1));
		f.addAssign(D.mul(s.cartoonRelief).mul(i));
		let O = b.mul(.05).add(.003), k = wo(v.sub(b)).div(O).oneMinus().clamp(0, 1);
		p.addAssign(k.mul(i));
	});
	let h = Co(n, o).mul(.5).add(.5), g = Do(s.cartoonForm.oneMinus(), 1, Oo(.1, .95, h)), _ = Do(d.mul(mo(1).add(f.clamp(-.8, .8))).mul(g), s.mareColor.mul(.22), To(p, 1).mul(s.cartoonOutline).clamp(0, 1)), v = s.cartoonSoftness.mul(.4).add(.012), y = Co(n, i), b = Ao(ho(i.x, i.y).add(1e-4)), x = Eo(s.cartoonShadowSize, .001), S = b.mul(Do(x.sub(1), x.add(1), s.phaseT).negate()), C = Do(y, Mo(e.sub(S)).sub(x), Oo(0, .15, s.cartoonShadowSize)), w = Oo(v.negate(), v, C), T = Oo(v, v.add(.13), C).oneMinus().mul(w).mul(s.cartoonEdgeGlow), E = _.add(_.mul(T)).mul(s.cartoonLightIntensity).add(_.mul(s.cartoonFill)), D = Do(Do(s.nightColor.mul(s.cartoonNightStrength), E, w), E, s.cartoonCrop), O = Do(mo(1), w, s.cartoonCrop);
	return _o(D.mul(s.exposure), O);
}
//#endregion
//#region src/layer-addons/builtins/moon/tsl/hapke.ts
var { acos: Ro, clamp: zo, cos: Bo, exp: Vo, float: Ho, max: Z, min: Uo, mix: Wo, pow: Go, select: Ko, sin: qo, sqrt: Jo, step: Yo, tan: Xo } = ee, Zo = Math.PI, Q = 1e-6;
function Qo(e, t) {
	return e.mul(2).add(1).div(e.mul(t).mul(2).add(1));
}
function $o(e, t, n) {
	let r = (t, n) => Wo(Ho(t), Ho(n), e), i = zo(n, 0, 1).mul(.25).add(1), a = r(Fa.singleScatteringAlbedo, Ia.singleScatteringAlbedo).mul(t.clamp(-.07, .07).add(1)).mul(i).clamp(.02, .95);
	return {
		b: r(Fa.b, Ia.b),
		c: r(Fa.c, Ia.c),
		oppositionAmplitude: r(Fa.oppositionAmplitude, Ia.oppositionAmplitude),
		oppositionWidth: r(Fa.oppositionWidth, Ia.oppositionWidth),
		singleScatteringAlbedo: a
	};
}
function es({ cosPhase: e, material: t, mu: n, mu0: r }) {
	let i = zo(r, 0, 1), a = zo(n, 0, 1), o = zo(e, -1, 1), s = Ro(o), c = t.oppositionAmplitude.div(Xo(s.mul(.5)).div(t.oppositionWidth).add(1)), l = t.b.mul(t.b), u = l.oneMinus(), d = u.div(Go(Z(Ho(1).sub(t.b.mul(o).mul(2)).add(l), Q), 1.5)), f = u.div(Go(Z(Ho(1).add(t.b.mul(o).mul(2)).add(l), Q), 1.5)), p = t.c.add(1).mul(.5).mul(d).add(t.c.oneMinus().mul(.5).mul(f)), m = Math.cos(Ra), h = Math.sin(Ra), g = m / h, _ = g * g, v = h / m, y = Math.sqrt(1 + Zo * v * v), b = 1 / y, x = Jo(Z(i.mul(i).oneMinus(), 0)), S = i.div(Z(x, Q)), C = Vo(S.mul(S).mul(-_ / Zo)), w = Vo(S.mul(-2 * g / Zo)), T = i.add(x.mul(v).mul(C).div(Z(w.oneMinus().add(1), Q))).mul(b), E = Jo(Z(a.mul(a).oneMinus(), 0)), D = a.div(Z(E, Q)), O = Vo(D.mul(D).mul(-_ / Zo)), k = Vo(D.mul(-2 * g / Zo)), A = a.add(E.mul(v).mul(O).div(Z(k.oneMinus().add(1), Q))).mul(b), j = x.mul(E), M = Ko(j.lessThanEqual(Q), Ho(1), zo(o.sub(a.mul(i)).div(Z(j, Q)), -1, 1)), N = Ro(M), P = N.mul(.5), ee = Vo(Xo(Uo(P, Zo / 2 - 1e-4)).mul(-2)), F = qo(P), te = F.mul(F), I = N.div(Zo), L = i.greaterThanEqual(a), ne = Ko(L, i.mul(b).div(Z(T, Q)), a.mul(b).div(Z(A, Q))), re = Z(Ho(2).sub(k).sub(I.mul(w)), Q), ie = te.mul(C), ae = i.add(x.mul(v).mul(M.mul(O).add(ie)).div(re)).mul(b), oe = a.add(E.mul(v).mul(O.sub(ie)).div(re)).mul(b), se = Z(Ho(2).sub(w).sub(I.mul(k)), Q), ce = te.mul(O), le = i.add(x.mul(v).mul(C.sub(ce)).div(se)).mul(b), R = a.add(E.mul(v).mul(M.mul(C).add(ce)).div(se)).mul(b), z = Z(Ko(L, ae, le), Q), ue = Z(Ko(L, oe, R), Q), de = Jo(Z(t.singleScatteringAlbedo.oneMinus(), 0)), fe = Qo(z, de).mul(Qo(ue, de)), B = c.add(1).mul(p).sub(1).add(fe), pe = t.singleScatteringAlbedo.mul(.25).mul(z.div(z.add(ue))).mul(B), me = ue.mul(i).div(Z(A.mul(T).mul(y).mul(ee.oneMinus().add(ee.mul(ne))), Q)), he = Yo(Q, i).mul(Yo(Q, a));
	return Z(pe.mul(me), 0).mul(he);
}
function ts(e) {
	return e.div(Wa);
}
function ns(e) {
	let t = Ho(Zo).sub(e);
	return Z(qo(t).add(Ho(Zo).sub(t).mul(Bo(t))).div(Zo), 0).mul(Ba);
}
//#endregion
//#region src/layer-addons/builtins/moon/baker.ts
var { Fn: rs, instanceIndex: is, uniform: $, textureStore: as, textureLoad: os, int: ss, float: cs, vec2: ls, vec3: us, vec4: ds, ivec2: fs, floor: ps, sqrt: ms, length: hs, dot: gs, min: _s, max: vs, mix: ys, clamp: bs, smoothstep: xs, normalize: Ss, acos: Cs } = ee, ws = 24, Ts = .76 * 2.6, Es = Math.tan(za), Ds = class {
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
			sunDir: $(new W.Vector3(0, 0, 1)),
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
			baseColor: $(new W.Color(t.baseColor)),
			mareColor: $(new W.Color(t.mareColor)),
			nightColor: $(new W.Color(t.nightColor))
		}, this.build(), this.setSun(t);
	}
	build() {
		let e = this.size;
		this.terrainTex = new W.StorageTexture(e, e), this.terrainTex.type = W.FloatType, this.deriveTex = new W.StorageTexture(e, e), this.deriveTex.type = W.FloatType, this.outputTex = new W.StorageTexture(e, e), this.outputTex.type = W.HalfFloatType, this.outputTex.colorSpace = W.NoColorSpace, this.outputTex.minFilter = W.LinearFilter, this.outputTex.magFilter = W.LinearFilter, this.outputTex.wrapS = W.ClampToEdgeWrapping, this.outputTex.wrapT = W.ClampToEdgeWrapping;
		let t = this.U, n = (t, n) => ls(t.add(.5).div(e), n.add(.5).div(e)).sub(.5).mul(2 / Zn), r = (t) => fs(bs(ps(t.mul(Zn * .5).add(.5).mul(e)), ls(0), ls(e - 1))), i = (e) => os(this.terrainTex, r(e)).x, a = (t, n) => fs(bs(t, ss(0), ss(e - 1)), bs(n, ss(0), ss(e - 1))), o = () => {
			let t = ss(is.mod(e)), r = ss(is.div(e)), i = n(cs(t), cs(r)), a = hs(i), o = i.div(vs(a, 1)), s = ms(vs(gs(o, o).oneMinus(), 0));
			return {
				x: t,
				y: r,
				p: i,
				r: a,
				pc: o,
				z: s,
				n: us(o.x, o.y, s)
			};
		}, s = rs(() => {
			let { x: e, y: n, n: r } = o(), i = po(r, t.tilt, t.rotation);
			as(this.terrainTex, fs(e, n), fo(i, t)).toWriteOnly();
		})().compute(e * e), c = rs(() => {
			let { x: t, y: n, pc: r, z: i, n: s } = o(), c = (e, t) => os(this.terrainTex, a(e, t)).x, l = 2 / (e * Zn), u = c(t.add(1), n).sub(c(t.sub(1), n)).div(2 * l), d = c(t, n.add(1)).sub(c(t, n.sub(1))).div(2 * l), f = vs(i, .06), p = f.mul(f), m = r.x, h = r.y, g = p.add(h.mul(h)).mul(u).sub(m.mul(h).mul(d)), _ = p.add(m.mul(m)).mul(d).sub(m.mul(h).mul(u)), v = us(g, _, g.mul(m).add(_.mul(h)).div(f).negate()), y = xs(0, .22, i), b = Ss(s.sub(v.mul(y)));
			as(this.deriveTex, fs(t, n), ds(b, 1)).toWriteOnly();
		})().compute(e * e), l = rs(() => {
			let { x: n, y: r, r: a, pc: s, n: c } = o(), l = os(this.terrainTex, fs(n, r)), u = os(this.deriveTex, fs(n, r)), d = l.x, f = l.y, p = l.z, m = l.w.mul(t.rays), h = u.xyz, g = t.sunDir, _ = us(0, 0, 1), v = gs(h, g), y = gs(c, g), b = gs(h, _), x = bs(gs(g, _), -1, 1), S = Cs(x), C = $o(p, f, m), w = Ss(g.sub(c.mul(y)).add(us(1e-6, 0, 0))), T = y.div(ms(vs(y.mul(y).oneMinus(), 1e-4))), E = bs(cs(Ts).div(vs(t.craterFreq, .1)), .11, .4), D = t.shadowSoftness, O = D.mul(60).add(1), k = cs(1).toVar();
			for (let e = 1; e <= ws; e++) {
				let t = E.mul(e / ws), n = i(s.add(w.xy.mul(t))).sub(t.mul(t).mul(.5)), r = d.add(t.mul(T)), a = vs(t.mul(Es).mul(O), 1e-5);
				k.assign(_s(k, xs(a.negate(), a, r.sub(n))));
			}
			let A = D.mul(.4), j = v.add(ms(v.mul(v).add(A.mul(A)))).mul(.5), M = v.add(D.mul(vs(j.sub(v), 0))), N = D.mul(xs(cs(-.25), cs(.15), y).oneMinus()), P = ys(k, cs(1), N), ee = es({
				cosPhase: x,
				material: C,
				mu: b,
				mu0: M
			}).mul(P), F = es({
				cosPhase: 1,
				material: C,
				mu: b,
				mu0: b
			}).mul(ns(S)), te = us(ts(ee.add(F)).mul(t.exposure)), I = xs(1, 1 - 2 / (e * Zn) * 1.5, a);
			as(this.outputTex, fs(n, r), ds(te, I)).toWriteOnly();
		})().compute(e * e), u = rs(() => {
			let { x: n, y: r, p: i, r: a, n: s } = o(), c = po(s, t.tilt, t.rotation), l = po(t.sunDir, t.tilt, t.rotation), u = Ss(us(-.48, .62, .62)), d = po(u, t.tilt, t.rotation), f = Lo(i, c, s, l, t.sunDir, d, u, t), p = xs(.93, 1, a), m = ys(f.xyz, t.mareColor.mul(.22), p.mul(t.cartoonOutline)), h = xs(1, 1 - 2 / (e * Zn) * 1.5, a).mul(f.w);
			as(this.outputTex, fs(n, r), ds(m, h)).toWriteOnly();
		})().compute(e * e);
		this.realisticPasses = [
			s,
			c,
			l
		], this.cartoonPasses = [u];
	}
	setSun(e) {
		let t = er(e);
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
function Os(e) {
	return !!(e && typeof e.computeAsync == "function");
}
function ks(e) {
	return 2 ** Math.ceil(Math.log2(Math.max(1, e)));
}
function As(e, t) {
	if (e.resolutionMode !== "auto") return Number(e.resolutionMode);
	let n = Math.max(e.placement.angularHeight, e.placement.angularWidth), r = ks((t.kind === "equirect" ? n / Math.PI * Math.max(1, t.height) : Math.tan(n / 2) / Math.max(Math.tan(t.verticalFovRadians / 2), 1e-6) * Math.max(1, t.renderHeight)) / Zn);
	return Math.min(st, Math.max(128, r));
}
function js(e, t) {
	let n = ft(e), { placement: r, resolutionMode: i, ...a } = n, o = er(n);
	return JSON.stringify({
		appearance: a,
		frameLight: o ? o.map((e) => Math.round(e * 8192) / 8192) : null,
		resolution: t
	});
}
function Ms(e, t = []) {
	return e.forEach((e) => {
		e.enabled && (e.type === "group" ? Ms(e.children, t) : e.type === "moon" && t.push(e));
	}), t;
}
var Ns = class {
	#e;
	#t = /* @__PURE__ */ new Map();
	#n = !1;
	constructor(e) {
		if (!Os(e)) throw Error("Moon layers require a WebGPU renderer with compute support.");
		this.#e = e;
	}
	canBake() {
		return !this.#n;
	}
	async bakeLayer(e, t, n) {
		if (this.#n) throw Error("Moon bake service has been disposed.");
		let r = ft(t), i = As(r, n), a = {
			key: js(r, i),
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
		let n = Ms(e), r = new Set(n.map((e) => e.id));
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
				if ((!n || t.bakerResolution !== e.resolution) && (r = new Ds(this.#e, e.params), n = r), await n.bake(e.params), t.disposeRequested) {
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
function Ps(e) {
	return Os(e) ? new Ns(e) : null;
}
//#endregion
//#region src/skybox.ts
var Fs = { starsOmitted: !0 }, Is = P.MathUtils.degToRad(50), Ls = 1024, Rs = {
	composition: {
		mode: "alpha-over",
		order: "bottom-to-top"
	},
	geometry: pt,
	nodes: [],
	version: 2
}, zs = class extends P.Mesh {
	#e = {};
	#t = /* @__PURE__ */ new Map();
	#n = { ...xr };
	#r = !1;
	#i = pt;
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
			let n = Pa(this.#c.nodes, e);
			n?.type === "starfield" ? this.scheduleStarfieldTextureBake(e, t) : n?.type === "moon" && this.scheduleMoonTextureBake(e, t);
		}
	};
	#c = Rs;
	#l = null;
	#u = /* @__PURE__ */ new Map();
	#d = null;
	#f = /* @__PURE__ */ new Map();
	#p = null;
	#m = "auto";
	#h = null;
	#g = null;
	#_ = null;
	#v = /* @__PURE__ */ new Map();
	#y = /* @__PURE__ */ new Map();
	#b = /* @__PURE__ */ new Map();
	#x = /* @__PURE__ */ new Map();
	#S = 0;
	#C = /* @__PURE__ */ new Map();
	#w = new P.Vector2();
	#T = new P.Quaternion();
	#E = new P.Color();
	constructor() {
		super(St(pt), wa(Rs, xr, /* @__PURE__ */ new Map(), /* @__PURE__ */ new Map(), /* @__PURE__ */ new Map(), /* @__PURE__ */ new Map(), /* @__PURE__ */ new Map(), /* @__PURE__ */ new Map(), !1)), this.frustumCulled = !1, this.renderOrder = -1, this.onBeforeRender = ((e, t, n) => {
			this.renderStarfieldGlintTargets(e, n);
		});
	}
	fromManifest(e) {
		return this.#c = bt(e), this.applyGeometry(this.#c.geometry ?? pt), this;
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
		return this.#h = e, this.#g?.dispose(), this.#g = j(e), this.disposeMoonTextures(), this.#d = Ps(e), this.syncMoonTextures(), this.#C.forEach((e) => {
			e.dirty = !0;
		}), this;
	}
	setRenderMode(e) {
		return this.#m = e, this;
	}
	setTime(e) {
		return !Number.isFinite(e) || this.#S === e ? this : (this.#S = e, this.material.userData.applyTime?.(e), this);
	}
	setViewport(e) {
		let t = e && e.renderHeight > 0 && e.verticalFovRadians > 0 ? {
			renderHeight: e.renderHeight,
			verticalFovRadians: e.verticalFovRadians
		} : null, n = this.#_?.renderHeight !== t?.renderHeight || this.#_?.verticalFovRadians !== t?.verticalFovRadians;
		return this.#_ = t, n && (this.#C.forEach((e) => {
			e.handle.setViewport(t), e.dirty = !0;
		}), this.syncMoonTextures()), this;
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
		return this.#l = null, this.setManifest(this.#c), this;
	}
	refreshStarfieldTextureBindings() {
		this.material.userData.applyStarfieldTextures?.(this.#b);
	}
	otherOverridingSetup() {
		return this;
	}
	load(e) {
		return e && (this.#h = e), this.setManifest(this.#c), this;
	}
	applyGeometry(e) {
		let t = xt(e);
		if (this.#i.type === t.type && this.geometry) return;
		let n = this.geometry;
		this.#i = t, this.geometry = St(t), n.dispose();
	}
	disposeOwnedTexture() {
		this.#p?.dispose(), this.#p = null;
	}
	disposeStarfieldTextures() {
		this.#v.forEach((e) => {
			clearTimeout(e);
		}), this.#v.clear(), this.#b.forEach((e) => Oi(e)), this.#b.clear(), this.#y.clear(), this.#g?.dispose(), this.#g = null;
	}
	disposeMoonTextures() {
		this.#u.forEach((e) => {
			clearTimeout(e);
		}), this.#u.clear(), this.#f.clear(), this.#d?.dispose(), this.#d = null;
	}
	getMoonBakeTarget() {
		return {
			kind: "viewport",
			renderHeight: this.#_?.renderHeight ?? Ls,
			verticalFovRadians: this.#_?.verticalFovRadians ?? Is
		};
	}
	syncMoonTextures() {
		let e = /* @__PURE__ */ new Set();
		ya(this.#c.nodes, (t) => {
			t.type === "moon" && (e.add(t.id), this.scheduleMoonTextureBake(t.id, t.params));
		}), Array.from(this.#f.keys()).forEach((t) => {
			e.has(t) || (this.#d?.disposeLayer(t), this.#f.delete(t));
		}), Array.from(this.#u.entries()).forEach(([t, n]) => {
			e.has(t) || (clearTimeout(n), this.#u.delete(t));
		}), this.material.userData.applyMoonTextures?.(this.#f);
	}
	scheduleMoonTextureBake(e, t) {
		let n = this.#u.get(e);
		n && clearTimeout(n);
		let r = setTimeout(async () => {
			this.#u.delete(e);
			let t = Pa(this.#c.nodes, e);
			if (t?.type !== "moon") return;
			!this.#d && this.#h && (this.#d = Ps(this.#h));
			let n = this.#d;
			if (n?.canBake()) try {
				let r = this.#f.get(e), i = await n.bakeLayer(e, t.params, this.getMoonBakeTarget());
				if (n !== this.#d) return;
				if (Pa(this.#c.nodes, e)?.type !== "moon") {
					n.disposeLayer(e);
					return;
				}
				this.#f.set(e, i), r ? this.material.userData.applyMoonTextures?.(this.#f) : (this.#l = null, this.setManifest(this.#c)), this.dispatchEvent({ type: "moontexturechange" });
			} catch (t) {
				n === this.#d && console.error(`Failed to bake Moon layer ${e}.`, t);
			}
		}, 150);
		this.#u.set(e, r);
	}
	disposeStarfieldGlints() {
		this.#C.forEach((e) => {
			e.scene.remove(e.handle.object), e.handle.dispose(), e.target.dispose();
		}), this.#C.clear(), this.#x.clear();
	}
	disposeStarfieldGlint(e) {
		let t = this.#C.get(e);
		t && (t.scene.remove(t.handle.object), t.handle.dispose(), t.target.dispose(), this.#C.delete(e), this.#x.delete(e), this.material.userData.applyStarfieldScreenTextures?.(this.#x));
	}
	createStarfieldGlintTarget(e) {
		let t = new P.RenderTarget(1, 1, {
			depthBuffer: !1,
			format: P.RGBAFormat,
			generateMipmaps: !1,
			magFilter: P.LinearFilter,
			minFilter: P.LinearFilter,
			stencilBuffer: !1,
			type: P.UnsignedByteType
		});
		return t.texture.colorSpace = P.SRGBColorSpace, t.texture.generateMipmaps = !1, t.texture.name = `Starfield screen target ${e}`, t;
	}
	syncStarfieldGlint(e, t) {
		let n = this.#g;
		if (!n?.createGlints || Ma(this.#m) !== "live-webgpu") {
			this.disposeStarfieldGlint(e);
			return;
		}
		let r = n.glintGeometryKey(t), i = this.#C.get(e);
		if (i) {
			if (i.geometryKey === r) {
				i.handle.setParams(t), i.handle.setCoverageTexture(null), i.dirty = !0;
				return;
			}
			i.scene.remove(i.handle.object), i.handle.dispose();
			let e = n.createGlints(t);
			e.setViewport(this.#_), e.setCoverageTexture(null), i.scene.add(e.object), i.handle = e, i.geometryKey = r, i.dirty = !0;
			return;
		}
		let a = n.createGlints(t), o = new P.Scene(), s = this.createStarfieldGlintTarget(e);
		a.setViewport(this.#_), a.setCoverageTexture(null), o.add(a.object), this.#C.set(e, {
			cameraQuaternion: new P.Quaternion(),
			dirty: !0,
			geometryKey: r,
			handle: a,
			hasCameraState: !1,
			projectionMatrix: new P.Matrix4(),
			scene: o,
			target: s
		}), this.#x.set(e, s.texture), this.material.userData.applyStarfieldScreenTextures?.(this.#x);
	}
	renderStarfieldGlintTargets(e, t) {
		let n = e;
		if (this.#C.size === 0 || typeof n.setRenderTarget != "function") return;
		n.getDrawingBufferSize?.(this.#w);
		let r = this.#C.values().next().value?.target, i = Math.max(1, Math.floor(this.#w.x || r?.width || 1)), a = Math.max(1, Math.floor(this.#w.y || r?.height || 1));
		t.getWorldQuaternion(this.#T);
		let o = Array.from(this.#C.values()).filter((e) => ((e.target.width !== i || e.target.height !== a) && (e.target.setSize(i, a), e.dirty = !0), (!e.hasCameraState || !e.cameraQuaternion.equals(this.#T) || !e.projectionMatrix.equals(t.projectionMatrix)) && (e.dirty = !0), e.dirty));
		if (o.length === 0) return;
		let s = n.getRenderTarget(), c = n.autoClear, l = n.getClearAlpha?.() ?? 1, u = n.getClearColor?.(this.#E)?.clone();
		n.autoClear = !0, n.setClearColor?.(0, 0), o.forEach((e) => {
			n.setRenderTarget(e.target), n.render(e.scene, t), e.cameraQuaternion.copy(this.#T), e.projectionMatrix.copy(t.projectionMatrix), e.hasCameraState = !0, e.dirty = !1;
		}), n.setRenderTarget(s), u && n.setClearColor?.(u, l), n.autoClear = c;
	}
	syncStarfieldTextures() {
		let e = /* @__PURE__ */ new Set();
		ya(this.#c.nodes, (t) => {
			if (t.type !== "starfield") return;
			e.add(t.id), this.syncStarfieldGlint(t.id, t.params);
			let n = this.#g?.createBakeKey(t.params, void 0, null, Fs) ?? "";
			this.#y.get(t.id) !== n && this.scheduleStarfieldTextureBake(t.id, t.params);
		}), Array.from(this.#b.keys()).forEach((t) => {
			if (e.has(t)) return;
			let n = this.#b.get(t);
			n && Oi(n), this.#b.delete(t), this.#y.delete(t);
		}), Array.from(this.#C.keys()).forEach((t) => {
			e.has(t) || this.disposeStarfieldGlint(t);
		}), Array.from(this.#v.entries()).forEach(([t, n]) => {
			e.has(t) || (clearTimeout(n), this.#v.delete(t));
		});
	}
	scheduleStarfieldTextureBake(e, t) {
		this.syncStarfieldGlint(e, t);
		let n = this.#g?.createBakeKey(t, void 0, null, Fs) ?? "";
		if (this.#y.get(e) === n) return;
		let r = this.#v.get(e);
		r && clearTimeout(r);
		let i = setTimeout(() => {
			this.#v.delete(e);
			let t = Pa(this.#c.nodes, e);
			if (t?.type !== "starfield") return;
			let r = this.#g?.createBakeKey(t.params, void 0, null, Fs) ?? "";
			if (r !== n) {
				this.scheduleStarfieldTextureBake(e, t.params);
				return;
			}
			if (!this.#g && this.#h && (this.#g = j(this.#h)), !this.#g?.canBake()) return;
			let i = this.#g.bakeTexture(t.params, r, void 0, null, Fs), a = this.#b.get(e);
			a && a !== i && Oi(a), this.#b.set(e, i), this.#y.set(e, r), a ? this.refreshStarfieldTextureBindings() : (this.#l = null, this.setManifest(this.#c)), this.dispatchEvent({ type: "starfieldtexturechange" });
		}, 150);
		this.#v.set(e, i);
	}
	replaceMaterial(e, t = null) {
		let n = this.material;
		this.material = e, e.userData.applyEditorLayerState?.(this.#n), this.#a.forEach((t, n) => {
			e.userData.applyImageLayerPlacement?.(n, t);
		}), e.userData.applyStarfieldTextures?.(this.#b), e.userData.applyStarfieldScreenTextures?.(this.#x), e.userData.applyCloudFieldTextures?.(this.#t), e.userData.applyMoonTextures?.(this.#f), e.userData.applyTime?.(this.#S), n.dispose(), this.disposeOwnedTexture(), this.#p = t;
	}
	applyLiveManifestUniformUpdates() {
		this.material.userData.applyCompositionParams?.(this.#c), this.material.userData.applyLayerParams && ya(this.#c.nodes, this.material.userData.applyLayerParams), this.material.userData.applyImageTextures?.(this.#o), this.material.userData.applyStarfieldTextures?.(this.#b), this.material.userData.applyStarfieldScreenTextures?.(this.#x), this.material.userData.applyCloudFieldTextures?.(this.#t), this.material.userData.applyMoonTextures?.(this.#f), this.material.userData.applyTime?.(this.#S), this.material.userData.applyEditorLayerState?.(this.#n), this.#a.forEach((e, t) => {
			this.material.userData.applyImageLayerPlacement?.(t, e);
		});
	}
	setEditorPresentationEnabled(e) {
		return this.#r === e ? this : (this.#r = e, this.#l = null, this.setManifest(this.#c), this);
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
		let n = Pa(this.#c.nodes, e);
		return n?.type === "image" && (n.params = {
			...n.params,
			placement: t
		}), this.#a.set(e, t), this.material.userData.applyImageLayerPlacement?.(e, t), this.#c = vt(this.#c), ya(this.#c.nodes, (t) => {
			if (t.id === e) return;
			let n = M(t.type);
			n?.consumesLightSources && n.updateLive?.(this.#s, t);
		}), this;
	}
	updateLayerComposition(e, t) {
		let n = Pa(this.#c.nodes, e);
		return n ? (t.blendMode !== void 0 && (n.blendMode = t.blendMode), t.opacity !== void 0 && (n.opacity = t.opacity), this.material.userData.applyLayerComposition?.(n), this) : this;
	}
	updateLayer(e, t) {
		let n = Pa(this.#c.nodes, e);
		if (!n || n.type === "group") return this;
		n.params = t, this.#c = vt(this.#c);
		let r = Pa(this.#c.nodes, e);
		return !r || r.type === "group" ? this : ($t(this.#c, this.#t) && this.material.userData.applyCloudFieldTextures?.(this.#t), M(r.type)?.updateLive?.(this.#s, r), M(r.type)?.getLightSource && ya(this.#c.nodes, (t) => {
			if (t.id === e) return;
			let n = M(t.type);
			n?.consumesLightSources && n.updateLive?.(this.#s, t);
		}), this.material.userData.applyTime?.(this.#S), this);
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
		let t = bt(e);
		this.#c = t, this.applyGeometry(this.#c.geometry ?? this.#i), $t(this.#c, this.#t), this.syncStarfieldTextures(), this.syncMoonTextures();
		let n = Ma(this.#m), r = Na(this.#c, n, this.#r);
		if (this.#l === r && n === "live-webgpu") return this.applyLiveManifestUniformUpdates(), this;
		if (n === "live-webgpu") this.replaceMaterial(wa(this.#c, this.#n, this.#o, this.#b, this.#x, /* @__PURE__ */ new Map(), this.#t, this.#f, this.#r));
		else {
			let e = Aa(this.#c, this.#e);
			this.replaceMaterial(ja(e), e);
		}
		return this.#l = r, this.material.userData.applyTime?.(this.#S), this;
	}
	setBakedTexture(e) {
		return this.replaceMaterial(ja(e)), this.#l = null, this;
	}
	invalidateBakeCache() {
		return Wi(), this;
	}
	dispose() {
		this.geometry.dispose(), this.material.dispose(), this.disposeOwnedTexture(), en(this.#t), this.disposeMoonTextures(), this.disposeStarfieldTextures(), this.disposeStarfieldGlints();
	}
};
//#endregion
//#region src/baking/skybox-gpu-bake.ts
function Bs(e) {
	let t = e;
	return !!(t && typeof t.render == "function" && typeof t.setRenderTarget == "function" && typeof t.getRenderTarget == "function");
}
function Vs(e) {
	return e.some((e) => e.enabled && (e.type === "moon" || e.type === "group" && Vs(e.children)));
}
function Hs(e, t, n, r) {
	let i = new P.RenderTarget(e, t, {
		depthBuffer: !1,
		format: P.RGBAFormat,
		generateMipmaps: !1,
		magFilter: P.LinearFilter,
		minFilter: P.LinearFilter,
		stencilBuffer: !1,
		type: n ? r ? P.FloatType : P.HalfFloatType : P.UnsignedByteType,
		wrapS: P.RepeatWrapping,
		wrapT: P.ClampToEdgeWrapping
	});
	return i.texture.name = "GPU baked skybox composition", i.texture.colorSpace = n ? P.LinearSRGBColorSpace : P.SRGBColorSpace, i.texture.generateMipmaps = !1, i;
}
var Us = class {
	#e;
	#t = new P.Scene();
	#n = new P.OrthographicCamera(-1, 1, 1, -1, 0, 1);
	#r = new P.PlaneGeometry(2, 2);
	#i;
	constructor(e) {
		this.#e = e, this.#i = Ps(e);
	}
	canBake() {
		return Bs(this.#e);
	}
	async prepareMoonTextures(e, t) {
		let n = bt(e);
		if (!Vs(n.nodes)) return /* @__PURE__ */ new Map();
		if (!this.#i) throw Error("Moon layers require WebGPU compute support for GPU export.");
		return this.#i.bakeManifest(n.nodes, {
			height: Math.max(1, Math.floor(t)),
			kind: "equirect"
		});
	}
	bakeRenderTarget(e, t) {
		let n = Math.max(1, Math.floor(t.width)), r = Math.max(1, Math.floor(t.height)), i = bt(e);
		if (Vs(i.nodes) && !t.moonTextures) throw Error("Moon textures are not prepared. Await prepareMoonTextures() before bakeRenderTarget().");
		let a = t.cloudFieldTextures ? null : /* @__PURE__ */ new Map(), o = t.cloudFieldTextures ?? a ?? /* @__PURE__ */ new Map();
		a && $t(i, a);
		let s = Da(i, t.imageTextures ?? /* @__PURE__ */ new Map(), t.starfieldTextures ?? /* @__PURE__ */ new Map(), o, t.moonTextures ?? /* @__PURE__ */ new Map(), { flipY: t.flipY }), c = Hs(n, r, !!t.hdr, !!t.float), l = new P.Mesh(this.#r, s);
		l.frustumCulled = !1;
		let u = this.#e.getRenderTarget(), d = this.#e.autoClear, f = new P.Color(), p = this.#e.getClearAlpha();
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
				s.dispose(), c.dispose(), a && en(a);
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
function Ws(e) {
	return Bs(e) ? new Us(e) : null;
}
//#endregion
//#region src/loader/loader.ts
var Gs = class extends Error {
	constructor(e, t) {
		super(e), this.name = "LoaderAssetError", this.entry = t.entry ?? null, this.event = t.event, this.id = t.id, this.phase = t.phase, this.src = t.src;
	}
}, Ks = class {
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
			let e = this.#o.size === 0, n = new Gs(e ? `No manifest loaded. Cannot resolve id: "${t}"` : `Manifest loaded but id not found: "${t}". Available ids: ${[...this.#o.keys()].join(", ")}`, {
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
		if (!this.#u(e)) throw new Gs("Invalid manifest entry.", { phase: "manifest-parse-error" });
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
		if (!r) throw new Gs(`No loader registered for type: ${e}`, {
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
function qs(e) {
	return e.colorSpace = P.SRGBColorSpace, e.wrapS = P.ClampToEdgeWrapping, e.wrapT = P.ClampToEdgeWrapping, e.flipY = !1, e.minFilter = P.LinearMipmapLinearFilter, e.magFilter = P.LinearFilter, e.generateMipmaps = !0, e.needsUpdate = !0, e;
}
var Js = class {
	static {
		this.type = "texture";
	}
	#e = new P.TextureLoader();
	async load(e, t) {
		let n = Array.isArray(e) ? e : [e], r = null;
		for (let e of n) try {
			return qs(await this.#e.loadAsync(e));
		} catch (n) {
			r = new Gs(`Failed to load texture: ${e}`, {
				entry: t,
				event: n,
				phase: "network-error",
				src: e
			});
		}
		throw r ?? new Gs(`No texture sources for entry ${t?.id ?? "?"}`, {
			entry: t,
			phase: "network-error",
			src: e
		});
	}
}, Ys = "manifest.json";
function Xs(e) {
	let t = [], n = (e) => {
		for (let r of e) r.type === "group" ? n(r.children) : r.type === "image" && t.push(r);
	};
	return n(e.nodes), t;
}
function Zs(e) {
	switch (e.slice(e.lastIndexOf(".") + 1).toLowerCase()) {
		case "jpg":
		case "jpeg": return "image/jpeg";
		case "webp": return "image/webp";
		default: return "image/png";
	}
}
function Qs(e, t) {
	let n = e.slice();
	return URL.createObjectURL(new Blob([n], { type: t }));
}
async function $s(e) {
	if (typeof e == "string") {
		let t = await fetch(e);
		if (!t.ok) throw Error(`Could not fetch zip bundle (${t.status} ${t.statusText}).`);
		return new Uint8Array(await t.arrayBuffer());
	}
	return e instanceof Uint8Array ? e : e instanceof ArrayBuffer ? new Uint8Array(e) : new Uint8Array(await e.arrayBuffer());
}
async function ec(e) {
	let t = e.slice(), n = new Blob([t]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
	return new Uint8Array(await new Response(n).arrayBuffer());
}
var tc = 101010256, nc = 33639248, rc = 67324752, ic = 22, ac = 65535;
function oc(e) {
	let t = Math.max(0, e.byteLength - ic - ac);
	for (let n = e.byteLength - ic; n >= t; --n) if (e.getUint32(n, !0) === tc) return n;
	return -1;
}
async function sc(e) {
	let t = new DataView(e.buffer, e.byteOffset, e.byteLength), n = oc(t);
	if (n < 0) throw Error("Invalid zip bundle: end-of-central-directory record not found.");
	let r = t.getUint16(n + 10, !0), i = t.getUint32(n + 16, !0), a = new TextDecoder(), o = [];
	for (let n = 0; n < r; n += 1) {
		if (t.getUint32(i, !0) !== nc) throw Error("Invalid zip bundle: malformed central directory.");
		let n = t.getUint16(i + 10, !0), r = t.getUint32(i + 20, !0), s = t.getUint16(i + 28, !0), c = t.getUint16(i + 30, !0), l = t.getUint16(i + 32, !0), u = t.getUint32(i + 42, !0), d = a.decode(e.subarray(i + 46, i + 46 + s));
		if (t.getUint32(u, !0) !== rc) throw Error(`Invalid zip bundle: bad local header for "${d}".`);
		let f = t.getUint16(u + 26, !0), p = t.getUint16(u + 28, !0), m = u + 30 + f + p, h = e.subarray(m, m + r);
		if (n === 0) o.push(Promise.resolve([d, h]));
		else if (n === 8) o.push(ec(h).then((e) => [d, e]));
		else throw Error(`Unsupported zip compression method ${n} for "${d}".`);
		i += 46 + s + c + l;
	}
	return Object.fromEntries(await Promise.all(o));
}
async function cc(e, t = {}) {
	let n = t.toAssetUrl ?? Qs, r = await sc(await $s(e)), i = r[Ys];
	if (!i) throw Error(`Zip bundle is missing ${Ys}.`);
	let a = JSON.parse(new TextDecoder().decode(i)), o = bt(a), s = a.assets ?? {}, c = /* @__PURE__ */ new Map(), l = [];
	for (let [e, t] of Object.entries(r)) {
		if (e === Ys) continue;
		let r = n(t, s[e]?.mimeType ?? Zs(e), e);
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
async function lc(e) {
	let t = await fetch(new URL(Ys, e).href);
	if (!t.ok) throw Error(`Could not load ${Ys} (${t.status}).`);
	return {
		manifest: bt(await t.json()),
		resolveAssetUrl: (t) => new URL(t, e).href,
		dispose: () => {}
	};
}
async function uc(e, t) {
	let n = t.split("/").filter(Boolean), r = e;
	for (let e = 0; e < n.length - 1; e += 1) r = await r.getDirectoryHandle(n[e]);
	let i = await r.getFileHandle(n[n.length - 1]);
	return URL.createObjectURL(await i.getFile());
}
async function dc(e) {
	let t = await (await e.getFileHandle(Ys)).getFile(), n = bt(JSON.parse(await t.text())), r = /* @__PURE__ */ new Map();
	for (let t of Xs(n)) t.params.src && r.set(t.params.src, await uc(e, t.params.src));
	return {
		manifest: n,
		resolveAssetUrl: (e) => r.get(e) ?? e,
		dispose: () => {
			for (let e of r.values()) typeof URL < "u" && URL.revokeObjectURL && URL.revokeObjectURL(e);
			r.clear();
		}
	};
}
async function fc(e) {
	let t = structuredClone(e.manifest);
	for (let n of Xs(t)) {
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
function pc() {
	let e = new Ks();
	return e.register(Js.type, Js), e;
}
async function mc(e, t = {}) {
	let n = t.loader ?? pc(), r = Xs(e.manifest).filter((e) => e.enabled && e.params.src), i = r.map((t) => ({
		id: t.id,
		src: e.resolveAssetUrl(t.params.src),
		type: Js.type
	})), a = t.onProgress ? n.onProgress(t.onProgress) : null;
	try {
		await n.load(i);
	} finally {
		a?.();
	}
	let o = /* @__PURE__ */ new Map();
	return await Promise.all(r.map(async (e) => {
		try {
			o.set(e.id, await n.loadAsset(Js.type, e.id));
		} catch {}
	})), o;
}
function hc(e) {
	return typeof e == "object" && !!e && "manifest" in e && typeof e.resolveAssetUrl == "function";
}
async function gc(e, t = {}) {
	let { onProgress: n, ...r } = t, i = !hc(e), a = hc(e) ? e : await cc(e, r), o = pc(), s = await mc(a, {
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
export { Ri as DEFAULT_BAKE_WIDTH, ct as DEFAULT_MOON_SPRITE_ANGULAR_SIZE, qt as DEFAULT_SKYBOX_CLOUDS_PARAMS, dr as DEFAULT_SPOT_BASE_ANGULAR_RADIUS, zr as DEFAULT_SUN_BASE_ANGULAR_RADIUS, Jt as FULL_MOON_SKYBOX_CLOUDS_PARAMS, Re as IMAGE_PLACEMENT_ELEVATION_LIMIT, Ks as Loader, Gs as LoaderAssetError, nr as MOON_LIGHT_INTENSITY_SCALE_MAX, st as MOON_RESOLUTION_MAX, ot as MOON_RESOLUTION_MIN, lt as MOON_STYLE_EXPOSURE, Ns as MoonGpuBakeService, Zr as SUN_LIGHT_INTENSITY_SCALE_MAX, zs as Skybox, Us as SkyboxGpuBakeService, Js as TextureLoaderExtension, Yi as bakeSkyboxImageData, c as blendChannel, k as clamp, Yt as cloneSkyboxCloudsParams, dt as cloneSkyboxMoonParams, Xs as collectImageLayers, s as compositeBlendChannel, b as compositeOver, rr as computeMoonLightSource, Qr as computeSunEclipseCoverage, ei as computeSunEclipseGeometry, ni as computeSunLightSource, qs as configureSkyboxImageTexture, Ze as createAngularDecalPlacement, Ui as createBakeCacheKey, Aa as createBakedSkyboxTexture, Xt as createDefaultSkyboxCloudsParams, ut as createDefaultSkyboxMoonParams, mr as createDefaultSpotParams, Ur as createDefaultSunParams, Xe as createImagePlacementTangents, js as createMoonBakeKey, Ps as createMoonGpuBakeService, St as createSkyboxGeometry, Ws as createSkyboxGpuBakeService, wt as createSkyboxWireGeometry, er as deriveMoonFrameLight, $e as directionFromPosition, Li as evaluateSkyboxDirection, M as getLayerRuntimeAdapter, O as getLayerRuntimeAdapters, Wi as invalidateBakeCache, A as isRegisteredLayerType, x as linearChannelToSrgb, m as linearRgbToSrgbBytes, dc as loadBundleFromDirectory, lc as loadBundleFromUrl, cc as loadBundleFromZip, gc as loadSkyboxBundle, mc as loadSkyboxImageTextures, bt as migrateManifestToV2, Qn as moonPhaseBrightness, K as normalizeImagePlacement, ft as normalizeSkyboxMoonParams, hr as normalizeSpotParams, Wr as normalizeSunParams, G as normalizeVector, e as parseHexColor, et as placementFromPosition, it as placementFromRotation, nt as placementFromScale, Qe as positionFromPlacement, gr as positionFromSpot, Gr as positionFromSun, at as projectDirectionToImageUv, vr as radiusScaleFromSpot, qr as radiusScaleFromSun, w as registerLayerRuntimeAdapter, fc as rehydrateImagePixels, Hi as resolveBakeOptions, vt as resolveCloudLightReferences, As as resolveMoonBakeResolution, rt as rotationFromPlacement, tt as scaleFromPlacement, br as spotContainsDirection, _r as spotFromPosition, yr as spotFromRadiusScale, C as srgbChannelToLinear, Yr as sunContainsDirection, Kr as sunFromPosition, Jr as sunFromRadiusScale };
