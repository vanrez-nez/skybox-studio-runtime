/** Conservative floor assumed when the renderer exposes no limit. Every WebGPU device meets it. */
export declare const DEFAULT_MAX_TEXTURE_SIZE = 8192;
export declare function rendererMaxTextureSize(renderer: unknown): number;
/**
 * Device pixels per CSS pixel, as the renderer sees it. Viewport contracts in this runtime carry
 * LOGICAL (CSS) heights so star cores hold a constant apparent size across displays; anything doing
 * texel-density math has to multiply that back up itself.
 */
export declare function rendererPixelRatio(renderer: unknown): number;
