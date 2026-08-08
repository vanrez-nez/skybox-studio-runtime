// Static render mode: bake the whole layer composition once into an equirect render target, swap
// the dome onto a near-free sampler material, and then touch nothing per frame.
//
// This lives beside `Skybox` rather than inside it because the lifecycle is genuinely intricate —
// an async bake with an epoch guard, borrowed renderer state that must be restored, and several
// one-shot GPU resources that leak if a toggle drops one — and because keeping it separate makes it
// testable against a fake renderer.

import * as THREE from "three";

import {
  createSkyboxGpuBakeService,
  type SkyboxGpuBakeService,
  type SkyboxGpuBakeTarget,
} from "../baking/skybox-gpu-bake";
import { createStarfieldBakeService } from "../baking/starfield-bake-registry";
import type { StarfieldGpuBakeService } from "../baking/starfield-gpu-bake";
import { disposeStarfieldTexture } from "../layer-addons/builtins/starfield";
import type {
  SkyboxManifestV2,
  SkyboxStarfieldParams,
  SkyboxStaticBakeQuality,
} from "../manifest";
import { normalizeSkyboxCoverage, type SkyboxCoverageParams } from "./coverage";
import { resolveEquirectOrientation } from "./equirect-orientation";
import { createStaticSkyMaterial, forEachRenderableLayer } from "./materials";
import { rendererMaxTextureSize } from "./renderer-capabilities";
import {
  createStaticBakeLayout,
  DEFAULT_STATIC_BAKE_QUALITY,
  normalizeStaticBakeQuality,
  shouldRelayoutStaticBake,
  STATIC_BAKE_QUALITY_PRESETS,
  type StaticBakeLayout,
  type StaticBakeViewport,
} from "./texture-budget";
import type { RuntimeMaterial, SupportedRenderer } from "./types";

/** Matches the debounce the starfield and moon resource bakes already use. */
const REBAKE_DEBOUNCE_MS = 150;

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

type ActiveBake = {
  baked: SkyboxGpuBakeTarget;
  info: StaticBakeInfo;
  remainder: SkyboxGpuBakeTarget | null;
};

export class SkyboxStaticBake {
  #active: ActiveBake | null = null;
  #coverageOverride: SkyboxCoverageParams | null = null;
  #enabled = false;
  // Every enter/exit bumps this. An async bake that completes against a stale epoch is dropped,
  // otherwise rapid static<->dynamic toggling installs a dead texture over the live material.
  #epoch = 0;
  #hdrOverride: boolean | null = null;
  #host: StaticBakeHost;
  #quality: SkyboxStaticBakeQuality = DEFAULT_STATIC_BAKE_QUALITY;
  #service: SkyboxGpuBakeService | null = null;
  #timeout: ReturnType<typeof setTimeout> | null = null;

  constructor(host: StaticBakeHost) {
    this.#host = host;
  }

  getInfo(): StaticBakeInfo | null {
    return this.#active?.info ?? null;
  }

  isActive() {
    return this.#active !== null;
  }

  setQuality(quality: SkyboxStaticBakeQuality) {
    const next = normalizeStaticBakeQuality(quality);

    if (next === this.#quality) {
      return;
    }

    this.#quality = next;
    this.invalidate();
  }

  setCoverage(coverage: SkyboxCoverageParams | null) {
    this.#coverageOverride = coverage;
    this.invalidate();
  }

  setHdr(hdr: boolean | null) {
    this.#hdrOverride = hdr;
    this.invalidate();
  }

  /**
   * Whether static mode is the active render mode. Settings changes are recorded either way, but
   * only trigger a bake while enabled — otherwise `setStaticQuality`/`setStaticCoverage` called
   * from a host's UI while running dynamic would bake and replace the live material behind its back.
   */
  setEnabled(enabled: boolean) {
    this.#enabled = enabled;
  }

  /** Re-bake after a manifest or settings change, coalescing bursts of edits into one bake. */
  invalidate() {
    if (!this.#enabled) {
      return;
    }

    this.schedule();
  }

  /** Re-solve for a new viewport; re-bake only if the solved texture actually changes enough. */
  resolveViewport() {
    if (!this.#active) {
      return;
    }

    if (shouldRelayoutStaticBake(this.#active.info, this.solveLayout())) {
      this.schedule();
    }
  }

  schedule() {
    if (this.#timeout) {
      clearTimeout(this.#timeout);
    }

    this.#timeout = setTimeout(() => {
      this.#timeout = null;
      void this.enter();
    }, REBAKE_DEBOUNCE_MS);
  }

