import type { SkyboxMoonParams } from "../../../manifest";
import type { LayerLightSourceDescriptor } from "../../registry";
/**
 * Disc-integrated lunar phase curve, Allen (1976) / Astronomical Almanac:
 * magnitude drop dm(g) = 0.026·g + 4e-9·g⁴ with g the phase angle in DEGREES;
 * brightness relative to full moon = 10^(-0.4·dm). Full : quarter ≈ 11 : 1 —
 * the observed "full moon is ~10× a quarter moon". The Lambert sphere
 * (photometry.ts lambertSpherePhase) gives only ~3× and is too flat here.
 */
export declare function moonPhaseBrightness(phaseAngleRadians: number): number;
/**
 * Phase angle from the manifest phase parameter: 0.5 = full (g = 0),
 * 0/1 = new (g = π). `sunTilt` is deliberately excluded — it is a terminator
 * aesthetics control, and folding it in would break the scale = 1
 * normalization at the default configuration (sunTilt 0.12 → g ≈ 6.8°).
 */
export declare function moonPhaseAngle(phase: number): number;
/**
 * Dynamic lighting: the sun direction in the moon sprite's frame, derived
 * from the actual geometry between the moon and its linked light layer.
 * Frame axes are the placement tangents with +z toward the viewer, matching
 * the baker's view frame (V = (0, 0, 1)) — a moon transiting in front of its
 * light source gets z ≈ -1 and shows its night side; a moon opposite the
 * source gets z ≈ +1 and is full. Null when the moon is not linked.
 */
export declare function deriveMoonFrameLight(params: SkyboxMoonParams): [number, number, number] | null;
/**
 * Upper bound of `intensityScale`. The scale is the phase brightness alone, so
 * it never exceeds 1 (full moon); the bound is kept for API compatibility.
 */
export declare const MOON_LIGHT_INTENSITY_SCALE_MAX = 16;
/**
 * Light-source descriptor for a moon layer. `intensityScale` multiplies the
 * linked Clouds light's user intensity (the slider stays the light's strength)
 * and is the moon's phase brightness alone: 1 at full moon, ~0.1 at a quarter,
 * ~0 at new moon.
 *
 * The sprite's size and exposure deliberately do not scale the light. Both are
 * art direction for the disc — a moon is routinely drawn many times its real
 * 0.5° — and scaling the light by the drawn solid angle made a resized moon
 * light the clouds tens of times weaker or stronger than its slider says.
 * Style is ignored for the same reason.
 */
export declare function computeMoonLightSource(params: SkyboxMoonParams): LayerLightSourceDescriptor;
