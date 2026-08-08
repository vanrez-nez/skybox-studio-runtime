// Texture sizing primitives, plus the static-sky bake budget solver.
//
// Lives in the core so both the starfield patch layout (in the code-split `starfield` chunk) and the
// static-sky bake can use it.

import { hashString } from "../math";
import type { SkyboxStaticBakeQuality } from "../manifest";
import {
  isFullSkyboxCoverage,
  normalizeSkyboxCoverage,
  type SkyboxCoverageParams,
} from "./coverage";
import { DEFAULT_MAX_TEXTURE_SIZE } from "./renderer-capabilities";

/** Patch/tile alignment used by the starfield layout. */
export const TEXTURE_SIZE_ALIGNMENT = 128;

/** Round a requested size up to a texture-friendly multiple, never below the alignment itself. */
export function alignTexels(value: number, alignment = TEXTURE_SIZE_ALIGNMENT) {
  return Math.max(alignment, Math.ceil(Math.max(1, value) / alignment) * alignment);
}

/** Bytes an uncompressed, unmipped texture of this size occupies. */
export function estimateTextureBytes(width: number, height: number, bytesPerPixel: number) {
  return Math.max(0, Math.round(width) * Math.round(height) * bytesPerPixel);
}

// ---------------------------------------------------------------------------------------------
// Static-sky bake budget
// ---------------------------------------------------------------------------------------------

const STATIC_BAKE_ALIGNMENT = 64;
const MIN_STATIC_BAKE_HEIGHT = 128;
const LDR_BYTES_PER_TEXEL = 4;
const HDR_BYTES_PER_TEXEL = 8;
const MIPMAP_OVERHEAD = 4 / 3;
/** Full-sphere fallback texture sampled outside a clipped band. Tiny by design. */
export const STATIC_BAKE_REMAINDER_HEIGHT = 32;

/**
 * Quality tiers are MEMORY BUDGETS, not resolutions. `high` does not mean "the biggest texture the
 * GPU allows" — it means "spend up to this much VRAM buying the sharpest texture this viewport can
 * actually resolve", which on a small canvas is a small texture.
 *
 * Deliberately much smaller than the starfield tiers (128/512/2048 MiB). Those are *peak* budgets
 * covering a 12 bpp resident set plus a transient supersampled accumulation buffer that is freed
 * immediately; a static sky texture is resident for the whole session at 4 bpp with no scratch.
 *
 * - low (32 MiB): a rounding error on any GPU including mobile. Never a memory problem.
 * - medium (128 MiB): pixel-exact for 1080p at DPR 1 with headroom; fine on a 2 GB integrated GPU.
 * - high (512 MiB): the practical ceiling for one resident sky texture on a 4-8 GB discrete GPU;
 *   pixel-exact for 1440p at DPR 1.5. Its 16384-wide full-sphere target is above the common
 *   `maxTextureDimension2D` of 8192 on purpose, so the hardware and budget clamps stay visibly
 *   distinct across real devices.
 */
export const STATIC_BAKE_QUALITY_PRESETS: Record<
  SkyboxStaticBakeQuality,
  { budgetBytes: number }
> = {
  high: { budgetBytes: 512 * 1024 * 1024 },
  low: { budgetBytes: 32 * 1024 * 1024 },
  medium: { budgetBytes: 128 * 1024 * 1024 },
};

export const DEFAULT_STATIC_BAKE_QUALITY: SkyboxStaticBakeQuality = "medium";

export function normalizeStaticBakeQuality(value: unknown): SkyboxStaticBakeQuality {
  if (value === "high") {
    return "high";
  }

  if (value === "low") {
    return "low";
  }

  return DEFAULT_STATIC_BAKE_QUALITY;
}

export function getStaticBakeQualityPreset(quality: unknown) {
  return STATIC_BAKE_QUALITY_PRESETS[normalizeStaticBakeQuality(quality)];
}

/** Which constraint actually bound the solved density. Report the binding one, not the first one. */
export type StaticBakeLayoutReason =
  /** The ideal (one texel per device pixel) density was affordable. */
  | "screen-fit"
  /** The memory budget reduced density. */
  | "budget-scaled"
  /** `maxTextureDimension2D` reduced density, and bound tighter than the budget. */
  | "hardware-clamped"
  /** Even at the minimum size the estimate exceeds the budget. */
  | "budget-minimum";

export type StaticBakeViewport = {
  /** Device pixels per CSS pixel. Defaults to 1. */
  devicePixelRatio?: number;
  /** LOGICAL (CSS) pixels — the same contract as `Skybox.setViewport`. */
  renderHeight: number;
  verticalFovRadians: number;
};

