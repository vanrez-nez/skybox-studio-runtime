import { describe, expect, it, vi } from "vitest";
import * as THREE from "three";

import { createDefaultSkyboxCloudsParams } from "../layer-addons/builtins/clouds";
import { getLayerRuntimeAdapter, registerLayerRuntimeAdapter } from "../layer-addons/registry";
import { createDefaultSunParams } from "../sun-transform";
import { createMaterialTopologyKey, resolveRenderMode } from "../skybox/materials";
import { SKYBOX_COVERAGE_PRESETS } from "../skybox/coverage";
import { registerStarfieldBakeServiceFactory } from "../baking/starfield-bake-registry";
import { createStarfieldGpuBakeService } from "../baking/starfield-gpu-bake";
import type { SkyboxManifestNode, SkyboxManifestV2 } from "../manifest";
import { Skybox } from "../skybox";
// Registers the starfield bake-service factory + CPU sampler (it is code-split out of the core).
import { DEFAULT_STARFIELD_PARAMS } from "../starfield";

function manifestOf(...nodes: SkyboxManifestNode[]): SkyboxManifestV2 {
  return {
    composition: { mode: "alpha-over", order: "bottom-to-top" },
    geometry: { type: "box" },
    nodes,
    version: 2,
  };
}

function cloudsNode(motionMode: "static" | "dynamic", enabled = true): SkyboxManifestNode {
  return {
    blendMode: "normal",
    enabled,
    id: "clouds",
    name: "Clouds",
    opacity: 100,
    params: { ...createDefaultSkyboxCloudsParams(), motionMode },
    type: "clouds",
  };
}

function gradientNode(): SkyboxManifestNode {
  return {
    blendMode: "normal",
    enabled: true,
    id: "sky",
    name: "Sky",
    opacity: 100,
    params: {
      mode: "linear",
      rotation: 0,
      stops: [
        { color: "#000000", location: 0, midpoint: 50, opacity: 100 },
        { color: "#ffffff", location: 100, midpoint: 50, opacity: 100 },
      ],
    },
    type: "gradient",
  };
}

// `Skybox.isAnimated()` is what tells a host whether to run a rAF loop at all. It has to be
// registry-driven — the core must never branch on `layer.type` — so these lock in both the answer
// and the mechanism.
describe("registry-driven animation", () => {
  it("reports dynamic clouds as animated", () => {
    const skybox = new Skybox().fromManifest(manifestOf(cloudsNode("dynamic")));

    expect(skybox.isAnimated()).toBe(true);
    skybox.dispose();
  });

  it("reports static clouds as not animated", () => {
    const skybox = new Skybox().fromManifest(manifestOf(cloudsNode("static")));

    expect(skybox.isAnimated()).toBe(false);
    skybox.dispose();
  });

  it("ignores disabled animated layers", () => {
    const skybox = new Skybox().fromManifest(manifestOf(cloudsNode("dynamic", false)));

    expect(skybox.isAnimated()).toBe(false);
    skybox.dispose();
  });

  it("ignores animated layers nested in a disabled group", () => {
    const skybox = new Skybox().fromManifest(
      manifestOf({
        blendMode: "normal",
        children: [cloudsNode("dynamic")],
        enabled: false,
        id: "group",
        name: "Group",
        opacity: 100,
        type: "group",
      }),
    );

    expect(skybox.isAnimated()).toBe(false);
    skybox.dispose();
  });

  it("reports a sun layer as animated (its corona seed drifts every tick)", () => {
    const skybox = new Skybox().fromManifest(
      manifestOf({
        blendMode: "normal",
        enabled: true,
        id: "sun",
        name: "Sun",
        opacity: 100,
        params: createDefaultSunParams(),
        type: "sun",
      }),
    );

    expect(skybox.isAnimated()).toBe(true);
    expect(getLayerRuntimeAdapter("sun")?.isAnimated).toBeTypeOf("function");
    skybox.dispose();
  });

  it("reports a gradient-only manifest as not animated", () => {
    const skybox = new Skybox().fromManifest(manifestOf(gradientNode()));

    expect(skybox.isAnimated()).toBe(false);
    skybox.dispose();
  });

  // The mechanism, not just the answer: a layer type the core has never heard of can opt into the
  // animation loop with no edits to skybox.ts.
  it("honours isAnimated on a newly registered layer type", () => {
    registerLayerRuntimeAdapter({
      type: "test-animated",
      isAnimated: () => true,
      sampleCpu: () => [0, 0, 0, 0],
      updateLive: () => {},
    });

    const skybox = new Skybox().fromManifest(
      manifestOf({
        blendMode: "normal",
        enabled: true,
        id: "custom",
        name: "Custom",
        opacity: 100,
        params: {},
        type: "test-animated",
      }),
    );

    expect(skybox.isAnimated()).toBe(true);
    skybox.dispose();
  });
});

