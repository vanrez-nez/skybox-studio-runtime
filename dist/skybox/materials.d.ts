import * as THREE from "three";
import { NodeMaterial } from "three/webgpu";
import { type SkyboxCoverage, type SkyboxCoverageParams } from "./coverage";
import type { SkyboxBakeOptions, SkyboxManifest, SkyboxManifestLayer, SkyboxManifestNode, SkyboxManifestV2, SkyboxRenderMode, SkyboxResolvedRenderMode } from "../manifest";
import type { StarfieldGpuPatchTextureSet } from "../baking/starfield-gpu-bake";
import type { SkyboxEditorLayerState } from "./types";
export declare function forEachRenderableLayer(nodes: SkyboxManifestNode[], callback: (layer: SkyboxManifestLayer) => void): void;
export declare function createWebGpuMaterial(manifest: SkyboxManifestV2, editorLayerState: SkyboxEditorLayerState, imageTextures: Map<string, THREE.Texture>, starfieldTextures: Map<string, THREE.Texture>, starfieldScreenTextures: Map<string, THREE.Texture>, starfieldPatchTextures: Map<string, StarfieldGpuPatchTextureSet>, cloudFieldTextures: Map<string, THREE.Texture>, moonTextures: Map<string, THREE.Texture>, editorPresentationEnabled: boolean): NodeMaterial;
export declare function createWebGpuEquirectBakeMaterial(manifest: SkyboxManifestV2, imageTextures: Map<string, THREE.Texture>, starfieldTextures: Map<string, THREE.Texture>, cloudFieldTextures: Map<string, THREE.Texture>, moonTextures: Map<string, THREE.Texture>, options?: {
    coverage?: SkyboxCoverageParams;
    flipY?: boolean;
}): NodeMaterial;
/**
 * The static-mode display material: one texture fetch per fragment against a pre-baked equirect.
 *
 * Built exactly like `createWebGpuMaterial` — same `z = w` vertexNode, same `skyboxViewDirectionNode`
 * — so it differs from the proven live path only in its `colorNode`. It carries no updaters at all;
 * that is the point of static mode.
 *
 * Note the UV is wrapped in `vec2(...)`. Every other consumer of a `wgslFn` call node in this file
 * wraps its result, and the one place that did not (the old baked material, which passed the call
 * node straight into `textureNode`) is the path that was reported rendering black.
 *
 * When `remainderTexture` is supplied the coverage band is cross-faded into a tiny full-sphere
 * fallback at its edges, so looking outside the baked band shows real sky rather than a smear of
 * clamped edge texels. With full-sphere coverage there is no remainder and no blend — a single
 * fetch, no branch.
 */
export declare function createStaticSkyMaterial({ coverage, remainderTexture, texture, }: {
    coverage: SkyboxCoverage;
    remainderTexture: THREE.Texture | null;
    texture: THREE.Texture;
}): NodeMaterial;
export declare function createBakedSkyboxTexture(manifest: SkyboxManifest, options?: SkyboxBakeOptions): THREE.CanvasTexture<HTMLCanvasElement>;
export declare function createBakedMaterialFromTexture(texture: THREE.Texture): NodeMaterial;
export declare function resolveRenderMode(mode: SkyboxRenderMode): SkyboxResolvedRenderMode;
export declare function createMaterialTopologyKey(manifest: SkyboxManifestV2, renderMode: SkyboxResolvedRenderMode, editorPresentationEnabled: boolean): string;
export declare function findManifestNodeById(nodes: SkyboxManifestNode[], nodeId: string): SkyboxManifestNode | null;