export type StaticBakeLayout = {
  bytes: number;
  budgetBytes: number;
  budgetRatio: number;
  coverage: SkyboxCoverageParams;
  coverageFraction: number;
  coverageUvMin: { x: number; y: number };
  coverageUvSize: { x: number; y: number };
  devicePixelRatio: number;
  hdr: boolean;
  height: number;
  /** Unclamped Nyquist demand, for reporting how far the clamps bit. */
  idealHeight: number;
  idealWidth: number;
  maxTextureSize: number;
  mipmapped: boolean;
  quality: SkyboxStaticBakeQuality;
  /** Achieved density / ideal density, in (0,1]. 1 = one texel per device pixel. */
  qualityScale: number;
  reason: StaticBakeLayoutReason;
  /** Height of the tiny full-sphere fallback texture; 0 when coverage is the full sphere. */
  remainderHeight: number;
  texelsPerDegree: number;
  width: number;
  wrapsHorizontally: boolean;
};

/**
 * Texels per radian needed for one texel per device pixel at this framing. An equirect's V axis
 * spans PI radians, so this is also `idealHeight / PI`.
 */
function idealTexelsPerRadian(viewport: StaticBakeViewport) {
  const pixelRatio =
    Number.isFinite(viewport.devicePixelRatio) && (viewport.devicePixelRatio ?? 0) > 0
      ? (viewport.devicePixelRatio as number)
      : 1;
  const renderHeight = Math.max(1, viewport.renderHeight);
  const fov = Math.max(1e-6, viewport.verticalFovRadians);

  return (renderHeight * pixelRatio) / fov;
}

/** Full-sphere equirect height that resolves one texel per device pixel at this framing. */
export function idealEquirectHeightForViewport(viewport: StaticBakeViewport) {
  return Math.PI * idealTexelsPerRadian(viewport);
}

function clampToAlignedMax(value: number, maxTextureSize: number) {
  const maxAligned = Math.max(
    STATIC_BAKE_ALIGNMENT,
    Math.floor(maxTextureSize / STATIC_BAKE_ALIGNMENT) * STATIC_BAKE_ALIGNMENT
  );

  return Math.min(maxAligned, alignTexels(value, STATIC_BAKE_ALIGNMENT));
}

export function createStaticBakeLayout({
  budgetBytes,
  coverage: coverageParams,
  hdr = false,
  maxTextureSize = DEFAULT_MAX_TEXTURE_SIZE,
  mipmapped = true,
  quality = DEFAULT_STATIC_BAKE_QUALITY,
  viewport,
}: {
  budgetBytes?: number;
  coverage?: Partial<SkyboxCoverageParams>;
  hdr?: boolean;
  maxTextureSize?: number;
  mipmapped?: boolean;
  quality?: SkyboxStaticBakeQuality;
  viewport: StaticBakeViewport;
}): StaticBakeLayout {
  const resolvedQuality = normalizeStaticBakeQuality(quality);
  const resolvedBudget = Math.max(
    1,
    budgetBytes ?? STATIC_BAKE_QUALITY_PRESETS[resolvedQuality].budgetBytes
  );
  const coverage = normalizeSkyboxCoverage(coverageParams);
  const isFullSphere = isFullSkyboxCoverage(coverage);
  const bytesPerTexel = hdr ? HDR_BYTES_PER_TEXEL : LDR_BYTES_PER_TEXEL;
  const overhead = mipmapped ? MIPMAP_OVERHEAD : 1;
  const remainderHeight = isFullSphere ? 0 : STATIC_BAKE_REMAINDER_HEIGHT;
  const remainderBytes = estimateTextureBytes(
    remainderHeight * 2,
    remainderHeight,
    LDR_BYTES_PER_TEXEL
  );

  const dIdeal = idealTexelsPerRadian(viewport);
  // Width binds before height on an equirect (azimuth span >= altitude span for every full-azimuth
  // band), so the hardware ceiling comes from whichever axis is longer.
  const dHardware =
    maxTextureSize / Math.max(coverage.azimuthSpanRad, coverage.altitudeSpanRad, 1e-6);
  // bytes ~ d^2 * azimuthSpan * altitudeSpan * bytesPerTexel * overhead  =>  invert for d.
  const dBudget = Math.sqrt(
    Math.max(0, resolvedBudget - remainderBytes) /
      Math.max(1e-6, bytesPerTexel * overhead * coverage.azimuthSpanRad * coverage.altitudeSpanRad)
  );

  // The ideal density is a CEILING, never a target to exceed: past one texel per device pixel the
  // extra texels are invisible. Clipping coverage therefore either saves memory (when already at
  // the ceiling) or buys density back toward it (when the budget was the binding constraint) —
  // whichever the situation needs. It can never make the sky sharper than the screen can resolve.
  let density = Math.max(1e-6, Math.min(dIdeal, dHardware, dBudget));
  let width = 0;
  let height = 0;
  let bytes = 0;
  let atFloor = false;

  // Alignment rounds up, which can push a just-fitting candidate back over budget; re-solve with
  // the same sqrt-overshoot step the starfield patch layout uses.
  for (let attempt = 0; attempt < 8; attempt += 1) {
    // Both axes are derived from the SAME density and aligned independently. Deriving width from
    // the already-aligned height instead would fold height's rounding error into width, so a
    // half-height band would come out fractionally sharper horizontally than a full-sphere bake at
    // the same density — coverage must not change sharpness at all.
    height = clampToAlignedMax(density * coverage.altitudeSpanRad, maxTextureSize);
    width = clampToAlignedMax(density * coverage.azimuthSpanRad, maxTextureSize);
    bytes = Math.round(estimateTextureBytes(width, height, bytesPerTexel) * overhead) + remainderBytes;
    atFloor = height <= MIN_STATIC_BAKE_HEIGHT;

    if (bytes <= resolvedBudget || atFloor) {
      break;
    }

    density = Math.max(1e-6, density * Math.sqrt(resolvedBudget / bytes) * 0.96);
  }

  // Alignment rounds each axis up independently, so the two axes can imply slightly different
  // densities. Report the smaller — that is the sharpness the sky actually resolves everywhere.
  const achievedDensity = Math.min(
    height / Math.max(1e-6, coverage.altitudeSpanRad),
    width / Math.max(1e-6, coverage.azimuthSpanRad)
  );
  const budgetExceeded = bytes > resolvedBudget;
  const reason: StaticBakeLayoutReason =
    achievedDensity >= dIdeal * 0.995
      ? "screen-fit"
      : atFloor && budgetExceeded
        ? "budget-minimum"
        : dBudget <= dHardware
          ? "budget-scaled"
          : "hardware-clamped";

  return {
    budgetBytes: resolvedBudget,
    budgetRatio: bytes / resolvedBudget,
    bytes,
    coverage: coverage.config,
    coverageFraction: coverage.fraction,
    coverageUvMin: coverage.uvMin,
    coverageUvSize: coverage.uvSize,
    devicePixelRatio: viewport.devicePixelRatio ?? 1,
    hdr,
    height,
    idealHeight: Math.round(dIdeal * Math.PI),
    idealWidth: Math.round(dIdeal * Math.PI * 2),
    maxTextureSize,
    mipmapped,
    quality: resolvedQuality,
    qualityScale: Math.min(1, achievedDensity / Math.max(1e-6, dIdeal)),
    reason,
    remainderHeight,
    texelsPerDegree: (achievedDensity * Math.PI) / 180,
    width,
    wrapsHorizontally: coverage.wrapsHorizontally,
  };
}

