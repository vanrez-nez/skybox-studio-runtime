import type { SkyboxStarfieldClipParams } from "../manifest";
/**
 * The authored coverage band. Named `SkyboxStarfieldClipParams` in the manifest schema for
 * historical reasons — it is the shared shape, not a starfield-only one.
 */
export type SkyboxCoverageParams = SkyboxStarfieldClipParams;
export type SkyboxCoverage = {
    altitudeSpanRad: number;
    azimuthSpanRad: number;
    config: SkyboxCoverageParams;
    /** Equirect UV area covered, in [0,1]. Scales a texture allocation directly. */
    fraction: number;
    uvMin: {
        x: number;
        y: number;
    };
    uvSize: {
        x: number;
        y: number;
    };
    wrapsHorizontally: boolean;
};
/** Full sphere. */
export declare const DEFAULT_SKYBOX_COVERAGE: SkyboxCoverageParams;
/**
 * Ready-made bands. `upper-half` is the common one: with terrain below the horizon, the lower half
 * of the sphere is never visible, so baking it is pure waste.
 */
export declare const SKYBOX_COVERAGE_PRESETS: readonly [{
    readonly coverage: SkyboxStarfieldClipParams;
    readonly id: "full";
    readonly label: "Full sphere";
}, {
    readonly coverage: {
        readonly altitudeCenterDeg: 45;
        readonly altitudeSpanDeg: 90;
        readonly azimuthCenterDeg: 0;
        readonly azimuthSpanDeg: 360;
    };
    readonly id: "upper-half";
    readonly label: "Upper half";
}, {
    readonly coverage: {
        readonly altitudeCenterDeg: -45;
        readonly altitudeSpanDeg: 90;
        readonly azimuthCenterDeg: 0;
        readonly azimuthSpanDeg: 360;
    };
    readonly id: "bottom-half";
    readonly label: "Bottom half";
}, {
    readonly coverage: {
        readonly altitudeCenterDeg: 0;
        readonly altitudeSpanDeg: 180;
        readonly azimuthCenterDeg: 0;
        readonly azimuthSpanDeg: 180;
    };
    readonly id: "front-half";
    readonly label: "Front half";
}, {
    readonly coverage: {
        readonly altitudeCenterDeg: 0;
        readonly altitudeSpanDeg: 180;
        readonly azimuthCenterDeg: 180;
        readonly azimuthSpanDeg: 180;
    };
    readonly id: "back-half";
    readonly label: "Back half";
}];
export type SkyboxCoveragePresetId = (typeof SKYBOX_COVERAGE_PRESETS)[number]["id"];
/** Slider bounds for a coverage editor, matching what `normalizeSkyboxClip` will accept. */
export declare const SKYBOX_COVERAGE_CONTROLS: readonly [{
    readonly label: "Azimuth center";
    readonly max: 180;
    readonly min: -180;
    readonly parameter: "azimuthCenterDeg";
    readonly step: 1;
}, {
    readonly label: "Azimuth span";
    readonly max: 360;
    readonly min: 1;
    readonly parameter: "azimuthSpanDeg";
    readonly step: 1;
}, {
    readonly label: "Altitude center";
    readonly max: 90;
    readonly min: -90;
    readonly parameter: "altitudeCenterDeg";
    readonly step: 1;
}, {
    readonly label: "Altitude span";
    readonly max: 180;
    readonly min: 1;
    readonly parameter: "altitudeSpanDeg";
    readonly step: 1;
}];
export declare function normalizeSkyboxClip(raw?: Partial<SkyboxCoverageParams>): SkyboxCoverageParams;
export declare function normalizeSkyboxCoverage(raw?: Partial<SkyboxCoverageParams>): SkyboxCoverage;
/** True when the band is the whole sphere (within float slop) — the single-texture fast path. */
export declare function isFullSkyboxCoverage(coverage: SkyboxCoverage): boolean;
/**
 * The coverage rect expressed in the SKYBOX equirect convention.
 *
 * `uvMin`/`uvSize` above are in the STARFIELD source convention, where v = 0 is the zenith
 * (`v = acos(y) / PI`). The skybox equirect used by `directionToEquirectUv` is the other way up:
 * `v = asin(y) / PI + 0.5`, so v = 1 is the zenith. The two are a V flip apart, and mixing them
 * silently bakes and samples the wrong half of the sky — which looks like a uniformly dark dome
 * rather than an obvious error.
 *
 * Starfield keeps using the raw rect; anything on the skybox equirect path must go through here.
 */
export declare function skyboxEquirectCoverageRect(coverage: SkyboxCoverage): {
    uvMin: {
        x: number;
        y: number;
    };
    uvSize: {
        x: number;
        y: number;
    };
};
