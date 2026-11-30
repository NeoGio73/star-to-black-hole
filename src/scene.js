// The 3D view: star field, the star with its surface shader and cutaway, glow, the glowing shells of the
// endings, the remnants, and the light-bending illustration around the black hole.
// Scene units: the director chooses how many kilometres one unit stands for (kmPerUnit), so the main
// object is always about one unit across and the scale bar can be worked out from the camera.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const NOISE3 = `
  float hash3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float noise3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hash3(i), hash3(i + vec3(1,0,0)), f.x), mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x), mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y), f.z); }
  float fbm(vec3 p){ float a = 0.5, s = 0.0, n = 0.0; for (int i = 0; i < OCTAVES; i++){ s += a * noise3(p); n += a; p = p * 2.03 + 19.1; a *= 0.5; } return s / n; }
`;

// ---- star field (the earlier lab's point shader) ----
function makeStars(n) {
  const pos = new Float32Array(n * 3), size = new Float32Array(n), tint = new Float32Array(n * 3);
  let seed = 12345;
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  for (let i = 0; i < n; i++) {
    const z = rnd() * 2 - 1, a = rnd() * Math.PI * 2, r = Math.sqrt(1 - z * z);
    pos[i * 3] = r * Math.cos(a) * 9000; pos[i * 3 + 1] = z * 9000; pos[i * 3 + 2] = r * Math.sin(a) * 9000;
    const m = rnd();
    size[i] = 0.9 + 2.6 * m * m * m + (rnd() < 0.006 ? 2.2 : 0);
    // most stars white or yellowish, some orange, a few blue (drawn for effect)
    const c = rnd();
    const t = c < 0.12 ? [0.7, 0.8, 1.0] : c < 0.3 ? [1.0, 0.78, 0.55] : c < 0.55 ? [1.0, 0.93, 0.82] : [0.93, 0.95, 1.0];
    const v = 0.85 + 0.15 * rnd();
    tint[i * 3] = t[0] * v; tint[i * 3 + 1] = t[1] * v; tint[i * 3 + 2] = t[2] * v;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
  g.setAttribute('aTint', new THREE.BufferAttribute(tint, 3));
  const m = new THREE.ShaderMaterial({
    uniforms: { uScale: { value: 1 } },
    vertexShader: `attribute float aSize; attribute vec3 aTint; varying vec3 vTint; varying float vA; uniform float uScale;
      void main(){ vTint = aTint; vA = clamp(aSize / 2.4, 0.25, 1.0); gl_PointSize = aSize * uScale; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `varying vec3 vTint; varying float vA;
      void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.12, d) * vA; gl_FragColor = vec4(vTint * a, a); }`,
    blending: THREE.AdditiveBlending, depthWrite: false, transparent: true,
  });
  const p = new THREE.Points(g, m);
  p.frustumCulled = false; p.renderOrder = -3;
  return p;
}

// ---- a faint sky: a diffuse band of distant starlight, drawn for effect ----
const SKY_FRAG = `
  uniform vec3 uBand; uniform float uGain; varying vec3 vDir;
  ${NOISE3}
  void main(){
    vec3 d = normalize(vDir);
    float b = dot(d, uBand);
    float band = exp(-b * b * 9.0);
    #ifdef SKY_PLAIN
      // Low: a smooth band, no noise, so the sky costs almost nothing
      float n = 0.5, dust = 0.0;
    #else
      float n = fbm(d * 4.0 + 3.1);
      #if OCTAVES > 2
        n = mix(n, fbm(d * 14.0), 0.4);
      #endif
      float dust = smoothstep(0.42, 0.6, fbm(d * 7.0 + 11.0)) * exp(-b * b * 60.0);
    #endif
    vec3 col = uGain * vec3(0.009, 0.008, 0.012) * band * (0.4 + 1.2 * n) * (1.0 - 0.8 * dust) + vec3(0.0006, 0.0008, 0.0016);
    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }`;

// ---- the star's surface ----
const STAR_VERT = `
  varying vec3 vObj; varying vec3 vN; varying vec3 vW;
  void main(){ vObj = normalize(position); vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`;
