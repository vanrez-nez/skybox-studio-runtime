import * as THREE from "three";
import { NodeMaterial } from "three/webgpu";

import { invalidateBakeCache as invalidateGlobalBakeCache } from "./baking/bake";
import { resolveEquirectOrientation } from "./skybox/equirect-orientation";
import type { CustomSkyAtmosphereHandle } from "./layer-addons/builtins/clouds/custom-sky-model";
import {
  createSkyboxGeometry,
  resolveGeometryOptions,
} from "./skybox/geometry";
import { DEFAULT_EDITOR_LAYER_STATE } from "./skybox/editor-presentation";
import { disposeStarfieldTexture } from "./layer-addons/builtins/starfield";
import {
  disposeCloudFieldTextures,
  syncCloudFieldTextures,
} from "./layer-addons/builtins/clouds";
import {
  createMoonGpuBakeService,
  type MoonBakeTarget,
  type MoonGpuBakeService,
} from "./layer-addons/builtins/moon/service";
// Side-effect: register every built-in layer adapter (CPU + GPU halves) before materials build.
import "./layer-addons/builtins";
import type {
  SkyboxGeometryOptions,
  SkyboxImagePlacement,
  SkyboxBakeOptions,
  SkyboxFieldGradientParams,
  SkyboxGradientParams,
  SkyboxManifest,
  SkyboxManifestV2,
  SkyboxMoonParams,
  SkyboxRenderMode,
  SkyboxResolvedRenderMode,
  SkyboxSpotParams,
  SkyboxStarfieldParams,
  SkyboxStaticBakeQuality,
} from "./manifest";
import {
  DEFAULT_SKYBOX_GEOMETRY,
  migrateManifestToV2,
  resolveCloudLightReferences,
} from "./manifest";
import { createStarfieldBakeService } from "./baking/starfield-bake-registry";
import type {
  StarfieldGlintHandle,
  StarfieldGpuBakeService,
  StarGlintViewport,
} from "./baking/starfield-gpu-bake";
import {
  getLayerRuntimeAdapter,
  type LayerLiveUpdateContext,
} from "./layer-addons/registry";
import type {
  ImageTextureMap,
  LayerCompositionUpdate,
  RuntimeMaterial,
  SkyboxEditorImageState,
  SkyboxEditorLayerState,
  SunUniformNodes,
  SupportedRenderer,
} from "./skybox/types";
import {
  createSunCoronaLutBake,
  updateSunCoronaLutUse,
} from "./layer-addons/builtins/sun";
import {
  createBakedMaterialFromTexture,
  createMaterialTopologyKey,
  createWebGpuMaterial,
  forEachRenderableLayer,
  findManifestNodeById,
  resolveRenderMode,
} from "./skybox/materials";
import { SkyboxStaticBake, type StaticBakeInfo } from "./skybox/static-bake";
import { rendererPixelRatio } from "./skybox/renderer-capabilities";
import type { SkyboxCoverageParams } from "./skybox/coverage";

// Live starfield equirect bakes carry nebula only; star cores render via the screen-space glint
// pass. (Export bakes — a different service instance, no viewport — keep full fixed-angular stars.)
const NEBULA_ONLY_BAKE = { starsOmitted: true } as const;
const DEFAULT_VIEWPORT_FOV_RADIANS = THREE.MathUtils.degToRad(50);
const DEFAULT_VIEWPORT_HEIGHT = 1024;

const DEFAULT_MANIFEST: SkyboxManifestV2 = {
  composition: { mode: "alpha-over", order: "bottom-to-top" },
  geometry: DEFAULT_SKYBOX_GEOMETRY,
  nodes: [],
  version: 2,
};

type StarfieldGlintTargetEntry = {
  cameraQuaternion: THREE.Quaternion;
  dirty: boolean;
  geometryKey: string;
  handle: StarfieldGlintHandle;
  hasCameraState: boolean;
  projectionMatrix: THREE.Matrix4;
  scene: THREE.Scene;
  target: THREE.RenderTarget;
};

type CloudAtmosphereLutEntry = {
  atmosphere: CustomSkyAtmosphereHandle;
  key: string;
  bakePending: boolean;
  bakes: { material: NodeMaterial; scene: THREE.Scene; sync: () => void }[];
};

const ATMOSPHERE_LUT_GEOMETRY = new THREE.PlaneGeometry(2, 2);

type SunCoronaLutEntry = {
  bake: { material: NodeMaterial; scene: THREE.Scene; sync: () => number } | null;
  bakePending: boolean;
  /** The live material's uniforms for the layer; they own the LUT textures. */
  uniforms: SunUniformNodes;
};

function maxAbsElementDelta(a: THREE.Matrix4, b: THREE.Matrix4): number {
  let max = 0;

  for (let index = 0; index < 16; index += 1) {
    const delta = Math.abs(a.elements[index] - b.elements[index]);

    if (delta > max) {
      max = delta;
    }
  }

  return max;
}

