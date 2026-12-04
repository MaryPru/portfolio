import { FRAGMENT_SHADER, VERTEX_SHADER } from './shaders';

/* ---------- When to run ---------- */
export const MIN_CPU_CORES = 4;
export const MIN_DEVICE_MEMORY_GB = 4;
export const MOBILE_MAX_WIDTH = 900; // px; narrower → lower render scale
export const MAX_PIXEL_RATIO = 2;
export const RENDER_SCALE = 0.75; // share of DPR (quality ↔ speed)
export const MOBILE_RENDER_SCALE = 0.5;
/* Adaptive quality: if the median frame is slower than TARGET_FPS, the render
   resolution drops step by step down to MIN_RENDER_SCALE. */
export const MIN_RENDER_SCALE = 0.4;
/* Still slow at MIN_RENDER_SCALE for this many samples in a row → drop the object, keep the background. */
const SLOW_SAMPLES_TO_DROP_OBJECT = 3;
export const TARGET_FPS = 50;
const FRAME_SAMPLE = 30;

export interface Capabilities {
  /** Raymarched object on top of the background (off on weak devices). */
  object: boolean;
  /** Upper bound for the render scale (share of CSS pixels). */
  maxScale: number;
}

export function detectCapabilities(): Capabilities | null {
  if (typeof window === 'undefined') return null;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null;

  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  if (nav.connection?.saveData) return null;

  const probe = document.createElement('canvas');
  const gl = probe.getContext('webgl') || probe.getContext('experimental-webgl');
  if (!gl) return null;
  (gl as WebGLRenderingContext).getExtension('WEBGL_lose_context')?.loseContext();

  const dpr = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
  const mobile = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < MOBILE_MAX_WIDTH;
  const weak =
    (nav.hardwareConcurrency !== undefined && nav.hardwareConcurrency < MIN_CPU_CORES) ||
    (nav.deviceMemory !== undefined && nav.deviceMemory < MIN_DEVICE_MEMORY_GB);

  // Phones get the object too, at a lower resolution; if the frame rate still
  // cannot keep up, the scene drops the object at runtime (see adaptQuality).
  return { object: !weak, maxScale: dpr * (mobile ? MOBILE_RENDER_SCALE : RENDER_SCALE) };
}

/* ---------- Scene ---------- */
export interface SceneTarget {
  mode: number;
  objX: number;
  objY: number;
  objScale: number;
  objAlpha: number;
  pullStrength: number;
}

export interface MorphScene {
  /** snap = jump there without easing (first layout). */
  setTarget(target: SceneTarget, snap?: boolean): void;
  /** Cursor in centred uv: x ∈ ±aspect/2, y ∈ ±0.5, y up. */
  setPointer(x: number, y: number): void;
  setScroll(viewportHeights: number): void;
  ripple(x: number, y: number): void;
  destroy(): void;
}

interface Options extends Capabilities {
  onFirstFrame?: () => void;
  onFail?: () => void;
}

const UNIFORMS = [
  'uRes', 'uTime', 'uPointer', 'uMode', 'uObj', 'uObjAlpha', 'uRot',
  'uPull', 'uPullStrength', 'uClick', 'uObjectOn', 'uScroll',
] as const;
type UniformName = (typeof UNIFORMS)[number];

function compile(gl: WebGLRenderingContext, type: number, src: string): WebGLShader | null {
  const sh = gl.createShader(type);
  if (!sh) return null;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    console.warn('[webgl-bg] shader:', gl.getShaderInfoLog(sh));
    gl.deleteShader(sh);
    return null;
  }
  return sh;
}

/** Frame-rate independent exponential smoothing. */
const damp = (current: number, target: number, rate: number, dt: number) =>
  current + (target - current) * (1 - Math.exp(-rate * dt));

