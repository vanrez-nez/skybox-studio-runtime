# `skybox-studio-runtime` — module map

The runtime is the **minimal logic an external consumer needs** to render or bake a skybox from a
manifest. It is registry-driven: there are no hardcoded `layer.type === …` branches in the core —
every layer is a self-contained addon, so adding a layer is one file + one `register()` call, with
zero edits to the material builders or composition code.

## Top level (`src/`)

| File | Responsibility |
|---|---|
| `index.ts` | The **public barrel** — the stable API surface (see below). |
| `skybox.ts` | The stateful `Skybox extends THREE.Mesh` class: lifecycle, state, starfield-texture sync, Direct-pipeline live `updateLayer*`, and `setManifest` orchestration. Delegates all material building to `skybox/materials.ts`. |
| `manifest.ts` | Manifest schema + `migrateManifestToV2`. |
| `evaluator.ts` | CPU evaluator (`evaluateSkyboxDirection`) — composes registered layers' `sampleCpu`. |
| `starfield-static.ts` | Procedural star/nebula catalog + CPU sampler (the starfield *generation* source the bakers read). |
| `baking/` | Texture baking, grouped: `bake.ts` (CPU equirect bake), `skybox-gpu-bake.ts` + `starfield-gpu-bake.ts` (offscreen WebGPU bake services), and `starfield-bake-registry.ts` (the bake-service injection point that keeps starfield generation out of the core chunk). |
| `image-placement-transform.ts` / `spot-transform.ts` | Pure placement/param math. |
| `loader/` | Bundle/zip/url loaders (re-uses THREE loaders). |
| `math.ts` | Color/vector primitives. |

## `skybox/` — material + composition runtime (consumed by the `Skybox` class)

| File | Responsibility |
|---|---|
| `materials.ts` | Builds the live **WebGPU** (NodeMaterial/TSL) + **WebGL** (GLSL) materials, the offscreen **equirect GPU-bake** material, the **static** sampler material, and the CPU baked-texture fallback — all manifest-driven through the registry. |
| `static-bake.ts` | The `static` render mode: one-shot GPU bake of the whole composition, epoch-guarded async lifecycle, tone-mapping save/restore, and disposal. |
| `texture-budget.ts` | Texture sizing primitives + the static-bake **memory budget** solver (quality tier → bytes → optimal texel density for the viewport). |
| `coverage.ts` | Sky coverage bands (altitude/azimuth center + span → equirect UV rect), shared by starfield clipping and the static bake. |
| `equirect-orientation.ts` | The single equirect direction↔UV convention, its coverage-aware variants, and the runtime V-orientation probe. |
| `renderer-capabilities.ts` | Hardware probing (`maxTextureDimension2D`, pixel ratio) shared by every budgeted allocation. |
| `composition.ts` | Blend-mode + layer composition codegen (`composeNodesExpression`, `effectExpression`, …) shared by both render paths. |
| `geometry.ts` | Skybox sphere/box geometry builders. |
| `types.ts` | Shared shader-binding / uniform-node types (pure types). |
| `editor-presentation.ts` | Editor-only selection/hover overlay uniforms + rect-overlay shaders, gated by `editorPresentationEnabled` (a standalone consumer never pays for it). |
| `stops.ts` / `colors.ts` | Shared gradient-stop + hex-color → vector helpers. |
| `overlay.ts` | Shared overlay/projection constants. |
| `equirect.ts` | GLSL equirect direction↔UV helpers. |
| `empty-texture.ts` | 1×1 transparent fallback texture. |

## `layer-addons/` — the per-layer registry

| File | Responsibility |
|---|---|
| `registry.ts` | `registerLayerRuntimeAdapter` (merges partial adapters), `getLayerRuntimeAdapter(s)`, `isRegisteredLayerType`. |
| `cpu-sampling.ts` | Shared CPU sampling helpers. |
| `shader-codegen.ts` | Shared GLSL/WGSL literal + expression emitters. |
| `types.ts` | The `WebGpuLayerAdapter` / `LayerGlslAdapter` contracts. |
| `builtins/<type>.ts` | **Self-contained** gradient, field-gradient, image, spot, starfield adapters — each registers its CPU + WGSL + GLSL halves in one `register()` call. |
| `builtins/index.ts` | Imports every builtin for its registration side effect. |

## Adding a layer

1. Create `layer-addons/builtins/<type>.ts`.
2. Call `registerLayerRuntimeAdapter({ type, sampleCpu, updateLive, wgsl?, glsl?, getTopologyKey?, wgslEditorOverlay?, isAnimated? })`.
3. Add it to `builtins/index.ts`.

If the layer's appearance depends on host time (i.e. its `wgsl.updateTime` moves something), it
**must** implement `isAnimated` — that is what `Skybox.isAnimated()` reports to hosts deciding
whether to run an animation loop, and a layer that omits it will render frozen.

## Render modes

`Skybox.setRenderMode()` takes `"dynamic"` or `"static"` (the older `auto` / `live-webgpu` /
`live-webgl` / `baked-texture` strings still resolve to those two).

- **`dynamic`** — the live layer composition. The host drives `Skybox.update(seconds)` once per
  frame; `Skybox.isAnimated()` says whether that loop is needed at all.
- **`static`** — the whole composition is GPU-baked once into an equirect render target and the dome
  swaps to a sampler material with no updaters. `update()` becomes a no-op, starfield glint targets
  are freed, and nothing touches the skybox per frame. Texture size comes from a **memory budget**
  (`setStaticQuality`), not a fixed resolution: the solver picks the sharpest texture the current
  viewport can actually resolve, then clamps against the tier budget and the hardware limit.
  `setStaticCoverage` (or the manifest's `staticBake.coverage`) restricts the bake to a band of sky.

No edits to `skybox.ts`, `materials.ts`, `composition.ts`, or the evaluator. See
`tests/registry.test.ts` for a proof that a brand-new type composes end-to-end.

## Public API (the `index.ts` barrel)

The stable surface is everything re-exported from `index.ts` — notably `Skybox`,
`createBakedSkyboxTexture`, `createSkyboxGeometry`, `evaluateSkyboxDirection`, `migrateManifestToV2`,
the loaders, and the `registerLayerRuntimeAdapter` / `getLayerRuntimeAdapter` / `isRegisteredLayerType`
registry entry points. Internal `skybox/*` and `layer-addons/builtins/*` modules are **not** part of
the stability boundary — import from the package root.