const WORLEY = `
  float worley(vec3 p){ vec3 i = floor(p), f = fract(p); float d = 8.0;
    for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++) {
      vec3 g = vec3(float(x), float(y), float(z));
      vec3 o = vec3(hash3(i + g), hash3(i + g + 17.13), hash3(i + g + 31.71));
      vec3 r = g + o - f; d = min(d, dot(r, r));
    }
    return sqrt(d); }
`;
const STAR_FRAG = `
  uniform vec3 uColor; uniform float uTime; uniform float uCut; uniform float uBright; uniform float uSpots; uniform float uCells; uniform float uConv;
  varying vec3 vObj; varying vec3 vN; varying vec3 vW;
  ${NOISE3}
  #ifdef CELLS
  ${WORLEY}
  #endif
  void main(){
    if (uCut > 0.5 && vObj.x > 0.0 && vObj.z > 0.0) discard;
    vec3 N = normalize(vN); vec3 V = normalize(cameraPosition - vW);
    float mu = max(dot(N, V), 0.0);
    float limb = 0.32 + 0.68 * pow(mu, 0.6);
    float a = uTime * 0.025; float ca = cos(a), sa = sin(a);
    vec3 q = vec3(ca * vObj.x - sa * vObj.z, vObj.y, sa * vObj.x + ca * vObj.z);
    float n = fbm(q * 5.0 + vec3(0.0, uTime * 0.04, 0.0));
    #if OCTAVES > 2
      n = mix(n, fbm(q * 26.0 + uTime * 0.12), 0.55 * (0.35 + 0.65 * uConv));
    #endif
    #ifdef CELLS
      // convection cells: bright rising centres, dark falling lanes; a few huge cells on a supergiant
      vec3 wq = q * uCells + 0.5 * vec3(fbm(q * 2.5 + uTime * 0.02));
      float w = worley(wq + vec3(0.0, uTime * 0.012, uTime * 0.007));
      float gran = 1.0 - smoothstep(0.1, 1.0, w);
      n = mix(n, gran, 0.6 * uConv);
    #endif
    float contrast = mix(0.28, 0.56, uConv);
    vec3 col = pow(uColor, vec3(2.1)) * (1.0 - contrast * 0.5 + contrast * n);
    // the limb is cooler as well as darker
    col *= mix(vec3(1.0, 0.7, 0.48), vec3(1.0), pow(mu, 0.35));
    #ifdef SPOTS
      float s = smoothstep(0.7, 0.78, fbm(q * 5.0 + 31.0)) * uSpots;
      col *= 1.0 - 0.45 * s;
    #endif
    col *= limb * uBright;
    col = mix(vec3(dot(col, vec3(0.2126, 0.7152, 0.0722))), col, 1.25);
    gl_FragColor = vec4(max(col, 0.0), 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;

// ---- the cut faces of the cutaway: concentric layers drawn on two half-discs ----
const MAX_LAYERS = 8;
const CAP_FRAG = `
  uniform float uOuter[${MAX_LAYERS}]; uniform vec3 uCol[${MAX_LAYERS}]; uniform float uBurn[${MAX_LAYERS}]; uniform int uN; uniform float uTime; uniform float uBright;
  varying vec3 vP;
  ${NOISE3}
  void main(){
    float r = length(vP.xy);
    if (r > 1.0) discard;
    vec3 col = vec3(0.0); float edge = 1.0, outer = 1.0, inner = 0.0, burn = 0.0; int k = -1;
    for (int i = 0; i < ${MAX_LAYERS}; i++) {
      if (i >= uN) break;
      if (r <= uOuter[i]) { k = i; col = uCol[i]; outer = uOuter[i]; burn = uBurn[i]; }
    }
    for (int i = 0; i < ${MAX_LAYERS}; i++) { if (i == k + 1 && i < uN) inner = uOuter[i]; }
    edge = min(abs(r - outer), k >= 0 && inner > 0.0 ? abs(r - inner) : 1.0);
    // inside each layer: hotter toward the centre, with slow convection
    float t = (outer - r) / max(outer - inner, 1e-3);
    float n = fbm(vec3(vP.xy * 9.0, uTime * 0.15));
    float heat = 0.75 + 0.3 * (1.0 - r) + 0.12 * t;
    col *= heat * (0.82 + 0.36 * n);
    // a fusing layer glows: a shell at its base, the core all through, brightest at the centre
    float glow = 0.0;
    if (burn > 0.5) {
      if (inner <= 0.0) glow = 0.9 * exp(-r / max(outer, 1e-3) * 2.2);
      else glow = 0.85 * exp(-(r - inner) / max(0.18 * (outer - inner), 1e-3));
      glow *= 0.85 + 0.3 * fbm(vec3(vP.xy * 18.0, uTime * 0.6));
    }
    col += col * glow * 1.6;
    col *= mix(0.3, 1.0, smoothstep(0.0, 0.01, edge));
    gl_FragColor = vec4(col * uBright, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;

// ---- glow, shells and remnants ----
const BILL_VERT = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
const GLOW_FRAG = `
  uniform vec3 uColor; uniform float uStrength; uniform float uFall; uniform float uTime; uniform float uRays;
  varying vec2 vUv;
  void main(){
    vec2 p = (vUv - 0.5) * 2.0; float d = length(p);
    float a = exp(-max(d - 0.18, 0.0) * uFall) * smoothstep(1.0, 0.7, d);
    float ang = atan(p.y, p.x);
    a *= 1.0 + uRays * (0.35 * sin(ang * 7.0 + uTime * 0.2) * sin(ang * 3.0 - uTime * 0.13));
    gl_FragColor = vec4(uColor * a * uStrength, 1.0);
  }`;

const SHELL_VERT = `
  attribute vec3 aDir; attribute float aR; attribute vec3 aCol; attribute float aSize;
  uniform float uRadius; uniform float uPx; varying vec3 vCol;
  void main(){
    vec3 p = aDir * uRadius * aR;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vCol = aCol;
    gl_PointSize = clamp(aSize * uRadius * 0.2 * uPx / max(-mv.z, 0.1), 1.5, 14.0);
    gl_Position = projectionMatrix * mv;
  }`;
const SHELL_FRAG = `
  uniform float uAlpha; varying vec3 vCol;
  void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d) * uAlpha * 0.7; gl_FragColor = vec4(vCol * a, a); }`;

function makeShell(n, kind) {
  let seed = kind === 'nebula' ? 777 : 4242;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const dir = new Float32Array(n * 3), rr = new Float32Array(n), col = new Float32Array(n * 3), size = new Float32Array(n);
  const v = new THREE.Vector3();
  for (let i = 0; i < n; i++) {
    const z = rnd() * 2 - 1, a = rnd() * Math.PI * 2, s = Math.sqrt(1 - z * z);
    v.set(s * Math.cos(a), z, s * Math.sin(a));
    let r;
    if (kind === 'nebula') {
      // two lobes along y and a brighter waist: an hourglass shape, drawn for effect
      r = (0.75 + 0.55 * v.y * v.y) * (0.92 + 0.16 * rnd());
      const inner = rnd() < 0.35;
      if (inner) r *= 0.55 + 0.35 * rnd();
      const t = Math.min(1, Math.max(0, (r - 0.4) / 0.9));
      col[i * 3] = 0.35 + 0.65 * t; col[i * 3 + 1] = 0.85 - 0.55 * t; col[i * 3 + 2] = 0.8 - 0.45 * t;
      size[i] = 0.05 + 0.08 * rnd();
    } else {
      // clumpy filaments
      const clump = Math.sin(v.x * 9.0 + 1.3) * Math.sin(v.y * 7.0 + 0.4) * Math.sin(v.z * 8.0 + 2.1);
      r = (0.9 + 0.12 * clump) * (0.94 + 0.12 * rnd());
      const hot = rnd();
      col[i * 3] = 1.0; col[i * 3 + 1] = 0.55 + 0.4 * hot; col[i * 3 + 2] = 0.3 + 0.5 * hot * hot;
      size[i] = 0.05 + 0.1 * rnd();
    }
    dir[i * 3] = v.x; dir[i * 3 + 1] = v.y; dir[i * 3 + 2] = v.z; rr[i] = r;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
  g.setAttribute('aDir', new THREE.BufferAttribute(dir, 3));
  g.setAttribute('aR', new THREE.BufferAttribute(rr, 1));
  g.setAttribute('aCol', new THREE.BufferAttribute(col, 3));
  g.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
  const m = new THREE.ShaderMaterial({
    uniforms: { uRadius: { value: 1 }, uAlpha: { value: 0 }, uPx: { value: 400 } },
    vertexShader: SHELL_VERT, fragmentShader: SHELL_FRAG,
    blending: THREE.AdditiveBlending, depthWrite: false, transparent: true,
  });
  const p = new THREE.Points(g, m);
  p.frustumCulled = false; p.visible = false;
  return p;
}

// a glowing shell seen edge-on is brightest at its rim: the look of a planetary nebula or a supernova remnant
const GLOWSHELL_VERT = `
  uniform float uStretch; varying vec3 vObj; varying vec3 vN; varying vec3 vW;
  void main(){ vec3 p = position * vec3(1.0, uStretch, 1.0); vObj = position; vec4 w = modelMatrix * vec4(p, 1.0); vW = w.xyz;
    vN = normalize(mat3(modelMatrix) * (normal * vec3(1.0, 1.0 / uStretch, 1.0))); gl_Position = projectionMatrix * viewMatrix * w; }`;
const GLOWSHELL_FRAG = `
  uniform vec3 uIn; uniform vec3 uOut; uniform float uAlpha; uniform float uTime; uniform float uSeed; uniform float uRing;
  varying vec3 vObj; varying vec3 vN; varying vec3 vW;
  ${NOISE3}
  void main(){
    vec3 V = normalize(cameraPosition - vW);
    float mu = abs(dot(normalize(vN), V));
    float rim = pow(1.0 - mu, 1.6);
    float n = fbm(vObj * 3.2 + uSeed + vec3(0.0, uTime * 0.02, 0.0));
    // ridged noise: thin bright filaments
    #ifdef NO_RIDGE
      float fil = smoothstep(0.35, 0.75, n);
    #else
      float ridge = 1.0 - abs(2.0 * fbm(vObj * 8.0 + uSeed * 1.7) - 1.0);
      float fil = mix(smoothstep(0.35, 0.75, n), pow(ridge, 4.0), 0.3);
    #endif
    // a planetary nebula's brighter waist: a ring around its equator
    float ring = uRing * exp(-pow(vObj.y / 0.22, 2.0)) * 0.9;
    float a = (0.08 + rim * 1.2 + ring) * (0.3 + 0.95 * fil) * uAlpha;
    vec3 col = mix(uIn, uOut, smoothstep(0.15, 0.8, rim + 0.3 * ring));
    gl_FragColor = vec4(col * a, a);
  }`;

const REMNANT_FRAG = `
  uniform vec3 uColor; uniform float uBright; uniform float uTime; varying vec3 vN; varying vec3 vW; varying vec3 vObj;
  ${NOISE3}
  void main(){ vec3 V = normalize(cameraPosition - vW); float mu = max(dot(normalize(vN), V), 0.0);
    float n = fbm(vObj * 6.0 + vec3(uTime * 0.05, 0.0, 0.0));
    vec3 c = uColor * (0.5 + 0.5 * pow(mu, 0.5)) * (0.85 + 0.3 * n) * uBright;
    gl_FragColor = vec4(c, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;
const EARTH_FRAG = `
  varying vec3 vN; varying vec3 vW;
  void main(){ vec3 V = normalize(cameraPosition - vW); float mu = max(dot(normalize(vN), V), 0.0);
    vec3 c = mix(vec3(0.05, 0.10, 0.22), vec3(0.16, 0.32, 0.6), mu);
    gl_FragColor = vec4(c, 1.0);
    #include <colorspace_fragment>
  }`;
const SIMPLE_VERT = 'varying vec3 vN; varying vec3 vW; varying vec3 vObj; void main(){ vObj = normalize(position); vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }';

// ---- light bending: the rendered frame is resampled around the black hole ----
const LENS_FRAG = `
  uniform sampler2D tScene; uniform vec2 uRes; uniform vec2 uCenter; uniform float uDisc; uniform float uThetaE; uniform int uTaps;
  varying vec2 vUv;
  vec3 lensAt(vec2 px){
    vec2 d = px - uCenter; float r = length(d);
    if (r < uDisc) return vec3(0.0);
    vec2 src = uCenter + d * (1.0 - (uThetaE * uThetaE) / (r * r));
    vec3 c = texture2D(tScene, clamp(src / uRes, vec2(0.001), vec2(0.999))).rgb;
    return c * smoothstep(uDisc, uDisc * 1.02, r);
  }
  void main(){
    vec2 px = vUv * uRes;
    vec3 c = lensAt(px);
    if (uTaps > 1) { c += lensAt(px + vec2(0.35, 0.15)); c += lensAt(px + vec2(-0.15, 0.35)); c += lensAt(px + vec2(-0.3, -0.25)); c *= 0.25; }
    gl_FragColor = vec4(c, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;

// the same bending, as a pass in the post-processing chain (High and Medium)
const LENS_PASS = {
  uniforms: { tDiffuse: { value: null }, uRes: { value: new THREE.Vector2(1, 1) }, uCenter: { value: new THREE.Vector2() }, uDisc: { value: 10 }, uThetaE: { value: 16 }, uTaps: { value: 1 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform vec2 uRes; uniform vec2 uCenter; uniform float uDisc; uniform float uThetaE; uniform int uTaps;
    varying vec2 vUv;
    vec3 lensAt(vec2 px){
      vec2 d = px - uCenter; float r = length(d);
      if (r < uDisc) return vec3(0.0);
      vec2 src = uCenter + d * (1.0 - (uThetaE * uThetaE) / (r * r));
      return texture2D(tDiffuse, clamp(src / uRes, vec2(0.001), vec2(0.999))).rgb * smoothstep(uDisc, uDisc * 1.02, r);
    }
    void main(){
      vec2 px = vUv * uRes;
      vec3 c = lensAt(px);
      if (uTaps > 1) { c += lensAt(px + vec2(0.35, 0.15)); c += lensAt(px + vec2(-0.15, 0.35)); c += lensAt(px + vec2(-0.3, -0.25)); c *= 0.25; }
      gl_FragColor = vec4(c, 1.0);
    }`,
};

export function createScene(renderer) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 16 / 10, 0.01, 40000);
  let T = null;                       // current tier
  let stars = null;

  // sky
  const viewDir = new THREE.Vector3(-Math.SQRT1_2, -0.3, -Math.SQRT1_2).normalize();
  const bandNormal = new THREE.Vector3().crossVectors(viewDir, new THREE.Vector3(0.25, 1, 0)).normalize();
  const skyMat = new THREE.ShaderMaterial({
    uniforms: { uBand: { value: bandNormal }, uGain: { value: 1 } }, defines: { OCTAVES: 3 }, side: THREE.BackSide, depthWrite: false,
    vertexShader: 'varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: SKY_FRAG,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(12000, 48, 24), skyMat);
  sky.renderOrder = -4; sky.frustumCulled = false;
  scene.add(sky);

  // star
  const starGroup = new THREE.Group();
  scene.add(starGroup);
  const starUniforms = { uColor: { value: new THREE.Color(1, 1, 1) }, uTime: { value: 0 }, uCut: { value: 0 }, uBright: { value: 1.15 }, uSpots: { value: 1 }, uCells: { value: 12 }, uConv: { value: 1 } };
  const starMat = new THREE.ShaderMaterial({ uniforms: starUniforms, vertexShader: STAR_VERT, fragmentShader: STAR_FRAG, defines: { OCTAVES: 3 } });
  const starMesh = new THREE.Mesh(new THREE.SphereGeometry(1, 96, 64), starMat);
  starGroup.add(starMesh);

  const capUniforms = {
    uOuter: { value: new Array(MAX_LAYERS).fill(0) },
    uCol: { value: Array.from({ length: MAX_LAYERS }, () => new THREE.Color()) },
    uBurn: { value: new Array(MAX_LAYERS).fill(0) },
    uN: { value: 0 }, uTime: { value: 0 }, uBright: { value: 1.0 },
  };
  const capMat = new THREE.ShaderMaterial({
    uniforms: capUniforms, side: THREE.DoubleSide, defines: { OCTAVES: 2 },
    vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: CAP_FRAG,
  });
  const capGeo = new THREE.CircleGeometry(1, 96, -Math.PI / 2, Math.PI);  // the half with x >= 0
  const capA = new THREE.Mesh(capGeo, capMat);                             // plane x = 0, z >= 0
  capA.rotation.y = -Math.PI / 2;
  const capB = new THREE.Mesh(capGeo, capMat);                             // plane z = 0, x >= 0
  const caps = new THREE.Group(); caps.add(capA, capB); caps.visible = false;
  starGroup.add(caps);

  // glow: up to two billboards
  const makeGlow = (fall) => {
    const m = new THREE.ShaderMaterial({
      uniforms: { uColor: { value: new THREE.Color() }, uStrength: { value: 0 }, uFall: { value: fall }, uTime: { value: 0 }, uRays: { value: 0 } },
      vertexShader: BILL_VERT, fragmentShader: GLOW_FRAG, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), m);
    mesh.renderOrder = 2; mesh.visible = false;
    scene.add(mesh);
    return mesh;
  };
  const glows = [makeGlow(5.5), makeGlow(2.2)];

  // the whole star beside the cut-open one, and the Sun at the same scale for size. They share the star's
  // surface shader; main.js decides where they go (state.layout), along the camera's right.
  const twinMat = new THREE.ShaderMaterial({ uniforms: { ...starUniforms, uCut: { value: 0 } }, vertexShader: STAR_VERT, fragmentShader: STAR_FRAG, defines: { OCTAVES: 3 } });
  const twin = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 40), twinMat);   // drawn smaller than the main star, so fewer triangles
  twin.visible = false; scene.add(twin);
  const twinGlow = makeGlow(5.5);
  const sunUniforms = { uColor: { value: new THREE.Color(1, 1, 1) }, uTime: starUniforms.uTime, uCut: { value: 0 }, uBright: { value: 1.1 }, uSpots: { value: 0.5 }, uCells: { value: 12 }, uConv: { value: 1 } };
  const sunMat = new THREE.ShaderMaterial({ uniforms: sunUniforms, vertexShader: STAR_VERT, fragmentShader: STAR_FRAG, defines: { OCTAVES: 2 } });
  const sun = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), sunMat);
  sun.visible = false; scene.add(sun);
  const sunGlow = makeGlow(5.5);
  const rightV = new THREE.Vector3(), toV = new THREE.Vector3();
  let curLay = null;
  /** A glow billboard just behind a sphere's centre, scaled so it looks the right size from the camera. */
  function glowBehind(mesh, center, R, k) {
    toV.copy(center).sub(camera.position);
    const d = toV.length(), back = Math.min(R, d * 0.5);
    toV.normalize().multiplyScalar(back).add(center);
    bill(mesh, R * k * ((d + back) / d), toV);
  }

  // ending shells: a glowing shell mesh, and particles for texture
  let nebula = null, snShell = null;
  const glowShell = (inC, outC, stretch, seed, ring) => {
    const m = new THREE.ShaderMaterial({
      uniforms: { uIn: { value: new THREE.Color(...inC) }, uOut: { value: new THREE.Color(...outC) }, uAlpha: { value: 0 }, uTime: { value: 0 }, uSeed: { value: seed }, uStretch: { value: stretch }, uRing: { value: ring } },
      vertexShader: GLOWSHELL_VERT, fragmentShader: GLOWSHELL_FRAG, defines: { OCTAVES: 3 },
      blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 48), m);
    mesh.visible = false; mesh.renderOrder = 3;
    scene.add(mesh);
    return mesh;
  };
  const nebulaGlow = glowShell([0.2, 0.75, 0.7], [0.95, 0.25, 0.3], 1.3, 3.0, 1);
  const snGlow = glowShell([1.0, 0.85, 0.55], [1.0, 0.35, 0.12], 1.0, 11.0, 0);
  const SN_HOT = [new THREE.Color(0.85, 0.92, 1.0), new THREE.Color(1.0, 0.75, 0.45)];
  const SN_COOL = [new THREE.Color(1.0, 0.55, 0.25), new THREE.Color(0.85, 0.18, 0.1)];

  // remnants
  const remnantUniforms = { uColor: { value: new THREE.Color(0.85, 0.9, 1.0) }, uBright: { value: 2.2 }, uTime: { value: 0 } };
  const remnantMat = new THREE.ShaderMaterial({ uniforms: remnantUniforms, vertexShader: SIMPLE_VERT, fragmentShader: REMNANT_FRAG, defines: { OCTAVES: 2 } });
  const remnant = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), remnantMat);
  remnant.visible = false; scene.add(remnant);
  const remnantGlow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({
    uniforms: { uColor: { value: new THREE.Color(0.7, 0.8, 1.0) }, uStrength: { value: 0.8 }, uFall: { value: 4.5 }, uTime: { value: 0 }, uRays: { value: 0 } },
    vertexShader: BILL_VERT, fragmentShader: GLOW_FRAG, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false,
  }));
  remnantGlow.visible = false; remnantGlow.renderOrder = 2; scene.add(remnantGlow);
  const earth = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), new THREE.ShaderMaterial({ vertexShader: SIMPLE_VERT, fragmentShader: EARTH_FRAG }));
  earth.visible = false; scene.add(earth);
  const earthRing = new THREE.Mesh(new THREE.RingGeometry(1.0, 1.03, 96), new THREE.MeshBasicMaterial({ color: 0x8fb0d8, transparent: true, depthWrite: false, toneMapped: false }));
  earthRing.visible = false; scene.add(earthRing);

  // light bending
  let lensRT = null;
  const lensMat = new THREE.ShaderMaterial({
    uniforms: { tScene: { value: null }, uRes: { value: new THREE.Vector2(1, 1) }, uCenter: { value: new THREE.Vector2() }, uDisc: { value: 10 }, uThetaE: { value: 16 }, uTaps: { value: 1 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: LENS_FRAG, depthTest: false, depthWrite: false,
  });
  const lensScene = new THREE.Scene();
  const lensQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), lensMat);
  lensQuad.frustumCulled = false; lensScene.add(lensQuad);
  const lensCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  // post-processing (High and Medium): scene, light bending when needed, bloom, then tone mapping
  let composer = null, bloomPass = null, lensPass = null, size = { w: 1, h: 1, pr: 1 };
  function buildComposer() {
    if (composer) { composer.dispose(); composer = null; }
    if (!T.bloom) return;
    composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    lensPass = new ShaderPass(LENS_PASS); lensPass.enabled = false;
    composer.addPass(lensPass);
    bloomPass = new UnrealBloomPass(new THREE.Vector2(size.w * T.bloom.res, size.h * T.bloom.res), T.bloom.strength, T.bloom.radius, T.bloom.threshold);
    composer.addPass(bloomPass);
    composer.addPass(new OutputPass());
    resize(size.w, size.h, size.pr);
  }
  function resize(w, h, pr) {
    size = { w, h, pr };
    if (!composer) return;
    composer.setPixelRatio(pr);
    composer.setSize(w, h);
    bloomPass.resolution.set(w * pr * T.bloom.res, h * pr * T.bloom.res);
  }

  const state = {
    kmPerUnit: 1, starRadius: 1, starVisible: true, cut: 0, layers: [], temp: 5772, bright: 1,
    glow: 1, nebula: 0, nebulaAlpha: 0, sn: 0, snAlpha: 0,
    remnant: null, remnantRadius: 0, remnantAlpha: 0, earth: false, earthRadius: 0, earthOffset: 0,
    bh: false, bhRadius: 0,
  };

  const tmpV = new THREE.Vector3(), tmpR = new THREE.Vector3();

  function setTier(tier) {
    T = tier;
    if (stars) { scene.remove(stars); stars.geometry.dispose(); stars.material.dispose(); }
    stars = makeStars(T.stars); scene.add(stars);
    skyMat.defines = { OCTAVES: Math.min(4, T.surface) }; if (T.surface <= 1) skyMat.defines.SKY_PLAIN = 1; skyMat.needsUpdate = true;
    capMat.defines = { OCTAVES: T.surface <= 1 ? 1 : 2 }; capMat.needsUpdate = true;
    starMat.defines = { OCTAVES: T.surface };
    if (T.spots) starMat.defines.SPOTS = 1;
    if (T.cells) starMat.defines.CELLS = 1;
    starMat.needsUpdate = true;
    twinMat.defines = { ...starMat.defines }; twinMat.needsUpdate = true;
    sunMat.defines = { OCTAVES: Math.min(2, T.surface) }; if (T.spots) sunMat.defines.SPOTS = 1; sunMat.needsUpdate = true;
    for (const s of [nebula, snShell]) if (s) { scene.remove(s); s.geometry.dispose(); s.material.dispose(); }
    nebula = makeShell(T.particles, 'nebula'); scene.add(nebula);
    for (const g of [nebulaGlow, snGlow, remnant]) { g.material.defines = { OCTAVES: Math.max(2, Math.min(4, T.surface - 1)) }; if (T.surface <= 1) g.material.defines.NO_RIDGE = 1; g.material.needsUpdate = true; }
    snShell = makeShell(T.particles, 'sn'); scene.add(snShell);
    if (lensRT) { lensRT.dispose(); lensRT = null; }
    buildComposer();
  }

  /** Billboard a mesh at the origin (or a point) to face the camera, with a given world size. */
  function bill(mesh, size, at) {
    if (at) mesh.position.copy(at); else mesh.position.set(0, 0, 0);
    mesh.quaternion.copy(camera.quaternion);
    mesh.scale.set(size, size, size);
  }

  function update(dt, time, s) {
    Object.assign(state, s);
    const K = state.kmPerUnit;
    const R = state.starRadius / K;
    const lay = s.layout || null;
    curLay = lay;
    rightV.set(1, 0, 0).applyQuaternion(camera.quaternion);
    starGroup.position.copy(rightV).multiplyScalar(lay ? lay.main : 0);
    starGroup.visible = state.starVisible && R > 1e-4;
    starGroup.scale.setScalar(Math.max(R, 1e-4));
    starUniforms.uTime.value = time;
    starUniforms.uCut.value = state.cut > 0.5 ? 1 : 0;
    starUniforms.uBright.value = (T.bloom ? 1.0 : 1.12) * state.bright;
    // spots only on cool stars, as on the Sun and the red giants
    starUniforms.uSpots.value = Math.max(0, Math.min(1, (6500 - (state.temp || 6000)) / 1500));
    // convection shows on cool surfaces; hot blue stars have calm, radiative outer layers
    starUniforms.uConv.value = Math.max(0.15, Math.min(1, (12000 - (state.temp || 6000)) / 6000));
    starUniforms.uCells.value = state.cellScale || 12;
    caps.visible = state.cut > 0.5 && starGroup.visible;
    capUniforms.uTime.value = time;
    capUniforms.uBright.value = Math.max(0.4, state.bright);
    const L = state.layers.slice(0, MAX_LAYERS);
    capUniforms.uN.value = L.length;
    L.forEach((l, i) => {
      capUniforms.uOuter.value[i] = l.outer; capUniforms.uCol.value[i].setRGB(l.color[0], l.color[1], l.color[2]);
      capUniforms.uBurn.value[i] = l.role === 'core' || l.role === 'shell' ? 1 : 0;
    });
    const rgb = state.rgb || [1, 1, 1];
    starUniforms.uColor.value.setRGB(rgb[0], rgb[1], rgb[2]);

    // glow
    const g = state.glow * (starGroup.visible ? 1 : 0);
    glows.forEach((mesh, i) => {
      const on = g > 0.01 && i < T.glow;
      mesh.visible = on;
      if (!on) return;
      // behind the star's centre, scaled up to look the same size: the sphere and the cut faces hide its middle
      glowBehind(mesh, starGroup.position, R, i ? 5.2 : 2.7);
      const u = mesh.material.uniforms;
      u.uColor.value.setRGB(rgb[0], rgb[1], rgb[2]);
      u.uStrength.value = g * (T.bloom ? (i ? 0.07 : 0.45) : (i ? 0.3 : 0.8)) * state.bright;
      u.uTime.value = time; u.uRays.value = T.rays ? 0.55 : 0;
    });

    // the whole star, and the Sun for size
    twin.visible = !!(lay && lay.twin !== null) && starGroup.visible;
    // on Low the extra glows are left out: each is a large see-through square, costly on a weak device
    twinGlow.visible = twin.visible && T.glow > 1;
    if (twin.visible) {
      twin.position.copy(rightV).multiplyScalar(lay.twin);
      twin.scale.setScalar(Math.max(R, 1e-4));
      twin.quaternion.copy(starGroup.quaternion);
      glowBehind(twinGlow, twin.position, R, 2.7);
      const u = twinGlow.material.uniforms;   // (drawn only when visible)
      u.uColor.value.setRGB(rgb[0], rgb[1], rgb[2]);
      u.uStrength.value = g * (T.bloom ? 0.45 : 0.8) * state.bright;
      u.uTime.value = time; u.uRays.value = T.rays ? 0.55 : 0;
    }
    const sr = lay && lay.sun !== null ? lay.sunR : 0;
    sun.visible = !!(lay && lay.sun !== null && lay.sunDraw) && starGroup.visible;
    sunGlow.visible = sun.visible && T.glow > 1;
    if (sun.visible) {
      sun.position.copy(rightV).multiplyScalar(lay.sun);
      sun.scale.setScalar(Math.max(sr, 1e-5));
      sunUniforms.uColor.value.setRGB(lay.sunRgb[0], lay.sunRgb[1], lay.sunRgb[2]);
      sunUniforms.uBright.value = T.bloom ? 1.0 : 1.12;
      glowBehind(sunGlow, sun.position, sr, 2.7);
      const u = sunGlow.material.uniforms;
      u.uColor.value.setRGB(lay.sunRgb[0], lay.sunRgb[1], lay.sunRgb[2]);
      u.uStrength.value = T.bloom ? 0.45 : 0.8;
      u.uTime.value = time; u.uRays.value = 0;
    }

    // shells (sizes in scene units; point size from the viewport height)
    const pxScale = renderer.domElement.height / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
    // the supernova cloud cools from white-hot to red as it expands (drawn for effect)
    const heat = Math.max(0, Math.min(1, state.snHeat === undefined ? 0.5 : state.snHeat));
    snGlow.material.uniforms.uIn.value.copy(SN_COOL[0]).lerp(SN_HOT[0], heat);
    snGlow.material.uniforms.uOut.value.copy(SN_COOL[1]).lerp(SN_HOT[1], heat);
    for (const [g, t, a] of [[nebulaGlow, state.nebula, state.nebulaAlpha], [snGlow, state.sn, state.snAlpha]]) {
      g.visible = a > 0.005;
      g.scale.setScalar(Math.max(t, 1e-4) * 0.97);
      g.material.uniforms.uAlpha.value = a * (g === nebulaGlow ? (T.bloom ? 0.42 : 0.75) : (T.bloom ? 0.55 : 0.7));
      g.material.uniforms.uTime.value = time;
    }
    for (const [shell, t, a] of [[nebula, state.nebula, state.nebulaAlpha], [snShell, state.sn, state.snAlpha]]) {
      shell.visible = a > 0.005;
      shell.material.uniforms.uRadius.value = t;
      shell.material.uniforms.uAlpha.value = a * (shell === nebula ? 0.45 : 0.8);
      shell.material.uniforms.uPx.value = pxScale;
    }

    // remnant
    const rr = state.remnantRadius / K;
    remnant.visible = !!state.remnant && state.remnantAlpha > 0.01;
    remnant.scale.setScalar(Math.max(rr, 1e-5));
    remnantUniforms.uBright.value = (state.remnant === 'ns' ? 1.5 : 1.35) * state.remnantAlpha;
    if (state.remnant === 'ns') remnantUniforms.uColor.value.setRGB(0.5, 0.66, 1.0);
    else remnantUniforms.uColor.value.setRGB(0.88, 0.93, 1.0);
    remnantUniforms.uTime.value = time;
    // while the view zooms in, the remnant is a point of light at least a few pixels across
    const minPx = 7 / (renderer.domElement.height / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.length()));
    const pointLike = !!state.remnant && state.remnantPoint;
    remnantGlow.visible = remnant.visible || pointLike;
    if (remnantGlow.visible) {
      bill(remnantGlow, Math.max(rr * 4.0, minPx * renderer.getPixelRatio() * 6));
      remnantGlow.material.uniforms.uStrength.value = 0.8 * Math.max(state.remnantAlpha, pointLike ? 1 : 0);
    }
    earth.visible = state.earth; earthRing.visible = state.earth;
    if (state.earth) {
      const er = state.earthRadius / K, off = state.earthOffset / K;
      earth.scale.setScalar(er); earth.position.set(0, 0, 0);
      // to the viewer's right of the white dwarf
      tmpR.set(1, 0, 0).applyQuaternion(camera.quaternion);
      earth.position.copy(tmpR).multiplyScalar(off);
      bill(earthRing, er * 1.04, earth.position);
    }

    if (stars) stars.material.uniforms.uScale.value = renderer.getPixelRatio();
    // the sky is a little brighter around the black hole, so its silhouette shows
    skyMat.uniforms.uGain.value += ((state.bh ? 4.0 : 1) - skyMat.uniforms.uGain.value) * Math.min(1, dt * 2);
  }

  /** Pixels per scene unit at the distance of the origin, in CSS pixels. */
  function pixelsPerUnit(cssHeight) {
    const d = camera.position.length();
    return (cssHeight / 2) / (Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * d);
  }

  /** Screen position (CSS px) of a world point; null if behind the camera. */
  function project(world, w, h) {
    tmpV.copy(world).project(camera);
    if (!(tmpV.z > -1 && tmpV.z < 1)) return null;
    return { x: (tmpV.x * 0.5 + 0.5) * w, y: (-tmpV.y * 0.5 + 0.5) * h };
  }

  /** Where to pin the label of layer i on the cut face (world coordinates). */
  function layerAnchor(i, inner, outer, out = new THREE.Vector3()) {
    const R = state.starRadius / state.kmPerUnit;
    const r = ((inner + outer) / 2) * R;
    const ang = THREE.MathUtils.degToRad(62 - i * 19);
    return out.set(r * Math.cos(ang), r * Math.sin(ang), 0).add(starGroup.position);
  }
  /** Centres of the star, the whole star beside it and the Sun (world coordinates). */
  const starCenter = (out = new THREE.Vector3()) => out.copy(starGroup.position);
  const twinCenter = (out = new THREE.Vector3()) => out.copy(twin.position);
  const sunCenter = (out = new THREE.Vector3()) => out.copy(rightV).multiplyScalar(curLay && curLay.sun !== null ? curLay.sun : 0);

  function render() {
    if (composer) {
      lensPass.enabled = !!state.bh;
      if (state.bh) {
        const bw = size.w * size.pr, bh = size.h * size.pr;
        tmpV.set(0, 0, 0).project(camera);
        const ppu = (bh / 2) / (Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.length());
        const disc = (state.bhRadius / state.kmPerUnit) * ppu;
        const u = lensPass.uniforms;
        u.uRes.value.set(bw, bh); u.uCenter.value.set((tmpV.x * 0.5 + 0.5) * bw, (tmpV.y * 0.5 + 0.5) * bh);
        u.uDisc.value = disc; u.uThetaE.value = disc * 1.7; u.uTaps.value = T.lens.taps;
      }
      composer.render();
      return;
    }
    if (!state.bh) { renderer.setRenderTarget(null); renderer.render(scene, camera); return; }
    const buf = renderer.getDrawingBufferSize(new THREE.Vector2());
    const sc = T.lens.res;
    const w = Math.max(2, Math.round(buf.x * sc)), h = Math.max(2, Math.round(buf.y * sc));
    if (!lensRT || lensRT.width !== w || lensRT.height !== h) {
      if (lensRT) lensRT.dispose();
      lensRT = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: true });
    }
    renderer.setRenderTarget(lensRT);
    renderer.render(scene, camera);
    renderer.setRenderTarget(null);
    // black hole centre and disc radius in render-target pixels
    tmpV.set(0, 0, 0).project(camera);
    const cx = (tmpV.x * 0.5 + 0.5) * w, cy = (tmpV.y * 0.5 + 0.5) * h;
    const ppu = (h / 2) / (Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.length());
    const disc = (state.bhRadius / state.kmPerUnit) * ppu;
    const u = lensMat.uniforms;
    u.tScene.value = lensRT.texture; u.uRes.value.set(w, h); u.uCenter.value.set(cx, cy);
    u.uDisc.value = disc; u.uThetaE.value = disc * 1.7; u.uTaps.value = T.lens.taps;
    renderer.render(lensScene, lensCam);
  }

  return { scene, camera, setTier, update, render, resize, pixelsPerUnit, project, layerAnchor, starCenter, twinCenter, sunCenter, get tier() { return T; } };
}
