import { describe, expect, it } from "vitest";

import {
  SKYBOX_COVERAGE_PRESETS,
  normalizeSkyboxCoverage,
} from "../skybox/coverage";
import { rendererMaxTextureSize } from "../skybox/renderer-capabilities";
import {
  createStaticBakeLayout,
  createStaticBakeLayoutKey,
  idealEquirectHeightForViewport,
  shouldRelayoutStaticBake,
  STATIC_BAKE_QUALITY_PRESETS,
  type StaticBakeViewport,
} from "../skybox/texture-budget";

const MIB = 1024 * 1024;
const FOV_50 = (50 * Math.PI) / 180;

/** A 1080p canvas at DPR 1, 50 degree vertical FOV. */
const baseViewport: StaticBakeViewport = {
  devicePixelRatio: 1,
  renderHeight: 1080,
  verticalFovRadians: FOV_50,
};

const UPPER_HALF = SKYBOX_COVERAGE_PRESETS.find((preset) => preset.id === "upper-half")!.coverage;
const FRONT_HALF = SKYBOX_COVERAGE_PRESETS.find((preset) => preset.id === "front-half")!.coverage;

describe("static bake quality tiers", () => {
  it("maps quality presets to memory budgets", () => {
    expect(STATIC_BAKE_QUALITY_PRESETS.low.budgetBytes).toBe(32 * MIB);
    expect(STATIC_BAKE_QUALITY_PRESETS.medium.budgetBytes).toBe(128 * MIB);
    expect(STATIC_BAKE_QUALITY_PRESETS.high.budgetBytes).toBe(512 * MIB);
  });

  it("never exceeds its tier budget", () => {
    const huge: StaticBakeViewport = { devicePixelRatio: 3, renderHeight: 2160, verticalFovRadians: FOV_50 };

    (["low", "medium", "high"] as const).forEach((quality) => {
      const layout = createStaticBakeLayout({ maxTextureSize: 16384, quality, viewport: huge });

      expect(layout.bytes).toBeLessThanOrEqual(layout.budgetBytes);
      expect(layout.budgetRatio).toBeLessThanOrEqual(1);
    });
  });

  it("gives a higher tier at least as much density as a lower one", () => {
    const huge: StaticBakeViewport = { devicePixelRatio: 3, renderHeight: 2160, verticalFovRadians: FOV_50 };
    const low = createStaticBakeLayout({ maxTextureSize: 16384, quality: "low", viewport: huge });
    const medium = createStaticBakeLayout({ maxTextureSize: 16384, quality: "medium", viewport: huge });
    const high = createStaticBakeLayout({ maxTextureSize: 16384, quality: "high", viewport: huge });

    expect(medium.texelsPerDegree).toBeGreaterThan(low.texelsPerDegree);
    expect(high.texelsPerDegree).toBeGreaterThan(medium.texelsPerDegree);
    expect(high.bytes).toBeGreaterThan(medium.bytes);
  });
});

describe("ideal size from the viewport", () => {
  it("derives equirect height from pixels per radian", () => {
    // PI * renderHeight * dpr / fov
    expect(idealEquirectHeightForViewport(baseViewport)).toBeCloseTo(
      (Math.PI * 1080) / FOV_50,
      3
    );
  });

  it("scales with device pixel ratio", () => {
    const atOne = idealEquirectHeightForViewport(baseViewport);
    const atTwo = idealEquirectHeightForViewport({ ...baseViewport, devicePixelRatio: 2 });

    expect(atTwo).toBeCloseTo(atOne * 2, 3);
  });

  it("defaults device pixel ratio to 1 when omitted", () => {
    const omitted = idealEquirectHeightForViewport({
      renderHeight: 1080,
      verticalFovRadians: FOV_50,
    });

    expect(omitted).toBeCloseTo(idealEquirectHeightForViewport(baseViewport), 3);
  });

  it("shrinks as the field of view widens", () => {
    const narrow = idealEquirectHeightForViewport({ ...baseViewport, verticalFovRadians: FOV_50 });
    const wide = idealEquirectHeightForViewport({
      ...baseViewport,
      verticalFovRadians: (100 * Math.PI) / 180,
    });

    expect(wide).toBeLessThan(narrow);
  });

  it("stops at the ideal density instead of spending the whole budget", () => {
    // A small canvas cannot resolve a big texture, so "high" must NOT dump its 512 MiB.
    const small: StaticBakeViewport = { devicePixelRatio: 1, renderHeight: 360, verticalFovRadians: FOV_50 };
    const layout = createStaticBakeLayout({ maxTextureSize: 16384, quality: "high", viewport: small });

    expect(layout.reason).toBe("screen-fit");
    expect(layout.qualityScale).toBeCloseTo(1, 1);
    expect(layout.bytes).toBeLessThan(layout.budgetBytes / 10);
  });
});

