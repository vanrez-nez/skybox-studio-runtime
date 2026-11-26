import { type Rgb, type Rgba } from "../../math";
import type { SkyboxSunParams } from "../../manifest";
import type { SunUniformNodes } from "../../skybox/types";
/**
 * Without an active occluder the occluder sits at the centre with zero
 * radius, so the aureole depends on `ds` alone. The GPU reads it from this
 * table instead of running the radial integral per pixel; the integral stays
 * the source of truth (the table is baked from it) and still runs during an
 * eclipse.
 */
export declare const AUREOLE_LUT_SIZE = 2048;
/**
 * Texels per row of the corona LUT (the angular noise fields over a full turn). The finest field,
 * the plumes' third octave, has ~670 noise cells per turn, so this gives ~12 texels per cell.
 * 8192 is WebGPU's default maximum texture width.
 */
export declare const CORONA_LUT_SIZE = 8192;
/**
 * Seed distance the corona LUT may lag behind before the shader stops reading it: the drift
 * (0.02/s) re-bakes every frame and lags at most a frame, far inside this; a re-roll jumps far
 * past it, so that frame evaluates the fields exactly while the LUT catches up.
 */
export declare const CORONA_LUT_SEED_TOLERANCE = 0.002;
export declare function sampleSunLayer(direction: Rgb, params: SkyboxSunParams, time?: number): Rgba;
/**
 * Bake material for a sun layer's corona LUT: one fragment per texel, each evaluating the angular
 * fields with the same WGSL the exact path runs. It has its own seed uniform (never share uniform
 * nodes between compiled materials), copied in by `sync`, which returns the seed it baked.
 */
export declare function createSunCoronaLutBake(sunUniform: SunUniformNodes): {
    colorNode: any;
    sync: () => number;
};
/**
 * Points the shader at the corona LUT while it holds the current seed (within tolerance), else at
 * the exact fields. Returns whether the LUT needs a bake for the current seed.
 */
export declare function updateSunCoronaLutUse(sunUniform: SunUniformNodes): boolean;
