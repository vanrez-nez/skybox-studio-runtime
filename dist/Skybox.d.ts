import * as THREE from "three";
import "./layer-addons/builtins";
import type { SkyboxGeometryOptions, SkyboxImagePlacement, SkyboxBakeOptions, SkyboxFieldGradientParams, SkyboxGradientParams, SkyboxManifest, SkyboxMoonParams, SkyboxRenderMode, SkyboxResolvedRenderMode, SkyboxSpotParams, SkyboxStarfieldParams, SkyboxStaticBakeQuality } from "./manifest";
import type { StarGlintViewport } from "./baking/starfield-gpu-bake";
import type { ImageTextureMap, LayerCompositionUpdate, RuntimeMaterial, SkyboxEditorImageState, SkyboxEditorLayerState, SupportedRenderer } from "./skybox/types";
import { type StaticBakeInfo } from "./skybox/static-bake";
import type { SkyboxCoverageParams } from "./skybox/coverage";
export declare class Skybox extends THREE.Mesh<THREE.BufferGeometry, RuntimeMaterial> {
    #private;
    constructor();
    fromManifest(manifest: SkyboxManifest): this;
    setGeometry(options: SkyboxGeometryOptions): this;
    setBakeOptions(options: SkyboxBakeOptions): this;
    setRenderer(renderer: SupportedRenderer | null): this;
    /**
     * Switch between the live composition (`"dynamic"`) and a one-shot GPU bake (`"static"`).
     *
     * Entering static kicks off an async bake and swaps the material when it lands; leaving restores
     * the live material and frees the bake. Legacy mode strings still resolve
     * (`auto`/`live-*` -> dynamic, `baked-texture` -> static).
     */
    setRenderMode(mode: SkyboxRenderMode): this;
    getRenderMode(): SkyboxResolvedRenderMode;
    /**
     * Supplies deterministic host time to Dynamic Clouds layers. This is a
     * uniform-only update: it never rebuilds the material or regenerates the
     * baked cloud-field texture. The host remains responsible for rendering.
     */
    setTime(timeSeconds: number): this;
    /**
     * The per-frame entry point. Call this once per rendered frame with elapsed
     * seconds; the host still owns the actual `renderer.render`.
     *
     * In a static render mode this returns before touching anything — that single
     * early-out IS the "nothing per frame" guarantee. Time is still recorded, so
     * switching back to a live mode resumes from the right value rather than
     * snapping.
     */
    update(timeSeconds: number): this;
    /**
     * Whether any enabled layer's appearance depends on host time — i.e. whether
     * the host needs to run an animation loop at all. Registry-driven: each layer
     * type answers for itself via its adapter's `isAnimated`, so this stays
     * correct as layer types are added and hosts stop hand-scanning the manifest.
     *
     * Computed on demand (an O(layers) walk plus a map lookup each) rather than
     * cached, so it can never go stale behind a live `updateLayer` param tweak.
     */
    isAnimated(): boolean;
    setViewport(viewport: StarGlintViewport | null): this;
    setStarGlintViewport(viewport: StarGlintViewport | null): this;
    setImageTexture(layerId: string, texture: THREE.Texture | null): this;
    setImageTextures(textures: ImageTextureMap): this;
    refreshImageTextureBindings(): this;
    private refreshStarfieldTextureBindings;
    otherOverridingSetup(): this;
    load(renderer?: SupportedRenderer): this;
    private applyGeometry;
    private disposeOwnedTexture;
    private disposeStarfieldTextures;
    private disposeMoonTextures;
    private getMoonBakeTarget;
    private syncMoonTextures;
    private scheduleMoonTextureBake;
    private disposeStarfieldGlints;
    private disposeStarfieldGlint;
    private createStarfieldGlintTarget;
    private syncStarfieldGlint;
    private renderStarfieldGlintTargets;
    /**
     * Keep each clouds layer's atmosphere in-scatter LUTs current. Detection
     * runs per frame here, but the actual bake renders are deferred to a task
     * OUTSIDE the frame — a nested `render()` of an offscreen scene inside
     * `onBeforeRender` corrupts the in-flight main pass on WebGPU (the sky
     * then draws with a zeroed uniform buffer), which is why every other bake
     * in this file (starfield, moon) also runs from a timeout. The bake is
     * two 512x256 quads of the same integral the shader would otherwise run
     * per screen pixel, so it costs microseconds; until the first one lands
     * `useAtmosphereLut` stays 0 and the in-graph loop renders exact frames.
     */
    private renderCloudAtmosphereLuts;
    /**
     * The deferred half of `renderCloudAtmosphereLuts`: renders both LUT quads
     * between frames. Tone mapping is forced off for the duration for the same
     * reason as the static bake — the LUT stores linear pre-irradiance values
     * the live shader keeps integrating with, not display values.
     */
    private bakeCloudAtmosphereLut;
    private buildCloudAtmosphereLutMaterials;
    private disposeCloudAtmosphereLut;
    private disposeCloudAtmosphereLuts;
    /**
     * Keep each sun layer's corona LUT on its current seed. Like the atmosphere
     * LUTs, detection runs per frame here and the bake render is deferred to a
     * task outside the frame. The shader reads the LUT only while it is within
     * tolerance of the seed (the per-frame drift always is); after a jump such
     * as a re-roll it evaluates the fields exactly until the bake lands, so a
     * stale corona never reaches the screen.
     */
    private renderSunCoronaLuts;
    /** The deferred half of `renderSunCoronaLuts`: renders the LUT between frames. */
    private bakeSunCoronaLut;
    /** Drops a sun layer's bake and the LUT textures its (now unbound) uniforms own. */
    private disposeSunCoronaLut;
    private disposeSunCoronaLuts;
    /**
     * A new renderer: the live uniforms stay bound, but their LUT contents and
     * the bake materials belong to the old one, so every corona re-bakes.
     */
    private resetSunCoronaLuts;
    private syncStarfieldTextures;
    private releaseStarfieldTexture;
    private scheduleStarfieldTextureBake;
    private replaceMaterial;
    private applyLiveManifestUniformUpdates;
    setEditorPresentationEnabled(enabled: boolean): this;
    setEditorLayerState(state: Partial<SkyboxEditorLayerState>): this;
    setEditorImageState(state: Partial<SkyboxEditorImageState>): this;
    setHoveredImageLayerId(layerId: string | null): this;
    setImageLayerPlacement(layerId: string, placement: SkyboxImagePlacement | null): this;
    updateImageLayerPlacement(layerId: string, placement: SkyboxImagePlacement | null): this;
    updateLayerComposition(layerId: string, composition: LayerCompositionUpdate): this;
    /**
     * Direct-pipeline live update for one layer's params (editor tweaks). Layer-
     * agnostic: delegates the per-type live behavior to the registered adapter's
     * `updateLive`. Never rebuilds the material (no setManifest).
     */
    updateLayer(layerId: string, params: unknown): this;
    updateGradientLayer(layerId: string, params: SkyboxGradientParams): this;
    updateFieldGradientLayer(layerId: string, params: SkyboxFieldGradientParams): this;
    updateSpotLayer(layerId: string, params: SkyboxSpotParams): this;
    updateStarfieldLayer(layerId: string, params: SkyboxStarfieldParams): this;
    updateMoonLayer(layerId: string, params: SkyboxMoonParams): this;
    setManifest(manifest: SkyboxManifest): this;
    /**
     * Supply a pre-baked equirect texture instead of letting static mode bake one. Useful when a host
     * has its own bake pipeline or ships the texture as an asset.
     */
    setBakedTexture(texture: THREE.Texture): this;
    /** The layout the current static bake resolved to, or null when not in static mode. */
    getStaticBakeInfo(): StaticBakeInfo | null;
    /** Memory budget tier for the static bake. Per-device, so it is not stored in the manifest. */
    setStaticQuality(quality: SkyboxStaticBakeQuality): this;
    /** Override the manifest's authored coverage band. Pass null to fall back to the manifest. */
    setStaticCoverage(coverage: SkyboxCoverageParams | null): this;
    /** Override the manifest's HDR setting for the static bake. Pass null to fall back to it. */
    setStaticHdr(hdr: boolean | null): this;
    invalidateBakeCache(): this;
    dispose(): void;
}