describe("update()", () => {
  it("pushes host time to dynamic clouds", () => {
    const skybox = new Skybox().fromManifest(manifestOf(cloudsNode("dynamic")));

    skybox.load();
    skybox.update(12.5);

    expect(cloudsTimeUniform(skybox)).toBe(12.5);
    skybox.dispose();
  });

  it("leaves the time uniform alone for static clouds", () => {
    const skybox = new Skybox().fromManifest(manifestOf(cloudsNode("static")));

    skybox.load();
    const before = cloudsTimeUniform(skybox);
    skybox.update(12.5);

    expect(cloudsTimeUniform(skybox)).toBe(before);
    skybox.dispose();
  });
});

function cloudsTimeUniform(skybox: Skybox): number | undefined {
  const runtime = skybox.material.userData.webGpuLayerRuntime?.adapters?.get("clouds");

  return runtime?.uniforms?.[0]?.time?.value as number | undefined;
}

function starfieldNode(clip?: SkyboxManifestNode["params"]): SkyboxManifestNode {
  return {
    blendMode: "screen",
    enabled: true,
    id: "stars",
    name: "Stars",
    opacity: 100,
    params: { ...DEFAULT_STARFIELD_PARAMS, ...(clip ? { clip } : {}) },
    type: "starfield",
  };
}

/** Minimal renderer with just the surface the bake path duck-types against. */
function fakeRenderer(maxTextureSize = 8192) {
  let renderTarget: THREE.RenderTarget | null = null;
  let clearAlpha = 0;
  const clearColor = new THREE.Color(0);
  const toneMappingDuringRender: THREE.ToneMapping[] = [];
  const renderer = {
    autoClear: true,
    backend: { device: { limits: { maxTextureDimension2D: maxTextureSize } } },
    clear: vi.fn(),
    getClearAlpha: () => clearAlpha,
    getClearColor: (target: THREE.Color) => target.copy(clearColor),
    getPixelRatio: () => 1,
    getRenderTarget: () => renderTarget,
    isWebGPURenderer: true,
    render: vi.fn(() => {
      toneMappingDuringRender.push(renderer.toneMapping);
    }),
    setClearColor: (color: THREE.ColorRepresentation, alpha = 1) => {
      clearColor.set(color);
      clearAlpha = alpha;
    },
    setRenderTarget: (target: THREE.RenderTarget | null) => {
      renderTarget = target;
    },
    toneMapping: THREE.ACESFilmicToneMapping as THREE.ToneMapping,
    toneMappingExposure: 1.3,
    toneMappingDuringRender,
  };

  return renderer;
}

