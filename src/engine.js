// Renderer and the three graphics tiers. Text, equations, the periodic table and every number are the
// same in all tiers; only the look changes. The method follows the owner's earlier game: measure about
// 90 frames at Medium on the start screen, try High if that was fast, drop to Low if it was slow, and in
// Auto lower the render scale (then the tier) if the frame rate stays low during a run.
import * as THREE from 'three';

export const TIERS = {
  high: {
    label: 'High',
    scale: 1.0, minScale: 0.75,      // render scale (fraction of the device pixel ratio), and how far Auto may lower it
    maxDpr: 2,                        // maximum device pixel ratio
    surface: 5,                       // octaves of noise in the star-surface shader
    spots: true,                      // dark spots and bright faculae on the surface
    particles: 9000,                  // points in each glowing shell at the ending
    glow: 2,                          // glow layers around the star (0 to 2)
    rays: true,                       // soft corona streaks
    lens: { res: 1.0, taps: 4 },      // light bending: render-target resolution and samples per pixel
    stars: 7000,                      // points in the star field
    bloom: { strength: 0.42, radius: 0.32, threshold: 0.9, res: 1.0 },   // soft light around bright things (null: none)
    cells: true,                      // convection cells on the star's surface
  },
  medium: {
    label: 'Medium',
    scale: 0.85, minScale: 0.7,
    maxDpr: 1.5,
    surface: 3,
    spots: true,
    particles: 4000,
    glow: 1,
    rays: false,
    lens: { res: 0.75, taps: 1 },
    stars: 4000,
    bloom: { strength: 0.35, radius: 0.3, threshold: 0.92, res: 0.5 },
    cells: false,
  },
  low: {
    label: 'Low',
    scale: 0.65, minScale: 0.5,
    maxDpr: 1,
    surface: 1,
    spots: false,
    particles: 1500,
    glow: 1,
    rays: false,
    lens: { res: 0.5, taps: 1 },
    stars: 1600,
    bloom: null,
    cells: false,
  },
};
export const ORDER = ['low', 'medium', 'high'];

// Thresholds of the start-screen check (milliseconds per frame), as in the owner's game.
export const BENCH = { frames: 90, fast: 18.5, keepHigh: 19.5, slow: 34, timeout: 6000 };
// During a run in Auto: below this frame rate for this long, step down.
export const ADAPT = { fps: 30, seconds: 4, step: 0.1 };

/** WebGL available? */
export function webglAvailable() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch (e) { return false; }
}

export function createRenderer(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', alpha: false });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x010207, 1);
  return renderer;
}
