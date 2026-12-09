/**
 * Aether Flux — GetLayers scene (getlayers.ai/?layer=aether-flux), ported to a
 * framework-agnostic class for this Next.js app.
 *
 * Contract (from GetLayers): skin is mutable, motion + composition are preserved.
 * Re-tint ONLY through CONFIG — never edit the GLSL, it carries the curl-noise flow field.
 *
 * Port changes vs. the HTML master:
 *  - modern three (WebGLRenderer / CylinderGeometry instead of removed WebGL1 / *BufferGeometry)
 *  - bound to a container instead of window (size, pointer)
 *  - pause / resume / dispose for React lifecycle + offscreen pausing
 *  - background colour matched to the site (#08090B)
 *  - DPR capped, grid density configurable per device tier
 */
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { GammaCorrectionShader } from "three/examples/jsm/shaders/GammaCorrectionShader.js";
import { CopyShader } from "three/examples/jsm/shaders/CopyShader.js";

export const AETHER_DEFAULTS = {
  silverCool: "#9fb0c4",
  silverWarm: "#f4eee2",
  specColor: "#ffffff",
  dustColor: "#7d93b0",
  ambient: 0.12,
  keyLight: 1.15,
  gridN: 26,
  rodLength: 0.55,
  rodRadius: 0.74,
  flowFreq: 1.01,
  flowSpeed: 0.215,
  spin: 0.14,
  camDist: 7.4,
  parallax: 0.55,
  cursorRadius: 0.75,
  cursorPush: 0.4,
  cursorSwirl: 0.8,
  dust: 0,
  mainAlpha: 1,
};

export type AetherConfig = typeof AETHER_DEFAULTS;

/** Site tint — the brand palette applied through CONFIG (GetLayers tint workflow). */
export const AETHER_SITE_TINT: Partial<AetherConfig> = {
  silverCool: "#2c3446",
  silverWarm: "#dfe4f0",
  specColor: "#537aff",
  dustColor: "#858a96",
  dust: 0.45,
  ambient: 0.1,
  keyLight: 1.05,
  flowSpeed: 0.16,
  spin: 0.09,
  mainAlpha: 0.92,
};

const LAYERS = { TORUS_SCENE: 1, BLOOM_SCENE: 2, ENTIRE_SCENE: 3 };
const BG = 0x08090b;

function hexToVec3(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return new THREE.Vector3(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255);
}

const FinalPass = {
  uniforms: {
    tDiffuse: { value: null },
    torusTexture: { value: null as THREE.Texture | null },
    bloomTexture: { value: null as THREE.Texture | null },
    haloTexture: { value: null },
  },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position, 1.0); }`,
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform sampler2D bloomTexture; uniform sampler2D torusTexture; uniform sampler2D haloTexture;
    varying vec2 vUv;
    void main() {
      vec3 halo = texture2D(haloTexture, vUv).xyz;
      gl_FragColor = vec4(texture2D(bloomTexture, vUv).xyz + texture2D(torusTexture, vUv).xyz + texture2D(tDiffuse, vUv).xyz + halo, 1.);
    }`,
};

