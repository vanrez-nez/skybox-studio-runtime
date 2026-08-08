import type { SkyboxStaticBakeQuality } from "../manifest";
import { type SkyboxCoverageParams } from "./coverage";
/** Patch/tile alignment used by the starfield layout. */
export declare const TEXTURE_SIZE_ALIGNMENT = 128;
/** Round a requested size up to a texture-friendly multiple, never below the alignment itself. */
export declare function alignTexels(value: number, alignment?: number): number;
/** Bytes an uncompressed, unmipped texture of this size occupies. */
export declare function estimateTextureBytes(width: number, height: number, bytesPerPixel: number): number;
/** Full-sphere fallback texture sampled outside a clipped band. Tiny by design. */
export declare const STATIC_BAKE_REMAINDER_HEIGHT = 32;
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
export declare const STATIC_BAKE_QUALITY_PRESETS: Record<SkyboxStaticBakeQuality, {
    budgetBytes: number;
}>;
export declare const DEFAULT_STATIC_BAKE_QUALITY: SkyboxStaticBakeQuality;
export declare function normalizeStaticBakeQuality(value: unknown): SkyboxStaticBakeQuality;
export declare function getStaticBakeQualityPreset(quality: unknown): {
    budgetBytes: number;
};
/** Which constraint actually bound the solved density. Report the binding one, not the first one. */
export type StaticBakeLayoutReason = 
/** The ideal (one texel per device pixel) density was affordable. */
"screen-fit"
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
    coverageUvMin: {
        x: number;
        y: number;
    };
    coverageUvSize: {
        x: number;
        y: number;
    };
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
/** Full-sphere equirect height that resolves one texel per device pixel at this framing. */
export declare function idealEquirectHeightForViewport(viewport: StaticBakeViewport): number;
export declare function createStaticBakeLayout({ budgetBytes, coverage: coverageParams, hdr, maxTextureSize, mipmapped, quality, viewport, }: {
    budgetBytes?: number;
    coverage?: Partial<SkyboxCoverageParams>;
    hdr?: boolean;
    maxTextureSize?: number;
    mipmapped?: boolean;
    quality?: SkyboxStaticBakeQuality;
    viewport: StaticBakeViewport;
}): StaticBakeLayout;
/**
 * Identity of a solved layout, for cache lookups. Only the solved outputs matter — two viewports
 * that land on the same texture are the same bake.
 */
export declare function createStaticBakeLayoutKey(layout: StaticBakeLayout): string;
/**
 * Whether a newly solved layout is worth re-baking for.
 *
 * The browser can change DPR or canvas size at any moment, and a re-bake costs a visible hitch, so
 * ordinary resize jitter must not trigger one. Alignment already quantizes the result; this band
 * additionally absorbs oscillation when the ideal density sits right on an alignment boundary.
 * Shrinking below the band is deliberately ignored on its own: an oversized texture in a smaller
 * window costs only memory, and mipmaps keep it from shimmering.
 */
export declare function shouldRelayoutStaticBake(current: StaticBakeLayout | null, next: StaticBakeLayout): boolean;
