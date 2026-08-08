// The equirect convention, in one place, shared by the bake material and the static display
// material so they can never drift apart.
//
// Equirect is centered on -Z (the camera's default forward), with +X growing to the right of center
// and +Y up. uv.x = 0.5 -> -Z, uv.x = 0.75 -> +X. This matches the image/spot placement longitude
// (atan2(x, -z)) so a baked image is aligned with the editor's default view.
//
// NOTE this is a DIFFERENT convention from `starfield-gpu-bake.ts`'s `equirectDirectionNode`, which
// centers +Z and flips V. Do not interchange them.

import * as THREE from "three";
import { NodeMaterial } from "three/webgpu";
import { positionGeometry, texture as textureNode, vec2, vec4, wgslFn } from "three/tsl";

import type { SkyboxCoverage } from "./coverage";

// Shared body so every direction->uv site computes the identical value.
const DIRECTION_TO_UV_BODY = `
  let n = normalize(direction);
  let longitude = atan2(n.x, -n.z);
  let latitude = asin(clamp(n.y, -1.0, 1.0));
  let fullUv = vec2<f32>(
    longitude / 6.283185307179586 + 0.5,
    latitude / 3.141592653589793 + 0.5
  );
`;

export const directionToEquirectUv = wgslFn(`
  fn skyboxStudioDirectionToEquirectUv(direction: vec3<f32>) -> vec2<f32> {
    ${DIRECTION_TO_UV_BODY}
    return fullUv;
  }
`);

// Exact inverse of the above (and matches the CPU `equirectUvToDirection`), so a baked equirect
// round-trips with how the runtime samples it.
export const equirectUvToDirection = wgslFn(`
  fn skyboxStudioEquirectUvToDirection(uv: vec2<f32>) -> vec3<f32> {
    let lambda = (uv.x - 0.5) * 6.283185307179586;
    let phi = (uv.y - 0.5) * 3.141592653589793;
    let cosPhi = cos(phi);

    return normalize(vec3<f32>(cosPhi * sin(lambda), sin(phi), -cosPhi * cos(lambda)));
  }
`);

/**
 * Bake side: maps the offscreen quad's [0,1] UV onto the coverage rect, then to a direction. With
 * full-sphere coverage (`uvMin = 0`, `uvSize = 1`) this is algebraically identical to sampling the
 * plain equirect, so existing export paths are unaffected.
 *
 * `flipV` pre-flips V. It exists because the EXR exporter flips scanlines unconditionally, and
 * because the bake->sample round trip may or may not need it depending on the backend's render
 * target row order — resolved once by `resolveEquirectOrientation` rather than assumed.
 */
export const coverageUvToDirection = wgslFn(`
  fn skyboxStudioCoverageUvToDirection(
    quadUv: vec2<f32>,
    uvMin: vec2<f32>,
    uvSize: vec2<f32>,
    flipV: f32
  ) -> vec3<f32> {
    let v = mix(quadUv.y, 1.0 - quadUv.y, flipV);
    // fract on U so a band straddling the +/-180 seam (uvMin + uvSize > 1) wraps correctly.
    let u = fract(uvMin.x + quadUv.x * uvSize.x);
    let uv = vec2<f32>(u, uvMin.y + v * uvSize.y);
    let lambda = (uv.x - 0.5) * 6.283185307179586;
    let phi = (uv.y - 0.5) * 3.141592653589793;
    let cosPhi = cos(phi);

    return normalize(vec3<f32>(cosPhi * sin(lambda), sin(phi), -cosPhi * cos(lambda)));
  }
`);

/**
 * Display side: view direction -> UV within the coverage rect, plus how far inside the band the
 * fragment is.
 *
 * Returns `vec3(u, v, inside)`. `inside` is 1 well within the band and falls to 0 across
 * `edgeFalloff` (in rect-relative units) at each clipped edge, so a caller can cross-fade to a
 * full-sphere fallback instead of smearing clamped edge texels across the sky. An axis whose
 * `fullAxis` component is 1 covers the whole sphere and is never masked — masking it would darken
 * the azimuth seam or the poles.
 */
export const coverageSampleUv = wgslFn(`
  fn skyboxStudioCoverageSampleUv(
    direction: vec3<f32>,
    uvMin: vec2<f32>,
    uvSize: vec2<f32>,
    fullAxis: vec2<f32>,
    edgeFalloff: vec2<f32>
  ) -> vec3<f32> {
    ${DIRECTION_TO_UV_BODY}
    let u = fract(fullUv.x - uvMin.x) / max(uvSize.x, 1e-6);
    let v = (fullUv.y - uvMin.y) / max(uvSize.y, 1e-6);
    let eu = max(edgeFalloff.x, 1e-6);
    let ev = max(edgeFalloff.y, 1e-6);
    let maskU = smoothstep(0.0, eu, u) * (1.0 - smoothstep(1.0 - eu, 1.0, u));
    let maskV = smoothstep(0.0, ev, v) * (1.0 - smoothstep(1.0 - ev, 1.0, v));

    return vec3<f32>(
      u,
      v,
      mix(maskU, 1.0, fullAxis.x) * mix(maskV, 1.0, fullAxis.y)
    );
  }
`);

/** Blend width at a clipped band edge, in degrees of sky. */
export const COVERAGE_EDGE_FALLOFF_DEG = 2;

/** `edgeFalloff` for `coverageSampleUv`: the blend width expressed relative to the rect. */
export function coverageEdgeFalloff(coverage: SkyboxCoverage) {
  return new THREE.Vector2(
    COVERAGE_EDGE_FALLOFF_DEG / Math.max(1, coverage.config.azimuthSpanDeg),
    COVERAGE_EDGE_FALLOFF_DEG / Math.max(1, coverage.config.altitudeSpanDeg)
  );
}