/**
 * Identity of a solved layout, for cache lookups. Only the solved outputs matter — two viewports
 * that land on the same texture are the same bake.
 */
export function createStaticBakeLayoutKey(layout: StaticBakeLayout) {
  return hashString(
    JSON.stringify({
      coverage: layout.coverage,
      hdr: layout.hdr,
      height: layout.height,
      maxTextureSize: layout.maxTextureSize,
      mipmapped: layout.mipmapped,
      remainderHeight: layout.remainderHeight,
      width: layout.width,
    })
  );
}

/** Growth/shrink factor a resize must cross before a re-bake is worth its frame hitch. */
const RELAYOUT_HYSTERESIS = 1.25;

/**
 * Whether a newly solved layout is worth re-baking for.
 *
 * The browser can change DPR or canvas size at any moment, and a re-bake costs a visible hitch, so
 * ordinary resize jitter must not trigger one. Alignment already quantizes the result; this band
 * additionally absorbs oscillation when the ideal density sits right on an alignment boundary.
 * Shrinking below the band is deliberately ignored on its own: an oversized texture in a smaller
 * window costs only memory, and mipmaps keep it from shimmering.
 */
export function shouldRelayoutStaticBake(
  current: StaticBakeLayout | null,
  next: StaticBakeLayout
): boolean {
  if (!current) {
    return true;
  }

  // Anything that changes WHAT is baked — the band, or the texel format — always wins, because the
  // existing texture cannot represent it at any size. Note the solved size is deliberately NOT
  // consulted here: it changes on every resize, and letting it force a re-bake would make the
  // hysteresis band below dead code.
  if (
    current.hdr !== next.hdr ||
    current.mipmapped !== next.mipmapped ||
    !sameCoverage(current.coverage, next.coverage)
  ) {
    return true;
  }

  // Same content, so only the viewport moved. Re-bake once the change is big enough to be worth
  // the hitch. A hardware-limit change (which cannot happen without a new renderer) would surface
  // here as a size change and is handled by the same band.
  return (
    next.height > current.height * RELAYOUT_HYSTERESIS ||
    next.height < current.height / RELAYOUT_HYSTERESIS
  );
}

function sameCoverage(a: SkyboxCoverageParams, b: SkyboxCoverageParams) {
  return (
    a.altitudeCenterDeg === b.altitudeCenterDeg &&
    a.altitudeSpanDeg === b.altitudeSpanDeg &&
    a.azimuthCenterDeg === b.azimuthCenterDeg &&
    a.azimuthSpanDeg === b.azimuthSpanDeg
  );
}
