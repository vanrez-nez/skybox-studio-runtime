import type { SkyboxSunParams } from "../../../manifest";
import type { LayerLightSourceDescriptor } from "../../registry";
/** Trim-friendliness bound, mirroring the moon's light-source clamp. */
export declare const SUN_LIGHT_INTENSITY_SCALE_MAX = 16;
/**
 * Covered-area fraction of the sun disc for an occluder of radius ratio
 * `rho` (= occluder/sun angular radii) whose center sits `s` sun-radii away.
 * Standard circle–circle lens area; continuous across every branch seam.
 * (The complement is the reference implementation's `visibleFraction`.)
 */
export declare function computeSunEclipseCoverage(s: number, rho: number): number;
export type SunEclipseGeometry = {
    /** 1 when a valid occluder is in front of the viewer near the sun; else 0. */
    active: number;
    /** Covered fraction of the sun disc, 0..1 — feeds the light source only. */
    coverage: number;
    /** Occluder center in the sun's gnomonic d-units. */
    occLocalX: number;
    occLocalY: number;
    /** Occluder radius in d-units (same tan-plane as the local frame). */
    occRadiusD: number;
};
/**
 * Occluder placement + coverage, computed once per param push (never per
 * pixel). The renderer needs only the occluder's position/radius in the
 * sun's local frame — everything visual (crescent, aureole concentration,
 * diamond ring, corona reveal) emerges per-pixel from the reference model.
 * Coverage exists solely so `computeSunLightSource` can dim linked clouds.
 */
export declare function computeSunEclipseGeometry(rawParams: SkyboxSunParams): SunEclipseGeometry;
/**
 * Light-source descriptor for a sun layer, expressed in the terms the clouds
 * model consumes: total flux is surface brightness (exp2 exposure) × solid
 * angle (photosphere area, normalized to the default size) × the exposed
 * fraction of the disc (eclipse coverage — light is linear in exposed area).
 * Normalized to 1 at defaults (exposure 0, default radius, no occluder).
 */
export declare function computeSunLightSource(rawParams: SkyboxSunParams): LayerLightSourceDescriptor;