const NOISE_GLSL = `
  vec3 mod289(vec3 x){ return x - floor(x * (1.0/289.0)) * 289.0; }
  vec4 mod289(vec4 x){ return x - floor(x * (1.0/289.0)) * 289.0; }
  vec4 permute(vec4 x){ return mod289(((x*34.0)+1.0)*x); }
  vec4 taylorInvSqrt(vec4 r){ return 1.79284291400159 - 0.85373472095314 * r; }
  float snoise(vec3 v){
    const vec2 C = vec2(1.0/6.0, 1.0/3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0)*2.0 + 1.0;
    vec4 s1 = floor(b1)*2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }
  vec3 snoiseVec3(vec3 x){
    float s  = snoise(x);
    float s1 = snoise(vec3(x.y - 19.1, x.z + 33.4, x.x + 47.2));
    float s2 = snoise(vec3(x.z + 74.2, x.x - 124.5, x.y + 99.4));
    return vec3(s, s1, s2);
  }
  vec3 curlNoise(vec3 p){
    const float e = 0.1;
    vec3 dx = vec3(e, 0.0, 0.0);
    vec3 dy = vec3(0.0, e, 0.0);
    vec3 dz = vec3(0.0, 0.0, e);
    vec3 p_x0 = snoiseVec3(p - dx); vec3 p_x1 = snoiseVec3(p + dx);
    vec3 p_y0 = snoiseVec3(p - dy); vec3 p_y1 = snoiseVec3(p + dy);
    vec3 p_z0 = snoiseVec3(p - dz); vec3 p_z1 = snoiseVec3(p + dz);
    float x = p_y1.z - p_y0.z - p_z1.y + p_z0.y;
    float y = p_z1.x - p_z0.x - p_x1.z + p_x0.z;
    float z = p_x1.y - p_x0.y - p_y1.x + p_y0.x;
    return vec3(x, y, z) / (2.0 * e);
  }
`;

const ROD_VERT =
  NOISE_GLSL +
  `
  attribute vec3 aCenter; attribute float aRand;
  uniform float uFlowPhase; uniform float uFreq; uniform float uRodLen; uniform float uRodRad;
  uniform float uBurstT; uniform float uBurstAmt;
  uniform vec3 uPointer; uniform vec3 uViewLocal;
  uniform float uPtrStr; uniform float uPtrRad; uniform float uPtrPush; uniform float uPtrSwirl;
  varying vec3 vNormal; varying vec3 vView; varying float vAxis; varying float vY; varying float vGlow; varying float vRand;
  void main(){
    vRand = aRand;
    vec3 toP = aCenter - uPointer;
    float pd = length(toP);
    float infl = exp(-(pd * pd) / (uPtrRad * uPtrRad)) * uPtrStr;
    vec3 outDir = pd > 1e-4 ? toP / pd : vec3(0.0, 1.0, 0.0);
    vec3 ctr = aCenter + outDir * infl * uPtrPush;
    vec3 dom = ctr * uFreq + vec3(0.0, uFlowPhase, uFlowPhase * 0.6);
    vec3 dir = curlNoise(dom);
    float dl = length(dir);
    dir = dl > 1e-4 ? dir / dl : vec3(0.0, 1.0, 0.0);
    vec3 tang = cross(normalize(uViewLocal), toP);
    float tl = length(tang);
    if (tl > 1e-4) dir = normalize(mix(dir, tang / tl, clamp(infl * uPtrSwirl, 0.0, 0.92)));
    vec3 up = abs(dir.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
    vec3 tx = normalize(cross(up, dir));
    vec3 bz = cross(dir, tx);
    mat3 basis = mat3(tx, dir, bz);
    float d = length(aCenter);
    float ring = exp(-pow((d - uBurstT * 2.6) / 0.45, 2.0)) * uBurstAmt;
    vGlow = ring + infl * 0.7;
    float lenJ = uRodLen * (0.62 + 0.85 * aRand);
    float len = lenJ * (1.0 + ring * 0.9 + infl * 0.6);
    vec3 p = position;
    vY = p.y + 0.5;
    p.y *= len;
    p.xz *= uRodRad * (0.7 + 0.5 * aRand);
    vec3 world = ctr + basis * p;
    vec4 mv = modelViewMatrix * vec4(world, 1.0);
    gl_Position = projectionMatrix * mv;
    vNormal = normalize(normalMatrix * (basis * normal));
    vView = normalize(-mv.xyz);
    vec3 axisView = normalize((modelViewMatrix * vec4(dir, 0.0)).xyz);
    vAxis = abs(dot(axisView, vView));
  }`;

