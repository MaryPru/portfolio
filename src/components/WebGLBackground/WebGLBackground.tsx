import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';
import { createMorphScene, detectCapabilities, type SceneTarget } from '../../webgl/morphScene';

/* Sections in page order; their index is the shader mode (see webgl/shaders.ts). */
const SECTION_IDS = ['hero', 'about', 'skills', 'experience', 'projects', 'contact'];

/* How the object sits in each section.
   side: 0 = behind the hero photo, 1 = right edge, -1 = left edge. */
const LOOK = [
  { side: 0, y: 0, scale: 0.72, alpha: 0.9, pull: 0.8 },
  { side: 1, y: 0.05, scale: 0.55, alpha: 0.6, pull: 0.35 },
  { side: -1, y: 0, scale: 0.55, alpha: 0.55, pull: 0.25 },
  { side: 1, y: 0, scale: 0.5, alpha: 0.5, pull: 0.15 },
  { side: -1, y: 0.05, scale: 0.55, alpha: 0.55, pull: 0.2 },
  { side: 1, y: 0, scale: 0.6, alpha: 0.7, pull: 0.8 },
];

/* Share of the half-width where side objects sit: the rest of the shape goes off-screen. */
const SIDE_OFFSET = 0.72;
const SIDE_OFFSET_NARROW = 0.95;

/* Sizes in LOOK are tuned for landscape screens (object size follows the viewport
   height). On portrait phones shrink it so the shape keeps to the screen width. */
const PORTRAIT_FIT_ASPECT = 0.9;
const fitScale = () => Math.min(1, window.innerWidth / window.innerHeight / PORTRAIT_FIT_ASPECT);
const isNarrow = () => window.innerWidth / window.innerHeight < 1;

const Canvas = styled.canvas`
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
  opacity: 0;
  transition: opacity 1.2s ease;

  &.ready {
    opacity: 1;
  }
`;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smoothstep = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Client px → centred uv used by the shader (y up, 1 = viewport height). */
const toUv = (x: number, y: number): [number, number] => {
  const w = window.innerWidth;
  const h = window.innerHeight;
  return [(x - w / 2) / h, (h / 2 - y) / h];
};

const anchor = (i: number): [number, number] => {
  const look = LOOK[i];
  const halfW = window.innerWidth / window.innerHeight / 2;
  if (look.side === 0) {
    const photo = document.querySelector('#hero .photo-frame');
    if (photo) {
      const r = photo.getBoundingClientRect();
      return toUv(r.left + r.width / 2, r.top + r.height / 2);
    }
    return [halfW * 0.45, look.y];
  }
  return [look.side * halfW * (isNarrow() ? SIDE_OFFSET_NARROW : SIDE_OFFSET), look.y];
};

const WebGLBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const caps = detectCapabilities();
    if (!canvas || !caps) return; // CSS background stays

    const root = document.documentElement;
    const enable = () => {
      canvas.classList.add('ready');
      root.classList.add('webgl-on');
    };
    const disable = () => {
      canvas.classList.remove('ready');
      root.classList.remove('webgl-on');
    };

    const scene = createMorphScene(canvas, { ...caps, onFirstFrame: enable, onFail: disable });
    if (!scene) return;

    const computeTarget = (): SceneTarget => {
      const sections = SECTION_IDS.map((id) => document.getElementById(id));
      const tops = sections.map((s) => (s ? s.getBoundingClientRect().top : Infinity));
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = clamp01(window.scrollY / maxScroll);
      // the probe line slides down the viewport so the last section is reachable at the page bottom
      const probe = window.innerHeight * (0.45 + 0.4 * progress);

      let idx = 0;
      tops.forEach((top, i) => { if (top <= probe) idx = i; });
      const next = Math.min(idx + 1, SECTION_IDS.length - 1);
      const span = Math.max(1, tops[next] - tops[idx]);
      const f = clamp01((probe - tops[idx]) / span);
      // hold the shape through the section, morph near its end
      const e = next === idx ? 0 : smoothstep(0.55, 1, f);

      const [ax, ay] = anchor(idx);
      const [bx, by] = anchor(next);
      const a = LOOK[idx];
      const b = LOOK[next];
      return {
        mode: idx + e,
        objX: lerp(ax, bx, e),
        objY: lerp(ay, by, e),
        objScale: lerp(a.scale, b.scale, e) * fitScale(),
        objAlpha: lerp(a.alpha, b.alpha, e),
        pullStrength: lerp(a.pull, b.pull, e),
      };
    };

    let ticking = false;
    const update = () => {
      ticking = false;
      scene.setTarget(computeTarget());
      scene.setScroll(window.scrollY / window.innerHeight);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    const onPointerMove = (e: PointerEvent) => scene.setPointer(...toUv(e.clientX, e.clientY));
    const onPointerDown = (e: PointerEvent) => scene.ripple(...toUv(e.clientX, e.clientY));

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = () => {
      if (motion.matches) {
        scene.destroy();
        disable();
      }
    };

    scene.setTarget(computeTarget(), true);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    motion.addEventListener('change', onMotionChange);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      motion.removeEventListener('change', onMotionChange);
      scene.destroy();
      disable();
    };
  }, []);

  return <Canvas ref={canvasRef} aria-hidden="true" />;
};

export default WebGLBackground;
