import * as THREE from 'three';

export interface ScreenDef { img?: string; video?: string; url?: string; title: string; stack: string[]; role: string; n: string; }

const VERT = /* glsl */ `
varying vec2 vUv; varying float vDepth; uniform float uBend;
void main(){
  vUv = uv; vec3 p = position;
  p.z += sin(uv.x * 3.14159) * uBend;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}`;

const FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv; varying float vDepth;
uniform vec3 uAccent; uniform vec3 uBg; uniform vec2 uFade; uniform sampler2D uTex; uniform vec2 uMouse; uniform float uR, uLight, uBase, uTime, uExposure, uBorder, uHover, uNear;
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main(){
  vec3 c = texture2D(uTex, vUv).rgb;
  float d = distance(gl_FragCoord.xy, uMouse);
  float l = 1.0 - smoothstep(uR * 0.2, uR, d);
  float k = uBase + l * uLight + uHover * 0.18;
  float depthDim = 1.0 - smoothstep(5.5, 16.0, vDepth) * 0.9;
  vec3 col = c * k * uExposure * depthDim;
  float isPortrait = 1.0 - step(0.5, uBorder);
  col = mix(col, uBg + col * (1.0 - uBg), isPortrait);
  float edge = step(vUv.x, 0.004) + step(1.0 - 0.004, vUv.x) + step(vUv.y, 0.006) + step(1.0 - 0.006, vUv.y);
  col += clamp(edge, 0.0, 1.0) * uBorder * uAccent * (0.35 + l);
  col += (hash(gl_FragCoord.xy + uTime) - 0.5) * 0.05 * (0.15 + l + uHover);
  float feather = smoothstep(0.0, 0.14, vUv.x) * smoothstep(0.0, 0.14, 1.0 - vUv.x)
                * smoothstep(0.0, 0.10, vUv.y) * smoothstep(0.0, 0.10, 1.0 - vUv.y);
  float a = smoothstep(uFade.x, uFade.y, vDepth) * uNear * mix(1.0, feather, isPortrait);
  gl_FragColor = vec4(col, a);
}`;

const BG_HEX = '#0c0b09';
function rgbOf(hex: string) { const h = hex.replace('#', ''); const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16); return { r: ((n >> 16) & 255) / 255, g: ((n >> 8) & 255) / 255, b: (n & 255) / 255 }; }

function mat(tex: THREE.Texture, o: { base: number; exposure: number; border: number }, accent: { r: number; g: number; b: number }, bg: { r: number; g: number; b: number }) {
  return new THREE.ShaderMaterial({
    vertexShader: VERT, fragmentShader: FRAG, transparent: true,
    uniforms: {
      uTex: { value: tex }, uFade: { value: new THREE.Vector2(1.2, 4.2) }, uAccent: { value: new THREE.Vector3(accent.r, accent.g, accent.b) }, uBg: { value: new THREE.Vector3(bg.r, bg.g, bg.b) }, uMouse: { value: new THREE.Vector2(-999, -999) }, uR: { value: 260 }, uLight: { value: 0 },
      uBase: { value: o.base }, uTime: { value: 0 }, uExposure: { value: o.exposure },
      uBorder: { value: o.border }, uHover: { value: 0 }, uBend: { value: 0 }, uNear: { value: 1 },
    },
  });
}

export class Scene {
  renderer: THREE.WebGLRenderer; scene = new THREE.Scene(); camera: THREE.PerspectiveCamera;
  portrait!: THREE.Mesh; screens: THREE.Mesh[] = [];
  camZ = 6.5; vel = 0; private lastZ = 6.5;
  pointer = new THREE.Vector2(0.5, 0.5); smooth = new THREE.Vector2(0.5, 0.5); moved = false;
  light = new THREE.Vector2(-300, 300); intro = 0; private t0 = performance.now();
  /** browser-framed captures: a 2D canvas (frame + poster or live video frame) used as the screen texture */
  private frames: Array<{ cv: HTMLCanvasElement; g: CanvasRenderingContext2D; tex: THREE.CanvasTexture; url: string; videoSrc?: string; img?: HTMLImageElement; vid?: HTMLVideoElement } | undefined> = [];
  private slowNet(): boolean { const c = (navigator as any).connection; return !!(c && (c.saveData || /(^|-)2g$/.test(c.effectiveType || ''))); }
  private framed(i: number, d: ScreenDef): THREE.Texture {
    const cv = document.createElement('canvas'); cv.width = 1280; cv.height = 800;
    const g = cv.getContext('2d')!; const tex = new THREE.CanvasTexture(cv);
    const f: NonNullable<Scene['frames'][number]> = { cv, g, tex, url: d.url || '', videoSrc: d.video }; this.frames[i] = f; this.paint(f);
    if (d.img) { const im = new Image(); im.onload = () => { f.img = im; this.paint(f); tex.needsUpdate = true; }; im.src = d.img; }
    return tex;
  }
  private paint(f: NonNullable<Scene['frames'][number]>) {
    const g = f.g; g.fillStyle = '#0d0d0d'; g.fillRect(0, 0, 1280, 800);
    const m: CanvasImageSource | undefined = f.vid && f.vid.readyState >= 2 ? f.vid : f.img;
    if (m) {
      const sw = (m as HTMLVideoElement).videoWidth || (m as HTMLImageElement).naturalWidth, sh = (m as HTMLVideoElement).videoHeight || (m as HTMLImageElement).naturalHeight;
      const ta = 1280 / 736; let cw = sw, ch = sw / ta; if (ch > sh) { ch = sh; cw = sh * ta; }
      g.drawImage(m, (sw - cw) / 2, 0, cw, ch, 0, 64, 1280, 736);
    }
    g.fillStyle = '#1b1b1b'; g.fillRect(0, 0, 1280, 64);
    g.fillStyle = '#3a3a3a'; [36, 66, 96].forEach((x) => { g.beginPath(); g.arc(x, 32, 8, 0, 7); g.fill(); });
    g.fillStyle = '#0d0d0d'; g.beginPath(); (g as any).roundRect(150, 14, 980, 36, 18); g.fill();
    g.fillStyle = '#8a8a8a'; g.font = '500 22px "Space Grotesk", sans-serif'; g.textAlign = 'center'; g.fillText(f.url, 640, 40); g.textAlign = 'left';
  }
  /** only the front-most screen plays its clip; clips load on first use, never on slow connections or data saver */
  playOnly(i: number) {
    this.frames.forEach((f, k) => {
      if (!f || !f.videoSrc || this.slowNet()) return;
      if (k === i) {
        if (!f.vid) {
          const v = document.createElement('video');
          v.src = f.videoSrc; v.loop = true; v.muted = true; v.playsInline = true;
          v.addEventListener('loadeddata', () => { this.paint(f); f.tex.needsUpdate = true; }, { once: true });
          f.vid = v;
        }
        f.vid.play().catch(() => {});
      } else f.vid?.pause();
    });
  }
  w = 1; h = 1; dpr = 1; ready = false; onActive = (_: number) => {};
  private ray = new THREE.Raycaster(); active = -1; mobile = false;
  static readonly GAP = 7; static readonly FIRST = -8;

  private accentCss = '#c9a66b';
  constructor(canvas: HTMLCanvasElement, private defs: ScreenDef[], accentCss = '#c9a66b') {
    this.accentCss = accentCss; const accent = rgbOf(accentCss); const bg = rgbOf(BG_HEX);
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
    this.renderer.setClearColor(0x0c0b09, 1);
    this.camera = new THREE.PerspectiveCamera(40, 1, 0.1, 80);
    const loader = new THREE.TextureLoader();
    const me = loader.load('img/me.jpg', () => (this.ready = true));
    me.colorSpace = THREE.NoColorSpace;
    this.portrait = new THREE.Mesh(new THREE.PlaneGeometry(1, 1, 24, 24), mat(me, { base: 0.22, exposure: 1.6, border: 0 }, accent, bg));
    this.scene.add(this.portrait);
    defs.forEach((d, i) => {
      const tex: THREE.Texture = (d.img || d.video) ? this.framed(i, d) : this.textCard(d);
      tex.colorSpace = THREE.NoColorSpace; tex.anisotropy = 4;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.625, 30, 20), mat(tex, { base: 0.3, exposure: 1.1, border: 1 }, accent, bg));
      m.position.z = Scene.FIRST - i * Scene.GAP; m.userData['i'] = i;
      this.screens.push(m); this.scene.add(m);
    });
  }

  private textCard(d: ScreenDef) {
    const c = document.createElement('canvas'); c.width = 1280; c.height = 800; const g = c.getContext('2d')!;
    g.fillStyle = '#151310'; g.fillRect(0, 0, 1280, 800);
    g.fillStyle = this.accentCss; g.font = '700 200px "Space Grotesk", sans-serif'; g.fillText(d.n, 70, 270);
    g.fillStyle = '#ede8df'; g.font = '700 84px "Space Grotesk", sans-serif'; g.fillText(d.title, 70, 520);
    g.fillStyle = '#938d82'; g.font = '500 34px "Space Grotesk", sans-serif'; g.fillText(d.role, 70, 590);
    let x = 70; g.font = '500 30px "Space Grotesk", sans-serif';
    d.stack.slice(0, 4).forEach((s) => { const w = g.measureText(s).width + 40; g.strokeStyle = '#ede8df'; g.lineWidth = 2; g.strokeRect(x, 650, w, 56); g.fillStyle = '#ede8df'; g.fillText(s, x + 20, 688); x += w + 14; });
    const t = new THREE.CanvasTexture(c); return t;
  }

  resize(w: number, h: number) {
    this.w = w; this.h = h; this.mobile = w / h < 0.85;
    this.dpr = Math.min(window.devicePixelRatio || 1, this.mobile ? 1.5 : 2);
    this.renderer.setPixelRatio(this.dpr); this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
    const visH = 2 * 6.5 * Math.tan(THREE.MathUtils.degToRad(20)), visW = visH * (w / h);
    const ph = Math.min(visH * 1.02, (visW * 1.0) / 0.6664); this.portrait.scale.set(ph * 0.6664, ph, 1);
    const sw = this.mobile ? 1.75 : 3.3;
    this.screens.forEach((s) => s.scale.set(sw, sw, 1));
    const R = Math.max(150, Math.min(w, h) * 0.3 * this.dpr); this.all((u) => { u['uR'].value = R; u['uFade'].value.set(this.mobile ? 2.2 : 1.2, this.mobile ? 4.0 : 4.2); });
  }
  private all(f: (u: Record<string, { value: any }>) => void) {
    f((this.portrait.material as THREE.ShaderMaterial).uniforms);
    this.screens.forEach((s) => f((s.material as THREE.ShaderMaterial).uniforms));
  }

  setPointer(x: number, y: number) { this.pointer.set(x / this.w, y / this.h); this.moved = true; }
  startIntro() { this.intro = 0.0001; }

  hit(x: number, y: number): number {
    this.ray.setFromCamera(new THREE.Vector2((x / this.w) * 2 - 1, -(y / this.h) * 2 + 1), this.camera);
    const hits = this.ray.intersectObjects(this.screens);
    return hits.length ? hits[0].object.userData['i'] : -1;
  }

  render(sx: number, dir: number) {
    const now = performance.now(), t = (now - this.t0) / 1000;
    this.vel += ((this.camZ - this.lastZ) * -4 - this.vel) * 0.15; this.lastZ = this.camZ;
    this.camera.position.z = this.camZ;
    this.smooth.lerp(this.pointer, 0.09);
    const mx = this.smooth.x * 2 - 1, my = this.smooth.y * 2 - 1;
    // intro: the light finds the face
    if (this.intro > 0 && this.intro < 1) this.intro = Math.min(1, this.intro + 0.014);
    const e = this.intro < 1 ? 1 - Math.pow(1 - this.intro, 3) : 1;
    const face = new THREE.Vector3(0, this.portrait.scale.y * 0.28, 0).project(this.camera);
    const fx = (face.x * 0.5 + 0.5) * this.w, fy = (1 - (face.y * 0.5 + 0.5)) * this.h;
    let tx = fx, ty = fy;
    if (this.intro >= 1) {
      if (this.moved) { tx = this.smooth.x * this.w; ty = this.smooth.y * this.h; }
      else { tx = fx + Math.sin(t * 0.8) * 70; ty = fy + Math.cos(t * 0.6) * 50; }
    }
    const startX = -this.w * 0.2, startY = this.h * 0.75;
    const px = this.intro < 1 ? startX + (tx - startX) * e : tx, py = this.intro < 1 ? startY + (ty - startY) * e : ty;
    this.light.set(px, py);
    const lightOn = this.intro > 0 ? Math.min(1, e * 1.3) : 0;
    const uM = new THREE.Vector2(this.light.x * this.dpr, (this.h - this.light.y) * this.dpr);
    // portrait
    const pu = (this.portrait.material as THREE.ShaderMaterial).uniforms;
    this.portrait.rotation.y = mx * 0.1; this.portrait.rotation.x = my * 0.06;
    this.portrait.position.set(mx * 0.08, -my * 0.05, 0);
    const pd = this.camZ - 0;
    pu['uMouse'].value.copy(uM); pu['uLight'].value = lightOn * (1 + 0.04 * Math.sin(t * 9));
    pu['uTime'].value = t % 100; pu['uNear'].value = THREE.MathUtils.smoothstep(pd, 0.8, 3.2);
    this.portrait.visible = pd > 0.8;
    // screens
    let act = -1; let best = 2.8;
    this.screens.forEach((s, i) => {
      const u = (s.material as THREE.ShaderMaterial).uniforms; const d = this.camZ - s.position.z;
      const side = this.mobile ? 0 : dir;
      s.position.x = side * 1.55 + mx * 0.12;
      // mobile: keep every screen's centre on the same line of the viewport at any depth, so the next screen
      // grows out from behind the front one instead of peeking out under it (perspective would push it lower).
      const yMobile = (this.h * 0.5 - this.h * 0.31) / this.h * 2 * d * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
      s.position.y = (this.mobile ? yMobile : 0) - my * 0.08 + Math.sin(t * 0.9 + i) * 0.04;
      s.rotation.y = -side * 0.3 + mx * 0.12; s.rotation.x = my * 0.05; s.rotation.z = side * 0.02;
      u['uMouse'].value.copy(uM); u['uLight'].value = 0.9; u['uTime'].value = t % 100;
      u['uBend'].value = THREE.MathUtils.clamp(this.vel, -1.2, 1.2) * 0.35; u['uNear'].value = 1;
      s.visible = d > 1.0 && d < 18;
      if (Math.abs(d - 5.5) < best) { best = Math.abs(d - 5.5); act = i; }
      const hover = this.hoverIdx === i ? 1 : 0; u['uHover'].value += (hover - u['uHover'].value) * 0.15;
    });
    if (act !== this.active) { this.active = act; this.playOnly(act); this.onActive(act); }
    const af = this.frames[this.active]; if (af?.vid && !af.vid.paused && af.vid.readyState >= 2) { this.paint(af); af.tex.needsUpdate = true; }
    this.renderer.render(this.scene, this.camera);
  }
  hoverIdx = -1;
  dispose() { this.frames.forEach((f) => f?.vid?.pause()); this.renderer.dispose(); }
}