/** Let the debounced/async bake settle. */
async function settle(ms = 250) {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

describe("render mode resolution", () => {
  it("maps legacy mode strings onto the two real modes", () => {
    expect(resolveRenderMode("auto")).toBe("dynamic");
    expect(resolveRenderMode("live-webgpu")).toBe("dynamic");
    expect(resolveRenderMode("live-webgl")).toBe("dynamic");
    expect(resolveRenderMode("dynamic")).toBe("dynamic");
    expect(resolveRenderMode("baked-texture")).toBe("static");
    expect(resolveRenderMode("static")).toBe("static");
  });

  // Without this the material swap is unrecoverable: setManifest early-returns on an unchanged key
  // and setRenderMode no-ops on an unchanged mode, so the static material would never be replaced.
  it("makes the mode part of the material topology key", () => {
    const manifest = manifestOf(gradientNode());

    expect(createMaterialTopologyKey(manifest, "static", false)).not.toBe(
      createMaterialTopologyKey(manifest, "dynamic", false)
    );
  });

  // The blend expression is specialized into the generated WGSL, so a blend-mode edit must change
  // the topology key — otherwise setManifest would take the uniform path and keep the old shader.
  it("makes each node's blend mode part of the material topology key", () => {
    const normal = manifestOf(gradientNode());
    const screen = manifestOf({ ...gradientNode(), blendMode: "screen" });

    expect(createMaterialTopologyKey(normal, "dynamic", false)).not.toBe(
      createMaterialTopologyKey(screen, "dynamic", false)
    );
  });

  it("reports static mode as not animated even with dynamic clouds", () => {
    const skybox = new Skybox().fromManifest(manifestOf(cloudsNode("dynamic")));

    skybox.load();
    expect(skybox.isAnimated()).toBe(true);

    skybox.setRenderMode("static");
    expect(skybox.isAnimated()).toBe(false);
    expect(skybox.getRenderMode()).toBe("static");

    skybox.dispose();
  });
});

describe("static bake", () => {
  it("bakes the composition and swaps to a sampler material", async () => {
    const renderer = fakeRenderer();
    const skybox = new Skybox()
      .setRenderer(renderer as never)
      .fromManifest(manifestOf(gradientNode(), cloudsNode("dynamic")));

    skybox.load();
    const liveMaterial = skybox.material;

    skybox.setRenderMode("static");
    await settle();

    const info = skybox.getStaticBakeInfo();

    expect(info).not.toBeNull();
    expect(skybox.material).not.toBe(liveMaterial);
    // The static material carries no live updaters at all — that is what "nothing per frame" means.
    expect(skybox.material.userData.applyTime).toBeUndefined();
    expect(info!.width).toBeGreaterThan(0);
    expect(info!.bytes).toBeLessThanOrEqual(info!.budgetBytes);

    skybox.dispose();
  });

  // Tone-mapping the bake AND the main pass crushes the sky. Per-material `toneMapped = false` is a
  // no-op under a WebGPU node pipeline, so this save/restore is the only lever.
  it("disables tone mapping during the bake and restores it after", async () => {
    const renderer = fakeRenderer();
    const skybox = new Skybox()
      .setRenderer(renderer as never)
      .fromManifest(manifestOf(gradientNode()));

    skybox.load();
    skybox.setRenderMode("static");
    await settle();

    expect(renderer.toneMappingDuringRender.length).toBeGreaterThan(0);
    renderer.toneMappingDuringRender.forEach((value) => {
      expect(value).toBe(THREE.NoToneMapping);
    });
    expect(renderer.toneMapping).toBe(THREE.ACESFilmicToneMapping);
    expect(renderer.toneMappingExposure).toBe(1.3);

    skybox.dispose();
  });

  // Mipmaps are wrong for an equirect: the GPU picks a mip from the screen-space UV derivative, and
  // an equirect UV is degenerate at the poles (all longitudes collapse to a point) and discontinuous
  // at the +/-180 seam (atan2 wraps, so u jumps by 1 across one pixel). Both pull in the coarsest
  // mip, which shows up as a starburst at the pole and a blurred line down the sky.
  it("never mipmaps the equirect bake", async () => {
    const renderer = fakeRenderer();
    const skybox = new Skybox()
      .setRenderer(renderer as never)
      .fromManifest(manifestOf(gradientNode()));

    skybox.load();
    skybox.setRenderMode("static");
    await settle();

    expect(skybox.getStaticBakeInfo()!.mipmapped).toBe(false);

    skybox.dispose();
  });

  it("passes the coverage band and solved size to the bake", async () => {
    const upperHalf = SKYBOX_COVERAGE_PRESETS.find((preset) => preset.id === "upper-half")!.coverage;
    const renderer = fakeRenderer();
    const skybox = new Skybox()
      .setRenderer(renderer as never)
      .fromManifest({ ...manifestOf(gradientNode()), staticBake: { coverage: upperHalf } });

    skybox.load();
    skybox.setRenderMode("static");
    await settle();

    const info = skybox.getStaticBakeInfo()!;

    expect(info.coverage).toEqual(upperHalf);
    expect(info.coverageFraction).toBeCloseTo(0.5, 3);
    // A clipped band needs the tiny full-sphere fallback so looking below it is not a smear.
    expect(info.remainderHeight).toBeGreaterThan(0);

    skybox.dispose();
  });

  it("restores the live material and resumes animation on exit", async () => {
    const renderer = fakeRenderer();
    const skybox = new Skybox()
      .setRenderer(renderer as never)
      .fromManifest(manifestOf(gradientNode(), cloudsNode("dynamic")));

    skybox.load();
    skybox.setRenderMode("static");
    await settle();
    expect(skybox.material.userData.applyTime).toBeUndefined();

    skybox.setRenderMode("dynamic");

    expect(skybox.getStaticBakeInfo()).toBeNull();
    expect(skybox.material.userData.applyTime).toBeTypeOf("function");
    expect(skybox.isAnimated()).toBe(true);

    skybox.update(4);
    expect(cloudsTimeUniform(skybox)).toBe(4);

    skybox.dispose();
  });

  it("drops a stale bake when toggled back before it lands", async () => {
    const renderer = fakeRenderer();
    const skybox = new Skybox()
      .setRenderer(renderer as never)
      .fromManifest(manifestOf(gradientNode()));

    skybox.load();
    const changes: unknown[] = [];
    skybox.addEventListener("staticbakechange" as never, (event) => changes.push(event));

    skybox.setRenderMode("static");
    skybox.setRenderMode("dynamic");
    await settle();

    // The in-flight bake must not install itself over the restored live material.
    expect(skybox.getStaticBakeInfo()).toBeNull();
    expect(skybox.material.userData.applyTime).toBeTypeOf("function");

    skybox.dispose();
  });

  it("re-bakes to an identical layout across repeated toggles", async () => {
    const renderer = fakeRenderer();
    const skybox = new Skybox()
      .setRenderer(renderer as never)
      .fromManifest(manifestOf(gradientNode()));

    skybox.load();
    skybox.setRenderMode("static");
    await settle();
    const first = skybox.getStaticBakeInfo()!;

    skybox.setRenderMode("dynamic");
    skybox.setRenderMode("static");
    await settle();
    const second = skybox.getStaticBakeInfo()!;

    expect(second.width).toBe(first.width);
    expect(second.height).toBe(first.height);
    expect(second.bytes).toBe(first.bytes);
    expect(second.reason).toBe(first.reason);

    skybox.dispose();
  });

  // Stars normally come from a per-frame screen-space glint pass that static mode deliberately
  // stops, which is why the LIVE equirect bake omits them (`starsOmitted: true`). A static bake that
  // reused that setting would lose every star silently, so it must bake its own stars-included
  // textures. Spy on the injected factory to prove which options actually reach the service.
  it("bakes starfield textures with stars included, not the live nebula-only ones", async () => {
    const bakeCalls: Array<{ options: unknown; viewport: unknown }> = [];
    // Wrap the REAL factory (not the registry's dispatcher, which would recurse into itself).
    const realFactory = createStarfieldGpuBakeService;

    registerStarfieldBakeServiceFactory((renderer) => {
      const service = realFactory(renderer);

      if (!service) {
        return service;
      }

      const originalKey = service.createBakeKey.bind(service);

      service.createBakeKey = (params, width, viewport, options) => {
        bakeCalls.push({ options, viewport });

        return originalKey(params, width, viewport, options);
      };

      return service;
    });

    try {
      const renderer = fakeRenderer();
      const skybox = new Skybox()
        .setRenderer(renderer as never)
        .fromManifest(manifestOf(gradientNode(), starfieldNode()));

      skybox.load();
      // Live mode bakes nebula-only; clear so the assertions below only see the static bake.
      await settle();
      bakeCalls.length = 0;

      skybox.setRenderMode("static");
      await settle();

      expect(skybox.getStaticBakeInfo()).not.toBeNull();
      expect(bakeCalls.length).toBeGreaterThan(0);
      bakeCalls.forEach((call) => {
        // No `starsOmitted` — the stars must be in the texture.
        expect((call.options as { starsOmitted?: boolean } | undefined)?.starsOmitted).toBeFalsy();
        // No viewport — stars get a fixed ANGULAR size, the only thing meaningful in a texture
        // nothing re-renders (a fixed PIXEL size would be baked to one specific window height).
        expect(call.viewport ?? null).toBeNull();
      });
      // Glints are the per-frame path; static mode must have none left.
      expect(skybox.material.userData.applyStarfieldScreenTextures).toBeUndefined();

      skybox.dispose();
    } finally {
      registerStarfieldBakeServiceFactory(realFactory);
    }
  });
});