export function createMorphScene(canvas: HTMLCanvasElement, opts: Options): MorphScene | null {
  const gl = canvas.getContext('webgl', {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    premultipliedAlpha: false,
    powerPreference: 'high-performance',
  });
  if (!gl) return null;

  const vs = compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
  const fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  if (!vs || !fs) return null;
  const program = gl.createProgram();
  if (!program) return null;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn('[webgl-bg] link:', gl.getProgramInfoLog(program));
    return null;
  }
  gl.useProgram(program);

  // one triangle covering the screen
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(program, 'aPos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const u = {} as Record<UniformName, WebGLUniformLocation | null>;
  UNIFORMS.forEach((name) => { u[name] = gl.getUniformLocation(program, name); });

  /* ---------- state ---------- */
  const target: SceneTarget = { mode: 0, objX: 0.4, objY: 0, objScale: 1, objAlpha: 1, pullStrength: 1 };
  const cur = { ...target };
  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
  let scroll = 0;
  const click = { x: 0, y: 0, t: -10 };

  let scale = opts.maxScale;
  let width = 0;
  let height = 0;
  let raf = 0;
  let running = false;
  let destroyed = false;
  let firstFrame = true;
  let last = performance.now();
  const start = last;
  const frameTimes: number[] = [];
  let objectOn = opts.object;
  let slowAtMin = 0;

  const resize = () => {
    const w = Math.max(1, Math.round(window.innerWidth * scale));
    const h = Math.max(1, Math.round(window.innerHeight * scale));
    if (w !== width || h !== height) {
      width = w;
      height = h;
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
  };

  const adaptQuality = (dtMs: number) => {
    frameTimes.push(dtMs);
    if (frameTimes.length < FRAME_SAMPLE) return;
    const median = [...frameTimes].sort((a, b) => a - b)[FRAME_SAMPLE >> 1];
    frameTimes.length = 0;
    const slow = median > 1000 / TARGET_FPS;
    if (slow && scale > MIN_RENDER_SCALE) {
      scale = Math.max(MIN_RENDER_SCALE, scale - 0.1);
      resize();
    } else if (slow && objectOn) {
      slowAtMin += 1;
      if (slowAtMin >= SLOW_SAMPLES_TO_DROP_OBJECT) objectOn = false;
    } else if (median < 1000 / 75 && scale < opts.maxScale) {
      scale = Math.min(opts.maxScale, scale + 0.05);
      resize();
    }
  };

  const frame = (now: number) => {
    if (!running) return;
    raf = requestAnimationFrame(frame);
    const dtMs = Math.min(now - last, 100);
    last = now;
    const dt = dtMs / 1000;
    const time = (now - start) / 1000;

    // smoothing: shape and position follow scroll softly, cursor a bit faster
    cur.mode = damp(cur.mode, target.mode, 4, dt);
    cur.objX = damp(cur.objX, target.objX, 3.5, dt);
    cur.objY = damp(cur.objY, target.objY, 3.5, dt);
    cur.objScale = damp(cur.objScale, target.objScale, 3.5, dt);
    cur.objAlpha = damp(cur.objAlpha, target.objAlpha, 3, dt);
    cur.pullStrength = damp(cur.pullStrength, target.pullStrength, 3, dt);
    pointer.sx = damp(pointer.sx, pointer.x, 6, dt);
    pointer.sy = damp(pointer.sy, pointer.y, 6, dt);

    // pull target: cursor relative to the object, in object space, kept near the surface
    let px = (pointer.sx - cur.objX) / (0.4 * cur.objScale);
    let py = (pointer.sy - cur.objY) / (0.4 * cur.objScale);
    const len = Math.hypot(px, py);
    // keep the pull inside the merge zone, so it bulges the surface instead of
    // pinching off a separate droplet; it fades as the cursor moves away
    const maxLen = 0.9;
    if (len > maxLen) { px *= maxLen / len; py *= maxLen / len; }
    const near = Math.exp(-Math.max(0, len - 1.05) * 1.6);

    resize();
    gl.uniform2f(u.uRes, width, height);
    gl.uniform1f(u.uTime, time);
    gl.uniform2f(u.uPointer, pointer.sx, pointer.sy);
    gl.uniform1f(u.uMode, cur.mode);
    gl.uniform3f(u.uObj, cur.objX, cur.objY, cur.objScale);
    gl.uniform1f(u.uObjAlpha, cur.objAlpha);
    gl.uniform2f(u.uRot, time * 0.15 + pointer.sx * 0.6, pointer.sy * 0.45);
    gl.uniform3f(u.uPull, px, py, 0.45);
    gl.uniform1f(u.uPullStrength, cur.pullStrength * near);
    gl.uniform3f(u.uClick, click.x, click.y, time - click.t);
    gl.uniform1f(u.uObjectOn, objectOn ? 1 : 0);
    gl.uniform1f(u.uScroll, scroll);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    if (firstFrame) {
      firstFrame = false;
      opts.onFirstFrame?.();
    } else {
      adaptQuality(dtMs);
    }
  };

  const play = () => {
    if (running || destroyed) return;
    running = true;
    last = performance.now();
    frameTimes.length = 0;
    raf = requestAnimationFrame(frame);
  };
  const pause = () => {
    running = false;
    cancelAnimationFrame(raf);
  };

  const onVisibility = () => (document.hidden ? pause() : play());
  const onContextLost = (e: Event) => {
    e.preventDefault();
    pause();
    destroyed = true;
    opts.onFail?.();
  };

  document.addEventListener('visibilitychange', onVisibility);
  canvas.addEventListener('webglcontextlost', onContextLost);
  window.addEventListener('resize', resize);
  resize();
  play();

  return {
    setTarget(t, snap) {
      Object.assign(target, t);
      if (snap) Object.assign(cur, t);
    },
    setPointer(x, y) { pointer.x = x; pointer.y = y; },
    setScroll(v) { scroll = v; },
    ripple(x, y) {
      click.x = x;
      click.y = y;
      click.t = (performance.now() - start) / 1000;
    },
    destroy() {
      pause();
      destroyed = true;
      document.removeEventListener('visibilitychange', onVisibility);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      window.removeEventListener('resize', resize);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buf);
    },
  };
}
