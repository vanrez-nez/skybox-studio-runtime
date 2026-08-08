export { createSkyboxGeometry, createSkyboxWireGeometry } from "./skybox/geometry";
export {
  DEFAULT_SKYBOX_CLOUDS_PARAMS,
  FULL_MOON_SKYBOX_CLOUDS_PARAMS,
  cloneSkyboxCloudsParams,
  createDefaultSkyboxCloudsParams,
} from "./layer-addons/builtins/clouds";
export { createBakedSkyboxTexture } from "./skybox/materials";
export { Skybox } from "./skybox";
export {
  bakeSkyboxImageData,
  createBakeCacheKey,
  DEFAULT_BAKE_WIDTH,
  invalidateBakeCache,
  resolveBakeOptions,
} from "./baking/bake";
export type { BakedSkyboxImageData, SkyboxImageBakeOptions } from "./baking/bake";
export { createSkyboxGpuBakeService, SkyboxGpuBakeService } from "./baking/skybox-gpu-bake";
export type { SkyboxGpuBakeTarget } from "./baking/skybox-gpu-bake";
export type { StarGlintViewport } from "./baking/starfield-gpu-bake";
// Static render mode: sky coverage, hardware probing, and the texture budget solver.
export {
  DEFAULT_SKYBOX_COVERAGE,
  isFullSkyboxCoverage,
  normalizeSkyboxClip,
  normalizeSkyboxCoverage,
  SKYBOX_COVERAGE_CONTROLS,
  SKYBOX_COVERAGE_PRESETS,
} from "./skybox/coverage";
export type {
  SkyboxCoverage,
  SkyboxCoverageParams,
  SkyboxCoveragePresetId,
} from "./skybox/coverage";
export {
  DEFAULT_MAX_TEXTURE_SIZE,
  rendererMaxTextureSize,
  rendererPixelRatio,
} from "./skybox/renderer-capabilities";
export {
  alignTexels,
  createStaticBakeLayout,
  createStaticBakeLayoutKey,
  DEFAULT_STATIC_BAKE_QUALITY,
  estimateTextureBytes,
  getStaticBakeQualityPreset,
  idealEquirectHeightForViewport,
  normalizeStaticBakeQuality,
  shouldRelayoutStaticBake,
  STATIC_BAKE_QUALITY_PRESETS,
} from "./skybox/texture-budget";
export type {
  StaticBakeLayout,
  StaticBakeLayoutReason,
  StaticBakeViewport,
} from "./skybox/texture-budget";
export type { StaticBakeInfo } from "./skybox/static-bake";
export {
  COVERAGE_EDGE_FALLOFF_DEG,
  resolveEquirectOrientation,
} from "./skybox/equirect-orientation";
export {
  blendChannel,
  clamp,
  compositeBlendChannel,
  compositeOver,
  linearChannelToSrgb,
  linearRgbToSrgbBytes,
  parseHexColor,
  srgbChannelToLinear,
} from "./math";
export {
  createAngularDecalPlacement,
  createImagePlacementTangents,
  directionFromPosition,
  IMAGE_PLACEMENT_ELEVATION_LIMIT,
  normalizeImagePlacement,
  normalizeVector,
  placementFromPosition,
  placementFromRotation,
  placementFromScale,
  positionFromPlacement,
  projectDirectionToImageUv,
  rotationFromPlacement,
  scaleFromPlacement,
  type ImageProjectionUv,
  type Point2,
  type VectorTuple,
} from "./image-placement-transform";
export {
  createDefaultSpotParams,
  DEFAULT_SPOT_BASE_ANGULAR_RADIUS,
  normalizeSpotParams,
  positionFromSpot,
  radiusScaleFromSpot,
  spotContainsDirection,
  spotFromPosition,
  spotFromRadiusScale,
} from "./spot-transform";
export {
  createDefaultSunParams,
  DEFAULT_SUN_BASE_ANGULAR_RADIUS,
  normalizeSunParams,
  positionFromSun,
  radiusScaleFromSun,
  sunContainsDirection,
  sunFromPosition,
  sunFromRadiusScale,
} from "./sun-transform";
export {
  computeSunEclipseCoverage,
  computeSunEclipseGeometry,
  computeSunLightSource,
  SUN_LIGHT_INTENSITY_SCALE_MAX,
  type SunEclipseGeometry,
} from "./layer-addons/builtins/sun/eclipse";
// Starfield generation (procedural catalog + GPU bake + CPU sampler) moved to the
// `skybox-studio-runtime/starfield` entry to keep it out of the core bundle. See `starfield.ts`.
export { evaluateSkyboxDirection } from "./evaluator";
export {
  getLayerRuntimeAdapter,
  getLayerRuntimeAdapters,
  isRegisteredLayerType,
  registerLayerRuntimeAdapter,
} from "./layer-addons";
export type {
  LayerCpuSampleContext,
  LayerLiveUpdateContext,
  LayerRuntimeAdapter,
  WebGpuCompositionRuntime,
  WebGpuLayerAdapter,
  WebGpuLayerAdapterRuntime,
  WebGpuLayerExpressionContext,
  WebGpuLayerSampleContext,
  WebGpuLayerSampleNodes,
} from "./layer-addons";
export type {
  SkyboxBakeOptions,
  SkyboxCloudFieldParams,
  SkyboxCloudLayerParams,
  SkyboxCloudLightParams,
  SkyboxCloudMotionMode,
  SkyboxCloudsLayer,
  SkyboxCloudsParams,
  SkyboxCompositionMode,
  SkyboxCompositionOrder,
  SkyboxEffectType,
  SkyboxFieldGradientAnchor,
  SkyboxFieldGradientMode,
  SkyboxFieldGradientParams,
  SkyboxGradientMode,
  SkyboxGradientParams,
  SkyboxGradientStop,
  SkyboxGeometryOptions,
  SkyboxGeometryType,
  SkyboxImageParams,
  SkyboxMoonLayer,
  SkyboxMoonParams,
  SkyboxMoonPhotometryModel,
  SkyboxMoonResolutionMode,
  SkyboxMoonStyle,
  SkyboxImagePlacement,
  SkyboxLayerBlendMode,
  SkyboxManifest,
  SkyboxManifestGroup,
  SkyboxManifestLayer,
  SkyboxManifestNode,
  SkyboxManifestV1,
  SkyboxManifestV2,
  SkyboxRenderMode,
  SkyboxResolvedRenderMode,
  SkyboxStaticBakeParams,
  SkyboxStaticBakeQuality,
  SkyboxSpotColorMode,
  SkyboxSpotLayer,
  SkyboxSpotParams,
  SkyboxStarfieldClipParams,
  SkyboxStarfieldLayer,
  SkyboxStarfieldNebulaParams,
  SkyboxStarfieldParams,
  SkyboxStarfieldQuality,
  SkyboxStarfieldStarsParams,
  SkyboxSunLayer,
  SkyboxSunParams,
} from "./manifest";