  solveLayout(): StaticBakeLayout {
    const authored = this.#host.getManifest().staticBake;
    const quality = this.#quality;

    return createStaticBakeLayout({
      budgetBytes: STATIC_BAKE_QUALITY_PRESETS[quality].budgetBytes,
      coverage: this.#coverageOverride ?? authored?.coverage,
      hdr: this.#hdrOverride ?? authored?.hdr ?? false,
      maxTextureSize: rendererMaxTextureSize(this.#host.getRenderer()),
      // Mipmaps are WRONG for an equirect and must stay off. The GPU picks a mip level from the
      // screen-space derivative of the sampling UV, and an equirect UV has two places where that
      // derivative is meaningless:
      //   - the poles, where all 360 degrees of longitude collapse to a point, so |du/dx| explodes
      //     and the smallest mip is selected -> the pole smears into a starburst singularity;
      //   - the +/-180 azimuth seam, where atan2 wraps and u jumps by 1.0 across one pixel -> a
      //     blurred line straight down the sky.
      // Bright features near either also pull in coarse mips, which reads as rectangular blur boxes.
      // The solver already targets ~1 texel per screen pixel, so there is little to gain and a lot
      // to lose. `LinearFilter` alone is derivative-independent and clean everywhere.
      mipmapped: false,
      quality,
      viewport: this.#host.getViewport(),
    });
  }

  async enter(): Promise<void> {
    if (!this.#enabled) {
      return;
    }

    const epoch = ++this.#epoch;
    const renderer = this.#host.getRenderer();

    if (!renderer) {
      this.#host.dispatchStaticBakeEvent("staticbakeerror", {
        error: new Error("Static render mode requires a renderer. Call setRenderer() first."),
      });

      return;
    }

    this.#service ??= createSkyboxGpuBakeService(renderer);