const ROD_FRAG = `
  precision highp float;
  uniform vec3 uCool; uniform vec3 uWarm; uniform vec3 uSpec;
  uniform float uAmbient; uniform float uKey; uniform float iAlpha;
  varying vec3 vNormal; varying vec3 vView; varying float vAxis; varying float vY; varying float vGlow; varying float vRand;
  void main(){
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vView);
    if (dot(N, V) < 0.0) N = -N;
    vec3 L = normalize(vec3(-0.35, 0.78, 0.52));
    float diff = max(dot(N, L), 0.0);
    float fres = pow(1.0 - max(dot(N, V), 0.0), 3.0);
    vec3  H = normalize(L + V);
    float spec = pow(max(dot(N, H), 0.0), 46.0);
    vec3 base = mix(uCool, uWarm, diff * 0.85 + 0.15);
    vec3 col = base * (uAmbient + uKey * diff);
    col += uWarm * fres * 0.5;
    col += uSpec * spec * (0.7 + 0.6 * vAxis);
    float glint = smoothstep(0.86, 1.0, vAxis);
    col += uSpec * glint * (0.35 + 0.4 * vRand);
    col *= mix(0.55, 1.12, vY);
    col += uWarm * vGlow * 1.6;
    gl_FragColor = vec4(col * iAlpha, 1.0);
  }`;

export class AetherFlux {
  private config: AetherConfig;
  private container: HTMLElement;
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera: THREE.PerspectiveCamera;
  private composers: EffectComposer[] = [];
  private torusComposer!: EffectComposer;
  private bloomComposer!: EffectComposer;
  private finalComposer!: EffectComposer;
  private group = new THREE.Group();
  private uniforms: Record<string, THREE.IUniform>;
  private dustUniforms!: Record<string, THREE.IUniform>;
  private dust!: THREE.Points;
  private mesh?: THREE.Mesh;
  private geometry?: THREE.InstancedBufferGeometry;
  private baseGeometry?: THREE.CylinderGeometry;
  private material?: THREE.ShaderMaterial;
  private spacing = 0.1;
  private pointer = new THREE.Vector2(0, 0);
  private ptrActive = false;
  private tilt = 0;
  private t0 = performance.now() / 1000;
  private appearStart = performance.now();
  private raf = 0;
  private running = false;
  private maxDpr: number;
  private ro: ResizeObserver;
  private _ray = new THREE.Vector3();
  private _dir = new THREE.Vector3();
  private _n = new THREE.Vector3();
  private _hit = new THREE.Vector3();
  private _invq = new THREE.Quaternion();

