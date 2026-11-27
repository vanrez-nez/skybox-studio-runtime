import { normalizeImagePlacement } from "../../../image-placement-transform";
import type { SkyboxMoonParams } from "../../../manifest";
import type { LayerLightSourceDescriptor } from "../../registry";
import { DISC_FILL } from "./disc";

/**
 * Disc-integrated lunar phase curve, Allen (1976) / Astronomical Almanac:
 * magnitude drop dm(g) = 0.026·g + 4e-9·g⁴ with g the phase angle in DEGREES;
 * brightness relative to full moon = 10^(-0.4·dm). Full : quarter ≈ 11 : 1 —
 * the observed "full moon is ~10× a quarter moon". The Lambert sphere
 * (photometry.ts lambertSpherePhase) gives only ~3× and is too flat here.
 */
export function moonPhaseBrightness(phaseAngleRadians: number): number {
  const g = Math.min(Math.max(phaseAngleRadians, 0), Math.PI) * (180 / Math.PI);
  return 10 ** (-0.4 * (0.026 * g + 4e-9 * g ** 4));
}

/**
 * Phase angle from the manifest phase parameter: 0.5 = full (g = 0),
 * 0/1 = new (g = π). `sunTilt` is deliberately excluded — it is a terminator
 * aesthetics control, and folding it in would break the scale = 1
 * normalization at the default configuration (sunTilt 0.12 → g ≈ 6.8°).
 */
export function moonPhaseAngle(phase: number): number {
  return Math.min(Math.abs(phase - 0.5) * 2 * Math.PI, Math.PI);
}

/**
 * Dynamic lighting: the sun direction in the moon sprite's frame, derived
 * from the actual geometry between the moon and its linked light layer.
 * Frame axes are the placement tangents with +z toward the viewer, matching
 * the baker's view frame (V = (0, 0, 1)) — a moon transiting in front of its
 * light source gets z ≈ -1 and shows its night side; a moon opposite the
 * source gets z ≈ +1 and is full. Null when the moon is not linked.
 */
export function deriveMoonFrameLight(
  params: SkyboxMoonParams,
): [number, number, number] | null {
  const lightDirection = params.resolvedLightDirection;

  if (!params.lightLayerId || !lightDirection) {
    return null;
  }

  const placement = normalizeImagePlacement(params.placement);
  const center = placement.centerDirection;
  const x =
    lightDirection[0] * placement.tangentX[0] +
    lightDirection[1] * placement.tangentX[1] +
    lightDirection[2] * placement.tangentX[2];
  const y =
    lightDirection[0] * placement.tangentY[0] +
    lightDirection[1] * placement.tangentY[1] +
    lightDirection[2] * placement.tangentY[2];
  const z = -(
    lightDirection[0] * center[0] +
    lightDirection[1] * center[1] +
    lightDirection[2] * center[2]
  );
  const length = Math.hypot(x, y, z);

  if (!(length > 1e-6)) {
    return null;
  }

  return [x / length, y / length, z / length];
}

/**
 * Upper bound of `intensityScale`. The scale is the phase brightness alone, so
 * it never exceeds 1 (full moon); the bound is kept for API compatibility.
 */
export const MOON_LIGHT_INTENSITY_SCALE_MAX = 16;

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
export function computeMoonLightSource(
  params: SkyboxMoonParams,
): LayerLightSourceDescriptor {
  const placement = normalizeImagePlacement(params.placement);
  // With dynamic lighting the photometric phase angle comes from the derived
  // geometry (acos of the frame light's z), not the manual phase slider.
  const frameLight = deriveMoonFrameLight(params);
  const phaseAngle = frameLight
    ? Math.acos(Math.min(Math.max(frameLight[2], -1), 1))
    : moonPhaseAngle(params.phase);
  const raw = moonPhaseBrightness(phaseAngle);

  return {
    direction: [...placement.centerDirection],
    intensityScale: Number.isFinite(raw)
      ? Math.min(Math.max(raw, 0), MOON_LIGHT_INTENSITY_SCALE_MAX)
      : 1,
    // The baked disc is inscribed at DISC_FILL of the sprite; half the minor
    // angular dimension, scaled, is the disc's apparent angular radius.
    angularRadius:
      0.5 * DISC_FILL * Math.min(placement.angularWidth, placement.angularHeight),
    rendersOwnDisc: true,
  };
}
