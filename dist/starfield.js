import { C as e, E as t, R as n, S as r, T as i, _ as a, a as o, b as s, c, d as l, et as u, f as d, g as f, h as p, i as m, l as h, m as g, n as _, o as v, ot as y, p as b, pt as x, r as S, s as C, u as w, v as T, w as E, wt as D, x as O, y as ee } from "./starfield-bake-registry-ByrAGOvS.js";
import * as k from "three";
import { Fn as A, If as te, Loop as j, PI as M, acos as ne, attribute as N, cameraProjectionMatrix as re, cameraViewMatrix as ie, clamp as P, cos as ae, dot as oe, exp as F, float as I, floor as se, int as ce, length as le, max as L, min as ue, mix as R, mod as de, modelWorldMatrix as fe, mx_fractal_noise_float as pe, normalize as me, positionGeometry as he, pow as z, screenSize as ge, screenUV as _e, select as B, sin as ve, smoothstep as V, step as H, texture as ye, uniform as be, uniformArray as xe, uniformTexture as Se, uv as Ce, varyingProperty as U, vec2 as W, vec3 as G, vec4 as K } from "three/tsl";
import { MeshBasicNodeMaterial as we } from "three/webgpu";
//#region src/baking/starfield-gpu-bake.ts
Math.PI * 2;
var Te = 8, q = h / 2, Ee = 1.75, De = 3.25, J = 1, Oe = 1.5, ke = 8, Ae = .1, je = 5, Me = 12, Ne = .35, Pe = .25;
function Fe(e, t) {
	return e && e.renderHeight > 0 && e.verticalFovRadians > 0 ? {
		displayPixelAngle: 2 * Math.tan(e.verticalFovRadians / 2) / e.renderHeight,
		screenPixelScale: 1
	} : {
		displayPixelAngle: Math.PI / q,
		screenPixelScale: t / q
	};
}
var Ie = new Float32Array([
	-1,
	-1,
	0,
	1,
	-1,
	0,
	-1,
	1,
	0,
	1,
	-1,
	0,
	1,
	1,
	0,
	-1,
	1,
	0
]);
function Le(e) {
	let t = e;
	return !!(t && typeof t.render == "function" && typeof t.setRenderTarget == "function" && typeof t.getRenderTarget == "function");
}
function Y(e, t) {
	let n = e[t];
	if (n?.isUniformNode) return n;
	let r = be(Number(n?.value ?? 0));
	return e[t] = r, r;
}
function X(e, t) {
	let n = e[t], r = n?.value instanceof k.Vector2 ? n.value.clone() : new k.Vector2();
	if (n?.isUniformNode) return n;
	let i = be(r);
	return e[t] = i, i;
}
function Re(e, t) {
	let n = e[t], r = n?.value instanceof k.Vector3 ? n.value.clone() : new k.Vector3();
	if (n?.isUniformNode) return n;
	let i = be(r);
	return e[t] = i, i;
}
function ze(e) {
	let t = e.x.sub(.5).mul(M).mul(2), n = e.y.mul(M), r = ve(n);
	return me(G(r.mul(ve(t)), ae(n), r.mul(ae(t))));
}
function Be(e) {
	let t = de(e.y, 2), n = H(1, t);
	return W(e.x.add(n.mul(.5)), R(t, I(2).sub(t), n));
}
function Ve(e) {
	return ze(Be(e));
}
function He(e, t) {
	return M.mul(L(t.y, 1e-6)).div(L(e.y, 1));
}
function Ue(e, t) {
	return L(L(e.negate(), e.sub(t)), 0);
}
function We(e, t, n) {
	let r = e.sub(t), i = r.add(1), a = r.sub(1), o = Ue(r, n), s = Ue(i, n), c = Ue(a, n);
	return B(s.lessThan(o).and(s.lessThanEqual(c)), i, B(c.lessThan(o).and(c.lessThan(s)), a, r));
}
function Ge(e, t, n) {
	return W(We(e.x, t.x, n.x).div(n.x), e.y.sub(t.y).div(n.y));
}
function Ke(e) {
	return H(0, e.x).mul(H(e.x, 1)).mul(H(0, e.y)).mul(H(e.y, 1));
}
function qe(e) {
	let t = G(1, .55, .3), n = G(1, .96, .92), r = G(.7, .8, 1);
	return B(e.lessThan(.5), R(t, n, e.mul(2)), R(n, r, e.sub(.5).mul(2)));
}
function Je(e, t, n) {
	let r = z(P(e, 0, 1), je), i = R(1, z(P(t, 0, 1), Me), n);
	return r.mul(i);
}
function Ye(e, t, n, r) {
	return R(1, R(Ae, 1, Je(e, t, n)), r);
}
function Z(e, t, n, r) {
	let i = P(t, 1, 8), a = L(n, .001), o = P(r, .001, .999), s = G(e).toVar(), c = I(.5).toVar(), l = I(0).toVar(), u = I(0).toVar();
	return j(8, ({ i: e }) => {
		te(I(e).lessThan(i), () => {
			let e = pe(s, ce(1), a, o).mul(.5).add(.5);
			l.addAssign(c.mul(e)), u.addAssign(c), s.mulAssign(a), c.mulAssign(o);
		});
	}), l.div(L(u, 1e-4));
}
function Xe(e, n) {
	let r = t(e.nebulaField), i = Array.from({ length: Te }, (e, t) => {
		let n = r.anchors[t];
		return new k.Vector3(...n?.dir ?? [
			0,
			1,
			0
		]);
	}), a = Array.from({ length: Te }, (e, t) => {
		let n = r.anchors[t];
		return new k.Vector3(...n?.color ?? [
			0,
			0,
			0
		]);
	}), o = e.nebula, s = {
		uAnchorCount: { value: Math.min(r.anchors.length, Te) },
		uBaseScale: { value: o.uBaseScale },
		uBlend: { value: +(r.blend === "gaussian") },
		uCloudCore: { value: new k.Vector3(...o.uCloudCore) },
		uCloudHighlight: { value: new k.Vector3(...o.uCloudHighlight) },
		uCloudShadow: { value: new k.Vector3(...o.uCloudShadow) },
		uColorWarpAmp: { value: o.uColorWarpAmp },
		uColorWarpFreq: { value: o.uColorWarpFreq },
		uContrast: { value: o.uContrast },
		uCoverage: { value: o.uCoverage },
		uDensity: { value: o.uDensity },
		uLightFocus: { value: o.uLightFocus },
		uLightIntensity: { value: o.uLightIntensity },
		uLightLining: { value: o.uLightLining },
		uNebulaExposure: { value: o.uNebulaExposure },
		uNebulaStrength: { value: o.uNebulaStrength },
		uOctaves: { value: o.uOctaves },
		uOpacity: { value: o.uOpacity },
		uPower: { value: r.power },
		uSeed: { value: o.uSeed },
		uSigma: { value: r.sigma },
		uSoftness: { value: o.uSoftness },
		uTileUvMin: { value: new k.Vector2(n.storageUvMin.x, n.storageUvMin.y) },
		uTileUvSize: { value: new k.Vector2(n.storageUvSize.x, n.storageUvSize.y) }
	}, c = X(s, "uTileUvMin"), l = X(s, "uTileUvSize"), u = Y(s, "uAnchorCount"), d = Y(s, "uBlend"), f = Y(s, "uPower"), p = Y(s, "uSigma"), m = Y(s, "uColorWarpAmp"), h = Y(s, "uColorWarpFreq"), g = Y(s, "uSeed"), _ = Y(s, "uCoverage"), v = Y(s, "uDensity"), y = Y(s, "uSoftness"), b = Y(s, "uContrast"), x = Y(s, "uBaseScale"), S = Y(s, "uOctaves"), C = Y(s, "uOpacity"), w = Y(s, "uLightFocus"), T = Y(s, "uLightLining"), E = Y(s, "uLightIntensity");
	Y(s, "uNebulaExposure");
	let D = Y(s, "uNebulaStrength"), O = Re(s, "uCloudShadow"), ee = Re(s, "uCloudHighlight"), M = Re(s, "uCloudCore"), ne = xe(i, "vec3"), N = xe(a, "vec3"), re = new we({
		depthTest: !1,
		depthWrite: !1
	});
	return re.uniforms = s, re.colorNode = A(() => {
		let e = he.xy.mul(.5).add(.5), t = Ve(c.add(e.mul(l))), n = P(S, 1, 8), r = t.mul(L(h, .001)).add(G(g, g.mul(.37), g.mul(-.21))), i = G(Z(r, n, 2.02, .52), Z(r.add(G(5.2, 1.3, 7.1)), n, 2.03, .5), Z(r.add(G(9.1, 8.4, 2.8)), n, 2.01, .51)).mul(2).sub(1), a = me(t.add(i.mul(L(m, 0)))), o = G(0).toVar(), s = I(0).toVar();
		j(Te, ({ i: e }) => {
			te(I(e).lessThan(u), () => {
				let t = me(ne.element(e)), n = N.element(e), r = I(1).sub(oe(a, t)), i = I(1).div(z(r.add(1e-4), L(f, 1e-4))), c = F(r.mul(r).negate().div(L(1e-4, I(2).mul(p).mul(p)))), l = B(d.lessThan(.5), i, c);
				o.addAssign(n.mul(l)), s.addAssign(l);
			});
		}), o.assign(o.div(L(s, 1e-4)));
		let k = G(g.mul(13.17), g.mul(-7.31), g.mul(5.19)), A = t.mul(L(x, .001)).add(k), re = G(Z(A, n, 2.02, .5), Z(A.add(G(5.2, 1.3, 2.8)), n, 2.02, .5), Z(A.add(G(2.1, 4.7, 9.2)), n, 2.02, .5)), ie = P(Z(A.add(re.mul(3)), n, 2.02, .5), 0, 1), ae = z(P(V(_, _.add(L(y, .001)), ie), 0, 1), L(b, .05)), se = z(P(L(L(o.r, o.g), o.b).mul(L(E, 0)), 0, 1), L(w, .001)), ce = z(L(R(R(O, o.mul(ee).mul(L(E, 0)), se), M, P(ae.mul(.4), 0, 1)).add(o.mul(se).mul(ae.oneMinus()).mul(L(T, 0)).mul(L(E, 0))).mul(L(v, 0)), G(0)), G(.92)), le = P(ae.mul(C), 0, 1);
		return K(L(G(.004, .005, .011).add(ce.mul(le).mul(L(D, 0))), G(0)), 1);
	})(), re;
}
function Ze(e, t, n) {
	let r = b(e.stars, t, n, { includeSeamCopies: !0 }), i = [], a = [], o = [], s = [], c = [];
	r.forEach((e) => {
		i.push(e.x, e.y, e.z), a.push(e.u, e.v), o.push(e.rSize, e.rBright, e.rGlare, e.rColor), s.push(e.rSizeGate), c.push(e.classId);
	});
	let l = new k.InstancedBufferGeometry();
	return l.setAttribute("position", new k.BufferAttribute(Ie, 3)), l.setAttribute("iDirection", new k.InstancedBufferAttribute(new Float32Array(i), 3)), l.setAttribute("iUv", new k.InstancedBufferAttribute(new Float32Array(a), 2)), l.setAttribute("iRandoms", new k.InstancedBufferAttribute(new Float32Array(o), 4)), l.setAttribute("iSizeGate", new k.InstancedBufferAttribute(new Float32Array(s), 1)), l.setAttribute("iClass", new k.InstancedBufferAttribute(new Float32Array(c), 1)), l.instanceCount = c.length, l;
}
function Qe(e, t, n = {}) {
	let r = e.stars, i = n.bakeWidth ?? t.storageSize.width, a = n.bakeHeight ?? t.storageSize.height, o = {
		uBakeSize: { value: new k.Vector2(i, a) },
		uBright: { value: r.uBright },
		uBrightVar: { value: r.uBrightVar },
		uColorVar: { value: r.uColorVar },
		uGlareSize: { value: r.uGlareSize },
		uGlareStr: { value: r.uGlareStr },
		uGlareVar: { value: r.uGlareVar },
		uLargeStarRarity: { value: r.uLargeStarRarity },
		uOutputSize: { value: new k.Vector2(t.storageSize.width, t.storageSize.height) },
		uDisplayPixelAngle: { value: n.displayPixelAngle ?? Math.PI / q },
		uScreenPixelScale: { value: n.screenPixelScale ?? 1 },
		uSizeVar: { value: r.uSizeVar },
		uStarSize: { value: r.uStarSize },
		uTileUvMin: { value: new k.Vector2(t.storageUvMin.x, t.storageUvMin.y) },
		uTileUvSize: { value: new k.Vector2(t.storageUvSize.x, t.storageUvSize.y) }
	}, s = X(o, "uBakeSize"), c = X(o, "uTileUvMin"), l = X(o, "uTileUvSize"), u = Y(o, "uDisplayPixelAngle"), d = Y(o, "uScreenPixelScale"), f = Y(o, "uStarSize"), p = Y(o, "uSizeVar"), m = Y(o, "uLargeStarRarity"), h = Y(o, "uBright"), g = Y(o, "uBrightVar"), _ = Y(o, "uGlareSize"), v = Y(o, "uGlareStr"), y = Y(o, "uGlareVar"), b = Y(o, "uColorVar"), x = U("vec2", "vStarBakeUv"), S = U("vec3", "vStarBakeDirection"), C = U("vec4", "vStarBakeRandoms"), w = U("float", "vStarBakeSizeGate"), T = new we({
		blending: k.AdditiveBlending,
		depthTest: !1,
		depthWrite: !1,
		transparent: !0
	});
	return T.uniforms = o, T.vertexNode = A(() => {
		let e = N("iDirection", "vec3"), t = N("iUv", "vec2"), n = N("iRandoms", "vec4"), r = N("iSizeGate", "float"), i = He(s, l), a = Ye(n.x, r, m, p), o = f.mul(a).mul(u), h = V(J, Oe, f.mul(a).mul(d)).oneMinus(), g = L(L(o, R(I(Ee).mul(u), u.mul(.5), h)).mul(.45), u.mul(.5)), y = _.mul(R(1, a, p)).mul(u), b = L(L(g, L(L(o.add(y), I(De).mul(u)).mul(.36), u.mul(.5)).mul(H(1e-6, _)).mul(H(1e-6, v))), i).mul(ke), T = L(ve(t.y.mul(M)), .015), E = W(ue(1.5, b.div(M.mul(2).mul(T))), b.div(M)), D = t.add(he.xy.mul(E)), O = D.sub(c).div(l);
		return x.assign(D), S.assign(e), C.assign(n), w.assign(r), K(O.mul(2).sub(1), 0, 1);
	})(), T.colorNode = A(() => {
		let e = ne(P(oe(Ve(x), me(S)), -1, 1)), t = Je(C.x, w, m), n = Ye(C.x, w, m, p), r = f.mul(n).mul(u), i = f.mul(n).mul(d), a = V(J * .75, J, i).oneMinus(), o = V(Oe, 1.75, i), s = L(r, u.mul(.1)), c = R(1, L(.08, V(0, J, i)), a), l = L(s.mul(.45), u.mul(.5)), T = F(e.mul(e).negate().div(L(l.mul(l).mul(2), 1e-10))).mul(c), E = _.mul(R(1, n, p)).mul(u), D = L(L(r.add(E), u.mul(.1)).mul(.36), u.mul(.5)), O = F(e.mul(e).negate().div(L(D.mul(D).mul(2), 1e-10))).mul(o).mul(H(1e-6, _)).mul(H(1e-6, v)), ee = R(C.y, L(C.y, t), p.mul(Ne)), k = R(C.z, L(C.z, t), p.mul(Pe)), A = v.mul(R(1, z(k, 8), y)), te = h.mul(R(1, z(ee, 3).mul(3), g));
		return K(qe(R(.5, C.w, b)).mul(T.add(O.mul(A))).mul(te), 1);
	})(), T;
}
function $e(e) {
	let t = e.stars;
	return JSON.stringify({
		density: t.uDensity,
		largeStarRarity: t.uLargeStarRarity,
		seed: t.uSeed,
		clip: e.clip
	});
}
function et(e) {
	let t = a(e.clip), n = d(e.stars, t, q, { includeSeamCopies: !1 }), r = [], o = [], s = [];
	n.forEach((t) => {
		i([
			t.x,
			t.y,
			t.z
		], e.clip) && (r.push(t.x, t.y, t.z), o.push(t.rSize, t.rBright, t.rGlare, t.rColor), s.push(t.rSizeGate));
	});
	let c = new k.InstancedBufferGeometry();
	return c.setAttribute("position", new k.BufferAttribute(Ie, 3)), c.setAttribute("iDirection", new k.InstancedBufferAttribute(new Float32Array(r), 3)), c.setAttribute("iRandoms", new k.InstancedBufferAttribute(new Float32Array(o), 4)), c.setAttribute("iSizeGate", new k.InstancedBufferAttribute(new Float32Array(s), 1)), c.instanceCount = s.length, c.boundingSphere = new k.Sphere(new k.Vector3(0, 0, 0), Infinity), c;
}
function tt(e) {
	let t = e.stars;
	return {
		uBright: t.uBright,
		uBrightVar: t.uBrightVar,
		uColorVar: t.uColorVar,
		uGlareSize: t.uGlareSize,
		uGlareStr: t.uGlareStr,
		uGlareVar: t.uGlareVar,
		uLargeStarRarity: t.uLargeStarRarity,
		uSizeVar: t.uSizeVar,
		uStarSize: t.uStarSize
	};
}
function nt(e) {
	let t = tt(e), n = {
		uBright: { value: t.uBright },
		uBrightVar: { value: t.uBrightVar },
		uColorVar: { value: t.uColorVar },
		uGlareSize: { value: t.uGlareSize },
		uGlareStr: { value: t.uGlareStr },
		uGlareVar: { value: t.uGlareVar },
		uCoverageEnabled: { value: 0 },
		uCoverageTexture: { value: dt() },
		uLargeStarRarity: { value: t.uLargeStarRarity },
		uRenderHeight: { value: q },
		uSizeVar: { value: t.uSizeVar },
		uStarSize: { value: t.uStarSize }
	}, r = Y(n, "uCoverageEnabled"), i = Se(dt());
	n.uCoverageTexture = i;
	let a = Y(n, "uStarSize"), o = Y(n, "uSizeVar"), s = Y(n, "uLargeStarRarity"), c = Y(n, "uBright"), l = Y(n, "uBrightVar"), u = Y(n, "uGlareSize"), d = Y(n, "uGlareStr"), f = Y(n, "uGlareVar"), p = Y(n, "uColorVar"), m = Y(n, "uRenderHeight"), h = U("vec2", "vStarGlintLocalPx"), g = U("vec4", "vStarGlintRandoms"), _ = U("float", "vStarGlintSizeGate"), v = new we({
		blendDst: k.OneFactor,
		blendDstAlpha: k.OneFactor,
		blendEquation: k.AddEquation,
		blendEquationAlpha: k.AddEquation,
		blendSrc: k.OneFactor,
		blendSrcAlpha: k.OneFactor,
		blending: k.CustomBlending,
		depthTest: !1,
		depthWrite: !1,
		toneMapped: !1,
		transparent: !0
	});
	return v.uniforms = n, v.vertexNode = A(() => {
		let e = N("iDirection", "vec3"), t = N("iRandoms", "vec4"), n = N("iSizeGate", "float"), r = Ye(t.x, n, s, o), i = a.mul(r), c = V(J, Oe, i).oneMinus(), l = L(L(i, R(I(Ee), I(.5), c)).mul(.45), I(.5)), f = u.mul(R(1, r, o)), p = L(L(l, L(L(i.add(f), I(De)).mul(.36), I(.5)).mul(H(1e-6, u)).mul(H(1e-6, d))), I(.5)).mul(ke), v = he.xy, y = ge, b = fe.mul(K(me(e), 0)).xyz, x = ie.mul(K(b, 0)).xyz, S = re.mul(K(x, 1)), C = K(S.xy, S.w, S.w), w = y.y.div(L(m, 1)), T = K(v.mul(p).mul(w).div(y.mul(.5)).mul(C.w), 0, 0);
		return h.assign(v.mul(p)), g.assign(t), _.assign(n), B(C.w.greaterThan(0), C.add(T), K(2, 2, 2, 1));
	})(), v.colorNode = A(() => {
		let e = le(h), t = Je(g.x, _, s), n = Ye(g.x, _, s, o), m = a.mul(n), v = V(J * .75, J, m).oneMinus(), y = V(Oe, 1.75, m), b = L(m, I(.1)), x = R(1, L(.08, V(0, J, m)), v), S = L(b.mul(.45), I(.5)), C = F(e.mul(e).negate().div(L(S.mul(S).mul(2), 1e-10))).mul(x), w = u.mul(R(1, n, o)), T = L(L(m.add(w), I(.1)).mul(.36), I(.5)), E = F(e.mul(e).negate().div(L(T.mul(T).mul(2), 1e-10))).mul(y).mul(H(1e-6, u)).mul(H(1e-6, d)), D = R(g.y, L(g.y, t), o.mul(Ne)), O = R(g.z, L(g.z, t), o.mul(Pe)), ee = d.mul(R(1, z(O, 8), f)), k = c.mul(R(1, z(D, 3).mul(3), l)), A = qe(R(.5, g.w, p)).mul(C.add(E.mul(ee))).mul(k), te = ye(i, _e).rgb, j = A.mul(R(G(1), te, r));
		return K(j, P(L(L(j.r, j.g), j.b), 0, 1));
	})(), {
		material: v,
		uniforms: n
	};
}
function rt(e) {
	let t = T(e), n = et(t), { material: r, uniforms: i } = nt(t), a = new k.Mesh(n, r);
	return a.name = "Starfield glints", a.frustumCulled = !1, a.renderOrder = 1, {
		object: a,
		setViewport: (e) => {
			i.uRenderHeight.value = e && e.renderHeight > 0 ? e.renderHeight : q;
		},
		setParams: (e) => {
			let t = tt(T(e));
			Object.entries(t).forEach(([e, t]) => {
				i[e].value = t;
			});
		},
		setCoverageTexture: (e) => {
			i.uCoverageTexture.value = e ?? dt(), i.uCoverageEnabled.value = +!!e;
		},
		dispose: () => {
			n.dispose(), r.dispose();
		}
	};
}
function it(e, t, n, r, i, a) {
	let o = {
		uExposure: { value: 1 },
		uSourcePerTarget: { value: a },
		uSourceSize: { value: new k.Vector2(t, n) },
		uSourceTexture: { value: e },
		uTargetSize: { value: new k.Vector2(r, i) }
	}, s = Se(e), c = X(o, "uSourceSize"), l = X(o, "uTargetSize"), u = Y(o, "uSourcePerTarget"), d = Y(o, "uExposure"), f = new we({
		depthTest: !1,
		depthWrite: !1
	});
	return f.uniforms = {
		...o,
		uSourceTexture: s
	}, f.colorNode = A(() => {
		let e = se(Ce().mul(l)), t = se(u.add(.5)), n = K(0).toVar(), r = I(0).toVar();
		j(8, ({ i }) => {
			j(8, ({ i: a }) => {
				te(I(a).lessThan(t).and(I(i).lessThan(t)), () => {
					let t = e.mul(u).add(W(I(a), I(i))).add(.5);
					n.addAssign(ye(s, t.div(c))), r.addAssign(1);
				});
			});
		});
		let i = n.rgb.div(L(r, 1)), a = G(.004, .005, .011), o = G(1).sub(F(a.mul(d).negate())), f = L(G(1).sub(F(a.add(i).mul(d).negate())).sub(o), G(0));
		return K(f, P(L(L(f.r, f.g), f.b), 0, 1));
	})(), f;
}
function at(e, t, n, r) {
	let i = {
		uContentUvMin: { value: new k.Vector2(n.uvMin.x, n.uvMin.y) },
		uContentUvSize: { value: new k.Vector2(n.uvSize.x, n.uvSize.y) },
		uHasBottomNeighbor: { value: +!!n.hasBottomNeighbor },
		uHasLeftNeighbor: { value: +!!n.hasLeftNeighbor },
		uHasRightNeighbor: { value: +!!n.hasRightNeighbor },
		uHasTopNeighbor: { value: +!!n.hasTopNeighbor },
		uNebulaExposure: { value: r.nebula.uNebulaExposure },
		uNebulaTexture: { value: e },
		uStorageUvMin: { value: new k.Vector2(n.storageUvMin.x, n.storageUvMin.y) },
		uStorageUvSize: { value: new k.Vector2(n.storageUvSize.x, n.storageUvSize.y) },
		uStarTexture: { value: t }
	}, a = Se(e), o = Se(t), s = X(i, "uContentUvMin"), c = X(i, "uContentUvSize"), l = X(i, "uStorageUvMin"), u = X(i, "uStorageUvSize"), d = Y(i, "uHasLeftNeighbor"), f = Y(i, "uHasRightNeighbor"), p = Y(i, "uHasTopNeighbor"), m = Y(i, "uHasBottomNeighbor"), h = Y(i, "uNebulaExposure"), g = new we({
		depthTest: !1,
		depthWrite: !1,
		transparent: !0
	}), _ = +(n.uvSize.x >= .999), v = .28;
	return g.blending = k.CustomBlending, g.blendEquation = k.AddEquation, g.blendSrc = k.OneFactor, g.blendDst = k.OneFactor, g.blendEquationAlpha = k.AddEquation, g.blendSrcAlpha = k.OneFactor, g.blendDstAlpha = k.OneMinusSrcAlphaFactor, i.uNebulaTexture = a, i.uStarTexture = o, g.uniforms = i, g.colorNode = A(() => {
		let e = he.xy.mul(.5).add(.5), t = W(e.x, I(1).sub(e.y)), n = L(I(1).sub(V(0, v, t.y)), I(1).sub(V(0, v, I(1).sub(t.y)))).mul(_), r = Ge(t, l, u), i = P(r, 0, 1), g = Ke(r), y = W(We(t.x, s.x, c.x).div(c.x), t.y.sub(s.y).div(c.y)), b = L(u.sub(c).div(c.mul(2)), W(0)), x = L(b, W(1e-6)), S = B(d.greaterThan(.5), V(x.x.negate(), x.x, y.x), 1), C = B(f.greaterThan(.5), I(1).sub(V(I(1).sub(x.x), I(1).add(x.x), y.x)), 1), w = B(b.x.lessThanEqual(0), 1, S.mul(C)), T = B(p.greaterThan(.5), V(x.y.negate(), x.y, y.y), 1), E = B(m.greaterThan(.5), I(1).sub(V(I(1).sub(x.y), I(1).add(x.y), y.y)), 1), D = B(b.y.lessThanEqual(0), 1, T.mul(E)), O = P(w.mul(D).mul(g), 0, 1), ee = ye(a, i).rgb, k = G(0).toVar(), A = I(0).toVar();
		j(32, ({ i: e }) => {
			let n = Ge(W(I(e).add(.5).div(32), t.y), l, u), r = P(n, 0, 1), i = Ke(n);
			k.addAssign(ye(a, r).rgb.mul(i)), A.addAssign(i);
		});
		let te = R(ee, k.div(L(A, 1)), n), M = ye(o, i);
		return K(G(1).sub(F(te.mul(L(h, .001)).negate())).add(M.rgb), 1).mul(O);
	})(), g.name = `Starfield composite ${n.id}`, g;
}
function ot(e) {
	return ct(e).map(({ end: t, offset: n, skyV0: r, skyV1: i, start: a }) => {
		let o = (a + n - e.storageUvMin.x) / e.storageUvSize.x, s = (t + n - e.storageUvMin.x) / e.storageUvSize.x, c = (r - e.storageUvMin.y) / e.storageUvSize.y, l = (i - e.storageUvMin.y) / e.storageUvSize.y, u = a * 2 - 1, d = t * 2 - 1, f = 1 - r * 2, p = 1 - i * 2, m = new k.BufferGeometry();
		return m.setAttribute("position", new k.BufferAttribute(new Float32Array([
			u,
			p,
			0,
			d,
			p,
			0,
			u,
			f,
			0,
			d,
			p,
			0,
			d,
			f,
			0,
			u,
			f,
			0
		]), 3)), m.setAttribute("uv", new k.BufferAttribute(new Float32Array([
			o,
			l,
			s,
			l,
			o,
			c,
			s,
			l,
			s,
			c,
			o,
			c
		]), 2)), m;
	});
}
function st(e, t) {
	if (t >= 1) return [{
		end: 1,
		offset: 0,
		start: 0
	}];
	let n = (e % 1 + 1) % 1, r = n + t;
	return r <= 1 ? [{
		end: r,
		offset: e - n,
		start: n
	}] : [{
		end: 1,
		offset: e - n,
		start: n
	}, {
		end: r - 1,
		offset: e - n + 1,
		start: 0
	}];
}
function ct(e) {
	let t = e.hasLeftNeighbor ? e.storageUvMin.x : e.uvMin.x, n = e.hasRightNeighbor ? e.storageUvMin.x + e.storageUvSize.x : e.uvMin.x + e.uvSize.x, r = e.hasTopNeighbor ? e.storageUvMin.y : e.uvMin.y, i = e.hasBottomNeighbor ? e.storageUvMin.y + e.storageUvSize.y : e.uvMin.y + e.uvSize.y, a = Math.max(0, r), o = Math.min(1, i);
	return o <= a ? [] : st(t, n - t).map((e) => ({
		...e,
		skyV0: a,
		skyV1: o
	}));
}
function Q(e) {
	return e === "repeat" ? k.RepeatWrapping : k.ClampToEdgeWrapping;
}
function $(e, t, n, r = {}) {
	let i = new k.RenderTarget(e, t, {
		depthBuffer: !1,
		format: k.RGBAFormat,
		generateMipmaps: !1,
		magFilter: k.LinearFilter,
		minFilter: k.LinearFilter,
		stencilBuffer: !1,
		type: r.type ?? k.UnsignedByteType,
		wrapS: r.wrapS ?? k.ClampToEdgeWrapping,
		wrapT: r.wrapT ?? k.ClampToEdgeWrapping
	});
	return i.texture.name = n, i.texture.colorSpace = r.colorSpace ?? k.SRGBColorSpace, i.texture.generateMipmaps = !1, i;
}
function lt(e) {
	e.dispose();
}
var ut = null;
function dt() {
	if (!ut) {
		let e = new k.DataTexture(new Uint8Array([
			255,
			255,
			255,
			255
		]), 1, 1, k.RGBAFormat);
		e.needsUpdate = !0, ut = e;
	}
	return ut;
}
var ft = null;
function pt() {
	if (!ft) {
		let e = new k.DataTexture(new Uint8Array([
			0,
			0,
			0,
			255
		]), 1, 1, k.RGBAFormat);
		e.colorSpace = k.SRGBColorSpace, e.needsUpdate = !0, ft = e;
	}
	return ft;
}
function mt(e) {
	return Math.max(1, Math.floor(e ?? 8192));
}
function ht(e, t) {
	return Math.max(1, Math.min(e, t));
}
var gt = 2, _t = class {
	#e = /* @__PURE__ */ new Map();
	#t = [];
	#n = /* @__PURE__ */ new Map();
	#r;
	#i;
	#a = new k.Scene();
	#o = new k.OrthographicCamera(-1, 1, 1, -1, 0, 1);
	#s = new k.PlaneGeometry(2, 2);
	constructor(e) {
		this.#i = e, this.#r = n(e);
	}
	createBakeKey(e, t, n, r) {
		let i = T(e), a = f(i.quality), o = mt(t), s = g(i, o, Math.floor(o / 2), {
			budgetBytes: a.budgetBytes,
			maxTextureSize: this.#r,
			starsOmitted: r?.starsOmitted,
			viewport: n
		});
		return r?.starsOmitted ? `nebula-only:${s}` : s;
	}
	previewWidthFor(e) {
		return Math.max(1, Math.min(h, this.#r));
	}
	bakeTexture(e, t, n, r, i) {
		return this.#l(e, t, n, r, i).texture;
	}
	createGlints(e) {
		return rt(e);
	}
	glintGeometryKey(e) {
		return $e(T(e));
	}
	bakePatchTextures(e, t, n, r) {
		return this.#c(e, t, n, r);
	}
	async bakeImageData(e, t, n, r) {
		let i = this.#l(e, t, n, r), { height: a, width: o } = i.target, s = i.target, c = this.#i.readRenderTargetPixelsAsync ? await this.#i.readRenderTargetPixelsAsync(s, 0, 0, o, a) : null, l = new Uint8Array(o * a * 4);
		if (c) l.set(new Uint8Array(c.buffer, c.byteOffset, c.byteLength));
		else if (this.#i.readRenderTargetPixels) this.#i.readRenderTargetPixels(s, 0, 0, o, a, l);
		else throw Error("GPU Starfield bake readback is not available.");
		return {
			data: new Uint8ClampedArray(l.buffer),
			height: a,
			width: o
		};
	}
	canBake() {
		return Le(this.#i);
	}
	releaseTexture(e) {
		for (let [t, n] of this.#e) if (n.texture === e) {
			for (this.#t = [...this.#t.filter((e) => e !== t), t]; this.#t.length > gt;) {
				let e = this.#t.shift();
				this.#e.get(e)?.target.dispose(), this.#e.delete(e);
			}
			return !0;
		}
		return !1;
	}
	dispose() {
		this.#e.forEach((e) => e.target.dispose()), this.#e.clear(), this.#t = [], this.#n.forEach((e) => {
			e.targets.forEach((e) => e.dispose());
		}), this.#n.clear(), this.#s.dispose();
	}
	#c(e, t, n, r) {
		let i = T(e), a = f(i.quality), o = mt(n), s = Math.floor(o / 2), c = t ?? this.createBakeKey(i, o, r), l = this.#n.get(c);
		if (l) return l;
		let u = p({
			budgetBytes: a.budgetBytes,
			clip: i.clip,
			height: s,
			maxTextureSize: this.#r,
			width: o
		}), d = this.#i.getRenderTarget(), m = this.#i.autoClear, h = Object.assign(new k.Color(), { a: 1 }), g = this.#i.getClearAlpha(), _ = [], v = [];
		this.#i.getClearColor(h), this.#i.autoClear = !0, this.#i.setClearColor(0, 0), u.descriptors.forEach((e) => {
			let t = $(e.storageSize.width, e.storageSize.height, `GPU baked starfield nebula ${e.id}`, {
				colorSpace: k.LinearSRGBColorSpace,
				type: k.HalfFloatType,
				wrapS: Q(e.wrapS),
				wrapT: Q(e.wrapT)
			}), n = $(e.storageSize.width, e.storageSize.height, `GPU baked starfield stars ${e.id}`, {
				colorSpace: k.SRGBColorSpace,
				type: k.UnsignedByteType,
				wrapS: Q(e.wrapS),
				wrapT: Q(e.wrapT)
			});
			this.#u(Xe(i, e), t), this.#d(i, e, n, s, u.supersample, r ?? null), _.push(t, n), v.push({
				descriptor: e,
				nebulaTexture: t.texture,
				starTexture: n.texture
			});
		}), this.#i.setRenderTarget(d), this.#i.autoClear = m, this.#i.setClearColor(h, g);
		let y = {
			key: c,
			patches: v,
			targets: _
		};
		return this.#n.set(c, y), y;
	}
	#l(e, t, n, r, i) {
		let a = T(e), o = f(a.quality), s = mt(n), c = Math.floor(s / 2), l = ht(s, this.#r), u = Math.floor(l / 2), d = i?.starsOmitted ?? !1, m = t ?? this.createBakeKey(a, s, r, i), h = this.#e.get(m);
		if (h && h.target.width === l && h.target.height === u) return this.#t = this.#t.filter((e) => e !== m), h;
		let g = $(l, u, "GPU baked starfield layer", {
			colorSpace: k.SRGBColorSpace,
			type: k.UnsignedByteType,
			wrapS: k.RepeatWrapping,
			wrapT: k.ClampToEdgeWrapping
		}), _ = p({
			budgetBytes: o.budgetBytes,
			clip: a.clip,
			height: c,
			maxTextureSize: this.#r,
			width: s
		}), v = this.#i.getRenderTarget(), y = this.#i.autoClear, b = Object.assign(new k.Color(), { a: 1 }), x = this.#i.getClearAlpha();
		return this.#i.getClearColor(b), this.#i.autoClear = !0, this.#i.setClearColor(0, 0), this.#i.setRenderTarget(g), this.#i.clear(), _.descriptors.forEach((e) => {
			let t = $(e.storageSize.width, e.storageSize.height, `GPU baked starfield nebula ${e.id}`, {
				colorSpace: k.LinearSRGBColorSpace,
				type: k.HalfFloatType,
				wrapS: Q(e.wrapS),
				wrapT: Q(e.wrapT)
			});
			if (this.#u(Xe(a, e), t), d) {
				this.#f(a, e, t.texture, pt(), g), t.dispose();
				return;
			}
			let n = $(e.storageSize.width, e.storageSize.height, `GPU baked starfield stars ${e.id}`, {
				colorSpace: k.SRGBColorSpace,
				type: k.UnsignedByteType,
				wrapS: Q(e.wrapS),
				wrapT: Q(e.wrapT)
			});
			this.#d(a, e, n, c, _.supersample, r ?? null), this.#f(a, e, t.texture, n.texture, g), t.dispose(), n.dispose();
		}), this.#i.setRenderTarget(v), this.#i.autoClear = y, this.#i.setClearColor(b, x), g.texture.userData.starfieldRenderTarget = g, this.#e.get(m)?.target.dispose(), this.#e.set(m, {
			key: m,
			target: g,
			texture: g.texture
		}), this.#t = this.#t.filter((e) => e !== m), {
			key: m,
			target: g,
			texture: g.texture
		};
	}
	#u(e, t) {
		let n = new k.Mesh(this.#s, e);
		n.frustumCulled = !1, this.#a.clear(), this.#a.add(n), this.#i.setRenderTarget(t), this.#i.clear(), this.#i.render(this.#a, this.#o), this.#a.remove(n), lt(e);
	}
	#d(e, t, n, r, i, a) {
		let o = Ze(e, t, r), s = Math.max(1, Math.floor(i)), c = t.storageSize.width * s, l = t.storageSize.height * s, u = c / t.storageSize.width, { displayPixelAngle: d, screenPixelScale: f } = Fe(a, r), p = Qe(e, t, {
			bakeHeight: l,
			bakeWidth: c,
			displayPixelAngle: d,
			screenPixelScale: f
		}), m = new k.Mesh(o, p), h = $(c, l, `GPU baked starfield stars accumulation ${t.id}`, {
			colorSpace: k.LinearSRGBColorSpace,
			type: k.HalfFloatType,
			wrapS: k.ClampToEdgeWrapping
		});
		m.frustumCulled = !1, this.#a.clear(), this.#a.add(m), this.#i.setRenderTarget(h), this.#i.clear(), this.#i.render(this.#a, this.#o), this.#a.remove(m), o.dispose(), lt(p), this.#u(it(h.texture, c, l, t.storageSize.width, t.storageSize.height, u), n), h.dispose();
	}
	#f(e, t, n, r, i) {
		let a = at(n, r, t, e), o = ot(t);
		this.#a.clear(), o.forEach((e) => {
			let t = new k.Mesh(e, a);
			t.frustumCulled = !1, this.#a.add(t);
		});
		let s = this.#i.autoClear;
		try {
			this.#i.autoClear = !1, this.#i.setRenderTarget(i), this.#i.render(this.#a, this.#o);
		} finally {
			this.#i.autoClear = s;
		}
		this.#a.children.forEach((e) => {
			e instanceof k.Mesh && e.geometry.dispose();
		}), this.#a.clear(), lt(a);
	}
};
function vt(e) {
	return Le(e) ? new _t(e) : null;
}
//#endregion
//#region src/starfield.ts
function yt(e, t, n, r = {}) {
	let i = r.starfieldBakes?.get(e);
	if (i) {
		let e = E(t), n = (e.u % 1 + 1) % 1 * i.width - .5, r = x(e.v, 0, 1) * i.height - .5, a = Math.floor(n), o = Math.floor(r), s = a + 1, c = o + 1, l = n - a, d = r - o;
		return u(u(y(i, a, o), y(i, s, o), l), u(y(i, a, c), y(i, s, c), l), d);
	}
	return O(t, n, { sampleHeight: r.sampleHeight });
}
_(vt), D({
	type: "starfield",
	sampleCpu: (e, t, n) => yt(n.layerId, e, t, {
		sampleHeight: n.sampleHeight,
		starfieldBakes: n.starfieldBakes
	})
});
//#endregion
export { S as DEFAULT_STARFIELD_CLIP, m as DEFAULT_STARFIELD_NEBULA, o as DEFAULT_STARFIELD_NEBULA_FIELD, v as DEFAULT_STARFIELD_PARAMS, C as DEFAULT_STARFIELD_QUALITY, c as DEFAULT_STARFIELD_STARS, h as STARFIELD_PREVIEW_BAKE_WIDTH, w as STARFIELD_QUALITY_PRESETS, _t as StarfieldGpuBakeService, l as bakeStarfieldImageData, d as createStarCatalogForCoverage, b as createStarCatalogForDescriptor, g as createStarfieldBakeCacheKey, rt as createStarfieldGlints, vt as createStarfieldGpuBakeService, p as createStarfieldPatchLayout, f as getStarfieldQualityPreset, a as normalizeStarfieldCoverage, T as normalizeStarfieldParams, ee as normalizeStarfieldQuality, s as qFromV, O as sampleStarfieldLayer, r as sourceDirectionFromUv, e as sourceFoldEquirectUv, E as sourceUvFromDirection, i as starfieldClipContainsDirection, t as starfieldFieldGradientToSourceField, $e as starfieldGlintGeometryKey };
