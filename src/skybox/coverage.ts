// Sky coverage — which band of the sphere a resource actually occupies.
//
// Authored as four angles (altitude/azimuth center + span) and resolved to an equirect UV rect plus
// the UV-area `fraction`. Starfield uses it to clip stars to a band; the static-sky bake uses it to
// avoid spending texels on sky the camera never sees. Both share this module so the two features
// cannot drift apart, and so the core never has to import the code-split starfield chunk.
//
// Note `fraction` is UV area, NOT solid angle: it is the ratio a texture allocation scales by, which
// is what every caller here wants. It is not a steradian fraction and must not be used as one.

import { numberValue } from "../math";
import type { SkyboxStarfieldClipParams } from "../manifest";

const TWO_PI = Math.PI * 2;

/**
 * The authored coverage band. Named `SkyboxStarfieldClipParams` in the manifest schema for
 * historical reasons — it is the shared shape, not a starfield-only one.
 */
export type SkyboxCoverageParams = SkyboxStarfieldClipParams;

export type SkyboxCoverage = {
  altitudeSpanRad: number;
  azimuthSpanRad: number;
  config: SkyboxCoverageParams;
  /** Equirect UV area covered, in [0,1]. Scales a texture allocation directly. */
  fraction: number;
  uvMin: { x: number; y: number };
  uvSize: { x: number; y: number };
  wrapsHorizontally: boolean;
};

/** Full sphere. */
export const DEFAULT_SKYBOX_COVERAGE: SkyboxCoverageParams = {
  altitudeCenterDeg: 0,
  altitudeSpanDeg: 180,
  azimuthCenterDeg: 0,
  azimuthSpanDeg: 360,
};

/**
 * Ready-made bands. `upper-half` is the common one: with terrain below the horizon, the lower half
 * of the sphere is never visible, so baking it is pure waste.
 */
export const SKYBOX_COVERAGE_PRESETS = [
  {
    coverage: DEFAULT_SKYBOX_COVERAGE,
    id: "full",
    label: "Full sphere",
  },
  {
    coverage: { altitudeCenterDeg: 45, altitudeSpanDeg: 90, azimuthCenterDeg: 0, azimuthSpanDeg: 360 },
    id: "upper-half",
    label: "Upper half",
  },
  {
    coverage: { altitudeCenterDeg: -45, altitudeSpanDeg: 90, azimuthCenterDeg: 0, azimuthSpanDeg: 360 },
    id: "bottom-half",
    label: "Bottom half",
  },
  {
    coverage: { altitudeCenterDeg: 0, altitudeSpanDeg: 180, azimuthCenterDeg: 0, azimuthSpanDeg: 180 },
    id: "front-half",
    label: "Front half",
  },
  {
    coverage: { altitudeCenterDeg: 0, altitudeSpanDeg: 180, azimuthCenterDeg: 180, azimuthSpanDeg: 180 },
    id: "back-half",
    label: "Back half",
  },
] as const satisfies ReadonlyArray<{
  coverage: SkyboxCoverageParams;
  id: string;
  label: string;
}>;

export type SkyboxCoveragePresetId = (typeof SKYBOX_COVERAGE_PRESETS)[number]["id"];

/** Slider bounds for a coverage editor, matching what `normalizeSkyboxClip` will accept. */
export const SKYBOX_COVERAGE_CONTROLS = [
  { label: "Azimuth center", max: 180, min: -180, parameter: "azimuthCenterDeg", step: 1 },
  { label: "Azimuth span", max: 360, min: 1, parameter: "azimuthSpanDeg", step: 1 },
  { label: "Altitude center", max: 90, min: -90, parameter: "altitudeCenterDeg", step: 1 },
  { label: "Altitude span", max: 180, min: 1, parameter: "altitudeSpanDeg", step: 1 },
] as const satisfies ReadonlyArray<{
  label: string;
  max: number;
  min: number;
  parameter: keyof SkyboxCoverageParams;
  step: number;
}>;

export function normalizeSkyboxClip(
  raw: Partial<SkyboxCoverageParams> = {}
): SkyboxCoverageParams {
  const azimuthCenterDeg = Number(raw.azimuthCenterDeg) || 0;
  const azimuthSpanDeg = numberValue(raw.azimuthSpanDeg, DEFAULT_SKYBOX_COVERAGE.azimuthSpanDeg, 1, 360);
  const altitudeSpanDeg = numberValue(raw.altitudeSpanDeg, DEFAULT_SKYBOX_COVERAGE.altitudeSpanDeg, 1, 180);
  // Cross-field clamp: the band can never run off the top or bottom of the sphere, so how far the
  // center may travel depends on how tall the band is.
  const altitudeCenterLimit = Math.max(0, 90 - altitudeSpanDeg * 0.5);
  const altitudeCenterDeg = numberValue(
    raw.altitudeCenterDeg,
    DEFAULT_SKYBOX_COVERAGE.altitudeCenterDeg,
    -altitudeCenterLimit,
    altitudeCenterLimit
  );

  return {
    altitudeCenterDeg,
    altitudeSpanDeg,
    azimuthCenterDeg,
    azimuthSpanDeg,
  };
}

export function normalizeSkyboxCoverage(
  raw?: Partial<SkyboxCoverageParams>
): SkyboxCoverage {
  const config = normalizeSkyboxClip(raw);
  const altitudeMax = config.altitudeCenterDeg + config.altitudeSpanDeg * 0.5;
  const altitudeMin = config.altitudeCenterDeg - config.altitudeSpanDeg * 0.5;
  const wrapsHorizontally = config.azimuthSpanDeg >= 359.999;
  const uMin = wrapsHorizontally
    ? 0
    : 0.5 + (config.azimuthCenterDeg - config.azimuthSpanDeg * 0.5) / 360;
  const uSize = wrapsHorizontally ? 1 : config.azimuthSpanDeg / 360;
  const vMin = (90 - altitudeMax) / 180;
  const vSize = (altitudeMax - altitudeMin) / 180;

  return {
    altitudeSpanRad: vSize * Math.PI,
    azimuthSpanRad: uSize * TWO_PI,
    config,
    fraction: Math.max(0.0001, uSize * vSize),
    uvMin: { x: uMin, y: vMin },
    uvSize: { x: uSize, y: vSize },
    wrapsHorizontally,
  };
}

/** True when the band is the whole sphere (within float slop) — the single-texture fast path. */
export function isFullSkyboxCoverage(coverage: SkyboxCoverage) {
  return coverage.fraction >= 0.9999;
}

/**
 * The coverage rect expressed in the SKYBOX equirect convention.
 *
 * `uvMin`/`uvSize` above are in the STARFIELD source convention, where v = 0 is the zenith
 * (`v = acos(y) / PI`). The skybox equirect used by `directionToEquirectUv` is the other way up:
 * `v = asin(y) / PI + 0.5`, so v = 1 is the zenith. The two are a V flip apart, and mixing them
 * silently bakes and samples the wrong half of the sky — which looks like a uniformly dark dome
 * rather than an obvious error.
 *
 * Starfield keeps using the raw rect; anything on the skybox equirect path must go through here.
 */
export function skyboxEquirectCoverageRect(coverage: SkyboxCoverage) {
  return {
    uvMin: { x: coverage.uvMin.x, y: 1 - (coverage.uvMin.y + coverage.uvSize.y) },
    uvSize: { x: coverage.uvSize.x, y: coverage.uvSize.y },
  };
}