export class Skybox extends THREE.Mesh<THREE.BufferGeometry, RuntimeMaterial> {
  #bakeOptions: SkyboxBakeOptions = {};
  #cloudFieldTextures = new Map<string, THREE.Texture>();
  #editorLayerState: SkyboxEditorLayerState = { ...DEFAULT_EDITOR_LAYER_STATE };
  #editorPresentationEnabled = false;
  #geometryOptions: SkyboxGeometryOptions = DEFAULT_SKYBOX_GEOMETRY;
  #imagePlacementOverrides = new Map<string, SkyboxImagePlacement | null>();
  #imageTextures = new Map<string, THREE.Texture>();
  #liveUpdateContext: LayerLiveUpdateContext = {
    applyLayerParams: (layer) => {
      this.material.userData.applyLayerParams?.(layer);
    },
    applyImagePlacement: (layerId, placement) => {
      this.#imagePlacementOverrides.set(layerId, placement as SkyboxImagePlacement | null);
      this.material.userData.applyImageLayerPlacement?.(layerId, placement);
    },
    scheduleResourceBake: (layerId, params) => {
      const node = findManifestNodeById(this.#manifest.nodes, layerId);

      if (node?.type === "starfield") {
        this.scheduleStarfieldTextureBake(layerId, params as SkyboxStarfieldParams);
      } else if (node?.type === "moon") {
        this.scheduleMoonTextureBake(layerId, params as SkyboxMoonParams);
      }
    },
  };
  #hostBakedTexture: THREE.Texture | null = null;
  #manifest: SkyboxManifestV2 = DEFAULT_MANIFEST;
  #materialTopologyKey: string | null = null;
  #staticBake: SkyboxStaticBake = new SkyboxStaticBake({
    dispatchStaticBakeEvent: (type, detail) => {
      this.dispatchEvent({ type, ...detail } as never);
    },
    getCloudFieldTextures: () => this.#cloudFieldTextures,
    getImageTextures: () => this.#imageTextures,
    getManifest: () => this.#manifest,
    getRenderer: () => this.#renderer,
    getViewport: () => ({
      // Prefer what the host told us; fall back to asking the renderer directly.
      devicePixelRatio:
        this.#starGlintViewport?.devicePixelRatio ?? rendererPixelRatio(this.#renderer),
      renderHeight: this.#starGlintViewport?.renderHeight ?? DEFAULT_VIEWPORT_HEIGHT,
      verticalFovRadians:
        this.#starGlintViewport?.verticalFovRadians ?? DEFAULT_VIEWPORT_FOV_RADIANS,
    }),
    installStaticMaterial: (material) => {
      // Stop every per-frame path before the swap: with no glint targets left,
      // `renderStarfieldGlintTargets` early-returns and nothing touches the skybox per frame.
      this.disposeStarfieldGlints();
      this.disposeCloudAtmosphereLuts();
      this.disposeSunCoronaLuts();
      this.replaceMaterial(material);
      this.#materialTopologyKey = null;
    },
    restoreLiveMaterial: () => {
      // Force a real rebuild: the topology key is null, so `setManifest` takes the replace path and
      // re-creates the glint targets now that the mode resolves to dynamic again.
      this.#materialTopologyKey = null;
      this.setManifest(this.#manifest);
    },
  });
  #moonBakeTimeouts = new Map<string, ReturnType<typeof setTimeout>>();
  #moonGpuBakeService: MoonGpuBakeService | null = null;
  #moonTextures = new Map<string, THREE.Texture>();
  #ownedTexture: THREE.Texture | null = null;
  #renderMode: SkyboxRenderMode = "auto";
  #renderer: SupportedRenderer | null = null;
  #starfieldGpuBakeService: StarfieldGpuBakeService | null = null;
  #starGlintViewport: StarGlintViewport | null = null;
  #starfieldBakeTimeouts = new Map<string, ReturnType<typeof setTimeout>>();
  #starfieldTextureKeys = new Map<string, string>();
  #starfieldTextures = new Map<string, THREE.Texture>();
  #starfieldScreenTextures = new Map<string, THREE.Texture>();
  #time = 0;
  // Constant-pixel star cores are cached per Starfield in viewport-space render targets, then
  // sampled by that layer before normal composition. A target is refreshed only when its own star
  // data, the viewport, or the camera projection/orientation changes.
  #starfieldGlints = new Map<string, StarfieldGlintTargetEntry>();
  #starfieldGlintTargetSize = new THREE.Vector2();
  #starfieldGlintCameraQuaternion = new THREE.Quaternion();
  #starfieldGlintClearColor = new THREE.Color();
  // Scratch list for `renderStarfieldGlintTargets`, reused so the per-frame
  // invalidation sweep allocates nothing.
  #starfieldGlintInvalidated: StarfieldGlintTargetEntry[] = [];
  // Per-clouds-layer atmosphere in-scatter LUTs, re-baked in `onBeforeRender`
  // whenever the uniforms feeding the integral change (see
  // `renderCloudAtmosphereLuts`).
  #cloudAtmosphereLuts = new Map<string, CloudAtmosphereLutEntry>();
  #cloudAtmosphereLutCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  // Per-sun-layer corona LUT bakes, re-run between frames whenever the corona
  // seed moves (see `renderSunCoronaLuts`).
  #sunCoronaLuts = new Map<string, SunCoronaLutEntry>();
  // Whether this renderer's bake→sample round trip flips rows; resolved once
  // per renderer by the shared orientation probe. Null until it lands — the
  // model's in-graph loop fallback renders exact frames in the meantime.
  #equirectFlipV: boolean | null = null;
  #equirectFlipVPending = false;

  constructor() {
    super(
      createSkyboxGeometry(DEFAULT_SKYBOX_GEOMETRY),
      createWebGpuMaterial(
        DEFAULT_MANIFEST,
        DEFAULT_EDITOR_LAYER_STATE,
        new Map(),
        new Map(),
        new Map(),
        new Map(),
        new Map(),
        new Map(),
        false,
      )
    );
    this.frustumCulled = false;
    this.renderOrder = -1;
    // Refresh invalidated Starfield targets immediately before the sky composition samples them.
    this.onBeforeRender = ((renderer: unknown, _scene: unknown, camera: unknown) => {
      this.renderCloudAtmosphereLuts(renderer);
      this.renderSunCoronaLuts();
      this.renderStarfieldGlintTargets(renderer, camera as THREE.Camera);
    }) as THREE.Mesh["onBeforeRender"];
  }

  fromManifest(manifest: SkyboxManifest) {
    this.#manifest = migrateManifestToV2(manifest);
    this.applyGeometry(this.#manifest.geometry ?? DEFAULT_SKYBOX_GEOMETRY);
    return this;
  }

  setGeometry(options: SkyboxGeometryOptions) {
    this.applyGeometry(options);

    return this;
  }

  setBakeOptions(options: SkyboxBakeOptions) {
    this.#bakeOptions = { ...this.#bakeOptions, ...options };
    return this;
  }

  setRenderer(renderer: SupportedRenderer | null) {
    this.#renderer = renderer;
    this.#starfieldGpuBakeService?.dispose();
    this.#starfieldGpuBakeService = createStarfieldBakeService(renderer);
    this.disposeMoonTextures();
    this.#moonGpuBakeService = createMoonGpuBakeService(renderer);
    this.syncMoonTextures();
    this.#starfieldGlints.forEach((entry) => {
      entry.dirty = true;
    });
    // LUT targets belong to the previous renderer, and row orientation is a
    // per-renderer property — both re-resolve against the new one.
    this.disposeCloudAtmosphereLuts();
    this.resetSunCoronaLuts();
    this.#equirectFlipV = null;
    return this;
  }

  /**
   * Switch between the live composition (`"dynamic"`) and a one-shot GPU bake (`"static"`).
   *
   * Entering static kicks off an async bake and swaps the material when it lands; leaving restores
   * the live material and frees the bake. Legacy mode strings still resolve
   * (`auto`/`live-*` -> dynamic, `baked-texture` -> static).
   */
  setRenderMode(mode: SkyboxRenderMode) {
    const previous = resolveRenderMode(this.#renderMode);
    const next = resolveRenderMode(mode);

    this.#renderMode = mode;

    if (previous === next) {
      return this;
    }

    if (next === "static") {
      // A host-supplied texture wins over baking one ourselves.
      if (this.#hostBakedTexture) {
        this.replaceMaterial(createBakedMaterialFromTexture(this.#hostBakedTexture));
        this.#materialTopologyKey = null;
      } else {
        this.#staticBake.setEnabled(true);
        void this.#staticBake.enter();
      }
    } else {
      this.#staticBake.exit();
    }

    return this;
  }

  getRenderMode(): SkyboxResolvedRenderMode {
    return resolveRenderMode(this.#renderMode);
  }

  /**
   * Supplies deterministic host time to Dynamic Clouds layers. This is a
   * uniform-only update: it never rebuilds the material or regenerates the
   * baked cloud-field texture. The host remains responsible for rendering.
   */
  setTime(timeSeconds: number) {
    if (!Number.isFinite(timeSeconds) || this.#time === timeSeconds) {
      return this;
    }

    this.#time = timeSeconds;
    this.material.userData.applyTime?.(timeSeconds);

    return this;
  }

  /**
   * The per-frame entry point. Call this once per rendered frame with elapsed
   * seconds; the host still owns the actual `renderer.render`.
   *
   * In a static render mode this returns before touching anything — that single
   * early-out IS the "nothing per frame" guarantee. Time is still recorded, so
   * switching back to a live mode resumes from the right value rather than
   * snapping.
   */
  update(timeSeconds: number) {
    if (resolveRenderMode(this.#renderMode) !== "dynamic") {
      if (Number.isFinite(timeSeconds)) {
        this.#time = timeSeconds;
      }

      return this;
    }

    return this.setTime(timeSeconds);
  }

  /**
   * Whether any enabled layer's appearance depends on host time — i.e. whether
   * the host needs to run an animation loop at all. Registry-driven: each layer
   * type answers for itself via its adapter's `isAnimated`, so this stays
   * correct as layer types are added and hosts stop hand-scanning the manifest.
   *
   * Computed on demand (an O(layers) walk plus a map lookup each) rather than
   * cached, so it can never go stale behind a live `updateLayer` param tweak.
   */
  isAnimated(): boolean {
    if (resolveRenderMode(this.#renderMode) !== "dynamic") {
      return false;
    }

    let animated = false;

    forEachRenderableLayer(this.#manifest.nodes, (layer) => {
      animated ||= getLayerRuntimeAdapter(layer.type)?.isAnimated?.(layer) ?? false;
    });

    return animated;
  }

  // Tell viewport-aware resources how the sky is being viewed. `renderHeight` is logical/CSS
  // pixels, not drawing-buffer pixels: Starfield uses it for fixed-pixel cores, while Moon uses it
  // together with FOV to choose an automatic texture resolution. Pass null for their defaults.
  setViewport(viewport: StarGlintViewport | null) {
    const next =
      viewport && viewport.renderHeight > 0 && viewport.verticalFovRadians > 0
        ? {
            devicePixelRatio: viewport.devicePixelRatio,
            renderHeight: viewport.renderHeight,
            verticalFovRadians: viewport.verticalFovRadians,
          }
        : null;
    // Only renderHeight reaches the glint shader; FOV remains relevant to Moon's projected size.
    // `devicePixelRatio` deliberately does NOT count as a change here — it feeds only the static
    // bake's texel-density math, so a DPR-only change must not dirty every glint target or rebake
    // the moon.
    const changed =
      this.#starGlintViewport?.renderHeight !== next?.renderHeight ||
      this.#starGlintViewport?.verticalFovRadians !== next?.verticalFovRadians;

    this.#starGlintViewport = next;

    if (changed) {
      this.#starfieldGlints.forEach((entry) => {
        entry.handle.setViewport(next);
        entry.dirty = true;
      });
      this.syncMoonTextures();
    }

    // The static bake sizes itself against the viewport, so a resize may want a different texture.
    // It applies its own hysteresis — most resizes resolve to the same size and cost nothing.
    this.#staticBake.resolveViewport();

    return this;
  }

  setStarGlintViewport(viewport: StarGlintViewport | null) {
    return this.setViewport(viewport);
  }

  setImageTexture(layerId: string, texture: THREE.Texture | null) {
    if (texture) {
      this.#imageTextures.set(layerId, texture);
    } else {
      this.#imageTextures.delete(layerId);
    }

    this.material.userData.applyImageTextures?.(this.#imageTextures);

    return this;
  }

  setImageTextures(textures: ImageTextureMap) {
    this.#imageTextures.clear();

    Object.entries(textures).forEach(([layerId, texture]) => {
      if (texture) {
        this.#imageTextures.set(layerId, texture);
      }
    });

    this.material.userData.applyImageTextures?.(this.#imageTextures);

    return this;
  }

  refreshImageTextureBindings() {
    this.#materialTopologyKey = null;
    this.setManifest(this.#manifest);

    return this;
  }

  private refreshStarfieldTextureBindings() {
    this.material.userData.applyStarfieldTextures?.(this.#starfieldTextures);
  }

  otherOverridingSetup() {
    return this;
  }

  load(renderer?: SupportedRenderer) {
    if (renderer) {
      this.#renderer = renderer;
    }

    this.setManifest(this.#manifest);
    return this;
  }

  private applyGeometry(options: SkyboxGeometryOptions) {
    const nextOptions = resolveGeometryOptions(options);

    if (this.#geometryOptions.type === nextOptions.type && this.geometry) {
      return;
    }

    const previousGeometry = this.geometry;
    this.#geometryOptions = nextOptions;
    this.geometry = createSkyboxGeometry(nextOptions);
    previousGeometry.dispose();
  }

  private disposeOwnedTexture() {
    this.#ownedTexture?.dispose();
    this.#ownedTexture = null;
  }

  private disposeStarfieldTextures() {
    this.#starfieldBakeTimeouts.forEach((timeoutId) => {
      clearTimeout(timeoutId);
    });
    this.#starfieldBakeTimeouts.clear();
    this.#starfieldTextures.forEach((texture) => disposeStarfieldTexture(texture));
    this.#starfieldTextures.clear();
    this.#starfieldTextureKeys.clear();
    this.#starfieldGpuBakeService?.dispose();
    this.#starfieldGpuBakeService = null;
  }

  private disposeMoonTextures() {
    this.#moonBakeTimeouts.forEach((timeoutId) => {
      clearTimeout(timeoutId);
    });
    this.#moonBakeTimeouts.clear();
    this.#moonTextures.clear();
    this.#moonGpuBakeService?.dispose();
    this.#moonGpuBakeService = null;
  }

  private getMoonBakeTarget(): MoonBakeTarget {
    return {
      kind: "viewport",
      renderHeight: this.#starGlintViewport?.renderHeight ?? DEFAULT_VIEWPORT_HEIGHT,
      verticalFovRadians:
        this.#starGlintViewport?.verticalFovRadians ?? DEFAULT_VIEWPORT_FOV_RADIANS,
    };
  }

  private syncMoonTextures() {
    const activeLayerIds = new Set<string>();

    forEachRenderableLayer(this.#manifest.nodes, (layer) => {
      if (layer.type !== "moon") {
        return;
      }

      activeLayerIds.add(layer.id);
      this.scheduleMoonTextureBake(layer.id, layer.params);
    });

    Array.from(this.#moonTextures.keys()).forEach((layerId) => {
      if (!activeLayerIds.has(layerId)) {
        this.#moonGpuBakeService?.disposeLayer(layerId);
        this.#moonTextures.delete(layerId);
      }
    });

    Array.from(this.#moonBakeTimeouts.entries()).forEach(([layerId, timeoutId]) => {
      if (!activeLayerIds.has(layerId)) {
        clearTimeout(timeoutId);
        this.#moonBakeTimeouts.delete(layerId);
      }
    });

    this.material.userData.applyMoonTextures?.(this.#moonTextures);
  }

  private scheduleMoonTextureBake(layerId: string, _params: SkyboxMoonParams) {
    const pendingTimeout = this.#moonBakeTimeouts.get(layerId);
    if (pendingTimeout) {
      clearTimeout(pendingTimeout);
    }

    const timeoutId = setTimeout(async () => {
      this.#moonBakeTimeouts.delete(layerId);
      const node = findManifestNodeById(this.#manifest.nodes, layerId);

      if (node?.type !== "moon") {
        return;
      }

      if (!this.#moonGpuBakeService && this.#renderer) {
        this.#moonGpuBakeService = createMoonGpuBakeService(this.#renderer);
      }

      const service = this.#moonGpuBakeService;
      if (!service?.canBake()) {
        return;
      }

      try {
        const previousTexture = this.#moonTextures.get(layerId);
        const nextTexture = await service.bakeLayer(
          layerId,
          node.params,
          this.getMoonBakeTarget(),
        );

        if (service !== this.#moonGpuBakeService) {
          return;
        }

        const currentNode = findManifestNodeById(this.#manifest.nodes, layerId);

        if (currentNode?.type !== "moon") {
          service.disposeLayer(layerId);
          return;
        }

        this.#moonTextures.set(layerId, nextTexture);

        if (!previousTexture) {
          this.#materialTopologyKey = null;
          this.setManifest(this.#manifest);
        } else {
          this.material.userData.applyMoonTextures?.(this.#moonTextures);
        }

        this.dispatchEvent({ type: "moontexturechange" } as never);
      } catch (error) {
        if (service === this.#moonGpuBakeService) {
          console.error(`Failed to bake Moon layer ${layerId}.`, error);
        }
      }
    }, 150);

    this.#moonBakeTimeouts.set(layerId, timeoutId);
  }

  private disposeStarfieldGlints() {
    this.#starfieldGlints.forEach((entry) => {
      entry.scene.remove(entry.handle.object);
      entry.handle.dispose();
      entry.target.dispose();
    });
    this.#starfieldGlints.clear();
    this.#starfieldScreenTextures.clear();
  }

  private disposeStarfieldGlint(layerId: string) {
    const entry = this.#starfieldGlints.get(layerId);

    if (!entry) {
      return;
    }

    entry.scene.remove(entry.handle.object);
    entry.handle.dispose();
    entry.target.dispose();
    this.#starfieldGlints.delete(layerId);
    this.#starfieldScreenTextures.delete(layerId);
    this.material.userData.applyStarfieldScreenTextures?.(this.#starfieldScreenTextures);
  }

  private createStarfieldGlintTarget(layerId: string) {
    const target = new THREE.RenderTarget(1, 1, {
      depthBuffer: false,
      format: THREE.RGBAFormat,
      generateMipmaps: false,
      magFilter: THREE.LinearFilter,
      minFilter: THREE.LinearFilter,
      stencilBuffer: false,
      type: THREE.UnsignedByteType,
    });

    target.texture.colorSpace = THREE.SRGBColorSpace;
    target.texture.generateMipmaps = false;
    target.texture.name = `Starfield screen target ${layerId}`;

    return target;
  }

  // Keep one Starfield layer's cached screen-space core target in sync. Geometry rebuilds only when
  // the distribution changes; appearance changes update uniforms and invalidate only this target.
  private syncStarfieldGlint(layerId: string, params: SkyboxStarfieldParams) {
    const service = this.#starfieldGpuBakeService;

    if (!service?.createGlints || resolveRenderMode(this.#renderMode) !== "dynamic") {
      this.disposeStarfieldGlint(layerId);
      return;
    }

    const geometryKey = service.glintGeometryKey(params);
    const existing = this.#starfieldGlints.get(layerId);

    if (existing) {
      if (existing.geometryKey === geometryKey) {
        existing.handle.setParams(params);
        existing.handle.setCoverageTexture(null);
        existing.dirty = true;
        return;
      }

      existing.scene.remove(existing.handle.object);
      existing.handle.dispose();
      const handle = service.createGlints(params);

      handle.setViewport(this.#starGlintViewport);
      handle.setCoverageTexture(null);
      existing.scene.add(handle.object);
      existing.handle = handle;
      existing.geometryKey = geometryKey;
      existing.dirty = true;
      return;
    }

    const handle = service.createGlints(params);
    const scene = new THREE.Scene();
    const target = this.createStarfieldGlintTarget(layerId);

    handle.setViewport(this.#starGlintViewport);
    handle.setCoverageTexture(null);
    scene.add(handle.object);
    this.#starfieldGlints.set(layerId, {
      cameraQuaternion: new THREE.Quaternion(),
      dirty: true,
      geometryKey,
      handle,
      hasCameraState: false,
      projectionMatrix: new THREE.Matrix4(),
      scene,
      target,
    });
    this.#starfieldScreenTextures.set(layerId, target.texture);
    this.material.userData.applyStarfieldScreenTextures?.(this.#starfieldScreenTextures);
  }

  private renderStarfieldGlintTargets(renderer: unknown, camera: THREE.Camera) {
    const gpu = renderer as {
      autoClear: boolean;
      getClearAlpha?: () => number;
      getClearColor?: (target: THREE.Color) => THREE.Color;
      getDrawingBufferSize?: (target: THREE.Vector2) => THREE.Vector2;
      getRenderTarget: () => THREE.RenderTarget | null;
      render: (scene: THREE.Scene, camera: THREE.Camera) => void;
      setClearColor?: (color: THREE.ColorRepresentation, alpha?: number) => void;
      setRenderTarget: (target: THREE.RenderTarget | null) => void;
    };

    if (this.#starfieldGlints.size === 0 || typeof gpu.setRenderTarget !== "function") {
      return;
    }

    gpu.getDrawingBufferSize?.(this.#starfieldGlintTargetSize);
    const firstTarget = this.#starfieldGlints.values().next().value?.target as
      | THREE.RenderTarget
      | undefined;
    const width = Math.max(1, Math.floor(this.#starfieldGlintTargetSize.x || firstTarget?.width || 1));
    const height = Math.max(1, Math.floor(this.#starfieldGlintTargetSize.y || firstTarget?.height || 1));
    camera.getWorldQuaternion(this.#starfieldGlintCameraQuaternion);

    const invalidatedEntries = this.#starfieldGlintInvalidated;

    invalidatedEntries.length = 0;
    this.#starfieldGlints.forEach((entry) => {
      if (entry.target.width !== width || entry.target.height !== height) {
        entry.target.setSize(width, height);
        entry.dirty = true;
      }

      // Epsilon rather than exact equality: OrbitControls-style damping keeps
      // nudging the camera by sub-pixel amounts for dozens of frames after a
      // drag ends, and exact `equals` kept this full-resolution pass alive for
      // every one of them. 1.5e-4 rad is about a quarter of a device pixel at
      // a 3440px-wide 117-degree view — below anything a glint core can show.
      if (
        !entry.hasCameraState ||
        entry.cameraQuaternion.angleTo(this.#starfieldGlintCameraQuaternion) >
          1.5e-4 ||
        maxAbsElementDelta(entry.projectionMatrix, camera.projectionMatrix) >
          1e-6
      ) {
        entry.dirty = true;
      }

      if (entry.dirty) {
        invalidatedEntries.push(entry);
      }
    });

    if (invalidatedEntries.length === 0) {
      return;
    }

    const previousTarget = gpu.getRenderTarget();
    const previousAutoClear = gpu.autoClear;
    const previousClearAlpha = gpu.getClearAlpha?.() ?? 1;
    const previousClearColor = gpu.getClearColor?.(this.#starfieldGlintClearColor)?.clone();

    gpu.autoClear = true;
    gpu.setClearColor?.(0x000000, 0);
    invalidatedEntries.forEach((entry) => {
      gpu.setRenderTarget(entry.target);
      gpu.render(entry.scene, camera);
      entry.cameraQuaternion.copy(this.#starfieldGlintCameraQuaternion);
      entry.projectionMatrix.copy(camera.projectionMatrix);
      entry.hasCameraState = true;
      entry.dirty = false;
    });
    gpu.setRenderTarget(previousTarget);
    if (previousClearColor) {
      gpu.setClearColor?.(previousClearColor, previousClearAlpha);
    }
    gpu.autoClear = previousAutoClear;
    invalidatedEntries.length = 0;
  }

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
  private renderCloudAtmosphereLuts(_renderer: unknown) {
    if (resolveRenderMode(this.#renderMode) !== "dynamic") {
      return;
    }

    const layerRuntime = this.material.userData.webGpuLayerRuntime as
      | { adapters: Map<string, { uniforms: unknown }> }
      | undefined;
    const cloudsUniforms = layerRuntime?.adapters?.get("clouds")?.uniforms as
      | {
          layerId: string;
          model: { atmosphere?: CustomSkyAtmosphereHandle } | null;
        }[]
      | undefined;

    if (!cloudsUniforms?.length) {
      if (this.#cloudAtmosphereLuts.size > 0) {
        this.disposeCloudAtmosphereLuts();
      }
      return;
    }

    // The bake material's row orientation is a backend property, resolved
    // once per renderer by the shared probe. The probe itself renders and
    // reads back, so it must run OUTSIDE the frame like the bakes — hence
    // the timeout. Targets are created and bound into the model at entry
    // creation regardless, so the live material's first pipeline compiles
    // against the real 512x256 half-float textures — swapping a texture
    // node's value to a different size/format after compile leaves a stale
    // binding, the trap the starfield placeholder documents.
    if (this.#equirectFlipV === null && !this.#equirectFlipVPending) {
      this.#equirectFlipVPending = true;
      setTimeout(() => {
        const probeRenderer = this.#renderer;

        if (!probeRenderer) {
          this.#equirectFlipVPending = false;
          return;
        }

        void resolveEquirectOrientation(probeRenderer).then(({ flipV }) => {
          this.#equirectFlipV = flipV;
          this.#equirectFlipVPending = false;
        });
      }, 0);
    }

    let liveCount = 0;

    for (const item of cloudsUniforms) {
      const atmosphere = item.model?.atmosphere;

      if (!atmosphere) {
        continue;
      }

      liveCount += 1;
      let entry = this.#cloudAtmosphereLuts.get(item.layerId);

      // A material rebuild creates a fresh model with fresh texture nodes;
      // the old entry's bake materials point at the old uniforms, so both
      // are rebuilt together.
      if (entry && entry.atmosphere !== atmosphere) {
        this.disposeCloudAtmosphereLut(item.layerId);
        entry = undefined;
      }

      if (!entry) {
        entry = { atmosphere, key: "", bakePending: false, bakes: [] };
        this.#cloudAtmosphereLuts.set(item.layerId, entry);
      }

      if (this.#equirectFlipV === null || entry.bakePending) {
        continue;
      }

      if (entry.key !== atmosphere.getLutKey()) {
        const layerId = item.layerId;

        entry.bakePending = true;
        setTimeout(() => {
          this.bakeCloudAtmosphereLut(layerId);
        }, 0);
      }
    }

    // A removed clouds layer leaves a stale entry holding GPU targets.
    if (this.#cloudAtmosphereLuts.size > liveCount) {
      const liveIds = new Set(
        cloudsUniforms
          .filter((item) => item.model?.atmosphere)
          .map((item) => item.layerId),
      );

      Array.from(this.#cloudAtmosphereLuts.keys()).forEach((layerId) => {
        if (!liveIds.has(layerId)) {
          this.disposeCloudAtmosphereLut(layerId);
        }
      });
    }
  }

  /**
   * The deferred half of `renderCloudAtmosphereLuts`: renders both LUT quads
   * between frames. Tone mapping is forced off for the duration for the same
   * reason as the static bake — the LUT stores linear pre-irradiance values
   * the live shader keeps integrating with, not display values.
   */
  private bakeCloudAtmosphereLut(layerId: string) {
    const entry = this.#cloudAtmosphereLuts.get(layerId);

    if (!entry) {
      return;
    }

    entry.bakePending = false;

    if (resolveRenderMode(this.#renderMode) !== "dynamic") {
      return;
    }

    const gpu = this.#renderer as unknown as {
      autoClear: boolean;
      getRenderTarget: () => THREE.RenderTarget | null;
      render: (scene: THREE.Scene, camera: THREE.Camera) => void;
      setRenderTarget: (target: THREE.RenderTarget | null) => void;
      toneMapping?: THREE.ToneMapping;
    } | null;

    if (!gpu || typeof gpu.setRenderTarget !== "function") {
      return;
    }

    if (entry.bakes.length === 0) {
      this.buildCloudAtmosphereLutMaterials(entry);
    }

    const key = entry.atmosphere.getLutKey();
    const previousTarget = gpu.getRenderTarget();
    const previousAutoClear = gpu.autoClear;
    const previousToneMapping = gpu.toneMapping;

    if (previousToneMapping !== undefined) {
      gpu.toneMapping = THREE.NoToneMapping;
    }
    gpu.autoClear = true;
    entry.bakes.forEach((bake, index) => {
      bake.sync();
      gpu.setRenderTarget(entry.atmosphere.targets[index]);
      gpu.render(bake.scene, this.#cloudAtmosphereLutCamera);
    });
    gpu.setRenderTarget(previousTarget);
    gpu.autoClear = previousAutoClear;
    if (previousToneMapping !== undefined) {
      gpu.toneMapping = previousToneMapping;
    }

    entry.key = key;
    entry.atmosphere.setUseLut(true);
  }

  private buildCloudAtmosphereLutMaterials(entry: CloudAtmosphereLutEntry) {
    const flipV = this.#equirectFlipV === true;

    entry.atmosphere.targets.forEach((_target, index) => {
      const { colorNode, sync } = entry.atmosphere.createLutBake(index, flipV);
      const material = new NodeMaterial();

      material.side = THREE.DoubleSide;
      material.depthTest = false;
      material.depthWrite = false;
      material.colorNode = colorNode;

      const scene = new THREE.Scene();

      scene.add(new THREE.Mesh(ATMOSPHERE_LUT_GEOMETRY, material));
      entry.bakes.push({ material, scene, sync });
    });
  }

  private disposeCloudAtmosphereLut(layerId: string) {
    const entry = this.#cloudAtmosphereLuts.get(layerId);

    if (!entry) {
      return;
    }

    entry.atmosphere.dispose();
    entry.bakes.forEach((bake) => bake.material.dispose());
    this.#cloudAtmosphereLuts.delete(layerId);
  }

  private disposeCloudAtmosphereLuts() {
    Array.from(this.#cloudAtmosphereLuts.keys()).forEach((layerId) => {
      this.disposeCloudAtmosphereLut(layerId);
    });
  }

  /**
   * Keep each sun layer's corona LUT on its current seed. Like the atmosphere
   * LUTs, detection runs per frame here and the bake render is deferred to a
   * task outside the frame. The shader reads the LUT only while it is within
   * tolerance of the seed (the per-frame drift always is); after a jump such
   * as a re-roll it evaluates the fields exactly until the bake lands, so a
   * stale corona never reaches the screen.
   */
  private renderSunCoronaLuts() {
    if (resolveRenderMode(this.#renderMode) !== "dynamic") {
      return;
    }

    const layerRuntime = this.material.userData.webGpuLayerRuntime as
      | { adapters: Map<string, { uniforms: unknown }> }
      | undefined;
    const sunUniforms =
      (layerRuntime?.adapters?.get("sun")?.uniforms as SunUniformNodes[] | undefined) ?? [];

    for (const uniforms of sunUniforms) {
      let entry = this.#sunCoronaLuts.get(uniforms.layerId);

      // A material rebuild creates fresh uniforms (and LUT textures); the old
      // ones are no longer bound anywhere.
      if (entry && entry.uniforms !== uniforms) {
        this.disposeSunCoronaLut(uniforms.layerId);
        entry = undefined;
      }

      if (!entry) {
        entry = { bake: null, bakePending: false, uniforms };
        this.#sunCoronaLuts.set(uniforms.layerId, entry);
      }

      if (updateSunCoronaLutUse(uniforms) && !entry.bakePending) {
        const layerId = uniforms.layerId;

        entry.bakePending = true;
        setTimeout(() => {
          this.bakeSunCoronaLut(layerId);
        }, 0);
      }
    }

    // A removed sun layer leaves a stale entry holding GPU textures.
    if (this.#sunCoronaLuts.size > sunUniforms.length) {
      const liveIds = new Set(sunUniforms.map((uniforms) => uniforms.layerId));

      Array.from(this.#sunCoronaLuts.keys()).forEach((layerId) => {
        if (!liveIds.has(layerId)) {
          this.disposeSunCoronaLut(layerId);
        }
      });
    }
  }

  /** The deferred half of `renderSunCoronaLuts`: renders the LUT between frames. */
  private bakeSunCoronaLut(layerId: string) {
    const entry = this.#sunCoronaLuts.get(layerId);

    if (!entry) {
      return;
    }

    entry.bakePending = false;

    if (resolveRenderMode(this.#renderMode) !== "dynamic") {
      return;
    }

    const gpu = this.#renderer as unknown as {
      autoClear: boolean;
      getRenderTarget: () => THREE.RenderTarget | null;
      render: (scene: THREE.Scene, camera: THREE.Camera) => void;
      setRenderTarget: (target: THREE.RenderTarget | null) => void;
      toneMapping?: THREE.ToneMapping;
    } | null;

    if (!gpu || typeof gpu.setRenderTarget !== "function") {
      return;
    }

    if (!entry.bake) {
      const { colorNode, sync } = createSunCoronaLutBake(entry.uniforms);
      const material = new NodeMaterial();

      // NoBlending: an opaque NormalBlending material forces alpha to 1, and
      // alpha carries a field.
      material.blending = THREE.NoBlending;
      material.depthTest = false;
      material.depthWrite = false;
      material.side = THREE.DoubleSide;
      material.colorNode = colorNode;

      const scene = new THREE.Scene();

      scene.add(new THREE.Mesh(ATMOSPHERE_LUT_GEOMETRY, material));
      entry.bake = { material, scene, sync };
    }

    const previousTarget = gpu.getRenderTarget();
    const previousAutoClear = gpu.autoClear;
    const previousToneMapping = gpu.toneMapping;

    if (previousToneMapping !== undefined) {
      gpu.toneMapping = THREE.NoToneMapping;
    }
    gpu.autoClear = true;

    const seed = entry.bake.sync();

    gpu.setRenderTarget(entry.uniforms.coronaLut);
    gpu.render(entry.bake.scene, this.#cloudAtmosphereLutCamera);
    gpu.setRenderTarget(previousTarget);
    gpu.autoClear = previousAutoClear;
    if (previousToneMapping !== undefined) {
      gpu.toneMapping = previousToneMapping;
    }

    entry.uniforms.coronaLutSeed = seed;
    updateSunCoronaLutUse(entry.uniforms);
  }

  /** Drops a sun layer's bake and the LUT textures its (now unbound) uniforms own. */
  private disposeSunCoronaLut(layerId: string) {
    const entry = this.#sunCoronaLuts.get(layerId);

    if (!entry) {
      return;
    }

    entry.bake?.material.dispose();
    entry.uniforms.coronaLut.dispose();
    entry.uniforms.aureoleLut.dispose();
    this.#sunCoronaLuts.delete(layerId);
  }

  private disposeSunCoronaLuts() {
    Array.from(this.#sunCoronaLuts.keys()).forEach((layerId) => {
      this.disposeSunCoronaLut(layerId);
    });
  }

  /**
   * A new renderer: the live uniforms stay bound, but their LUT contents and
   * the bake materials belong to the old one, so every corona re-bakes.
   */
  private resetSunCoronaLuts() {
    this.#sunCoronaLuts.forEach((entry) => {
      entry.bake?.material.dispose();
      entry.bake = null;
      entry.bakePending = false;
      entry.uniforms.coronaLutSeed = null;
      updateSunCoronaLutUse(entry.uniforms);
    });
  }

  private syncStarfieldTextures() {
    const activeLayerIds = new Set<string>();

    forEachRenderableLayer(this.#manifest.nodes, (layer) => {
      if (layer.type !== "starfield") {
        return;
      }

      activeLayerIds.add(layer.id);
      // Stars render into the layer's cached screen-space target; the equirect texture is
      // baked nebula-only.
      this.syncStarfieldGlint(layer.id, layer.params);
      // No bake service (starfield-generation entry not imported) → key is "" and nothing bakes.
      const textureKey =
        this.#starfieldGpuBakeService?.createBakeKey(layer.params, undefined, null, NEBULA_ONLY_BAKE) ?? "";

      if (this.#starfieldTextureKeys.get(layer.id) === textureKey) {
        return;
      }

      this.scheduleStarfieldTextureBake(layer.id, layer.params);
    });

    Array.from(this.#starfieldTextures.keys()).forEach((layerId) => {
      if (activeLayerIds.has(layerId)) {
        return;
      }

      const previousTexture = this.#starfieldTextures.get(layerId);
      this.#starfieldTextures.delete(layerId);
      this.#starfieldTextureKeys.delete(layerId);
      if (previousTexture) {
        this.releaseStarfieldTexture(previousTexture);
      }
    });

    Array.from(this.#starfieldGlints.keys()).forEach((layerId) => {
      if (!activeLayerIds.has(layerId)) {
        this.disposeStarfieldGlint(layerId);
      }
    });

    Array.from(this.#starfieldBakeTimeouts.entries()).forEach(([layerId, timeoutId]) => {
      if (activeLayerIds.has(layerId)) {
        return;
      }

      clearTimeout(timeoutId);
      this.#starfieldBakeTimeouts.delete(layerId);
    });
  }

  // A baked texture can back several layers (identical params share one cache entry), so it is
  // only freed once no layer shows it. Baked textures belong to the bake service's cache, which
  // drops the entry; anything else is disposed directly.
  private releaseStarfieldTexture(texture: THREE.Texture) {
    for (const inUse of this.#starfieldTextures.values()) {
      if (inUse === texture) {
        return;
      }
    }

    if (!this.#starfieldGpuBakeService?.releaseTexture?.(texture)) {
      disposeStarfieldTexture(texture);
    }
  }

  private scheduleStarfieldTextureBake(layerId: string, params: SkyboxStarfieldParams) {
    // Apply star appearance to the cached screen target immediately; only the nebula equirect
    // re-bake below is debounced.
    this.syncStarfieldGlint(layerId, params);

    const textureKey =
      this.#starfieldGpuBakeService?.createBakeKey(params, undefined, null, NEBULA_ONLY_BAKE) ?? "";

    if (this.#starfieldTextureKeys.get(layerId) === textureKey) {
      return;
    }

    const pendingTimeout = this.#starfieldBakeTimeouts.get(layerId);

    if (pendingTimeout) {
      clearTimeout(pendingTimeout);
    }

    const timeoutId = setTimeout(() => {
      this.#starfieldBakeTimeouts.delete(layerId);

      const node = findManifestNodeById(this.#manifest.nodes, layerId);

      if (node?.type !== "starfield") {
        return;
      }

      const currentTextureKey =
        this.#starfieldGpuBakeService?.createBakeKey(node.params, undefined, null, NEBULA_ONLY_BAKE) ?? "";

      if (currentTextureKey !== textureKey) {
        this.scheduleStarfieldTextureBake(layerId, node.params);
        return;
      }

      // Defensive: the starfield-generation entry may have registered its bake factory after
      // setRenderer ran, so (re)create the service here if it's still missing.
      if (!this.#starfieldGpuBakeService && this.#renderer) {
        this.#starfieldGpuBakeService = createStarfieldBakeService(this.#renderer);
      }

      if (!this.#starfieldGpuBakeService?.canBake()) {
        return;
      }

      const nextTexture = this.#starfieldGpuBakeService.bakeTexture(
        node.params,
        currentTextureKey,
        undefined,
        null,
        NEBULA_ONLY_BAKE
      );
      const previousTexture = this.#starfieldTextures.get(layerId);
      this.#starfieldTextures.set(layerId, nextTexture);
      this.#starfieldTextureKeys.set(layerId, currentTextureKey);
      if (previousTexture && previousTexture !== nextTexture) {
        this.releaseStarfieldTexture(previousTexture);
      }

      // The material is first compiled while this layer's starfield texture is still the 1x1
      // EMPTY_IMAGE_TEXTURE placeholder (the bake is debounced). Swapping textureNode.value does NOT
      // recompile the program, so the real baked texture renders under the stale placeholder
      // compile, producing the radial artifact until any manual rebuild (layer reorder/toggle).
      // When the placeholder is first replaced, force one material rebuild — the same path a reorder
      // takes — so the texture is bound under a program compiled against the real texture.
      if (!previousTexture) {
        this.#materialTopologyKey = null;
        this.setManifest(this.#manifest);
      } else {
        this.refreshStarfieldTextureBindings();
      }

      // Dispatch AFTER the rebuild: this event drives the editor's on-demand render, so emitting it
      // before the rebuild would draw the stale material and leave it on screen until the next
      // interaction (a drag). Emitting it last renders the freshly-compiled material immediately.
      this.dispatchEvent({ type: "starfieldtexturechange" } as never);
    }, 150);

    this.#starfieldBakeTimeouts.set(layerId, timeoutId);
  }

  private replaceMaterial(nextMaterial: RuntimeMaterial, ownedTexture: THREE.Texture | null = null) {
    const previousMaterial = this.material;

    this.material = nextMaterial;
    nextMaterial.userData.applyEditorLayerState?.(this.#editorLayerState);
    this.#imagePlacementOverrides.forEach((placement, layerId) => {
      nextMaterial.userData.applyImageLayerPlacement?.(layerId, placement);
    });
    nextMaterial.userData.applyStarfieldTextures?.(this.#starfieldTextures);
    nextMaterial.userData.applyStarfieldScreenTextures?.(this.#starfieldScreenTextures);
    nextMaterial.userData.applyCloudFieldTextures?.(this.#cloudFieldTextures);
    nextMaterial.userData.applyMoonTextures?.(this.#moonTextures);
    nextMaterial.userData.applyTime?.(this.#time);
    previousMaterial.dispose();
    this.disposeOwnedTexture();
    this.#ownedTexture = ownedTexture;
  }

  private applyLiveManifestUniformUpdates() {
    this.material.userData.applyCompositionParams?.(this.#manifest);
    if (this.material.userData.applyLayerParams) {
      forEachRenderableLayer(this.#manifest.nodes, this.material.userData.applyLayerParams);
    }
    this.material.userData.applyImageTextures?.(this.#imageTextures);
    this.material.userData.applyStarfieldTextures?.(this.#starfieldTextures);
    this.material.userData.applyStarfieldScreenTextures?.(this.#starfieldScreenTextures);
    this.material.userData.applyCloudFieldTextures?.(this.#cloudFieldTextures);
    this.material.userData.applyMoonTextures?.(this.#moonTextures);
    this.material.userData.applyTime?.(this.#time);
    this.material.userData.applyEditorLayerState?.(this.#editorLayerState);
    this.#imagePlacementOverrides.forEach((placement, layerId) => {
      this.material.userData.applyImageLayerPlacement?.(layerId, placement);
    });
  }

  setEditorPresentationEnabled(enabled: boolean) {
    if (this.#editorPresentationEnabled === enabled) {
      return this;
    }

    this.#editorPresentationEnabled = enabled;
    this.#materialTopologyKey = null;
    this.setManifest(this.#manifest);

    return this;
  }

  setEditorLayerState(state: Partial<SkyboxEditorLayerState>) {
    const nextEditorLayerState = {
      ...this.#editorLayerState,
      ...state,
    };

    if (
      nextEditorLayerState.hoveredLayerId === this.#editorLayerState.hoveredLayerId &&
      nextEditorLayerState.selectedLayerId === this.#editorLayerState.selectedLayerId
    ) {
      return this;
    }

    this.#editorLayerState = nextEditorLayerState;
    this.material.userData.applyEditorLayerState?.(this.#editorLayerState);

    return this;
  }

  setEditorImageState(state: Partial<SkyboxEditorImageState>) {
    const nextState: Partial<SkyboxEditorLayerState> = {};

    if (Object.prototype.hasOwnProperty.call(state, "hoveredImageLayerId")) {
      nextState.hoveredLayerId = state.hoveredImageLayerId ?? null;
    }

    if (Object.prototype.hasOwnProperty.call(state, "selectedImageLayerId")) {
      nextState.selectedLayerId = state.selectedImageLayerId ?? null;
    }

    return this.setEditorLayerState(nextState);
  }

  setHoveredImageLayerId(layerId: string | null) {
    this.setEditorLayerState({ hoveredLayerId: layerId });

    return this;
  }

  setImageLayerPlacement(layerId: string, placement: SkyboxImagePlacement | null) {
    return this.updateImageLayerPlacement(layerId, placement);
  }

  updateImageLayerPlacement(layerId: string, placement: SkyboxImagePlacement | null) {
    const node = findManifestNodeById(this.#manifest.nodes, layerId);

    if (node?.type === "image") {
      node.params = {
        ...node.params,
        placement,
      };
    }

    this.#imagePlacementOverrides.set(layerId, placement);
    this.material.userData.applyImageLayerPlacement?.(layerId, placement);
    this.#manifest = resolveCloudLightReferences(this.#manifest);
    forEachRenderableLayer(this.#manifest.nodes, (layer) => {
      if (layer.id === layerId) {
        return;
      }
      const adapter = getLayerRuntimeAdapter(layer.type);
      if (adapter?.consumesLightSources) {
        adapter.updateLive?.(this.#liveUpdateContext, layer);
      }
    });

    return this;
  }

  updateLayerComposition(layerId: string, composition: LayerCompositionUpdate) {
    const node = findManifestNodeById(this.#manifest.nodes, layerId);

    if (!node) {
      return this;
    }

    const blendModeChanged =
      composition.blendMode !== undefined && composition.blendMode !== node.blendMode;

    if (composition.blendMode !== undefined) {
      node.blendMode = composition.blendMode;
    }

    if (composition.opacity !== undefined) {
      node.opacity = composition.opacity;
    }

    if (blendModeChanged) {
      // The blend expression is specialized into the generated WGSL and part
      // of the topology key, so a mode change takes the rebuild path; opacity
      // stays a live uniform push.
      this.setManifest(this.#manifest);
      return this;
    }

    this.material.userData.applyLayerComposition?.(node);

    return this;
  }

  /**
   * Direct-pipeline live update for one layer's params (editor tweaks). Layer-
   * agnostic: delegates the per-type live behavior to the registered adapter's
   * `updateLive`. Never rebuilds the material (no setManifest).
   */
  updateLayer(layerId: string, params: unknown) {
    const node = findManifestNodeById(this.#manifest.nodes, layerId);

    if (!node || node.type === "group") {
      return this;
    }

    (node as { params: unknown }).params = params;
    this.#manifest = resolveCloudLightReferences(this.#manifest);
    const resolvedNode = findManifestNodeById(this.#manifest.nodes, layerId);

    if (!resolvedNode || resolvedNode.type === "group") {
      return this;
    }

    const cloudFieldChanged = syncCloudFieldTextures(
      this.#manifest,
      this.#cloudFieldTextures,
    );
    if (cloudFieldChanged) {
      this.material.userData.applyCloudFieldTextures?.(this.#cloudFieldTextures);
    }

    getLayerRuntimeAdapter(resolvedNode.type)?.updateLive?.(
      this.#liveUpdateContext,
      resolvedNode,
    );

    // Any light-source layer (spot, image, moon, sun, ...) can drive a
    // consumer's resolved light state (Clouds lights, Sun occluders, Moon
    // dynamic lighting). Re-run each consumer's live update so uniforms are
    // re-pushed and resource bakes (the moon's sprite) are re-scheduled; the
    // material stays put. The edited layer itself already ran updateLive.
    if (getLayerRuntimeAdapter(resolvedNode.type)?.getLightSource) {
      forEachRenderableLayer(this.#manifest.nodes, (layer) => {
        if (layer.id === layerId) {
          return;
        }
        const adapter = getLayerRuntimeAdapter(layer.type);
        if (adapter?.consumesLightSources) {
          adapter.updateLive?.(this.#liveUpdateContext, layer);
        }
      });
    }
    this.material.userData.applyTime?.(this.#time);

    return this;
  }

  updateGradientLayer(layerId: string, params: SkyboxGradientParams) {
    return this.updateLayer(layerId, params);
  }

  updateFieldGradientLayer(layerId: string, params: SkyboxFieldGradientParams) {
    return this.updateLayer(layerId, params);
  }

  updateSpotLayer(layerId: string, params: SkyboxSpotParams) {
    return this.updateLayer(layerId, params);
  }

  updateStarfieldLayer(layerId: string, params: SkyboxStarfieldParams) {
    return this.updateLayer(layerId, params);
  }

  updateMoonLayer(layerId: string, params: SkyboxMoonParams) {
    return this.updateLayer(layerId, params);
  }

  setManifest(manifest: SkyboxManifest) {
    const nextManifest = migrateManifestToV2(manifest);
    this.#manifest = nextManifest;
    this.applyGeometry(this.#manifest.geometry ?? this.#geometryOptions);
    syncCloudFieldTextures(this.#manifest, this.#cloudFieldTextures);
    this.syncStarfieldTextures();
    this.syncMoonTextures();
    const renderMode = resolveRenderMode(this.#renderMode);

    // In static mode the installed material is a frozen texture sampler with no updaters, so
    // pushing uniforms into it would be a silent no-op. The manifest changed, so the bake is what
    // has to change: schedule one (debounced, so a burst of edits costs a single bake).
    if (renderMode === "static") {
      this.#staticBake.invalidate();

      return this;
    }

    const nextTopologyKey = createMaterialTopologyKey(
      this.#manifest,
      renderMode,
      this.#editorPresentationEnabled
    );

    if (this.#materialTopologyKey === nextTopologyKey) {
      this.applyLiveManifestUniformUpdates();
      return this;
    }

    this.replaceMaterial(createWebGpuMaterial(
      this.#manifest,
      this.#editorLayerState,
      this.#imageTextures,
      this.#starfieldTextures,
      this.#starfieldScreenTextures,
      new Map(),
      this.#cloudFieldTextures,
      this.#moonTextures,
      this.#editorPresentationEnabled
    ));

    this.#materialTopologyKey = nextTopologyKey;
    this.material.userData.applyTime?.(this.#time);

    return this;
  }

  /**
   * Supply a pre-baked equirect texture instead of letting static mode bake one. Useful when a host
   * has its own bake pipeline or ships the texture as an asset.
   */
  setBakedTexture(texture: THREE.Texture) {
    this.#hostBakedTexture = texture;
    this.replaceMaterial(createBakedMaterialFromTexture(texture));
    this.#materialTopologyKey = null;

    return this;
  }

  /** The layout the current static bake resolved to, or null when not in static mode. */
  getStaticBakeInfo(): StaticBakeInfo | null {
    return this.#staticBake.getInfo();
  }

  /** Memory budget tier for the static bake. Per-device, so it is not stored in the manifest. */
  setStaticQuality(quality: SkyboxStaticBakeQuality) {
    this.#staticBake.setQuality(quality);

    return this;
  }

  /** Override the manifest's authored coverage band. Pass null to fall back to the manifest. */
  setStaticCoverage(coverage: SkyboxCoverageParams | null) {
    this.#staticBake.setCoverage(coverage);

    return this;
  }

  /** Override the manifest's HDR setting for the static bake. Pass null to fall back to it. */
  setStaticHdr(hdr: boolean | null) {
    this.#staticBake.setHdr(hdr);

    return this;
  }

  invalidateBakeCache() {
    invalidateGlobalBakeCache();
    return this;
  }

  dispose() {
    this.#staticBake.dispose();
    this.geometry.dispose();
    this.material.dispose();
    this.disposeOwnedTexture();
    disposeCloudFieldTextures(this.#cloudFieldTextures);
    this.disposeMoonTextures();
    this.disposeStarfieldTextures();
    this.disposeStarfieldGlints();
    this.disposeCloudAtmosphereLuts();
    this.disposeSunCoronaLuts();
  }
}