describe("budget and hardware clamps are independent", () => {
  const huge: StaticBakeViewport = { devicePixelRatio: 2, renderHeight: 2160, verticalFovRadians: FOV_50 };

  it("clamps texture dimensions to the hardware limit without touching the budget", () => {
    const clamped = createStaticBakeLayout({ maxTextureSize: 2048, quality: "high", viewport: huge });

    expect(clamped.width).toBeLessThanOrEqual(2048);
    expect(clamped.height).toBeLessThanOrEqual(2048);
    expect(clamped.budgetBytes).toBe(STATIC_BAKE_QUALITY_PRESETS.high.budgetBytes);
  });

  it("scales down for the budget without touching the hardware limit", () => {
    const scaled = createStaticBakeLayout({
      budgetBytes: 8 * MIB,
      maxTextureSize: 16384,
      viewport: huge,
    });

    expect(scaled.bytes).toBeLessThanOrEqual(8 * MIB);
    expect(scaled.maxTextureSize).toBe(16384);
  });

  it("reports the binding constraint", () => {
    const small: StaticBakeViewport = { devicePixelRatio: 1, renderHeight: 360, verticalFovRadians: FOV_50 };

    expect(createStaticBakeLayout({ maxTextureSize: 16384, quality: "high", viewport: small }).reason)
      .toBe("screen-fit");
    expect(createStaticBakeLayout({ budgetBytes: 4 * MIB, maxTextureSize: 16384, viewport: huge }).reason)
      .toBe("budget-scaled");
    expect(createStaticBakeLayout({ budgetBytes: 4096 * MIB, maxTextureSize: 1024, viewport: huge }).reason)
      .toBe("hardware-clamped");
  });
});

describe("coverage", () => {
  const huge: StaticBakeViewport = { devicePixelRatio: 2, renderHeight: 2160, verticalFovRadians: FOV_50 };

  it("halves memory at constant density when the density ceiling already binds", () => {
    // Small enough viewport that both layouts sit at "screen-fit", so the only difference is area.
    const modest: StaticBakeViewport = { devicePixelRatio: 1, renderHeight: 720, verticalFovRadians: FOV_50 };
    const full = createStaticBakeLayout({ maxTextureSize: 16384, quality: "high", viewport: modest });
    const upper = createStaticBakeLayout({
      coverage: UPPER_HALF,
      maxTextureSize: 16384,
      quality: "high",
      viewport: modest,
    });

    expect(full.reason).toBe("screen-fit");
    expect(upper.reason).toBe("screen-fit");
    // Identical density and identical width — only the stored altitude band shrinks.
    expect(upper.texelsPerDegree).toBeCloseTo(full.texelsPerDegree, 5);
    expect(upper.width).toBe(full.width);
    // Half the rows, give or take one 64-texel alignment step.
    expect(Math.abs(upper.height - full.height / 2)).toBeLessThanOrEqual(64);
    expect(upper.bytes).toBeLessThan(full.bytes * 0.6);
  });

  it("never sharpens past the ideal density", () => {
    SKYBOX_COVERAGE_PRESETS.forEach((preset) => {
      const layout = createStaticBakeLayout({
        coverage: preset.coverage,
        maxTextureSize: 16384,
        quality: "high",
        viewport: baseViewport,
      });

      expect(layout.qualityScale).toBeLessThanOrEqual(1);
    });
  });

  it("keeps every preset aligned, drawable and within budget", () => {
    SKYBOX_COVERAGE_PRESETS.forEach((preset) => {
      const layout = createStaticBakeLayout({
        coverage: preset.coverage,
        maxTextureSize: 8192,
        quality: "high",
        viewport: huge,
      });

      expect(layout.width % 64).toBe(0);
      expect(layout.height % 64).toBe(0);
      expect(layout.width).toBeLessThanOrEqual(8192);
      expect(layout.height).toBeLessThanOrEqual(8192);
      expect(layout.bytes).toBeLessThanOrEqual(layout.budgetBytes);
      expect(Number.isFinite(layout.texelsPerDegree)).toBe(true);
    });
  });

  it("preserves the 2:1 equirect aspect for full-sphere coverage", () => {
    const layout = createStaticBakeLayout({ maxTextureSize: 16384, quality: "medium", viewport: baseViewport });

    expect(layout.width).toBe(layout.height * 2);
    expect(layout.wrapsHorizontally).toBe(true);
    expect(layout.remainderHeight).toBe(0);
  });

  it("requests a remainder texture only for a clipped band", () => {
    const full = createStaticBakeLayout({ viewport: baseViewport });
    const clipped = createStaticBakeLayout({ coverage: FRONT_HALF, viewport: baseViewport });

    expect(full.remainderHeight).toBe(0);
    expect(clipped.remainderHeight).toBeGreaterThan(0);
    expect(normalizeSkyboxCoverage(FRONT_HALF).wrapsHorizontally).toBe(false);
  });
});

