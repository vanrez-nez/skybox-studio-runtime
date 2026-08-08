import * as THREE from "three";
import type { SkyboxManifestV2, SkyboxStaticBakeQuality } from "../manifest";
import { type SkyboxCoverageParams } from "./coverage";
import { type StaticBakeLayout, type StaticBakeViewport } from "./texture-budget";
import type { RuntimeMaterial, SupportedRenderer } from "./types";
export type StaticBakeInfo = StaticBakeLayout & {
    /** Wall-clock cost of the bake that produced the current texture. */
    bakeDurationMs: number;
};
/** The slice of `Skybox` the bake needs. Keeping it explicit is what makes this unit-testable. */
export type StaticBakeHost = {
    dispatchStaticBakeEvent: (type: string, detail?: Record<string, unknown>) => void;
    getCloudFieldTextures: () => Map<string, THREE.Texture>;
    getImageTextures: () => Map<string, THREE.Texture>;
    getManifest: () => SkyboxManifestV2;
    getRenderer: () => SupportedRenderer | null;
    getViewport: () => StaticBakeViewport;
    /** Install the static material (and stop every per-frame path). */
    installStaticMaterial: (material: RuntimeMaterial) => void;
    /** Rebuild and install the live composition material. */
    restoreLiveMaterial: () => void;
};
export declare class SkyboxStaticBake {
    #private;
    constructor(host: StaticBakeHost);
    getInfo(): StaticBakeInfo | null;
    isActive(): boolean;
    setQuality(quality: SkyboxStaticBakeQuality): void;
    setCoverage(coverage: SkyboxCoverageParams | null): void;
    setHdr(hdr: boolean | null): void;
    /**
     * Whether static mode is the active render mode. Settings changes are recorded either way, but
     * only trigger a bake while enabled — otherwise `setStaticQuality`/`setStaticCoverage` called
     * from a host's UI while running dynamic would bake and replace the live material behind its back.
     */
    setEnabled(enabled: boolean): void;
    /** Re-bake after a manifest or settings change, coalescing bursts of edits into one bake. */
    invalidate(): void;
    /** Re-solve for a new viewport; re-bake only if the solved texture actually changes enough. */
    resolveViewport(): void;
    schedule(): void;
    solveLayout(): StaticBakeLayout;
    enter(): Promise<void>;
    exit(): void;
    dispose(): void;
    private isStale;
    private disposeActive;
    /**
     * Render the composition into the coverage band. Tone mapping is forced off for the duration:
     * `bakeRenderTarget` renders through the host renderer, so with tone mapping active the sRGB
     * target would store already-tone-mapped values that the main pass then tone-maps AGAIN, visibly
     * crushing the sky. Per-material `toneMapped = false` is a no-op under a WebGPU node pipeline, so
     * this save/restore is the only lever. It brackets a synchronous render, so no main frame can
     * observe the change.
     */
    private renderBake;
    /**
     * A tiny full-sphere bake used only outside a clipped band, so looking past the covered sky shows
     * real (if soft) sky instead of a smear of clamped edge texels. 64x32 is ~8 KB.
     */
    private renderRemainder;
    private withoutToneMapping;
    /**
     * Bake each starfield layer's equirect WITH its stars, through a service instance of our own so
     * the live nebula-only cache is untouched. `viewport: null` is deliberate — it is the same
     * configuration the export bakes use, giving stars a fixed angular (rather than fixed pixel) size,
     * which is the only thing that makes sense in a texture nothing re-renders.
     */
    private bakeStarfieldWithStars;
}
