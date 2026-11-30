// The 3D view: star field, the star with its surface shader and cutaway, glow, the glowing shells of the
// endings, the remnants, and the light-bending illustration around the black hole.
// Scene units: the director chooses how many kilometres one unit stands for (kmPerUnit), so the main
// object is always about one unit across and the scale bar can be worked out from the camera.
import * as THREE from 'three';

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
    size[i] = 0.9 + 2.6 * m * m * m;
    const warm = rnd();
    tint[i * 3] = 0.82 + 0.18 * warm; tint[i * 3 + 1] = 0.86 + 0.1 * rnd(); tint[i * 3 + 2] = 1.0 - 0.22 * warm;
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
    float n = fbm(d * 4.0 + 3.1);
    #if OCTAVES > 2
      n = mix(n, fbm(d * 14.0), 0.4);
    #endif
    float dust = smoothstep(0.42, 0.6, fbm(d * 7.0 + 11.0)) * exp(-b * b * 60.0);
    vec3 col = uGain * vec3(0.009, 0.008, 0.012) * band * (0.4 + 1.2 * n) * (1.0 - 0.8 * dust) + vec3(0.0006, 0.0008, 0.0016);
    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }`;

// ---- the star's surface ----
const STAR_VERT = `
  varying vec3 vObj; varying vec3 vN; varying vec3 vW;
  void main(){ vObj = normalize(position); vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`;
const STAR_FRAG = `
  uniform vec3 uColor; uniform float uTime; uniform float uCut; uniform float uBright; uniform float uSpots;
  varying vec3 vObj; varying vec3 vN; varying vec3 vW;
  ${NOISE3}
  void main(){
    if (uCut > 0.5 && vObj.x > 0.0 && vObj.z > 0.0) discard;
    vec3 N = normalize(vN); vec3 V = normalize(cameraPosition - vW);
    float mu = max(dot(N, V), 0.0);
    float limb = 0.32 + 0.68 * pow(mu, 0.6);
    float a = uTime * 0.025; float ca = cos(a), sa = sin(a);
    vec3 q = vec3(ca * vObj.x - sa * vObj.z, vObj.y, sa * vObj.x + ca * vObj.z);
    float n = fbm(q * 5.0 + vec3(0.0, uTime * 0.04, 0.0));
    #if OCTAVES > 2
      n = mix(n, fbm(q * 26.0 + uTime * 0.12), 0.55);
    #endif
    vec3 col = pow(uColor, vec3(1.6)) * (0.72 + 0.56 * n);
    #ifdef SPOTS
      float s = smoothstep(0.7, 0.78, fbm(q * 5.0 + 31.0)) * uSpots;
      col *= 1.0 - 0.45 * s;
    #endif
    col *= limb * uBright;
    col = mix(vec3(dot(col, vec3(0.2126, 0.7152, 0.0722))), col, 1.15);
    gl_FragColor = vec4(max(col, 0.0), 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;

// ---- the cut faces of the cutaway: concentric layers drawn on two half-discs ----
const MAX_LAYERS = 8;
const CAP_FRAG = `
  uniform float uOuter[${MAX_LAYERS}]; uniform vec3 uCol[${MAX_LAYERS}]; uniform int uN; uniform float uTime; uniform float uBright;
  varying vec3 vP;
  ${NOISE3}
  void main(){
    float r = length(vP.xy);
    if (r > 1.0) discard;
    vec3 col = vec3(0.0); float edge = 1.0;
    for (int i = 0; i < ${MAX_LAYERS}; i++) {
      if (i >= uN) break;
      float outer = uOuter[i];
      if (r <= outer) { col = uCol[i]; edge = abs(r - outer); }
    }
    float heat = 0.8 + 0.35 * (1.0 - r);
    float n = fbm(vec3(vP.xy * 9.0, uTime * 0.2));
    col *= heat * (0.85 + 0.3 * n);
    col *= mix(0.35, 1.0, smoothstep(0.0, 0.012, edge));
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
  uniform vec3 uIn; uniform vec3 uOut; uniform float uAlpha; uniform float uTime; uniform float uSeed;
  varying vec3 vObj; varying vec3 vN; varying vec3 vW;
  ${NOISE3}
  void main(){
    vec3 V = normalize(cameraPosition - vW);
    float mu = abs(dot(normalize(vN), V));
    float rim = pow(1.0 - mu, 1.6);
    float n = fbm(vObj * 3.2 + uSeed + vec3(0.0, uTime * 0.02, 0.0));
    float fil = smoothstep(0.35, 0.75, n);
    float a = (0.1 + rim * 1.25) * (0.35 + 0.9 * fil) * uAlpha;
    vec3 col = mix(uIn, uOut, smoothstep(0.15, 0.8, rim));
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
  const starUniforms = { uColor: { value: new THREE.Color(1, 1, 1) }, uTime: { value: 0 }, uCut: { value: 0 }, uBright: { value: 1.15 }, uSpots: { value: 1 } };
  const starMat = new THREE.ShaderMaterial({ uniforms: starUniforms, vertexShader: STAR_VERT, fragmentShader: STAR_FRAG, defines: { OCTAVES: 3 } });
  const starMesh = new THREE.Mesh(new THREE.SphereGeometry(1, 96, 64), starMat);
  starGroup.add(starMesh);

  const capUniforms = {
    uOuter: { value: new Array(MAX_LAYERS).fill(0) },
    uCol: { value: Array.from({ length: MAX_LAYERS }, () => new THREE.Color()) },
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
  const glows = [0, 1].map((i) => {
    const m = new THREE.ShaderMaterial({
      uniforms: { uColor: { value: new THREE.Color() }, uStrength: { value: 0 }, uFall: { value: i ? 2.2 : 5.5 }, uTime: { value: 0 }, uRays: { value: 0 } },
      vertexShader: BILL_VERT, fragmentShader: GLOW_FRAG, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), m);
    mesh.renderOrder = 2; mesh.visible = false;
    scene.add(mesh);
    return mesh;
  });

  // ending shells: a glowing shell mesh, and particles for texture
  let nebula = null, snShell = null;
  const glowShell = (inC, outC, stretch, seed) => {
    const m = new THREE.ShaderMaterial({
      uniforms: { uIn: { value: new THREE.Color(...inC) }, uOut: { value: new THREE.Color(...outC) }, uAlpha: { value: 0 }, uTime: { value: 0 }, uSeed: { value: seed }, uStretch: { value: stretch } },
      vertexShader: GLOWSHELL_VERT, fragmentShader: GLOWSHELL_FRAG, defines: { OCTAVES: 3 },
      blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 48), m);
    mesh.visible = false; mesh.renderOrder = 3;
    scene.add(mesh);
    return mesh;
  };
  const nebulaGlow = glowShell([0.2, 0.75, 0.7], [0.95, 0.25, 0.3], 1.3, 3.0);
  const snGlow = glowShell([1.0, 0.85, 0.55], [1.0, 0.35, 0.12], 1.0, 11.0);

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
    skyMat.defines = { OCTAVES: Math.min(4, T.surface) }; skyMat.needsUpdate = true;
    starMat.defines = { OCTAVES: T.surface };
    if (T.spots) starMat.defines.SPOTS = 1;
    starMat.needsUpdate = true;
    for (const s of [nebula, snShell]) if (s) { scene.remove(s); s.geometry.dispose(); s.material.dispose(); }
    nebula = makeShell(T.particles, 'nebula'); scene.add(nebula);
    for (const g of [nebulaGlow, snGlow, remnant]) { g.material.defines = { OCTAVES: Math.max(1, Math.min(4, T.surface - 1)) }; g.material.needsUpdate = true; }
    snShell = makeShell(T.particles, 'sn'); scene.add(snShell);
    if (lensRT) { lensRT.dispose(); lensRT = null; }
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
    starGroup.visible = state.starVisible && R > 1e-4;
    starGroup.scale.setScalar(Math.max(R, 1e-4));
    starUniforms.uTime.value = time;
    starUniforms.uCut.value = state.cut > 0.5 ? 1 : 0;
    starUniforms.uBright.value = 1.15 * state.bright;
    // spots only on cool stars, as on the Sun and the red giants
    starUniforms.uSpots.value = Math.max(0, Math.min(1, (6500 - (state.temp || 6000)) / 1500));
    caps.visible = state.cut > 0.5 && starGroup.visible;
    capUniforms.uTime.value = time;
    capUniforms.uBright.value = Math.max(0.4, state.bright);
    const L = state.layers.slice(0, MAX_LAYERS);
    capUniforms.uN.value = L.length;
    L.forEach((l, i) => { capUniforms.uOuter.value[i] = l.outer; capUniforms.uCol.value[i].setRGB(l.color[0], l.color[1], l.color[2]); });
    const rgb = state.rgb || [1, 1, 1];
    starUniforms.uColor.value.setRGB(rgb[0], rgb[1], rgb[2]);

    // glow
    const g = state.glow * (starGroup.visible ? 1 : 0);
    glows.forEach((mesh, i) => {
      const on = g > 0.01 && i < T.glow;
      mesh.visible = on;
      if (!on) return;
      // behind the star's centre, scaled up to look the same size: the sphere and the cut faces hide its middle
      const d = camera.position.length(), back = Math.min(R, d * 0.5);
      tmpV.copy(camera.position).normalize().multiplyScalar(-back);
      bill(mesh, R * (i ? 5.2 : 2.7) * ((d + back) / d), tmpV.clone());
      const u = mesh.material.uniforms;
      u.uColor.value.setRGB(rgb[0], rgb[1], rgb[2]);
      u.uStrength.value = g * (i ? 0.35 : 0.9) * state.bright;
      u.uTime.value = time; u.uRays.value = T.rays ? 1 : 0;
    });

    // shells (sizes in scene units; point size from the viewport height)
    const pxScale = renderer.domElement.height / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
    for (const [g, t, a] of [[nebulaGlow, state.nebula, state.nebulaAlpha], [snGlow, state.sn, state.snAlpha]]) {
      g.visible = a > 0.005;
      g.scale.setScalar(Math.max(t, 1e-4) * 0.97);
      g.material.uniforms.uAlpha.value = a * (g === nebulaGlow ? 0.95 : 0.7);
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
    return out.set(r * Math.cos(ang), r * Math.sin(ang), 0);
  }

  function render() {
    if (!state.bh) { renderer.setRenderTarget(null); renderer.render(scene, camera); return; }
    const size = renderer.getDrawingBufferSize(new THREE.Vector2());
    const sc = T.lens.res;
    const w = Math.max(2, Math.round(size.x * sc)), h = Math.max(2, Math.round(size.y * sc));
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

  return { scene, camera, setTier, update, render, pixelsPerUnit, project, layerAnchor, get tier() { return T; } };
}
