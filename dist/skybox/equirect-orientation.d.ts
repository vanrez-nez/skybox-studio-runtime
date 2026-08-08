import * as THREE from "three";
import type { SkyboxCoverage } from "./coverage";
export declare const directionToEquirectUv: (...params: (number | import("three/webgpu").Node)[] | readonly [import("three/tsl").ProxiedObject<{
    [name: string]: number | import("three/webgpu").Node;
}>]) => import("three/webgpu").Node;
export declare const equirectUvToDirection: (...params: (number | import("three/webgpu").Node)[] | readonly [import("three/tsl").ProxiedObject<{
    [name: string]: number | import("three/webgpu").Node;
}>]) => import("three/webgpu").Node;
/**
 * Bake side: maps the offscreen quad's [0,1] UV onto the coverage rect, then to a direction. With
 * full-sphere coverage (`uvMin = 0`, `uvSize = 1`) this is algebraically identical to sampling the
 * plain equirect, so existing export paths are unaffected.
 *
 * `flipV` pre-flips V. It exists because the EXR exporter flips scanlines unconditionally, and
 * because the bake->sample round trip may or may not need it depending on the backend's render
 * target row order — resolved once by `resolveEquirectOrientation` rather than assumed.
 */
export declare const coverageUvToDirection: (...params: (number | import("three/webgpu").Node)[] | readonly [import("three/tsl").ProxiedObject<{
    [name: string]: number | import("three/webgpu").Node;
}>]) => import("three/webgpu").Node;
/**
 * Display side: view direction -> UV within the coverage rect, plus how far inside the band the
 * fragment is.
 *
 * Returns `vec3(u, v, inside)`. `inside` is 1 well within the band and falls to 0 across
 * `edgeFalloff` (in rect-relative units) at each clipped edge, so a caller can cross-fade to a
 * full-sphere fallback instead of smearing clamped edge texels across the sky. An axis whose
 * `fullAxis` component is 1 covers the whole sphere and is never masked — masking it would darken
 * the azimuth seam or the poles.
 */
export declare const coverageSampleUv: (...params: (number | import("three/webgpu").Node)[] | readonly [import("three/tsl").ProxiedObject<{
    [name: string]: number | import("three/webgpu").Node;
}>]) => import("three/webgpu").Node;
/** Blend width at a clipped band edge, in degrees of sky. */
export declare const COVERAGE_EDGE_FALLOFF_DEG = 2;
/** `edgeFalloff` for `coverageSampleUv`: the blend width expressed relative to the rect. */
export declare function coverageEdgeFalloff(coverage: SkyboxCoverage): THREE.Vector2;
/** 1 on an axis that spans the whole sphere (so it must never be edge-masked), 0 otherwise. */
export declare function coverageFullAxis(coverage: SkyboxCoverage): THREE.Vector2;
/**
 * Measure whether a bake needs its V axis pre-flipped for the display material to sample it right
 * way up.
 *
 * Three's WebGPU and WebGL backends disagree about render-target row order, and reasoning about it
 * from the outside is how the previous attempt at this feature got it wrong. So this measures the
 * real round trip instead: render a V ramp through the SAME quad-UV expression the bake material
 * uses, then sample that target at the UV `directionToEquirectUv` produces for +Y (the zenith) and
 * read back a single pixel. A 1x1 readback has no row-order ambiguity of its own.
 *
 * Cached per renderer — two trivial draws and 4 bytes, once.
 */
export declare function resolveEquirectOrientation(renderer: unknown): Promise<{
    flipV: boolean;
}>;
