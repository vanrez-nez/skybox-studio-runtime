// Hardware capability probing, shared by every resource that has to size a texture.
//
// This lives in the core (not in the code-split `starfield` chunk) because both the starfield patch
// layout and the static-sky bake budget need it. `SupportedRenderer` (skybox/types.ts) exposes no
// capability surface, so we duck-type into Three's r1xx backend: WebGPU carries the limit on the
// GPUDevice, WebGL on the context.

/** Conservative floor assumed when the renderer exposes no limit. Every WebGPU device meets it. */
export const DEFAULT_MAX_TEXTURE_SIZE = 8192;

export function rendererMaxTextureSize(renderer: unknown): number {
  const backend = (renderer as { backend?: Record<string, unknown> } | null)?.backend;
  const device = backend?.device as { limits?: { maxTextureDimension2D?: number } } | undefined;
  const gl = backend?.gl as WebGL2RenderingContext | undefined;

  if (typeof device?.limits?.maxTextureDimension2D === "number") {
    return device.limits.maxTextureDimension2D;
  }

  if (gl) {
    return Number(gl.getParameter(gl.MAX_TEXTURE_SIZE));
  }

  return DEFAULT_MAX_TEXTURE_SIZE;
}

/**
 * Device pixels per CSS pixel, as the renderer sees it. Viewport contracts in this runtime carry
 * LOGICAL (CSS) heights so star cores hold a constant apparent size across displays; anything doing
 * texel-density math has to multiply that back up itself.
 */
export function rendererPixelRatio(renderer: unknown): number {
  const getPixelRatio = (renderer as { getPixelRatio?: () => number } | null)?.getPixelRatio;
  const ratio = typeof getPixelRatio === "function" ? Number(getPixelRatio.call(renderer)) : NaN;

  return Number.isFinite(ratio) && ratio > 0 ? ratio : 1;
}
