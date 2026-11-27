//#region src/layer-addons/registry.ts
var e = /* @__PURE__ */ new Map();
function t(t) {
	let n = e.get(t.type);
	e.set(t.type, {
		...n ?? { type: t.type },
		...t
	});
}
function n(t) {
	return e.get(t);
}
function r() {
	return Array.from(e.values());
}
function i(t) {
	return e.has(t);
}
//#endregion
//#region src/math.ts
function a(e, t = 0, n = 1) {
	return Math.min(n, Math.max(t, e));
}
function o(e, t, n = -Infinity, r = Infinity) {
	return a(Number.isFinite(Number(e)) ? Number(e) : t, n, r);
}
function s(e) {
	return e <= .04045 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4;
}
function c(e) {
	let t = a(e);
	return t <= .0031308 ? t * 12.92 : 1.055 * t ** (1 / 2.4) - .055;
}
function l(e) {
	let t = e.trim().replace(/^#/, ""), n = t.length === 3 ? t.split("").map((e) => `${e}${e}`).join("") : t;
	return /^[0-9a-fA-F]{6}$/.test(n) ? [
		0,
		2,
		4
	].map((e) => s(Number.parseInt(n.slice(e, e + 2), 16) / 255)) : [
		1,
		1,
		1
	];
}
function u(e) {
	return e.map((e) => Math.round(c(e) * 255));
}
function d(e) {
	return e <= .25 ? ((16 * e - 12) * e + 4) * e : Math.sqrt(e);
}
function f(e, t, n) {
	let r = a(t), i = a(n);
	switch (e) {
		case "multiply": return r * i;
		case "screen": return r + i - r * i;
		case "overlay": return r <= .5 ? 2 * r * i : 1 - 2 * (1 - r) * (1 - i);
		case "darken": return Math.min(r, i);
		case "lighten": return Math.max(r, i);
		case "color-dodge": return r === 0 ? 0 : i === 1 ? 1 : Math.min(1, r / (1 - i));
		case "color-burn": return r === 1 ? 1 : i === 0 ? 0 : 1 - Math.min(1, (1 - r) / i);
		case "hard-light": return i <= .5 ? 2 * r * i : r + (2 * i - 1) - r * (2 * i - 1);
		case "soft-light": return i <= .5 ? r - (1 - 2 * i) * r * (1 - r) : r + (2 * i - 1) * (d(r) - r);
		case "difference": return Math.abs(r - i);
		case "exclusion": return r + i - 2 * r * i;
		default: return i;
	}
}
function p(e, t, n, r) {
	let i = a(t), o = a(r);
	return a(a(f(e, i, n)) * o + i * (1 - o));
}
function m(e, t, n, r) {
	let i = a(t), o = a(r);
	return a(e === "normal" ? a(n) * o + i * (1 - o) : s(a(f(e, c(i), c(a(n))))) * o + i * (1 - o));
}
function h(e, t, n, r) {
	return [
		m(r, e[0], t[0], n),
		m(r, e[1], t[1], n),
		m(r, e[2], t[2], n)
	];
}
function g(e) {
	let t = 2166136261;
	for (let n = 0; n < e.length; n += 1) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
	return (t >>> 0).toString(36);
}
//#endregion
//#region src/layer-addons/cpu-sampling.ts
var _ = Math.PI * 2;
function v(e, t, n) {
	return e + (t - e) * n;
}
function y(e) {
	return e.map((e) => ({
		alpha: a(e.opacity / 100),
		color: l(e.color),
		midpoint: a((e.midpoint ?? 50) / 100, .01, .99),
		t: a(e.location / 100)
	})).sort((e, t) => e.t - t.t);
}
function b(e, t) {
	return e <= t ? e / Math.max(t * 2, 1e-5) : .5 + (e - t) / Math.max((1 - t) * 2, 1e-5);
}
function x(e, t) {
	if (e.length === 0) return [
		0,
		0,
		0,
		0
	];
	let n = a(t), r = e[0], i = e[e.length - 1];
	if (n <= r.t) return [...r.color, r.alpha];
	if (n >= i.t) return [...i.color, i.alpha];
	for (let t = 0; t < e.length - 1; t += 1) {
		let r = e[t], i = e[t + 1];
		if (n < r.t || n > i.t) continue;
		let a = i.t - r.t, o = b(a <= 0 ? 0 : (n - r.t) / a, r.midpoint);
		return [
			v(r.color[0], i.color[0], o),
			v(r.color[1], i.color[1], o),
			v(r.color[2], i.color[2], o),
			v(r.alpha, i.alpha, o)
		];
	}
	return [...i.color, i.alpha];
}
function S(e, t, n) {
	let r = a((n - e) / Math.max(t - e, 1e-5));
	return r * r * (3 - 2 * r);
}
function C(e) {
	return e * e;
}
function w(e, t, n) {
	return [
		v(e[0], t[0], n),
		v(e[1], t[1], n),
		v(e[2], t[2], n)
	];
}
function T(e) {
	let t = a(e), n = [
		1,
		.12,
		.05
	];
	return n = w(n, [
		1,
		.55,
		.1
	], S(0, .28, t)), n = w(n, [
		1,
		.93,
		.6
	], S(.22, .45, t)), n = w(n, [
		1,
		1,
		1
	], S(.42, .6, t)), n = w(n, [
		.55,
		.8,
		1
	], S(.62, .85, t)), n = w(n, [
		.35,
		.5,
		1
	], S(.85, 1, t)), n;
}
function ee(e, t) {
	return [
		e[0] * t[0],
		e[1] * t[1],
		e[2] * t[2]
	];
}
function E(e, t) {
	return [
		e[0] * t,
		e[1] * t,
		e[2] * t
	];
}
function te(e, t) {
	return [
		e[0] + t[0],
		e[1] + t[1],
		e[2] + t[2]
	];
}
function ne(e, t) {
	return w(t, ee(e, w([
		1,
		1,
		1
	], t, .82)), .82);
}
function D(e, t) {
	let n = (e - .5) * _, r = (.5 - t) * Math.PI, i = Math.cos(r);
	return [
		i * Math.cos(n),
		Math.sin(r),
		i * Math.sin(n)
	];
}
function re(e, t) {
	let n = (e - .5) * _, r = (t - .5) * Math.PI, i = Math.cos(r);
	return [
		i * Math.sin(n),
		Math.sin(r),
		-i * Math.cos(n)
	];
}
function O(e) {
	let t = Math.hypot(e[0], e[1], e[2]);
	return t <= 0 ? [
		0,
		1,
		0
	] : [
		e[0] / t,
		e[1] / t,
		e[2] / t
	];
}
function k(e, t) {
	return e[0] * t[0] + e[1] * t[1] + e[2] * t[2];
}
function ie(e, t) {
	return [
		e[1] * t[2] - e[2] * t[1],
		e[2] * t[0] - e[0] * t[2],
		e[0] * t[1] - e[1] * t[0]
	];
}
function ae(e, t, n) {
	let r = O(e), i = O(t), a = O(ie([
		0,
		1,
		0
	], i)), o = O(ie(i, a)), s = Math.max(k(r, i), 1e-6), c = k(r, a) / s / Math.max(n, 1e-4), l = k(r, o) / s / Math.max(n, 1e-4);
	return {
		x: c,
		y: l,
		d: Math.hypot(c, l)
	};
}
function oe(e, t, n) {
	if (t <= 0) return e;
	let r = Math.max(1e-4, n), i = [
		Math.sin((e[1] * r + .23) * _) * Math.cos((e[2] * r + .41) * _),
		Math.cos((e[2] * r + .17) * _) * Math.sin((e[0] * r + .37) * _),
		Math.sin((e[0] * r - .31) * _) * Math.cos((e[1] * r + .29) * _)
	];
	return O([
		e[0] + i[0] * t,
		e[1] + i[1] * t,
		e[2] + i[2] * t
	]);
}
function se(e, t) {
	return 1 - a(e[0] * t[0] + e[1] * t[1] + e[2] * t[2], -1, 1);
}
function ce(e, t, n) {
	return [
		v(e[0], t[0], n),
		v(e[1], t[1], n),
		v(e[2], t[2], n),
		v(e[3], t[3], n)
	];
}
function le(e, t, n) {
	let r = (t % e.width + e.width) % e.width, i = (Math.min(e.height - 1, Math.max(0, n)) * e.width + r) * 4;
	return [
		s((e.data[i] ?? 0) / 255),
		s((e.data[i + 1] ?? 0) / 255),
		s((e.data[i + 2] ?? 0) / 255),
		(e.data[i + 3] ?? 0) / 255
	];
}
function ue(e, t, n) {
	let r = Math.min(e.width - 1, Math.max(0, t)), i = (Math.min(e.height - 1, Math.max(0, n)) * e.width + r) * 4, a = e.pixels?.[i] ?? 0, o = e.pixels?.[i + 1] ?? 0, c = e.pixels?.[i + 2] ?? 0, l = e.pixels?.[i + 3] ?? 255;
	return [
		s(a / 255),
		s(o / 255),
		s(c / 255),
		l / 255
	];
}
//#endregion
//#region src/skybox/coverage.ts
var de = Math.PI * 2, A = {
	altitudeCenterDeg: 0,
	altitudeSpanDeg: 180,
	azimuthCenterDeg: 0,
	azimuthSpanDeg: 360
}, fe = [
	{
		coverage: A,
		id: "full",
		label: "Full sphere"
	},
	{
		coverage: {
			altitudeCenterDeg: 45,
			altitudeSpanDeg: 90,
			azimuthCenterDeg: 0,
			azimuthSpanDeg: 360
		},
		id: "upper-half",
		label: "Upper half"
	},
	{
		coverage: {
			altitudeCenterDeg: -45,
			altitudeSpanDeg: 90,
			azimuthCenterDeg: 0,
			azimuthSpanDeg: 360
		},
		id: "bottom-half",
		label: "Bottom half"
	},
	{
		coverage: {
			altitudeCenterDeg: 0,
			altitudeSpanDeg: 180,
			azimuthCenterDeg: 0,
			azimuthSpanDeg: 180
		},
		id: "front-half",
		label: "Front half"
	},
	{
		coverage: {
			altitudeCenterDeg: 0,
			altitudeSpanDeg: 180,
			azimuthCenterDeg: 180,
			azimuthSpanDeg: 180
		},
		id: "back-half",
		label: "Back half"
	}
], pe = [
	{
		label: "Azimuth center",
		max: 180,
		min: -180,
		parameter: "azimuthCenterDeg",
		step: 1
	},
	{
		label: "Azimuth span",
		max: 360,
		min: 1,
		parameter: "azimuthSpanDeg",
		step: 1
	},
	{
		label: "Altitude center",
		max: 90,
		min: -90,
		parameter: "altitudeCenterDeg",
		step: 1
	},
	{
		label: "Altitude span",
		max: 180,
		min: 1,
		parameter: "altitudeSpanDeg",
		step: 1
	}
];
function me(e = {}) {
	let t = Number(e.azimuthCenterDeg) || 0, n = o(e.azimuthSpanDeg, A.azimuthSpanDeg, 1, 360), r = o(e.altitudeSpanDeg, A.altitudeSpanDeg, 1, 180), i = Math.max(0, 90 - r * .5);
	return {
		altitudeCenterDeg: o(e.altitudeCenterDeg, A.altitudeCenterDeg, -i, i),
		altitudeSpanDeg: r,
		azimuthCenterDeg: t,
		azimuthSpanDeg: n
	};
}
function he(e) {
	let t = me(e), n = t.altitudeCenterDeg + t.altitudeSpanDeg * .5, r = t.altitudeCenterDeg - t.altitudeSpanDeg * .5, i = t.azimuthSpanDeg >= 359.999, a = i ? 0 : .5 + (t.azimuthCenterDeg - t.azimuthSpanDeg * .5) / 360, o = i ? 1 : t.azimuthSpanDeg / 360, s = (90 - n) / 180, c = (n - r) / 180;
	return {
		altitudeSpanRad: c * Math.PI,
		azimuthSpanRad: o * de,
		config: t,
		fraction: Math.max(1e-4, o * c),
		uvMin: {
			x: a,
			y: s
		},
		uvSize: {
			x: o,
			y: c
		},
		wrapsHorizontally: i
	};
}
function ge(e) {
	return e.fraction >= .9999;
}
function _e(e) {
	return {
		uvMin: {
			x: e.uvMin.x,
			y: 1 - (e.uvMin.y + e.uvSize.y)
		},
		uvSize: {
			x: e.uvSize.x,
			y: e.uvSize.y
		}
	};
}
//#endregion
//#region src/skybox/renderer-capabilities.ts
var ve = 8192;
function ye(e) {
	let t = e?.backend, n = t?.device, r = t?.gl;
	return typeof n?.limits?.maxTextureDimension2D == "number" ? n.limits.maxTextureDimension2D : r ? Number(r.getParameter(r.MAX_TEXTURE_SIZE)) : ve;
}
function be(e) {
	let t = e?.getPixelRatio, n = typeof t == "function" ? Number(t.call(e)) : NaN;
	return Number.isFinite(n) && n > 0 ? n : 1;
}
function xe(e, t = 128) {
	return Math.max(t, Math.ceil(Math.max(1, e) / t) * t);
}
function j(e, t, n) {
	return Math.max(0, Math.round(e) * Math.round(t) * n);
}
var Se = 64, Ce = 128, we = 4, Te = 8, Ee = 4 / 3, De = {
	high: { budgetBytes: 512 * 1024 * 1024 },
	low: { budgetBytes: 32 * 1024 * 1024 },
	medium: { budgetBytes: 128 * 1024 * 1024 }
}, Oe = "medium";
function ke(e) {
	return e === "high" ? "high" : e === "low" ? "low" : Oe;
}
function Ae(e) {
	return De[ke(e)];
}
function je(e) {
	let t = Number.isFinite(e.devicePixelRatio) && (e.devicePixelRatio ?? 0) > 0 ? e.devicePixelRatio : 1, n = Math.max(1, e.renderHeight), r = Math.max(1e-6, e.verticalFovRadians);
	return n * t / r;
}
function Me(e) {
	return Math.PI * je(e);
}
function Ne(e, t) {
	let n = Math.max(Se, Math.floor(t / Se) * Se);
	return Math.min(n, xe(e, Se));
}
function Pe({ budgetBytes: e, coverage: t, hdr: n = !1, maxTextureSize: r = ve, mipmapped: i = !0, quality: a = Oe, viewport: o }) {
	let s = ke(a), c = Math.max(1, e ?? De[s].budgetBytes), l = he(t), u = ge(l), d = n ? Te : we, f = i ? Ee : 1, p = u ? 0 : 32, m = j(p * 2, p, we), h = je(o), g = r / Math.max(l.azimuthSpanRad, l.altitudeSpanRad, 1e-6), _ = Math.sqrt(Math.max(0, c - m) / Math.max(1e-6, d * f * l.azimuthSpanRad * l.altitudeSpanRad)), v = Math.max(1e-6, Math.min(h, g, _)), y = 0, b = 0, x = 0, S = !1;
	for (let e = 0; e < 8 && (b = Ne(v * l.altitudeSpanRad, r), y = Ne(v * l.azimuthSpanRad, r), x = Math.round(j(y, b, d) * f) + m, S = b <= Ce, !(x <= c || S)); e += 1) v = Math.max(1e-6, v * Math.sqrt(c / x) * .96);
	let C = Math.min(b / Math.max(1e-6, l.altitudeSpanRad), y / Math.max(1e-6, l.azimuthSpanRad)), w = x > c, T = C >= h * .995 ? "screen-fit" : S && w ? "budget-minimum" : _ <= g ? "budget-scaled" : "hardware-clamped";
	return {
		budgetBytes: c,
		budgetRatio: x / c,
		bytes: x,
		coverage: l.config,
		coverageFraction: l.fraction,
		coverageUvMin: l.uvMin,
		coverageUvSize: l.uvSize,
		devicePixelRatio: o.devicePixelRatio ?? 1,
		hdr: n,
		height: b,
		idealHeight: Math.round(h * Math.PI),
		idealWidth: Math.round(h * Math.PI * 2),
		maxTextureSize: r,
		mipmapped: i,
		quality: s,
		qualityScale: Math.min(1, C / Math.max(1e-6, h)),
		reason: T,
		remainderHeight: p,
		texelsPerDegree: C * Math.PI / 180,
		width: y,
		wrapsHorizontally: l.wrapsHorizontally
	};
}
function Fe(e) {
	return g(JSON.stringify({
		coverage: e.coverage,
		hdr: e.hdr,
		height: e.height,
		maxTextureSize: e.maxTextureSize,
		mipmapped: e.mipmapped,
		remainderHeight: e.remainderHeight,
		width: e.width
	}));
}
var Ie = 1.25;
function Le(e, t) {
	return !e || e.hdr !== t.hdr || e.mipmapped !== t.mipmapped || !Re(e.coverage, t.coverage) ? !0 : t.height > e.height * Ie || t.height < e.height / Ie;
}
function Re(e, t) {
	return e.altitudeCenterDeg === t.altitudeCenterDeg && e.altitudeSpanDeg === t.altitudeSpanDeg && e.azimuthCenterDeg === t.azimuthCenterDeg && e.azimuthSpanDeg === t.azimuthSpanDeg;
}
//#endregion
//#region src/starfield-static.ts
var M = Math.PI * 2, ze = 8, Be = 1e3, N = 2, Ve = 128, He = 64, P = 4, Ue = 8, We = 12, Ge = 2048 * 1024 * 1024, Ke = 512 * 1024 * 1024, qe = 128 * 1024 * 1024, Je = 8, Ye = 1.75, Xe = 3.25, F = 1, Ze = 1.5, I = 8, Qe = 2048, $e = 5, et = 12, tt = .35, nt = .25, rt = [
	1,
	2,
	4,
	8,
	16
], it = 1024, at = 8192, ot = "medium", st = {
	high: { budgetBytes: Ge },
	low: { budgetBytes: qe },
	medium: { budgetBytes: Ke }
}, L = {
	uBright: 2,
	uBrightVar: .85,
	uColorVar: 1,
	uDensity: 325,
	uGlareSize: 4.6,
	uGlareStr: .8,
	uGlareVar: .7,
	uLargeStarRarity: .97,
	uSeed: 1,
	uSizeVar: .7,
	uStarSize: 1.55
}, R = {
	uBaseScale: 10,
	uCloudCore: [
		.025,
		.03,
		.07
	],
	uCloudHighlight: [
		.3,
		.36,
		.72
	],
	uCloudShadow: [
		.004,
		.006,
		.018
	],
	uColorWarpAmp: .045,
	uColorWarpFreq: 2.2,
	uContrast: 3,
	uCoverage: .15,
	uDensity: 2,
	uLightFocus: 1.55,
	uLightIntensity: .25,
	uLightLining: 1,
	uNebulaExposure: .1,
	uNebulaStrength: 7.4,
	uOctaves: 8,
	uOpacity: .21,
	uSeed: 2.4,
	uSoftness: .596
}, ct = [
	{
		dir: [
			.26,
			.18,
			.95
		],
		color: [
			.14,
			.19,
			.46
		]
	},
	{
		dir: [
			-.72,
			.34,
			.6
		],
		color: [
			.18,
			.08,
			.22
		]
	},
	{
		dir: [
			.62,
			-.46,
			-.64
		],
		color: [
			.05,
			.12,
			.28
		]
	},
	{
		dir: [
			-.18,
			-.82,
			-.54
		],
		color: [
			.13,
			.15,
			.2
		]
	}
], z = {
	amplitude: .045,
	anchors: ct.map((e) => ({
		color: ht(e.color),
		...V(e.dir)
	})),
	frequency: 2.2,
	mode: "inverse-distance",
	power: 2
}, lt = A, ut = {
	clip: lt,
	nebula: R,
	nebulaField: z,
	quality: ot,
	stars: L
}, dt = /* @__PURE__ */ new Map();
function ft(e) {
	return e === "high" ? "high" : e === "low" ? "low" : ot;
}
function pt(e) {
	return st[ft(e)];
}
function mt(e, t) {
	return Array.isArray(e) ? [
		o(e[0], t[0], 0, 1),
		o(e[1], t[1], 0, 1),
		o(e[2], t[2], 0, 1)
	] : [...t];
}
function ht(e) {
	return `#${e.map((e) => Math.round(a(e) * 255).toString(16).padStart(2, "0")).join("")}`;
}
function gt(e) {
	let t = e.replace("#", "");
	return /^[0-9a-fA-F]{6}$/.test(t) ? [
		0,
		2,
		4
	].map((e) => Number.parseInt(t.slice(e, e + 2), 16) / 255) : [
		1,
		1,
		1
	];
}
function B(e) {
	let t = Math.hypot(e[0], e[1], e[2]);
	return t <= 1e-5 ? [
		0,
		0,
		1
	] : [
		e[0] / t,
		e[1] / t,
		e[2] / t
	];
}
function _t(e, t) {
	return B(Array.isArray(e) ? [
		o(e[0], t[0]),
		o(e[1], t[1]),
		o(e[2], t[2])
	] : t);
}
function vt(e, t) {
	let n = (e - .5) * M, r = a(t, 0, 1) * Math.PI, i = Math.sin(r);
	return B([
		i * Math.sin(n),
		Math.cos(r),
		i * Math.cos(n)
	]);
}
function yt(e, t) {
	let n = (t % 2 + 2) % 2, r = +(n >= 1), i = e + r * .5, a = r ? 2 - n : n;
	return {
		u: i,
		v: a,
		x: i,
		y: a
	};
}
function V(e) {
	let t = B(e), n = ((Math.atan2(t[0], t[2]) / M + .5) % 1 + 1) % 1, r = Math.acos(a(t[1], -1, 1)) / Math.PI;
	return {
		u: n,
		v: r,
		x: n,
		y: r
	};
}
var bt = me, H = he;
function xt(e, t) {
	return Math.max(1, Math.min(t, xe(e, Ve)));
}
function St({ accumulationBytes: e, patchCount: t, residentBytesPerPixel: n = P, storageHeight: r, storageWidth: i, supersample: a }) {
	let o = j(i, r, n) * t, s = j(i * a, r * a, e);
	return {
		peakBytes: o + s,
		residentBytes: o,
		scratchBytes: s
	};
}
function Ct({ accumulationBytes: e, budgetBytes: t, maxTextureSize: n, patchCount: r, residentBytesPerPixel: i = P, storageHeight: a, storageWidth: o }) {
	let s = Math.max(1, Math.min(Je, Math.floor(n / Math.max(1, o)), Math.floor(n / Math.max(1, a))));
	for (let n = s; n >= 1; --n) {
		let s = St({
			accumulationBytes: e,
			patchCount: r,
			residentBytesPerPixel: i,
			storageHeight: a,
			storageWidth: o,
			supersample: n
		});
		if (s.peakBytes <= t || n === 1) return {
			...s,
			peakBudgetRatio: s.peakBytes / Math.max(1, t),
			supersample: n
		};
	}
	let c = St({
		accumulationBytes: e,
		patchCount: r,
		residentBytesPerPixel: i,
		storageHeight: a,
		storageWidth: o,
		supersample: 1
	});
	return {
		...c,
		peakBudgetRatio: c.peakBytes / Math.max(1, t),
		supersample: 1
	};
}
function wt({ accumulationBytes: e, budgetBytes: t, coverage: n, grid: r, idealVirtualHeight: i, idealVirtualWidth: a, maxQualityScale: o = 1, maxTextureSize: s, residentBytesPerPixel: c = P }) {
	let l = H(n), u = r === 1 ? 0 : He, d = Math.max(1, s - u * 2), f = Math.max(1, s - u * 2), p = Math.max(1, a / r), m = Math.max(1, i / r), h = Math.min(1, Math.max(.001, o), d / p, f / m), g = r * r, _ = Math.max(.001, h), v = null;
	for (let n = 0; n < 18; n += 1) {
		let n = xt(p * _, d), r = xt(m * _, f), i = n + u * 2, a = r + u * 2, o = Ct({
			accumulationBytes: e,
			budgetBytes: t,
			maxTextureSize: s,
			patchCount: g,
			residentBytesPerPixel: c,
			storageHeight: a,
			storageWidth: i
		});
		if (v = {
			allocation: o,
			contentHeight: r,
			contentWidth: n,
			scale: Math.min(n / p, r / m, 1),
			storageHeight: a,
			storageWidth: i
		}, o.peakBytes <= t) break;
		let l = _ * Math.sqrt(t / Math.max(o.peakBytes, 1)) * .96;
		if (Math.abs(l - _) < .001 || n <= Ve || r <= Ve) break;
		_ = Math.max(.001, l);
	}
	if (!v) {
		let n = xt(p * _, d), r = xt(m * _, f), i = n + u * 2, a = r + u * 2;
		v = {
			allocation: Ct({
				accumulationBytes: e,
				budgetBytes: t,
				maxTextureSize: s,
				patchCount: g,
				residentBytesPerPixel: c,
				storageHeight: a,
				storageWidth: i
			}),
			contentHeight: r,
			contentWidth: n,
			scale: _,
			storageHeight: a,
			storageWidth: i
		};
	}
	return {
		coverage: l,
		grid: r,
		guard: u,
		idealPatchHeight: m,
		idealPatchWidth: p,
		patchCount: g,
		...v
	};
}
function Tt(e, t, n) {
	return {
		x: e.coverageUvMin.x + t / e.columns * e.coverageUvSize.x,
		y: e.coverageUvMin.y + n / e.rows * e.coverageUvSize.y
	};
}
function Et(e) {
	return {
		x: e.coverageUvSize.x / e.columns,
		y: e.coverageUvSize.y / e.rows
	};
}
function Dt(e, t, n, r) {
	let i = Tt(e, t, n), a = Et(e), o = Math.min(r, Math.max(1, Math.round(e.contentWidth))), s = Math.min(r, Math.max(1, Math.round(e.contentHeight))), c = Math.min(r, o + e.guard * 2), l = Math.min(r, s + e.guard * 2), u = Math.max(0, (c - o) * .5), d = Math.max(0, (l - s) * .5), f = a.x * (u / o), p = a.y * (d / s), m = e.wrapsHorizontally && e.columns === 1;
	return {
		hasBottomNeighbor: n < e.rows - 1,
		hasLeftNeighbor: e.wrapsHorizontally || t > 0,
		hasRightNeighbor: e.wrapsHorizontally || t < e.columns - 1,
		hasTopNeighbor: n > 0,
		id: `${e.virtualWidth}x${e.virtualHeight}:${t},${n}`,
		innerOffset: {
			x: u / c,
			y: d / l
		},
		innerScale: {
			x: o / c,
			y: s / l
		},
		storageGuard: {
			x: u,
			y: d
		},
		storageSize: {
			height: l,
			width: c
		},
		storageUvMin: {
			x: i.x - f,
			y: i.y - p
		},
		storageUvSize: {
			x: a.x + f * 2,
			y: a.y + p * 2
		},
		uvMin: i,
		uvSize: a,
		wrapS: m ? "repeat" : "clamp",
		wrapT: "clamp",
		x: t,
		y: n
	};
}
function Ot({ accumulationBytes: e = Ue, budgetBytes: t = Ge, clip: n, height: r, maxTextureSize: i = 4096, residentBytesPerPixel: a = We, width: o }) {
	let s = H(n), c = Math.max(1, o * s.uvSize.x), l = Math.max(1, r * s.uvSize.y), u = Math.max(1, o), d = Math.max(1, r), f = (e, t) => rt.find((n) => {
		let r = Math.max(1, i - (n === 1 ? 0 : He) * 2);
		return e / n <= r && t / n <= r;
	}) ?? rt[rt.length - 1], p = wt({
		accumulationBytes: e,
		budgetBytes: t,
		grid: f(u, d),
		idealVirtualHeight: d,
		idealVirtualWidth: u,
		maxTextureSize: i,
		residentBytesPerPixel: a
	}), m = f(c, l), h = wt({
		accumulationBytes: e,
		budgetBytes: t,
		coverage: s.config,
		grid: m,
		idealVirtualHeight: l,
		idealVirtualWidth: c,
		maxQualityScale: s.fraction < .9999 ? p.scale : 1,
		maxTextureSize: i,
		residentBytesPerPixel: a
	}), g = h.allocation.peakBytes > t, _ = {
		budgetBytes: t,
		budgetExceeded: g,
		effectiveVirtualHeight: h.contentHeight * m,
		effectiveVirtualWidth: h.contentWidth * m,
		idealVirtualHeight: l,
		idealVirtualWidth: c,
		peakBytes: h.allocation.peakBytes,
		qualityScale: h.scale,
		residentBytes: h.allocation.residentBytes,
		scratchBytes: h.allocation.scratchBytes
	}, v = {
		allocation: {
			budgetBytes: t,
			budgetExceeded: g,
			peakBudgetRatio: h.allocation.peakBudgetRatio,
			peakBytes: h.allocation.peakBytes,
			residentBytes: h.allocation.residentBytes,
			scratchBytes: h.allocation.scratchBytes
		},
		autoLayout: !0,
		autoLayoutDemand: _,
		autoLayoutReason: g ? "budget-minimum" : h.scale < .995 ? "budget-scaled" : "screen-fit",
		columns: m,
		contentHeight: h.contentHeight,
		contentWidth: h.contentWidth,
		coverage: s.config,
		coverageFraction: s.fraction,
		coverageUvMin: s.uvMin,
		coverageUvSize: s.uvSize,
		demand: _,
		effectiveVirtualHeight: h.contentHeight * m,
		effectiveVirtualWidth: h.contentWidth * m,
		guard: h.guard,
		idealPatchHeight: h.idealPatchHeight,
		idealPatchWidth: h.idealPatchWidth,
		idealVirtualHeight: l,
		idealVirtualWidth: c,
		patchCount: h.patchCount,
		qualityScale: h.scale,
		rows: m,
		storageHeight: h.storageHeight,
		storageWidth: h.storageWidth,
		supersample: h.allocation.supersample,
		targetTexelsPerPixel: 1,
		virtualHeight: h.contentHeight * m,
		virtualWidth: h.contentWidth * m,
		wrapsHorizontally: s.wrapsHorizontally
	}, y = [];
	for (let e = 0; e < m; e += 1) for (let t = 0; t < m; t += 1) y.push(Dt(v, t, e, i));
	return {
		...v,
		descriptors: y
	};
}
function kt(e) {
	return !!(e && typeof e == "object" && "mode" in e && !("blend" in e));
}
function At(e) {
	let t = Array.isArray(e?.anchors) && e.anchors.length ? e.anchors : ct;
	return {
		amplitude: o(e?.warp?.amp, z.amplitude, 0, .6),
		anchors: t.slice(0, ze).map((e, t) => {
			let n = ct[t] ?? ct[0], r = _t(e?.dir, n.dir);
			return {
				color: Array.isArray(e?.color) ? ht(mt(e.color, n.color)) : typeof e?.color == "string" ? e.color : ht(n.color),
				...V(r)
			};
		}),
		frequency: o(e?.warp?.freq, z.frequency, .3, 4),
		mode: e?.blend === "gaussian" ? "gaussian" : "inverse-distance",
		power: o(e?.power, z.power, .4, 6)
	};
}
function jt(e) {
	if (!kt(e)) return At(e);
	let t = Array.isArray(e.anchors) && e.anchors.length ? e.anchors : z.anchors;
	return {
		amplitude: o(e.amplitude, z.amplitude, 0, .6),
		anchors: t.slice(0, ze).map((e, t) => ({
			color: typeof e?.color == "string" ? e.color : z.anchors[t]?.color ?? "#ffffff",
			x: o(e?.x, z.anchors[t]?.x ?? .5, 0, 1),
			y: o(e?.y, z.anchors[t]?.y ?? .5, 0, 1)
		})),
		frequency: o(e.frequency, z.frequency, .3, 4),
		mode: e.mode === "gaussian" ? "gaussian" : "inverse-distance",
		power: o(e.power, z.power, .4, 6)
	};
}
function Mt(e = {}) {
	let t = e.stars ?? L, n = e.nebula ?? R;
	return {
		clip: bt(e.clip),
		nebula: {
			uBaseScale: o(n.uBaseScale, R.uBaseScale, .001, 100),
			uCloudCore: mt(n.uCloudCore, R.uCloudCore),
			uCloudHighlight: mt(n.uCloudHighlight, R.uCloudHighlight),
			uCloudShadow: mt(n.uCloudShadow, R.uCloudShadow),
			uColorWarpAmp: o(n.uColorWarpAmp, R.uColorWarpAmp, 0, 1),
			uColorWarpFreq: o(n.uColorWarpFreq, R.uColorWarpFreq, .001, 20),
			uContrast: o(n.uContrast, R.uContrast, .05, 12),
			uCoverage: o(n.uCoverage, R.uCoverage, .02, .98),
			uDensity: o(n.uDensity, R.uDensity, 0, 10),
			uLightFocus: o(n.uLightFocus, R.uLightFocus, .001, 8),
			uLightIntensity: o(n.uLightIntensity, R.uLightIntensity, 0, 4),
			uLightLining: o(n.uLightLining, R.uLightLining, 0, 4),
			uNebulaExposure: o(n.uNebulaExposure, R.uNebulaExposure, .001, 4),
			uNebulaStrength: o(n.uNebulaStrength, R.uNebulaStrength, 0, 20),
			uOctaves: o(n.uOctaves, R.uOctaves, 1, 8),
			uOpacity: o(n.uOpacity, R.uOpacity, 0, 1),
			uSeed: o(n.uSeed, R.uSeed),
			uSoftness: o(n.uSoftness, R.uSoftness, .001, 2)
		},
		nebulaField: jt(e.nebulaField),
		quality: ft(e.quality),
		stars: {
			uBright: o(t.uBright, L.uBright, 0, 8),
			uBrightVar: o(t.uBrightVar, L.uBrightVar, 0, 1),
			uColorVar: o(t.uColorVar, L.uColorVar, 0, 1),
			uDensity: o(t.uDensity, L.uDensity, 0, 2e3),
			uGlareSize: o(t.uGlareSize, L.uGlareSize, 0, 12),
			uGlareStr: o(t.uGlareStr, L.uGlareStr, 0, 4),
			uGlareVar: o(t.uGlareVar, L.uGlareVar, 0, 1),
			uLargeStarRarity: o(t.uLargeStarRarity, L.uLargeStarRarity, 0, 1),
			uSeed: o(t.uSeed, L.uSeed),
			uSizeVar: o(t.uSizeVar, L.uSizeVar, 0, 1),
			uStarSize: o(t.uStarSize, L.uStarSize, .01, 8)
		}
	};
}
function U(e, t, n) {
	return e + (t - e) * n;
}
function Nt(e, t, n) {
	return [
		U(e[0], t[0], n),
		U(e[1], t[1], n),
		U(e[2], t[2], n)
	];
}
function W(e, t) {
	return [
		e[0] + t[0],
		e[1] + t[1],
		e[2] + t[2]
	];
}
function G(e, t) {
	return [
		e[0] * t,
		e[1] * t,
		e[2] * t
	];
}
function Pt(e, t) {
	return [
		e[0] * t[0],
		e[1] * t[1],
		e[2] * t[2]
	];
}
function K(e, t, n) {
	let r = a((n - e) / Math.max(t - e, 1e-5));
	return r * r * (3 - 2 * r);
}
function Ft(e, t) {
	return e[0] * t[0] + e[1] * t[1] + e[2] * t[2];
}
function It(e) {
	return Math.max(0, 2 * (1 - a(e, -1, 1)));
}
function Lt(e, t) {
	return ((e - t) % 1 + 1.5) % 1 - .5;
}
function Rt(e, t, n) {
	if (t < n.uvMin.y || t > n.uvMin.y + n.uvSize.y) return !1;
	if (n.wrapsHorizontally) return !0;
	let r = n.uvMin.x + n.uvSize.x * .5;
	return Math.abs(Lt(e, r)) <= n.uvSize.x * .5;
}
function zt(e, t, n) {
	if (t >= 1) return [{
		end: n - 1,
		start: 0
	}];
	let r = (e % 1 + 1) % 1, i = r + t;
	return i <= 1 ? [{
		end: Math.min(n - 1, Math.ceil(i * n)),
		start: Math.max(0, Math.floor(r * n))
	}] : [{
		end: n - 1,
		start: Math.max(0, Math.floor(r * n))
	}, {
		end: Math.min(n - 1, Math.ceil((i - 1) * n)),
		start: 0
	}];
}
function Bt(e, t) {
	let n = H(t), r = V(e);
	return Rt(r.u, r.v, n);
}
function Vt(e) {
	return (Math.floor(e * 1000003) ^ 2654435769) >>> 0;
}
function Ht(e) {
	let t = e >>> 0;
	return t = Math.imul(t ^ t >>> 16, 2146121005), t = Math.imul(t ^ t >>> 15, 2221713035), (t ^ t >>> 16) >>> 0;
}
function q(e, t, n, r) {
	let i = Math.imul(t + 2654435769 >>> 0, 2246822507), a = Math.imul(n + 3266489909 >>> 0, 668265263), o = Math.imul(r + 374761393 >>> 0, 2654435761);
	return Ht((e ^ i ^ a ^ o) >>> 0) / 4294967296;
}
function Ut(e, t) {
	return (e % t + t) % t;
}
function J(e) {
	return (1 - Math.cos(a(e, 0, 1) * Math.PI)) * .5;
}
function Wt(e) {
	let t = Math.max(1, Math.round(e.uDensity)), n = a(t / Be, 0, 1);
	return {
		activationThreshold: n * n,
		columns: Be,
		density: t,
		densityScale: n,
		rows: Be,
		seed: Vt(e.uSeed)
	};
}
function Gt(e, t = 1, n = 0) {
	return a(e, 0, 1) ** $e * (1 + (a(t, 0, 1) ** et - 1) * a(n, 0, 1));
}
function Kt(e, t, n, r, i) {
	let o = Gt(e, t, n), s = r + (Math.max(r, o) - r) * tt, c = i + (Math.max(i, o) - i) * nt, l = s ** 3, u = c ** 8, d = a(o * .3 + l * .55 + u * .15, 0, 1);
	return d >= .78 || l > .85 && (o > .65 || u > .35) ? 3 : d >= .52 || l > .62 || u > .65 && o > .45 ? 2 : d < .16 && o < .35 && l < .08 && u < .08 ? 0 : 1;
}
function qt(e, t, n, r = 0) {
	if (n < 0 || n >= e.rows) return null;
	let i = Ut(t, e.columns);
	if (q(e.seed, i, n, 0) >= e.activationThreshold) return null;
	let o = (i + q(e.seed, i, n, 1)) / e.columns, s = 1 - (n + q(e.seed, i, n, 2)) / e.rows * 2, c = (o - .5) * M, l = Math.sqrt(Math.max(0, 1 - s * s)), u = q(e.seed, i, n, 3), d = q(e.seed, i, n, 4), f = q(e.seed, i, n, 5), p = q(e.seed, i, n, 6), m = q(e.seed, i, n, 7);
	return {
		classId: Kt(u, m, r, d, f),
		column: i,
		rBright: d,
		rColor: p,
		rGlare: f,
		rSize: u,
		rSizeGate: m,
		row: n,
		u: o,
		v: Math.acos(a(s, -1, 1)) / Math.PI,
		x: l * Math.sin(c),
		y: s,
		z: l * Math.cos(c)
	};
}
function Jt(e, t, n, r) {
	if (t - e >= 1) return !0;
	let i = n / r, a = (n + 1) / r;
	for (let n = -1; n <= 1; n += 1) if (a + n >= e && i + n <= t) return !0;
	return !1;
}
function Yt(e, t) {
	let n = Math.PI / Math.max(1, t), r = Math.PI / Qe, i = Math.max(e.uStarSize * r, Ye * Math.max(n, r)), a = Math.max((e.uStarSize + e.uGlareSize) * r, Xe * Math.max(n, r));
	return Math.max(i * .45, a * .36, n, r) * I;
}
function Xt({ height: e, includeSeamCopies: t, rawVMax: n, rawVMin: r, seamCopies: i, stars: o, uMax: s, uMin: c, wrapsHorizontally: l }) {
	let u = Wt(o), d = Yt(o, e) / Math.PI, f = a(r, 0, 1), p = a(n, 0, 1), m = J(f), h = J(p), g = Math.max(0, Math.floor(m * u.rows) - N), _ = Math.min(u.rows - 1, Math.floor(h * u.rows) + N), v = r <= d || n >= 1 - d, y = a(o.uLargeStarRarity, 0, 1), b = JSON.stringify({
		activationThreshold: u.activationThreshold,
		height: e,
		includeSeamCopies: t,
		largeStarRarity: y,
		poleWideQuery: v,
		rawVMax: n,
		rawVMin: r,
		seamCopies: i,
		seed: u.seed,
		uMax: s,
		uMin: c,
		vMax: p,
		vMin: f,
		wrapsHorizontally: l
	}), x = dt.get(b);
	if (x) return x.map((e) => ({ ...e }));
	let S = [];
	for (let e = g; e <= _; e += 1) for (let n = 0; n < u.columns; n += 1) {
		if (!v && !l && !Jt(c, s, n, u.columns)) continue;
		let r = qt(u, n, e, y);
		if (r) {
			if (!t) {
				S.push(r);
				continue;
			}
			for (let e = -1; e <= 1; e += 1) {
				let t = r.u + e;
				(i === "all" || l || t >= c && t <= s) && S.push({
					...r,
					u: t
				});
			}
		}
	}
	return dt.set(b, S.map((e) => ({ ...e }))), S;
}
function Zt(e, t, n, r = {}) {
	let i = Wt(e), o = Yt(e, n), s = o / Math.PI, c = t.uvMin.y - s, l = t.uvMin.y + t.uvSize.y + s, u = a(c, 0, 1), d = a(l, 0, 1), f = c <= s || l >= 1 - s, p = Math.max(Math.min(Math.sin(Math.max(u, .001) * Math.PI), Math.sin(Math.min(d, .999) * Math.PI)), .015), m = f ? 1 : Math.min(1, o / (M * p) + N / i.columns), h = t.wrapsHorizontally ? -m : t.uvMin.x - m, g = t.wrapsHorizontally ? 1 + m : t.uvMin.x + t.uvSize.x + m;
	return Xt({
		height: n,
		includeSeamCopies: r.includeSeamCopies ?? !0,
		rawVMax: l,
		rawVMin: c,
		seamCopies: "filtered",
		stars: e,
		uMax: g,
		uMin: h,
		wrapsHorizontally: t.wrapsHorizontally
	});
}
function Qt(e, t, n, r = {}) {
	let i = Wt(e), o = Yt(e, n), s = o / Math.PI, c = t.storageUvMin.y - s, l = t.storageUvMin.y + t.storageUvSize.y + s, u = a(c, 0, 1), d = a(l, 0, 1), f = c <= s || l >= 1 - s, p = Math.max(Math.min(Math.sin(Math.max(u, .001) * Math.PI), Math.sin(Math.min(d, .999) * Math.PI)), .015), m = f ? 1 : Math.min(1, o / (M * p) + N / i.columns);
	return Xt({
		height: n,
		includeSeamCopies: r.includeSeamCopies ?? !0,
		rawVMax: l,
		rawVMin: c,
		seamCopies: "all",
		stars: e,
		uMax: t.storageUvMin.x + t.storageUvSize.x + m,
		uMin: t.storageUvMin.x - m,
		wrapsHorizontally: !1
	});
}
function Y(e) {
	return e >>> 0;
}
function X(e, t) {
	let n = Y(e);
	return Y(n << t | n >>> 32 - t);
}
function $t(e, t, n) {
	let r = Y(e), i = Y(t), a = Y(n);
	return a = Y(a ^ i), a = Y(a - X(i, 14)), r = Y(r ^ a), r = Y(r - X(a, 11)), i = Y(i ^ r), i = Y(i - X(r, 25)), a = Y(a ^ i), a = Y(a - X(i, 16)), r = Y(r ^ a), r = Y(r - X(a, 4)), i = Y(i ^ r), i = Y(i - X(r, 14)), a = Y(a ^ i), a = Y(a - X(i, 24)), a;
}
function Z(e, t, n) {
	let r = Y(3735928584);
	return $t(Y(r + Y(e)), Y(r + Y(t)), Y(r + Y(n)));
}
function en(e) {
	return e * e * e * (e * (e * 6 - 15) + 10);
}
function Q(e, t, n, r) {
	let i = e & 15, a = i < 8 ? t : n, o = i < 4 ? n : i === 12 || i === 14 ? t : r;
	return (i & 1 ? -a : a) + (i & 2 ? -o : o);
}
function tn(e, t, n, r, i, a, o, s, c, l, u) {
	let d = 1 - c, f = 1 - l;
	return (1 - u) * (f * (e * d + t * c) + l * (n * d + r * c)) + u * (f * (i * d + a * c) + l * (o * d + s * c));
}
function nn(e) {
	let t = Math.floor(e[0]), n = Math.floor(e[1]), r = Math.floor(e[2]), i = e[0] - t, a = e[1] - n, o = e[2] - r, s = en(i), c = en(a), l = en(o);
	return tn(Q(Z(t, n, r), i, a, o), Q(Z(t + 1, n, r), i - 1, a, o), Q(Z(t, n + 1, r), i, a - 1, o), Q(Z(t + 1, n + 1, r), i - 1, a - 1, o), Q(Z(t, n, r + 1), i, a, o - 1), Q(Z(t + 1, n, r + 1), i - 1, a, o - 1), Q(Z(t, n + 1, r + 1), i, a - 1, o - 1), Q(Z(t + 1, n + 1, r + 1), i - 1, a - 1, o - 1), s, c, l) * .982;
}
function $(e, t, n, r) {
	let i = 0, o = .5, s = 0, c = Math.floor(a(t, 1, 8)), l = Math.max(n, .001), u = a(r, .001, .999), d = [...e];
	for (let e = 0; e < c; e += 1) {
		let e = nn(d) * .5 + .5;
		i += o * e, s += o, d = G(d, l), o *= u;
	}
	return s <= 0 ? 0 : i / s;
}
function rn(e, t, n) {
	return t <= 0 ? e : B([
		e[0] + Math.sin((e[1] * n + .23) * M) * Math.cos((e[2] * n + .41) * M) * t,
		e[1] + Math.cos((e[2] * n + .17) * M) * Math.sin((e[0] * n + .37) * M) * t,
		e[2] + Math.sin((e[0] * n - .31) * M) * Math.cos((e[1] * n + .29) * M) * t
	]);
}
function an(e) {
	let t = jt(e);
	return {
		anchors: t.anchors.map((e) => ({
			color: gt(e.color),
			dir: vt(e.x, e.y)
		})),
		blend: t.mode === "gaussian" ? "gaussian" : "idw",
		power: t.power,
		sigma: .46 / Math.max(t.power, 1e-4),
		warp: {
			amp: t.amplitude,
			freq: t.frequency
		}
	};
}
function on(e, t, n) {
	return 1 - K(e, t, n);
}
function sn(e, t) {
	let n = an(t), r = rn(e, n.warp.amp, n.warp.freq), i = [
		0,
		0,
		0
	], o = 0;
	return n.anchors.forEach((e) => {
		let t = 1 - a(Ft(r, e.dir), -1, 1), s = n.blend === "gaussian" ? Math.exp(-(t * t) / Math.max(2 * n.sigma * n.sigma, 1e-4)) : 1 / (t + 1e-4) ** Math.max(n.power, 1e-4);
		i = W(i, G(e.color, s)), o += s;
	}), o <= 0 ? [
		0,
		0,
		0
	] : G(i, 1 / o);
}
function cn(e, t) {
	let n = t.nebula, r = a(n.uOctaves, 1, 8), i = W(G(e, Math.max(n.uColorWarpFreq, .001)), [
		n.uSeed,
		n.uSeed * .37,
		n.uSeed * -.21
	]), o = sn(B(W(e, G([
		$(i, r, 2.02, .52) * 2 - 1,
		$(W(i, [
			5.2,
			1.3,
			7.1
		]), r, 2.03, .5) * 2 - 1,
		$(W(i, [
			9.1,
			8.4,
			2.8
		]), r, 2.01, .51) * 2 - 1
	], Math.max(n.uColorWarpAmp, 0)))), t.nebulaField), s = [
		n.uSeed * 13.17,
		n.uSeed * -7.31,
		n.uSeed * 5.19
	], c = W(G(e, Math.max(n.uBaseScale, .001)), s), l = a($(W(c, G([
		$(c, r, 2.02, .5),
		$(W(c, [
			5.2,
			1.3,
			2.8
		]), r, 2.02, .5),
		$(W(c, [
			2.1,
			4.7,
			9.2
		]), r, 2.02, .5)
	], 3)), r, 2.02, .5)), u = a(K(n.uCoverage, n.uCoverage + Math.max(n.uSoftness, .001), l)) ** Math.max(n.uContrast, .05), d = a(Math.max(o[0], o[1], o[2]) * Math.max(n.uLightIntensity, 0)) ** Math.max(n.uLightFocus, .001), f = G(Pt(o, n.uCloudHighlight), Math.max(n.uLightIntensity, 0));
	return W([
		.004,
		.005,
		.011
	], G(G(W(Nt(Nt(n.uCloudShadow, f, d), n.uCloudCore, a(u * .4)), G(o, d * (1 - u) * Math.max(n.uLightLining, 0) * Math.max(n.uLightIntensity, 0))), Math.max(n.uDensity, 0)).map((e) => Math.max(0, e) ** .92), a(u * n.uOpacity) * Math.max(n.uNebulaStrength, 0)));
}
function ln(e) {
	return e < .5 ? Nt([
		1,
		.55,
		.3
	], [
		1,
		.96,
		.92
	], e * 2) : Nt([
		1,
		.96,
		.92
	], [
		.7,
		.8,
		1
	], (e - .5) * 2);
}
function un(e, t, n, r, i) {
	let a = (r * t + n) * 4;
	e[a] += i[0], e[a + 1] += i[1], e[a + 2] += i[2], e[a + 3] = Math.max(e[a + 3], Math.max(i[0], i[1], i[2]));
}
function dn(e) {
	return e < 256 ? 1 : e < 2048 ? 2 : 1;
}
function fn(e, t, n, r, i = r) {
	let a = H(t.clip), o = t.stars;
	if (o.uDensity <= 0 || o.uBright <= 0) return;
	let s = Zt(o, a, i, { includeSeamCopies: !1 }), c = Math.PI / Math.max(1, i), l = Math.PI / Qe, u = Math.PI / Math.max(1, r);
	s.forEach((t) => {
		let i = Gt(t.rSize, t.rSizeGate, o.uLargeStarRarity), s = t.rBright + (Math.max(t.rBright, i) - t.rBright) * tt, d = t.rGlare + (Math.max(t.rGlare, i) - t.rGlare) * nt, f = U(1, U(.1, 1, i), o.uSizeVar), p = o.uStarSize * f * l, m = o.uStarSize * f, h = on(F, Ze, m), g = Ye * Math.max(c, l), _ = Math.max(c, l * .5), v = Math.max(p, U(g, _, h)), y = Math.max(p, l * .1), b = U(1, Math.max(.08, K(0, F, m)), on(F * .75, F, m)), x = Math.max(y * .45, u * .5), S = Math.max(v * .45, u), C = K(Ze, 1.75, m), w = o.uGlareSize * U(1, f, o.uSizeVar) * l, T = Math.max(p + w, Xe * Math.max(c, l)), ee = Math.max(p + w, l * .1), E = Math.max(ee * .36, u * .5), te = Math.max(T * .36, u) * C * +(o.uGlareSize > 0 && o.uGlareStr > 0), ne = Math.max(x, E) * I, D = Math.ceil(Math.max(ne, S * I, te * I) / Math.PI * r), re = t.u * n, O = t.v * r, k = o.uBright * U(1, s ** 3 * 3, o.uBrightVar), ie = o.uGlareStr * U(1, d ** 8, o.uGlareVar), ae = ln(U(.5, t.rColor, o.uColorVar)), oe = Math.floor(re - D), se = Math.ceil(re + D), ce = Math.max(0, Math.floor(O - D)), le = Math.min(r - 1, Math.ceil(O + D)), ue = Math.max(Math.sin(t.v * Math.PI), .015);
		for (let i = ce; i <= le; i += 1) for (let o = oe; o <= se; o += 1) {
			let s = Ut(o, n), c = (s + .5) / n, l = (i + .5) / r;
			if (!Rt(c, l, a)) continue;
			let u = Lt(c, t.u) * M * ue, d = (l - t.v) * Math.PI, f = u * u + d * d, p = (Math.exp(-f / Math.max(x * x * 2, 1e-10)) * b + Math.exp(-f / Math.max(E * E * 2, 1e-10)) * C * ie) * k;
			p <= 1e-6 || un(e, n, s, i, G(ae, p));
		}
	});
}
function pn(e, t, n, r) {
	if (r <= 1) return e;
	let i = Math.max(1, Math.floor(t / r)), a = Math.max(1, Math.floor(n / r)), o = new Float32Array(i * a * 4), s = r * r;
	for (let n = 0; n < a; n += 1) for (let a = 0; a < i; a += 1) {
		let c = (n * i + a) * 4;
		for (let i = 0; i < r; i += 1) for (let s = 0; s < r; s += 1) {
			let l = ((n * r + i) * t + a * r + s) * 4;
			o[c] += e[l], o[c + 1] += e[l + 1], o[c + 2] += e[l + 2], o[c + 3] += e[l + 3];
		}
		o[c] /= s, o[c + 1] /= s, o[c + 2] /= s, o[c + 3] /= s;
	}
	return o;
}
function mn(e, t, n) {
	if (t.uDensity <= 0 || t.uBright <= 0) return [
		0,
		0,
		0
	];
	let r = V(e), i = Wt(t), o = Yt(t, n), s = o / Math.PI, c = a(r.v - s, 0, 1), l = a(r.v + s, 0, 1), u = J(c), d = J(l), f = Math.max(0, Math.floor(u * i.rows) - N), p = Math.min(i.rows - 1, Math.floor(d * i.rows) + N), m = Math.max(Math.sin(a(r.v, .001, .999) * Math.PI), .015), h = Math.min(1, o / (M * m) + N / i.columns), g = Math.floor((r.u - h) * i.columns) - N, _ = Math.ceil((r.u + h) * i.columns) + N, v = Math.PI / Math.max(1, n), y = Math.PI / Qe, b = [
		0,
		0,
		0
	];
	for (let n = f; n <= p; n += 1) for (let r = g; r <= _; r += 1) {
		let a = qt(i, r, n, t.uLargeStarRarity);
		if (!a) continue;
		let o = Gt(a.rSize, a.rSizeGate, t.uLargeStarRarity), s = a.rBright + (Math.max(a.rBright, o) - a.rBright) * tt, c = a.rGlare + (Math.max(a.rGlare, o) - a.rGlare) * nt, l = U(1, U(.1, 1, o), t.uSizeVar), u = t.uStarSize * l * y, d = t.uStarSize * l, f = Math.max(u, y * .1), p = Math.max(f * .45, v * .5), m = U(1, Math.max(.08, K(0, F, d)), on(F * .75, F, d)), h = K(Ze, 1.75, d), g = t.uGlareSize * U(1, l, t.uSizeVar) * y, _ = Math.max(u + g, y * .1), x = Math.max(_ * .36, v * .5), S = It(e[0] * a.x + e[1] * a.y + e[2] * a.z), C = Math.exp(-S / Math.max(p * p * 2, 1e-10)) * m, w = t.uGlareStr * U(1, c ** 8, t.uGlareVar), T = Math.exp(-S / Math.max(x * x * 2, 1e-10)) * h * w, ee = t.uBright * U(1, s ** 3 * 3, t.uBrightVar), E = (C + T) * ee;
		E <= 1e-6 || (b = W(b, G(ln(U(.5, a.rColor, t.uColorVar)), E)));
	}
	return b;
}
function hn(e, t, n = Math.floor(at / 2)) {
	let r = Mt(t);
	if (!Bt(e, r.clip)) return [
		0,
		0,
		0,
		0
	];
	let i = yn(cn(e, r), mn(e, r.stars, n), r.nebula.uNebulaExposure);
	return [
		i[0],
		i[1],
		i[2],
		1
	];
}
function gn(e, t, n = {}) {
	return hn(e, t, n.sampleHeight);
}
function _n(e, t, n, r = {}) {
	let i = Mt(e), a = pt(i.quality), o = Math.max(1, Math.floor(r.budgetBytes ?? a.budgetBytes)), s = Math.max(1, Math.floor(r.maxTextureSize ?? 8192)), c = Ot({
		accumulationBytes: r.accumulationBytes,
		budgetBytes: o,
		clip: i.clip,
		height: n,
		maxTextureSize: s,
		residentBytesPerPixel: r.residentBytesPerPixel,
		width: t
	});
	return g(JSON.stringify({
		height: n,
		layout: {
			allocation: c.allocation,
			accumulationBytes: r.accumulationBytes ?? Ue,
			columns: c.columns,
			contentHeight: c.contentHeight,
			contentWidth: c.contentWidth,
			coverage: c.coverage,
			guard: c.guard,
			maxTextureSize: s,
			qualityScale: c.qualityScale,
			rows: c.rows,
			residentBytesPerPixel: r.residentBytesPerPixel ?? We,
			storageHeight: c.storageHeight,
			storageWidth: c.storageWidth,
			supersample: c.supersample
		},
		params: r.starsOmitted ? {
			...i,
			stars: null
		} : i,
		viewport: r.viewport ? {
			renderHeight: Math.round(r.viewport.renderHeight),
			verticalFovRadians: Math.round(r.viewport.verticalFovRadians * 1e3) / 1e3
		} : null,
		width: t
	}));
}
function vn(e, t) {
	return e.map((e) => 1 - Math.exp(-Math.max(0, e) * Math.max(t, .001)));
}
function yn(e, t, n) {
	let r = vn(e, n), i = [
		.004,
		.005,
		.011
	], a = vn(i, 1), o = vn(W(i, t), 1);
	return W(r, [
		Math.max(o[0] - a[0], 0),
		Math.max(o[1] - a[1], 0),
		Math.max(o[2] - a[2], 0)
	]);
}
function bn(e, t, n, r, i, a, o, s) {
	for (let c = 0; c < o; c += 1) {
		let l = (c + .5) / o * n - .5, d = Math.floor(l), f = Math.max(0, d), p = Math.min(n - 1, d + 1), m = l - d, h = f * t * 4, g = p * t * 4;
		for (let n = 0; n < a; n += 1) {
			let o = (c * a + n) * 4, l = (n + .5) / a * t - .5, d = Math.floor(l), f = d + 1, p = l - d, _ = Ut(d, t) * 4, v = Ut(f, t) * 4, y = h + _, b = h + v, x = g + _, S = g + v, C = U(U(e[y], e[b], p), U(e[x], e[S], p), m), w = U(U(e[y + 1], e[b + 1], p), U(e[x + 1], e[S + 1], p), m), T = U(U(e[y + 2], e[b + 2], p), U(e[x + 2], e[S + 2], p), m), ee = U(U(e[y + 3], e[b + 3], p), U(e[x + 3], e[S + 3], p), m), E = Math.max(r[o], r[o + 1], r[o + 2]);
			if (ee <= 0 && E <= 0) {
				i[o] = 0, i[o + 1] = 0, i[o + 2] = 0, i[o + 3] = 0;
				continue;
			}
			let [te, ne, D] = u(yn([
				C,
				w,
				T
			], [
				r[o],
				r[o + 1],
				r[o + 2]
			], s.nebula.uNebulaExposure));
			i[o] = te, i[o + 1] = ne, i[o + 2] = D, i[o + 3] = 255;
		}
	}
}
function xn(e, t = at, n = Math.floor(t / 2)) {
	let r = Mt(e), i = pt(r.quality), a = Math.min(t, it), o = Math.max(1, Math.floor(a / 2)), s = Ot({
		budgetBytes: i.budgetBytes,
		clip: r.clip,
		height: o,
		maxTextureSize: at,
		residentBytesPerPixel: P,
		width: a
	}), c = new Float32Array(a * o * 4), l = new Uint8ClampedArray(t * n * 4), u = H(r.clip), d = dn(t), f = t * d, p = n * d, m = new Float32Array(f * p * 4);
	return s.descriptors.forEach((e) => {
		let t = zt(e.uvMin.x, e.uvSize.x, a), n = Math.max(0, Math.floor(e.uvMin.y * o)), i = Math.min(o - 1, Math.ceil((e.uvMin.y + e.uvSize.y) * o));
		for (let e = n; e <= i; e += 1) {
			let n = (e + .5) / o;
			t.forEach(({ end: t, start: i }) => {
				for (let o = i; o <= t; o += 1) {
					let t = (o + .5) / a;
					if (!Rt(t, n, u)) continue;
					let i = cn(vt(t, n), r), s = (e * a + o) * 4;
					c[s] = i[0], c[s + 1] = i[1], c[s + 2] = i[2], c[s + 3] = 1;
				}
			});
		}
	}), fn(m, r, f, p, n), bn(c, a, o, pn(m, f, p, d), l, t, n, r), {
		data: l,
		height: n,
		width: t
	};
}
//#endregion
//#region src/baking/starfield-bake-registry.ts
var Sn = null;
function Cn(e) {
	Sn = e;
}
function wn(e) {
	return Sn ? Sn(e) : null;
}
//#endregion
export { w as $, Pe as A, A as B, yt as C, i as Ct, Oe as D, an as E, ke as F, he as G, fe as H, Le as I, se as J, _e as K, ve as L, j as M, Ae as N, De as O, Me as P, re as Q, ye as R, vt as S, r as St, Bt as T, ge as U, pe as V, me as W, k as X, ne as Y, D as Z, H as _, c as _t, z as a, ue as at, J as b, s as bt, L as c, S as ct, xn as d, oe as dt, ce as et, Zt as f, f as ft, pt as g, g as gt, Ot as h, h as ht, R as i, x as it, Fe as j, xe as k, at as l, T as lt, _n as m, p as mt, Cn as n, y as nt, ut as o, le as ot, Qt as p, a as pt, te as q, lt as r, ae as rt, ot as s, E as st, wn as t, O as tt, st as u, C as ut, Mt as v, u as vt, V as w, t as wt, gn as x, n as xt, ft as y, l as yt, be as z };