export {
  createMoonBakeKey,
  createMoonGpuBakeService,
  MoonGpuBakeService,
  resolveMoonBakeResolution,
} from "./layer-addons/builtins/moon/service";
export type { MoonBakeTarget } from "./layer-addons/builtins/moon/service";
export {
  cloneSkyboxMoonParams,
  createDefaultSkyboxMoonParams,
  DEFAULT_MOON_SPRITE_ANGULAR_SIZE,
  MOON_RESOLUTION_MAX,
  MOON_RESOLUTION_MIN,
  normalizeSkyboxMoonParams,
  STYLE_EXPOSURE as MOON_STYLE_EXPOSURE,
} from "./layer-addons/builtins/moon/params";
export {
  computeMoonLightSource,
  deriveMoonFrameLight,
  MOON_LIGHT_INTENSITY_SCALE_MAX,
  moonPhaseBrightness,
} from "./layer-addons/builtins/moon/light-source";
export type { LayerLightSourceDescriptor } from "./layer-addons/registry";
export { migrateManifestToV2, resolveCloudLightReferences } from "./manifest";
export {
  Loader,
  LoaderAssetError,
  TextureLoaderExtension,
  collectImageLayers,
  configureSkyboxImageTexture,
  loadBundleFromDirectory,
  loadBundleFromUrl,
  loadBundleFromZip,
  loadSkyboxBundle,
  loadSkyboxImageTextures,
  rehydrateImagePixels,
  type AssetSource,
  type BatchStats,
  type Bundle,
  type ImageManifestLayer,
  type LifetimeStats,
  type LoadBundleFromZipOptions,
  type LoadProgress,
  type LoadSkyboxBundleOptions,
  type LoadSkyboxBundleSource,
  type LoadSkyboxImageTexturesOptions,
  type LoadedSkyboxBundle,
  type LoaderCallback,
  type LoaderEvent,
  type LoaderEventData,
  type LoaderExtension,
  type LoaderExtensionConstructor,
  type LoaderListener,
  type ManifestEntry,
  type ManifestInput,
  type ProjectBundleManifest,
  type ZipSource,
} from "./loader";
