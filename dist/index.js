import { $ as e, A as t, B as n, Ct as r, D as i, F as a, G as o, H as s, I as c, J as l, K as u, L as d, M as f, N as p, O as m, P as h, Q as g, R as _, St as v, U as y, V as b, W as x, X as S, Y as C, Z as w, _t as ee, at as T, bt as E, ct as D, d as O, dt as k, et as A, ft as te, gt as ne, ht as j, it as re, j as ie, k as ae, lt as M, m as oe, mt as se, nt as ce, pt as N, q as le, rt as ue, st as de, t as fe, tt as pe, ut as me, vt as he, wt as P, xt as ge, yt as _e, z as ve } from "./starfield-bake-registry-vyY9O_D4.js";
import * as F from "three";
import * as ye from "three/tsl";
import { Fn as be, If as xe, Loop as Se, acos as Ce, asin as we, atan as Te, cameraPosition as Ee, cameraProjectionMatrixInverse as De, cameraWorldMatrix as Oe, clamp as ke, cos as Ae, dFdx as je, dFdy as Me, dot as I, exp as L, float as R, fract as Ne, int as Pe, ivec2 as Fe, length as Ie, log2 as Le, max as z, min as Re, mix as ze, modelViewProjection as Be, normalize as Ve, positionGeometry as He, positionWorld as Ue, pow as We, screenCoordinate as Ge, screenUV as Ke, select as qe, sin as Je, smoothstep as Ye, sqrt as Xe, struct as Ze, sub as B, texture as Qe, textureLoad as $e, time as et, uniform as V, vec2 as H, vec3 as U, vec4 as tt, wgslFn as W } from "three/tsl";
import * as G from "three/webgpu";
import { ClampToEdgeWrapping as nt, Color as rt, HalfFloatType as it, LinearFilter as at, NoColorSpace as ot, NodeMaterial as st, RGBAFormat as ct, RenderTarget as lt, RepeatWrapping as ut, Vector3 as dt } from "three/webgpu";
//#region src/image-placement-transform.ts
var ft = [
	0,
	1,
	0
], pt = [
	0,
	0,
	-1
], mt = [
	1,
	0,
	0
], ht = [
	0,
	1,
	0
], gt = 89.9;
function _t(e, t, n) {
	return Math.min(n, Math.max(t, e));
}
function vt(e) {
	return e * Math.PI / 180;
}
function yt(e) {
	return e * 180 / Math.PI;
}
function bt(e) {
	return ((e + 180) % 360 + 360) % 360 - 180;
}
function xt(e) {
	return (Math.round(e) % 360 + 360) % 360;
}
function St(e, t) {
	return e[0] * t[0] + e[1] * t[1] + e[2] * t[2];
}
function Ct(e, t) {
	return [
		e[0] - t[0],
		e[1] - t[1],
		e[2] - t[2]
	];
}
function wt(e, t) {
	return [
		e[0] * t,
		e[1] * t,
		e[2] * t
	];
}
function Tt(e, t) {
	return [
		e[0] + t[0],
		e[1] + t[1],
		e[2] + t[2]
	];
}
function Et(e, t) {
	return [
		e[1] * t[2] - e[2] * t[1],
		e[2] * t[0] - e[0] * t[2],
		e[0] * t[1] - e[1] * t[0]
	];
}
function K(e, t = pt) {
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
function Dt(e, t, n) {
	let r = vt(n), i = Math.cos(r), a = Math.sin(r), o = K(t);
	return K(Tt(Tt(wt(e, i), wt(Et(o, e), a)), wt(o, St(o, e) * (1 - i))), e);
}
function Ot(e, t = ft, n = 0) {
	let r = K(e), i = Ct(K(t, ft), wt(r, St(K(t, ft), r)));
	if (Math.hypot(i[0], i[1], i[2]) < 1e-6) {
		let e = Math.abs(r[1]) > .98 ? [
			0,
			0,
			1
		] : ft;
		i = Ct(e, wt(r, St(e, r)));
	}
	return i = K(i, ht), {
		tangentX: Dt(K(Et(r, i), mt), r, n),
		tangentY: Dt(i, r, n)
	};
}
function kt({ angularHeight: e, angularWidth: t, baseAngularHeight: n, baseAngularWidth: r, centerDirection: i, rotation: a = 0, upDirection: o = ft }) {
	let s = K(i), c = xt(a), { tangentX: l, tangentY: u } = Ot(s, o, c), d = Math.max(1e-4, e), f = Math.max(1e-4, t);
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
function At(e) {
	let t = e, n = K(t?.centerDirection ?? t?.normal ?? t?.center, pt), r = Array.isArray(t?.center) ? Math.max(1e-4, Math.hypot(t.center[0], t.center[1], t.center[2])) : 1, i = typeof t?.angularWidth == "number" ? t.angularWidth : 2 * Math.atan(Math.max(1e-4, t?.width ?? .4) / (2 * r)), a = typeof t?.angularHeight == "number" ? t.angularHeight : 2 * Math.atan(Math.max(1e-4, t?.height ?? .3) / (2 * r));
	return kt({
		angularHeight: a,
		angularWidth: i,
		baseAngularHeight: typeof t?.baseAngularHeight == "number" ? t.baseAngularHeight : a,
		baseAngularWidth: typeof t?.baseAngularWidth == "number" ? t.baseAngularWidth : i,
		centerDirection: n,
		rotation: typeof t?.rotation == "number" ? t.rotation : 0
	});
}
function jt(e) {
	let t = K(e.centerDirection);
	return {
		x: bt(yt(Math.atan2(t[0], -t[2]))),
		y: yt(Math.asin(_t(t[1], -1, 1)))
	};
}
function Mt(e) {
	let t = vt(e.x), n = vt(_t(e.y, -89.9, gt)), r = Math.cos(n);
	return K([
		Math.sin(t) * r,
		Math.sin(n),
		-Math.cos(t) * r
	]);
}
function Nt(e, t, n) {
	let r = At(e);
	return kt({
		angularHeight: r.angularHeight,
		angularWidth: r.angularWidth,
		baseAngularHeight: r.baseAngularHeight,
		baseAngularWidth: r.baseAngularWidth,
		centerDirection: Mt(t),
		rotation: r.rotation,
		upDirection: n?.upDirection
	});
}
function Pt(e) {
	let t = At(e);
	return {
		x: t.angularWidth / t.baseAngularWidth,
		y: t.angularHeight / t.baseAngularHeight
	};
}
function Ft(e, t) {
	let n = At(e);
	return {
		...n,
		angularHeight: Math.max(1e-4, n.baseAngularHeight * Math.max(1e-4, t.y)),
		angularWidth: Math.max(1e-4, n.baseAngularWidth * Math.max(1e-4, t.x))
	};
}
function It(e) {
	return At(e).rotation;
}
function Lt(e, t) {
	let n = At(e);
	return kt({
		angularHeight: n.angularHeight,
		angularWidth: n.angularWidth,
		baseAngularHeight: n.baseAngularHeight,
		baseAngularWidth: n.baseAngularWidth,
		centerDirection: n.centerDirection,
		rotation: t
	});
}
function Rt(e, t) {
	let n = At(t), r = K(e), i = St(r, n.centerDirection);
	if (i <= 0) return null;
	let a = St(r, n.tangentX) / i, o = St(r, n.tangentY) / i, s = Math.tan(n.angularWidth / 2), c = Math.tan(n.angularHeight / 2);
	return s <= 0 || c <= 0 || a < -s || a > s || o < -c || o > c ? null : {
		u: a / (2 * s) + .5,
		v: .5 - o / (2 * c)
	};
}
//#endregion
//#region src/layer-addons/builtins/moon/params.ts
var zt = 128, Bt = 2048, Vt = 2 * Math.atan(1 / 4), Ht = {
	realistic: 1,
	cartoon: 1
};
function Ut(e = [
	0,
	0,
	-1
]) {
	return {
		placement: kt({
			angularHeight: Vt,
			angularWidth: Vt,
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
		exposure: Ht.realistic,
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
function Wt(e) {
	return {
		...e,
		placement: At(e.placement)
	};
}
function Gt(e) {
	let t = Ut(e?.placement?.centerDirection), n = e ?? {}, r = {
		...t,
		...n
	};
	return Wt({
		placement: At(r.placement),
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
var Kt = { type: "box" };
function qt(e) {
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
function Jt(e) {
	let t = /* @__PURE__ */ new Map(), n = (e) => {
		e.forEach((e) => {
			e.type === "group" ? n(e.children) : t.set(e.id, e);
		});
	};
	return n(e), t;
}
function Yt(e) {
	let t = Jt(e.nodes), n = (e, n) => {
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
		let a = ge(i.type);
		if (!a) return e;
		let o = a.getLightSource?.(i.params) ?? null;
		return o ? {
			...r(e),
			resolvedLightDirection: qt(o.direction)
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
function Xt(e) {
	let t = Jt(e.nodes), n = (e, n) => {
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
		let a = ge(i.type);
		if (!a) return e;
		let o = a.getLightSource?.(i.params) ?? null;
		return o ? {
			...r(e),
			resolvedOccluderAngularRadius: o.angularRadius ?? 0,
			resolvedOccluderDirection: qt(o.direction)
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
function Zt(e) {
	return Qt(Xt(Yt(e)));
}
function Qt(e) {
	let t = Jt(e.nodes), n = (e) => {
		let { resolvedAngularRadius: t, resolvedIntensityScale: n, resolvedSourceDisc: r, ...i } = e;
		return i;
	}, r = (e) => {
		let r = (t) => ({
			...n(e),
			direction: qt(e.direction),
			directionLayerId: t
		});
		if (!e.directionLayerId) return r(null);
		let i = t.get(e.directionLayerId);
		if (!i) return r(null);
		let a = ge(i.type);
		if (!a) return {
			...e,
			direction: qt(e.direction)
		};
		let o = a.getLightSource?.(i.params) ?? null;
		return o ? {
			...n(e),
			direction: qt(o.direction),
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
		params: Gt(e.params)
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
function $t(e) {
	return e.version === 2 ? Zt({
		...e,
		geometry: e.geometry ?? Kt
	}) : Zt({
		composition: e.composition,
		geometry: Kt,
		nodes: e.layers.map((e) => ({ ...e })),
		version: 2
	});
}
//#endregion
//#region src/skybox/geometry.ts
function en(e) {
	return e ?? Kt;
}
function tn(e = Kt) {
	return en(e).type === "sphere" ? new F.SphereGeometry(1, 64, 32) : new F.BoxGeometry(1, 1, 1);
}
function nn(e = 1, t = 25, n = 25) {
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
	return new F.BufferGeometry().setAttribute("position", new F.Float32BufferAttribute(r, 3));
}
function rn(e = Kt) {
	if (en(e).type === "sphere") return nn();
	let t = new F.BoxGeometry(1, 1, 1), n = new F.EdgesGeometry(t);
	return t.dispose(), n;
}
//#endregion
//#region src/layer-addons/shader-codegen.ts
function q(e) {
	return Number.isFinite(e) ? e.toFixed(8) : "0.0";
}
function an(e) {
	return `vec3<f32>(${q(e)})`;
}
function on(e, t, n) {
	return `var ${e}: ${t} = ${n};`;
}
function sn(e, t, n) {
	return `select(${n}, ${t}, ${e})`;
}
function cn() {
	return "effectColor = vec4<f32>(0.0, 0.0, 0.0, 0.0);";
}
//#endregion
//#region src/layer-addons/builtins/clouds/mipped-texture.ts
function ln(e, t, n, r) {
	let i = new G.DataTexture(e, t, n);
	return i.format = G.RedFormat, i.type = G.UnsignedByteType, i.wrapS = r, i.wrapT = r, i.minFilter = G.LinearMipmapLinearFilter, i.magFilter = G.LinearFilter, i.generateMipmaps = !0, i.unpackAlignment = 1, i.needsUpdate = !0, i;
}
//#endregion
//#region src/layer-addons/builtins/clouds/cloud-field.ts
var un = {
	size: 512,
	tiles: 6,
	octaves: 5,
	persistence: .5,
	seed: 11
};
function dn(e, t) {
	return Math.max(1, Math.floor(Math.log2(e / (4 * t))) + 1);
}
function fn(e) {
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
var pn = [
	1,
	-1,
	1,
	-1,
	1,
	-1,
	0,
	0
], mn = [
	1,
	1,
	-1,
	-1,
	0,
	0,
	1,
	-1
], hn = (e) => e * e * e * (e * (e * 6 - 15) + 10), gn = (e, t, n) => e + (t - e) * n;
function _n(e, t, n, r) {
	let i = Math.floor(t), a = Math.floor(n), o = t - i, s = n - a, c = (e) => (e % r + r) % r, l = c(i), u = c(i + 1), d = c(a), f = c(a + 1), p = (t, n, r, i) => {
		let a = e[e[t & 255] + n & 255] & 7;
		return pn[a] * r + mn[a] * i;
	}, m = hn(o), h = hn(s);
	return gn(gn(p(l, d, o, s), p(u, d, o - 1, s), m), gn(p(l, f, o, s - 1), p(u, f, o - 1, s - 1), m), h);
}
function vn(e) {
	let { size: t, tiles: n, persistence: r, seed: i } = e, a = Math.min(e.octaves, dn(t, n)), o = fn(i), s = new Float32Array(t * t), c = Infinity, l = -Infinity, u = 0;
	for (let e = 0; e < t; e += 1) {
		let i = e / t;
		for (let e = 0; e < t; e += 1) {
			let d = e / t, f = n, p = 1, m = 0, h = 0;
			for (let e = 0; e < a; e += 1) m += _n(o, d * f, i * f, f) * p, h += p, f *= 2, p *= r;
			let g = m / h;
			g < c && (c = g), g > l && (l = g), s[u] = g, u += 1;
		}
	}
	let d = l - c || 1, f = new Uint8Array(t * t);
	for (let e = 0; e < s.length; e += 1) f[e] = Math.round((s[e] - c) / d * 255);
	return ln(f, t, t, G.RepeatWrapping);
}
//#endregion
//#region src/layer-addons/builtins/clouds/custom-sky-model.ts
var yn = 512, bn = 256, xn = be(([e]) => R(.75).mul(R(1).add(e.mul(e)))), Sn = be(([e, t]) => {
	let n = e.mul(e);
	return R(1.5).mul(R(1).sub(n).div(R(2).add(n))).mul(R(1).add(t.mul(t))).div(We(z(R(1).add(n).sub(R(2).mul(e).mul(t)), 1e-4), 1.5));
});
function Cn(e) {
	return {
		direction: V(new dt(0, 1, 0)),
		intensity: V(e.intensity),
		tint: V(new rt(e.tint)),
		showDisc: V(+!!e.showDisc),
		angularRadius: V(0)
	};
}
function wn(e) {
	return {
		enabled: V(1),
		altitude: V(e.altitude),
		featureSize: V(e.featureSize),
		speed: V(e.speed),
		morphBlend: V(e.morphBlend),
		morphScale: V(e.morphScale),
		morphSpeed: V(e.morphSpeed),
		coverage: V(e.coverage),
		density: V(e.density),
		phaseG: V(e.phaseG),
		seed: V(e.seed)
	};
}
var Tn = Ze({
	debugColor: "vec3",
	radiance: "vec3",
	transmission: "vec3"
}, "CustomSkySample");
function En(e, t = {}) {
	let n = {
		kr: V(.0025),
		km: V(.001),
		sun: Cn({
			intensity: 20,
			tint: "#ffffff",
			showDisc: !0
		}),
		moon: Cn({
			intensity: .2,
			tint: "#fff2e0",
			showDisc: !0
		}),
		mieDirectionalG: V(-.99),
		wavelength: V(new dt(.65, .57, .475)),
		eyeHeight: V(.001),
		mistDensity: V(.04),
		mistHeight: V(.003),
		samples: V(Pe(5)),
		exposure: V(2),
		up: V(new dt(0, 1, 0)),
		cloudLow: wn({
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
		cloudHigh: wn({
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
		fieldSize: V(512),
		debugLayers: V(0)
	}, r = [n.sun, n.moon], i = 10.25, a = 4 * Math.PI, o = .08, s = 1.9, c = Math.cos(s), l = Math.sin(s), u = Qe(e), d = be(([e]) => {
		let t = R(1).sub(e), n = R(-.00287).add(t.mul(R(.459).add(t.mul(R(3.83).add(t.mul(R(-6.8).add(t.mul(5.25))))))));
		return R(.25).mul(L(Re(n, 12)));
	}), f = V(0), p = r.map((e, t) => {
		let n = new lt(yn, bn, {
			depthBuffer: !1,
			format: ct,
			generateMipmaps: !1,
			magFilter: at,
			minFilter: at,
			stencilBuffer: !1,
			type: it
		});
		return n.texture.wrapS = ut, n.texture.wrapT = nt, n.texture.colorSpace = ot, n.texture.generateMipmaps = !1, n.texture.name = `Cloud atmosphere LUT ${t}`, n;
	}), m = p.map((e) => Qe(e.texture));
	function h(e, t, n, r, i, a, o) {
		let s = r.div(R(a)), c = s.mul(4), l = e.mul(s), u = n.add(l.mul(.5)).toVar();
		Se({
			start: Pe(0),
			end: a
		}, () => {
			let n = z(Ie(u), 1e-4), r = L(R(16).mul(R(10).sub(n))), a = d(I(e, u).div(n));
			for (let e of o) {
				let o = () => {
					let o = I(e.dir, u).div(n), s = i.add(r.mul(d(o).sub(a))), l = L(t.mul(z(s, 0)).negate());
					e.frontColor.addAssign(l.mul(r.mul(c)));
				};
				e.gate ? xe(e.gate, o) : o();
			}
			u.addAssign(l);
		});
	}
	function g(e) {
		return H(Ne(Te(e.x, e.z.negate()).div(2 * Math.PI).add(.5)), we(ke(e.y, 0, 1)).mul(2 / Math.PI));
	}
	function _(e, t) {
		let o = {
			kr: V(0),
			km: V(0),
			eyeHeight: V(0),
			samples: V(Pe(1)),
			wavelength: V(new dt(1, 1, 1)),
			up: V(new dt(0, 1, 0)),
			lightDir: V(new dt(0, 1, 0))
		}, s = be(() => {
			let e = He.xy.mul(.5).add(.5), n = t ? B(1, e.y) : e.y, r = e.x.sub(.5).mul(2 * Math.PI), s = n.mul(Math.PI / 2), c = Ae(s), l = U(c.mul(Je(r)), Je(s), c.mul(Ae(r)).negate()), u = U(1).div(We(o.wavelength, U(4))).mul(o.kr.mul(a)).add(o.km.mul(a)), f = R(10).add(o.eyeHeight), p = o.up.mul(f), m = R(2).mul(I(p, l)), g = I(p, p).sub(i * i), _ = R(.5).mul(m.negate().add(Xe(z(m.mul(m).sub(g.mul(4)), 0)))), v = L(R(16).mul(R(10).sub(f))), y = I(l, p).div(f), b = v.mul(d(y)), x = U(0).toVar();
			return h(l, u, p, _, b, o.samples, [{
				dir: Ve(o.lightDir),
				gate: null,
				frontColor: x
			}]), tt(x, 1);
		})();
		function c() {
			o.kr.value = n.kr.value, o.km.value = n.km.value, o.eyeHeight.value = n.eyeHeight.value, o.samples.value = n.samples.value, o.wavelength.value.copy(n.wavelength.value), o.up.value.copy(n.up.value), o.lightDir.value.copy(r[e].direction.value);
		}
		return {
			colorNode: s,
			sync: c
		};
	}
	let v = be(() => {
		let e = Be;
		return e.z.assign(e.w), e;
	})(), y = be(() => {
		let e = U(1).div(We(n.wavelength, U(4))), p = e.mul(n.kr.mul(a)).add(n.km.mul(a)), _ = U(0).toVar();
		_.assign(Ve(t.direction ?? Ue.sub(Ee)));
		let v = t.time ?? et, y = R(10).add(n.eyeHeight), b = n.up.mul(y), x = U(_.x, z(_.y, 0), _.z), S = U(0).toVar();
		S.assign(x.div(z(Ie(x), 1e-4)));
		let C = R(2).mul(I(b, S)), w = I(b, b).sub(i * i), ee = R(.5).mul(C.negate().add(Xe(z(C.mul(C).sub(w.mul(4)), 0)))), T = L(R(16).mul(R(10).sub(y))), E = I(S, b).div(y), D = T.mul(d(E));
		function O(e) {
			let t = Ve(e.direction), r = e.tint.mul(e.intensity), i = I(_, t), a = i.negate(), o = e.angularRadius, s = Ae(z(Ce(ke(i, -1, 1)).sub(o), 0)), c = qe(o.greaterThan(0), s, i), l = c.negate(), u = I(t, n.up), f = R(1).div(t.y.abs().add(.15)), m = H(t.x, t.z).mul(f), h = f, g = L(p.mul(T.mul(d(u))).negate()), v = z(z(g.r, g.g), g.b);
			return {
				light: e,
				dir: t,
				irradiance: r,
				cosTheta: i,
				phaseCos: a,
				cosThetaEff: c,
				phaseCosEff: l,
				cosZenith: u,
				slope: m,
				pathLength: h,
				groundTransmit: g,
				relevant: e.intensity.mul(v).greaterThan(1e-4),
				atmosphereRelevant: e.intensity.greaterThan(1e-6),
				frontColor: U(0).toVar()
			};
		}
		let k = r.map(O);
		xe(f.greaterThan(.5), () => {
			let e = g(S);
			k.forEach((t, n) => {
				xe(t.atmosphereRelevant, () => {
					t.frontColor.assign(m[n].sample(e).level(0).rgb);
				});
			});
		}).Else(() => {
			h(S, p, b, ee, D, n.samples, k.map((e) => ({
				dir: e.dir,
				gate: e.light.intensity.greaterThan(1e-6),
				frontColor: e.frontColor
			})));
		});
		let A = U(0).toVar(), te = U(0).toVar();
		for (let t of k) xe(t.atmosphereRelevant, () => {
			let r = t.frontColor.mul(e.mul(n.kr)).mul(t.irradiance), i = t.frontColor.mul(n.km).mul(t.irradiance), a = xn(t.phaseCos).mul(r);
			te.addAssign(a), A.addAssign(a.add(Sn(n.mieDirectionalG, t.phaseCosEff).mul(i)));
		});
		let ne = L(p.mul(T.mul(d(I(_, b).div(y)))).negate()), j = k.reduce((e, t) => e.add(t.irradiance.mul(Ye(.9999566769464484, .9999766769464484, t.cosTheta).mul(t.light.showDisc))), U(0)).mul(ne).mul(Ye(R(-.0093), R(0), _.y));
		function re(e, t, n, r, i) {
			let a = u.sample(e).level(n).r, o = u.sample(t).level(r).r;
			return {
				a,
				b: o,
				level: ze(a, o, i.blend).mul(i.norm).add(i.bias)
			};
		}
		function ie(e, t, n, r, i, a, o) {
			let { a: s, b: c, level: l } = re(e, t, n, r, a), d = H(s.sub(.5), c.sub(.5)).mul(1), f = u.sample(e.mul(5).add(.37).add(d)).level(i).r, p = z(l.sub(B(1, o.coverage)), 0), m = o.density.mul(10), h = L(p.mul(m).negate());
			return z(p.sub(f.mul(.12).mul(h)), 0).mul(m);
		}
		function ae(e, t, n, r, i, a) {
			let { level: o } = re(e, t, n.add(2), r.add(2), i);
			return z(o.sub(B(1, a)), 0);
		}
		function M(e) {
			return Le(z(z(Ie(je(e)), Ie(Me(e))).mul(n.fieldSize), 1e-6));
		}
		function oe(e) {
			let t = z(R(10).add(e), y.add(1e-4)), n = R(2).mul(I(b, _)), r = I(b, b).sub(t.mul(t)), i = R(.5).mul(n.negate().add(Xe(z(n.mul(n).sub(r.mul(4)), 0))));
			return {
				worldXZ: b.add(_.mul(i)).xz,
				t: i,
				shellRadius: t
			};
		}
		function se(e, t, n, r, i) {
			let a = Ae(t), o = Je(t);
			return H(e.x.mul(a).sub(e.y.mul(o)), e.x.mul(o).add(e.y.mul(a))).add(v.mul(n)).div(r).add(i);
		}
		function ce(e, t) {
			return {
				uvA: se(e, t.seed, t.speed, t.featureSize, t.seed),
				uvB: se(e, t.seed.add(s), t.morphSpeed, t.featureSize.mul(t.morphScale), t.seed.add(17.31))
			};
		}
		function N(e) {
			let { worldXZ: t, t: n, shellRadius: r } = oe(e.altitude), { uvA: i, uvB: a } = ce(t, e), o = e.morphBlend, s = R(1).div(Xe(B(1, o).mul(B(1, o)).add(o.mul(o)))), c = {
				blend: o,
				norm: s,
				bias: R(.5).mul(B(1, s))
			}, l = L(R(16).mul(R(10).sub(r))), u = I(b, _).add(n).div(r), f = z(D.sub(l.mul(d(u))), 0), m = L(p.mul(f).negate()), h = M(i), g = M(a);
			return {
				worldXZ: t,
				uvA: i,
				uvB: a,
				lodA: z(h, 0),
				lodB: z(g, 0),
				lodDetail: z(h.add(Math.log2(7)), 0),
				morph: c,
				shellDensity: l,
				airTransmit: m
			};
		}
		function le(e, t, n, r) {
			let { worldXZ: i, uvA: a, uvB: s, lodA: u, lodB: f, lodDetail: m, morph: h, shellDensity: g, airTransmit: _ } = t, v = ie(a, s, u, f, m, h, e), y = B(1, L(v.negate())).toVar(), b = y.mul(B(2, y)), x = n.altitude.sub(e.altitude), S = z(x, 0), C = Ye(R(0), R(.01), x).mul(n.enabled), w = u.add(Le(e.featureSize.div(n.featureSize))), ee = w.sub(Le(n.morphScale)), T = U(0).toVar();
			for (let t of k) xe(t.relevant, () => {
				let m = t.slope.div(e.featureSize).mul(o), _ = H(t.slope.x.mul(c).sub(t.slope.y.mul(l)), t.slope.x.mul(l).add(t.slope.y.mul(c))).div(e.featureSize.mul(e.morphScale)).mul(o), v = H(a).toVar(), y = H(s).toVar(), x = R(0).toVar();
				Se(4, () => {
					v.addAssign(m), y.addAssign(_), x.addAssign(ae(v, y, u, f, h, e.coverage));
				});
				let E = x.mul(1 / 4).mul(e.density).mul(10).mul(t.pathLength).toVar(), D = ce(i.add(t.slope.mul(S)), n);
				E.addAssign(ae(D.uvA, D.uvB, w, ee, r.morph, n.coverage).mul(n.density).mul(10).mul(.2).mul(t.pathLength).mul(C));
				let O = t.irradiance.mul(L(p.mul(g.mul(d(t.cosZenith))).negate())), k = R(0);
				for (let n = 0; n < 3; n += 1) k = k.add(R(.6 ** n).mul(Sn(e.phaseG.mul(.75 ** n), t.cosThetaEff)).mul(L(E.mul(.5 ** n).negate())));
				let A = Ye(e.phaseG.sub(.3), Re(e.phaseG.add(.2), .98), t.cosThetaEff);
				T.addAssign(O.mul(.06).mul(k).mul(ze(b, R(1), A)));
			});
			let E = te.mul(.9).mul(L(v.mul(.25).negate()));
			return {
				color: T.add(E).mul(_).add(te.mul(B(1, _))),
				alpha: y
			};
		}
		let ue = N(n.cloudLow), de = N(n.cloudHigh), fe = R(0).toVar(), pe = R(0).toVar(), me = U(0).toVar(), he = U(0).toVar();
		xe(_.y.greaterThan(0).and(n.cloudHigh.enabled.greaterThan(0)).and(n.cloudHigh.coverage.greaterThan(0)), () => {
			let e = le(n.cloudHigh, de, n.cloudLow, ue);
			pe.assign(e.alpha), he.assign(e.color);
		}), xe(_.y.greaterThan(0).and(n.cloudLow.enabled.greaterThan(0)).and(n.cloudLow.coverage.greaterThan(0)), () => {
			let e = le(n.cloudLow, ue, n.cloudHigh, de);
			fe.assign(e.alpha), me.assign(e.color);
		});
		let P = n.cloudHigh.altitude.greaterThanEqual(n.cloudLow.altitude), ge = qe(P, he, me), _e = qe(P, pe, fe), ve = qe(P, me, he), F = qe(P, fe, pe);
		A.assign(ze(A, ge, _e)), A.assign(ze(A, ve, F)), A.addAssign(j.mul(B(1, _e)).mul(B(1, F)));
		let ye = L(n.mistDensity.mul(L(n.eyeHeight.div(n.mistHeight).negate())).div(z(_.y, .015)).negate()), be = k.reduce((e, t) => e.add(t.irradiance.mul(t.groundTransmit).mul(R(.05).add(Sn(R(-.5), t.phaseCosEff).mul(.02)))), U(0));
		A.assign(A.mul(ye).add(be.mul(B(1, ye))));
		let we = U(fe, pe, fe.mul(pe)), Te = B(1, _e).mul(B(1, F));
		return Tn(we, A, ne.mul(Te).mul(ye));
	})(), b = be(() => {
		let e = y;
		return tt(ze(B(1, L(e.get("radiance").mul(n.exposure).negate())), e.get("debugColor"), n.debugLayers), 1);
	})();
	function x(e) {
		u.value = e;
	}
	function S(e) {
		f.value = +!!e;
	}
	function C() {
		f.value = 0, p.forEach((e) => e.dispose());
	}
	function w() {
		let e = n.wavelength.value, t = n.up.value, i = [
			n.kr.value,
			n.km.value,
			n.eyeHeight.value,
			n.samples.value,
			e.x,
			e.y,
			e.z,
			t.x,
			t.y,
			t.z
		];
		for (let e of r) {
			let t = e.direction.value;
			i.push(t.x, t.y, t.z);
		}
		return i.join(",");
	}
	return {
		colorNode: b,
		sampleNode: y,
		uniforms: n,
		setFieldTexture: x,
		vertexNode: v,
		atmosphere: {
			createLutBake: _,
			dispose: C,
			getLutKey: w,
			getUseLut: () => f.value,
			lightCount: r.length,
			setUseLut: S,
			targets: p
		}
	};
}
//#endregion
//#region src/layer-addons/builtins/clouds.ts
function Dn(e, t) {
	let n = F.MathUtils.degToRad(90 - e), r = F.MathUtils.degToRad(t), i = new F.Vector3().setFromSphericalCoords(1, n, r);
	return [
		i.x,
		i.y,
		i.z
	];
}
var On = {
	direction: Dn(18, 180),
	directionLayerId: null,
	disc: !0,
	intensity: 20,
	tint: "#ffffff"
}, kn = {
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
	field: un,
	km: .001,
	kr: .0025,
	mieDirectionalG: -.99,
	mistDensity: .04,
	mistHeight: .003,
	moon: {
		direction: Dn(-30, 0),
		directionLayerId: null,
		disc: !0,
		intensity: .2,
		tint: "#fff2e0"
	},
	motionMode: "static",
	samples: 5,
	sun: On,
	time: 0
}, An = {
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
	field: un,
	km: .0104,
	kr: 7e-4,
	mieDirectionalG: -.956,
	mistDensity: .12,
	mistHeight: .004,
	moon: {
		direction: Dn(11.1, 180),
		directionLayerId: null,
		disc: !1,
		intensity: 1.1,
		tint: "#bbdafb"
	},
	motionMode: "static",
	samples: 9,
	sun: {
		direction: Dn(-12.8, 180),
		directionLayerId: null,
		disc: !1,
		intensity: 0,
		tint: "#ffffff"
	},
	time: 0
};
function jn(e) {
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
function Mn() {
	return jn(kn);
}
function Nn(e) {
	return [
		e.size,
		e.tiles,
		e.octaves,
		e.persistence,
		e.seed
	].join(":");
}
function Pn(e) {
	return {
		octaves: e.octaves,
		persistence: e.persistence,
		seed: e.seed,
		size: e.size,
		tiles: e.tiles
	};
}
function Fn(e, t) {
	let n = /* @__PURE__ */ new Set(), r = !1, i = (e) => {
		e.forEach((e) => {
			if (e.type === "group") {
				i(e.children);
				return;
			}
			if (e.type !== "clouds") return;
			n.add(e.id);
			let a = Nn(e.params.field), o = t.get(e.id);
			if (o?.userData.cloudFieldKey === a || !e.enabled) return;
			let s = vn(Pn(e.params.field));
			s.name = `Cloud field ${e.id}`, s.userData.cloudFieldKey = a, t.set(e.id, s), o?.dispose(), r = !0;
		});
	};
	return i(e.nodes), Array.from(t.entries()).forEach(([e, i]) => {
		n.has(e) || (i.dispose(), t.delete(e), r = !0);
	}), r;
}
function In(e) {
	e.forEach((e) => e.dispose()), e.clear();
}
function Ln(e, t) {
	e?.sampleData.forEach((e, n) => {
		let r = t.get(n);
		r && e.model.setFieldTexture(r);
	});
}
function Rn(e, t) {
	t.direction.value.set(...e.direction).normalize(), t.intensity.value = e.intensity * (e.resolvedIntensityScale ?? 1), t.tint.value.set(e.tint), t.showDisc.value = e.disc && !e.resolvedSourceDisc ? 1 : 0, t.angularRadius.value = e.resolvedAngularRadius ?? 0;
}
function zn(e, t) {
	t.enabled.value = +!!e.enabled, t.altitude.value = e.altitude, t.featureSize.value = e.featureSize, t.speed.value = e.speed, t.morphBlend.value = e.morphBlend, t.morphScale.value = e.morphScale, t.morphSpeed.value = e.morphSpeed, t.coverage.value = e.coverage, t.density.value = e.density, t.phaseG.value = e.phaseG;
}
function Bn(e, t) {
	e.uniforms.kr.value = t.kr, e.uniforms.km.value = t.km, e.uniforms.mieDirectionalG.value = t.mieDirectionalG, e.uniforms.samples.value = Math.round(t.samples), e.uniforms.eyeHeight.value = t.eyeHeight, e.uniforms.mistDensity.value = t.mistDensity, e.uniforms.mistHeight.value = t.mistHeight, e.uniforms.exposure.value = t.exposure, e.uniforms.fieldSize.value = t.field.size, e.uniforms.debugLayers.value = +!!t.debugLayers, Rn(t.sun, e.uniforms.sun), Rn(t.moon, e.uniforms.moon), zn(t.cloudLow, e.uniforms.cloudLow), zn(t.cloudHigh, e.uniforms.cloudHigh);
}
function Vn(e) {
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
function Hn(e) {
	return e.map((e) => ({
		layerId: e.layer.id,
		model: null,
		motionMode: e.layer.params.motionMode,
		time: null
	}));
}
function Un({ bindings: e, direction: t, resourceTextures: n, uniforms: r }) {
	let i = /* @__PURE__ */ new Map(), a = {}, o = {};
	return e.forEach((e, s) => {
		let c = e.layer.params, l = n.get(e.layer.id);
		if (!l) return;
		let u = V(c.time), d = En(l, {
			direction: t,
			time: u
		});
		Bn(d, c), r[s].model = d, r[s].time = u;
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
function Wn(e, t) {
	let n = e.find((e) => e.layerId === t.id);
	n?.model && (Bn(n.model, t.params), n.motionMode = t.params.motionMode, t.params.motionMode === "static" && n.time && (n.time.value = t.params.time));
}
function Gn(e, t) {
	e.forEach((e) => {
		e.time && e.motionMode === "dynamic" && (e.time.value = t);
	});
}
function Kn(e) {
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
var qn = {
	collect: Vn,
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
		return r ? Kn(r) : cn();
	},
	createSampleNodes: Un,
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
	createUniforms: Hn,
	getTopologyKey: () => ({}),
	type: "clouds",
	updateTime: Gn,
	updateUniforms: Wn
};
P({
	type: "clouds",
	updateLive: (e, t) => e.applyLayerParams(t),
	wgsl: qn,
	getTopologyKey: (e) => qn.getTopologyKey(e),
	consumesLightSources: !0,
	isAnimated: (e) => e.params.motionMode === "dynamic"
});
//#endregion
//#region src/skybox/stops.ts
function Jn(e) {
	return [...e.stops].map((e) => ({
		color: e.color,
		midpoint: N((e.midpoint ?? 50) / 100, .01, .99),
		opacity: N(e.opacity / 100),
		t: N(e.location / 100)
	})).sort((e, t) => e.t - t.t);
}
function Yn(e) {
	let [t, n, r] = _e(e.color);
	return new F.Vector4(t, n, r, e.opacity);
}
//#endregion
//#region src/layer-addons/builtins/gradient.ts
function Xn(e) {
	let t = e * Math.PI / 180;
	return [
		Math.sin(t),
		Math.cos(t),
		0
	];
}
function Zn(e, t) {
	let n = Xn(t.rotation), r = e[0] * n[0] + e[1] * n[1] + e[2] * n[2];
	return re(ce(t.stops), r * .5 + .5);
}
function Qn(e) {
	let t = e * Math.PI / 180;
	return new F.Vector3(Math.sin(t), Math.cos(t), 0).normalize();
}
function $n(e) {
	return e.map((e) => {
		let t = Jn(e.layer.params);
		return {
			axis: V(Qn(e.layer.params.rotation)),
			layerId: e.layer.id,
			stops: Array.from({ length: e.stopCount }, (e, n) => {
				let r = t[n] ?? {
					color: "#000000",
					midpoint: .5,
					opacity: 0,
					t: 0
				};
				return {
					color: V(Yn(r)),
					midpoint: V(r.midpoint),
					t: V(r.t)
				};
			})
		};
	});
}
function er(e, t) {
	let n = e.find((e) => e.layerId === t.id);
	if (!n) return;
	let r = Jn(t.params);
	n.axis.value.copy(Qn(t.params.rotation)), n.stops.forEach((e, t) => {
		let n = r[t] ?? {
			color: "#000000",
			midpoint: .5,
			opacity: 0,
			t: 0
		};
		e.color.value.copy(Yn(n)), e.midpoint.value = n.midpoint, e.t.value = n.t;
	});
}
function tr(e) {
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
function nr(e) {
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
var rr = {
	collect: tr,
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
		return r ? nr(r) : cn();
	},
	createSampleParameters: (e, t) => Object.fromEntries(e.flatMap((e) => {
		let n = t[e.index];
		return [[`${e.parameterPrefix}Axis`, n.axis], ...Array.from({ length: e.stopCount }, (t, r) => [
			[`${e.parameterPrefix}StopColor${r}`, n.stops[r].color],
			[`${e.parameterPrefix}StopMidpoint${r}`, n.stops[r].midpoint],
			[`${e.parameterPrefix}StopT${r}`, n.stops[r].t]
		]).flat()];
	})),
	createUniforms: $n,
	getTopologyKey: (e) => ({
		mode: e.params.mode,
		stopCount: e.params.stops.length
	}),
	type: "gradient",
	updateUniforms: er
};
P({
	type: "gradient",
	sampleCpu: (e, t) => Zn(e, t),
	updateLive: (e, t) => e.applyLayerParams(t),
	wgsl: rr,
	getTopologyKey: (e) => rr.getTopologyKey(e)
});
//#endregion
//#region src/skybox/colors.ts
function ir(e) {
	let [t, n, r] = _e(e);
	return new F.Vector3(t, n, r);
}
//#endregion
//#region src/layer-addons/builtins/field-gradient.ts
function ar(e, t) {
	if (t.anchors.length === 0) return [
		0,
		0,
		0,
		0
	];
	let n = k(e, N(t.amplitude, 0, .6), Math.max(1e-4, t.frequency)), r = 0, i = 0, a = 0, o = 0;
	return t.anchors.forEach((e) => {
		let s = l(n, w(e.x, e.y)), c = t.mode === "gaussian" ? Math.exp(-(s * s) / (2 * (.46 / t.power) ** 2)) : 1 / (s + 5e-4) ** t.power, u = _e(e.color);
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
function or(e) {
	return +(e === "gaussian");
}
function sr(e, t) {
	let n = (N(e) - .5) * Math.PI * 2, r = (.5 - N(t)) * Math.PI, i = Math.cos(r);
	return new F.Vector3(i * Math.cos(n), Math.sin(r), i * Math.sin(n)).normalize();
}
function cr(e) {
	return e.map((e) => ({
		amplitude: V(N(e.layer.params.amplitude, 0, .6)),
		anchors: Array.from({ length: e.anchorCount }, (t, n) => {
			let r = e.layer.params.anchors[n] ?? {
				color: "#000000",
				x: .5,
				y: .5
			};
			return {
				color: V(ir(r.color)),
				direction: V(sr(r.x, r.y))
			};
		}),
		frequency: V(Math.max(1e-4, e.layer.params.frequency)),
		layerId: e.layer.id,
		mode: V(or(e.layer.params.mode)),
		power: V(Math.max(1e-4, e.layer.params.power))
	}));
}
function lr(e, t) {
	let n = e.find((e) => e.layerId === t.id);
	n && (n.amplitude.value = N(t.params.amplitude, 0, .6), n.frequency.value = Math.max(1e-4, t.params.frequency), n.mode.value = or(t.params.mode), n.power.value = Math.max(1e-4, t.params.power), n.anchors.forEach((e, n) => {
		let r = t.params.anchors[n] ?? {
			color: "#000000",
			x: .5,
			y: .5
		};
		e.color.value.copy(ir(r.color)), e.direction.value.copy(sr(r.x, r.y));
	}));
}
function ur(e) {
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
function dr(e) {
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
    ${on("fieldDirection", "vec3<f32>", "direction")}
    let warpScale = warpAmplitude;
    if (warpScale > 0.0) {
      let warpX = sin((direction.y * warpFrequency + 0.23) * ${q(Math.PI * 2)}) * cos((direction.z * warpFrequency + 0.41) * ${q(Math.PI * 2)});
      let warpY = cos((direction.z * warpFrequency + 0.17) * ${q(Math.PI * 2)}) * sin((direction.x * warpFrequency + 0.37) * ${q(Math.PI * 2)});
      let warpZ = sin((direction.x * warpFrequency - 0.31) * ${q(Math.PI * 2)}) * cos((direction.y * warpFrequency + 0.29) * ${q(Math.PI * 2)});
      fieldDirection = normalize(direction + vec3<f32>(warpX, warpY, warpZ) * warpScale);
    }
    ${on("weightedColor", "vec3<f32>", "vec3<f32>(0.0)")}
    ${on("weightSum", "f32", "0.0")}
    ${t}
    if (weightSum > 0.0) {
      effectColor = vec4<f32>(weightedColor / weightSum, 1.0);
    } else {
      effectColor = vec4<f32>(0.0, 0.0, 0.0, 0.0);
    }
  }`;
}
var fr = {
	collect: ur,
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
		return r ? dr(r) : cn();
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
	createUniforms: cr,
	getTopologyKey: (e) => ({ anchorCount: e.params.anchors.length }),
	type: "field-gradient",
	updateUniforms: lr
};
P({
	type: "field-gradient",
	sampleCpu: (e, t) => ar(e, t),
	updateLive: (e, t) => e.applyLayerParams(t),
	wgsl: fr,
	getTopologyKey: (e) => fr.getTopologyKey(e)
});
//#endregion
//#region src/skybox/empty-texture.ts
var pr = new F.DataTexture(new Uint8Array([
	0,
	0,
	0,
	0
]), 1, 1, F.RGBAFormat);
pr.colorSpace = F.SRGBColorSpace, pr.needsUpdate = !0;
//#endregion
//#region src/skybox/overlay.ts
var mr = .18, hr = .75, gr = 1.75, _r = 1e-4, vr = .01;
//#endregion
//#region src/layer-addons/builtins/image.ts
function yr(e, t) {
	let n = t.placement;
	if (!n || !t.pixels || t.width <= 0 || t.height <= 0) return [
		0,
		0,
		0,
		0
	];
	let r = Rt(e, n);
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
	return A(A(T(t, c, l), T(t, u, l), f), A(T(t, c, d), T(t, u, d), f), p);
}
function br(e) {
	if (!e) return {
		centerDirection: new F.Vector3(0, 0, -1),
		halfSize: new F.Vector2(0, 0),
		tangentX: new F.Vector3(1, 0, 0),
		tangentY: new F.Vector3(0, 1, 0)
	};
	let t = At(e);
	return {
		centerDirection: new F.Vector3(...t.centerDirection),
		halfSize: new F.Vector2(Math.max(0, Math.tan(t.angularWidth / 2)), Math.max(0, Math.tan(t.angularHeight / 2))),
		tangentX: new F.Vector3(...t.tangentX),
		tangentY: new F.Vector3(...t.tangentY)
	};
}
function xr(e) {
	return e.map((e) => {
		let t = br(e.layer.params.placement);
		return {
			centerDirection: V(t.centerDirection),
			halfSize: V(t.halfSize),
			layerId: e.layer.id,
			tangentX: V(t.tangentX),
			tangentY: V(t.tangentY)
		};
	});
}
function Sr(e, t, n) {
	let r = e.find((e) => e.layerId === t);
	if (!r) return;
	let i = br(n);
	r.centerDirection.value.copy(i.centerDirection), r.tangentX.value.copy(i.tangentX), r.tangentY.value.copy(i.tangentY), r.halfSize.value.copy(i.halfSize);
}
function Cr(e, t) {
	e.userData.applyImageLayerPlacement = t;
}
function wr(e) {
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
function Tr(e, t) {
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
      let imageEdgeWidth = clamp(fwidth(imageEdgeDistance), 0.000001, ${q(vr)});
      let imageHardInside = step(${q(_r)}, imageDenom) *
        step(0.0, ${t.halfSize}.x) *
        step(0.0, ${t.halfSize}.y);
      let imageNearRect = step(-imageEdgeWidth, imageEdgeDistance);
      let imageValid = imageHardInside *
        imageNearRect *
        smoothstep(-imageEdgeWidth, imageEdgeWidth, imageEdgeDistance);
      return vec4<f32>(imageU, imageV, imageValid, 0.0);
    `;
}
function Er(e) {
	return W(`
    fn skyboxStudioImageSampleInfo${e.index}(
      direction: vec3<f32>,
      imageCenterDirection: vec3<f32>,
      imageTangentX: vec3<f32>,
      imageTangentY: vec3<f32>,
      imageHalfSize: vec2<f32>
    ) -> vec4<f32> {
      ${Tr(e, {
		centerDirection: "imageCenterDirection",
		halfSize: "imageHalfSize",
		tangentX: "imageTangentX",
		tangentY: "imageTangentY"
	})}
    }
  `);
}
var Dr = W("\n  fn skyboxStudioApplyImageMask(color: vec4<f32>, valid: f32) -> vec4<f32> {\n    return vec4<f32>(color.rgb, color.a * valid);\n  }\n");
function Or(e, t) {
	return e.get(t.id) ?? pr;
}
function kr(e, t) {
	e.forEach((e, n) => {
		e.textureNode.value = t.get(n) ?? pr;
	});
}
function Ar(e, t, n, r) {
	let i = /* @__PURE__ */ new Map();
	return {
		sampleData: i,
		sampleNodes: Object.fromEntries(e.map((e) => {
			let a = r[e.index], o = Er(e)({
				direction: t,
				imageCenterDirection: a.centerDirection,
				imageHalfSize: a.halfSize,
				imageTangentX: a.tangentX,
				imageTangentY: a.tangentY
			}), s = H(o.x, o.y), c = Qe(Or(n, e.layer), s).setName(`imageTexture${e.index}`);
			c.getUniformHash = () => `skybox-image-texture:${e.layer.id}`;
			let l = Dr({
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
var jr = {
	collect: wr,
	createParameterDeclarations: (e) => e.map((e) => `,
      ${e.parameterName}: vec4<f32>`).join(""),
	createSampleExpression: (e, t, n) => {
		let r = n.bindingsByLayerId.get(e.id);
		return r ? `effectColor = ${r.parameterName};` : cn();
	},
	createSampleNodes: ({ bindings: e, direction: t, imageTextures: n, uniforms: r }) => {
		let i = Ar(e, t, n, r);
		return {
			editorProjectionByLayerId: new Map(Array.from(i.sampleData.entries()).map(([e, t]) => [e, {
				uv: H(t.sampleInfo.x, t.sampleInfo.y),
				valid: t.sampleInfo.z
			}])),
			sampleData: i.sampleData,
			sampleNodesByLayerId: Object.fromEntries(e.map((e) => [e.layer.id, i.sampleNodes[e.parameterName]])),
			sampleNodesByParameterName: i.sampleNodes,
			textureSlots: Object.fromEntries(Array.from(i.sampleData.entries()).map(([e, t]) => [e, t.textureNode]))
		};
	},
	createSampleParameters: (e, t, n) => n?.sampleNodesByParameterName ?? {},
	createUniforms: xr,
	getTopologyKey: (e) => ({
		hasPlacement: !!e.params.placement,
		hasSrc: !!e.params.src,
		height: e.params.height,
		width: e.params.width
	}),
	type: "image",
	updateUniforms: (e, t) => Sr(e, t.id, t.params.placement)
};
P({
	type: "image",
	sampleCpu: (e, t) => yr(e, t),
	updateLive: (e, t) => e.applyImagePlacement(t.id, t.params.placement),
	wgsl: jr,
	wgslEditorOverlay: !0,
	getTopologyKey: (e) => jr.getTopologyKey(e),
	getLightSource: (e) => {
		let t = e.placement;
		return t ? { direction: [...t.centerDirection] } : null;
	}
});
//#endregion
//#region src/layer-addons/builtins/moon/disc.ts
var Mr = .94;
//#endregion
//#region src/layer-addons/builtins/moon/light-source.ts
function Nr(e) {
	let t = 180 / Math.PI * Math.min(Math.max(e, 0), Math.PI);
	return 10 ** (-.4 * (.026 * t + 4e-9 * t ** 4));
}
function Pr(e) {
	return Math.min(Math.abs(e - .5) * 2 * Math.PI, Math.PI);
}
function Fr(e) {
	let t = e.resolvedLightDirection;
	if (!e.lightLayerId || !t) return null;
	let n = At(e.placement), r = n.centerDirection, i = t[0] * n.tangentX[0] + t[1] * n.tangentX[1] + t[2] * n.tangentX[2], a = t[0] * n.tangentY[0] + t[1] * n.tangentY[1] + t[2] * n.tangentY[2], o = -(t[0] * r[0] + t[1] * r[1] + t[2] * r[2]), s = Math.hypot(i, a, o);
	return s > 1e-6 ? [
		i / s,
		a / s,
		o / s
	] : null;
}
var Ir = Math.tan(Vt / 2), Lr = 16;
function Rr(e) {
	let t = At(e.placement), n = Math.tan(Math.min(t.angularWidth, Math.PI * .9) / 2) * Math.tan(Math.min(t.angularHeight, Math.PI * .9) / 2) / (Ir * Ir), r = Fr(e), i = Nr(r ? Math.acos(Math.min(Math.max(r[2], -1), 1)) : Pr(e.phase)) * n * Math.max(e.exposure, 0);
	return {
		direction: [...t.centerDirection],
		intensityScale: Number.isFinite(i) ? Math.min(Math.max(i, 0), 16) : 1,
		angularRadius: .5 * Mr * Math.min(t.angularWidth, t.angularHeight),
		rendersOwnDisc: !0
	};
}
//#endregion
//#region src/layer-addons/builtins/moon.ts
function zr(e) {
	let t = At(e);
	return {
		centerDirection: new F.Vector3(...t.centerDirection),
		halfSize: new F.Vector2(Math.max(0, Math.tan(t.angularWidth / 2)), Math.max(0, Math.tan(t.angularHeight / 2))),
		tangentX: new F.Vector3(...t.tangentX),
		tangentY: new F.Vector3(...t.tangentY)
	};
}
function Br(e) {
	return e.map((e) => {
		let t = zr(e.layer.params.placement);
		return {
			centerDirection: V(t.centerDirection),
			halfSize: V(t.halfSize),
			layerId: e.layer.id,
			tangentX: V(t.tangentX),
			tangentY: V(t.tangentY)
		};
	});
}
function Vr(e, t, n) {
	let r = e.find((e) => e.layerId === t);
	if (!r) return;
	let i = zr(n);
	r.centerDirection.value.copy(i.centerDirection), r.halfSize.value.copy(i.halfSize), r.tangentX.value.copy(i.tangentX), r.tangentY.value.copy(i.tangentY);
}
function Hr(e) {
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
var Ur = W(`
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
`), Wr = W("\n  fn skyboxStudioApplyMoonMask(color: vec4<f32>, valid: f32) -> vec4<f32> {\n    return vec4<f32>(color.rgb, color.a * valid);\n  }\n");
function Gr(e, t) {
	e?.sampleData.forEach((e, n) => {
		e.textureNode.value = t.get(n) ?? pr;
	});
}
P({
	type: "moon",
	getTopologyKey: () => ({}),
	updateLive: (e, t) => {
		e.applyLayerParams(t), e.scheduleResourceBake(t.id, t.params);
	},
	wgsl: {
		collect: Hr,
		createParameterDeclarations: (e) => e.map((e) => `,\n      ${e.parameterName}: vec4<f32>`).join(""),
		createSampleExpression: (e, t, n) => {
			let r = n.bindingsByLayerId.get(e.id);
			return r ? `effectColor = ${r.parameterName};` : cn();
		},
		createSampleNodes: ({ bindings: e, direction: t, resourceTextures: n, uniforms: r }) => {
			let i = /* @__PURE__ */ new Map(), a = Object.fromEntries(e.map((e) => {
				let a = r[e.index], o = Ur({
					centerDirection: a.centerDirection,
					direction: t,
					halfSize: a.halfSize,
					tangentX: a.tangentX,
					tangentY: a.tangentY
				}), s = Qe(n.get(e.layer.id) ?? pr, H(o.x, o.y)).setName(`moonTexture${e.index}`);
				s.getUniformHash = () => `skybox-moon-texture:${e.layer.id}`;
				let c = Wr({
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
					uv: H(t.sampleInfo.x, t.sampleInfo.y),
					valid: t.sampleInfo.z
				}])),
				sampleData: i,
				sampleNodesByParameterName: a,
				textureSlots: Object.fromEntries(Array.from(i.entries()).map(([e, t]) => [e, t.textureNode]))
			};
		},
		createSampleParameters: (e, t, n) => n?.sampleNodesByParameterName ?? {},
		createUniforms: Br,
		getTopologyKey: () => ({}),
		type: "moon",
		updateUniforms: (e, t) => Vr(e, t.id, t.params.placement)
	},
	wgslEditorOverlay: !0,
	getLightSource: (e) => Rr(e),
	consumesLightSources: !0
});
//#endregion
//#region src/spot-transform.ts
var Kr = Math.PI / 12;
function J(e, t, n) {
	return Math.min(n, Math.max(t, e));
}
function qr(e) {
	return e * 180 / Math.PI;
}
function Jr(e) {
	return ((e + 180) % 360 + 360) % 360 - 180;
}
function Yr() {
	return {
		angularRadius: Kr,
		baseAngularRadius: Kr,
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
function Xr(e) {
	let t = e, n = Yr(), r = Math.max(1e-4, typeof t?.baseAngularRadius == "number" ? t.baseAngularRadius : n.baseAngularRadius);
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
function Zr(e) {
	let t = K(e.centerDirection);
	return {
		x: Jr(qr(Math.atan2(t[0], -t[2]))),
		y: qr(Math.asin(J(t[1], -1, 1)))
	};
}
function Qr(e, t) {
	return {
		...Xr(e),
		centerDirection: Mt({
			x: t.x,
			y: J(t.y, -gt, gt)
		})
	};
}
function $r(e) {
	let t = Xr(e);
	return t.angularRadius / t.baseAngularRadius;
}
function ei(e, t) {
	let n = Xr(e);
	return {
		...n,
		angularRadius: Math.max(1e-4, n.baseAngularRadius * Math.max(1e-4, t))
	};
}
function ti(e, t) {
	let n = Xr(t), r = K(e), i = K(n.centerDirection), a = r[0] * i[0] + r[1] * i[1] + r[2] * i[2];
	return Math.acos(J(a, -1, 1)) <= n.angularRadius;
}
//#endregion
//#region src/skybox/editor-presentation.ts
var ni = {
	hoveredLayerId: null,
	selectedLayerId: null
};
function ri(e, t) {
	return +(t === e);
}
function ii(e, t) {
	return +(t === e);
}
function ai(e, t) {
	return Math.max(ri(e, t.hoveredLayerId), ii(e, t.selectedLayerId));
}
function oi(e, t) {
	return e.map((e) => ({
		active: V(ai(e.layer.id, t)),
		layerId: e.layer.id
	}));
}
function si(e, t) {
	e.forEach((e) => {
		e.active.value = ai(e.layerId, t);
	});
}
function ci(e, t) {
	e.userData.applyEditorLayerState = t;
}
var li = W(`
  fn skyboxStudioApplyImageEditorRectOverlay(
    color: vec4<f32>,
    uv: vec2<f32>,
    valid: f32,
    activeValue: f32
  ) -> vec4<f32> {
    let activeAmount = clamp(activeValue, 0.0, 1.0);
    let rectCoverage = valid * activeAmount;
    let edgeDistance = min(min(uv.x, 1.0 - uv.x), min(uv.y, 1.0 - uv.y));
    let edgeWidth = clamp(fwidth(edgeDistance), 0.000001, ${q(vr)});
    let bounds = rectCoverage * (
      1.0 - smoothstep(
        edgeWidth * ${q(hr)},
        edgeWidth * ${q(gr)},
        edgeDistance
      )
    );
    let rectAlpha = rectCoverage * ${q(mr)};
    let overlayAlpha = max(rectAlpha, bounds);
    return vec4<f32>(
      mix(color.rgb, vec3<f32>(1.0, 0.0, 0.0), overlayAlpha),
      color.a
    );
  }
`), ui = W(`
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
    let spotEdgeWidth = clamp(fwidth(spotEdgeDistance), 0.000001, ${q(vr)});
    let spotValid = step(${q(_r)}, spotDenom) *
      step(-spotEdgeWidth, spotEdgeDistance) *
      smoothstep(-spotEdgeWidth, spotEdgeWidth, spotEdgeDistance);

    return vec4<f32>(spotU, spotV, spotValid, 0.0);
  }
`);
//#endregion
//#region src/layer-addons/builtins/spot.ts
function di(t, n) {
	let r = Xr(n), i = pe(t), a = pe(r.centerDirection), o = S(i, a), s = Math.acos(N(o, -1, 1)), c = Math.max(r.angularRadius, 1e-4), l = s / c;
	if (r.colorMode === "gradient") return l > 1 ? [
		0,
		0,
		0,
		0
	] : re(ce(r.stops), l);
	let u = ue(t, a, c), d = u.d, f = _e(r.lightColor), p = r.brightness, m = N(1 - d / r.coreRadius) ** +r.coreSoftness, h = N(1 - d / r.glowSize) ** 2 * r.glowStrength, g = N(1 - d / r.glareSize) ** 1.15 * r.glareStrength, _ = (m + h + g) * p, v = de(f, _);
	v = le(v, [
		Math.max(_ - 1, 0),
		Math.max(_ - 1, 0),
		Math.max(_ - 1, 0)
	]);
	let y = Math.max(r.haloInnerWidth, 1e-4), b = Math.max(r.haloOuterWidth, 1e-4), x = d - r.haloRadius, w = Math.exp(-me(x / (x < 0 ? y : b))), ee = C(e([
		1,
		1,
		1
	], M(N((d - (r.haloRadius - y)) / (y + b))), r.dispersion), f), T = w * r.haloStrength * p;
	v = le(v, de(ee, T)), v = le(v, de([
		1,
		1,
		1
	], Math.max(T - 1.2, 0) * .22));
	let E = Math.abs(u.y), O = Math.abs(u.x), k = Math.exp(-me((O - r.haloRadius) / Math.max(r.dogSpread, 1e-4))) * Math.exp(-me(E / Math.max(r.dogSpread * .72, 1e-4))), A = D(r.haloRadius, r.haloRadius + Math.max(r.dogStretch, 1e-4), O) * (1 - D(r.haloRadius + Math.max(r.dogStretch, 1e-4), r.haloRadius + Math.max(r.dogStretch * 2.2, 1e-4), O)) * Math.exp(-me(E / Math.max(r.dogSpread * .9, 1e-4))), te = C(e([
		1,
		1,
		1
	], M(N((O - (r.haloRadius - r.dogSpread * 1.4)) / Math.max(r.dogSpread * 3.5, 1e-4))), r.dispersion), f), ne = (k + A * .28) * r.dogStrength * p;
	v = le(v, de(te, ne)), v = le(v, de([
		1,
		1,
		1
	], Math.max(ne - 1.1, 0) * .18));
	let j = N(Math.max(v[0], v[1], v[2]));
	return j <= 1e-5 ? [
		0,
		0,
		0,
		0
	] : [
		v[0] / j,
		v[1] / j,
		v[2] / j,
		j
	];
}
function fi(e) {
	return +(e === "gradient");
}
function pi(e) {
	let t = Xr(e);
	return {
		brightness: Math.max(0, t.brightness),
		centerDirection: new F.Vector3(...t.centerDirection).normalize(),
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
		lightColor: ir(t.lightColor),
		mode: fi(t.colorMode),
		radius: Math.max(1e-4, t.angularRadius),
		stops: Jn(t)
	};
}
function mi(e) {
	return e.map((e) => {
		let t = pi(e.layer.params);
		return {
			brightness: V(t.brightness),
			centerDirection: V(t.centerDirection),
			coreRadius: V(t.coreRadius),
			coreSoftness: V(t.coreSoftness),
			dispersion: V(t.dispersion),
			dogSpread: V(t.dogSpread),
			dogStrength: V(t.dogStrength),
			dogStretch: V(t.dogStretch),
			glareSize: V(t.glareSize),
			glareStrength: V(t.glareStrength),
			glowSize: V(t.glowSize),
			glowStrength: V(t.glowStrength),
			haloInnerWidth: V(t.haloInnerWidth),
			haloOuterWidth: V(t.haloOuterWidth),
			haloRadius: V(t.haloRadius),
			haloStrength: V(t.haloStrength),
			layerId: e.layer.id,
			lightColor: V(t.lightColor),
			mode: V(t.mode),
			radius: V(t.radius),
			stops: Array.from({ length: e.stopCount }, (e, n) => {
				let r = t.stops[n] ?? {
					color: "#000000",
					midpoint: .5,
					opacity: 0,
					t: 0
				};
				return {
					color: V(Yn(r)),
					midpoint: V(r.midpoint),
					t: V(r.t)
				};
			})
		};
	});
}
function hi(e, t) {
	let n = e.find((e) => e.layerId === t.id);
	if (!n) return;
	let r = pi(t.params);
	n.brightness.value = r.brightness, n.centerDirection.value.copy(r.centerDirection), n.coreRadius.value = r.coreRadius, n.coreSoftness.value = r.coreSoftness, n.dispersion.value = r.dispersion, n.dogSpread.value = r.dogSpread, n.dogStrength.value = r.dogStrength, n.dogStretch.value = r.dogStretch, n.glareSize.value = r.glareSize, n.glareStrength.value = r.glareStrength, n.glowSize.value = r.glowSize, n.glowStrength.value = r.glowStrength, n.haloInnerWidth.value = r.haloInnerWidth, n.haloOuterWidth.value = r.haloOuterWidth, n.haloRadius.value = r.haloRadius, n.haloStrength.value = r.haloStrength, n.lightColor.value.copy(r.lightColor), n.mode.value = r.mode, n.radius.value = r.radius, n.stops.forEach((e, t) => {
		let n = r.stops[t] ?? {
			color: "#000000",
			midpoint: .5,
			opacity: 0,
			t: 0
		};
		e.color.value.copy(Yn(n)), e.midpoint.value = n.midpoint, e.t.value = n.t;
	});
}
function gi(e) {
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
function _i(e) {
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
function vi(e) {
	let t = `${e.parameterPrefix}Mode > 0.5`, n = _i(e);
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
      ${on("spotColor", "vec3<f32>", `${e.parameterPrefix}LightColor * spotMonoLight + vec3<f32>(max(spotMonoLight - 1.0, 0.0))`)}

      let spotHaloInner = max(${e.parameterPrefix}HaloInnerWidth, 0.0001);
      let spotHaloOuter = max(${e.parameterPrefix}HaloOuterWidth, 0.0001);
      let spotHaloDelta = spotD - ${e.parameterPrefix}HaloRadius;
      let spotHaloWidth = select(spotHaloOuter, spotHaloInner, spotHaloDelta < 0.0);
      let spotHaloEnvelope = exp(-pow(spotHaloDelta / spotHaloWidth, 2.0));
      let spotHaloT = clamp((spotD - (${e.parameterPrefix}HaloRadius - spotHaloInner)) / (spotHaloInner + spotHaloOuter), 0.0, 1.0);
      ${on("spotSpectrum", "vec3<f32>", "vec3<f32>(1.0, 0.12, 0.05)")}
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
      ${on("spotDogSpectrum", "vec3<f32>", "vec3<f32>(1.0, 0.12, 0.05)")}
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
var yi = {
	collect: gi,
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
		return r ? vi(r) : cn();
	},
	createSampleNodes: ({ bindings: e, direction: t, uniforms: n }) => ({ editorProjectionByLayerId: new Map(e.map((e) => {
		let r = n[e.index], i = ui({
			direction: t,
			spotCenterDirection: r.centerDirection,
			spotRadius: r.radius
		});
		return [e.layer.id, {
			uv: H(i.x, i.y),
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
	createUniforms: mi,
	getTopologyKey: (e) => ({ stopCount: e.params.stops.length }),
	type: "spot",
	updateUniforms: hi
};
P({
	type: "spot",
	sampleCpu: (e, t) => di(e, t),
	updateLive: (e, t) => e.applyLayerParams(t),
	wgsl: yi,
	wgslEditorOverlay: !0,
	getTopologyKey: (e) => yi.getTopologyKey(e),
	getLightSource: (e) => ({ direction: [...e.centerDirection] })
});
//#endregion
//#region src/sun-transform.ts
var bi = Math.PI / 12;
function xi(e, t, n) {
	return Math.min(n, Math.max(t, e));
}
function Si(e) {
	return e * 180 / Math.PI;
}
function Ci(e) {
	return ((e + 180) % 360 + 360) % 360 - 180;
}
function wi() {
	return {
		angularRadius: bi,
		aureoleReach: 15,
		aureoleStrength: 1.2,
		baseAngularRadius: bi,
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
function Ti(e) {
	let t = e, n = wi(), r = Math.max(1e-4, typeof t?.baseAngularRadius == "number" ? t.baseAngularRadius : n.baseAngularRadius);
	return {
		angularRadius: Math.max(1e-4, typeof t?.angularRadius == "number" ? t.angularRadius : r),
		aureoleReach: xi(typeof t?.aureoleReach == "number" ? t.aureoleReach : n.aureoleReach, 1.2, 30),
		aureoleStrength: xi(typeof t?.aureoleStrength == "number" ? t.aureoleStrength : n.aureoleStrength, 0, 6),
		baseAngularRadius: r,
		centerDirection: K(t?.centerDirection, n.centerDirection),
		coronaAxis: xi(typeof t?.coronaAxis == "number" ? t.coronaAxis : n.coronaAxis, 0, Math.PI),
		coronaGain: xi(typeof t?.coronaGain == "number" ? t.coronaGain : n.coronaGain, 0, 26),
		coronaSeed: xi(typeof t?.coronaSeed == "number" ? t.coronaSeed : n.coronaSeed, 0, 100),
		coronaStructure: xi(typeof t?.coronaStructure == "number" ? t.coronaStructure : n.coronaStructure, 0, 1),
		exposure: xi(typeof t?.exposure == "number" ? t.exposure : n.exposure, -2, 24),
		occluderLayerId: typeof t?.occluderLayerId == "string" ? t.occluderLayerId : null,
		...typeof t?.resolvedOccluderAngularRadius == "number" ? { resolvedOccluderAngularRadius: t.resolvedOccluderAngularRadius } : {},
		...t?.resolvedOccluderDirection ? { resolvedOccluderDirection: K(t.resolvedOccluderDirection) } : {}
	};
}
function Ei(e) {
	let t = K(e.centerDirection);
	return {
		x: Ci(Si(Math.atan2(t[0], -t[2]))),
		y: Si(Math.asin(xi(t[1], -1, 1)))
	};
}
function Di(e, t) {
	return {
		...Ti(e),
		centerDirection: Mt({
			x: t.x,
			y: xi(t.y, -gt, gt)
		})
	};
}
function Oi(e) {
	let t = Ti(e);
	return t.angularRadius / t.baseAngularRadius;
}
function ki(e, t) {
	let n = Ti(e);
	return {
		...n,
		angularRadius: Math.max(1e-4, n.baseAngularRadius * Math.max(1e-4, t))
	};
}
function Ai(e, t) {
	let n = Ti(t), r = K(e), i = K(n.centerDirection), a = r[0] * i[0] + r[1] * i[1] + r[2] * i[2];
	return Math.acos(xi(a, -1, 1)) <= n.angularRadius;
}
//#endregion
//#region src/layer-addons/builtins/sun/eclipse.ts
function ji(e, t, n) {
	return Math.min(n, Math.max(t, e));
}
var Mi = 16;
function Ni(e, t) {
	if (!(Number.isFinite(e) && Number.isFinite(t)) || t <= 0) return 0;
	let n = Math.max(e, 0);
	if (n >= 1 + t) return 0;
	if (t >= 1 && n <= t - 1) return 1;
	if (t < 1 && n <= 1 - t) return t * t;
	let r = Math.acos(ji((n * n + 1 - t * t) / (2 * n), -1, 1)), i = Math.acos(ji((n * n + t * t - 1) / (2 * n * t), -1, 1)), a = .5 * Math.sqrt(Math.max((1 + t - n) * (n + 1 - t) * (n - 1 + t) * (n + 1 + t), 0));
	return ji((r + t * t * i - a) / Math.PI, 0, 1);
}
var Pi = {
	active: 0,
	coverage: 0,
	occLocalX: 0,
	occLocalY: 0,
	occRadiusD: 0
};
function Fi(e) {
	let t = Ti(e), n = t.resolvedOccluderDirection, r = t.resolvedOccluderAngularRadius ?? 0;
	if (!n || !(r > 0)) return Pi;
	let i = pe(t.centerDirection), a = pe(n), o = S(i, a), s = Math.max(t.angularRadius, 1e-6), c = Math.acos(ji(o, -1, 1)) / s, l = r / s;
	if (o <= .05 || c >= 1 + l + 4) return Pi;
	let u = Ni(c, l), d = ue(a, i, t.angularRadius), f = Math.tan(r) / t.angularRadius;
	return {
		active: 1,
		coverage: u,
		occLocalX: d.x,
		occLocalY: d.y,
		occRadiusD: f
	};
}
var Ii = Math.tan(Math.PI / 24);
function Li(e) {
	let t = Ti(e), n = Fi(t), r = Math.tan(Math.min(t.angularRadius, Math.PI * .9) / 2), i = r * r / (Ii * Ii), a = 2 ** t.exposure * i * (1 - n.coverage);
	return {
		direction: [...pe(t.centerDirection)],
		intensityScale: Number.isFinite(a) ? ji(a, 0, 16) : 1,
		angularRadius: t.angularRadius,
		rendersOwnDisc: !0
	};
}
//#endregion
//#region src/layer-addons/builtins/sun.ts
var Ri = Math.PI * 2, zi = [
	.52,
	.68,
	.82
], Bi = 4, Vi = 10, Hi = 6, Ui = .008, Wi = 16, Gi = .02;
function Ki(e, t) {
	let n = e * 123.34 % 1, r = t * 456.21 % 1;
	n = n < 0 ? n + 1 : n, r = r < 0 ? r + 1 : r;
	let i = n * (n + 45.32) + r * (r + 45.32);
	n += i, r += i;
	let a = n * r % 1;
	return a < 0 ? a + 1 : a;
}
function qi(e, t) {
	let n = Math.floor(e), r = Math.floor(t), i = e - n, a = t - r;
	i = i * i * (3 - 2 * i), a = a * a * (3 - 2 * a);
	let o = Ki(n, r), s = Ki(n + 1, r), c = Ki(n, r + 1), l = Ki(n + 1, r + 1);
	return o + (s - o) * i + (c - o + (o - s + l - c) * i) * a;
}
function Ji(e, t, n) {
	let r = 0, i = 0, a = .5, o = e, s = t;
	for (let e = 0; e < 5 && !(e >= n); e += 1) r += a * qi(o, s), i += a, o *= 2.03, s *= 2.03, a *= .5;
	return r / Math.max(i, 1e-5);
}
function Yi(e, t, n, r, i) {
	let a = Math.log(t), o = e + (Ji(Math.cos(e) * 4 + n + 77, Math.sin(e) * 4 + n * 1.9, 2) - .5) * .14 * (1 - Math.exp(-2 * a)), s = Ji(Math.cos(o) * 4 + n, Math.sin(o) * 4 + 1.7 * n, 4), c = (1 - Math.abs(2 * s - 1)) ** 3, l = 2.5 + 8 * Ji(Math.cos(e) * 4 + n + 31, Math.sin(e) * 4 + n - 12, 2), u = c * (1 - D(.4 * l, l, t)), d = Ji(Math.cos(e) * 26 + 7 + 1.3 * n, Math.sin(e) * 26 + n, 3), f = (1 - Math.abs(2 * d - 1)) ** 4 * (1 - D(1.08, 2.2, t)), p = D(.18, .72, Ji(Math.cos(e) * 2 + n + 50, Math.sin(e) * 2 + n * .7, 2)), m = Math.abs(Math.cos(e - r)), h = Math.abs(Math.sin(e - r));
	f *= .1 + .9 * m * m * m * m, u *= .25 + .75 * h * h;
	let g = i, _ = 1 + g * ((.12 + 2.8 * u) * (.2 + .8 * p) - 1), v = 1 + g * (.3 + 2.4 * f - 1), y = .0532 * t ** -2.5 * _, b = 1.425 * t ** -7 * _ * v, x = 2.565 * t ** -17 * (1 + g * (.8 + .4 * f - 1)), S = (y + b + x) * 1e-6;
	return [
		S,
		.985 * S,
		.96 * S
	];
}
function Xi(e, t, n) {
	if (t < 1e-9) return e < n ? Math.PI : 0;
	let r = (e * e + t * t - n * n) / (2 * e * t);
	return r <= -1 ? Math.PI : r >= 1 ? 0 : Math.acos(r);
}
function Zi(e, t, n) {
	let r = 2 * Math.min(e, t), i = N(e + t - n, 0, r), a = N(e + t - (Ri - n), 0, r);
	return Math.min(i + a, r);
}
function Qi(e, t, n, r, i, a) {
	let o = Xi(e, n, i), s = [
		0,
		0,
		0
	];
	for (let n = Bi; n >= 1; --n) {
		let i = (n - .5) / Bi, c = (n + .5) / Bi, l = Math.sqrt(Math.max(0, 1 - i * i)), u = Math.sqrt(Math.max(0, 1 - c * c)), d = Xi(e, t, n / Bi * r), f = 2 * d - Zi(d, o, a);
		for (let e = 0; e < 3; e += 1) {
			let t = 1 - zi[e] * (1 - l), r = n === Bi ? 0 : 1 - zi[e] * (1 - u);
			s[e] += (t - r) * f;
		}
	}
	return s;
}
function $i(e, t, n, r, i, a) {
	let o = Math.max(.25 * Ui, 1e-7), s = [];
	for (let t = 1; t <= Bi; t += 1) {
		let n = t / Bi * r;
		s.push(N(Math.abs(e - n), o, a)), s.push(N(e + n, o, a));
	}
	s.push(N(Math.abs(t - i), o, a)), s.push(N(t + i, o, a)), s.sort((e, t) => e - t);
	let c = [
		0,
		0,
		0
	], l = 0, u = o;
	for (let o = 0; o <= Vi; o += 1) {
		let d = o < Vi ? s[o] : a;
		if (d > u) {
			let o = Math.log(d / u);
			for (let s = 0; s < Hi; s += 1) {
				let d = (s + .5) / Hi, f = u * Math.exp(o * d), p = (1 - D(.25 * a, a, f)) * o / Hi, m = Qi(f, e, t, r, i, n);
				c[0] += m[0] * p, c[1] += m[1] * p, c[2] += m[2] * p, l += p;
			}
			u = d;
		}
	}
	let d = Math.max(l, 1e-6) * Ri;
	return [
		c[0] / d,
		c[1] / d,
		c[2] / d
	];
}
var ea = 2048;
function ta(e, t) {
	return t + e;
}
function na(e, t, n) {
	let r = e.image.data, i = ta(t, n), a = ea - 1;
	for (let e = 0; e <= a; e += 1) {
		let o = e / a * i, s = $i(o, o, 0, t, 0, n);
		r[4 * e] = s[0], r[4 * e + 1] = s[1], r[4 * e + 2] = s[2], r[4 * e + 3] = 1;
	}
	e.needsUpdate = !0;
}
function ra() {
	let e = new F.DataTexture(new Float32Array(ea * 4), ea, 1, F.RGBAFormat, F.FloatType);
	return e.minFilter = F.NearestFilter, e.magFilter = F.NearestFilter, e.generateMipmaps = !1, e;
}
var ia = 8192;
function aa() {
	return new F.RenderTarget(ia, 2, {
		depthBuffer: !1,
		generateMipmaps: !1,
		magFilter: F.NearestFilter,
		minFilter: F.NearestFilter,
		type: F.FloatType
	});
}
var oa = (e, t) => `${e}|${t}`;
function sa(e, t, n = 0) {
	let r = Ti(t), i = Fi(r), a = pe(r.centerDirection), o = Math.max(r.angularRadius, 1e-4), s = +(S(pe(e), a) > 0), c = ue(e, a, o), l = Math.tan(o) / o, u = r.coronaSeed + n * Gi, d = c.d, f = c.x - i.occLocalX, p = c.y - i.occLocalY, m = Math.hypot(f, p), h = 1 - D(l - Ui, l + Ui, d), g = i.active * (1 - D(i.occRadiusD - Ui, i.occRadiusD + Ui, m)), _ = N(d / l), v = Math.sqrt(Math.max(0, 1 - _ * _)), y = h * (1 - g), b = 0;
	d > 1e-9 && m > 1e-9 && (b = Math.acos(N((c.x * f + c.y * p) / (d * m), -1, 1)));
	let x = $i(d, m, b, l, i.occRadiusD, r.aureoleReach * l), C = [
		0,
		0,
		0
	];
	d > 1e-9 && (C = Yi(Math.atan2(c.y, c.x), Math.max(d / l, 1), u, r.coronaAxis, r.coronaStructure));
	let w = 2 ** r.exposure, ee = 2 ** (r.exposure + r.coronaGain) * (1 - g), T = [
		0,
		0,
		0
	];
	for (let e = 0; e < 3; e += 1) {
		let t = ((1 - zi[e] * (1 - v)) * y + r.aureoleStrength * x[e]) * w + C[e] * ee;
		T[e] = t * (1 + t / Wi) / (1 + t) * s;
	}
	let E = N(Math.max(T[0], T[1], T[2])), O = N(Math.max(E, y * s));
	return O <= 1e-5 ? [
		0,
		0,
		0,
		0
	] : [
		T[0] / O,
		T[1] / O,
		T[2] / O,
		O
	];
}
var ca = W("\n  fn skyboxStudioSunFbm(p: vec2<f32>, octaves: i32) -> f32 {\n    var s = 0.0;\n    var n = 0.0;\n    var a = 0.5;\n    var q = p;\n    for (var i: i32 = 0; i < 5; i++) {\n      if (i >= octaves) { break; }\n      s = s + a * skyboxStudioSunVnoise(q);\n      n = n + a;\n      q = q * 2.03;\n      a = a * 0.5;\n    }\n    return s / max(n, 0.00001);\n  }\n", [W("\n  fn skyboxStudioSunVnoise(p: vec2<f32>) -> f32 {\n    let i = floor(p);\n    var f = fract(p);\n    f = f * f * (3.0 - 2.0 * f);\n    let a = skyboxStudioSunHash21(i);\n    let b = skyboxStudioSunHash21(i + vec2<f32>(1.0, 0.0));\n    let c = skyboxStudioSunHash21(i + vec2<f32>(0.0, 1.0));\n    let d = skyboxStudioSunHash21(i + vec2<f32>(1.0, 1.0));\n    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);\n  }\n", [W("\n  fn skyboxStudioSunHash21(p: vec2<f32>) -> f32 {\n    var q = fract(p * vec2<f32>(123.34, 456.21));\n    q = q + dot(q, q + 45.32);\n    return fract(q.x * q.y);\n  }\n")])]), la = W("\n  fn skyboxStudioSunCoronaShape(\n    phi: f32,\n    x: f32,\n    nS: f32,\n    reachN: f32,\n    nP: f32,\n    holesN: f32,\n    axis: f32,\n    structure: f32\n  ) -> vec3<f32> {\n    let ridgeS = pow(1.0 - abs(2.0 * nS - 1.0), 3.0);\n    let reach = 2.5 + 8.0 * reachN;\n    var streamer = ridgeS * (1.0 - smoothstep(0.4 * reach, reach, x));\n\n    var plume = pow(1.0 - abs(2.0 * nP - 1.0), 4.0) * (1.0 - smoothstep(1.08, 2.2, x));\n\n    let holes = smoothstep(0.18, 0.72, holesN);\n\n    let ca = abs(cos(phi - axis));\n    let sa = abs(sin(phi - axis));\n    plume = plume * mix(0.10, 1.0, ca * ca * ca * ca);\n    streamer = streamer * mix(0.25, 1.0, sa * sa);\n\n    let S = mix(1.0, (0.12 + 2.8 * streamer) * mix(0.20, 1.0, holes), structure);\n    let P = mix(1.0, 0.30 + 2.4 * plume, structure);\n\n    let f = 0.0532 * pow(x, -2.5) * S;\n    let k1 = 1.425 * pow(x, -7.0) * S * P;\n    let k2 = 2.565 * pow(x, -17.0) * mix(1.0, 0.80 + 0.4 * plume, structure);\n    return vec3<f32>(1.0, 0.985, 0.96) * (f + k1 + k2) * 0.000001;\n  }\n"), ua = {
	drift: (e) => `skyboxStudioSunFbm(${e} * 4.0 + vec2<f32>(seed + 77.0, seed * 1.9), 2)`,
	holes: (e) => `skyboxStudioSunFbm(${e} * 2.0 + vec2<f32>(seed + 50.0, seed * 0.7), 2)`,
	plume: (e) => `skyboxStudioSunFbm(${e} * 26.0 + vec2<f32>(7.0 + 1.3 * seed, seed), 3)`,
	reach: (e) => `skyboxStudioSunFbm(${e} * 4.0 + vec2<f32>(seed + 31.0, seed - 12.0), 2)`,
	streamer: (e) => `skyboxStudioSunFbm(${e} * 4.0 + vec2<f32>(seed, 1.7 * seed), 4)`
}, da = (e, t) => `(${e} - 0.5) * 0.14 * (1.0 - exp(-2.0 * log(${t})))`, fa = W(`
  fn skyboxStudioSunCoronaFields(phi: f32, seed: f32, row: f32) -> vec4<f32> {
    let unit = vec2<f32>(cos(phi), sin(phi));
    if (row < 0.5) {
      return vec4<f32>(
        ${ua.drift("unit")},
        ${ua.streamer("unit")},
        ${ua.reach("unit")},
        ${ua.plume("unit")}
      );
    }
    return vec4<f32>(${ua.holes("unit")}, 0.0, 0.0, 0.0);
  }
`, [ca]), pa = W(`
  fn skyboxStudioSunCorona(
    phi: f32,
    x: f32,
    seed: f32,
    axis: f32,
    structure: f32
  ) -> vec3<f32> {
    let unit = vec2<f32>(cos(phi), sin(phi));
    let lean = ${da(ua.drift("unit"), "x")};
    let leaned = vec2<f32>(cos(phi + lean), sin(phi + lean));
    return skyboxStudioSunCoronaShape(
      phi,
      x,
      ${ua.streamer("leaned")},
      ${ua.reach("unit")},
      ${ua.plume("unit")},
      ${ua.holes("unit")},
      axis,
      structure
    );
  }
`, [ca, la]), ma = W("\n  fn skyboxStudioSunLitMeasure(\n    r: f32,\n    ds: f32,\n    dm: f32,\n    sunR: f32,\n    moonR: f32,\n    delta: f32\n  ) -> vec3<f32> {\n    let LIMB = vec3<f32>(0.52, 0.68, 0.82);\n    let moonArc = skyboxStudioSunArcHalf(r, dm, moonR);\n    var lit = vec3<f32>(0.0);\n    for (var k: i32 = 4; k >= 1; k--) {\n      let tA = (f32(k) - 0.5) / 4.0;\n      let tB = (f32(k) + 0.5) / 4.0;\n      let iA = vec3<f32>(1.0) - LIMB * (1.0 - sqrt(max(0.0, 1.0 - tA * tA)));\n      var iB = vec3<f32>(0.0);\n      if (k != 4) {\n        iB = vec3<f32>(1.0) - LIMB * (1.0 - sqrt(max(0.0, 1.0 - tB * tB)));\n      }\n      let sunArc = skyboxStudioSunArcHalf(r, ds, (f32(k) / 4.0) * sunR);\n      lit = lit + (iA - iB) * (2.0 * sunArc - skyboxStudioSunArcOverlap(sunArc, moonArc, delta));\n    }\n    return lit;\n  }\n", [W("\n  fn skyboxStudioSunArcHalf(r: f32, d: f32, bigR: f32) -> f32 {\n    if (d < 0.000000001) {\n      return select(0.0, 3.14159265359, r < bigR);\n    }\n    let c = (r * r + d * d - bigR * bigR) / (2.0 * r * d);\n    if (c <= -1.0) { return 3.14159265359; }\n    if (c >= 1.0) { return 0.0; }\n    return acos(c);\n  }\n"), W("\n  fn skyboxStudioSunArcOverlap(a: f32, b: f32, delta: f32) -> f32 {\n    let mn = 2.0 * min(a, b);\n    let o1 = clamp(a + b - delta, 0.0, mn);\n    let o2 = clamp(a + b - (6.28318530718 - delta), 0.0, mn);\n    return min(o1 + o2, mn);\n  }\n")]), ha = W(`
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
    occRadiusD: f32,
    lutAureole: vec3<f32>,
    useCoronaLut: f32,
    coronaFields: vec4<f32>
  ) -> vec4<f32> {
    let sunCenter = normalize(centerDirection);
    let tangentX = normalize(cross(vec3<f32>(0.0, 1.0, 0.0), sunCenter));
    let tangentY = normalize(cross(sunCenter, tangentX));
    let facing = select(0.0, 1.0, dot(normalize(direction), sunCenter) > 0.0);
    // The back hemisphere comes out as exactly vec4(0) (every term is scaled by facing), so skip
    // the work there.
    if (facing < 0.5) {
      return vec4<f32>(0.0);
    }
    let denom = max(dot(normalize(direction), sunCenter), 0.000001);
    let p = vec2<f32>(
      dot(normalize(direction), tangentX) / denom / max(radius, 0.0001),
      dot(normalize(direction), tangentY) / denom / max(radius, 0.0001)
    );

    let occPos = vec2<f32>(occLocalX, occLocalY);
    let ds = length(p);
    let dm = length(p - occPos);
    let e = ${Ui};

    let sunMask = 1.0 - smoothstep(sunRD - e, sunRD + e, ds);
    let moonMask = eclipseActive * (1.0 - smoothstep(occRadiusD - e, occRadiusD + e, dm));
    let t = clamp(ds / sunRD, 0.0, 1.0);
    let mu = sqrt(max(0.0, 1.0 - t * t));
    let LIMB = vec3<f32>(0.52, 0.68, 0.82);
    let diskFactor = sunMask * (1.0 - moonMask);
    let disk = (vec3<f32>(1.0) - LIMB * (1.0 - mu)) * diskFactor;

    // Without an occluder the aureole is radial: read the CPU-baked LUT (lutAureole). The radial
    // integral below runs only while an eclipse is active (eclipseActive is uniform, so every
    // pixel takes the same branch), and only within reach of the disk.
    var aureole = lutAureole;
    if (eclipseActive > 0.5 && ds >= reachD + sunRD) {
      // No ring of radius <= reach reaches the disk from this far out: the integral is exactly 0.
      aureole = vec3<f32>(0.0);
    } else if (eclipseActive > 0.5) {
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

      var integral = vec3<f32>(0.0);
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
            integral = integral + skyboxStudioSunLitMeasure(r, ds, dm, sunRD, occRadiusD, delta) * dw;
            total = total + dw;
          }
          prev = next;
        }
      }
      aureole = integral / (max(total, 0.000001) * 6.28318530718);
    }

    var corona = vec3<f32>(0.0);
    if (ds > 0.000000001) {
      let phi = atan2(p.y, p.x);
      let x = max(ds / sunRD, 1.0);
      // coronaFields = (nS, reachN, nP, holesN) read from the baked corona LUT; until it lands
      // (or right after the seed jumps) the fields are evaluated here instead.
      if (useCoronaLut > 0.5) {
        corona = skyboxStudioSunCoronaShape(
          phi, x, coronaFields.x, coronaFields.y, coronaFields.z, coronaFields.w, axis, coronaStructure
        );
      } else {
        corona = skyboxStudioSunCorona(phi, x, seed, axis, coronaStructure);
      }
    }

    var c = (disk + aureoleStrength * aureole) * exp2(exposure)
          + corona * exp2(exposure + coronaGain) * (1.0 - moonMask);
    c = c * (1.0 + c / ${Wi}.0) / (1.0 + c) * facing;

    let chromaticAlpha = clamp(max(max(c.r, c.g), c.b), 0.0, 1.0);
    let alpha = clamp(max(chromaticAlpha, diskFactor * facing), 0.0, 1.0);
    return vec4<f32>(c / max(alpha, 0.00001), alpha);
  }
`, [
	ma,
	pa,
	la
]), ga = W("\n  fn skyboxStudioSunLocal(direction: vec3<f32>, centerDirection: vec3<f32>, radius: f32) -> vec2<f32> {\n    let sunCenter = normalize(centerDirection);\n    let tangentX = normalize(cross(vec3<f32>(0.0, 1.0, 0.0), sunCenter));\n    let tangentY = normalize(cross(sunCenter, tangentX));\n    let d = normalize(direction);\n    let denom = max(dot(d, sunCenter), 0.000001);\n    return vec2<f32>(\n      dot(d, tangentX) / denom / max(radius, 0.0001),\n      dot(d, tangentY) / denom / max(radius, 0.0001)\n    );\n  }\n");
function _a(e, t) {
	let n = ea - 1, r = t.div(e.aureoleLutRange).mul(n).clamp(0, n), i = r.floor(), a = i.add(1).min(n), o = $e(e.aureoleLut, Fe(i.toInt(), Pe(0))).xyz, s = $e(e.aureoleLut, Fe(a.toInt(), Pe(0))).xyz;
	return ze(o, s, r.sub(i));
}
function va(e, t, n) {
	let r = t.add(Math.PI).div(Ri).fract().mul(ia), i = r.floor(), a = i.add(1).mod(ia);
	return ze($e(e.coronaLut.texture, Fe(i.toInt(), Pe(n))), $e(e.coronaLut.texture, Fe(a.toInt(), Pe(n))), r.sub(i));
}
function ya(e, t) {
	let n = Te(t.y, t.x), r = z(t.length().div(e.sunRadiusD), 1), i = va(e, n, 0), a = i.x.sub(.5).mul(.14).mul(R(1).sub(r.pow(-2))), o = va(e, n.add(a), 0).y, s = va(e, n, 1).x;
	return tt(o, i.z, i.w, s);
}
function ba(e) {
	let t = V(0), n = Ge.xy.floor();
	return {
		colorNode: fa({
			phi: n.x.mul(Ri / ia).sub(Math.PI),
			row: n.y,
			seed: t
		}),
		sync: () => {
			let n = e.seed.value;
			return t.value = n, n;
		}
	};
}
function xa(e) {
	let t = e.seed.value, n = e.coronaLutSeed, r = n !== null && Math.abs(t - n) <= .002;
	return e.useCoronaLut.value = +!!r, n !== t;
}
function Sa(e) {
	let t = Ti(e), n = Fi(t), r = Math.max(t.angularRadius, 1e-4), i = Math.tan(r) / r;
	return {
		aureoleStrength: t.aureoleStrength,
		centerDirection: new F.Vector3(...t.centerDirection).normalize(),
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
function Ca(e) {
	return e.map((e) => {
		let t = Sa(e.layer.params), n = ra();
		return na(n, t.sunRadiusD, t.reachD), {
			aureoleLut: n,
			coronaLut: aa(),
			coronaLutSeed: null,
			aureoleLutKey: oa(t.sunRadiusD, t.reachD),
			aureoleLutRange: V(ta(t.sunRadiusD, t.reachD)),
			aureoleStrength: V(t.aureoleStrength),
			centerDirection: V(t.centerDirection),
			coronaAxis: V(t.coronaAxis),
			coronaGain: V(t.coronaGain),
			coronaStructure: V(t.coronaStructure),
			useCoronaLut: V(0),
			eclipseActive: V(t.eclipseActive),
			exposure: V(t.exposure),
			layerId: e.layer.id,
			occLocalX: V(t.occLocalX),
			occLocalY: V(t.occLocalY),
			occRadiusD: V(t.occRadiusD),
			radius: V(t.radius),
			reachD: V(t.reachD),
			seed: V(t.coronaSeed),
			seedBase: t.coronaSeed,
			sunRadiusD: V(t.sunRadiusD)
		};
	});
}
function wa(e, t) {
	let n = e.find((e) => e.layerId === t.id);
	if (!n) return;
	let r = Sa(t.params), i = oa(r.sunRadiusD, r.reachD);
	i !== n.aureoleLutKey && (na(n.aureoleLut, r.sunRadiusD, r.reachD), n.aureoleLutKey = i, n.aureoleLutRange.value = ta(r.sunRadiusD, r.reachD)), n.aureoleStrength.value = r.aureoleStrength, n.centerDirection.value.copy(r.centerDirection), n.coronaAxis.value = r.coronaAxis, n.coronaGain.value = r.coronaGain, n.coronaStructure.value = r.coronaStructure, n.eclipseActive.value = r.eclipseActive, n.exposure.value = r.exposure, n.occLocalX.value = r.occLocalX, n.occLocalY.value = r.occLocalY, n.occRadiusD.value = r.occRadiusD, n.radius.value = r.radius, n.reachD.value = r.reachD, n.seedBase = r.coronaSeed, n.seed.value = r.coronaSeed, n.sunRadiusD.value = r.sunRadiusD;
}
function Ta(e, t) {
	e.forEach((e) => {
		e.seed.value = e.seedBase + t * Gi;
	});
}
function Ea(e) {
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
P({
	type: "sun",
	sampleCpu: (e, t) => sa(e, t),
	updateLive: (e, t) => e.applyLayerParams(t),
	wgsl: {
		collect: Ea,
		createParameterDeclarations: (e) => e.map((e) => `,\n      ${e.parameterName}: vec4<f32>`).join(""),
		createSampleExpression: (e, t, n) => {
			let r = n.bindingsByLayerId.get(e.id);
			return r ? `effectColor = ${r.parameterName};` : cn();
		},
		createSampleNodes: ({ bindings: e, direction: t, uniforms: n }) => {
			let r = Object.fromEntries(e.map((e) => {
				let r = n[e.index], i = ga({
					direction: t,
					centerDirection: r.centerDirection,
					radius: r.radius
				}), a = ha({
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
					occRadiusD: r.occRadiusD,
					lutAureole: _a(r, i.length()),
					useCoronaLut: r.useCoronaLut,
					coronaFields: ya(r, i)
				});
				return [e.parameterName, a];
			}));
			return {
				editorProjectionByLayerId: new Map(e.map((e) => {
					let r = n[e.index], i = ui({
						direction: t,
						spotCenterDirection: r.centerDirection,
						spotRadius: r.radius
					});
					return [e.layer.id, {
						uv: H(i.x, i.y),
						valid: i.z
					}];
				})),
				sampleNodesByParameterName: r
			};
		},
		createSampleParameters: (e, t, n) => n?.sampleNodesByParameterName ?? {},
		createUniforms: Ca,
		getTopologyKey: () => ({}),
		type: "sun",
		updateTime: Ta,
		updateUniforms: wa
	},
	wgslEditorOverlay: !0,
	getTopologyKey: () => ({}),
	getLightSource: (e) => Li(e),
	consumesLightSources: !0,
	isAnimated: () => !0
});
//#endregion
//#region src/layer-addons/builtins/starfield.ts
function Da(e) {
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
function Oa(e) {
	e.userData.starfieldRenderTarget || e.dispose();
}
function ka(e, t) {
	return e.get(t.id) ?? pr;
}
function Aa(e, t) {
	e.forEach((e, n) => {
		e.textureNode.value = t.get(n) ?? pr;
	});
}
function ja(e, t) {
	e.forEach((e, n) => {
		e.screenTextureNode.value = t.get(n) ?? pr;
	});
}
var Ma = W("\n  fn skyboxStudioDirectionToSourceStarfieldUv(direction: vec3<f32>) -> vec2<f32> {\n    let normalizedDirection = normalize(direction);\n    let theta = atan2(normalizedDirection.x, normalizedDirection.z);\n    let u = fract(theta / 6.283185307179586 + 0.5);\n    let v = acos(clamp(normalizedDirection.y, -1.0, 1.0)) / 3.141592653589793;\n\n    return vec2<f32>(u, v);\n  }\n"), Na = W("\n  fn skyboxStudioCombineStarfieldSample(\n    backdrop: vec4<f32>,\n    screenStars: vec4<f32>\n  ) -> vec4<f32> {\n    // Star light is additive: where the backdrop is transparent (outside the clip region) the\n    // layer's alpha is the stars' own coverage, so their light is divided by it to composite as\n    // base * (1 - alpha) + light instead of darkening what lies under the glare. Overlapping\n    // quads accumulate coverage past 1, so it is clamped.\n    let alpha = clamp(max(backdrop.a, screenStars.a), 0.0, 1.0);\n\n    return vec4<f32>(backdrop.rgb + screenStars.rgb / max(alpha, 0.0001), alpha);\n  }\n");
P({
	type: "starfield",
	updateLive: (e, t) => {
		e.applyLayerParams(t), e.scheduleResourceBake(t.id, t.params);
	},
	wgsl: {
		collect: Da,
		createParameterDeclarations: (e) => e.map((e) => `,
      ${e.parameterName}: vec4<f32>`).join(""),
		createSampleExpression: (e, t, n) => {
			let r = n.bindingsByLayerId.get(e.id);
			return r ? `effectColor = ${r.parameterName};` : cn();
		},
		createSampleNodes: ({ bindings: e, direction: t, imageTextures: n, resourceTextures: r }) => {
			let i = n, a = /* @__PURE__ */ new Map(), o = Object.fromEntries(e.map((e) => {
				let n = Ma({ direction: t }), o = Qe(ka(i, e.layer), n).setName(`starfieldTexture${e.index}`);
				o.getUniformHash = () => `skybox-starfield-texture:${e.layer.id}`;
				let s = Qe(r.get(e.layer.id) ?? pr, Ke).setName(`starfieldScreenTexture${e.index}`);
				s.getUniformHash = () => `skybox-starfield-screen-texture:${e.layer.id}`;
				let c = Na({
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
function Pa(e, t, n = {}) {
	let r = ge(t.type);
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
function Fa(e, t, n = {}) {
	return t.filter((e) => e.enabled).reverse().reduce((t, r) => {
		let i = r.type === "group" ? [...Fa(e, r.children, n), 1] : Pa(e, r, n), a = N(i[3] * (r.opacity / 100));
		return j(t, [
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
function Ia(e, t) {
	for (let n of e) if (n.type === "group") {
		if (n.id === t) return n;
		let e = Ia(n.children, t);
		if (e) return e;
	}
	return null;
}
function La(e, t, n = {}) {
	let r = $t(e), i = n.targetGroupId ? Ia(r.nodes, n.targetGroupId) : null;
	return Fa(t, n.targetGroupId ? i ? [i] : [] : r.nodes, n);
}
//#endregion
//#region src/baking/bake.ts
var Ra = 1024, za = "0.1.1", Ba = /* @__PURE__ */ new Map(), Va = /* @__PURE__ */ new Map();
function Ha(e = {}) {
	let t = Math.max(.1, e.dpr ?? 1), n = Math.max(1, Math.floor((e.width ?? 1024) * t)), r = Math.max(1, Math.floor((e.height ?? n / 2) * t));
	return {
		cache: e.cache ?? !0,
		dpr: t,
		height: r,
		targetGroupId: e.targetGroupId,
		width: n
	};
}
function Ua(e, t) {
	return ne(JSON.stringify({
		manifest: e,
		options: t,
		runtimeVersion: za
	}));
}
function Wa() {
	Ba.clear(), Va.clear();
}
function Ga(e, t = []) {
	return e.forEach((e) => {
		if (e.enabled) {
			if (e.type === "group") {
				Ga(e.children, t);
				return;
			}
			e.type === "starfield" && t.push(e);
		}
	}), t;
}
function Ka(e, t) {
	for (let n of e) {
		if (n.type !== "group") continue;
		if (n.id === t) return n;
		let e = Ka(n.children, t);
		if (e) return e;
	}
	return null;
}
function qa(e) {
	return e.some((e) => e.enabled && (e.type === "moon" || e.type === "group" && qa(e.children)));
}
function Ja(e, t, n, r, i) {
	let a = Ga(r ? Ka(e.nodes, r)?.children ?? [] : e.nodes);
	if (a.length === 0) return;
	let o = /* @__PURE__ */ new Map();
	return a.forEach((e) => {
		let r = i?.get(e.id);
		if (r) {
			o.set(e.id, r);
			return;
		}
		let a = oe(e.params, t, n), s = Va.get(a), c = s ?? O(e.params, t, n);
		s || Va.set(a, c), o.set(e.id, c);
	}), o;
}
function Ya(e, t = {}) {
	let n = $t(e), r = Ha(t);
	if (qa(r.targetGroupId ? Ka(n.nodes, r.targetGroupId)?.children ?? [] : n.nodes)) throw Error("Moon layers require WebGPU compute and are not supported by the CPU baker.");
	let i = r.cache ? Ua(n, r) : null;
	if (i) {
		let e = Ba.get(i);
		if (e) return {
			...e,
			data: new Uint8ClampedArray(e.data)
		};
	}
	let { height: a, targetGroupId: o, width: s } = r, c = Ja(n, s, a, o, t.starfieldBakes), l = new Uint8ClampedArray(s * a * 4);
	for (let e = 0; e < a; e += 1) {
		let t = (e + .5) / a;
		for (let r = 0; r < s; r += 1) {
			let [i, u, d] = he(La(n, g((r + .5) / s, t), {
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
	return i && Ba.set(i, {
		...u,
		data: new Uint8ClampedArray(l)
	}), u;
}
//#endregion
//#region src/skybox/equirect-orientation.ts
var Xa = "\n  let n = normalize(direction);\n  let longitude = atan2(n.x, -n.z);\n  let latitude = asin(clamp(n.y, -1.0, 1.0));\n  let fullUv = vec2<f32>(\n    longitude / 6.283185307179586 + 0.5,\n    latitude / 3.141592653589793 + 0.5\n  );\n", Za = W(`
  fn skyboxStudioDirectionToEquirectUv(direction: vec3<f32>) -> vec2<f32> {
    ${Xa}
    return fullUv;
  }
`);
W("\n  fn skyboxStudioEquirectUvToDirection(uv: vec2<f32>) -> vec3<f32> {\n    let lambda = (uv.x - 0.5) * 6.283185307179586;\n    let phi = (uv.y - 0.5) * 3.141592653589793;\n    let cosPhi = cos(phi);\n\n    return normalize(vec3<f32>(cosPhi * sin(lambda), sin(phi), -cosPhi * cos(lambda)));\n  }\n");
var Qa = W("\n  fn skyboxStudioCoverageUvToDirection(\n    quadUv: vec2<f32>,\n    uvMin: vec2<f32>,\n    uvSize: vec2<f32>,\n    flipV: f32\n  ) -> vec3<f32> {\n    let v = mix(quadUv.y, 1.0 - quadUv.y, flipV);\n    // fract on U so a band straddling the +/-180 seam (uvMin + uvSize > 1) wraps correctly.\n    let u = fract(uvMin.x + quadUv.x * uvSize.x);\n    let uv = vec2<f32>(u, uvMin.y + v * uvSize.y);\n    let lambda = (uv.x - 0.5) * 6.283185307179586;\n    let phi = (uv.y - 0.5) * 3.141592653589793;\n    let cosPhi = cos(phi);\n\n    return normalize(vec3<f32>(cosPhi * sin(lambda), sin(phi), -cosPhi * cos(lambda)));\n  }\n"), $a = W(`
  fn skyboxStudioCoverageSampleUv(
    direction: vec3<f32>,
    uvMin: vec2<f32>,
    uvSize: vec2<f32>,
    fullAxis: vec2<f32>,
    edgeFalloff: vec2<f32>
  ) -> vec3<f32> {
    ${Xa}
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
`), eo = 2;
function to(e) {
	return new F.Vector2(2 / Math.max(1, e.config.azimuthSpanDeg), 2 / Math.max(1, e.config.altitudeSpanDeg));
}
function no(e) {
	return new F.Vector2(+!!e.wrapsHorizontally, +(e.config.altitudeSpanDeg >= 179.999));
}
var ro = /* @__PURE__ */ new WeakMap(), io = !1;
function ao(e) {
	let t = e;
	return !!(t && typeof t.render == "function" && typeof t.setRenderTarget == "function" && typeof t.getRenderTarget == "function" && typeof t.readRenderTargetPixelsAsync == "function");
}
function oo(e) {
	if (!ao(e)) return io || (io = !0, console.warn("skybox-studio-runtime: renderer cannot read back pixels, assuming no equirect V flip.")), Promise.resolve({ flipV: !1 });
	let t = ro.get(e);
	if (t) return t;
	let n = so(e).catch((e) => (console.warn("skybox-studio-runtime: equirect orientation probe failed.", e), { flipV: !1 }));
	return ro.set(e, n), n;
}
async function so(e) {
	let t = new F.Scene(), n = new F.OrthographicCamera(-1, 1, 1, -1, 0, 1), r = new F.PlaneGeometry(2, 2), i = co(4, 4), a = co(1, 1), o = new st(), s = He.xy.mul(.5).add(.5);
	o.side = F.DoubleSide, o.depthTest = !1, o.depthWrite = !1, o.colorNode = tt(s.y, s.y, s.y, 1);
	let c = new st();
	c.side = F.DoubleSide, c.depthTest = !1, c.depthWrite = !1;
	let l = e.getRenderTarget(), u = e.autoClear;
	try {
		let s = new F.Mesh(r, o);
		s.frustumCulled = !1, t.add(s), e.autoClear = !0, e.setRenderTarget(i), e.render(t, n), c.colorNode = Qe(i.texture, H(.5, 1)), s.material = c, e.setRenderTarget(a), e.render(t, n);
		let l = await e.readRenderTargetPixelsAsync(a, 0, 0, 1, 1), u = new Uint8Array(l.buffer, l.byteOffset, l.byteLength);
		return t.remove(s), { flipV: u[0] < 128 };
	} finally {
		e.setRenderTarget(l), e.autoClear = u, i.dispose(), a.dispose(), r.dispose(), o.dispose(), c.dispose();
	}
}
function co(e, t) {
	let n = new F.RenderTarget(e, t, {
		depthBuffer: !1,
		format: F.RGBAFormat,
		generateMipmaps: !1,
		magFilter: F.NearestFilter,
		minFilter: F.NearestFilter,
		stencilBuffer: !1,
		type: F.UnsignedByteType
	});
	return n.texture.colorSpace = F.NoColorSpace, n.texture.generateMipmaps = !1, n;
}
//#endregion
//#region src/skybox/composition.ts
function lo(e) {
	return e.filter((e) => e.enabled).reverse();
}
function uo(e) {
	return { opacity: N(e.opacity / 100) };
}
function fo(e) {
	return `select(1.055 * pow(${e}, ${an(1 / 2.4)}) - ${an(.055)}, ${e} * 12.92, ${e} <= ${an(.0031308)})`;
}
function po(e) {
	return `select(pow((${e} + ${an(.055)}) / ${an(1.055)}, ${an(2.4)}), ${e} / 12.92, ${e} <= ${an(.04045)})`;
}
function mo(e) {
	let t = an(1), n = an(.5), r = an(0), i = "blendSource", a = "blendBackdrop";
	switch (e) {
		case "darken": return `min(${a}, ${i})`;
		case "multiply": return `${a} * ${i}`;
		case "color-burn": return sn(`${a} == ${t}`, t, sn(`${i} == ${r}`, r, `${t} - min(${t}, (${t} - ${a}) / ${i})`));
		case "lighten": return `max(${a}, ${i})`;
		case "screen": return `${a} + ${i} - ${a} * ${i}`;
		case "color-dodge": return sn(`${a} == ${r}`, r, sn(`${i} == ${t}`, t, `min(${t}, ${a} / (${t} - ${i}))`));
		case "overlay": return sn(`${a} <= ${n}`, `2.0 * ${a} * ${i}`, `${t} - 2.0 * (${t} - ${a}) * (${t} - ${i})`);
		case "soft-light": return sn(`${i} <= ${n}`, `${a} - (${t} - 2.0 * ${i}) * ${a} * (${t} - ${a})`, `${a} + (2.0 * ${i} - ${t}) * (softLightD - ${a})`);
		case "hard-light": return sn(`${i} <= ${n}`, `2.0 * ${a} * ${i}`, `${a} + (2.0 * ${i} - ${t}) - ${a} * (2.0 * ${i} - ${t})`);
		case "difference": return `abs(${a} - ${i})`;
		case "exclusion": return `${a} + ${i} - 2.0 * ${a} * ${i}`;
		default: return i;
	}
}
function ho() {
	return `let softLightD = ${sn("blendBackdrop <= vec3<f32>(0.25)", "((16.0 * blendBackdrop - vec3<f32>(12.0)) * blendBackdrop + vec3<f32>(4.0)) * blendBackdrop", "sqrt(blendBackdrop)")};`;
}
function go(e) {
	return e === "normal" ? "let blendedColor = clamp(effectColor.rgb, vec3<f32>(0.0), vec3<f32>(1.0));" : `let blendSourceLinear = clamp(effectColor.rgb, vec3<f32>(0.0), vec3<f32>(1.0));
        let blendBackdropLinear = clamp(composedColor, vec3<f32>(0.0), vec3<f32>(1.0));
        let blendBackdrop = ${fo("blendBackdropLinear")};
        let blendSource = ${fo("blendSourceLinear")};
        ${e === "soft-light" ? ho() : ""}
        let blendedSrgb = clamp(${mo(e)}, vec3<f32>(0.0), vec3<f32>(1.0));
        let blendedColor = ${po("blendedSrgb")};`;
}
function _o(e, t, n, r = 0) {
	return lo(e).map((e, i) => {
		let a = e.type === "group" ? `effectColor = vec4<f32>(groupColor${r}_${i}, 1.0);` : yo(e, n), o = `groupColor${r}_${i}`, s = t.get(e.id), c = s ? `${s.parameterPrefix}Opacity` : q(e.opacity / 100);
		return `{
        ${e.type === "group" ? `${on(o, "vec3<f32>", "vec3<f32>(0.0)")}
        {
          ${on("previousComposedColor", "vec3<f32>", "composedColor")}
          composedColor = vec3<f32>(0.0);
          ${_o(e.children, t, n, r + 1)}
          ${o} = composedColor;
          composedColor = previousComposedColor;
        }` : ""}
        ${on("effectColor", "vec4<f32>", "vec4<f32>(0.0)")}
        ${a}
        let sourceAlpha = clamp(effectColor.a * ${c}, 0.0, 1.0);
        ${go(e.blendMode)}
        composedColor = clamp(
          blendedColor * sourceAlpha + composedColor * (1.0 - sourceAlpha),
          vec3<f32>(0.0),
          vec3<f32>(1.0)
        );
      }`;
	}).join("\n");
}
function vo(e) {
	return new Map(e.map((e) => [e.layer.id, e]));
}
function yo(e, t) {
	let n = t.adapters.get(e.type);
	return n ? n.adapter.createSampleExpression(e, "wgsl", { bindingsByLayerId: n.bindingsByLayerId }) : cn();
}
//#endregion
//#region src/skybox/materials.ts
function bo(e) {
	return e.map((e) => {
		let t = uo(e.node);
		return {
			nodeId: e.node.id,
			opacity: V(t.opacity)
		};
	});
}
function xo(e, t) {
	for (let n of e) if (n.enabled) {
		if (n.id === t) return n;
		if (n.type === "group") {
			let e = xo(n.children, t);
			if (e) return e;
		}
	}
	return null;
}
function So(e, t) {
	e.forEach((e) => {
		let n = xo(t.nodes, e.nodeId);
		if (!n) return;
		let r = uo(n);
		e.opacity.value = r.opacity;
	});
}
function Co(e, t) {
	let n = e.find((e) => e.nodeId === t.id);
	if (!n) return;
	let r = uo(t);
	n.opacity.value = r.opacity;
}
function wo(e, t) {
	e.userData.applyCompositionParams = t;
}
function To(e, t) {
	e.userData.applyLayerComposition = t;
}
function Eo(e) {
	let t = [];
	function n(e) {
		lo(e).forEach((e) => {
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
function Do(e) {
	return new Map(e.map((e) => [e.node.id, e]));
}
function Oo() {
	return v().map((e) => e.wgsl).filter((e) => !!e);
}
function ko(e, t, n, r, i, a, o, s) {
	let c = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), u = {}, d = {};
	return Oo().forEach((a) => {
		let f = a.collect(e.nodes), p = a.createUniforms(f), m = a.createSampleNodes?.({
			bindings: f,
			direction: t,
			imageTextures: a.type === "starfield" ? r : n,
			resourceTextures: a.type === "clouds" ? o : a.type === "moon" ? s : a.type === "starfield" ? i : /* @__PURE__ */ new Map(),
			uniforms: p
		}), h = {
			adapter: a,
			bindings: f,
			bindingsByLayerId: vo(f),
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
function Ao(e, t) {
	return e.adapters.get(t);
}
function jo(e, t) {
	e.forEach((e) => {
		if (e.enabled) {
			if (e.type === "group") {
				jo(e.children, t);
				return;
			}
			t(e);
		}
	});
}
function Mo(e, t) {
	let n = e.adapters.get(t.type);
	n && n.adapter.updateUniforms(n.uniforms, t);
}
function No(e, t, n) {
	let r = Do(n), i = _o(e.nodes, r, t);
	return W(`
    fn skyboxStudioSample(
      direction: vec3<f32>${Array.from(t.adapters.values()).map((e) => e.adapter.createParameterDeclarations(e.bindings)).join("")}${n.map((e) => `,
      ${e.parameterPrefix}Opacity: f32`).join("")}
    ) -> vec4<f32> {
      var composedColor = vec3<f32>(0.0);
      ${i}
      return vec4<f32>(composedColor, 1.0);
    }
  `);
}
function Po(e, t, n, r, i, a, o, s) {
	let c = Eo(e.nodes), l = bo(c), u = ko(e, t, n, r, i, a, o, s), d = Ao(u, "image"), f = d?.uniforms ?? [], p = d?.samples, m = Ao(u, "starfield")?.samples;
	return {
		colorNode: No(e, u, c)({
			direction: t,
			...u.sampleParameters,
			...Object.fromEntries(c.map((e) => [`${e.parameterPrefix}Opacity`, l[e.index].opacity]))
		}),
		compositionUniforms: l,
		imageSamples: p,
		imageUniforms: f,
		layerRuntime: u,
		starfieldSamples: m
	};
}
function Fo() {
	let e = Ke.mul(2).sub(1), t = De.mul(tt(e.x, e.y.negate(), 1, 1)), n = t.xyz.div(t.w), r = Oe.mul(tt(n, 0)).xyz;
	return Ve(r);
}
function Io(e, t, n, r, i, a, o, s, c) {
	let l = new st(), u = be(() => {
		let e = Be;
		return e.z.assign(e.w), e;
	})();
	l.side = F.BackSide, l.depthTest = !1, l.depthWrite = !1, l.vertexNode = u;
	let { colorNode: d, compositionUniforms: f, imageSamples: p, imageUniforms: m, layerRuntime: h, starfieldSamples: g } = Po(e, Fo(), n, r, i, a, o, s), _ = c ? v().flatMap((e) => {
		let n = h.adapters.get(e.type);
		if (!e.wgslEditorOverlay || !n) return [];
		let r = n.bindings;
		return [{
			bindings: r,
			editorUniforms: oi(r, t)
		}];
	}) : [], y = d;
	return _.forEach(({ bindings: e, editorUniforms: t }) => {
		e.forEach((e, n) => {
			let r = h.editorProjectionByLayerId.get(e.layer.id);
			r && (y = li({
				color: y,
				activeValue: t[n].active,
				uv: r.uv,
				valid: r.valid
			}));
		});
	}), l.colorNode = y, _.length > 0 && ci(l, (e) => {
		_.forEach(({ editorUniforms: t }) => si(t, e));
	}), l.userData.webGpuLayerRuntime = h, l.userData.applyLayerParams = (e) => Mo(h, e), wo(l, (e) => So(f, e)), To(l, (e) => Co(f, e)), Cr(l, (e, t) => Sr(m, e, t)), l.userData.applyImageTextures = (e) => kr(p?.sampleData ?? /* @__PURE__ */ new Map(), e), l.userData.applyStarfieldTextures = (e) => Aa(g?.sampleData ?? /* @__PURE__ */ new Map(), e), l.userData.applyStarfieldScreenTextures = (e) => ja(g?.sampleData ?? /* @__PURE__ */ new Map(), e), l.userData.applyCloudFieldTextures = (e) => {
		Ln(h.adapters.get("clouds")?.samples, e);
	}, l.userData.applyMoonTextures = (e) => {
		Gr(h.adapters.get("moon")?.samples, e);
	}, l.userData.applyTime = (e) => {
		h.adapters.forEach((t) => {
			t.adapter.updateTime?.(t.uniforms, e);
		});
	}, l.userData.debugImageTextureSlots = h.textureSlotsByLayerId, l.userData.debugStarfieldScreenTextureSlots = Object.fromEntries(Array.from(g?.sampleData.entries() ?? []).map(([e, t]) => [e, t.screenTextureNode])), l.userData.debugStarfieldSampleNodes = Object.fromEntries(Array.from(g?.sampleData.entries() ?? []).map(([e, t]) => [e, t.sampleNode])), l;
}
function Lo(e, t, n, r, i, a = {}) {
	let s = new st();
	s.side = F.DoubleSide, s.depthTest = !1, s.depthWrite = !1;
	let c = u(o(a.coverage)), l = He.xy.mul(.5).add(.5), { colorNode: d } = Po(e, Ve(Qa({
		flipV: +!!a.flipY,
		quadUv: l,
		uvMin: H(c.uvMin.x, c.uvMin.y),
		uvSize: H(c.uvSize.x, c.uvSize.y)
	})), t, n, /* @__PURE__ */ new Map(), /* @__PURE__ */ new Map(), r, i);
	return s.colorNode = d, s;
}
function Ro({ coverage: e, remainderTexture: t, texture: n }) {
	let r = new st(), i = be(() => {
		let e = Be;
		return e.z.assign(e.w), e;
	})(), a = Fo();
	if (r.side = F.BackSide, r.depthTest = !1, r.depthWrite = !1, r.fog = !1, r.vertexNode = i, y(e) || !t) return r.colorNode = Qe(n, H(Za({ direction: a }))), r;
	let o = to(e), s = no(e), c = u(e), l = $a({
		direction: a,
		edgeFalloff: H(o.x, o.y),
		fullAxis: H(s.x, s.y),
		uvMin: H(c.uvMin.x, c.uvMin.y),
		uvSize: H(c.uvSize.x, c.uvSize.y)
	}), d = Qe(n, H(l.x, l.y)), f = Qe(t, H(Za({ direction: a }))), p = l.z;
	return r.colorNode = d.mul(p).add(f.mul(p.oneMinus())), r;
}
function zo(e, t) {
	if (typeof document < "u") {
		let n = document.createElement("canvas");
		return n.width = e, n.height = t, n;
	}
	return new OffscreenCanvas(e, t);
}
function Bo(e, t = {}) {
	let n = Ya(e, t), r = zo(n.width, n.height), i = r.getContext("2d");
	if (!i || !("putImageData" in i)) throw Error("Skybox runtime: unable to create a 2D canvas context for baking.");
	i.putImageData(new ImageData(n.data, n.width, n.height), 0, 0);
	let a = new F.CanvasTexture(r);
	return a.mapping = F.EquirectangularReflectionMapping, a.wrapS = F.RepeatWrapping, a.wrapT = F.ClampToEdgeWrapping, a.colorSpace = F.SRGBColorSpace, a.flipY = !1, a.needsUpdate = !0, a;
}
function Vo(e) {
	return Ro({
		coverage: o(),
		remainderTexture: null,
		texture: e
	});
}
function Ho(e) {
	return e === "static" || e === "baked-texture" ? "static" : "dynamic";
}
function Uo(e, t, n) {
	let r = (e) => e.type === "group" ? {
		children: e.children.map(r),
		enabled: e.enabled,
		id: e.id,
		type: e.type
	} : {
		blendMode: e.blendMode,
		enabled: e.enabled,
		id: e.id,
		topology: ge(e.type)?.getTopologyKey?.(e) ?? null,
		type: e.type
	};
	return JSON.stringify({
		editorPresentationEnabled: n,
		geometry: e.geometry?.type ?? Kt.type,
		nodes: e.nodes.map(r),
		renderMode: t
	});
}
function Wo(e, t) {
	for (let n of e) {
		if (n.id === t) return n;
		if (n.type === "group") {
			let e = Wo(n.children, t);
			if (e) return e;
		}
	}
	return null;
}
//#endregion
//#region src/layer-addons/builtins/moon/photometry.ts
var Go = {
	b: .23,
	c: .37,
	oppositionAmplitude: 1.7,
	oppositionWidth: .08,
	singleScatteringAlbedo: .42
}, Ko = {
	b: .26,
	c: .08,
	oppositionAmplitude: 2,
	oppositionWidth: .05,
	singleScatteringAlbedo: .24
}, qo = {
	b: .24,
	c: .32,
	oppositionAmplitude: 1.7,
	oppositionWidth: .07,
	singleScatteringAlbedo: .38
}, Jo = 23.4 * Math.PI / 180, Yo = .266 * Math.PI / 180, Xo = .434 * (6371 / 384400) ** 2, Y = 1e-10;
function Zo(e, t, n) {
	return Math.min(n, Math.max(t, e));
}
function Qo(e, t) {
	return (1 + 2 * e) / (1 + 2 * e * t);
}
function $o({ cosPhase: e, material: t, mu: n, mu0: r }) {
	if (r = Zo(r, 0, 1), n = Zo(n, 0, 1), r <= Y || n <= Y) return 0;
	let i = Math.acos(Zo(e, -1, 1)), a = Math.cos(i), o = Math.tan(i / 2), s = t.oppositionAmplitude / (1 + o / t.oppositionWidth), c = t.b * t.b, l = 1 - c, u = l / Math.max((1 - 2 * t.b * a + c) ** 1.5, Y), d = l / Math.max((1 + 2 * t.b * a + c) ** 1.5, Y), f = .5 * (1 + t.c) * u + .5 * (1 - t.c) * d, p = Jo, m = Math.cos(p), h = Math.sin(p), g = m / Math.max(h, Y), _ = g * g, v = h / Math.max(m, Y), y = Math.sqrt(1 + Math.PI * v * v), b = 1 / y, x = Math.sqrt(Math.max(1 - r * r, 0)), S = r / Math.max(x, Y), C = Math.exp(-_ * S * S / Math.PI), w = Math.exp(-2 * g * S / Math.PI), ee = b * (r + x * v * C / Math.max(2 - w, Y)), T = Math.sqrt(Math.max(1 - n * n, 0)), E = n / Math.max(T, Y), D = Math.exp(-_ * E * E / Math.PI), O = Math.exp(-2 * g * E / Math.PI), k = b * (n + T * v * D / Math.max(2 - O, Y)), A = x * T, te = A <= Y ? 1 : Zo((a - n * r) / A, -1, 1), ne = Math.acos(te), j = ne / 2, re = j >= Math.PI / 2 ? 0 : Math.exp(-2 * Math.tan(j)), ie = Math.sin(j) ** 2, ae = ne / Math.PI, M, oe, se;
	if (r >= n) {
		se = b * r / Math.max(ee, Y);
		let e = Math.max(2 - O - ae * w, Y), t = ie * C;
		M = b * (r + x * v * (te * D + t) / e), oe = b * (n + T * v * (D - t) / e);
	} else {
		se = b * n / Math.max(k, Y);
		let e = Math.max(2 - w - ae * O, Y), t = ie * D;
		M = b * (r + x * v * (C - t) / e), oe = b * (n + T * v * (te * C + t) / e);
	}
	M = Math.max(M, Y), oe = Math.max(oe, Y);
	let ce = Math.sqrt(Math.max(1 - t.singleScatteringAlbedo, 0)), N = Qo(M, ce) * Qo(oe, ce), le = (1 + s) * f - 1 + N, ue = t.singleScatteringAlbedo / 4 * M / (M + oe) * le, de = oe * r / Math.max(k * ee * y * (1 - re + re * se), Y);
	return Math.max(ue * de, 0);
}
var es = $o({
	cosPhase: 1,
	material: qo,
	mu: 1,
	mu0: 1
}), { Fn: ts, float: X, vec3: ns, vec4: rs, Loop: is, floor: as, fract: os, sin: ss, exp: cs, dot: ls, length: us, min: ds, max: fs, mix: ps, smoothstep: ms, clamp: hs, pow: gs, mx_fractal_noise_float: _s, mx_noise_float: vs } = ye, ys = /* @__PURE__ */ ts(([e]) => os(ss(rs(ls(e, ns(127.1, 311.7, 74.7)), ls(e, ns(269.5, 183.3, 246.1)), ls(e, ns(113.5, 271.9, 124.6)), ls(e, ns(419.2, 371.9, 168.2)))).mul(43758.5453123))), bs = /* @__PURE__ */ ts(([e, t, n, r]) => {
	let i = e.mul(t).add(r), a = as(i), o = X(0).toVar(), s = X(0).toVar(), c = X(0).toVar(), l = X(0).toVar();
	return is(27, ({ i: e }) => {
		let t = X(e), r = ns(t.mod(3).sub(1), t.div(3).floor().mod(3).sub(1), t.div(9).floor().sub(1)), u = a.add(r), d = ys(u), f = u.add(d.xyz), p = us(i.sub(f)), m = gs(d.w, X(2.2)).mul(.62).add(.14), h = os(d.x.mul(7.13).add(d.z.mul(3.71))), g = p.div(m), _ = hs(g, 0, 1), v = _.mul(_).oneMinus().negate(), y = g.sub(1), b = cs(y.mul(y).mul(-26)).mul(ms(0, .45, g)), x = ms(2.6, 1.05, g).mul(ms(.95, 1.2, g)), S = n.mul(ps(X(.5), X(1), h));
		o.assign(ds(o, v.mul(S))), s.addAssign(b.mul(S).mul(.45)), c.addAssign(x.mul(S).mul(.1));
		let C = gs(vs(i.sub(f).div(fs(p, 1e-4)).mul(9).add(u)).mul(.5).add(.5), X(4)).mul(ms(7, 1.1, g));
		l.addAssign(b.add(C.mul(.8)).mul(ms(.55, .95, h)));
	}), rs(o.add(s).add(c), s, l, X(0));
});
function xs(e, t) {
	let n = bs(e, t.craterFreq, t.craterDepth, ns(0, 0, 0)), r = bs(e, t.craterFreq.mul(2.7), t.craterDepth.mul(.45), ns(11.3, 4.7, 19.1)), i = bs(e, t.craterFreq.mul(7.1), t.craterDepth.mul(.18), ns(31.7, 23.9, 7.5)), a = _s(e.mul(1.7).add(ns(5, 1.7, 9.3)), 4, 2, .55).mul(.5).add(.5), o = ps(X(.78), X(.18), t.maria), s = ms(o, o.add(.13), a), c = _s(e.mul(t.craterFreq.mul(16)), 4, 2, .5).mul(t.regolith).mul(t.craterDepth).mul(.28), l = n.x.add(r.x.mul(ps(X(1), X(.45), s))).add(i.x.mul(ps(X(1), X(.2), s))).add(c.mul(ps(X(1), X(.4), s))).sub(s.mul(t.mariaDepth)), u = n.z.add(r.z.mul(.7)).add(i.z.mul(.4));
	return rs(l, _s(e.mul(3.1).add(ns(17, 3, 21)), 3, 2, .5).mul(.07), s, u);
}
function Ss(e, t, n) {
	let r = t.cos(), i = t.sin(), a = ns(e.x, e.y.mul(r).sub(e.z.mul(i)), e.y.mul(i).add(e.z.mul(r))), o = n.cos(), s = n.sin();
	return ns(a.x.mul(o).add(a.z.mul(s)), a.y, a.z.mul(o).sub(a.x.mul(s)));
}
//#endregion
//#region src/layer-addons/builtins/moon/tsl/cartoon.ts
var { float: Cs, vec2: ws, vec3: Ts, vec4: Es, Loop: Ds, acos: Os, sqrt: ks, cos: As, sin: js, dot: Ms, abs: Ns, min: Ps, max: Fs, mix: Is, smoothstep: Ls, clamp: Rs, normalize: zs, step: Bs, length: Vs, pow: Hs, mx_fractal_noise_float: Us, mx_noise_float: Ws } = ye, Gs = 2.399963229728653;
function Ks(e, t, n, r, i, a, o, s) {
	let c = Us(t.mul(2.3).add(Ts(5, 1.7, 9.3)), 4, 2.2, .5).mul(.5).add(.5), l = Is(Cs(.7), Cs(.34), s.maria), u = Ls(l, l.add(.05), c), d = Is(s.baseColor, s.mareColor, u), f = Cs(0).toVar(), p = Cs(0).toVar(), m = Fs(s.cartoonCraters, 1);
	Ds(64, ({ i: e }) => {
		let n = Cs(e), i = Bs(n, m.sub(.5)), o = n.mul(2).add(1).div(m).oneMinus(), c = ks(Fs(o.mul(o).oneMinus(), 0)), l = n.mul(Gs), u = Ts(As(l).mul(c), o, js(l).mul(c)), d = ys(Ts(n, n.mul(.37), 3.1)), h = zs(u.add(d.xyz.sub(.5).mul(.22))), g = s.cartoonCraterSize.mul(Hs(d.w, Cs(1.9)).mul(1.5).add(.16)), _ = zs(t.sub(h.mul(Ms(t, h))).add(1e-5)), v = Os(Rs(Ms(t, h), -1, 1)), y = Ws(_.mul(1.15).add(h.mul(11))), b = g.mul(Cs(1).add(y.mul(s.cartoonWobble))), x = Ls(b.mul(.94), b, v).oneMinus(), S = r.sub(h.mul(Ms(r, h))), C = Ms(_, zs(Is(a.sub(h.mul(Ms(a, h))), S, Ls(.25, .8, Vs(S)).mul(s.cartoonSunLean)).add(1e-5))), w = Ls(b.mul(.25), b.mul(.72), v).mul(x), ee = w.mul(Ls(-.5, .2, C).oneMinus()), T = w.mul(Ls(-.2, .5, C)), E = x.mul(.3).add(ee.mul(.45)).sub(T.mul(1.1));
		f.addAssign(E.mul(s.cartoonRelief).mul(i));
		let D = b.mul(.05).add(.003), O = Ns(v.sub(b)).div(D).oneMinus().clamp(0, 1);
		p.addAssign(O.mul(i));
	});
	let h = Ms(n, o).mul(.5).add(.5), g = Is(s.cartoonForm.oneMinus(), 1, Ls(.1, .95, h)), _ = Is(d.mul(Cs(1).add(f.clamp(-.8, .8))).mul(g), s.mareColor.mul(.22), Ps(p, 1).mul(s.cartoonOutline).clamp(0, 1)), v = s.cartoonSoftness.mul(.4).add(.012), y = Ms(n, i), b = zs(ws(i.x, i.y).add(1e-4)), x = Fs(s.cartoonShadowSize, .001), S = b.mul(Is(x.sub(1), x.add(1), s.phaseT).negate()), C = Is(y, Vs(e.sub(S)).sub(x), Ls(0, .15, s.cartoonShadowSize)), w = Ls(v.negate(), v, C), ee = Ls(v, v.add(.13), C).oneMinus().mul(w).mul(s.cartoonEdgeGlow), T = _.add(_.mul(ee)).mul(s.cartoonLightIntensity).add(_.mul(s.cartoonFill)), E = Is(Is(s.nightColor.mul(s.cartoonNightStrength), T, w), T, s.cartoonCrop), D = Is(Cs(1), w, s.cartoonCrop);
	return Es(E.mul(s.exposure), D);
}
//#endregion
//#region src/layer-addons/builtins/moon/tsl/hapke.ts
var { acos: qs, clamp: Js, cos: Ys, exp: Xs, float: Zs, max: Z, min: Qs, mix: $s, pow: ec, select: tc, sin: nc, sqrt: rc, step: ic, tan: ac } = ye, oc = Math.PI, Q = 1e-6;
function sc(e, t) {
	return e.mul(2).add(1).div(e.mul(t).mul(2).add(1));
}
function cc(e, t, n) {
	let r = (t, n) => $s(Zs(t), Zs(n), e), i = Js(n, 0, 1).mul(.25).add(1), a = r(Go.singleScatteringAlbedo, Ko.singleScatteringAlbedo).mul(t.clamp(-.07, .07).add(1)).mul(i).clamp(.02, .95);
	return {
		b: r(Go.b, Ko.b),
		c: r(Go.c, Ko.c),
		oppositionAmplitude: r(Go.oppositionAmplitude, Ko.oppositionAmplitude),
		oppositionWidth: r(Go.oppositionWidth, Ko.oppositionWidth),
		singleScatteringAlbedo: a
	};
}
function lc({ cosPhase: e, material: t, mu: n, mu0: r }) {
	let i = Js(r, 0, 1), a = Js(n, 0, 1), o = Js(e, -1, 1), s = qs(o), c = t.oppositionAmplitude.div(ac(s.mul(.5)).div(t.oppositionWidth).add(1)), l = t.b.mul(t.b), u = l.oneMinus(), d = u.div(ec(Z(Zs(1).sub(t.b.mul(o).mul(2)).add(l), Q), 1.5)), f = u.div(ec(Z(Zs(1).add(t.b.mul(o).mul(2)).add(l), Q), 1.5)), p = t.c.add(1).mul(.5).mul(d).add(t.c.oneMinus().mul(.5).mul(f)), m = Math.cos(Jo), h = Math.sin(Jo), g = m / h, _ = g * g, v = h / m, y = Math.sqrt(1 + oc * v * v), b = 1 / y, x = rc(Z(i.mul(i).oneMinus(), 0)), S = i.div(Z(x, Q)), C = Xs(S.mul(S).mul(-_ / oc)), w = Xs(S.mul(-2 * g / oc)), ee = i.add(x.mul(v).mul(C).div(Z(w.oneMinus().add(1), Q))).mul(b), T = rc(Z(a.mul(a).oneMinus(), 0)), E = a.div(Z(T, Q)), D = Xs(E.mul(E).mul(-_ / oc)), O = Xs(E.mul(-2 * g / oc)), k = a.add(T.mul(v).mul(D).div(Z(O.oneMinus().add(1), Q))).mul(b), A = x.mul(T), te = tc(A.lessThanEqual(Q), Zs(1), Js(o.sub(a.mul(i)).div(Z(A, Q)), -1, 1)), ne = qs(te), j = ne.mul(.5), re = Xs(ac(Qs(j, oc / 2 - 1e-4)).mul(-2)), ie = nc(j), ae = ie.mul(ie), M = ne.div(oc), oe = i.greaterThanEqual(a), se = tc(oe, i.mul(b).div(Z(ee, Q)), a.mul(b).div(Z(k, Q))), ce = Z(Zs(2).sub(O).sub(M.mul(w)), Q), N = ae.mul(C), le = i.add(x.mul(v).mul(te.mul(D).add(N)).div(ce)).mul(b), ue = a.add(T.mul(v).mul(D.sub(N)).div(ce)).mul(b), de = Z(Zs(2).sub(w).sub(M.mul(O)), Q), fe = ae.mul(D), pe = i.add(x.mul(v).mul(C.sub(fe)).div(de)).mul(b), me = a.add(T.mul(v).mul(te.mul(C).add(fe)).div(de)).mul(b), he = Z(tc(oe, le, pe), Q), P = Z(tc(oe, ue, me), Q), ge = rc(Z(t.singleScatteringAlbedo.oneMinus(), 0)), _e = sc(he, ge).mul(sc(P, ge)), ve = c.add(1).mul(p).sub(1).add(_e), F = t.singleScatteringAlbedo.mul(.25).mul(he.div(he.add(P))).mul(ve), ye = P.mul(i).div(Z(k.mul(ee).mul(y).mul(re.oneMinus().add(re.mul(se))), Q)), be = ic(Q, i).mul(ic(Q, a));
	return Z(F.mul(ye), 0).mul(be);
}
function uc(e) {
	return e.div(es);
}
function dc(e) {
	let t = Zs(oc).sub(e);
	return Z(nc(t).add(Zs(oc).sub(t).mul(Ys(t))).div(oc), 0).mul(Xo);
}
//#endregion
//#region src/layer-addons/builtins/moon/baker.ts
var { Fn: fc, instanceIndex: pc, uniform: $, textureStore: mc, textureLoad: hc, int: gc, float: _c, vec2: vc, vec3: yc, vec4: bc, ivec2: xc, floor: Sc, sqrt: Cc, length: wc, dot: Tc, min: Ec, max: Dc, mix: Oc, clamp: kc, smoothstep: Ac, normalize: jc, acos: Mc } = ye, Nc = 24, Pc = .76 * 2.6, Fc = Math.tan(Yo), Ic = class {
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
		let t = this.U, n = (t, n) => vc(t.add(.5).div(e), n.add(.5).div(e)).sub(.5).mul(2 / Mr), r = (t) => xc(kc(Sc(t.mul(Mr * .5).add(.5).mul(e)), vc(0), vc(e - 1))), i = (e) => hc(this.terrainTex, r(e)).x, a = (t, n) => xc(kc(t, gc(0), gc(e - 1)), kc(n, gc(0), gc(e - 1))), o = () => {
			let t = gc(pc.mod(e)), r = gc(pc.div(e)), i = n(_c(t), _c(r)), a = wc(i), o = i.div(Dc(a, 1)), s = Cc(Dc(Tc(o, o).oneMinus(), 0));
			return {
				x: t,
				y: r,
				p: i,
				r: a,
				pc: o,
				z: s,
				n: yc(o.x, o.y, s)
			};
		}, s = fc(() => {
			let { x: e, y: n, n: r } = o(), i = Ss(r, t.tilt, t.rotation);
			mc(this.terrainTex, xc(e, n), xs(i, t)).toWriteOnly();
		})().compute(e * e), c = fc(() => {
			let { x: t, y: n, pc: r, z: i, n: s } = o(), c = (e, t) => hc(this.terrainTex, a(e, t)).x, l = 2 / (e * Mr), u = c(t.add(1), n).sub(c(t.sub(1), n)).div(2 * l), d = c(t, n.add(1)).sub(c(t, n.sub(1))).div(2 * l), f = Dc(i, .06), p = f.mul(f), m = r.x, h = r.y, g = p.add(h.mul(h)).mul(u).sub(m.mul(h).mul(d)), _ = p.add(m.mul(m)).mul(d).sub(m.mul(h).mul(u)), v = yc(g, _, g.mul(m).add(_.mul(h)).div(f).negate()), y = Ac(0, .22, i), b = jc(s.sub(v.mul(y)));
			mc(this.deriveTex, xc(t, n), bc(b, 1)).toWriteOnly();
		})().compute(e * e), l = fc(() => {
			let { x: n, y: r, r: a, pc: s, n: c } = o(), l = hc(this.terrainTex, xc(n, r)), u = hc(this.deriveTex, xc(n, r)), d = l.x, f = l.y, p = l.z, m = l.w.mul(t.rays), h = u.xyz, g = t.sunDir, _ = yc(0, 0, 1), v = Tc(h, g), y = Tc(c, g), b = Tc(h, _), x = kc(Tc(g, _), -1, 1), S = Mc(x), C = cc(p, f, m), w = jc(g.sub(c.mul(y)).add(yc(1e-6, 0, 0))), ee = y.div(Cc(Dc(y.mul(y).oneMinus(), 1e-4))), T = kc(_c(Pc).div(Dc(t.craterFreq, .1)), .11, .4), E = t.shadowSoftness, D = E.mul(60).add(1), O = _c(1).toVar();
			for (let e = 1; e <= Nc; e++) {
				let t = T.mul(e / Nc), n = i(s.add(w.xy.mul(t))).sub(t.mul(t).mul(.5)), r = d.add(t.mul(ee)), a = Dc(t.mul(Fc).mul(D), 1e-5);
				O.assign(Ec(O, Ac(a.negate(), a, r.sub(n))));
			}
			let k = E.mul(.4), A = v.add(Cc(v.mul(v).add(k.mul(k)))).mul(.5), te = v.add(E.mul(Dc(A.sub(v), 0))), ne = E.mul(Ac(_c(-.25), _c(.15), y).oneMinus()), j = Oc(O, _c(1), ne), re = lc({
				cosPhase: x,
				material: C,
				mu: b,
				mu0: te
			}).mul(j), ie = lc({
				cosPhase: 1,
				material: C,
				mu: b,
				mu0: b
			}).mul(dc(S)), ae = yc(uc(re.add(ie)).mul(t.exposure)), M = Ac(1, 1 - 2 / (e * Mr) * 1.5, a);
			mc(this.outputTex, xc(n, r), bc(ae, M)).toWriteOnly();
		})().compute(e * e), u = fc(() => {
			let { x: n, y: r, p: i, r: a, n: s } = o(), c = Ss(s, t.tilt, t.rotation), l = Ss(t.sunDir, t.tilt, t.rotation), u = jc(yc(-.48, .62, .62)), d = Ss(u, t.tilt, t.rotation), f = Ks(i, c, s, l, t.sunDir, d, u, t), p = Ac(.93, 1, a), m = Oc(f.xyz, t.mareColor.mul(.22), p.mul(t.cartoonOutline)), h = Ac(1, 1 - 2 / (e * Mr) * 1.5, a).mul(f.w);
			mc(this.outputTex, xc(n, r), bc(m, h)).toWriteOnly();
		})().compute(e * e);
		this.realisticPasses = [
			s,
			c,
			l
		], this.cartoonPasses = [u];
	}
	setSun(e) {
		let t = Fr(e);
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
function Lc(e) {
	return !!(e && typeof e.computeAsync == "function");
}
function Rc(e) {
	return 2 ** Math.ceil(Math.log2(Math.max(1, e)));
}
function zc(e, t) {
	if (e.resolutionMode !== "auto") return Number(e.resolutionMode);
	let n = Math.max(e.placement.angularHeight, e.placement.angularWidth), r = Rc((t.kind === "equirect" ? n / Math.PI * Math.max(1, t.height) : Math.tan(n / 2) / Math.max(Math.tan(t.verticalFovRadians / 2), 1e-6) * Math.max(1, t.renderHeight)) / Mr);
	return Math.min(Bt, Math.max(128, r));
}
function Bc(e, t) {
	let n = Gt(e), { placement: r, resolutionMode: i, ...a } = n, o = Fr(n);
	return JSON.stringify({
		appearance: a,
		frameLight: o ? o.map((e) => Math.round(e * 8192) / 8192) : null,
		resolution: t
	});
}
function Vc(e, t = []) {
	return e.forEach((e) => {
		e.enabled && (e.type === "group" ? Vc(e.children, t) : e.type === "moon" && t.push(e));
	}), t;
}
var Hc = class {
	#e;
	#t = /* @__PURE__ */ new Map();
	#n = !1;
	constructor(e) {
		if (!Lc(e)) throw Error("Moon layers require a WebGPU renderer with compute support.");
		this.#e = e;
	}
	canBake() {
		return !this.#n;
	}
	async bakeLayer(e, t, n) {
		if (this.#n) throw Error("Moon bake service has been disposed.");
		let r = Gt(t), i = zc(r, n), a = {
			key: Bc(r, i),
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
		let n = Vc(e), r = new Set(n.map((e) => e.id));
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
				if ((!n || t.bakerResolution !== e.resolution) && (r = new Ic(this.#e, e.params), n = r), await n.bake(e.params), t.disposeRequested) {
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
function Uc(e) {
	return Lc(e) ? new Hc(e) : null;
}
//#endregion
//#region src/baking/skybox-gpu-bake.ts
function Wc(e) {
	let t = e;
	return !!(t && typeof t.render == "function" && typeof t.setRenderTarget == "function" && typeof t.getRenderTarget == "function");
}
function Gc(e) {
	return e.some((e) => e.enabled && (e.type === "moon" || e.type === "group" && Gc(e.children)));
}
function Kc(e, t, n, r, i) {
	let a = new F.RenderTarget(e, t, {
		depthBuffer: !1,
		format: F.RGBAFormat,
		generateMipmaps: i,
		magFilter: F.LinearFilter,
		minFilter: i ? F.LinearMipmapLinearFilter : F.LinearFilter,
		stencilBuffer: !1,
		type: n ? r ? F.FloatType : F.HalfFloatType : F.UnsignedByteType,
		wrapS: F.RepeatWrapping,
		wrapT: F.ClampToEdgeWrapping
	});
	return a.texture.name = "GPU baked skybox composition", a.texture.colorSpace = n ? F.LinearSRGBColorSpace : F.SRGBColorSpace, a.texture.generateMipmaps = i, i && (a.texture.anisotropy = 8), a;
}
var qc = class {
	#e;
	#t = new F.Scene();
	#n = new F.OrthographicCamera(-1, 1, 1, -1, 0, 1);
	#r = new F.PlaneGeometry(2, 2);
	#i;
	constructor(e) {
		this.#e = e, this.#i = Uc(e);
	}
	canBake() {
		return Wc(this.#e);
	}
	async prepareMoonTextures(e, t) {
		let n = $t(e);
		if (!Gc(n.nodes)) return /* @__PURE__ */ new Map();
		if (!this.#i) throw Error("Moon layers require WebGPU compute support for GPU export.");
		return this.#i.bakeManifest(n.nodes, {
			height: Math.max(1, Math.floor(t)),
			kind: "equirect"
		});
	}
	bakeRenderTarget(e, t) {
		let n = Math.max(1, Math.floor(t.width)), r = Math.max(1, Math.floor(t.height)), i = $t(e);
		if (Gc(i.nodes) && !t.moonTextures) throw Error("Moon textures are not prepared. Await prepareMoonTextures() before bakeRenderTarget().");
		let a = t.cloudFieldTextures ? null : /* @__PURE__ */ new Map(), o = t.cloudFieldTextures ?? a ?? /* @__PURE__ */ new Map();
		a && Fn(i, a);
		let s = Lo(i, t.imageTextures ?? /* @__PURE__ */ new Map(), t.starfieldTextures ?? /* @__PURE__ */ new Map(), o, t.moonTextures ?? /* @__PURE__ */ new Map(), {
			coverage: t.coverage,
			flipY: t.flipY
		}), c = Kc(n, r, !!t.hdr, !!t.float, !!t.generateMipmaps), l = new F.Mesh(this.#r, s);
		l.frustumCulled = !1;
		let u = this.#e.getRenderTarget(), d = this.#e.autoClear, f = new F.Color(), p = this.#e.getClearAlpha();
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
				s.dispose(), c.dispose(), a && In(a);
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
function Jc(e) {
	return Wc(e) ? new qc(e) : null;
}
//#endregion
//#region src/skybox/static-bake.ts
var Yc = 150, Xc = class {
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
		}, Yc);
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
		if (this.#s ??= Jc(t), !this.#s) {
			this.#a.dispatchStaticBakeEvent("staticbakeerror", { error: /* @__PURE__ */ Error("Static render mode requires a renderer with render-target support.") });
			return;
		}
		let n = this.solveLayout();
		this.#a.dispatchStaticBakeEvent("staticbakestart", { layout: n });
		let r = Zc(), i = this.bakeStarfieldWithStars(n), a = /* @__PURE__ */ new Map();
		try {
			let s = n.height / Math.max(1e-6, n.coverageUvSize.y);
			if (a = await this.#s.prepareMoonTextures(this.#a.getManifest(), s), this.isStale(e)) return;
			let { flipV: c } = await oo(t);
			if (this.isStale(e)) return;
			let l = this.renderBake(n, a, i.textures, c), u = n.remainderHeight > 0 ? this.renderRemainder(n, a, i.textures, c) : null;
			if (this.isStale(e)) {
				l.dispose(), u?.dispose();
				return;
			}
			let d = Ro({
				coverage: o(n.coverage),
				remainderTexture: u?.target.texture ?? null,
				texture: l.target.texture
			});
			this.disposeActive(), this.#e = {
				baked: l,
				info: {
					...n,
					bakeDurationMs: Zc() - r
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
		t.toneMapping = F.NoToneMapping;
		try {
			return e();
		} finally {
			t.toneMapping = n, t.toneMappingExposure = r;
		}
	}
	bakeStarfieldWithStars(e) {
		let t = /* @__PURE__ */ new Map(), n = null;
		try {
			n = fe(this.#a.getRenderer());
		} catch {
			n = null;
		}
		return n?.bakeTexture && jo(this.#a.getManifest().nodes, (r) => {
			if (r.type !== "starfield") return;
			let i = r.params, a = n.createBakeKey(i, e.width, null);
			t.set(r.id, n.bakeTexture(i, a, e.width, null));
		}), {
			dispose: () => {
				t.forEach((e) => Oa(e)), t.clear(), n?.dispose();
			},
			textures: t
		};
	}
};
function Zc() {
	return typeof performance < "u" ? performance.now() : Date.now();
}
//#endregion
//#region src/skybox.ts
var Qc = { starsOmitted: !0 }, $c = F.MathUtils.degToRad(50), el = 1024, tl = {
	composition: {
		mode: "alpha-over",
		order: "bottom-to-top"
	},
	geometry: Kt,
	nodes: [],
	version: 2
}, nl = new F.PlaneGeometry(2, 2);
function rl(e, t) {
	let n = 0;
	for (let r = 0; r < 16; r += 1) {
		let i = Math.abs(e.elements[r] - t.elements[r]);
		i > n && (n = i);
	}
	return n;
}
var il = class extends F.Mesh {
	#e = {};
	#t = /* @__PURE__ */ new Map();
	#n = { ...ni };
	#r = !1;
	#i = Kt;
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
			let n = Wo(this.#l.nodes, e);
			n?.type === "starfield" ? this.scheduleStarfieldTextureBake(e, t) : n?.type === "moon" && this.scheduleMoonTextureBake(e, t);
		}
	};
	#c = null;
	#l = tl;
	#u = null;
	#d = new Xc({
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
			devicePixelRatio: this.#y?.devicePixelRatio ?? ve(this.#_),
			renderHeight: this.#y?.renderHeight ?? el,
			verticalFovRadians: this.#y?.verticalFovRadians ?? $c
		}),
		installStaticMaterial: (e) => {
			this.disposeStarfieldGlints(), this.disposeCloudAtmosphereLuts(), this.disposeSunCoronaLuts(), this.replaceMaterial(e), this.#u = null;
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
	#E = new F.Vector2();
	#D = new F.Quaternion();
	#O = new F.Color();
	#k = [];
	#A = /* @__PURE__ */ new Map();
	#j = new F.OrthographicCamera(-1, 1, 1, -1, 0, 1);
	#M = /* @__PURE__ */ new Map();
	#N = null;
	#P = !1;
	constructor() {
		super(tn(Kt), Io(tl, ni, /* @__PURE__ */ new Map(), /* @__PURE__ */ new Map(), /* @__PURE__ */ new Map(), /* @__PURE__ */ new Map(), /* @__PURE__ */ new Map(), /* @__PURE__ */ new Map(), !1)), this.frustumCulled = !1, this.renderOrder = -1, this.onBeforeRender = ((e, t, n) => {
			this.renderCloudAtmosphereLuts(e), this.renderSunCoronaLuts(), this.renderStarfieldGlintTargets(e, n);
		});
	}
	fromManifest(e) {
		return this.#l = $t(e), this.applyGeometry(this.#l.geometry ?? Kt), this;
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
		return this.#_ = e, this.#v?.dispose(), this.#v = fe(e), this.disposeMoonTextures(), this.#p = Uc(e), this.syncMoonTextures(), this.#T.forEach((e) => {
			e.dirty = !0;
		}), this.disposeCloudAtmosphereLuts(), this.resetSunCoronaLuts(), this.#N = null, this;
	}
	setRenderMode(e) {
		let t = Ho(this.#g), n = Ho(e);
		return this.#g = e, t === n || (n === "static" ? this.#c ? (this.replaceMaterial(Vo(this.#c)), this.#u = null) : (this.#d.setEnabled(!0), this.#d.enter()) : this.#d.exit()), this;
	}
	getRenderMode() {
		return Ho(this.#g);
	}
	setTime(e) {
		return !Number.isFinite(e) || this.#w === e ? this : (this.#w = e, this.material.userData.applyTime?.(e), this);
	}
	update(e) {
		return Ho(this.#g) === "dynamic" ? this.setTime(e) : (Number.isFinite(e) && (this.#w = e), this);
	}
	isAnimated() {
		if (Ho(this.#g) !== "dynamic") return !1;
		let e = !1;
		return jo(this.#l.nodes, (t) => {
			e ||= ge(t.type)?.isAnimated?.(t) ?? !1;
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
		let t = en(e);
		if (this.#i.type === t.type && this.geometry) return;
		let n = this.geometry;
		this.#i = t, this.geometry = tn(t), n.dispose();
	}
	disposeOwnedTexture() {
		this.#h?.dispose(), this.#h = null;
	}
	disposeStarfieldTextures() {
		this.#b.forEach((e) => {
			clearTimeout(e);
		}), this.#b.clear(), this.#S.forEach((e) => Oa(e)), this.#S.clear(), this.#x.clear(), this.#v?.dispose(), this.#v = null;
	}
	disposeMoonTextures() {
		this.#f.forEach((e) => {
			clearTimeout(e);
		}), this.#f.clear(), this.#m.clear(), this.#p?.dispose(), this.#p = null;
	}
	getMoonBakeTarget() {
		return {
			kind: "viewport",
			renderHeight: this.#y?.renderHeight ?? el,
			verticalFovRadians: this.#y?.verticalFovRadians ?? $c
		};
	}
	syncMoonTextures() {
		let e = /* @__PURE__ */ new Set();
		jo(this.#l.nodes, (t) => {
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
			let t = Wo(this.#l.nodes, e);
			if (t?.type !== "moon") return;
			!this.#p && this.#_ && (this.#p = Uc(this.#_));
			let n = this.#p;
			if (n?.canBake()) try {
				let r = this.#m.get(e), i = await n.bakeLayer(e, t.params, this.getMoonBakeTarget());
				if (n !== this.#p) return;
				if (Wo(this.#l.nodes, e)?.type !== "moon") {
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
		let t = new F.RenderTarget(1, 1, {
			depthBuffer: !1,
			format: F.RGBAFormat,
			generateMipmaps: !1,
			magFilter: F.LinearFilter,
			minFilter: F.LinearFilter,
			stencilBuffer: !1,
			type: F.UnsignedByteType
		});
		return t.texture.colorSpace = F.SRGBColorSpace, t.texture.generateMipmaps = !1, t.texture.name = `Starfield screen target ${e}`, t;
	}
	syncStarfieldGlint(e, t) {
		let n = this.#v;
		if (!n?.createGlints || Ho(this.#g) !== "dynamic") {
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
		let a = n.createGlints(t), o = new F.Scene(), s = this.createStarfieldGlintTarget(e);
		a.setViewport(this.#y), a.setCoverageTexture(null), o.add(a.object), this.#T.set(e, {
			cameraQuaternion: new F.Quaternion(),
			dirty: !0,
			geometryKey: r,
			handle: a,
			hasCameraState: !1,
			projectionMatrix: new F.Matrix4(),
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
		let o = this.#k;
		if (o.length = 0, this.#T.forEach((e) => {
			(e.target.width !== i || e.target.height !== a) && (e.target.setSize(i, a), e.dirty = !0), (!e.hasCameraState || e.cameraQuaternion.angleTo(this.#D) > 15e-5 || rl(e.projectionMatrix, t.projectionMatrix) > 1e-6) && (e.dirty = !0), e.dirty && o.push(e);
		}), o.length === 0) return;
		let s = n.getRenderTarget(), c = n.autoClear, l = n.getClearAlpha?.() ?? 1, u = n.getClearColor?.(this.#O)?.clone();
		n.autoClear = !0, n.setClearColor?.(0, 0), o.forEach((e) => {
			n.setRenderTarget(e.target), n.render(e.scene, t), e.cameraQuaternion.copy(this.#D), e.projectionMatrix.copy(t.projectionMatrix), e.hasCameraState = !0, e.dirty = !1;
		}), n.setRenderTarget(s), u && n.setClearColor?.(u, l), n.autoClear = c, o.length = 0;
	}
	renderCloudAtmosphereLuts(e) {
		if (Ho(this.#g) !== "dynamic") return;
		let t = this.material.userData.webGpuLayerRuntime?.adapters?.get("clouds")?.uniforms;
		if (!t?.length) {
			this.#A.size > 0 && this.disposeCloudAtmosphereLuts();
			return;
		}
		this.#N === null && !this.#P && (this.#P = !0, setTimeout(() => {
			let e = this.#_;
			if (!e) {
				this.#P = !1;
				return;
			}
			oo(e).then(({ flipV: e }) => {
				this.#N = e, this.#P = !1;
			});
		}, 0));
		let n = 0;
		for (let e of t) {
			let t = e.model?.atmosphere;
			if (!t) continue;
			n += 1;
			let r = this.#A.get(e.layerId);
			if (r && r.atmosphere !== t && (this.disposeCloudAtmosphereLut(e.layerId), r = void 0), r || (r = {
				atmosphere: t,
				key: "",
				bakePending: !1,
				bakes: []
			}, this.#A.set(e.layerId, r)), !(this.#N === null || r.bakePending) && r.key !== t.getLutKey()) {
				let t = e.layerId;
				r.bakePending = !0, setTimeout(() => {
					this.bakeCloudAtmosphereLut(t);
				}, 0);
			}
		}
		if (this.#A.size > n) {
			let e = new Set(t.filter((e) => e.model?.atmosphere).map((e) => e.layerId));
			Array.from(this.#A.keys()).forEach((t) => {
				e.has(t) || this.disposeCloudAtmosphereLut(t);
			});
		}
	}
	bakeCloudAtmosphereLut(e) {
		let t = this.#A.get(e);
		if (!t || (t.bakePending = !1, Ho(this.#g) !== "dynamic")) return;
		let n = this.#_;
		if (!n || typeof n.setRenderTarget != "function") return;
		t.bakes.length === 0 && this.buildCloudAtmosphereLutMaterials(t);
		let r = t.atmosphere.getLutKey(), i = n.getRenderTarget(), a = n.autoClear, o = n.toneMapping;
		o !== void 0 && (n.toneMapping = F.NoToneMapping), n.autoClear = !0, t.bakes.forEach((e, r) => {
			e.sync(), n.setRenderTarget(t.atmosphere.targets[r]), n.render(e.scene, this.#j);
		}), n.setRenderTarget(i), n.autoClear = a, o !== void 0 && (n.toneMapping = o), t.key = r, t.atmosphere.setUseLut(!0);
	}
	buildCloudAtmosphereLutMaterials(e) {
		let t = this.#N === !0;
		e.atmosphere.targets.forEach((n, r) => {
			let { colorNode: i, sync: a } = e.atmosphere.createLutBake(r, t), o = new st();
			o.side = F.DoubleSide, o.depthTest = !1, o.depthWrite = !1, o.colorNode = i;
			let s = new F.Scene();
			s.add(new F.Mesh(nl, o)), e.bakes.push({
				material: o,
				scene: s,
				sync: a
			});
		});
	}
	disposeCloudAtmosphereLut(e) {
		let t = this.#A.get(e);
		t && (t.atmosphere.dispose(), t.bakes.forEach((e) => e.material.dispose()), this.#A.delete(e));
	}
	disposeCloudAtmosphereLuts() {
		Array.from(this.#A.keys()).forEach((e) => {
			this.disposeCloudAtmosphereLut(e);
		});
	}
	renderSunCoronaLuts() {
		if (Ho(this.#g) !== "dynamic") return;
		let e = this.material.userData.webGpuLayerRuntime?.adapters?.get("sun")?.uniforms ?? [];
		for (let t of e) {
			let e = this.#M.get(t.layerId);
			if (e && e.uniforms !== t && (this.disposeSunCoronaLut(t.layerId), e = void 0), e || (e = {
				bake: null,
				bakePending: !1,
				uniforms: t
			}, this.#M.set(t.layerId, e)), xa(t) && !e.bakePending) {
				let n = t.layerId;
				e.bakePending = !0, setTimeout(() => {
					this.bakeSunCoronaLut(n);
				}, 0);
			}
		}
		if (this.#M.size > e.length) {
			let t = new Set(e.map((e) => e.layerId));
			Array.from(this.#M.keys()).forEach((e) => {
				t.has(e) || this.disposeSunCoronaLut(e);
			});
		}
	}
	bakeSunCoronaLut(e) {
		let t = this.#M.get(e);
		if (!t || (t.bakePending = !1, Ho(this.#g) !== "dynamic")) return;
		let n = this.#_;
		if (!n || typeof n.setRenderTarget != "function") return;
		if (!t.bake) {
			let { colorNode: e, sync: n } = ba(t.uniforms), r = new st();
			r.blending = F.NoBlending, r.depthTest = !1, r.depthWrite = !1, r.side = F.DoubleSide, r.colorNode = e;
			let i = new F.Scene();
			i.add(new F.Mesh(nl, r)), t.bake = {
				material: r,
				scene: i,
				sync: n
			};
		}
		let r = n.getRenderTarget(), i = n.autoClear, a = n.toneMapping;
		a !== void 0 && (n.toneMapping = F.NoToneMapping), n.autoClear = !0;
		let o = t.bake.sync();
		n.setRenderTarget(t.uniforms.coronaLut), n.render(t.bake.scene, this.#j), n.setRenderTarget(r), n.autoClear = i, a !== void 0 && (n.toneMapping = a), t.uniforms.coronaLutSeed = o, xa(t.uniforms);
	}
	disposeSunCoronaLut(e) {
		let t = this.#M.get(e);
		t && (t.bake?.material.dispose(), t.uniforms.coronaLut.dispose(), t.uniforms.aureoleLut.dispose(), this.#M.delete(e));
	}
	disposeSunCoronaLuts() {
		Array.from(this.#M.keys()).forEach((e) => {
			this.disposeSunCoronaLut(e);
		});
	}
	resetSunCoronaLuts() {
		this.#M.forEach((e) => {
			e.bake?.material.dispose(), e.bake = null, e.bakePending = !1, e.uniforms.coronaLutSeed = null, xa(e.uniforms);
		});
	}
	syncStarfieldTextures() {
		let e = /* @__PURE__ */ new Set();
		jo(this.#l.nodes, (t) => {
			if (t.type !== "starfield") return;
			e.add(t.id), this.syncStarfieldGlint(t.id, t.params);
			let n = this.#v?.createBakeKey(t.params, void 0, null, Qc) ?? "";
			this.#x.get(t.id) !== n && this.scheduleStarfieldTextureBake(t.id, t.params);
		}), Array.from(this.#S.keys()).forEach((t) => {
			if (e.has(t)) return;
			let n = this.#S.get(t);
			n && Oa(n), this.#S.delete(t), this.#x.delete(t);
		}), Array.from(this.#T.keys()).forEach((t) => {
			e.has(t) || this.disposeStarfieldGlint(t);
		}), Array.from(this.#b.entries()).forEach(([t, n]) => {
			e.has(t) || (clearTimeout(n), this.#b.delete(t));
		});
	}
	scheduleStarfieldTextureBake(e, t) {
		this.syncStarfieldGlint(e, t);
		let n = this.#v?.createBakeKey(t, void 0, null, Qc) ?? "";
		if (this.#x.get(e) === n) return;
		let r = this.#b.get(e);
		r && clearTimeout(r);
		let i = setTimeout(() => {
			this.#b.delete(e);
			let t = Wo(this.#l.nodes, e);
			if (t?.type !== "starfield") return;
			let r = this.#v?.createBakeKey(t.params, void 0, null, Qc) ?? "";
			if (r !== n) {
				this.scheduleStarfieldTextureBake(e, t.params);
				return;
			}
			if (!this.#v && this.#_ && (this.#v = fe(this.#_)), !this.#v?.canBake()) return;
			let i = this.#v.bakeTexture(t.params, r, void 0, null, Qc), a = this.#S.get(e);
			a && a !== i && Oa(a), this.#S.set(e, i), this.#x.set(e, r), a ? this.refreshStarfieldTextureBindings() : (this.#u = null, this.setManifest(this.#l)), this.dispatchEvent({ type: "starfieldtexturechange" });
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
		this.material.userData.applyCompositionParams?.(this.#l), this.material.userData.applyLayerParams && jo(this.#l.nodes, this.material.userData.applyLayerParams), this.material.userData.applyImageTextures?.(this.#o), this.material.userData.applyStarfieldTextures?.(this.#S), this.material.userData.applyStarfieldScreenTextures?.(this.#C), this.material.userData.applyCloudFieldTextures?.(this.#t), this.material.userData.applyMoonTextures?.(this.#m), this.material.userData.applyTime?.(this.#w), this.material.userData.applyEditorLayerState?.(this.#n), this.#a.forEach((e, t) => {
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
		let n = Wo(this.#l.nodes, e);
		return n?.type === "image" && (n.params = {
			...n.params,
			placement: t
		}), this.#a.set(e, t), this.material.userData.applyImageLayerPlacement?.(e, t), this.#l = Zt(this.#l), jo(this.#l.nodes, (t) => {
			if (t.id === e) return;
			let n = ge(t.type);
			n?.consumesLightSources && n.updateLive?.(this.#s, t);
		}), this;
	}
	updateLayerComposition(e, t) {
		let n = Wo(this.#l.nodes, e);
		if (!n) return this;
		let r = t.blendMode !== void 0 && t.blendMode !== n.blendMode;
		return t.blendMode !== void 0 && (n.blendMode = t.blendMode), t.opacity !== void 0 && (n.opacity = t.opacity), r ? (this.setManifest(this.#l), this) : (this.material.userData.applyLayerComposition?.(n), this);
	}
	updateLayer(e, t) {
		let n = Wo(this.#l.nodes, e);
		if (!n || n.type === "group") return this;
		n.params = t, this.#l = Zt(this.#l);
		let r = Wo(this.#l.nodes, e);
		return !r || r.type === "group" ? this : (Fn(this.#l, this.#t) && this.material.userData.applyCloudFieldTextures?.(this.#t), ge(r.type)?.updateLive?.(this.#s, r), ge(r.type)?.getLightSource && jo(this.#l.nodes, (t) => {
			if (t.id === e) return;
			let n = ge(t.type);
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
		let t = $t(e);
		this.#l = t, this.applyGeometry(this.#l.geometry ?? this.#i), Fn(this.#l, this.#t), this.syncStarfieldTextures(), this.syncMoonTextures();
		let n = Ho(this.#g);
		if (n === "static") return this.#d.invalidate(), this;
		let r = Uo(this.#l, n, this.#r);
		return this.#u === r ? (this.applyLiveManifestUniformUpdates(), this) : (this.replaceMaterial(Io(this.#l, this.#n, this.#o, this.#S, this.#C, /* @__PURE__ */ new Map(), this.#t, this.#m, this.#r)), this.#u = r, this.material.userData.applyTime?.(this.#w), this);
	}
	setBakedTexture(e) {
		return this.#c = e, this.replaceMaterial(Vo(e)), this.#u = null, this;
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
		return Wa(), this;
	}
	dispose() {
		this.#d.dispose(), this.geometry.dispose(), this.material.dispose(), this.disposeOwnedTexture(), In(this.#t), this.disposeMoonTextures(), this.disposeStarfieldTextures(), this.disposeStarfieldGlints(), this.disposeCloudAtmosphereLuts(), this.disposeSunCoronaLuts();
	}
}, al = class extends Error {
	constructor(e, t) {
		super(e), this.name = "LoaderAssetError", this.entry = t.entry ?? null, this.event = t.event, this.id = t.id, this.phase = t.phase, this.src = t.src;
	}
}, ol = class {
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
			let e = this.#o.size === 0, n = new al(e ? `No manifest loaded. Cannot resolve id: "${t}"` : `Manifest loaded but id not found: "${t}". Available ids: ${[...this.#o.keys()].join(", ")}`, {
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
		if (!this.#u(e)) throw new al("Invalid manifest entry.", { phase: "manifest-parse-error" });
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
		if (!r) throw new al(`No loader registered for type: ${e}`, {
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
function sl(e) {
	return e.colorSpace = F.SRGBColorSpace, e.wrapS = F.ClampToEdgeWrapping, e.wrapT = F.ClampToEdgeWrapping, e.flipY = !1, e.minFilter = F.LinearMipmapLinearFilter, e.magFilter = F.LinearFilter, e.generateMipmaps = !0, e.needsUpdate = !0, e;
}
var cl = class {
	static {
		this.type = "texture";
	}
	#e = new F.TextureLoader();
	async load(e, t) {
		let n = Array.isArray(e) ? e : [e], r = null;
		for (let e of n) try {
			return sl(await this.#e.loadAsync(e));
		} catch (n) {
			r = new al(`Failed to load texture: ${e}`, {
				entry: t,
				event: n,
				phase: "network-error",
				src: e
			});
		}
		throw r ?? new al(`No texture sources for entry ${t?.id ?? "?"}`, {
			entry: t,
			phase: "network-error",
			src: e
		});
	}
}, ll = "manifest.json";
function ul(e) {
	let t = [], n = (e) => {
		for (let r of e) r.type === "group" ? n(r.children) : r.type === "image" && t.push(r);
	};
	return n(e.nodes), t;
}
function dl(e) {
	switch (e.slice(e.lastIndexOf(".") + 1).toLowerCase()) {
		case "jpg":
		case "jpeg": return "image/jpeg";
		case "webp": return "image/webp";
		default: return "image/png";
	}
}
function fl(e, t) {
	let n = e.slice();
	return URL.createObjectURL(new Blob([n], { type: t }));
}
async function pl(e) {
	if (typeof e == "string") {
		let t = await fetch(e);
		if (!t.ok) throw Error(`Could not fetch zip bundle (${t.status} ${t.statusText}).`);
		return new Uint8Array(await t.arrayBuffer());
	}
	return e instanceof Uint8Array ? e : e instanceof ArrayBuffer ? new Uint8Array(e) : new Uint8Array(await e.arrayBuffer());
}
async function ml(e) {
	let t = e.slice(), n = new Blob([t]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
	return new Uint8Array(await new Response(n).arrayBuffer());
}
var hl = 101010256, gl = 33639248, _l = 67324752, vl = 22, yl = 65535;
function bl(e) {
	let t = Math.max(0, e.byteLength - vl - yl);
	for (let n = e.byteLength - vl; n >= t; --n) if (e.getUint32(n, !0) === hl) return n;
	return -1;
}
async function xl(e) {
	let t = new DataView(e.buffer, e.byteOffset, e.byteLength), n = bl(t);
	if (n < 0) throw Error("Invalid zip bundle: end-of-central-directory record not found.");
	let r = t.getUint16(n + 10, !0), i = t.getUint32(n + 16, !0), a = new TextDecoder(), o = [];
	for (let n = 0; n < r; n += 1) {
		if (t.getUint32(i, !0) !== gl) throw Error("Invalid zip bundle: malformed central directory.");
		let n = t.getUint16(i + 10, !0), r = t.getUint32(i + 20, !0), s = t.getUint16(i + 28, !0), c = t.getUint16(i + 30, !0), l = t.getUint16(i + 32, !0), u = t.getUint32(i + 42, !0), d = a.decode(e.subarray(i + 46, i + 46 + s));
		if (t.getUint32(u, !0) !== _l) throw Error(`Invalid zip bundle: bad local header for "${d}".`);
		let f = t.getUint16(u + 26, !0), p = t.getUint16(u + 28, !0), m = u + 30 + f + p, h = e.subarray(m, m + r);
		if (n === 0) o.push(Promise.resolve([d, h]));
		else if (n === 8) o.push(ml(h).then((e) => [d, e]));
		else throw Error(`Unsupported zip compression method ${n} for "${d}".`);
		i += 46 + s + c + l;
	}
	return Object.fromEntries(await Promise.all(o));
}
async function Sl(e, t = {}) {
	let n = t.toAssetUrl ?? fl, r = await xl(await pl(e)), i = r[ll];
	if (!i) throw Error(`Zip bundle is missing ${ll}.`);
	let a = JSON.parse(new TextDecoder().decode(i)), o = $t(a), s = a.assets ?? {}, c = /* @__PURE__ */ new Map(), l = [];
	for (let [e, t] of Object.entries(r)) {
		if (e === ll) continue;
		let r = n(t, s[e]?.mimeType ?? dl(e), e);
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
async function Cl(e) {
	let t = await fetch(new URL(ll, e).href);
	if (!t.ok) throw Error(`Could not load ${ll} (${t.status}).`);
	return {
		manifest: $t(await t.json()),
		resolveAssetUrl: (t) => new URL(t, e).href,
		dispose: () => {}
	};
}
async function wl(e, t) {
	let n = t.split("/").filter(Boolean), r = e;
	for (let e = 0; e < n.length - 1; e += 1) r = await r.getDirectoryHandle(n[e]);
	let i = await r.getFileHandle(n[n.length - 1]);
	return URL.createObjectURL(await i.getFile());
}
async function Tl(e) {
	let t = await (await e.getFileHandle(ll)).getFile(), n = $t(JSON.parse(await t.text())), r = /* @__PURE__ */ new Map();
	for (let t of ul(n)) t.params.src && r.set(t.params.src, await wl(e, t.params.src));
	return {
		manifest: n,
		resolveAssetUrl: (e) => r.get(e) ?? e,
		dispose: () => {
			for (let e of r.values()) typeof URL < "u" && URL.revokeObjectURL && URL.revokeObjectURL(e);
			r.clear();
		}
	};
}
async function El(e) {
	let t = structuredClone(e.manifest);
	for (let n of ul(t)) {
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
function Dl() {
	let e = new ol();
	return e.register(cl.type, cl), e;
}
async function Ol(e, t = {}) {
	let n = t.loader ?? Dl(), r = ul(e.manifest).filter((e) => e.enabled && e.params.src), i = r.map((t) => ({
		id: t.id,
		src: e.resolveAssetUrl(t.params.src),
		type: cl.type
	})), a = t.onProgress ? n.onProgress(t.onProgress) : null;
	try {
		await n.load(i);
	} finally {
		a?.();
	}
	let o = /* @__PURE__ */ new Map();
	return await Promise.all(r.map(async (e) => {
		try {
			o.set(e.id, await n.loadAsset(cl.type, e.id));
		} catch {}
	})), o;
}
function kl(e) {
	return typeof e == "object" && !!e && "manifest" in e && typeof e.resolveAssetUrl == "function";
}
async function Al(e, t = {}) {
	let { onProgress: n, ...r } = t, i = !kl(e), a = kl(e) ? e : await Sl(e, r), o = Dl(), s = await Ol(a, {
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
export { eo as COVERAGE_EDGE_FALLOFF_DEG, Ra as DEFAULT_BAKE_WIDTH, d as DEFAULT_MAX_TEXTURE_SIZE, Vt as DEFAULT_MOON_SPRITE_ANGULAR_SIZE, kn as DEFAULT_SKYBOX_CLOUDS_PARAMS, n as DEFAULT_SKYBOX_COVERAGE, Kr as DEFAULT_SPOT_BASE_ANGULAR_RADIUS, i as DEFAULT_STATIC_BAKE_QUALITY, bi as DEFAULT_SUN_BASE_ANGULAR_RADIUS, An as FULL_MOON_SKYBOX_CLOUDS_PARAMS, gt as IMAGE_PLACEMENT_ELEVATION_LIMIT, ol as Loader, al as LoaderAssetError, Lr as MOON_LIGHT_INTENSITY_SCALE_MAX, Bt as MOON_RESOLUTION_MAX, zt as MOON_RESOLUTION_MIN, Ht as MOON_STYLE_EXPOSURE, Hc as MoonGpuBakeService, b as SKYBOX_COVERAGE_CONTROLS, s as SKYBOX_COVERAGE_PRESETS, m as STATIC_BAKE_QUALITY_PRESETS, Mi as SUN_LIGHT_INTENSITY_SCALE_MAX, il as Skybox, qc as SkyboxGpuBakeService, cl as TextureLoaderExtension, ae as alignTexels, Ya as bakeSkyboxImageData, te as blendChannel, N as clamp, jn as cloneSkyboxCloudsParams, Wt as cloneSkyboxMoonParams, ul as collectImageLayers, se as compositeBlendChannel, j as compositeOver, Rr as computeMoonLightSource, Ni as computeSunEclipseCoverage, Fi as computeSunEclipseGeometry, Li as computeSunLightSource, sl as configureSkyboxImageTexture, kt as createAngularDecalPlacement, Ua as createBakeCacheKey, Bo as createBakedSkyboxTexture, Mn as createDefaultSkyboxCloudsParams, Ut as createDefaultSkyboxMoonParams, Yr as createDefaultSpotParams, wi as createDefaultSunParams, Ot as createImagePlacementTangents, Bc as createMoonBakeKey, Uc as createMoonGpuBakeService, tn as createSkyboxGeometry, Jc as createSkyboxGpuBakeService, rn as createSkyboxWireGeometry, t as createStaticBakeLayout, ie as createStaticBakeLayoutKey, Fr as deriveMoonFrameLight, Mt as directionFromPosition, f as estimateTextureBytes, La as evaluateSkyboxDirection, ge as getLayerRuntimeAdapter, v as getLayerRuntimeAdapters, p as getStaticBakeQualityPreset, h as idealEquirectHeightForViewport, Wa as invalidateBakeCache, y as isFullSkyboxCoverage, r as isRegisteredLayerType, ee as linearChannelToSrgb, he as linearRgbToSrgbBytes, Tl as loadBundleFromDirectory, Cl as loadBundleFromUrl, Sl as loadBundleFromZip, Al as loadSkyboxBundle, Ol as loadSkyboxImageTextures, $t as migrateManifestToV2, Nr as moonPhaseBrightness, At as normalizeImagePlacement, x as normalizeSkyboxClip, o as normalizeSkyboxCoverage, Gt as normalizeSkyboxMoonParams, Xr as normalizeSpotParams, a as normalizeStaticBakeQuality, Ti as normalizeSunParams, K as normalizeVector, _e as parseHexColor, Nt as placementFromPosition, Lt as placementFromRotation, Ft as placementFromScale, jt as positionFromPlacement, Zr as positionFromSpot, Ei as positionFromSun, Rt as projectDirectionToImageUv, $r as radiusScaleFromSpot, Oi as radiusScaleFromSun, P as registerLayerRuntimeAdapter, El as rehydrateImagePixels, _ as rendererMaxTextureSize, ve as rendererPixelRatio, Ha as resolveBakeOptions, Zt as resolveCloudLightReferences, oo as resolveEquirectOrientation, zc as resolveMoonBakeResolution, It as rotationFromPlacement, Pt as scaleFromPlacement, c as shouldRelayoutStaticBake, ti as spotContainsDirection, Qr as spotFromPosition, ei as spotFromRadiusScale, E as srgbChannelToLinear, Ai as sunContainsDirection, Di as sunFromPosition, ki as sunFromRadiusScale };
