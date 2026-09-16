import { $ as e, A as t, B as n, Ct as r, D as i, F as a, G as o, H as s, I as c, J as l, K as u, L as d, M as f, N as p, O as m, P as h, Q as g, R as _, St as v, U as y, V as b, W as x, X as S, Y as C, Z as w, _t as T, at as E, bt as D, ct as O, d as k, dt as A, et as j, ft as ee, gt as M, ht as N, it as te, j as ne, k as re, lt as ie, m as ae, mt as oe, nt as se, pt as P, q as ce, rt as le, st as ue, t as de, tt as fe, ut as pe, vt as me, wt as F, xt as he, yt as ge, z as _e } from "./starfield-bake-registry-vyY9O_D4.js";
import * as I from "three";
import * as ve from "three/tsl";
import { Fn as ye, If as be, Loop as xe, acos as Se, asin as Ce, atan as we, cameraPosition as Te, cameraProjectionMatrixInverse as Ee, cameraWorldMatrix as De, clamp as Oe, cos as ke, dFdx as Ae, dFdy as je, dot as Me, exp as L, float as R, fract as Ne, int as Pe, length as Fe, log2 as Ie, max as z, min as Le, mix as Re, modelViewProjection as ze, normalize as Be, positionGeometry as Ve, positionWorld as He, pow as Ue, screenUV as We, select as Ge, sin as Ke, smoothstep as qe, sqrt as Je, struct as Ye, sub as B, texture as Xe, time as Ze, uniform as V, vec2 as H, vec3 as U, vec4 as Qe, wgslFn as W } from "three/tsl";
import * as G from "three/webgpu";
import { ClampToEdgeWrapping as $e, Color as et, HalfFloatType as tt, LinearFilter as nt, NoColorSpace as rt, NodeMaterial as it, RGBAFormat as at, RenderTarget as ot, RepeatWrapping as st, Vector3 as ct } from "three/webgpu";
//#region src/image-placement-transform.ts
var lt = [
	0,
	1,
	0
], ut = [
	0,
	0,
	-1
], dt = [
	1,
	0,
	0
], ft = [
	0,
	1,
	0
], pt = 89.9;
function mt(e, t, n) {
	return Math.min(n, Math.max(t, e));
}
function ht(e) {
	return e * Math.PI / 180;
}
function gt(e) {
	return e * 180 / Math.PI;
}
function _t(e) {
	return ((e + 180) % 360 + 360) % 360 - 180;
}
function vt(e) {
	return (Math.round(e) % 360 + 360) % 360;
}
function yt(e, t) {
	return e[0] * t[0] + e[1] * t[1] + e[2] * t[2];
}
function bt(e, t) {
	return [
		e[0] - t[0],
		e[1] - t[1],
		e[2] - t[2]
	];
}
function xt(e, t) {
	return [
		e[0] * t,
		e[1] * t,
		e[2] * t
	];
}
function St(e, t) {
	return [
		e[0] + t[0],
		e[1] + t[1],
		e[2] + t[2]
	];
}
function Ct(e, t) {
	return [
		e[1] * t[2] - e[2] * t[1],
		e[2] * t[0] - e[0] * t[2],
		e[0] * t[1] - e[1] * t[0]
	];
}
function K(e, t = ut) {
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
function wt(e, t, n) {
	let r = ht(n), i = Math.cos(r), a = Math.sin(r), o = K(t);
	return K(St(St(xt(e, i), xt(Ct(o, e), a)), xt(o, yt(o, e) * (1 - i))), e);
}
function Tt(e, t = lt, n = 0) {
	let r = K(e), i = bt(K(t, lt), xt(r, yt(K(t, lt), r)));
	if (Math.hypot(i[0], i[1], i[2]) < 1e-6) {
		let e = Math.abs(r[1]) > .98 ? [
			0,
			0,
			1
		] : lt;
		i = bt(e, xt(r, yt(e, r)));
	}
	return i = K(i, ft), {
		tangentX: wt(K(Ct(r, i), dt), r, n),
		tangentY: wt(i, r, n)
	};
}
function Et({ angularHeight: e, angularWidth: t, baseAngularHeight: n, baseAngularWidth: r, centerDirection: i, rotation: a = 0, upDirection: o = lt }) {
	let s = K(i), c = vt(a), { tangentX: l, tangentY: u } = Tt(s, o, c), d = Math.max(1e-4, e), f = Math.max(1e-4, t);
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
function Dt(e) {
	let t = e, n = K(t?.centerDirection ?? t?.normal ?? t?.center, ut), r = Array.isArray(t?.center) ? Math.max(1e-4, Math.hypot(t.center[0], t.center[1], t.center[2])) : 1, i = typeof t?.angularWidth == "number" ? t.angularWidth : 2 * Math.atan(Math.max(1e-4, t?.width ?? .4) / (2 * r)), a = typeof t?.angularHeight == "number" ? t.angularHeight : 2 * Math.atan(Math.max(1e-4, t?.height ?? .3) / (2 * r));
	return Et({
		angularHeight: a,
		angularWidth: i,
		baseAngularHeight: typeof t?.baseAngularHeight == "number" ? t.baseAngularHeight : a,
		baseAngularWidth: typeof t?.baseAngularWidth == "number" ? t.baseAngularWidth : i,
		centerDirection: n,
		rotation: typeof t?.rotation == "number" ? t.rotation : 0
	});
}
function Ot(e) {
	let t = K(e.centerDirection);
	return {
		x: _t(gt(Math.atan2(t[0], -t[2]))),
		y: gt(Math.asin(mt(t[1], -1, 1)))
	};
}
function kt(e) {
	let t = ht(e.x), n = ht(mt(e.y, -89.9, pt)), r = Math.cos(n);
	return K([
		Math.sin(t) * r,
		Math.sin(n),
		-Math.cos(t) * r
	]);
}
function At(e, t, n) {
	let r = Dt(e);
	return Et({
		angularHeight: r.angularHeight,
		angularWidth: r.angularWidth,
		baseAngularHeight: r.baseAngularHeight,
		baseAngularWidth: r.baseAngularWidth,
		centerDirection: kt(t),
		rotation: r.rotation,
		upDirection: n?.upDirection
	});
}
function jt(e) {
	let t = Dt(e);
	return {
		x: t.angularWidth / t.baseAngularWidth,
		y: t.angularHeight / t.baseAngularHeight
	};
}
function Mt(e, t) {
	let n = Dt(e);
	return {
		...n,
		angularHeight: Math.max(1e-4, n.baseAngularHeight * Math.max(1e-4, t.y)),
		angularWidth: Math.max(1e-4, n.baseAngularWidth * Math.max(1e-4, t.x))
	};
}
function Nt(e) {
	return Dt(e).rotation;
}
function Pt(e, t) {
	let n = Dt(e);
	return Et({
		angularHeight: n.angularHeight,
		angularWidth: n.angularWidth,
		baseAngularHeight: n.baseAngularHeight,
		baseAngularWidth: n.baseAngularWidth,
		centerDirection: n.centerDirection,
		rotation: t
	});
}
function Ft(e, t) {
	let n = Dt(t), r = K(e), i = yt(r, n.centerDirection);
	if (i <= 0) return null;
	let a = yt(r, n.tangentX) / i, o = yt(r, n.tangentY) / i, s = Math.tan(n.angularWidth / 2), c = Math.tan(n.angularHeight / 2);
	return s <= 0 || c <= 0 || a < -s || a > s || o < -c || o > c ? null : {
		u: a / (2 * s) + .5,
		v: .5 - o / (2 * c)
	};
}
//#endregion
//#region src/layer-addons/builtins/moon/params.ts
var It = 128, Lt = 2048, Rt = 2 * Math.atan(1 / 4), zt = {
	realistic: 1,
	cartoon: 1
};
function Bt(e = [
	0,
	0,
	-1
]) {
	return {
		placement: Et({
			angularHeight: Rt,
			angularWidth: Rt,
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
		exposure: zt.realistic,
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
function Vt(e) {
	return {
		...e,
		placement: Dt(e.placement)
	};
}
function Ht(e) {
	let t = Bt(e?.placement?.centerDirection), n = e ?? {}, r = {
		...t,
		...n
	};
	return Vt({
		placement: Dt(r.placement),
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
var Ut = { type: "box" };
function Wt(e) {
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
function Gt(e) {
	let t = /* @__PURE__ */ new Map(), n = (e) => {
		e.forEach((e) => {
			e.type === "group" ? n(e.children) : t.set(e.id, e);
		});
	};
	return n(e), t;
}
function Kt(e) {
	let t = Gt(e.nodes), n = (e, n) => {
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
		let a = he(i.type);
		if (!a) return e;
		let o = a.getLightSource?.(i.params) ?? null;
		return o ? {
			...r(e),
			resolvedLightDirection: Wt(o.direction)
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
function qt(e) {
	let t = Gt(e.nodes), n = (e, n) => {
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
		let a = he(i.type);
		if (!a) return e;
		let o = a.getLightSource?.(i.params) ?? null;
		return o ? {
			...r(e),
			resolvedOccluderAngularRadius: o.angularRadius ?? 0,
			resolvedOccluderDirection: Wt(o.direction)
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
function Jt(e) {
	return Yt(qt(Kt(e)));
}
function Yt(e) {
	let t = Gt(e.nodes), n = (e) => {
		let { resolvedAngularRadius: t, resolvedIntensityScale: n, resolvedSourceDisc: r, ...i } = e;
		return i;
	}, r = (e) => {
		let r = (t) => ({
			...n(e),
			direction: Wt(e.direction),
			directionLayerId: t
		});
		if (!e.directionLayerId) return r(null);
		let i = t.get(e.directionLayerId);
		if (!i) return r(null);
		let a = he(i.type);
		if (!a) return {
			...e,
			direction: Wt(e.direction)
		};
		let o = a.getLightSource?.(i.params) ?? null;
		return o ? {
			...n(e),
			direction: Wt(o.direction),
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
		params: Ht(e.params)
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
function Xt(e) {
	return e.version === 2 ? Jt({
		...e,
		geometry: e.geometry ?? Ut
	}) : Jt({
		composition: e.composition,
		geometry: Ut,
		nodes: e.layers.map((e) => ({ ...e })),
		version: 2
	});
}
//#endregion
//#region src/skybox/geometry.ts
function Zt(e) {
	return e ?? Ut;
}
function Qt(e = Ut) {
	return Zt(e).type === "sphere" ? new I.SphereGeometry(1, 64, 32) : new I.BoxGeometry(1, 1, 1);
}
function $t(e = 1, t = 25, n = 25) {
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
	return new I.BufferGeometry().setAttribute("position", new I.Float32BufferAttribute(r, 3));
}
function en(e = Ut) {
	if (Zt(e).type === "sphere") return $t();
	let t = new I.BoxGeometry(1, 1, 1), n = new I.EdgesGeometry(t);
	return t.dispose(), n;
}
//#endregion
//#region src/layer-addons/shader-codegen.ts
function q(e) {
	return Number.isFinite(e) ? e.toFixed(8) : "0.0";
}
function tn(e) {
	return `vec3<f32>(${q(e)})`;
}
function nn(e, t, n) {
	return `var ${e}: ${t} = ${n};`;
}
function rn(e, t, n) {
	return `select(${n}, ${t}, ${e})`;
}
function an() {
	return "effectColor = vec4<f32>(0.0, 0.0, 0.0, 0.0);";
}
//#endregion
//#region src/layer-addons/builtins/clouds/mipped-texture.ts
function on(e, t, n, r) {
	let i = new G.DataTexture(e, t, n);
	return i.format = G.RedFormat, i.type = G.UnsignedByteType, i.wrapS = r, i.wrapT = r, i.minFilter = G.LinearMipmapLinearFilter, i.magFilter = G.LinearFilter, i.generateMipmaps = !0, i.unpackAlignment = 1, i.needsUpdate = !0, i;
}
//#endregion
//#region src/layer-addons/builtins/clouds/cloud-field.ts
var sn = {
	size: 512,
	tiles: 6,
	octaves: 5,
	persistence: .5,
	seed: 11
};
function cn(e, t) {
	return Math.max(1, Math.floor(Math.log2(e / (4 * t))) + 1);
}
function ln(e) {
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
var un = [
	1,
	-1,
	1,
	-1,
	1,
	-1,
	0,
	0
], dn = [
	1,
	1,
	-1,
	-1,
	0,
	0,
	1,
	-1
], fn = (e) => e * e * e * (e * (e * 6 - 15) + 10), pn = (e, t, n) => e + (t - e) * n;
function mn(e, t, n, r) {
	let i = Math.floor(t), a = Math.floor(n), o = t - i, s = n - a, c = (e) => (e % r + r) % r, l = c(i), u = c(i + 1), d = c(a), f = c(a + 1), p = (t, n, r, i) => {
		let a = e[e[t & 255] + n & 255] & 7;
		return un[a] * r + dn[a] * i;
	}, m = fn(o), h = fn(s);
	return pn(pn(p(l, d, o, s), p(u, d, o - 1, s), m), pn(p(l, f, o, s - 1), p(u, f, o - 1, s - 1), m), h);
}
function hn(e) {
	let { size: t, tiles: n, persistence: r, seed: i } = e, a = Math.min(e.octaves, cn(t, n)), o = ln(i), s = new Float32Array(t * t), c = Infinity, l = -Infinity, u = 0;
	for (let e = 0; e < t; e += 1) {
		let i = e / t;
		for (let e = 0; e < t; e += 1) {
			let d = e / t, f = n, p = 1, m = 0, h = 0;
			for (let e = 0; e < a; e += 1) m += mn(o, d * f, i * f, f) * p, h += p, f *= 2, p *= r;
			let g = m / h;
			g < c && (c = g), g > l && (l = g), s[u] = g, u += 1;
		}
	}
	let d = l - c || 1, f = new Uint8Array(t * t);
	for (let e = 0; e < s.length; e += 1) f[e] = Math.round((s[e] - c) / d * 255);
	return on(f, t, t, G.RepeatWrapping);
}
//#endregion
//#region src/layer-addons/builtins/clouds/custom-sky-model.ts
var gn = 512, _n = 256, vn = ye(([e]) => R(.75).mul(R(1).add(e.mul(e)))), yn = ye(([e, t]) => {
	let n = e.mul(e);
	return R(1.5).mul(R(1).sub(n).div(R(2).add(n))).mul(R(1).add(t.mul(t))).div(Ue(z(R(1).add(n).sub(R(2).mul(e).mul(t)), 1e-4), 1.5));
});
function bn(e) {
	return {
		direction: V(new ct(0, 1, 0)),
		intensity: V(e.intensity),
		tint: V(new et(e.tint)),
		showDisc: V(+!!e.showDisc),
		angularRadius: V(0)
	};
}
function xn(e) {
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
var Sn = Ye({
	debugColor: "vec3",
	radiance: "vec3",
	transmission: "vec3"
}, "CustomSkySample");
function Cn(e, t = {}) {
	let n = {
		kr: V(.0025),
		km: V(.001),
		sun: bn({
			intensity: 20,
			tint: "#ffffff",
			showDisc: !0
		}),
		moon: bn({
			intensity: .2,
			tint: "#fff2e0",
			showDisc: !0
		}),
		mieDirectionalG: V(-.99),
		wavelength: V(new ct(.65, .57, .475)),
		eyeHeight: V(.001),
		mistDensity: V(.04),
		mistHeight: V(.003),
		samples: V(Pe(5)),
		exposure: V(2),
		up: V(new ct(0, 1, 0)),
		cloudLow: xn({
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
		cloudHigh: xn({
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
	}, r = [n.sun, n.moon], i = 10.25, a = 4 * Math.PI, o = .08, s = 1.9, c = Math.cos(s), l = Math.sin(s), u = Xe(e), d = ye(([e]) => {
		let t = R(1).sub(e), n = R(-.00287).add(t.mul(R(.459).add(t.mul(R(3.83).add(t.mul(R(-6.8).add(t.mul(5.25))))))));
		return R(.25).mul(L(Le(n, 12)));
	}), f = V(0), p = r.map((e, t) => {
		let n = new ot(gn, _n, {
			depthBuffer: !1,
			format: at,
			generateMipmaps: !1,
			magFilter: nt,
			minFilter: nt,
			stencilBuffer: !1,
			type: tt
		});
		return n.texture.wrapS = st, n.texture.wrapT = $e, n.texture.colorSpace = rt, n.texture.generateMipmaps = !1, n.texture.name = `Cloud atmosphere LUT ${t}`, n;
	}), m = p.map((e) => Xe(e.texture));
	function h(e, t, n, r, i, a, o) {
		let s = r.div(R(a)), c = s.mul(4), l = e.mul(s), u = n.add(l.mul(.5)).toVar();
		xe({
			start: Pe(0),
			end: a
		}, () => {
			let n = z(Fe(u), 1e-4), r = L(R(16).mul(R(10).sub(n))), a = d(Me(e, u).div(n));
			for (let e of o) {
				let o = () => {
					let o = Me(e.dir, u).div(n), s = i.add(r.mul(d(o).sub(a))), l = L(t.mul(z(s, 0)).negate());
					e.frontColor.addAssign(l.mul(r.mul(c)));
				};
				e.gate ? be(e.gate, o) : o();
			}
			u.addAssign(l);
		});
	}
	function g(e) {
		return H(Ne(we(e.x, e.z.negate()).div(2 * Math.PI).add(.5)), Ce(Oe(e.y, 0, 1)).mul(2 / Math.PI));
	}
	function _(e, t) {
		let o = {
			kr: V(0),
			km: V(0),
			eyeHeight: V(0),
			samples: V(Pe(1)),
			wavelength: V(new ct(1, 1, 1)),
			up: V(new ct(0, 1, 0)),
			lightDir: V(new ct(0, 1, 0))
		}, s = ye(() => {
			let e = Ve.xy.mul(.5).add(.5), n = t ? B(1, e.y) : e.y, r = e.x.sub(.5).mul(2 * Math.PI), s = n.mul(Math.PI / 2), c = ke(s), l = U(c.mul(Ke(r)), Ke(s), c.mul(ke(r)).negate()), u = U(1).div(Ue(o.wavelength, U(4))).mul(o.kr.mul(a)).add(o.km.mul(a)), f = R(10).add(o.eyeHeight), p = o.up.mul(f), m = R(2).mul(Me(p, l)), g = Me(p, p).sub(i * i), _ = R(.5).mul(m.negate().add(Je(z(m.mul(m).sub(g.mul(4)), 0)))), v = L(R(16).mul(R(10).sub(f))), y = Me(l, p).div(f), b = v.mul(d(y)), x = U(0).toVar();
			return h(l, u, p, _, b, o.samples, [{
				dir: Be(o.lightDir),
				gate: null,
				frontColor: x
			}]), Qe(x, 1);
		})();
		function c() {
			o.kr.value = n.kr.value, o.km.value = n.km.value, o.eyeHeight.value = n.eyeHeight.value, o.samples.value = n.samples.value, o.wavelength.value.copy(n.wavelength.value), o.up.value.copy(n.up.value), o.lightDir.value.copy(r[e].direction.value);
		}
		return {
			colorNode: s,
			sync: c
		};
	}
	let v = ye(() => {
		let e = ze;
		return e.z.assign(e.w), e;
	})(), y = ye(() => {
		let e = U(1).div(Ue(n.wavelength, U(4))), p = e.mul(n.kr.mul(a)).add(n.km.mul(a)), _ = U(0).toVar();
		_.assign(Be(t.direction ?? He.sub(Te)));
		let v = t.time ?? Ze, y = R(10).add(n.eyeHeight), b = n.up.mul(y), x = U(_.x, z(_.y, 0), _.z), S = U(0).toVar();
		S.assign(x.div(z(Fe(x), 1e-4)));
		let C = R(2).mul(Me(b, S)), w = Me(b, b).sub(i * i), T = R(.5).mul(C.negate().add(Je(z(C.mul(C).sub(w.mul(4)), 0)))), E = L(R(16).mul(R(10).sub(y))), D = Me(S, b).div(y), O = E.mul(d(D));
		function k(e) {
			let t = Be(e.direction), r = e.tint.mul(e.intensity), i = Me(_, t), a = i.negate(), o = e.angularRadius, s = ke(z(Se(Oe(i, -1, 1)).sub(o), 0)), c = Ge(o.greaterThan(0), s, i), l = c.negate(), u = Me(t, n.up), f = R(1).div(t.y.abs().add(.15)), m = H(t.x, t.z).mul(f), h = f, g = L(p.mul(E.mul(d(u))).negate()), v = z(z(g.r, g.g), g.b);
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
		let A = r.map(k);
		be(f.greaterThan(.5), () => {
			let e = g(S);
			A.forEach((t, n) => {
				be(t.atmosphereRelevant, () => {
					t.frontColor.assign(m[n].sample(e).level(0).rgb);
				});
			});
		}).Else(() => {
			h(S, p, b, T, O, n.samples, A.map((e) => ({
				dir: e.dir,
				gate: e.light.intensity.greaterThan(1e-6),
				frontColor: e.frontColor
			})));
		});
		let j = U(0).toVar(), ee = U(0).toVar();
		for (let t of A) be(t.atmosphereRelevant, () => {
			let r = t.frontColor.mul(e.mul(n.kr)).mul(t.irradiance), i = t.frontColor.mul(n.km).mul(t.irradiance), a = vn(t.phaseCos).mul(r);
			ee.addAssign(a), j.addAssign(a.add(yn(n.mieDirectionalG, t.phaseCosEff).mul(i)));
		});
		let M = L(p.mul(E.mul(d(Me(_, b).div(y)))).negate()), N = A.reduce((e, t) => e.add(t.irradiance.mul(qe(.9999566769464484, .9999766769464484, t.cosTheta).mul(t.light.showDisc))), U(0)).mul(M).mul(qe(R(-.0093), R(0), _.y));
		function te(e, t, n, r, i) {
			let a = u.sample(e).level(n).r, o = u.sample(t).level(r).r;
			return {
				a,
				b: o,
				level: Re(a, o, i.blend).mul(i.norm).add(i.bias)
			};
		}
		function ne(e, t, n, r, i, a, o) {
			let { a: s, b: c, level: l } = te(e, t, n, r, a), d = H(s.sub(.5), c.sub(.5)).mul(1), f = u.sample(e.mul(5).add(.37).add(d)).level(i).r, p = z(l.sub(B(1, o.coverage)), 0), m = o.density.mul(10), h = L(p.mul(m).negate());
			return z(p.sub(f.mul(.12).mul(h)), 0).mul(m);
		}
		function re(e, t, n, r, i, a) {
			let { level: o } = te(e, t, n.add(2), r.add(2), i);
			return z(o.sub(B(1, a)), 0);
		}
		function ie(e) {
			return Ie(z(z(Fe(Ae(e)), Fe(je(e))).mul(n.fieldSize), 1e-6));
		}
		function ae(e) {
			let t = z(R(10).add(e), y.add(1e-4)), n = R(2).mul(Me(b, _)), r = Me(b, b).sub(t.mul(t)), i = R(.5).mul(n.negate().add(Je(z(n.mul(n).sub(r.mul(4)), 0))));
			return {
				worldXZ: b.add(_.mul(i)).xz,
				t: i,
				shellRadius: t
			};
		}
		function oe(e, t, n, r, i) {
			let a = ke(t), o = Ke(t);
			return H(e.x.mul(a).sub(e.y.mul(o)), e.x.mul(o).add(e.y.mul(a))).add(v.mul(n)).div(r).add(i);
		}
		function se(e, t) {
			return {
				uvA: oe(e, t.seed, t.speed, t.featureSize, t.seed),
				uvB: oe(e, t.seed.add(s), t.morphSpeed, t.featureSize.mul(t.morphScale), t.seed.add(17.31))
			};
		}
		function P(e) {
			let { worldXZ: t, t: n, shellRadius: r } = ae(e.altitude), { uvA: i, uvB: a } = se(t, e), o = e.morphBlend, s = R(1).div(Je(B(1, o).mul(B(1, o)).add(o.mul(o)))), c = {
				blend: o,
				norm: s,
				bias: R(.5).mul(B(1, s))
			}, l = L(R(16).mul(R(10).sub(r))), u = Me(b, _).add(n).div(r), f = z(O.sub(l.mul(d(u))), 0), m = L(p.mul(f).negate()), h = ie(i), g = ie(a);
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
		function ce(e, t, n, r) {
			let { worldXZ: i, uvA: a, uvB: s, lodA: u, lodB: f, lodDetail: m, morph: h, shellDensity: g, airTransmit: _ } = t, v = ne(a, s, u, f, m, h, e), y = B(1, L(v.negate())).toVar(), b = y.mul(B(2, y)), x = n.altitude.sub(e.altitude), S = z(x, 0), C = qe(R(0), R(.01), x).mul(n.enabled), w = u.add(Ie(e.featureSize.div(n.featureSize))), T = w.sub(Ie(n.morphScale)), E = U(0).toVar();
			for (let t of A) be(t.relevant, () => {
				let m = t.slope.div(e.featureSize).mul(o), _ = H(t.slope.x.mul(c).sub(t.slope.y.mul(l)), t.slope.x.mul(l).add(t.slope.y.mul(c))).div(e.featureSize.mul(e.morphScale)).mul(o), v = H(a).toVar(), y = H(s).toVar(), x = R(0).toVar();
				xe(4, () => {
					v.addAssign(m), y.addAssign(_), x.addAssign(re(v, y, u, f, h, e.coverage));
				});
				let D = x.mul(1 / 4).mul(e.density).mul(10).mul(t.pathLength).toVar(), O = se(i.add(t.slope.mul(S)), n);
				D.addAssign(re(O.uvA, O.uvB, w, T, r.morph, n.coverage).mul(n.density).mul(10).mul(.2).mul(t.pathLength).mul(C));
				let k = t.irradiance.mul(L(p.mul(g.mul(d(t.cosZenith))).negate())), A = R(0);
				for (let n = 0; n < 3; n += 1) A = A.add(R(.6 ** n).mul(yn(e.phaseG.mul(.75 ** n), t.cosThetaEff)).mul(L(D.mul(.5 ** n).negate())));
				let j = qe(e.phaseG.sub(.3), Le(e.phaseG.add(.2), .98), t.cosThetaEff);
				E.addAssign(k.mul(.06).mul(A).mul(Re(b, R(1), j)));
			});
			let D = ee.mul(.9).mul(L(v.mul(.25).negate()));
			return {
				color: E.add(D).mul(_).add(ee.mul(B(1, _))),
				alpha: y
			};
		}
		let le = P(n.cloudLow), ue = P(n.cloudHigh), de = R(0).toVar(), fe = R(0).toVar(), pe = U(0).toVar(), me = U(0).toVar();
		be(_.y.greaterThan(0).and(n.cloudHigh.enabled.greaterThan(0)).and(n.cloudHigh.coverage.greaterThan(0)), () => {
			let e = ce(n.cloudHigh, ue, n.cloudLow, le);
			fe.assign(e.alpha), me.assign(e.color);
		}), be(_.y.greaterThan(0).and(n.cloudLow.enabled.greaterThan(0)).and(n.cloudLow.coverage.greaterThan(0)), () => {
			let e = ce(n.cloudLow, le, n.cloudHigh, ue);
			de.assign(e.alpha), pe.assign(e.color);
		});
		let F = n.cloudHigh.altitude.greaterThanEqual(n.cloudLow.altitude), he = Ge(F, me, pe), ge = Ge(F, fe, de), _e = Ge(F, pe, me), I = Ge(F, de, fe);
		j.assign(Re(j, he, ge)), j.assign(Re(j, _e, I)), j.addAssign(N.mul(B(1, ge)).mul(B(1, I)));
		let ve = L(n.mistDensity.mul(L(n.eyeHeight.div(n.mistHeight).negate())).div(z(_.y, .015)).negate()), ye = A.reduce((e, t) => e.add(t.irradiance.mul(t.groundTransmit).mul(R(.05).add(yn(R(-.5), t.phaseCosEff).mul(.02)))), U(0));
		j.assign(j.mul(ve).add(ye.mul(B(1, ve))));
		let Ce = U(de, fe, de.mul(fe)), we = B(1, ge).mul(B(1, I));
		return Sn(Ce, j, M.mul(we).mul(ve));
	})(), b = ye(() => {
		let e = y;
		return Qe(Re(B(1, L(e.get("radiance").mul(n.exposure).negate())), e.get("debugColor"), n.debugLayers), 1);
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
function wn(e, t) {
	let n = I.MathUtils.degToRad(90 - e), r = I.MathUtils.degToRad(t), i = new I.Vector3().setFromSphericalCoords(1, n, r);
	return [
		i.x,
		i.y,
		i.z
	];
}
var Tn = {
	direction: wn(18, 180),
	directionLayerId: null,
	disc: !0,
	intensity: 20,
	tint: "#ffffff"
}, En = {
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
	field: sn,
	km: .001,
	kr: .0025,
	mieDirectionalG: -.99,
	mistDensity: .04,
	mistHeight: .003,
	moon: {
		direction: wn(-30, 0),
		directionLayerId: null,
		disc: !0,
		intensity: .2,
		tint: "#fff2e0"
	},
	motionMode: "static",
	samples: 5,
	sun: Tn,
	time: 0
}, Dn = {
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
	field: sn,
	km: .0104,
	kr: 7e-4,
	mieDirectionalG: -.956,
	mistDensity: .12,
	mistHeight: .004,
	moon: {
		direction: wn(11.1, 180),
		directionLayerId: null,
		disc: !1,
		intensity: 1.1,
		tint: "#bbdafb"
	},
	motionMode: "static",
	samples: 9,
	sun: {
		direction: wn(-12.8, 180),
		directionLayerId: null,
		disc: !1,
		intensity: 0,
		tint: "#ffffff"
	},
	time: 0
};
function On(e) {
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
function kn() {
	return On(En);
}
function An(e) {
	return [
		e.size,
		e.tiles,
		e.octaves,
		e.persistence,
		e.seed
	].join(":");
}
function jn(e) {
	return {
		octaves: e.octaves,
		persistence: e.persistence,
		seed: e.seed,
		size: e.size,
		tiles: e.tiles
	};
}
function Mn(e, t) {
	let n = /* @__PURE__ */ new Set(), r = !1, i = (e) => {
		e.forEach((e) => {
			if (e.type === "group") {
				i(e.children);
				return;
			}
			if (e.type !== "clouds") return;
			n.add(e.id);
			let a = An(e.params.field), o = t.get(e.id);
			if (o?.userData.cloudFieldKey === a || !e.enabled) return;
			let s = hn(jn(e.params.field));
			s.name = `Cloud field ${e.id}`, s.userData.cloudFieldKey = a, t.set(e.id, s), o?.dispose(), r = !0;
		});
	};
	return i(e.nodes), Array.from(t.entries()).forEach(([e, i]) => {
		n.has(e) || (i.dispose(), t.delete(e), r = !0);
	}), r;
}
function Nn(e) {
	e.forEach((e) => e.dispose()), e.clear();
}
function Pn(e, t) {
	e?.sampleData.forEach((e, n) => {
		let r = t.get(n);
		r && e.model.setFieldTexture(r);
	});
}
function Fn(e, t) {
	t.direction.value.set(...e.direction).normalize(), t.intensity.value = e.intensity * (e.resolvedIntensityScale ?? 1), t.tint.value.set(e.tint), t.showDisc.value = e.disc && !e.resolvedSourceDisc ? 1 : 0, t.angularRadius.value = e.resolvedAngularRadius ?? 0;
}
function In(e, t) {
	t.enabled.value = +!!e.enabled, t.altitude.value = e.altitude, t.featureSize.value = e.featureSize, t.speed.value = e.speed, t.morphBlend.value = e.morphBlend, t.morphScale.value = e.morphScale, t.morphSpeed.value = e.morphSpeed, t.coverage.value = e.coverage, t.density.value = e.density, t.phaseG.value = e.phaseG;
}
function Ln(e, t) {
	e.uniforms.kr.value = t.kr, e.uniforms.km.value = t.km, e.uniforms.mieDirectionalG.value = t.mieDirectionalG, e.uniforms.samples.value = Math.round(t.samples), e.uniforms.eyeHeight.value = t.eyeHeight, e.uniforms.mistDensity.value = t.mistDensity, e.uniforms.mistHeight.value = t.mistHeight, e.uniforms.exposure.value = t.exposure, e.uniforms.fieldSize.value = t.field.size, e.uniforms.debugLayers.value = +!!t.debugLayers, Fn(t.sun, e.uniforms.sun), Fn(t.moon, e.uniforms.moon), In(t.cloudLow, e.uniforms.cloudLow), In(t.cloudHigh, e.uniforms.cloudHigh);
}
function Rn(e) {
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
function zn(e) {
	return e.map((e) => ({
		layerId: e.layer.id,
		model: null,
		motionMode: e.layer.params.motionMode,
		time: null
	}));
}
function Bn({ bindings: e, direction: t, resourceTextures: n, uniforms: r }) {
	let i = /* @__PURE__ */ new Map(), a = {}, o = {};
	return e.forEach((e, s) => {
		let c = e.layer.params, l = n.get(e.layer.id);
		if (!l) return;
		let u = V(c.time), d = Cn(l, {
			direction: t,
			time: u
		});
		Ln(d, c), r[s].model = d, r[s].time = u;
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
function Vn(e, t) {
	let n = e.find((e) => e.layerId === t.id);
	n?.model && (Ln(n.model, t.params), n.motionMode = t.params.motionMode, t.params.motionMode === "static" && n.time && (n.time.value = t.params.time));
}
function Hn(e, t) {
	e.forEach((e) => {
		e.time && e.motionMode === "dynamic" && (e.time.value = t);
	});
}
function Un(e) {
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
var Wn = {
	collect: Rn,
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
		return r ? Un(r) : an();
	},
	createSampleNodes: Bn,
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
	createUniforms: zn,
	getTopologyKey: () => ({}),
	type: "clouds",
	updateTime: Hn,
	updateUniforms: Vn
};
F({
	type: "clouds",
	updateLive: (e, t) => e.applyLayerParams(t),
	wgsl: Wn,
	getTopologyKey: (e) => Wn.getTopologyKey(e),
	consumesLightSources: !0,
	isAnimated: (e) => e.params.motionMode === "dynamic"
});
//#endregion
//#region src/skybox/stops.ts
function Gn(e) {
	return [...e.stops].map((e) => ({
		color: e.color,
		midpoint: P((e.midpoint ?? 50) / 100, .01, .99),
		opacity: P(e.opacity / 100),
		t: P(e.location / 100)
	})).sort((e, t) => e.t - t.t);
}
function Kn(e) {
	let [t, n, r] = ge(e.color);
	return new I.Vector4(t, n, r, e.opacity);
}
//#endregion
//#region src/layer-addons/builtins/gradient.ts
function qn(e) {
	let t = e * Math.PI / 180;
	return [
		Math.sin(t),
		Math.cos(t),
		0
	];
}
function Jn(e, t) {
	let n = qn(t.rotation), r = e[0] * n[0] + e[1] * n[1] + e[2] * n[2];
	return te(se(t.stops), r * .5 + .5);
}
function Yn(e) {
	let t = e * Math.PI / 180;
	return new I.Vector3(Math.sin(t), Math.cos(t), 0).normalize();
}
function Xn(e) {
	return e.map((e) => {
		let t = Gn(e.layer.params);
		return {
			axis: V(Yn(e.layer.params.rotation)),
			layerId: e.layer.id,
			stops: Array.from({ length: e.stopCount }, (e, n) => {
				let r = t[n] ?? {
					color: "#000000",
					midpoint: .5,
					opacity: 0,
					t: 0
				};
				return {
					color: V(Kn(r)),
					midpoint: V(r.midpoint),
					t: V(r.t)
				};
			})
		};
	});
}
function Zn(e, t) {
	let n = e.find((e) => e.layerId === t.id);
	if (!n) return;
	let r = Gn(t.params);
	n.axis.value.copy(Yn(t.params.rotation)), n.stops.forEach((e, t) => {
		let n = r[t] ?? {
			color: "#000000",
			midpoint: .5,
			opacity: 0,
			t: 0
		};
		e.color.value.copy(Kn(n)), e.midpoint.value = n.midpoint, e.t.value = n.t;
	});
}
function Qn(e) {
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
function $n(e) {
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
var er = {
	collect: Qn,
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
		return r ? $n(r) : an();
	},
	createSampleParameters: (e, t) => Object.fromEntries(e.flatMap((e) => {
		let n = t[e.index];
		return [[`${e.parameterPrefix}Axis`, n.axis], ...Array.from({ length: e.stopCount }, (t, r) => [
			[`${e.parameterPrefix}StopColor${r}`, n.stops[r].color],
			[`${e.parameterPrefix}StopMidpoint${r}`, n.stops[r].midpoint],
			[`${e.parameterPrefix}StopT${r}`, n.stops[r].t]
		]).flat()];
	})),
	createUniforms: Xn,
	getTopologyKey: (e) => ({
		mode: e.params.mode,
		stopCount: e.params.stops.length
	}),
	type: "gradient",
	updateUniforms: Zn
};
F({
	type: "gradient",
	sampleCpu: (e, t) => Jn(e, t),
	updateLive: (e, t) => e.applyLayerParams(t),
	wgsl: er,
	getTopologyKey: (e) => er.getTopologyKey(e)
});
//#endregion
//#region src/skybox/colors.ts
function tr(e) {
	let [t, n, r] = ge(e);
	return new I.Vector3(t, n, r);
}
//#endregion
//#region src/layer-addons/builtins/field-gradient.ts
function nr(e, t) {
	if (t.anchors.length === 0) return [
		0,
		0,
		0,
		0
	];
	let n = A(e, P(t.amplitude, 0, .6), Math.max(1e-4, t.frequency)), r = 0, i = 0, a = 0, o = 0;
	return t.anchors.forEach((e) => {
		let s = l(n, w(e.x, e.y)), c = t.mode === "gaussian" ? Math.exp(-(s * s) / (2 * (.46 / t.power) ** 2)) : 1 / (s + 5e-4) ** t.power, u = ge(e.color);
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
function rr(e) {
	return +(e === "gaussian");
}
function ir(e, t) {
	let n = (P(e) - .5) * Math.PI * 2, r = (.5 - P(t)) * Math.PI, i = Math.cos(r);
	return new I.Vector3(i * Math.cos(n), Math.sin(r), i * Math.sin(n)).normalize();
}
function ar(e) {
	return e.map((e) => ({
		amplitude: V(P(e.layer.params.amplitude, 0, .6)),
		anchors: Array.from({ length: e.anchorCount }, (t, n) => {
			let r = e.layer.params.anchors[n] ?? {
				color: "#000000",
				x: .5,
				y: .5
			};
			return {
				color: V(tr(r.color)),
				direction: V(ir(r.x, r.y))
			};
		}),
		frequency: V(Math.max(1e-4, e.layer.params.frequency)),
		layerId: e.layer.id,
		mode: V(rr(e.layer.params.mode)),
		power: V(Math.max(1e-4, e.layer.params.power))
	}));
}
function or(e, t) {
	let n = e.find((e) => e.layerId === t.id);
	n && (n.amplitude.value = P(t.params.amplitude, 0, .6), n.frequency.value = Math.max(1e-4, t.params.frequency), n.mode.value = rr(t.params.mode), n.power.value = Math.max(1e-4, t.params.power), n.anchors.forEach((e, n) => {
		let r = t.params.anchors[n] ?? {
			color: "#000000",
			x: .5,
			y: .5
		};
		e.color.value.copy(tr(r.color)), e.direction.value.copy(ir(r.x, r.y));
	}));
}
function sr(e) {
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
function cr(e) {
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
    ${nn("fieldDirection", "vec3<f32>", "direction")}
    let warpScale = warpAmplitude;
    if (warpScale > 0.0) {
      let warpX = sin((direction.y * warpFrequency + 0.23) * ${q(Math.PI * 2)}) * cos((direction.z * warpFrequency + 0.41) * ${q(Math.PI * 2)});
      let warpY = cos((direction.z * warpFrequency + 0.17) * ${q(Math.PI * 2)}) * sin((direction.x * warpFrequency + 0.37) * ${q(Math.PI * 2)});
      let warpZ = sin((direction.x * warpFrequency - 0.31) * ${q(Math.PI * 2)}) * cos((direction.y * warpFrequency + 0.29) * ${q(Math.PI * 2)});
      fieldDirection = normalize(direction + vec3<f32>(warpX, warpY, warpZ) * warpScale);
    }
    ${nn("weightedColor", "vec3<f32>", "vec3<f32>(0.0)")}
    ${nn("weightSum", "f32", "0.0")}
    ${t}
    if (weightSum > 0.0) {
      effectColor = vec4<f32>(weightedColor / weightSum, 1.0);
    } else {
      effectColor = vec4<f32>(0.0, 0.0, 0.0, 0.0);
    }
  }`;
}
var lr = {
	collect: sr,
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
		return r ? cr(r) : an();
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
	createUniforms: ar,
	getTopologyKey: (e) => ({ anchorCount: e.params.anchors.length }),
	type: "field-gradient",
	updateUniforms: or
};
F({
	type: "field-gradient",
	sampleCpu: (e, t) => nr(e, t),
	updateLive: (e, t) => e.applyLayerParams(t),
	wgsl: lr,
	getTopologyKey: (e) => lr.getTopologyKey(e)
});
//#endregion
//#region src/skybox/empty-texture.ts
var ur = new I.DataTexture(new Uint8Array([
	0,
	0,
	0,
	0
]), 1, 1, I.RGBAFormat);
ur.colorSpace = I.SRGBColorSpace, ur.needsUpdate = !0;
//#endregion
//#region src/skybox/overlay.ts
var dr = .18, fr = .75, pr = 1.75, mr = 1e-4, hr = .01;
//#endregion
//#region src/layer-addons/builtins/image.ts
function gr(e, t) {
	let n = t.placement;
	if (!n || !t.pixels || t.width <= 0 || t.height <= 0) return [
		0,
		0,
		0,
		0
	];
	let r = Ft(e, n);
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
function _r(e) {
	if (!e) return {
		centerDirection: new I.Vector3(0, 0, -1),
		halfSize: new I.Vector2(0, 0),
		tangentX: new I.Vector3(1, 0, 0),
		tangentY: new I.Vector3(0, 1, 0)
	};
	let t = Dt(e);
	return {
		centerDirection: new I.Vector3(...t.centerDirection),
		halfSize: new I.Vector2(Math.max(0, Math.tan(t.angularWidth / 2)), Math.max(0, Math.tan(t.angularHeight / 2))),
		tangentX: new I.Vector3(...t.tangentX),
		tangentY: new I.Vector3(...t.tangentY)
	};
}
function vr(e) {
	return e.map((e) => {
		let t = _r(e.layer.params.placement);
		return {
			centerDirection: V(t.centerDirection),
			halfSize: V(t.halfSize),
			layerId: e.layer.id,
			tangentX: V(t.tangentX),
			tangentY: V(t.tangentY)
		};
	});
}
function yr(e, t, n) {
	let r = e.find((e) => e.layerId === t);
	if (!r) return;
	let i = _r(n);
	r.centerDirection.value.copy(i.centerDirection), r.tangentX.value.copy(i.tangentX), r.tangentY.value.copy(i.tangentY), r.halfSize.value.copy(i.halfSize);
}
function br(e, t) {
	e.userData.applyImageLayerPlacement = t;
}
function xr(e) {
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
function Sr(e, t) {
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
      let imageEdgeWidth = clamp(fwidth(imageEdgeDistance), 0.000001, ${q(hr)});
      let imageHardInside = step(${q(mr)}, imageDenom) *
        step(0.0, ${t.halfSize}.x) *
        step(0.0, ${t.halfSize}.y);
      let imageNearRect = step(-imageEdgeWidth, imageEdgeDistance);
      let imageValid = imageHardInside *
        imageNearRect *
        smoothstep(-imageEdgeWidth, imageEdgeWidth, imageEdgeDistance);
      return vec4<f32>(imageU, imageV, imageValid, 0.0);
    `;
}
function Cr(e) {
	return W(`
    fn skyboxStudioImageSampleInfo${e.index}(
      direction: vec3<f32>,
      imageCenterDirection: vec3<f32>,
      imageTangentX: vec3<f32>,
      imageTangentY: vec3<f32>,
      imageHalfSize: vec2<f32>
    ) -> vec4<f32> {
      ${Sr(e, {
		centerDirection: "imageCenterDirection",
		halfSize: "imageHalfSize",
		tangentX: "imageTangentX",
		tangentY: "imageTangentY"
	})}
    }
  `);
}
var wr = W("\n  fn skyboxStudioApplyImageMask(color: vec4<f32>, valid: f32) -> vec4<f32> {\n    return vec4<f32>(color.rgb, color.a * valid);\n  }\n");
function Tr(e, t) {
	return e.get(t.id) ?? ur;
}
function Er(e, t) {
	e.forEach((e, n) => {
		e.textureNode.value = t.get(n) ?? ur;
	});
}
function Dr(e, t, n, r) {
	let i = /* @__PURE__ */ new Map();
	return {
		sampleData: i,
		sampleNodes: Object.fromEntries(e.map((e) => {
			let a = r[e.index], o = Cr(e)({
				direction: t,
				imageCenterDirection: a.centerDirection,
				imageHalfSize: a.halfSize,
				imageTangentX: a.tangentX,
				imageTangentY: a.tangentY
			}), s = H(o.x, o.y), c = Xe(Tr(n, e.layer), s).setName(`imageTexture${e.index}`);
			c.getUniformHash = () => `skybox-image-texture:${e.layer.id}`;
			let l = wr({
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
var Or = {
	collect: xr,
	createParameterDeclarations: (e) => e.map((e) => `,
      ${e.parameterName}: vec4<f32>`).join(""),
	createSampleExpression: (e, t, n) => {
		let r = n.bindingsByLayerId.get(e.id);
		return r ? `effectColor = ${r.parameterName};` : an();
	},
	createSampleNodes: ({ bindings: e, direction: t, imageTextures: n, uniforms: r }) => {
		let i = Dr(e, t, n, r);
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
	createUniforms: vr,
	getTopologyKey: (e) => ({
		hasPlacement: !!e.params.placement,
		hasSrc: !!e.params.src,
		height: e.params.height,
		width: e.params.width
	}),
	type: "image",
	updateUniforms: (e, t) => yr(e, t.id, t.params.placement)
};
F({
	type: "image",
	sampleCpu: (e, t) => gr(e, t),
	updateLive: (e, t) => e.applyImagePlacement(t.id, t.params.placement),
	wgsl: Or,
	wgslEditorOverlay: !0,
	getTopologyKey: (e) => Or.getTopologyKey(e),
	getLightSource: (e) => {
		let t = e.placement;
		return t ? { direction: [...t.centerDirection] } : null;
	}
});
//#endregion
//#region src/layer-addons/builtins/moon/disc.ts
var kr = .94;
//#endregion
//#region src/layer-addons/builtins/moon/light-source.ts
function Ar(e) {
	let t = 180 / Math.PI * Math.min(Math.max(e, 0), Math.PI);
	return 10 ** (-.4 * (.026 * t + 4e-9 * t ** 4));
}
function jr(e) {
	return Math.min(Math.abs(e - .5) * 2 * Math.PI, Math.PI);
}
function Mr(e) {
	let t = e.resolvedLightDirection;
	if (!e.lightLayerId || !t) return null;
	let n = Dt(e.placement), r = n.centerDirection, i = t[0] * n.tangentX[0] + t[1] * n.tangentX[1] + t[2] * n.tangentX[2], a = t[0] * n.tangentY[0] + t[1] * n.tangentY[1] + t[2] * n.tangentY[2], o = -(t[0] * r[0] + t[1] * r[1] + t[2] * r[2]), s = Math.hypot(i, a, o);
	return s > 1e-6 ? [
		i / s,
		a / s,
		o / s
	] : null;
}
var Nr = Math.tan(Rt / 2), Pr = 16;
function Fr(e) {
	let t = Dt(e.placement), n = Math.tan(Math.min(t.angularWidth, Math.PI * .9) / 2) * Math.tan(Math.min(t.angularHeight, Math.PI * .9) / 2) / (Nr * Nr), r = Mr(e), i = Ar(r ? Math.acos(Math.min(Math.max(r[2], -1), 1)) : jr(e.phase)) * n * Math.max(e.exposure, 0);
	return {
		direction: [...t.centerDirection],
		intensityScale: Number.isFinite(i) ? Math.min(Math.max(i, 0), 16) : 1,
		angularRadius: .5 * kr * Math.min(t.angularWidth, t.angularHeight),
		rendersOwnDisc: !0
	};
}
//#endregion
//#region src/layer-addons/builtins/moon.ts
function Ir(e) {
	let t = Dt(e);
	return {
		centerDirection: new I.Vector3(...t.centerDirection),
		halfSize: new I.Vector2(Math.max(0, Math.tan(t.angularWidth / 2)), Math.max(0, Math.tan(t.angularHeight / 2))),
		tangentX: new I.Vector3(...t.tangentX),
		tangentY: new I.Vector3(...t.tangentY)
	};
}
function Lr(e) {
	return e.map((e) => {
		let t = Ir(e.layer.params.placement);
		return {
			centerDirection: V(t.centerDirection),
			halfSize: V(t.halfSize),
			layerId: e.layer.id,
			tangentX: V(t.tangentX),
			tangentY: V(t.tangentY)
		};
	});
}
function Rr(e, t, n) {
	let r = e.find((e) => e.layerId === t);
	if (!r) return;
	let i = Ir(n);
	r.centerDirection.value.copy(i.centerDirection), r.halfSize.value.copy(i.halfSize), r.tangentX.value.copy(i.tangentX), r.tangentY.value.copy(i.tangentY);
}
function zr(e) {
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
var Br = W(`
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
`), Vr = W("\n  fn skyboxStudioApplyMoonMask(color: vec4<f32>, valid: f32) -> vec4<f32> {\n    return vec4<f32>(color.rgb, color.a * valid);\n  }\n");
function Hr(e, t) {
	e?.sampleData.forEach((e, n) => {
		e.textureNode.value = t.get(n) ?? ur;
	});
}
F({
	type: "moon",
	getTopologyKey: () => ({}),
	updateLive: (e, t) => {
		e.applyLayerParams(t), e.scheduleResourceBake(t.id, t.params);
	},
	wgsl: {
		collect: zr,
		createParameterDeclarations: (e) => e.map((e) => `,\n      ${e.parameterName}: vec4<f32>`).join(""),
		createSampleExpression: (e, t, n) => {
			let r = n.bindingsByLayerId.get(e.id);
			return r ? `effectColor = ${r.parameterName};` : an();
		},
		createSampleNodes: ({ bindings: e, direction: t, resourceTextures: n, uniforms: r }) => {
			let i = /* @__PURE__ */ new Map(), a = Object.fromEntries(e.map((e) => {
				let a = r[e.index], o = Br({
					centerDirection: a.centerDirection,
					direction: t,
					halfSize: a.halfSize,
					tangentX: a.tangentX,
					tangentY: a.tangentY
				}), s = Xe(n.get(e.layer.id) ?? ur, H(o.x, o.y)).setName(`moonTexture${e.index}`);
				s.getUniformHash = () => `skybox-moon-texture:${e.layer.id}`;
				let c = Vr({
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
		createUniforms: Lr,
		getTopologyKey: () => ({}),
		type: "moon",
		updateUniforms: (e, t) => Rr(e, t.id, t.params.placement)
	},
	wgslEditorOverlay: !0,
	getLightSource: (e) => Fr(e),
	consumesLightSources: !0
});
//#endregion
//#region src/spot-transform.ts
var Ur = Math.PI / 12;
function J(e, t, n) {
	return Math.min(n, Math.max(t, e));
}
function Wr(e) {
	return e * 180 / Math.PI;
}
function Gr(e) {
	return ((e + 180) % 360 + 360) % 360 - 180;
}
function Kr() {
	return {
		angularRadius: Ur,
		baseAngularRadius: Ur,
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
function qr(e) {
	let t = e, n = Kr(), r = Math.max(1e-4, typeof t?.baseAngularRadius == "number" ? t.baseAngularRadius : n.baseAngularRadius);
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
function Jr(e) {
	let t = K(e.centerDirection);
	return {
		x: Gr(Wr(Math.atan2(t[0], -t[2]))),
		y: Wr(Math.asin(J(t[1], -1, 1)))
	};
}
function Yr(e, t) {
	return {
		...qr(e),
		centerDirection: kt({
			x: t.x,
			y: J(t.y, -pt, pt)
		})
	};
}
function Xr(e) {
	let t = qr(e);
	return t.angularRadius / t.baseAngularRadius;
}
function Zr(e, t) {
	let n = qr(e);
	return {
		...n,
		angularRadius: Math.max(1e-4, n.baseAngularRadius * Math.max(1e-4, t))
	};
}
function Qr(e, t) {
	let n = qr(t), r = K(e), i = K(n.centerDirection), a = r[0] * i[0] + r[1] * i[1] + r[2] * i[2];
	return Math.acos(J(a, -1, 1)) <= n.angularRadius;
}
//#endregion
//#region src/skybox/editor-presentation.ts
var $r = {
	hoveredLayerId: null,
	selectedLayerId: null
};
function ei(e, t) {
	return +(t === e);
}
function ti(e, t) {
	return +(t === e);
}
function ni(e, t) {
	return Math.max(ei(e, t.hoveredLayerId), ti(e, t.selectedLayerId));
}
function ri(e, t) {
	return e.map((e) => ({
		active: V(ni(e.layer.id, t)),
		layerId: e.layer.id
	}));
}
function ii(e, t) {
	e.forEach((e) => {
		e.active.value = ni(e.layerId, t);
	});
}
function ai(e, t) {
	e.userData.applyEditorLayerState = t;
}
var oi = W(`
  fn skyboxStudioApplyImageEditorRectOverlay(
    color: vec4<f32>,
    uv: vec2<f32>,
    valid: f32,
    activeValue: f32
  ) -> vec4<f32> {
    let activeAmount = clamp(activeValue, 0.0, 1.0);
    let rectCoverage = valid * activeAmount;
    let edgeDistance = min(min(uv.x, 1.0 - uv.x), min(uv.y, 1.0 - uv.y));
    let edgeWidth = clamp(fwidth(edgeDistance), 0.000001, ${q(hr)});
    let bounds = rectCoverage * (
      1.0 - smoothstep(
        edgeWidth * ${q(fr)},
        edgeWidth * ${q(pr)},
        edgeDistance
      )
    );
    let rectAlpha = rectCoverage * ${q(dr)};
    let overlayAlpha = max(rectAlpha, bounds);
    return vec4<f32>(
      mix(color.rgb, vec3<f32>(1.0, 0.0, 0.0), overlayAlpha),
      color.a
    );
  }
`), si = W(`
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
    let spotEdgeWidth = clamp(fwidth(spotEdgeDistance), 0.000001, ${q(hr)});
    let spotValid = step(${q(mr)}, spotDenom) *
      step(-spotEdgeWidth, spotEdgeDistance) *
      smoothstep(-spotEdgeWidth, spotEdgeWidth, spotEdgeDistance);

    return vec4<f32>(spotU, spotV, spotValid, 0.0);
  }
`);
//#endregion
//#region src/layer-addons/builtins/spot.ts
function ci(t, n) {
	let r = qr(n), i = fe(t), a = fe(r.centerDirection), o = S(i, a), s = Math.acos(P(o, -1, 1)), c = Math.max(r.angularRadius, 1e-4), l = s / c;
	if (r.colorMode === "gradient") return l > 1 ? [
		0,
		0,
		0,
		0
	] : te(se(r.stops), l);
	let u = le(t, a, c), d = u.d, f = ge(r.lightColor), p = r.brightness, m = P(1 - d / r.coreRadius) ** +r.coreSoftness, h = P(1 - d / r.glowSize) ** 2 * r.glowStrength, g = P(1 - d / r.glareSize) ** 1.15 * r.glareStrength, _ = (m + h + g) * p, v = ue(f, _);
	v = ce(v, [
		Math.max(_ - 1, 0),
		Math.max(_ - 1, 0),
		Math.max(_ - 1, 0)
	]);
	let y = Math.max(r.haloInnerWidth, 1e-4), b = Math.max(r.haloOuterWidth, 1e-4), x = d - r.haloRadius, w = Math.exp(-pe(x / (x < 0 ? y : b))), T = C(e([
		1,
		1,
		1
	], ie(P((d - (r.haloRadius - y)) / (y + b))), r.dispersion), f), E = w * r.haloStrength * p;
	v = ce(v, ue(T, E)), v = ce(v, ue([
		1,
		1,
		1
	], Math.max(E - 1.2, 0) * .22));
	let D = Math.abs(u.y), k = Math.abs(u.x), A = Math.exp(-pe((k - r.haloRadius) / Math.max(r.dogSpread, 1e-4))) * Math.exp(-pe(D / Math.max(r.dogSpread * .72, 1e-4))), j = O(r.haloRadius, r.haloRadius + Math.max(r.dogStretch, 1e-4), k) * (1 - O(r.haloRadius + Math.max(r.dogStretch, 1e-4), r.haloRadius + Math.max(r.dogStretch * 2.2, 1e-4), k)) * Math.exp(-pe(D / Math.max(r.dogSpread * .9, 1e-4))), ee = C(e([
		1,
		1,
		1
	], ie(P((k - (r.haloRadius - r.dogSpread * 1.4)) / Math.max(r.dogSpread * 3.5, 1e-4))), r.dispersion), f), M = (A + j * .28) * r.dogStrength * p;
	v = ce(v, ue(ee, M)), v = ce(v, ue([
		1,
		1,
		1
	], Math.max(M - 1.1, 0) * .18));
	let N = P(Math.max(v[0], v[1], v[2]));
	return N <= 1e-5 ? [
		0,
		0,
		0,
		0
	] : [
		v[0] / N,
		v[1] / N,
		v[2] / N,
		N
	];
}
function li(e) {
	return +(e === "gradient");
}
function ui(e) {
	let t = qr(e);
	return {
		brightness: Math.max(0, t.brightness),
		centerDirection: new I.Vector3(...t.centerDirection).normalize(),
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
		lightColor: tr(t.lightColor),
		mode: li(t.colorMode),
		radius: Math.max(1e-4, t.angularRadius),
		stops: Gn(t)
	};
}
function di(e) {
	return e.map((e) => {
		let t = ui(e.layer.params);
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
					color: V(Kn(r)),
					midpoint: V(r.midpoint),
					t: V(r.t)
				};
			})
		};
	});
}
function fi(e, t) {
	let n = e.find((e) => e.layerId === t.id);
	if (!n) return;
	let r = ui(t.params);
	n.brightness.value = r.brightness, n.centerDirection.value.copy(r.centerDirection), n.coreRadius.value = r.coreRadius, n.coreSoftness.value = r.coreSoftness, n.dispersion.value = r.dispersion, n.dogSpread.value = r.dogSpread, n.dogStrength.value = r.dogStrength, n.dogStretch.value = r.dogStretch, n.glareSize.value = r.glareSize, n.glareStrength.value = r.glareStrength, n.glowSize.value = r.glowSize, n.glowStrength.value = r.glowStrength, n.haloInnerWidth.value = r.haloInnerWidth, n.haloOuterWidth.value = r.haloOuterWidth, n.haloRadius.value = r.haloRadius, n.haloStrength.value = r.haloStrength, n.lightColor.value.copy(r.lightColor), n.mode.value = r.mode, n.radius.value = r.radius, n.stops.forEach((e, t) => {
		let n = r.stops[t] ?? {
			color: "#000000",
			midpoint: .5,
			opacity: 0,
			t: 0
		};
		e.color.value.copy(Kn(n)), e.midpoint.value = n.midpoint, e.t.value = n.t;
	});
}
function pi(e) {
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
function mi(e) {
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
function hi(e) {
	let t = `${e.parameterPrefix}Mode > 0.5`, n = mi(e);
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
      ${nn("spotColor", "vec3<f32>", `${e.parameterPrefix}LightColor * spotMonoLight + vec3<f32>(max(spotMonoLight - 1.0, 0.0))`)}

      let spotHaloInner = max(${e.parameterPrefix}HaloInnerWidth, 0.0001);
      let spotHaloOuter = max(${e.parameterPrefix}HaloOuterWidth, 0.0001);
      let spotHaloDelta = spotD - ${e.parameterPrefix}HaloRadius;
      let spotHaloWidth = select(spotHaloOuter, spotHaloInner, spotHaloDelta < 0.0);
      let spotHaloEnvelope = exp(-pow(spotHaloDelta / spotHaloWidth, 2.0));
      let spotHaloT = clamp((spotD - (${e.parameterPrefix}HaloRadius - spotHaloInner)) / (spotHaloInner + spotHaloOuter), 0.0, 1.0);
      ${nn("spotSpectrum", "vec3<f32>", "vec3<f32>(1.0, 0.12, 0.05)")}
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
      ${nn("spotDogSpectrum", "vec3<f32>", "vec3<f32>(1.0, 0.12, 0.05)")}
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
var gi = {
	collect: pi,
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
		return r ? hi(r) : an();
	},
	createSampleNodes: ({ bindings: e, direction: t, uniforms: n }) => ({ editorProjectionByLayerId: new Map(e.map((e) => {
		let r = n[e.index], i = si({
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
	createUniforms: di,
	getTopologyKey: (e) => ({ stopCount: e.params.stops.length }),
	type: "spot",
	updateUniforms: fi
};
F({
	type: "spot",
	sampleCpu: (e, t) => ci(e, t),
	updateLive: (e, t) => e.applyLayerParams(t),
	wgsl: gi,
	wgslEditorOverlay: !0,
	getTopologyKey: (e) => gi.getTopologyKey(e),
	getLightSource: (e) => ({ direction: [...e.centerDirection] })
});
//#endregion
//#region src/sun-transform.ts
var _i = Math.PI / 12;
function vi(e, t, n) {
	return Math.min(n, Math.max(t, e));
}
function yi(e) {
	return e * 180 / Math.PI;
}
function bi(e) {
	return ((e + 180) % 360 + 360) % 360 - 180;
}
function xi() {
	return {
		angularRadius: _i,
		aureoleReach: 15,
		aureoleStrength: 1.2,
		baseAngularRadius: _i,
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
function Si(e) {
	let t = e, n = xi(), r = Math.max(1e-4, typeof t?.baseAngularRadius == "number" ? t.baseAngularRadius : n.baseAngularRadius);
	return {
		angularRadius: Math.max(1e-4, typeof t?.angularRadius == "number" ? t.angularRadius : r),
		aureoleReach: vi(typeof t?.aureoleReach == "number" ? t.aureoleReach : n.aureoleReach, 1.2, 30),
		aureoleStrength: vi(typeof t?.aureoleStrength == "number" ? t.aureoleStrength : n.aureoleStrength, 0, 6),
		baseAngularRadius: r,
		centerDirection: K(t?.centerDirection, n.centerDirection),
		coronaAxis: vi(typeof t?.coronaAxis == "number" ? t.coronaAxis : n.coronaAxis, 0, Math.PI),
		coronaGain: vi(typeof t?.coronaGain == "number" ? t.coronaGain : n.coronaGain, 0, 26),
		coronaSeed: vi(typeof t?.coronaSeed == "number" ? t.coronaSeed : n.coronaSeed, 0, 100),
		coronaStructure: vi(typeof t?.coronaStructure == "number" ? t.coronaStructure : n.coronaStructure, 0, 1),
		exposure: vi(typeof t?.exposure == "number" ? t.exposure : n.exposure, -2, 24),
		occluderLayerId: typeof t?.occluderLayerId == "string" ? t.occluderLayerId : null,
		...typeof t?.resolvedOccluderAngularRadius == "number" ? { resolvedOccluderAngularRadius: t.resolvedOccluderAngularRadius } : {},
		...t?.resolvedOccluderDirection ? { resolvedOccluderDirection: K(t.resolvedOccluderDirection) } : {}
	};
}
function Ci(e) {
	let t = K(e.centerDirection);
	return {
		x: bi(yi(Math.atan2(t[0], -t[2]))),
		y: yi(Math.asin(vi(t[1], -1, 1)))
	};
}
function wi(e, t) {
	return {
		...Si(e),
		centerDirection: kt({
			x: t.x,
			y: vi(t.y, -pt, pt)
		})
	};
}
function Ti(e) {
	let t = Si(e);
	return t.angularRadius / t.baseAngularRadius;
}
function Ei(e, t) {
	let n = Si(e);
	return {
		...n,
		angularRadius: Math.max(1e-4, n.baseAngularRadius * Math.max(1e-4, t))
	};
}
function Di(e, t) {
	let n = Si(t), r = K(e), i = K(n.centerDirection), a = r[0] * i[0] + r[1] * i[1] + r[2] * i[2];
	return Math.acos(vi(a, -1, 1)) <= n.angularRadius;
}
//#endregion
//#region src/layer-addons/builtins/sun/eclipse.ts
function Oi(e, t, n) {
	return Math.min(n, Math.max(t, e));
}
var ki = 16;
function Ai(e, t) {
	if (!(Number.isFinite(e) && Number.isFinite(t)) || t <= 0) return 0;
	let n = Math.max(e, 0);
	if (n >= 1 + t) return 0;
	if (t >= 1 && n <= t - 1) return 1;
	if (t < 1 && n <= 1 - t) return t * t;
	let r = Math.acos(Oi((n * n + 1 - t * t) / (2 * n), -1, 1)), i = Math.acos(Oi((n * n + t * t - 1) / (2 * n * t), -1, 1)), a = .5 * Math.sqrt(Math.max((1 + t - n) * (n + 1 - t) * (n - 1 + t) * (n + 1 + t), 0));
	return Oi((r + t * t * i - a) / Math.PI, 0, 1);
}
var ji = {
	active: 0,
	coverage: 0,
	occLocalX: 0,
	occLocalY: 0,
	occRadiusD: 0
};
function Mi(e) {
	let t = Si(e), n = t.resolvedOccluderDirection, r = t.resolvedOccluderAngularRadius ?? 0;
	if (!n || !(r > 0)) return ji;
	let i = fe(t.centerDirection), a = fe(n), o = S(i, a), s = Math.max(t.angularRadius, 1e-6), c = Math.acos(Oi(o, -1, 1)) / s, l = r / s;
	if (o <= .05 || c >= 1 + l + 4) return ji;
	let u = Ai(c, l), d = le(a, i, t.angularRadius), f = Math.tan(r) / t.angularRadius;
	return {
		active: 1,
		coverage: u,
		occLocalX: d.x,
		occLocalY: d.y,
		occRadiusD: f
	};
}
var Ni = Math.tan(Math.PI / 24);
function Pi(e) {
	let t = Si(e), n = Mi(t), r = Math.tan(Math.min(t.angularRadius, Math.PI * .9) / 2), i = r * r / (Ni * Ni), a = 2 ** t.exposure * i * (1 - n.coverage);
	return {
		direction: [...fe(t.centerDirection)],
		intensityScale: Number.isFinite(a) ? Oi(a, 0, 16) : 1,
		angularRadius: t.angularRadius,
		rendersOwnDisc: !0
	};
}
//#endregion
//#region src/layer-addons/builtins/sun.ts
var Fi = Math.PI * 2, Ii = [
	.52,
	.68,
	.82
], Li = 4, Ri = 10, zi = 6, Bi = .008, Vi = 16, Hi = .02;
function Ui(e, t) {
	let n = e * 123.34 % 1, r = t * 456.21 % 1;
	n = n < 0 ? n + 1 : n, r = r < 0 ? r + 1 : r;
	let i = n * (n + 45.32) + r * (r + 45.32);
	n += i, r += i;
	let a = n * r % 1;
	return a < 0 ? a + 1 : a;
}
function Wi(e, t) {
	let n = Math.floor(e), r = Math.floor(t), i = e - n, a = t - r;
	i = i * i * (3 - 2 * i), a = a * a * (3 - 2 * a);
	let o = Ui(n, r), s = Ui(n + 1, r), c = Ui(n, r + 1), l = Ui(n + 1, r + 1);
	return o + (s - o) * i + (c - o + (o - s + l - c) * i) * a;
}
function Gi(e, t, n) {
	let r = 0, i = 0, a = .5, o = e, s = t;
	for (let e = 0; e < 5 && !(e >= n); e += 1) r += a * Wi(o, s), i += a, o *= 2.03, s *= 2.03, a *= .5;
	return r / Math.max(i, 1e-5);
}
function Ki(e, t, n, r, i) {
	let a = Math.log(t), o = e + (Gi(Math.cos(e) * 4 + n + 77, Math.sin(e) * 4 + n * 1.9, 2) - .5) * .14 * (1 - Math.exp(-2 * a)), s = Gi(Math.cos(o) * 4 + n, Math.sin(o) * 4 + 1.7 * n, 4), c = (1 - Math.abs(2 * s - 1)) ** 3, l = 2.5 + 8 * Gi(Math.cos(e) * 4 + n + 31, Math.sin(e) * 4 + n - 12, 2), u = c * (1 - O(.4 * l, l, t)), d = Gi(Math.cos(e) * 26 + 7 + 1.3 * n, Math.sin(e) * 26 + n, 3), f = (1 - Math.abs(2 * d - 1)) ** 4 * (1 - O(1.08, 2.2, t)), p = O(.18, .72, Gi(Math.cos(e) * 2 + n + 50, Math.sin(e) * 2 + n * .7, 2)), m = Math.abs(Math.cos(e - r)), h = Math.abs(Math.sin(e - r));
	f *= .1 + .9 * m * m * m * m, u *= .25 + .75 * h * h;
	let g = i, _ = 1 + g * ((.12 + 2.8 * u) * (.2 + .8 * p) - 1), v = 1 + g * (.3 + 2.4 * f - 1), y = .0532 * t ** -2.5 * _, b = 1.425 * t ** -7 * _ * v, x = 2.565 * t ** -17 * (1 + g * (.8 + .4 * f - 1)), S = (y + b + x) * 1e-6;
	return [
		S,
		.985 * S,
		.96 * S
	];
}
function qi(e, t, n) {
	if (t < 1e-9) return e < n ? Math.PI : 0;
	let r = (e * e + t * t - n * n) / (2 * e * t);
	return r <= -1 ? Math.PI : r >= 1 ? 0 : Math.acos(r);
}
function Ji(e, t, n) {
	let r = 2 * Math.min(e, t), i = P(e + t - n, 0, r), a = P(e + t - (Fi - n), 0, r);
	return Math.min(i + a, r);
}
function Yi(e, t, n, r, i, a) {
	let o = qi(e, n, i), s = [
		0,
		0,
		0
	];
	for (let n = Li; n >= 1; --n) {
		let i = (n - .5) / Li, c = (n + .5) / Li, l = Math.sqrt(Math.max(0, 1 - i * i)), u = Math.sqrt(Math.max(0, 1 - c * c)), d = qi(e, t, n / Li * r), f = 2 * d - Ji(d, o, a);
		for (let e = 0; e < 3; e += 1) {
			let t = 1 - Ii[e] * (1 - l), r = n === Li ? 0 : 1 - Ii[e] * (1 - u);
			s[e] += (t - r) * f;
		}
	}
	return s;
}
function Xi(e, t, n = 0) {
	let r = Si(t), i = Mi(r), a = fe(r.centerDirection), o = Math.max(r.angularRadius, 1e-4), s = +(S(fe(e), a) > 0), c = le(e, a, o), l = Math.tan(o) / o, u = r.coronaSeed + n * Hi, d = c.d, f = c.x - i.occLocalX, p = c.y - i.occLocalY, m = Math.hypot(f, p), h = 1 - O(l - Bi, l + Bi, d), g = i.active * (1 - O(i.occRadiusD - Bi, i.occRadiusD + Bi, m)), _ = P(d / l), v = Math.sqrt(Math.max(0, 1 - _ * _)), y = h * (1 - g), b = 0;
	d > 1e-9 && m > 1e-9 && (b = Math.acos(P((c.x * f + c.y * p) / (d * m), -1, 1)));
	let x = r.aureoleReach * l, C = Math.max(.25 * Bi, 1e-7), w = [];
	for (let e = 1; e <= Li; e += 1) {
		let t = e / Li * l;
		w.push(P(Math.abs(d - t), C, x)), w.push(P(d + t, C, x));
	}
	w.push(P(Math.abs(m - i.occRadiusD), C, x)), w.push(P(m + i.occRadiusD, C, x)), w.sort((e, t) => e - t);
	let T = [
		0,
		0,
		0
	], E = 0, D = C;
	for (let e = 0; e <= Ri; e += 1) {
		let t = e < Ri ? w[e] : x;
		if (t > D) {
			let e = Math.log(t / D);
			for (let t = 0; t < zi; t += 1) {
				let n = (t + .5) / zi, r = D * Math.exp(e * n), a = (1 - O(.25 * x, x, r)) * e / zi, o = Yi(r, d, m, l, i.occRadiusD, b);
				T[0] += o[0] * a, T[1] += o[1] * a, T[2] += o[2] * a, E += a;
			}
			D = t;
		}
	}
	let k = Math.max(E, 1e-6) * Fi, A = [
		0,
		0,
		0
	];
	d > 1e-9 && (A = Ki(Math.atan2(c.y, c.x), Math.max(d / l, 1), u, r.coronaAxis, r.coronaStructure));
	let j = 2 ** r.exposure, ee = 2 ** (r.exposure + r.coronaGain) * (1 - g), M = [
		0,
		0,
		0
	];
	for (let e = 0; e < 3; e += 1) {
		let t = ((1 - Ii[e] * (1 - v)) * y + r.aureoleStrength * T[e] / k) * j + A[e] * ee;
		M[e] = t * (1 + t / Vi) / (1 + t) * s;
	}
	let N = P(Math.max(M[0], M[1], M[2])), te = P(Math.max(N, y * s));
	return te <= 1e-5 ? [
		0,
		0,
		0,
		0
	] : [
		M[0] / te,
		M[1] / te,
		M[2] / te,
		te
	];
}
var Zi = W("\n  fn skyboxStudioSunCorona(\n    phi: f32,\n    x: f32,\n    seed: f32,\n    axis: f32,\n    structure: f32\n  ) -> vec3<f32> {\n    let lx = log(x);\n    let unit = vec2<f32>(cos(phi), sin(phi));\n\n    let driftN = skyboxStudioSunFbm(unit * 4.0 + vec2<f32>(seed + 77.0, seed * 1.9), 2);\n    let lean = (driftN - 0.5) * 0.14 * (1.0 - exp(-2.0 * lx));\n\n    let leaned = vec2<f32>(cos(phi + lean), sin(phi + lean));\n    let nS = skyboxStudioSunFbm(leaned * 4.0 + vec2<f32>(seed, 1.7 * seed), 4);\n    let ridgeS = pow(1.0 - abs(2.0 * nS - 1.0), 3.0);\n    let reach = 2.5 + 8.0 * skyboxStudioSunFbm(unit * 4.0 + vec2<f32>(seed + 31.0, seed - 12.0), 2);\n    var streamer = ridgeS * (1.0 - smoothstep(0.4 * reach, reach, x));\n\n    let nP = skyboxStudioSunFbm(unit * 26.0 + vec2<f32>(7.0 + 1.3 * seed, seed), 3);\n    var plume = pow(1.0 - abs(2.0 * nP - 1.0), 4.0) * (1.0 - smoothstep(1.08, 2.2, x));\n\n    let holes = smoothstep(0.18, 0.72,\n      skyboxStudioSunFbm(unit * 2.0 + vec2<f32>(seed + 50.0, seed * 0.7), 2));\n\n    let ca = abs(cos(phi - axis));\n    let sa = abs(sin(phi - axis));\n    plume = plume * mix(0.10, 1.0, ca * ca * ca * ca);\n    streamer = streamer * mix(0.25, 1.0, sa * sa);\n\n    let S = mix(1.0, (0.12 + 2.8 * streamer) * mix(0.20, 1.0, holes), structure);\n    let P = mix(1.0, 0.30 + 2.4 * plume, structure);\n\n    let f = 0.0532 * pow(x, -2.5) * S;\n    let k1 = 1.425 * pow(x, -7.0) * S * P;\n    let k2 = 2.565 * pow(x, -17.0) * mix(1.0, 0.80 + 0.4 * plume, structure);\n    return vec3<f32>(1.0, 0.985, 0.96) * (f + k1 + k2) * 0.000001;\n  }\n", [W("\n  fn skyboxStudioSunFbm(p: vec2<f32>, octaves: i32) -> f32 {\n    var s = 0.0;\n    var n = 0.0;\n    var a = 0.5;\n    var q = p;\n    for (var i: i32 = 0; i < 5; i++) {\n      if (i >= octaves) { break; }\n      s = s + a * skyboxStudioSunVnoise(q);\n      n = n + a;\n      q = q * 2.03;\n      a = a * 0.5;\n    }\n    return s / max(n, 0.00001);\n  }\n", [W("\n  fn skyboxStudioSunVnoise(p: vec2<f32>) -> f32 {\n    let i = floor(p);\n    var f = fract(p);\n    f = f * f * (3.0 - 2.0 * f);\n    let a = skyboxStudioSunHash21(i);\n    let b = skyboxStudioSunHash21(i + vec2<f32>(1.0, 0.0));\n    let c = skyboxStudioSunHash21(i + vec2<f32>(0.0, 1.0));\n    let d = skyboxStudioSunHash21(i + vec2<f32>(1.0, 1.0));\n    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);\n  }\n", [W("\n  fn skyboxStudioSunHash21(p: vec2<f32>) -> f32 {\n    var q = fract(p * vec2<f32>(123.34, 456.21));\n    q = q + dot(q, q + 45.32);\n    return fract(q.x * q.y);\n  }\n")])])]), Qi = W("\n  fn skyboxStudioSunLitMeasure(\n    r: f32,\n    ds: f32,\n    dm: f32,\n    sunR: f32,\n    moonR: f32,\n    delta: f32\n  ) -> vec3<f32> {\n    let LIMB = vec3<f32>(0.52, 0.68, 0.82);\n    let moonArc = skyboxStudioSunArcHalf(r, dm, moonR);\n    var lit = vec3<f32>(0.0);\n    for (var k: i32 = 4; k >= 1; k--) {\n      let tA = (f32(k) - 0.5) / 4.0;\n      let tB = (f32(k) + 0.5) / 4.0;\n      let iA = vec3<f32>(1.0) - LIMB * (1.0 - sqrt(max(0.0, 1.0 - tA * tA)));\n      var iB = vec3<f32>(0.0);\n      if (k != 4) {\n        iB = vec3<f32>(1.0) - LIMB * (1.0 - sqrt(max(0.0, 1.0 - tB * tB)));\n      }\n      let sunArc = skyboxStudioSunArcHalf(r, ds, (f32(k) / 4.0) * sunR);\n      lit = lit + (iA - iB) * (2.0 * sunArc - skyboxStudioSunArcOverlap(sunArc, moonArc, delta));\n    }\n    return lit;\n  }\n", [W("\n  fn skyboxStudioSunArcHalf(r: f32, d: f32, bigR: f32) -> f32 {\n    if (d < 0.000000001) {\n      return select(0.0, 3.14159265359, r < bigR);\n    }\n    let c = (r * r + d * d - bigR * bigR) / (2.0 * r * d);\n    if (c <= -1.0) { return 3.14159265359; }\n    if (c >= 1.0) { return 0.0; }\n    return acos(c);\n  }\n"), W("\n  fn skyboxStudioSunArcOverlap(a: f32, b: f32, delta: f32) -> f32 {\n    let mn = 2.0 * min(a, b);\n    let o1 = clamp(a + b - delta, 0.0, mn);\n    let o2 = clamp(a + b - (6.28318530718 - delta), 0.0, mn);\n    return min(o1 + o2, mn);\n  }\n")]), $i = W(`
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
    let e = ${Bi};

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
    c = c * (1.0 + c / ${Vi}.0) / (1.0 + c) * facing;

    let chromaticAlpha = clamp(max(max(c.r, c.g), c.b), 0.0, 1.0);
    let alpha = clamp(max(chromaticAlpha, diskFactor * facing), 0.0, 1.0);
    return vec4<f32>(c / max(alpha, 0.00001), alpha);
  }
`, [Qi, Zi]);
function ea(e) {
	let t = Si(e), n = Mi(t), r = Math.max(t.angularRadius, 1e-4), i = Math.tan(r) / r;
	return {
		aureoleStrength: t.aureoleStrength,
		centerDirection: new I.Vector3(...t.centerDirection).normalize(),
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
function ta(e) {
	return e.map((e) => {
		let t = ea(e.layer.params);
		return {
			aureoleStrength: V(t.aureoleStrength),
			centerDirection: V(t.centerDirection),
			coronaAxis: V(t.coronaAxis),
			coronaGain: V(t.coronaGain),
			coronaStructure: V(t.coronaStructure),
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
function na(e, t) {
	let n = e.find((e) => e.layerId === t.id);
	if (!n) return;
	let r = ea(t.params);
	n.aureoleStrength.value = r.aureoleStrength, n.centerDirection.value.copy(r.centerDirection), n.coronaAxis.value = r.coronaAxis, n.coronaGain.value = r.coronaGain, n.coronaStructure.value = r.coronaStructure, n.eclipseActive.value = r.eclipseActive, n.exposure.value = r.exposure, n.occLocalX.value = r.occLocalX, n.occLocalY.value = r.occLocalY, n.occRadiusD.value = r.occRadiusD, n.radius.value = r.radius, n.reachD.value = r.reachD, n.seedBase = r.coronaSeed, n.seed.value = r.coronaSeed, n.sunRadiusD.value = r.sunRadiusD;
}
function ra(e, t) {
	e.forEach((e) => {
		e.seed.value = e.seedBase + t * Hi;
	});
}
function ia(e) {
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
F({
	type: "sun",
	sampleCpu: (e, t) => Xi(e, t),
	updateLive: (e, t) => e.applyLayerParams(t),
	wgsl: {
		collect: ia,
		createParameterDeclarations: (e) => e.map((e) => `,\n      ${e.parameterName}: vec4<f32>`).join(""),
		createSampleExpression: (e, t, n) => {
			let r = n.bindingsByLayerId.get(e.id);
			return r ? `effectColor = ${r.parameterName};` : an();
		},
		createSampleNodes: ({ bindings: e, direction: t, uniforms: n }) => {
			let r = Object.fromEntries(e.map((e) => {
				let r = n[e.index], i = $i({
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
					let r = n[e.index], i = si({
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
		createUniforms: ta,
		getTopologyKey: () => ({}),
		type: "sun",
		updateTime: ra,
		updateUniforms: na
	},
	wgslEditorOverlay: !0,
	getTopologyKey: () => ({}),
	getLightSource: (e) => Pi(e),
	consumesLightSources: !0,
	isAnimated: () => !0
});
//#endregion
//#region src/layer-addons/builtins/starfield.ts
function aa(e) {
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
function oa(e) {
	e.userData.starfieldRenderTarget || e.dispose();
}
function sa(e, t) {
	return e.get(t.id) ?? ur;
}
function ca(e, t) {
	e.forEach((e, n) => {
		e.textureNode.value = t.get(n) ?? ur;
	});
}
function la(e, t) {
	e.forEach((e, n) => {
		e.screenTextureNode.value = t.get(n) ?? ur;
	});
}
var ua = W("\n  fn skyboxStudioDirectionToSourceStarfieldUv(direction: vec3<f32>) -> vec2<f32> {\n    let normalizedDirection = normalize(direction);\n    let theta = atan2(normalizedDirection.x, normalizedDirection.z);\n    let u = fract(theta / 6.283185307179586 + 0.5);\n    let v = acos(clamp(normalizedDirection.y, -1.0, 1.0)) / 3.141592653589793;\n\n    return vec2<f32>(u, v);\n  }\n"), da = W("\n  fn skyboxStudioCombineStarfieldSample(\n    backdrop: vec4<f32>,\n    screenStars: vec4<f32>\n  ) -> vec4<f32> {\n    return vec4<f32>(backdrop.rgb + screenStars.rgb, max(backdrop.a, screenStars.a));\n  }\n");
F({
	type: "starfield",
	updateLive: (e, t) => {
		e.applyLayerParams(t), e.scheduleResourceBake(t.id, t.params);
	},
	wgsl: {
		collect: aa,
		createParameterDeclarations: (e) => e.map((e) => `,
      ${e.parameterName}: vec4<f32>`).join(""),
		createSampleExpression: (e, t, n) => {
			let r = n.bindingsByLayerId.get(e.id);
			return r ? `effectColor = ${r.parameterName};` : an();
		},
		createSampleNodes: ({ bindings: e, direction: t, imageTextures: n, resourceTextures: r }) => {
			let i = n, a = /* @__PURE__ */ new Map(), o = Object.fromEntries(e.map((e) => {
				let n = ua({ direction: t }), o = Xe(sa(i, e.layer), n).setName(`starfieldTexture${e.index}`);
				o.getUniformHash = () => `skybox-starfield-texture:${e.layer.id}`;
				let s = Xe(r.get(e.layer.id) ?? ur, We).setName(`starfieldScreenTexture${e.index}`);
				s.getUniformHash = () => `skybox-starfield-screen-texture:${e.layer.id}`;
				let c = da({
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
function fa(e, t, n = {}) {
	let r = he(t.type);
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
function pa(e, t, n = {}) {
	return t.filter((e) => e.enabled).reverse().reduce((t, r) => {
		let i = r.type === "group" ? [...pa(e, r.children, n), 1] : fa(e, r, n), a = P(i[3] * (r.opacity / 100));
		return N(t, [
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
function ma(e, t) {
	for (let n of e) if (n.type === "group") {
		if (n.id === t) return n;
		let e = ma(n.children, t);
		if (e) return e;
	}
	return null;
}
function ha(e, t, n = {}) {
	let r = Xt(e), i = n.targetGroupId ? ma(r.nodes, n.targetGroupId) : null;
	return pa(t, n.targetGroupId ? i ? [i] : [] : r.nodes, n);
}
//#endregion
//#region src/baking/bake.ts
var ga = 1024, _a = "0.1.1", va = /* @__PURE__ */ new Map(), ya = /* @__PURE__ */ new Map();
function ba(e = {}) {
	let t = Math.max(.1, e.dpr ?? 1), n = Math.max(1, Math.floor((e.width ?? 1024) * t)), r = Math.max(1, Math.floor((e.height ?? n / 2) * t));
	return {
		cache: e.cache ?? !0,
		dpr: t,
		height: r,
		targetGroupId: e.targetGroupId,
		width: n
	};
}
function xa(e, t) {
	return M(JSON.stringify({
		manifest: e,
		options: t,
		runtimeVersion: _a
	}));
}
function Sa() {
	va.clear(), ya.clear();
}
function Ca(e, t = []) {
	return e.forEach((e) => {
		if (e.enabled) {
			if (e.type === "group") {
				Ca(e.children, t);
				return;
			}
			e.type === "starfield" && t.push(e);
		}
	}), t;
}
function wa(e, t) {
	for (let n of e) {
		if (n.type !== "group") continue;
		if (n.id === t) return n;
		let e = wa(n.children, t);
		if (e) return e;
	}
	return null;
}
function Ta(e) {
	return e.some((e) => e.enabled && (e.type === "moon" || e.type === "group" && Ta(e.children)));
}
function Ea(e, t, n, r, i) {
	let a = Ca(r ? wa(e.nodes, r)?.children ?? [] : e.nodes);
	if (a.length === 0) return;
	let o = /* @__PURE__ */ new Map();
	return a.forEach((e) => {
		let r = i?.get(e.id);
		if (r) {
			o.set(e.id, r);
			return;
		}
		let a = ae(e.params, t, n), s = ya.get(a), c = s ?? k(e.params, t, n);
		s || ya.set(a, c), o.set(e.id, c);
	}), o;
}
function Da(e, t = {}) {
	let n = Xt(e), r = ba(t);
	if (Ta(r.targetGroupId ? wa(n.nodes, r.targetGroupId)?.children ?? [] : n.nodes)) throw Error("Moon layers require WebGPU compute and are not supported by the CPU baker.");
	let i = r.cache ? xa(n, r) : null;
	if (i) {
		let e = va.get(i);
		if (e) return {
			...e,
			data: new Uint8ClampedArray(e.data)
		};
	}
	let { height: a, targetGroupId: o, width: s } = r, c = Ea(n, s, a, o, t.starfieldBakes), l = new Uint8ClampedArray(s * a * 4);
	for (let e = 0; e < a; e += 1) {
		let t = (e + .5) / a;
		for (let r = 0; r < s; r += 1) {
			let [i, u, d] = me(ha(n, g((r + .5) / s, t), {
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
	return i && va.set(i, {
		...u,
		data: new Uint8ClampedArray(l)
	}), u;
}
//#endregion
//#region src/skybox/equirect-orientation.ts
var Oa = "\n  let n = normalize(direction);\n  let longitude = atan2(n.x, -n.z);\n  let latitude = asin(clamp(n.y, -1.0, 1.0));\n  let fullUv = vec2<f32>(\n    longitude / 6.283185307179586 + 0.5,\n    latitude / 3.141592653589793 + 0.5\n  );\n", ka = W(`
  fn skyboxStudioDirectionToEquirectUv(direction: vec3<f32>) -> vec2<f32> {
    ${Oa}
    return fullUv;
  }
`);
W("\n  fn skyboxStudioEquirectUvToDirection(uv: vec2<f32>) -> vec3<f32> {\n    let lambda = (uv.x - 0.5) * 6.283185307179586;\n    let phi = (uv.y - 0.5) * 3.141592653589793;\n    let cosPhi = cos(phi);\n\n    return normalize(vec3<f32>(cosPhi * sin(lambda), sin(phi), -cosPhi * cos(lambda)));\n  }\n");
var Aa = W("\n  fn skyboxStudioCoverageUvToDirection(\n    quadUv: vec2<f32>,\n    uvMin: vec2<f32>,\n    uvSize: vec2<f32>,\n    flipV: f32\n  ) -> vec3<f32> {\n    let v = mix(quadUv.y, 1.0 - quadUv.y, flipV);\n    // fract on U so a band straddling the +/-180 seam (uvMin + uvSize > 1) wraps correctly.\n    let u = fract(uvMin.x + quadUv.x * uvSize.x);\n    let uv = vec2<f32>(u, uvMin.y + v * uvSize.y);\n    let lambda = (uv.x - 0.5) * 6.283185307179586;\n    let phi = (uv.y - 0.5) * 3.141592653589793;\n    let cosPhi = cos(phi);\n\n    return normalize(vec3<f32>(cosPhi * sin(lambda), sin(phi), -cosPhi * cos(lambda)));\n  }\n"), ja = W(`
  fn skyboxStudioCoverageSampleUv(
    direction: vec3<f32>,
    uvMin: vec2<f32>,
    uvSize: vec2<f32>,
    fullAxis: vec2<f32>,
    edgeFalloff: vec2<f32>
  ) -> vec3<f32> {
    ${Oa}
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
`), Ma = 2;
function Na(e) {
	return new I.Vector2(2 / Math.max(1, e.config.azimuthSpanDeg), 2 / Math.max(1, e.config.altitudeSpanDeg));
}
function Pa(e) {
	return new I.Vector2(+!!e.wrapsHorizontally, +(e.config.altitudeSpanDeg >= 179.999));
}
var Fa = /* @__PURE__ */ new WeakMap(), Ia = !1;
function La(e) {
	let t = e;
	return !!(t && typeof t.render == "function" && typeof t.setRenderTarget == "function" && typeof t.getRenderTarget == "function" && typeof t.readRenderTargetPixelsAsync == "function");
}
function Ra(e) {
	if (!La(e)) return Ia || (Ia = !0, console.warn("skybox-studio-runtime: renderer cannot read back pixels, assuming no equirect V flip.")), Promise.resolve({ flipV: !1 });
	let t = Fa.get(e);
	if (t) return t;
	let n = za(e).catch((e) => (console.warn("skybox-studio-runtime: equirect orientation probe failed.", e), { flipV: !1 }));
	return Fa.set(e, n), n;
}
async function za(e) {
	let t = new I.Scene(), n = new I.OrthographicCamera(-1, 1, 1, -1, 0, 1), r = new I.PlaneGeometry(2, 2), i = Ba(4, 4), a = Ba(1, 1), o = new it(), s = Ve.xy.mul(.5).add(.5);
	o.side = I.DoubleSide, o.depthTest = !1, o.depthWrite = !1, o.colorNode = Qe(s.y, s.y, s.y, 1);
	let c = new it();
	c.side = I.DoubleSide, c.depthTest = !1, c.depthWrite = !1;
	let l = e.getRenderTarget(), u = e.autoClear;
	try {
		let s = new I.Mesh(r, o);
		s.frustumCulled = !1, t.add(s), e.autoClear = !0, e.setRenderTarget(i), e.render(t, n), c.colorNode = Xe(i.texture, H(.5, 1)), s.material = c, e.setRenderTarget(a), e.render(t, n);
		let l = await e.readRenderTargetPixelsAsync(a, 0, 0, 1, 1), u = new Uint8Array(l.buffer, l.byteOffset, l.byteLength);
		return t.remove(s), { flipV: u[0] < 128 };
	} finally {
		e.setRenderTarget(l), e.autoClear = u, i.dispose(), a.dispose(), r.dispose(), o.dispose(), c.dispose();
	}
}
function Ba(e, t) {
	let n = new I.RenderTarget(e, t, {
		depthBuffer: !1,
		format: I.RGBAFormat,
		generateMipmaps: !1,
		magFilter: I.NearestFilter,
		minFilter: I.NearestFilter,
		stencilBuffer: !1,
		type: I.UnsignedByteType
	});
	return n.texture.colorSpace = I.NoColorSpace, n.texture.generateMipmaps = !1, n;
}
//#endregion
//#region src/skybox/composition.ts
function Va(e) {
	return e.filter((e) => e.enabled).reverse();
}
function Ha(e) {
	return { opacity: P(e.opacity / 100) };
}
function Ua(e) {
	return `select(1.055 * pow(${e}, ${tn(1 / 2.4)}) - ${tn(.055)}, ${e} * 12.92, ${e} <= ${tn(.0031308)})`;
}
function Wa(e) {
	return `select(pow((${e} + ${tn(.055)}) / ${tn(1.055)}, ${tn(2.4)}), ${e} / 12.92, ${e} <= ${tn(.04045)})`;
}
function Ga(e) {
	let t = tn(1), n = tn(.5), r = tn(0), i = "blendSource", a = "blendBackdrop";
	switch (e) {
		case "darken": return `min(${a}, ${i})`;
		case "multiply": return `${a} * ${i}`;
		case "color-burn": return rn(`${a} == ${t}`, t, rn(`${i} == ${r}`, r, `${t} - min(${t}, (${t} - ${a}) / ${i})`));
		case "lighten": return `max(${a}, ${i})`;
		case "screen": return `${a} + ${i} - ${a} * ${i}`;
		case "color-dodge": return rn(`${a} == ${r}`, r, rn(`${i} == ${t}`, t, `min(${t}, ${a} / (${t} - ${i}))`));
		case "overlay": return rn(`${a} <= ${n}`, `2.0 * ${a} * ${i}`, `${t} - 2.0 * (${t} - ${a}) * (${t} - ${i})`);
		case "soft-light": return rn(`${i} <= ${n}`, `${a} - (${t} - 2.0 * ${i}) * ${a} * (${t} - ${a})`, `${a} + (2.0 * ${i} - ${t}) * (softLightD - ${a})`);
		case "hard-light": return rn(`${i} <= ${n}`, `2.0 * ${a} * ${i}`, `${a} + (2.0 * ${i} - ${t}) - ${a} * (2.0 * ${i} - ${t})`);
		case "difference": return `abs(${a} - ${i})`;
		case "exclusion": return `${a} + ${i} - 2.0 * ${a} * ${i}`;
		default: return i;
	}
}
function Ka() {
	return `let softLightD = ${rn("blendBackdrop <= vec3<f32>(0.25)", "((16.0 * blendBackdrop - vec3<f32>(12.0)) * blendBackdrop + vec3<f32>(4.0)) * blendBackdrop", "sqrt(blendBackdrop)")};`;
}
function qa(e) {
	return e === "normal" ? "let blendedColor = clamp(effectColor.rgb, vec3<f32>(0.0), vec3<f32>(1.0));" : `let blendSourceLinear = clamp(effectColor.rgb, vec3<f32>(0.0), vec3<f32>(1.0));
        let blendBackdropLinear = clamp(composedColor, vec3<f32>(0.0), vec3<f32>(1.0));
        let blendBackdrop = ${Ua("blendBackdropLinear")};
        let blendSource = ${Ua("blendSourceLinear")};
        ${e === "soft-light" ? Ka() : ""}
        let blendedSrgb = clamp(${Ga(e)}, vec3<f32>(0.0), vec3<f32>(1.0));
        let blendedColor = ${Wa("blendedSrgb")};`;
}
function Ja(e, t, n, r = 0) {
	return Va(e).map((e, i) => {
		let a = e.type === "group" ? `effectColor = vec4<f32>(groupColor${r}_${i}, 1.0);` : Xa(e, n), o = `groupColor${r}_${i}`, s = t.get(e.id), c = s ? `${s.parameterPrefix}Opacity` : q(e.opacity / 100);
		return `{
        ${e.type === "group" ? `${nn(o, "vec3<f32>", "vec3<f32>(0.0)")}
        {
          ${nn("previousComposedColor", "vec3<f32>", "composedColor")}
          composedColor = vec3<f32>(0.0);
          ${Ja(e.children, t, n, r + 1)}
          ${o} = composedColor;
          composedColor = previousComposedColor;
        }` : ""}
        ${nn("effectColor", "vec4<f32>", "vec4<f32>(0.0)")}
        ${a}
        let sourceAlpha = clamp(effectColor.a * ${c}, 0.0, 1.0);
        ${qa(e.blendMode)}
        composedColor = clamp(
          blendedColor * sourceAlpha + composedColor * (1.0 - sourceAlpha),
          vec3<f32>(0.0),
          vec3<f32>(1.0)
        );
      }`;
	}).join("\n");
}
function Ya(e) {
	return new Map(e.map((e) => [e.layer.id, e]));
}
function Xa(e, t) {
	let n = t.adapters.get(e.type);
	return n ? n.adapter.createSampleExpression(e, "wgsl", { bindingsByLayerId: n.bindingsByLayerId }) : an();
}
//#endregion
//#region src/skybox/materials.ts
function Za(e) {
	return e.map((e) => {
		let t = Ha(e.node);
		return {
			nodeId: e.node.id,
			opacity: V(t.opacity)
		};
	});
}
function Qa(e, t) {
	for (let n of e) if (n.enabled) {
		if (n.id === t) return n;
		if (n.type === "group") {
			let e = Qa(n.children, t);
			if (e) return e;
		}
	}
	return null;
}
function $a(e, t) {
	e.forEach((e) => {
		let n = Qa(t.nodes, e.nodeId);
		if (!n) return;
		let r = Ha(n);
		e.opacity.value = r.opacity;
	});
}
function eo(e, t) {
	let n = e.find((e) => e.nodeId === t.id);
	if (!n) return;
	let r = Ha(t);
	n.opacity.value = r.opacity;
}
function to(e, t) {
	e.userData.applyCompositionParams = t;
}
function no(e, t) {
	e.userData.applyLayerComposition = t;
}
function ro(e) {
	let t = [];
	function n(e) {
		Va(e).forEach((e) => {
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
function io(e) {
	return new Map(e.map((e) => [e.node.id, e]));
}
function ao() {
	return v().map((e) => e.wgsl).filter((e) => !!e);
}
function oo(e, t, n, r, i, a, o, s) {
	let c = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), u = {}, d = {};
	return ao().forEach((a) => {
		let f = a.collect(e.nodes), p = a.createUniforms(f), m = a.createSampleNodes?.({
			bindings: f,
			direction: t,
			imageTextures: a.type === "starfield" ? r : n,
			resourceTextures: a.type === "clouds" ? o : a.type === "moon" ? s : a.type === "starfield" ? i : /* @__PURE__ */ new Map(),
			uniforms: p
		}), h = {
			adapter: a,
			bindings: f,
			bindingsByLayerId: Ya(f),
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
function so(e, t) {
	return e.adapters.get(t);
}
function co(e, t) {
	e.forEach((e) => {
		if (e.enabled) {
			if (e.type === "group") {
				co(e.children, t);
				return;
			}
			t(e);
		}
	});
}
function lo(e, t) {
	let n = e.adapters.get(t.type);
	n && n.adapter.updateUniforms(n.uniforms, t);
}
function uo(e, t, n) {
	let r = io(n), i = Ja(e.nodes, r, t);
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
function fo(e, t, n, r, i, a, o, s) {
	let c = ro(e.nodes), l = Za(c), u = oo(e, t, n, r, i, a, o, s), d = so(u, "image"), f = d?.uniforms ?? [], p = d?.samples, m = so(u, "starfield")?.samples;
	return {
		colorNode: uo(e, u, c)({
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
function po() {
	let e = We.mul(2).sub(1), t = Ee.mul(Qe(e.x, e.y.negate(), 1, 1)), n = t.xyz.div(t.w), r = De.mul(Qe(n, 0)).xyz;
	return Be(r);
}
function mo(e, t, n, r, i, a, o, s, c) {
	let l = new it(), u = ye(() => {
		let e = ze;
		return e.z.assign(e.w), e;
	})();
	l.side = I.BackSide, l.depthTest = !1, l.depthWrite = !1, l.vertexNode = u;
	let { colorNode: d, compositionUniforms: f, imageSamples: p, imageUniforms: m, layerRuntime: h, starfieldSamples: g } = fo(e, po(), n, r, i, a, o, s), _ = c ? v().flatMap((e) => {
		let n = h.adapters.get(e.type);
		if (!e.wgslEditorOverlay || !n) return [];
		let r = n.bindings;
		return [{
			bindings: r,
			editorUniforms: ri(r, t)
		}];
	}) : [], y = d;
	return _.forEach(({ bindings: e, editorUniforms: t }) => {
		e.forEach((e, n) => {
			let r = h.editorProjectionByLayerId.get(e.layer.id);
			r && (y = oi({
				color: y,
				activeValue: t[n].active,
				uv: r.uv,
				valid: r.valid
			}));
		});
	}), l.colorNode = y, _.length > 0 && ai(l, (e) => {
		_.forEach(({ editorUniforms: t }) => ii(t, e));
	}), l.userData.webGpuLayerRuntime = h, l.userData.applyLayerParams = (e) => lo(h, e), to(l, (e) => $a(f, e)), no(l, (e) => eo(f, e)), br(l, (e, t) => yr(m, e, t)), l.userData.applyImageTextures = (e) => Er(p?.sampleData ?? /* @__PURE__ */ new Map(), e), l.userData.applyStarfieldTextures = (e) => ca(g?.sampleData ?? /* @__PURE__ */ new Map(), e), l.userData.applyStarfieldScreenTextures = (e) => la(g?.sampleData ?? /* @__PURE__ */ new Map(), e), l.userData.applyCloudFieldTextures = (e) => {
		Pn(h.adapters.get("clouds")?.samples, e);
	}, l.userData.applyMoonTextures = (e) => {
		Hr(h.adapters.get("moon")?.samples, e);
	}, l.userData.applyTime = (e) => {
		h.adapters.forEach((t) => {
			t.adapter.updateTime?.(t.uniforms, e);
		});
	}, l.userData.debugImageTextureSlots = h.textureSlotsByLayerId, l.userData.debugStarfieldScreenTextureSlots = Object.fromEntries(Array.from(g?.sampleData.entries() ?? []).map(([e, t]) => [e, t.screenTextureNode])), l.userData.debugStarfieldSampleNodes = Object.fromEntries(Array.from(g?.sampleData.entries() ?? []).map(([e, t]) => [e, t.sampleNode])), l;
}
function ho(e, t, n, r, i, a = {}) {
	let s = new it();
	s.side = I.DoubleSide, s.depthTest = !1, s.depthWrite = !1;
	let c = u(o(a.coverage)), l = Ve.xy.mul(.5).add(.5), { colorNode: d } = fo(e, Be(Aa({
		flipV: +!!a.flipY,
		quadUv: l,
		uvMin: H(c.uvMin.x, c.uvMin.y),
		uvSize: H(c.uvSize.x, c.uvSize.y)
	})), t, n, /* @__PURE__ */ new Map(), /* @__PURE__ */ new Map(), r, i);
	return s.colorNode = d, s;
}
function go({ coverage: e, remainderTexture: t, texture: n }) {
	let r = new it(), i = ye(() => {
		let e = ze;
		return e.z.assign(e.w), e;
	})(), a = po();
	if (r.side = I.BackSide, r.depthTest = !1, r.depthWrite = !1, r.fog = !1, r.vertexNode = i, y(e) || !t) return r.colorNode = Xe(n, H(ka({ direction: a }))), r;
	let o = Na(e), s = Pa(e), c = u(e), l = ja({
		direction: a,
		edgeFalloff: H(o.x, o.y),
		fullAxis: H(s.x, s.y),
		uvMin: H(c.uvMin.x, c.uvMin.y),
		uvSize: H(c.uvSize.x, c.uvSize.y)
	}), d = Xe(n, H(l.x, l.y)), f = Xe(t, H(ka({ direction: a }))), p = l.z;
	return r.colorNode = d.mul(p).add(f.mul(p.oneMinus())), r;
}
function _o(e, t) {
	if (typeof document < "u") {
		let n = document.createElement("canvas");
		return n.width = e, n.height = t, n;
	}
	return new OffscreenCanvas(e, t);
}
function vo(e, t = {}) {
	let n = Da(e, t), r = _o(n.width, n.height), i = r.getContext("2d");
	if (!i || !("putImageData" in i)) throw Error("Skybox runtime: unable to create a 2D canvas context for baking.");
	i.putImageData(new ImageData(n.data, n.width, n.height), 0, 0);
	let a = new I.CanvasTexture(r);
	return a.mapping = I.EquirectangularReflectionMapping, a.wrapS = I.RepeatWrapping, a.wrapT = I.ClampToEdgeWrapping, a.colorSpace = I.SRGBColorSpace, a.flipY = !1, a.needsUpdate = !0, a;
}
function yo(e) {
	return go({
		coverage: o(),
		remainderTexture: null,
		texture: e
	});
}
function bo(e) {
	return e === "static" || e === "baked-texture" ? "static" : "dynamic";
}
function xo(e, t, n) {
	let r = (e) => e.type === "group" ? {
		children: e.children.map(r),
		enabled: e.enabled,
		id: e.id,
		type: e.type
	} : {
		blendMode: e.blendMode,
		enabled: e.enabled,
		id: e.id,
		topology: he(e.type)?.getTopologyKey?.(e) ?? null,
		type: e.type
	};
	return JSON.stringify({
		editorPresentationEnabled: n,
		geometry: e.geometry?.type ?? Ut.type,
		nodes: e.nodes.map(r),
		renderMode: t
	});
}
function So(e, t) {
	for (let n of e) {
		if (n.id === t) return n;
		if (n.type === "group") {
			let e = So(n.children, t);
			if (e) return e;
		}
	}
	return null;
}
//#endregion
//#region src/layer-addons/builtins/moon/photometry.ts
var Co = {
	b: .23,
	c: .37,
	oppositionAmplitude: 1.7,
	oppositionWidth: .08,
	singleScatteringAlbedo: .42
}, wo = {
	b: .26,
	c: .08,
	oppositionAmplitude: 2,
	oppositionWidth: .05,
	singleScatteringAlbedo: .24
}, To = {
	b: .24,
	c: .32,
	oppositionAmplitude: 1.7,
	oppositionWidth: .07,
	singleScatteringAlbedo: .38
}, Eo = 23.4 * Math.PI / 180, Do = .266 * Math.PI / 180, Oo = .434 * (6371 / 384400) ** 2, Y = 1e-10;
function ko(e, t, n) {
	return Math.min(n, Math.max(t, e));
}
function Ao(e, t) {
	return (1 + 2 * e) / (1 + 2 * e * t);
}
function jo({ cosPhase: e, material: t, mu: n, mu0: r }) {
	if (r = ko(r, 0, 1), n = ko(n, 0, 1), r <= Y || n <= Y) return 0;
	let i = Math.acos(ko(e, -1, 1)), a = Math.cos(i), o = Math.tan(i / 2), s = t.oppositionAmplitude / (1 + o / t.oppositionWidth), c = t.b * t.b, l = 1 - c, u = l / Math.max((1 - 2 * t.b * a + c) ** 1.5, Y), d = l / Math.max((1 + 2 * t.b * a + c) ** 1.5, Y), f = .5 * (1 + t.c) * u + .5 * (1 - t.c) * d, p = Eo, m = Math.cos(p), h = Math.sin(p), g = m / Math.max(h, Y), _ = g * g, v = h / Math.max(m, Y), y = Math.sqrt(1 + Math.PI * v * v), b = 1 / y, x = Math.sqrt(Math.max(1 - r * r, 0)), S = r / Math.max(x, Y), C = Math.exp(-_ * S * S / Math.PI), w = Math.exp(-2 * g * S / Math.PI), T = b * (r + x * v * C / Math.max(2 - w, Y)), E = Math.sqrt(Math.max(1 - n * n, 0)), D = n / Math.max(E, Y), O = Math.exp(-_ * D * D / Math.PI), k = Math.exp(-2 * g * D / Math.PI), A = b * (n + E * v * O / Math.max(2 - k, Y)), j = x * E, ee = j <= Y ? 1 : ko((a - n * r) / j, -1, 1), M = Math.acos(ee), N = M / 2, te = N >= Math.PI / 2 ? 0 : Math.exp(-2 * Math.tan(N)), ne = Math.sin(N) ** 2, re = M / Math.PI, ie, ae, oe;
	if (r >= n) {
		oe = b * r / Math.max(T, Y);
		let e = Math.max(2 - k - re * w, Y), t = ne * C;
		ie = b * (r + x * v * (ee * O + t) / e), ae = b * (n + E * v * (O - t) / e);
	} else {
		oe = b * n / Math.max(A, Y);
		let e = Math.max(2 - w - re * k, Y), t = ne * O;
		ie = b * (r + x * v * (C - t) / e), ae = b * (n + E * v * (ee * C + t) / e);
	}
	ie = Math.max(ie, Y), ae = Math.max(ae, Y);
	let se = Math.sqrt(Math.max(1 - t.singleScatteringAlbedo, 0)), P = Ao(ie, se) * Ao(ae, se), ce = (1 + s) * f - 1 + P, le = t.singleScatteringAlbedo / 4 * ie / (ie + ae) * ce, ue = ae * r / Math.max(A * T * y * (1 - te + te * oe), Y);
	return Math.max(le * ue, 0);
}
var Mo = jo({
	cosPhase: 1,
	material: To,
	mu: 1,
	mu0: 1
}), { Fn: No, float: X, vec3: Po, vec4: Fo, Loop: Io, floor: Lo, fract: Ro, sin: zo, exp: Bo, dot: Vo, length: Ho, min: Uo, max: Wo, mix: Go, smoothstep: Ko, clamp: qo, pow: Jo, mx_fractal_noise_float: Yo, mx_noise_float: Xo } = ve, Zo = /* @__PURE__ */ No(([e]) => Ro(zo(Fo(Vo(e, Po(127.1, 311.7, 74.7)), Vo(e, Po(269.5, 183.3, 246.1)), Vo(e, Po(113.5, 271.9, 124.6)), Vo(e, Po(419.2, 371.9, 168.2)))).mul(43758.5453123))), Qo = /* @__PURE__ */ No(([e, t, n, r]) => {
	let i = e.mul(t).add(r), a = Lo(i), o = X(0).toVar(), s = X(0).toVar(), c = X(0).toVar(), l = X(0).toVar();
	return Io(27, ({ i: e }) => {
		let t = X(e), r = Po(t.mod(3).sub(1), t.div(3).floor().mod(3).sub(1), t.div(9).floor().sub(1)), u = a.add(r), d = Zo(u), f = u.add(d.xyz), p = Ho(i.sub(f)), m = Jo(d.w, X(2.2)).mul(.62).add(.14), h = Ro(d.x.mul(7.13).add(d.z.mul(3.71))), g = p.div(m), _ = qo(g, 0, 1), v = _.mul(_).oneMinus().negate(), y = g.sub(1), b = Bo(y.mul(y).mul(-26)).mul(Ko(0, .45, g)), x = Ko(2.6, 1.05, g).mul(Ko(.95, 1.2, g)), S = n.mul(Go(X(.5), X(1), h));
		o.assign(Uo(o, v.mul(S))), s.addAssign(b.mul(S).mul(.45)), c.addAssign(x.mul(S).mul(.1));
		let C = Jo(Xo(i.sub(f).div(Wo(p, 1e-4)).mul(9).add(u)).mul(.5).add(.5), X(4)).mul(Ko(7, 1.1, g));
		l.addAssign(b.add(C.mul(.8)).mul(Ko(.55, .95, h)));
	}), Fo(o.add(s).add(c), s, l, X(0));
});
function $o(e, t) {
	let n = Qo(e, t.craterFreq, t.craterDepth, Po(0, 0, 0)), r = Qo(e, t.craterFreq.mul(2.7), t.craterDepth.mul(.45), Po(11.3, 4.7, 19.1)), i = Qo(e, t.craterFreq.mul(7.1), t.craterDepth.mul(.18), Po(31.7, 23.9, 7.5)), a = Yo(e.mul(1.7).add(Po(5, 1.7, 9.3)), 4, 2, .55).mul(.5).add(.5), o = Go(X(.78), X(.18), t.maria), s = Ko(o, o.add(.13), a), c = Yo(e.mul(t.craterFreq.mul(16)), 4, 2, .5).mul(t.regolith).mul(t.craterDepth).mul(.28), l = n.x.add(r.x.mul(Go(X(1), X(.45), s))).add(i.x.mul(Go(X(1), X(.2), s))).add(c.mul(Go(X(1), X(.4), s))).sub(s.mul(t.mariaDepth)), u = n.z.add(r.z.mul(.7)).add(i.z.mul(.4));
	return Fo(l, Yo(e.mul(3.1).add(Po(17, 3, 21)), 3, 2, .5).mul(.07), s, u);
}
function es(e, t, n) {
	let r = t.cos(), i = t.sin(), a = Po(e.x, e.y.mul(r).sub(e.z.mul(i)), e.y.mul(i).add(e.z.mul(r))), o = n.cos(), s = n.sin();
	return Po(a.x.mul(o).add(a.z.mul(s)), a.y, a.z.mul(o).sub(a.x.mul(s)));
}
//#endregion
//#region src/layer-addons/builtins/moon/tsl/cartoon.ts
var { float: ts, vec2: ns, vec3: rs, vec4: is, Loop: as, acos: os, sqrt: ss, cos: cs, sin: ls, dot: us, abs: ds, min: fs, max: ps, mix: ms, smoothstep: hs, clamp: gs, normalize: _s, step: vs, length: ys, pow: bs, mx_fractal_noise_float: xs, mx_noise_float: Ss } = ve, Cs = 2.399963229728653;
function ws(e, t, n, r, i, a, o, s) {
	let c = xs(t.mul(2.3).add(rs(5, 1.7, 9.3)), 4, 2.2, .5).mul(.5).add(.5), l = ms(ts(.7), ts(.34), s.maria), u = hs(l, l.add(.05), c), d = ms(s.baseColor, s.mareColor, u), f = ts(0).toVar(), p = ts(0).toVar(), m = ps(s.cartoonCraters, 1);
	as(64, ({ i: e }) => {
		let n = ts(e), i = vs(n, m.sub(.5)), o = n.mul(2).add(1).div(m).oneMinus(), c = ss(ps(o.mul(o).oneMinus(), 0)), l = n.mul(Cs), u = rs(cs(l).mul(c), o, ls(l).mul(c)), d = Zo(rs(n, n.mul(.37), 3.1)), h = _s(u.add(d.xyz.sub(.5).mul(.22))), g = s.cartoonCraterSize.mul(bs(d.w, ts(1.9)).mul(1.5).add(.16)), _ = _s(t.sub(h.mul(us(t, h))).add(1e-5)), v = os(gs(us(t, h), -1, 1)), y = Ss(_.mul(1.15).add(h.mul(11))), b = g.mul(ts(1).add(y.mul(s.cartoonWobble))), x = hs(b.mul(.94), b, v).oneMinus(), S = r.sub(h.mul(us(r, h))), C = us(_, _s(ms(a.sub(h.mul(us(a, h))), S, hs(.25, .8, ys(S)).mul(s.cartoonSunLean)).add(1e-5))), w = hs(b.mul(.25), b.mul(.72), v).mul(x), T = w.mul(hs(-.5, .2, C).oneMinus()), E = w.mul(hs(-.2, .5, C)), D = x.mul(.3).add(T.mul(.45)).sub(E.mul(1.1));
		f.addAssign(D.mul(s.cartoonRelief).mul(i));
		let O = b.mul(.05).add(.003), k = ds(v.sub(b)).div(O).oneMinus().clamp(0, 1);
		p.addAssign(k.mul(i));
	});
	let h = us(n, o).mul(.5).add(.5), g = ms(s.cartoonForm.oneMinus(), 1, hs(.1, .95, h)), _ = ms(d.mul(ts(1).add(f.clamp(-.8, .8))).mul(g), s.mareColor.mul(.22), fs(p, 1).mul(s.cartoonOutline).clamp(0, 1)), v = s.cartoonSoftness.mul(.4).add(.012), y = us(n, i), b = _s(ns(i.x, i.y).add(1e-4)), x = ps(s.cartoonShadowSize, .001), S = b.mul(ms(x.sub(1), x.add(1), s.phaseT).negate()), C = ms(y, ys(e.sub(S)).sub(x), hs(0, .15, s.cartoonShadowSize)), w = hs(v.negate(), v, C), T = hs(v, v.add(.13), C).oneMinus().mul(w).mul(s.cartoonEdgeGlow), E = _.add(_.mul(T)).mul(s.cartoonLightIntensity).add(_.mul(s.cartoonFill)), D = ms(ms(s.nightColor.mul(s.cartoonNightStrength), E, w), E, s.cartoonCrop), O = ms(ts(1), w, s.cartoonCrop);
	return is(D.mul(s.exposure), O);
}
//#endregion
//#region src/layer-addons/builtins/moon/tsl/hapke.ts
var { acos: Ts, clamp: Es, cos: Ds, exp: Os, float: ks, max: Z, min: As, mix: js, pow: Ms, select: Ns, sin: Ps, sqrt: Fs, step: Is, tan: Ls } = ve, Rs = Math.PI, Q = 1e-6;
function zs(e, t) {
	return e.mul(2).add(1).div(e.mul(t).mul(2).add(1));
}
function Bs(e, t, n) {
	let r = (t, n) => js(ks(t), ks(n), e), i = Es(n, 0, 1).mul(.25).add(1), a = r(Co.singleScatteringAlbedo, wo.singleScatteringAlbedo).mul(t.clamp(-.07, .07).add(1)).mul(i).clamp(.02, .95);
	return {
		b: r(Co.b, wo.b),
		c: r(Co.c, wo.c),
		oppositionAmplitude: r(Co.oppositionAmplitude, wo.oppositionAmplitude),
		oppositionWidth: r(Co.oppositionWidth, wo.oppositionWidth),
		singleScatteringAlbedo: a
	};
}
function Vs({ cosPhase: e, material: t, mu: n, mu0: r }) {
	let i = Es(r, 0, 1), a = Es(n, 0, 1), o = Es(e, -1, 1), s = Ts(o), c = t.oppositionAmplitude.div(Ls(s.mul(.5)).div(t.oppositionWidth).add(1)), l = t.b.mul(t.b), u = l.oneMinus(), d = u.div(Ms(Z(ks(1).sub(t.b.mul(o).mul(2)).add(l), Q), 1.5)), f = u.div(Ms(Z(ks(1).add(t.b.mul(o).mul(2)).add(l), Q), 1.5)), p = t.c.add(1).mul(.5).mul(d).add(t.c.oneMinus().mul(.5).mul(f)), m = Math.cos(Eo), h = Math.sin(Eo), g = m / h, _ = g * g, v = h / m, y = Math.sqrt(1 + Rs * v * v), b = 1 / y, x = Fs(Z(i.mul(i).oneMinus(), 0)), S = i.div(Z(x, Q)), C = Os(S.mul(S).mul(-_ / Rs)), w = Os(S.mul(-2 * g / Rs)), T = i.add(x.mul(v).mul(C).div(Z(w.oneMinus().add(1), Q))).mul(b), E = Fs(Z(a.mul(a).oneMinus(), 0)), D = a.div(Z(E, Q)), O = Os(D.mul(D).mul(-_ / Rs)), k = Os(D.mul(-2 * g / Rs)), A = a.add(E.mul(v).mul(O).div(Z(k.oneMinus().add(1), Q))).mul(b), j = x.mul(E), ee = Ns(j.lessThanEqual(Q), ks(1), Es(o.sub(a.mul(i)).div(Z(j, Q)), -1, 1)), M = Ts(ee), N = M.mul(.5), te = Os(Ls(As(N, Rs / 2 - 1e-4)).mul(-2)), ne = Ps(N), re = ne.mul(ne), ie = M.div(Rs), ae = i.greaterThanEqual(a), oe = Ns(ae, i.mul(b).div(Z(T, Q)), a.mul(b).div(Z(A, Q))), se = Z(ks(2).sub(k).sub(ie.mul(w)), Q), P = re.mul(C), ce = i.add(x.mul(v).mul(ee.mul(O).add(P)).div(se)).mul(b), le = a.add(E.mul(v).mul(O.sub(P)).div(se)).mul(b), ue = Z(ks(2).sub(w).sub(ie.mul(k)), Q), de = re.mul(O), fe = i.add(x.mul(v).mul(C.sub(de)).div(ue)).mul(b), pe = a.add(E.mul(v).mul(ee.mul(C).add(de)).div(ue)).mul(b), me = Z(Ns(ae, ce, fe), Q), F = Z(Ns(ae, le, pe), Q), he = Fs(Z(t.singleScatteringAlbedo.oneMinus(), 0)), ge = zs(me, he).mul(zs(F, he)), _e = c.add(1).mul(p).sub(1).add(ge), I = t.singleScatteringAlbedo.mul(.25).mul(me.div(me.add(F))).mul(_e), ve = F.mul(i).div(Z(A.mul(T).mul(y).mul(te.oneMinus().add(te.mul(oe))), Q)), ye = Is(Q, i).mul(Is(Q, a));
	return Z(I.mul(ve), 0).mul(ye);
}
function Hs(e) {
	return e.div(Mo);
}
function Us(e) {
	let t = ks(Rs).sub(e);
	return Z(Ps(t).add(ks(Rs).sub(t).mul(Ds(t))).div(Rs), 0).mul(Oo);
}
//#endregion
//#region src/layer-addons/builtins/moon/baker.ts
var { Fn: Ws, instanceIndex: Gs, uniform: $, textureStore: Ks, textureLoad: qs, int: Js, float: Ys, vec2: Xs, vec3: Zs, vec4: Qs, ivec2: $s, floor: ec, sqrt: tc, length: nc, dot: rc, min: ic, max: ac, mix: oc, clamp: sc, smoothstep: cc, normalize: lc, acos: uc } = ve, dc = 24, fc = .76 * 2.6, pc = Math.tan(Do), mc = class {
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
		let t = this.U, n = (t, n) => Xs(t.add(.5).div(e), n.add(.5).div(e)).sub(.5).mul(2 / kr), r = (t) => $s(sc(ec(t.mul(kr * .5).add(.5).mul(e)), Xs(0), Xs(e - 1))), i = (e) => qs(this.terrainTex, r(e)).x, a = (t, n) => $s(sc(t, Js(0), Js(e - 1)), sc(n, Js(0), Js(e - 1))), o = () => {
			let t = Js(Gs.mod(e)), r = Js(Gs.div(e)), i = n(Ys(t), Ys(r)), a = nc(i), o = i.div(ac(a, 1)), s = tc(ac(rc(o, o).oneMinus(), 0));
			return {
				x: t,
				y: r,
				p: i,
				r: a,
				pc: o,
				z: s,
				n: Zs(o.x, o.y, s)
			};
		}, s = Ws(() => {
			let { x: e, y: n, n: r } = o(), i = es(r, t.tilt, t.rotation);
			Ks(this.terrainTex, $s(e, n), $o(i, t)).toWriteOnly();
		})().compute(e * e), c = Ws(() => {
			let { x: t, y: n, pc: r, z: i, n: s } = o(), c = (e, t) => qs(this.terrainTex, a(e, t)).x, l = 2 / (e * kr), u = c(t.add(1), n).sub(c(t.sub(1), n)).div(2 * l), d = c(t, n.add(1)).sub(c(t, n.sub(1))).div(2 * l), f = ac(i, .06), p = f.mul(f), m = r.x, h = r.y, g = p.add(h.mul(h)).mul(u).sub(m.mul(h).mul(d)), _ = p.add(m.mul(m)).mul(d).sub(m.mul(h).mul(u)), v = Zs(g, _, g.mul(m).add(_.mul(h)).div(f).negate()), y = cc(0, .22, i), b = lc(s.sub(v.mul(y)));
			Ks(this.deriveTex, $s(t, n), Qs(b, 1)).toWriteOnly();
		})().compute(e * e), l = Ws(() => {
			let { x: n, y: r, r: a, pc: s, n: c } = o(), l = qs(this.terrainTex, $s(n, r)), u = qs(this.deriveTex, $s(n, r)), d = l.x, f = l.y, p = l.z, m = l.w.mul(t.rays), h = u.xyz, g = t.sunDir, _ = Zs(0, 0, 1), v = rc(h, g), y = rc(c, g), b = rc(h, _), x = sc(rc(g, _), -1, 1), S = uc(x), C = Bs(p, f, m), w = lc(g.sub(c.mul(y)).add(Zs(1e-6, 0, 0))), T = y.div(tc(ac(y.mul(y).oneMinus(), 1e-4))), E = sc(Ys(fc).div(ac(t.craterFreq, .1)), .11, .4), D = t.shadowSoftness, O = D.mul(60).add(1), k = Ys(1).toVar();
			for (let e = 1; e <= dc; e++) {
				let t = E.mul(e / dc), n = i(s.add(w.xy.mul(t))).sub(t.mul(t).mul(.5)), r = d.add(t.mul(T)), a = ac(t.mul(pc).mul(O), 1e-5);
				k.assign(ic(k, cc(a.negate(), a, r.sub(n))));
			}
			let A = D.mul(.4), j = v.add(tc(v.mul(v).add(A.mul(A)))).mul(.5), ee = v.add(D.mul(ac(j.sub(v), 0))), M = D.mul(cc(Ys(-.25), Ys(.15), y).oneMinus()), N = oc(k, Ys(1), M), te = Vs({
				cosPhase: x,
				material: C,
				mu: b,
				mu0: ee
			}).mul(N), ne = Vs({
				cosPhase: 1,
				material: C,
				mu: b,
				mu0: b
			}).mul(Us(S)), re = Zs(Hs(te.add(ne)).mul(t.exposure)), ie = cc(1, 1 - 2 / (e * kr) * 1.5, a);
			Ks(this.outputTex, $s(n, r), Qs(re, ie)).toWriteOnly();
		})().compute(e * e), u = Ws(() => {
			let { x: n, y: r, p: i, r: a, n: s } = o(), c = es(s, t.tilt, t.rotation), l = es(t.sunDir, t.tilt, t.rotation), u = lc(Zs(-.48, .62, .62)), d = es(u, t.tilt, t.rotation), f = ws(i, c, s, l, t.sunDir, d, u, t), p = cc(.93, 1, a), m = oc(f.xyz, t.mareColor.mul(.22), p.mul(t.cartoonOutline)), h = cc(1, 1 - 2 / (e * kr) * 1.5, a).mul(f.w);
			Ks(this.outputTex, $s(n, r), Qs(m, h)).toWriteOnly();
		})().compute(e * e);
		this.realisticPasses = [
			s,
			c,
			l
		], this.cartoonPasses = [u];
	}
	setSun(e) {
		let t = Mr(e);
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
function hc(e) {
	return !!(e && typeof e.computeAsync == "function");
}
function gc(e) {
	return 2 ** Math.ceil(Math.log2(Math.max(1, e)));
}
function _c(e, t) {
	if (e.resolutionMode !== "auto") return Number(e.resolutionMode);
	let n = Math.max(e.placement.angularHeight, e.placement.angularWidth), r = gc((t.kind === "equirect" ? n / Math.PI * Math.max(1, t.height) : Math.tan(n / 2) / Math.max(Math.tan(t.verticalFovRadians / 2), 1e-6) * Math.max(1, t.renderHeight)) / kr);
	return Math.min(Lt, Math.max(128, r));
}
function vc(e, t) {
	let n = Ht(e), { placement: r, resolutionMode: i, ...a } = n, o = Mr(n);
	return JSON.stringify({
		appearance: a,
		frameLight: o ? o.map((e) => Math.round(e * 8192) / 8192) : null,
		resolution: t
	});
}
function yc(e, t = []) {
	return e.forEach((e) => {
		e.enabled && (e.type === "group" ? yc(e.children, t) : e.type === "moon" && t.push(e));
	}), t;
}
var bc = class {
	#e;
	#t = /* @__PURE__ */ new Map();
	#n = !1;
	constructor(e) {
		if (!hc(e)) throw Error("Moon layers require a WebGPU renderer with compute support.");
		this.#e = e;
	}
	canBake() {
		return !this.#n;
	}
	async bakeLayer(e, t, n) {
		if (this.#n) throw Error("Moon bake service has been disposed.");
		let r = Ht(t), i = _c(r, n), a = {
			key: vc(r, i),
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
		let n = yc(e), r = new Set(n.map((e) => e.id));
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
				if ((!n || t.bakerResolution !== e.resolution) && (r = new mc(this.#e, e.params), n = r), await n.bake(e.params), t.disposeRequested) {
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
function xc(e) {
	return hc(e) ? new bc(e) : null;
}
//#endregion
//#region src/baking/skybox-gpu-bake.ts
function Sc(e) {
	let t = e;
	return !!(t && typeof t.render == "function" && typeof t.setRenderTarget == "function" && typeof t.getRenderTarget == "function");
}
function Cc(e) {
	return e.some((e) => e.enabled && (e.type === "moon" || e.type === "group" && Cc(e.children)));
}
function wc(e, t, n, r, i) {
	let a = new I.RenderTarget(e, t, {
		depthBuffer: !1,
		format: I.RGBAFormat,
		generateMipmaps: i,
		magFilter: I.LinearFilter,
		minFilter: i ? I.LinearMipmapLinearFilter : I.LinearFilter,
		stencilBuffer: !1,
		type: n ? r ? I.FloatType : I.HalfFloatType : I.UnsignedByteType,
		wrapS: I.RepeatWrapping,
		wrapT: I.ClampToEdgeWrapping
	});
	return a.texture.name = "GPU baked skybox composition", a.texture.colorSpace = n ? I.LinearSRGBColorSpace : I.SRGBColorSpace, a.texture.generateMipmaps = i, i && (a.texture.anisotropy = 8), a;
}
var Tc = class {
	#e;
	#t = new I.Scene();
	#n = new I.OrthographicCamera(-1, 1, 1, -1, 0, 1);
	#r = new I.PlaneGeometry(2, 2);
	#i;
	constructor(e) {
		this.#e = e, this.#i = xc(e);
	}
	canBake() {
		return Sc(this.#e);
	}
	async prepareMoonTextures(e, t) {
		let n = Xt(e);
		if (!Cc(n.nodes)) return /* @__PURE__ */ new Map();
		if (!this.#i) throw Error("Moon layers require WebGPU compute support for GPU export.");
		return this.#i.bakeManifest(n.nodes, {
			height: Math.max(1, Math.floor(t)),
			kind: "equirect"
		});
	}
	bakeRenderTarget(e, t) {
		let n = Math.max(1, Math.floor(t.width)), r = Math.max(1, Math.floor(t.height)), i = Xt(e);
		if (Cc(i.nodes) && !t.moonTextures) throw Error("Moon textures are not prepared. Await prepareMoonTextures() before bakeRenderTarget().");
		let a = t.cloudFieldTextures ? null : /* @__PURE__ */ new Map(), o = t.cloudFieldTextures ?? a ?? /* @__PURE__ */ new Map();
		a && Mn(i, a);
		let s = ho(i, t.imageTextures ?? /* @__PURE__ */ new Map(), t.starfieldTextures ?? /* @__PURE__ */ new Map(), o, t.moonTextures ?? /* @__PURE__ */ new Map(), {
			coverage: t.coverage,
			flipY: t.flipY
		}), c = wc(n, r, !!t.hdr, !!t.float, !!t.generateMipmaps), l = new I.Mesh(this.#r, s);
		l.frustumCulled = !1;
		let u = this.#e.getRenderTarget(), d = this.#e.autoClear, f = new I.Color(), p = this.#e.getClearAlpha();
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
				s.dispose(), c.dispose(), a && Nn(a);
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
function Ec(e) {
	return Sc(e) ? new Tc(e) : null;
}
//#endregion
//#region src/skybox/static-bake.ts
var Dc = 150, Oc = class {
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
		}, Dc);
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
		if (this.#s ??= Ec(t), !this.#s) {
			this.#a.dispatchStaticBakeEvent("staticbakeerror", { error: /* @__PURE__ */ Error("Static render mode requires a renderer with render-target support.") });
			return;
		}
		let n = this.solveLayout();
		this.#a.dispatchStaticBakeEvent("staticbakestart", { layout: n });
		let r = kc(), i = this.bakeStarfieldWithStars(n), a = /* @__PURE__ */ new Map();
		try {
			let s = n.height / Math.max(1e-6, n.coverageUvSize.y);
			if (a = await this.#s.prepareMoonTextures(this.#a.getManifest(), s), this.isStale(e)) return;
			let { flipV: c } = await Ra(t);
			if (this.isStale(e)) return;
			let l = this.renderBake(n, a, i.textures, c), u = n.remainderHeight > 0 ? this.renderRemainder(n, a, i.textures, c) : null;
			if (this.isStale(e)) {
				l.dispose(), u?.dispose();
				return;
			}
			let d = go({
				coverage: o(n.coverage),
				remainderTexture: u?.target.texture ?? null,
				texture: l.target.texture
			});
			this.disposeActive(), this.#e = {
				baked: l,
				info: {
					...n,
					bakeDurationMs: kc() - r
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
		t.toneMapping = I.NoToneMapping;
		try {
			return e();
		} finally {
			t.toneMapping = n, t.toneMappingExposure = r;
		}
	}
	bakeStarfieldWithStars(e) {
		let t = /* @__PURE__ */ new Map(), n = null;
		try {
			n = de(this.#a.getRenderer());
		} catch {
			n = null;
		}
		return n?.bakeTexture && co(this.#a.getManifest().nodes, (r) => {
			if (r.type !== "starfield") return;
			let i = r.params, a = n.createBakeKey(i, e.width, null);
			t.set(r.id, n.bakeTexture(i, a, e.width, null));
		}), {
			dispose: () => {
				t.forEach((e) => oa(e)), t.clear(), n?.dispose();
			},
			textures: t
		};
	}
};
function kc() {
	return typeof performance < "u" ? performance.now() : Date.now();
}
//#endregion
//#region src/skybox.ts
var Ac = { starsOmitted: !0 }, jc = I.MathUtils.degToRad(50), Mc = 1024, Nc = {
	composition: {
		mode: "alpha-over",
		order: "bottom-to-top"
	},
	geometry: Ut,
	nodes: [],
	version: 2
}, Pc = new I.PlaneGeometry(2, 2);
function Fc(e, t) {
	let n = 0;
	for (let r = 0; r < 16; r += 1) {
		let i = Math.abs(e.elements[r] - t.elements[r]);
		i > n && (n = i);
	}
	return n;
}
var Ic = class extends I.Mesh {
	#e = {};
	#t = /* @__PURE__ */ new Map();
	#n = { ...$r };
	#r = !1;
	#i = Ut;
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
			let n = So(this.#l.nodes, e);
			n?.type === "starfield" ? this.scheduleStarfieldTextureBake(e, t) : n?.type === "moon" && this.scheduleMoonTextureBake(e, t);
		}
	};
	#c = null;
	#l = Nc;
	#u = null;
	#d = new Oc({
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
			devicePixelRatio: this.#y?.devicePixelRatio ?? _e(this.#_),
			renderHeight: this.#y?.renderHeight ?? Mc,
			verticalFovRadians: this.#y?.verticalFovRadians ?? jc
		}),
		installStaticMaterial: (e) => {
			this.disposeStarfieldGlints(), this.disposeCloudAtmosphereLuts(), this.replaceMaterial(e), this.#u = null;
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
	#E = new I.Vector2();
	#D = new I.Quaternion();
	#O = new I.Color();
	#k = [];
	#A = /* @__PURE__ */ new Map();
	#j = new I.OrthographicCamera(-1, 1, 1, -1, 0, 1);
	#M = null;
	#N = !1;
	constructor() {
		super(Qt(Ut), mo(Nc, $r, /* @__PURE__ */ new Map(), /* @__PURE__ */ new Map(), /* @__PURE__ */ new Map(), /* @__PURE__ */ new Map(), /* @__PURE__ */ new Map(), /* @__PURE__ */ new Map(), !1)), this.frustumCulled = !1, this.renderOrder = -1, this.onBeforeRender = ((e, t, n) => {
			this.renderCloudAtmosphereLuts(e), this.renderStarfieldGlintTargets(e, n);
		});
	}
	fromManifest(e) {
		return this.#l = Xt(e), this.applyGeometry(this.#l.geometry ?? Ut), this;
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
		return this.#_ = e, this.#v?.dispose(), this.#v = de(e), this.disposeMoonTextures(), this.#p = xc(e), this.syncMoonTextures(), this.#T.forEach((e) => {
			e.dirty = !0;
		}), this.disposeCloudAtmosphereLuts(), this.#M = null, this;
	}
	setRenderMode(e) {
		let t = bo(this.#g), n = bo(e);
		return this.#g = e, t === n || (n === "static" ? this.#c ? (this.replaceMaterial(yo(this.#c)), this.#u = null) : (this.#d.setEnabled(!0), this.#d.enter()) : this.#d.exit()), this;
	}
	getRenderMode() {
		return bo(this.#g);
	}
	setTime(e) {
		return !Number.isFinite(e) || this.#w === e ? this : (this.#w = e, this.material.userData.applyTime?.(e), this);
	}
	update(e) {
		return bo(this.#g) === "dynamic" ? this.setTime(e) : (Number.isFinite(e) && (this.#w = e), this);
	}
	isAnimated() {
		if (bo(this.#g) !== "dynamic") return !1;
		let e = !1;
		return co(this.#l.nodes, (t) => {
			e ||= he(t.type)?.isAnimated?.(t) ?? !1;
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
		let t = Zt(e);
		if (this.#i.type === t.type && this.geometry) return;
		let n = this.geometry;
		this.#i = t, this.geometry = Qt(t), n.dispose();
	}
	disposeOwnedTexture() {
		this.#h?.dispose(), this.#h = null;
	}
	disposeStarfieldTextures() {
		this.#b.forEach((e) => {
			clearTimeout(e);
		}), this.#b.clear(), this.#S.forEach((e) => oa(e)), this.#S.clear(), this.#x.clear(), this.#v?.dispose(), this.#v = null;
	}
	disposeMoonTextures() {
		this.#f.forEach((e) => {
			clearTimeout(e);
		}), this.#f.clear(), this.#m.clear(), this.#p?.dispose(), this.#p = null;
	}
	getMoonBakeTarget() {
		return {
			kind: "viewport",
			renderHeight: this.#y?.renderHeight ?? Mc,
			verticalFovRadians: this.#y?.verticalFovRadians ?? jc
		};
	}
	syncMoonTextures() {
		let e = /* @__PURE__ */ new Set();
		co(this.#l.nodes, (t) => {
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
			let t = So(this.#l.nodes, e);
			if (t?.type !== "moon") return;
			!this.#p && this.#_ && (this.#p = xc(this.#_));
			let n = this.#p;
			if (n?.canBake()) try {
				let r = this.#m.get(e), i = await n.bakeLayer(e, t.params, this.getMoonBakeTarget());
				if (n !== this.#p) return;
				if (So(this.#l.nodes, e)?.type !== "moon") {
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
		let t = new I.RenderTarget(1, 1, {
			depthBuffer: !1,
			format: I.RGBAFormat,
			generateMipmaps: !1,
			magFilter: I.LinearFilter,
			minFilter: I.LinearFilter,
			stencilBuffer: !1,
			type: I.UnsignedByteType
		});
		return t.texture.colorSpace = I.SRGBColorSpace, t.texture.generateMipmaps = !1, t.texture.name = `Starfield screen target ${e}`, t;
	}
	syncStarfieldGlint(e, t) {
		let n = this.#v;
		if (!n?.createGlints || bo(this.#g) !== "dynamic") {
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
		let a = n.createGlints(t), o = new I.Scene(), s = this.createStarfieldGlintTarget(e);
		a.setViewport(this.#y), a.setCoverageTexture(null), o.add(a.object), this.#T.set(e, {
			cameraQuaternion: new I.Quaternion(),
			dirty: !0,
			geometryKey: r,
			handle: a,
			hasCameraState: !1,
			projectionMatrix: new I.Matrix4(),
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
			(e.target.width !== i || e.target.height !== a) && (e.target.setSize(i, a), e.dirty = !0), (!e.hasCameraState || e.cameraQuaternion.angleTo(this.#D) > 15e-5 || Fc(e.projectionMatrix, t.projectionMatrix) > 1e-6) && (e.dirty = !0), e.dirty && o.push(e);
		}), o.length === 0) return;
		let s = n.getRenderTarget(), c = n.autoClear, l = n.getClearAlpha?.() ?? 1, u = n.getClearColor?.(this.#O)?.clone();
		n.autoClear = !0, n.setClearColor?.(0, 0), o.forEach((e) => {
			n.setRenderTarget(e.target), n.render(e.scene, t), e.cameraQuaternion.copy(this.#D), e.projectionMatrix.copy(t.projectionMatrix), e.hasCameraState = !0, e.dirty = !1;
		}), n.setRenderTarget(s), u && n.setClearColor?.(u, l), n.autoClear = c, o.length = 0;
	}
	renderCloudAtmosphereLuts(e) {
		if (bo(this.#g) !== "dynamic") return;
		let t = this.material.userData.webGpuLayerRuntime?.adapters?.get("clouds")?.uniforms;
		if (!t?.length) {
			this.#A.size > 0 && this.disposeCloudAtmosphereLuts();
			return;
		}
		this.#M === null && !this.#N && (this.#N = !0, setTimeout(() => {
			let e = this.#_;
			if (!e) {
				this.#N = !1;
				return;
			}
			Ra(e).then(({ flipV: e }) => {
				this.#M = e, this.#N = !1;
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
			}, this.#A.set(e.layerId, r)), !(this.#M === null || r.bakePending) && r.key !== t.getLutKey()) {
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
		if (!t || (t.bakePending = !1, bo(this.#g) !== "dynamic")) return;
		let n = this.#_;
		if (!n || typeof n.setRenderTarget != "function") return;
		t.bakes.length === 0 && this.buildCloudAtmosphereLutMaterials(t);
		let r = t.atmosphere.getLutKey(), i = n.getRenderTarget(), a = n.autoClear, o = n.toneMapping;
		o !== void 0 && (n.toneMapping = I.NoToneMapping), n.autoClear = !0, t.bakes.forEach((e, r) => {
			e.sync(), n.setRenderTarget(t.atmosphere.targets[r]), n.render(e.scene, this.#j);
		}), n.setRenderTarget(i), n.autoClear = a, o !== void 0 && (n.toneMapping = o), t.key = r, t.atmosphere.setUseLut(!0);
	}
	buildCloudAtmosphereLutMaterials(e) {
		let t = this.#M === !0;
		e.atmosphere.targets.forEach((n, r) => {
			let { colorNode: i, sync: a } = e.atmosphere.createLutBake(r, t), o = new it();
			o.side = I.DoubleSide, o.depthTest = !1, o.depthWrite = !1, o.colorNode = i;
			let s = new I.Scene();
			s.add(new I.Mesh(Pc, o)), e.bakes.push({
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
	syncStarfieldTextures() {
		let e = /* @__PURE__ */ new Set();
		co(this.#l.nodes, (t) => {
			if (t.type !== "starfield") return;
			e.add(t.id), this.syncStarfieldGlint(t.id, t.params);
			let n = this.#v?.createBakeKey(t.params, void 0, null, Ac) ?? "";
			this.#x.get(t.id) !== n && this.scheduleStarfieldTextureBake(t.id, t.params);
		}), Array.from(this.#S.keys()).forEach((t) => {
			if (e.has(t)) return;
			let n = this.#S.get(t);
			n && oa(n), this.#S.delete(t), this.#x.delete(t);
		}), Array.from(this.#T.keys()).forEach((t) => {
			e.has(t) || this.disposeStarfieldGlint(t);
		}), Array.from(this.#b.entries()).forEach(([t, n]) => {
			e.has(t) || (clearTimeout(n), this.#b.delete(t));
		});
	}
	scheduleStarfieldTextureBake(e, t) {
		this.syncStarfieldGlint(e, t);
		let n = this.#v?.createBakeKey(t, void 0, null, Ac) ?? "";
		if (this.#x.get(e) === n) return;
		let r = this.#b.get(e);
		r && clearTimeout(r);
		let i = setTimeout(() => {
			this.#b.delete(e);
			let t = So(this.#l.nodes, e);
			if (t?.type !== "starfield") return;
			let r = this.#v?.createBakeKey(t.params, void 0, null, Ac) ?? "";
			if (r !== n) {
				this.scheduleStarfieldTextureBake(e, t.params);
				return;
			}
			if (!this.#v && this.#_ && (this.#v = de(this.#_)), !this.#v?.canBake()) return;
			let i = this.#v.bakeTexture(t.params, r, void 0, null, Ac), a = this.#S.get(e);
			a && a !== i && oa(a), this.#S.set(e, i), this.#x.set(e, r), a ? this.refreshStarfieldTextureBindings() : (this.#u = null, this.setManifest(this.#l)), this.dispatchEvent({ type: "starfieldtexturechange" });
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
		this.material.userData.applyCompositionParams?.(this.#l), this.material.userData.applyLayerParams && co(this.#l.nodes, this.material.userData.applyLayerParams), this.material.userData.applyImageTextures?.(this.#o), this.material.userData.applyStarfieldTextures?.(this.#S), this.material.userData.applyStarfieldScreenTextures?.(this.#C), this.material.userData.applyCloudFieldTextures?.(this.#t), this.material.userData.applyMoonTextures?.(this.#m), this.material.userData.applyTime?.(this.#w), this.material.userData.applyEditorLayerState?.(this.#n), this.#a.forEach((e, t) => {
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
		let n = So(this.#l.nodes, e);
		return n?.type === "image" && (n.params = {
			...n.params,
			placement: t
		}), this.#a.set(e, t), this.material.userData.applyImageLayerPlacement?.(e, t), this.#l = Jt(this.#l), co(this.#l.nodes, (t) => {
			if (t.id === e) return;
			let n = he(t.type);
			n?.consumesLightSources && n.updateLive?.(this.#s, t);
		}), this;
	}
	updateLayerComposition(e, t) {
		let n = So(this.#l.nodes, e);
		if (!n) return this;
		let r = t.blendMode !== void 0 && t.blendMode !== n.blendMode;
		return t.blendMode !== void 0 && (n.blendMode = t.blendMode), t.opacity !== void 0 && (n.opacity = t.opacity), r ? (this.setManifest(this.#l), this) : (this.material.userData.applyLayerComposition?.(n), this);
	}
	updateLayer(e, t) {
		let n = So(this.#l.nodes, e);
		if (!n || n.type === "group") return this;
		n.params = t, this.#l = Jt(this.#l);
		let r = So(this.#l.nodes, e);
		return !r || r.type === "group" ? this : (Mn(this.#l, this.#t) && this.material.userData.applyCloudFieldTextures?.(this.#t), he(r.type)?.updateLive?.(this.#s, r), he(r.type)?.getLightSource && co(this.#l.nodes, (t) => {
			if (t.id === e) return;
			let n = he(t.type);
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
		let t = Xt(e);
		this.#l = t, this.applyGeometry(this.#l.geometry ?? this.#i), Mn(this.#l, this.#t), this.syncStarfieldTextures(), this.syncMoonTextures();
		let n = bo(this.#g);
		if (n === "static") return this.#d.invalidate(), this;
		let r = xo(this.#l, n, this.#r);
		return this.#u === r ? (this.applyLiveManifestUniformUpdates(), this) : (this.replaceMaterial(mo(this.#l, this.#n, this.#o, this.#S, this.#C, /* @__PURE__ */ new Map(), this.#t, this.#m, this.#r)), this.#u = r, this.material.userData.applyTime?.(this.#w), this);
	}
	setBakedTexture(e) {
		return this.#c = e, this.replaceMaterial(yo(e)), this.#u = null, this;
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
		return Sa(), this;
	}
	dispose() {
		this.#d.dispose(), this.geometry.dispose(), this.material.dispose(), this.disposeOwnedTexture(), Nn(this.#t), this.disposeMoonTextures(), this.disposeStarfieldTextures(), this.disposeStarfieldGlints(), this.disposeCloudAtmosphereLuts();
	}
}, Lc = class extends Error {
	constructor(e, t) {
		super(e), this.name = "LoaderAssetError", this.entry = t.entry ?? null, this.event = t.event, this.id = t.id, this.phase = t.phase, this.src = t.src;
	}
}, Rc = class {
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
			let e = this.#o.size === 0, n = new Lc(e ? `No manifest loaded. Cannot resolve id: "${t}"` : `Manifest loaded but id not found: "${t}". Available ids: ${[...this.#o.keys()].join(", ")}`, {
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
		if (!this.#u(e)) throw new Lc("Invalid manifest entry.", { phase: "manifest-parse-error" });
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
		if (!r) throw new Lc(`No loader registered for type: ${e}`, {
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
function zc(e) {
	return e.colorSpace = I.SRGBColorSpace, e.wrapS = I.ClampToEdgeWrapping, e.wrapT = I.ClampToEdgeWrapping, e.flipY = !1, e.minFilter = I.LinearMipmapLinearFilter, e.magFilter = I.LinearFilter, e.generateMipmaps = !0, e.needsUpdate = !0, e;
}
var Bc = class {
	static {
		this.type = "texture";
	}
	#e = new I.TextureLoader();
	async load(e, t) {
		let n = Array.isArray(e) ? e : [e], r = null;
		for (let e of n) try {
			return zc(await this.#e.loadAsync(e));
		} catch (n) {
			r = new Lc(`Failed to load texture: ${e}`, {
				entry: t,
				event: n,
				phase: "network-error",
				src: e
			});
		}
		throw r ?? new Lc(`No texture sources for entry ${t?.id ?? "?"}`, {
			entry: t,
			phase: "network-error",
			src: e
		});
	}
}, Vc = "manifest.json";
function Hc(e) {
	let t = [], n = (e) => {
		for (let r of e) r.type === "group" ? n(r.children) : r.type === "image" && t.push(r);
	};
	return n(e.nodes), t;
}
function Uc(e) {
	switch (e.slice(e.lastIndexOf(".") + 1).toLowerCase()) {
		case "jpg":
		case "jpeg": return "image/jpeg";
		case "webp": return "image/webp";
		default: return "image/png";
	}
}
function Wc(e, t) {
	let n = e.slice();
	return URL.createObjectURL(new Blob([n], { type: t }));
}
async function Gc(e) {
	if (typeof e == "string") {
		let t = await fetch(e);
		if (!t.ok) throw Error(`Could not fetch zip bundle (${t.status} ${t.statusText}).`);
		return new Uint8Array(await t.arrayBuffer());
	}
	return e instanceof Uint8Array ? e : e instanceof ArrayBuffer ? new Uint8Array(e) : new Uint8Array(await e.arrayBuffer());
}
async function Kc(e) {
	let t = e.slice(), n = new Blob([t]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
	return new Uint8Array(await new Response(n).arrayBuffer());
}
var qc = 101010256, Jc = 33639248, Yc = 67324752, Xc = 22, Zc = 65535;
function Qc(e) {
	let t = Math.max(0, e.byteLength - Xc - Zc);
	for (let n = e.byteLength - Xc; n >= t; --n) if (e.getUint32(n, !0) === qc) return n;
	return -1;
}
async function $c(e) {
	let t = new DataView(e.buffer, e.byteOffset, e.byteLength), n = Qc(t);
	if (n < 0) throw Error("Invalid zip bundle: end-of-central-directory record not found.");
	let r = t.getUint16(n + 10, !0), i = t.getUint32(n + 16, !0), a = new TextDecoder(), o = [];
	for (let n = 0; n < r; n += 1) {
		if (t.getUint32(i, !0) !== Jc) throw Error("Invalid zip bundle: malformed central directory.");
		let n = t.getUint16(i + 10, !0), r = t.getUint32(i + 20, !0), s = t.getUint16(i + 28, !0), c = t.getUint16(i + 30, !0), l = t.getUint16(i + 32, !0), u = t.getUint32(i + 42, !0), d = a.decode(e.subarray(i + 46, i + 46 + s));
		if (t.getUint32(u, !0) !== Yc) throw Error(`Invalid zip bundle: bad local header for "${d}".`);
		let f = t.getUint16(u + 26, !0), p = t.getUint16(u + 28, !0), m = u + 30 + f + p, h = e.subarray(m, m + r);
		if (n === 0) o.push(Promise.resolve([d, h]));
		else if (n === 8) o.push(Kc(h).then((e) => [d, e]));
		else throw Error(`Unsupported zip compression method ${n} for "${d}".`);
		i += 46 + s + c + l;
	}
	return Object.fromEntries(await Promise.all(o));
}
async function el(e, t = {}) {
	let n = t.toAssetUrl ?? Wc, r = await $c(await Gc(e)), i = r[Vc];
	if (!i) throw Error(`Zip bundle is missing ${Vc}.`);
	let a = JSON.parse(new TextDecoder().decode(i)), o = Xt(a), s = a.assets ?? {}, c = /* @__PURE__ */ new Map(), l = [];
	for (let [e, t] of Object.entries(r)) {
		if (e === Vc) continue;
		let r = n(t, s[e]?.mimeType ?? Uc(e), e);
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
async function tl(e) {
	let t = await fetch(new URL(Vc, e).href);
	if (!t.ok) throw Error(`Could not load ${Vc} (${t.status}).`);
	return {
		manifest: Xt(await t.json()),
		resolveAssetUrl: (t) => new URL(t, e).href,
		dispose: () => {}
	};
}
async function nl(e, t) {
	let n = t.split("/").filter(Boolean), r = e;
	for (let e = 0; e < n.length - 1; e += 1) r = await r.getDirectoryHandle(n[e]);
	let i = await r.getFileHandle(n[n.length - 1]);
	return URL.createObjectURL(await i.getFile());
}
async function rl(e) {
	let t = await (await e.getFileHandle(Vc)).getFile(), n = Xt(JSON.parse(await t.text())), r = /* @__PURE__ */ new Map();
	for (let t of Hc(n)) t.params.src && r.set(t.params.src, await nl(e, t.params.src));
	return {
		manifest: n,
		resolveAssetUrl: (e) => r.get(e) ?? e,
		dispose: () => {
			for (let e of r.values()) typeof URL < "u" && URL.revokeObjectURL && URL.revokeObjectURL(e);
			r.clear();
		}
	};
}
async function il(e) {
	let t = structuredClone(e.manifest);
	for (let n of Hc(t)) {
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
function al() {
	let e = new Rc();
	return e.register(Bc.type, Bc), e;
}
async function ol(e, t = {}) {
	let n = t.loader ?? al(), r = Hc(e.manifest).filter((e) => e.enabled && e.params.src), i = r.map((t) => ({
		id: t.id,
		src: e.resolveAssetUrl(t.params.src),
		type: Bc.type
	})), a = t.onProgress ? n.onProgress(t.onProgress) : null;
	try {
		await n.load(i);
	} finally {
		a?.();
	}
	let o = /* @__PURE__ */ new Map();
	return await Promise.all(r.map(async (e) => {
		try {
			o.set(e.id, await n.loadAsset(Bc.type, e.id));
		} catch {}
	})), o;
}
function sl(e) {
	return typeof e == "object" && !!e && "manifest" in e && typeof e.resolveAssetUrl == "function";
}
async function cl(e, t = {}) {
	let { onProgress: n, ...r } = t, i = !sl(e), a = sl(e) ? e : await el(e, r), o = al(), s = await ol(a, {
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
export { Ma as COVERAGE_EDGE_FALLOFF_DEG, ga as DEFAULT_BAKE_WIDTH, d as DEFAULT_MAX_TEXTURE_SIZE, Rt as DEFAULT_MOON_SPRITE_ANGULAR_SIZE, En as DEFAULT_SKYBOX_CLOUDS_PARAMS, n as DEFAULT_SKYBOX_COVERAGE, Ur as DEFAULT_SPOT_BASE_ANGULAR_RADIUS, i as DEFAULT_STATIC_BAKE_QUALITY, _i as DEFAULT_SUN_BASE_ANGULAR_RADIUS, Dn as FULL_MOON_SKYBOX_CLOUDS_PARAMS, pt as IMAGE_PLACEMENT_ELEVATION_LIMIT, Rc as Loader, Lc as LoaderAssetError, Pr as MOON_LIGHT_INTENSITY_SCALE_MAX, Lt as MOON_RESOLUTION_MAX, It as MOON_RESOLUTION_MIN, zt as MOON_STYLE_EXPOSURE, bc as MoonGpuBakeService, b as SKYBOX_COVERAGE_CONTROLS, s as SKYBOX_COVERAGE_PRESETS, m as STATIC_BAKE_QUALITY_PRESETS, ki as SUN_LIGHT_INTENSITY_SCALE_MAX, Ic as Skybox, Tc as SkyboxGpuBakeService, Bc as TextureLoaderExtension, re as alignTexels, Da as bakeSkyboxImageData, ee as blendChannel, P as clamp, On as cloneSkyboxCloudsParams, Vt as cloneSkyboxMoonParams, Hc as collectImageLayers, oe as compositeBlendChannel, N as compositeOver, Fr as computeMoonLightSource, Ai as computeSunEclipseCoverage, Mi as computeSunEclipseGeometry, Pi as computeSunLightSource, zc as configureSkyboxImageTexture, Et as createAngularDecalPlacement, xa as createBakeCacheKey, vo as createBakedSkyboxTexture, kn as createDefaultSkyboxCloudsParams, Bt as createDefaultSkyboxMoonParams, Kr as createDefaultSpotParams, xi as createDefaultSunParams, Tt as createImagePlacementTangents, vc as createMoonBakeKey, xc as createMoonGpuBakeService, Qt as createSkyboxGeometry, Ec as createSkyboxGpuBakeService, en as createSkyboxWireGeometry, t as createStaticBakeLayout, ne as createStaticBakeLayoutKey, Mr as deriveMoonFrameLight, kt as directionFromPosition, f as estimateTextureBytes, ha as evaluateSkyboxDirection, he as getLayerRuntimeAdapter, v as getLayerRuntimeAdapters, p as getStaticBakeQualityPreset, h as idealEquirectHeightForViewport, Sa as invalidateBakeCache, y as isFullSkyboxCoverage, r as isRegisteredLayerType, T as linearChannelToSrgb, me as linearRgbToSrgbBytes, rl as loadBundleFromDirectory, tl as loadBundleFromUrl, el as loadBundleFromZip, cl as loadSkyboxBundle, ol as loadSkyboxImageTextures, Xt as migrateManifestToV2, Ar as moonPhaseBrightness, Dt as normalizeImagePlacement, x as normalizeSkyboxClip, o as normalizeSkyboxCoverage, Ht as normalizeSkyboxMoonParams, qr as normalizeSpotParams, a as normalizeStaticBakeQuality, Si as normalizeSunParams, K as normalizeVector, ge as parseHexColor, At as placementFromPosition, Pt as placementFromRotation, Mt as placementFromScale, Ot as positionFromPlacement, Jr as positionFromSpot, Ci as positionFromSun, Ft as projectDirectionToImageUv, Xr as radiusScaleFromSpot, Ti as radiusScaleFromSun, F as registerLayerRuntimeAdapter, il as rehydrateImagePixels, _ as rendererMaxTextureSize, _e as rendererPixelRatio, ba as resolveBakeOptions, Jt as resolveCloudLightReferences, Ra as resolveEquirectOrientation, _c as resolveMoonBakeResolution, Nt as rotationFromPlacement, jt as scaleFromPlacement, c as shouldRelayoutStaticBake, Qr as spotContainsDirection, Yr as spotFromPosition, Zr as spotFromRadiusScale, D as srgbChannelToLinear, Di as sunContainsDirection, wi as sunFromPosition, Ei as sunFromRadiusScale };