  constructor(canvas: HTMLCanvasElement, container: HTMLElement, config: Partial<AetherConfig> = {}, opts: { maxDpr?: number } = {}) {
    this.config = { ...AETHER_DEFAULTS, ...config };
    this.container = container;
    this.maxDpr = opts.maxDpr ?? 1.75;

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, this.maxDpr));

    this.scene.background = new THREE.Color(BG);
    this.scene.fog = new THREE.Fog(BG, 0, 15);
    this.camera = new THREE.PerspectiveCamera(45, 1, 0.1, 80);
    this.camera.position.set(0, 0, 4.3);
    this.camera.layers.enable(LAYERS.TORUS_SCENE);
    this.camera.layers.enable(LAYERS.BLOOM_SCENE);
    this.camera.layers.enable(LAYERS.ENTIRE_SCENE);
    this.scene.add(this.camera);

    const renderScene = new RenderPass(this.scene, this.camera);
    const size = new THREE.Vector2(container.clientWidth || 1, container.clientHeight || 1);
    this.torusComposer = new EffectComposer(this.renderer);
    this.torusComposer.renderToScreen = false;
    this.torusComposer.addPass(renderScene);
    this.torusComposer.addPass(new ShaderPass(GammaCorrectionShader));
    this.torusComposer.addPass(new UnrealBloomPass(size, 0.22, 0.2, 0));
    this.torusComposer.addPass(new ShaderPass(CopyShader));
    this.bloomComposer = new EffectComposer(this.renderer);
    this.bloomComposer.renderToScreen = false;
    this.bloomComposer.addPass(renderScene);
    this.bloomComposer.addPass(new UnrealBloomPass(size, 0.32, 0.6, 0.55));
    this.bloomComposer.addPass(new ShaderPass(GammaCorrectionShader));
    const finalPass = new ShaderPass(FinalPass);
    finalPass.uniforms.bloomTexture.value = this.bloomComposer.renderTarget1.texture;
    finalPass.uniforms.torusTexture.value = this.torusComposer.renderTarget1.texture;
    this.finalComposer = new EffectComposer(this.renderer);
    this.finalComposer.addPass(renderScene);
    this.finalComposer.addPass(finalPass);
    this.composers = [this.torusComposer, this.bloomComposer, this.finalComposer];

    this.uniforms = {
      iTime: { value: 0 },
      iAlpha: { value: 0 },
      uFlowPhase: { value: 0 },
      uFreq: { value: this.config.flowFreq },
      uRodLen: { value: 1 },
      uRodRad: { value: 1 },
      uCool: { value: hexToVec3(this.config.silverCool) },
      uWarm: { value: hexToVec3(this.config.silverWarm) },
      uSpec: { value: hexToVec3(this.config.specColor) },
      uAmbient: { value: this.config.ambient },
      uKey: { value: this.config.keyLight },
      uBurstT: { value: 0 },
      uBurstAmt: { value: 0 },
      uPointer: { value: new THREE.Vector3(99, 99, 99) },
      uViewLocal: { value: new THREE.Vector3(0, 0, 1) },
      uPtrStr: { value: 0 },
      uPtrRad: { value: this.config.cursorRadius },
      uPtrPush: { value: this.config.cursorPush },
      uPtrSwirl: { value: this.config.cursorSwirl },
    };

    this.scene.add(this.group);
    this.build();
    this.buildDust();
    this.applyConfig();

    container.addEventListener("pointermove", this.onMove, { passive: true });
    container.addEventListener("pointerleave", this.onLeave);
    container.addEventListener("pointerdown", this.onDown);
    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(container);
    this.resize();
  }

  private build() {
    const N = Math.max(6, Math.round(this.config.gridN));
    const half = 1.3;
    const spacing = (half * 2) / (N - 1);
    this.spacing = spacing;
    const centers: number[] = [];
    const rands: number[] = [];
    for (let ix = 0; ix < N; ix++)
      for (let iy = 0; iy < N; iy++)
        for (let iz = 0; iz < N; iz++) {
          const x = -half + ix * spacing;
          const y = -half + iy * spacing;
          const z = -half + iz * spacing;
          const edge = Math.min(half - Math.abs(x), Math.min(half - Math.abs(y), half - Math.abs(z)));
          const keep = Math.random() > Math.min(0.45, edge * 0.5);
          if (!keep && edge > 0.12) continue;
          centers.push(x, y, z);
          rands.push(Math.random());
        }

    // Shared base geometry: never dispose while the instanced geo references it.
    const base = new THREE.CylinderGeometry(0.55, 1.0, 1.0, 6, 1, false);
    const geo = new THREE.InstancedBufferGeometry();
    geo.index = base.index;
    geo.setAttribute("position", base.attributes.position);
    geo.setAttribute("normal", base.attributes.normal);
    geo.setAttribute("aCenter", new THREE.InstancedBufferAttribute(new Float32Array(centers), 3));
    geo.setAttribute("aRand", new THREE.InstancedBufferAttribute(new Float32Array(rands), 1));
    geo.instanceCount = rands.length;

    this.material = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      vertexShader: ROD_VERT,
      fragmentShader: ROD_FRAG,
      transparent: false,
      depthTest: true,
      depthWrite: true,
    });
    this.baseGeometry = base;
    this.geometry = geo;
    this.mesh = new THREE.Mesh(geo, this.material);
    this.mesh.frustumCulled = false;
    this.mesh.layers.enable(LAYERS.ENTIRE_SCENE);
    this.group.add(this.mesh);
  }

  private buildDust() {
    const DN = 420;
    const dpos = new Float32Array(DN * 3);
    const dsize = new Float32Array(DN);
    for (let i = 0; i < DN; i++) {
      const r = 3.0 + Math.random() * 9.0;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      dpos[i * 3] = r * Math.sin(ph) * Math.cos(th);
      dpos[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th);
      dpos[i * 3 + 2] = r * Math.cos(ph);
      dsize[i] = 1.0 + Math.random() * 2.0;
    }
    const dgeo = new THREE.BufferGeometry();
    dgeo.setAttribute("position", new THREE.BufferAttribute(dpos, 3));
    dgeo.setAttribute("aSize", new THREE.BufferAttribute(dsize, 1));
    this.dustUniforms = {
      iTime: this.uniforms.iTime,
      iAlpha: this.uniforms.iAlpha,
      uColor: { value: hexToVec3(this.config.dustColor) },
      uBright: { value: this.config.dust },
      uDpr: { value: this.renderer.getPixelRatio() },
    };
    const mat = new THREE.ShaderMaterial({
      uniforms: this.dustUniforms,
      vertexShader: `
        attribute float aSize; uniform float iTime; uniform float uDpr;
        varying float vTw;
        void main(){
          vec3 p = position;
          float t = iTime * 0.25 + position.x * 0.7 + position.y * 1.3;
          vTw = 0.45 + 0.55 * sin(t);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = aSize * uDpr * 110.0 / max(0.1, -mv.z);
        }`,
      fragmentShader: `
        precision highp float;
        uniform vec3 uColor; uniform float uBright; uniform float iAlpha;
        varying float vTw;
        void main(){
          vec2 d = gl_PointCoord - 0.5;
          float r = dot(d, d);
          float a = exp(-r * 9.0);
          gl_FragColor = vec4(uColor * a * vTw * uBright * 1.4, 1.0) * a * iAlpha;
        }`,
      transparent: true,
      depthTest: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.dust = new THREE.Points(dgeo, mat);
    this.dust.frustumCulled = false;
    this.dust.layers.enable(LAYERS.ENTIRE_SCENE);
    this.scene.add(this.dust);
  }

  private applyConfig() {
    const c = this.config;
    (this.uniforms.uCool.value as THREE.Vector3).copy(hexToVec3(c.silverCool));
    (this.uniforms.uWarm.value as THREE.Vector3).copy(hexToVec3(c.silverWarm));
    (this.uniforms.uSpec.value as THREE.Vector3).copy(hexToVec3(c.specColor));
    this.uniforms.uAmbient.value = c.ambient;
    this.uniforms.uKey.value = c.keyLight;
    this.uniforms.uFreq.value = c.flowFreq;
    this.uniforms.uRodLen.value = this.spacing * c.rodLength;
    this.uniforms.uRodRad.value = this.spacing * 0.34 * c.rodRadius;
    this.uniforms.uPtrRad.value = c.cursorRadius;
    this.uniforms.uPtrPush.value = c.cursorPush;
    this.uniforms.uPtrSwirl.value = c.cursorSwirl;
    (this.dustUniforms.uColor.value as THREE.Vector3).copy(hexToVec3(c.dustColor));
    this.dustUniforms.uBright.value = c.dust;
  }

  private onMove = (e: PointerEvent) => {
    const r = this.container.getBoundingClientRect();
    this.pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    this.pointer.y = -(((e.clientY - r.top) / r.height) * 2 - 1);
    this.ptrActive = true;
  };
  private onLeave = () => {
    this.ptrActive = false;
  };
  private onDown = (e: PointerEvent) => {
    // don't fire the ring when clicking interactive UI on top of the scene
    if ((e.target as HTMLElement)?.closest("a,button,input,textarea")) return;
    this.uniforms.uBurstT.value = 0;
    this.uniforms.uBurstAmt.value = 1;
  };

  resize() {
    const w = this.container.clientWidth || 1;
    const h = this.container.clientHeight || 1;
    const dpr = Math.min(window.devicePixelRatio, this.maxDpr);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    // keep the cube framed on tall/narrow screens
    this.camera.fov = w / h < 0.8 ? 60 : 45;
    this.camera.updateProjectionMatrix();
    for (const c of this.composers) {
      c.setPixelRatio(dpr);
      c.setSize(w, h);
    }
    this.dustUniforms.uDpr.value = dpr;
  }

  private frame = () => {
    if (!this.running) return;
    this.raf = requestAnimationFrame(this.frame);
    const c = this.config;
    const now = performance.now() / 1000;
    const dt = Math.min(0.05, now - this.t0);
    this.t0 = now;
    this.uniforms.iTime.value = now;
    this.uniforms.uFlowPhase.value += dt * c.flowSpeed;
    this.group.rotation.y += dt * c.spin;
    this.tilt += dt * 0.18;
    this.group.rotation.x = Math.sin(this.tilt) * 0.18 + 0.12;
    this.group.updateMatrixWorld();

    const cam = this.camera;
    cam.position.x += (this.pointer.x * c.parallax - cam.position.x) * 0.05;
    cam.position.y += (this.pointer.y * c.parallax * 0.7 - cam.position.y) * 0.05;
    cam.position.z += (c.camDist - cam.position.z) * 0.06;
    cam.lookAt(0, 0, 0);

    this._ray.set(this.pointer.x, this.pointer.y, 0.5).unproject(cam);
    this._dir.copy(this._ray).sub(cam.position).normalize();
    this._n.copy(cam.position).normalize();
    const denom = this._dir.dot(this._n);
    if (Math.abs(denom) > 1e-4) {
      const tt = -cam.position.dot(this._n) / denom;
      this._hit.copy(cam.position).addScaledVector(this._dir, tt);
      this.group.worldToLocal(this._hit);
      (this.uniforms.uPointer.value as THREE.Vector3).copy(this._hit);
    }
    this._invq.copy(this.group.quaternion).invert();
    (this.uniforms.uViewLocal.value as THREE.Vector3).copy(this._n).applyQuaternion(this._invq);
    const target = this.ptrActive ? 1 : 0;
    this.uniforms.uPtrStr.value += (target - this.uniforms.uPtrStr.value) * Math.min(1, dt * 4);

    if (this.uniforms.uBurstAmt.value > 0.001) {
      this.uniforms.uBurstT.value += dt;
      this.uniforms.uBurstAmt.value *= Math.pow(0.5, dt / 0.7);
      if (this.uniforms.uBurstT.value > 1.4) this.uniforms.uBurstAmt.value = 0;
    }
    this.dust.position.copy(cam.position);

    const elapsed = performance.now() - this.appearStart;
    this.uniforms.iAlpha.value = Math.max(0, Math.min(1, (elapsed - 300) / 1400)) * c.mainAlpha;

    cam.layers.set(LAYERS.TORUS_SCENE);
    this.torusComposer.render();
    cam.layers.set(LAYERS.BLOOM_SCENE);
    this.bloomComposer.render();
    cam.layers.set(LAYERS.ENTIRE_SCENE);
    this.finalComposer.render();
  };

  start() {
    if (this.running) return;
    this.running = true;
    this.t0 = performance.now() / 1000;
    this.raf = requestAnimationFrame(this.frame);
  }

  stop() {
    this.running = false;
    cancelAnimationFrame(this.raf);
  }

  dispose() {
    this.stop();
    this.ro.disconnect();
    this.container.removeEventListener("pointermove", this.onMove);
    this.container.removeEventListener("pointerleave", this.onLeave);
    this.container.removeEventListener("pointerdown", this.onDown);
    this.geometry?.dispose();
    this.baseGeometry?.dispose();
    this.material?.dispose();
    this.dust.geometry.dispose();
    (this.dust.material as THREE.Material).dispose();
    for (const c of this.composers) c.dispose();
    this.renderer.dispose();
  }
}