/** 1 on an axis that spans the whole sphere (so it must never be edge-masked), 0 otherwise. */
export function coverageFullAxis(coverage: SkyboxCoverage) {
  return new THREE.Vector2(
    coverage.wrapsHorizontally ? 1 : 0,
    coverage.config.altitudeSpanDeg >= 179.999 ? 1 : 0
  );
}

// ---------------------------------------------------------------------------------------------
// Orientation probe
// ---------------------------------------------------------------------------------------------

type ProbeRenderer = {
  autoClear: boolean;
  getRenderTarget: () => THREE.RenderTarget | null;
  readRenderTargetPixelsAsync?: (
    renderTarget: THREE.RenderTarget,
    x: number,
    y: number,
    width: number,
    height: number
  ) => Promise<ArrayBufferView>;
  render: (scene: THREE.Scene, camera: THREE.Camera) => void;
  setRenderTarget: (target: THREE.RenderTarget | null) => void;
};

const orientationCache = new WeakMap<object, Promise<{ flipV: boolean }>>();
let warnedNoReadback = false;

function hasProbeApi(renderer: unknown): renderer is ProbeRenderer {
  const value = renderer as Partial<ProbeRenderer> | null;

  return Boolean(
    value &&
      typeof value.render === "function" &&
      typeof value.setRenderTarget === "function" &&
      typeof value.getRenderTarget === "function" &&
      typeof value.readRenderTargetPixelsAsync === "function"
  );
}

/**
 * Measure whether a bake needs its V axis pre-flipped for the display material to sample it right
 * way up.
 *
 * Three's WebGPU and WebGL backends disagree about render-target row order, and reasoning about it
 * from the outside is how the previous attempt at this feature got it wrong. So this measures the
 * real round trip instead: render a V ramp through the SAME quad-UV expression the bake material
 * uses, then sample that target at the UV `directionToEquirectUv` produces for +Y (the zenith) and
 * read back a single pixel. A 1x1 readback has no row-order ambiguity of its own.
 *
 * Cached per renderer — two trivial draws and 4 bytes, once.
 */
export function resolveEquirectOrientation(renderer: unknown): Promise<{ flipV: boolean }> {
  if (!hasProbeApi(renderer)) {
    if (!warnedNoReadback) {
      warnedNoReadback = true;
      console.warn(
        "skybox-studio-runtime: renderer cannot read back pixels, assuming no equirect V flip."
      );
    }

    return Promise.resolve({ flipV: false });
  }

  const cached = orientationCache.get(renderer as unknown as object);

  if (cached) {
    return cached;
  }

  const probe = runOrientationProbe(renderer).catch((error) => {
    console.warn("skybox-studio-runtime: equirect orientation probe failed.", error);

    return { flipV: false };
  });

  orientationCache.set(renderer as unknown as object, probe);

  return probe;
}

async function runOrientationProbe(renderer: ProbeRenderer): Promise<{ flipV: boolean }> {
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const geometry = new THREE.PlaneGeometry(2, 2);
  const rampTarget = probeTarget(4, 4);
  const readTarget = probeTarget(1, 1);

  // Identical UV expression to `createWebGpuEquirectBakeMaterial`, so the probe measures that path.
  const rampMaterial = new NodeMaterial();
  const quadUv = (positionGeometry.xy as any).mul(0.5).add(0.5);
  rampMaterial.side = THREE.DoubleSide;
  rampMaterial.depthTest = false;
  rampMaterial.depthWrite = false;
  rampMaterial.colorNode = vec4(quadUv.y, quadUv.y, quadUv.y, 1.0) as any;

  const readMaterial = new NodeMaterial();
  readMaterial.side = THREE.DoubleSide;
  readMaterial.depthTest = false;
  readMaterial.depthWrite = false;

  const previousTarget = renderer.getRenderTarget();
  const previousAutoClear = renderer.autoClear;

  try {
    const mesh = new THREE.Mesh(geometry, rampMaterial);
    mesh.frustumCulled = false;
    scene.add(mesh);
    renderer.autoClear = true;
    renderer.setRenderTarget(rampTarget);
    renderer.render(scene, camera);

    // Sample where the zenith (+Y) lands: directionToEquirectUv([0,1,0]) === (0.5, 1).
    readMaterial.colorNode = textureNode(rampTarget.texture, vec2(0.5, 1.0)) as any;
    mesh.material = readMaterial;
    renderer.setRenderTarget(readTarget);
    renderer.render(scene, camera);

    const pixels = await renderer.readRenderTargetPixelsAsync!(readTarget, 0, 0, 1, 1);
    const bytes = new Uint8Array(pixels.buffer, pixels.byteOffset, pixels.byteLength);

    scene.remove(mesh);

    // The ramp wrote v into R. If sampling the zenith UV returns a HIGH value the round trip is
    // already upright; a LOW value means the target stored the ramp upside down.
    return { flipV: bytes[0] < 128 };
  } finally {
    renderer.setRenderTarget(previousTarget);
    renderer.autoClear = previousAutoClear;
    rampTarget.dispose();
    readTarget.dispose();
    geometry.dispose();
    rampMaterial.dispose();
    readMaterial.dispose();
  }
}

function probeTarget(width: number, height: number) {
  const target = new THREE.RenderTarget(width, height, {
    depthBuffer: false,
    format: THREE.RGBAFormat,
    generateMipmaps: false,
    magFilter: THREE.NearestFilter,
    minFilter: THREE.NearestFilter,
    stencilBuffer: false,
    type: THREE.UnsignedByteType,
  });

  target.texture.colorSpace = THREE.NoColorSpace;
  target.texture.generateMipmaps = false;

  return target;
}