    if (!this.#service) {
      this.#host.dispatchStaticBakeEvent("staticbakeerror", {
        error: new Error("Static render mode requires a renderer with render-target support."),
      });

      return;
    }

    const layout = this.solveLayout();

    this.#host.dispatchStaticBakeEvent("staticbakestart", { layout });

    const startedAt = now();
    // Stars normally render as a per-frame screen-space glint pass, so the live equirect bake omits
    // them. A static bake has no such pass — bake them into the texture or they silently vanish.
    const starfield = this.bakeStarfieldWithStars(layout);
    let moonTextures = new Map<string, THREE.Texture>();

    try {
      // Moon has no CPU sampler and bakes through its own compute service, so it must be prepared
      // before the composition bake can composite it.
      //
      // `prepareMoonTextures` sizes the sprite as `angularSize / PI * height`, i.e. it expects the
      // height of a FULL-SPHERE equirect. `layout.height` is only the clipped band, so pass the
      // equivalent full-sphere height — otherwise an upper-half bake picks a moon texture at half
      // the resolution it should and the moon comes out visibly soft.
      const fullSphereHeight = layout.height / Math.max(1e-6, layout.coverageUvSize.y);

      moonTextures = await this.#service.prepareMoonTextures(
        this.#host.getManifest(),
        fullSphereHeight
      );

      if (this.isStale(epoch)) {
        return;
      }

      const { flipV } = await resolveEquirectOrientation(renderer);

      if (this.isStale(epoch)) {
        return;
      }

      const baked = this.renderBake(layout, moonTextures, starfield.textures, flipV);
      const remainder =
        layout.remainderHeight > 0
          ? this.renderRemainder(layout, moonTextures, starfield.textures, flipV)
          : null;

      if (this.isStale(epoch)) {
        baked.dispose();
        remainder?.dispose();

        return;
      }

      const material = createStaticSkyMaterial({
        coverage: normalizeSkyboxCoverage(layout.coverage),
        remainderTexture: remainder?.target.texture ?? null,
        // Deliberately the render target's own texture, sampled directly. NEVER flag `needsUpdate`
        // on it — that re-initialises the texture from its (null) image and wipes the bake.
        texture: baked.target.texture,
      });

      this.disposeActive();
      this.#active = {
        baked,
        info: { ...layout, bakeDurationMs: now() - startedAt },
        remainder,
      };
      this.#host.installStaticMaterial(material as RuntimeMaterial);
      this.#host.dispatchStaticBakeEvent("staticbakechange", { info: this.#active.info });
    } catch (error) {
      this.#host.dispatchStaticBakeEvent("staticbakeerror", { error });
    } finally {
      // One-shot inputs: the composition has already sampled them into the target.
      starfield.dispose();
      moonTextures.clear();
    }
  }

  exit() {
    this.#enabled = false;
    // Bump first so any bake still in flight lands stale and disposes itself.
    this.#epoch += 1;

    if (this.#timeout) {
      clearTimeout(this.#timeout);
      this.#timeout = null;
    }

    const wasActive = this.#active !== null;

    this.disposeActive();

    if (wasActive) {
      this.#host.restoreLiveMaterial();
      this.#host.dispatchStaticBakeEvent("staticbakechange", { info: null });
    }
  }

  dispose() {
    this.exit();
    this.#service?.dispose();
    this.#service = null;
  }

  private isStale(epoch: number) {
    return epoch !== this.#epoch;
  }

  private disposeActive() {
    this.#active?.baked.dispose();
    this.#active?.remainder?.dispose();
    this.#active = null;
  }

  /**
   * Render the composition into the coverage band. Tone mapping is forced off for the duration:
   * `bakeRenderTarget` renders through the host renderer, so with tone mapping active the sRGB
   * target would store already-tone-mapped values that the main pass then tone-maps AGAIN, visibly
   * crushing the sky. Per-material `toneMapped = false` is a no-op under a WebGPU node pipeline, so
   * this save/restore is the only lever. It brackets a synchronous render, so no main frame can
   * observe the change.
   */
  private renderBake(
    layout: StaticBakeLayout,
    moonTextures: Map<string, THREE.Texture>,
    starfieldTextures: Map<string, THREE.Texture>,
    flipV: boolean
  ): SkyboxGpuBakeTarget {
    return this.withoutToneMapping(() =>
      this.#service!.bakeRenderTarget(this.#host.getManifest(), {
        cloudFieldTextures: this.#host.getCloudFieldTextures(),
        coverage: layout.coverage,
        flipY: flipV,
        generateMipmaps: layout.mipmapped,
        hdr: layout.hdr,
        height: layout.height,
        imageTextures: this.#host.getImageTextures(),
        moonTextures,
        starfieldTextures,
        width: layout.width,
      })
    );
  }

  /**
   * A tiny full-sphere bake used only outside a clipped band, so looking past the covered sky shows
   * real (if soft) sky instead of a smear of clamped edge texels. 64x32 is ~8 KB.
   */
  private renderRemainder(
    layout: StaticBakeLayout,
    moonTextures: Map<string, THREE.Texture>,
    starfieldTextures: Map<string, THREE.Texture>,
    flipV: boolean
  ): SkyboxGpuBakeTarget {
    return this.withoutToneMapping(() =>
      this.#service!.bakeRenderTarget(this.#host.getManifest(), {
        cloudFieldTextures: this.#host.getCloudFieldTextures(),
        flipY: flipV,
        height: layout.remainderHeight,
        imageTextures: this.#host.getImageTextures(),
        moonTextures,
        starfieldTextures,
        width: layout.remainderHeight * 2,
      })
    );
  }

  private withoutToneMapping<T>(render: () => T): T {
    const gpu = this.#host.getRenderer() as unknown as {
      toneMapping?: THREE.ToneMapping;
      toneMappingExposure?: number;
    } | null;

    if (!gpu || gpu.toneMapping === undefined) {
      return render();
    }

    const previousToneMapping = gpu.toneMapping;
    const previousExposure = gpu.toneMappingExposure;

    gpu.toneMapping = THREE.NoToneMapping;

    try {
      return render();
    } finally {
      gpu.toneMapping = previousToneMapping;
      gpu.toneMappingExposure = previousExposure;
    }
  }

  /**
   * Bake each starfield layer's equirect WITH its stars, through a service instance of our own so
   * the live nebula-only cache is untouched. `viewport: null` is deliberate — it is the same
   * configuration the export bakes use, giving stars a fixed angular (rather than fixed pixel) size,
   * which is the only thing that makes sense in a texture nothing re-renders.
   */
  private bakeStarfieldWithStars(layout: StaticBakeLayout) {
    const textures = new Map<string, THREE.Texture>();
    let service: StarfieldGpuBakeService | null = null;

    try {
      service = createStarfieldBakeService(this.#host.getRenderer());
    } catch {
      service = null;
    }

    if (service?.bakeTexture) {
      forEachRenderableLayer(this.#host.getManifest().nodes, (layer) => {
        if (layer.type !== "starfield") {
          return;
        }

        const params = layer.params as SkyboxStarfieldParams;
        const key = service!.createBakeKey(params, layout.width, null);

        textures.set(layer.id, service!.bakeTexture(params, key, layout.width, null));
      });
    }

    return {
      dispose: () => {
        textures.forEach((texture) => disposeStarfieldTexture(texture));
        textures.clear();
        service?.dispose();
      },
      textures,
    };
  }
}

function now() {
  return typeof performance !== "undefined" ? performance.now() : Date.now();
}