describe("relayout hysteresis", () => {
  // Deliberately a viewport-bound (not budget-bound) configuration, so resizing actually moves the
  // solved size. A budget-bound tier would return the same texture for every viewport — correct,
  // but it would not exercise the band.
  const solve = (viewport: StaticBakeViewport, extra = {}) =>
    createStaticBakeLayout({ maxTextureSize: 16384, quality: "high", viewport, ...extra });

  it("re-bakes when there is nothing yet", () => {
    expect(shouldRelayoutStaticBake(null, solve(baseViewport))).toBe(true);
  });

  it("ignores sub-pixel and small resize jitter", () => {
    const current = solve(baseViewport);

    expect(shouldRelayoutStaticBake(current, solve({ ...baseViewport, renderHeight: 1080.4 }))).toBe(false);
    expect(shouldRelayoutStaticBake(current, solve({ ...baseViewport, renderHeight: 1150 }))).toBe(false);
  });

  it("re-bakes once a resize crosses the band", () => {
    const current = solve(baseViewport);

    expect(shouldRelayoutStaticBake(current, solve({ ...baseViewport, renderHeight: 2160 }))).toBe(true);
  });

  it("re-bakes on a coverage change regardless of magnitude", () => {
    const current = solve(baseViewport);
    const clipped = solve(baseViewport, { coverage: UPPER_HALF });

    expect(shouldRelayoutStaticBake(current, clipped)).toBe(true);
  });

  it("re-bakes when the texel format changes", () => {
    const current = solve(baseViewport);
    const hdr = solve(baseViewport, { hdr: true });

    expect(shouldRelayoutStaticBake(current, hdr)).toBe(true);
  });

  it("keys identical solved layouts the same", () => {
    expect(createStaticBakeLayoutKey(solve(baseViewport))).toBe(
      createStaticBakeLayoutKey(solve({ ...baseViewport, renderHeight: 1080.4 }))
    );
    expect(createStaticBakeLayoutKey(solve(baseViewport))).not.toBe(
      createStaticBakeLayoutKey(solve({ ...baseViewport, renderHeight: 2160 }))
    );
  });
});

describe("hardware capability probe", () => {
  it("reads the WebGPU device limit", () => {
    expect(rendererMaxTextureSize({ backend: { device: { limits: { maxTextureDimension2D: 4096 } } } }))
      .toBe(4096);
  });

  it("falls back to the WebGL context parameter", () => {
    const gl = { MAX_TEXTURE_SIZE: 0x0d33, getParameter: () => 2048 };

    expect(rendererMaxTextureSize({ backend: { gl } })).toBe(2048);
  });

  it("falls back to a conservative default", () => {
    expect(rendererMaxTextureSize({})).toBe(8192);
    expect(rendererMaxTextureSize(null)).toBe(8192);
  });
});
