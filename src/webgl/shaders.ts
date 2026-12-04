/* =========================================================================
   Portfolio background — one fullscreen pass, WebGL1 / GLSL ES 1.0.

   Layers, back to front:
     1. Aurora: two warped fbm fields in the site palette (rose / amber / pink).
     2. "Code grid": 48 px lines that bend like a lens around the cursor.
     3. Cursor glow and a ring ripple on click.
     4. Raymarched object that morphs with the page section (uMode 0…5):
          0 hero       — breathing blob
          1 about      — twisted ribbon torus
          2 skills     — 9 metaballs (one per skill group)
          3 experience — 7 rings on an axis (one per company)
          4 projects   — 3×3 grid of rounded cubes
          5 contact    — blob again, reaching for the cursor
        Fractional modes blend two neighbouring shapes, so transitions are seamless.
   ========================================================================= */

export const VERTEX_SHADER = /* glsl */ `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

export const FRAGMENT_SHADER = /* glsl */ `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform vec2  uRes;          // drawing-buffer size, px
uniform float uTime;         // seconds
uniform vec2  uPointer;      // cursor, centred uv (y up, 1 = viewport height)
uniform float uMode;         // 0…5, fractional = blend
uniform vec3  uObj;          // object centre (uv) + scale
uniform float uObjAlpha;     // how strongly the object shows over the background
uniform vec2  uRot;          // object yaw, pitch
uniform vec3  uPull;         // pull target in object space
uniform float uPullStrength; // 0…1
uniform vec3  uClick;        // ripple centre (uv) + seconds since click
uniform float uObjectOn;     // 0 = background only (weak devices)
uniform float uScroll;       // page scroll in viewport heights, for parallax

const vec3 ROSE  = vec3(0.957, 0.247, 0.369);
const vec3 AMBER = vec3(0.984, 0.573, 0.235);
const vec3 PINK  = vec3(0.925, 0.282, 0.600);
const vec3 BG    = vec3(0.039, 0.024, 0.031);

const float FOCAL = 1.6;
const float CAM_Z = 4.0;

/* ---------- noise ---------- */
float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

/* ---------- SDF helpers ---------- */
mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}
float sdTorus(vec3 p, vec2 t) { return length(vec2(length(p.xz) - t.x, p.y)) - t.y; }
float sdRoundBox(vec3 p, vec3 b, float r) {
  vec3 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - r;
}

/* ---------- shapes (object space, radius ≈ 1) ---------- */
float shapeBlob(vec3 p) {
  float t = uTime * 0.6;
  float d = length(p) - 1.0;
  d += 0.12 * sin(3.0 * p.x + t) * sin(3.0 * p.y + t * 1.3) * sin(3.0 * p.z + t * 0.7);
  d += 0.05 * sin(7.0 * p.y - t * 2.0);
  return d * 0.7;
}

float shapeRibbon(vec3 p) {
  float a = atan(p.z, p.x);
  vec2 q = vec2(length(p.xz) - 0.85, p.y);
  q = rot(a * 1.5 + uTime * 0.8) * q;
  vec2 b = abs(q) - vec2(0.34, 0.09);
  return (length(max(b, 0.0)) + min(max(b.x, b.y), 0.0) - 0.04) * 0.8;
}

float shapeCluster(vec3 p) {
  float d = 1e5;
  for (int i = 0; i < 9; i++) {
    float fi = float(i);
    vec3 c = vec3(sin(fi * 2.4 + uTime * 0.40) * 0.85,
                  cos(fi * 1.7 + uTime * 0.33) * 0.75,
                  sin(fi * 3.1 + uTime * 0.27) * 0.60);
    d = smin(d, length(p - c) - (0.26 + 0.06 * sin(fi * 5.0)), 0.32);
  }
  return d;
}

float shapeRings(vec3 p) {
  p.xy = rot(0.35) * p.xy;
  float s = 0.34;
  float id = clamp(floor(p.y / s + 0.5), -3.0, 3.0);
  vec3 q = p;
  q.y -= id * s;
  float r = 0.55 + 0.18 * cos(id * 0.9 + uTime * 0.8);
  float d = sdTorus(q, vec2(r, 0.055));
  float axis = max(length(p.xz) - 0.05, abs(p.y) - 1.15);
  return min(d, axis) * 0.85;
}

float shapeGrid(vec3 p) {
  p.xy = rot(0.2) * p.xy;
  p.yz = rot(-0.35) * p.yz;
  float s = 0.62;
  vec2 id = clamp(floor(p.xy / s + 0.5), -1.0, 1.0);
  vec3 q = p;
  q.xy -= id * s;
  q.z -= 0.08 * sin(uTime * 1.2 + id.x * 1.3 + id.y * 2.1);
  return sdRoundBox(q, vec3(0.24, 0.24, 0.18), 0.07) * 0.9;
}

float shapeAt(float i, vec3 p) {
  if (i < 0.5) return shapeBlob(p);
  if (i < 1.5) return shapeRibbon(p);
  if (i < 2.5) return shapeCluster(p);
  if (i < 3.5) return shapeRings(p);
  if (i < 4.5) return shapeGrid(p);
  return shapeBlob(p);
}

/* p is relative to the object centre and divided by its scale (unrotated). */
float map(vec3 p) {
  vec3 l = p;
  l.xz = rot(uRot.x) * l.xz;
  l.yz = rot(uRot.y) * l.yz;

  float m = clamp(uMode, 0.0, 5.0);
  float i0 = floor(m);
  float f = m - i0;
  float d = shapeAt(i0, l);
  if (f > 0.001) d = mix(d, shapeAt(min(i0 + 1.0, 5.0), l), f);

  if (uPullStrength > 0.01) {
    d = smin(d, length(p - uPull) - 0.22 * uPullStrength, 0.55 * uPullStrength);
  }
  return d;
}

vec3 calcNormal(vec3 p) {
  const vec2 k = vec2(1.0, -1.0);
  const float e = 0.0015;
  return normalize(k.xyy * map(p + k.xyy * e) + k.yyx * map(p + k.yyx * e) +
                   k.yxy * map(p + k.yxy * e) + k.xxx * map(p + k.xxx * e));
}

/* ---------- background ---------- */
vec3 background(vec2 uv) {
  float t = uTime * 0.04;
  vec2 q = uv * 1.4 + vec2(0.0, uScroll * 0.15);
  float n1 = fbm(q + vec2(t, -t));
  float n2 = fbm(q * 1.7 - vec2(t * 1.3, t * 0.6) + n1);

  vec3 col = BG;
  col += ROSE  * 0.10 * smoothstep(0.45, 0.95, n2);
  col += AMBER * 0.06 * smoothstep(0.55, 1.00, n1);
  col += PINK  * 0.04 * smoothstep(0.50, 0.90, fbm(q * 0.8 + t));

  // code grid, bent like a lens around the cursor
  vec2 toP = uv - uPointer;
  float pd2 = dot(toP, toP);
  vec2 g = (uv - toP * 0.12 * exp(-pd2 * 18.0)) * uRes.y / 48.0;
  vec2 fg = fract(g);
  vec2 lineDist = min(fg, 1.0 - fg) * 48.0;
  float line = 1.0 - smoothstep(0.0, 1.2, min(lineDist.x, lineDist.y));
  col += vec3(0.9, 0.4, 0.45) * line * (0.022 + 0.09 * exp(-pd2 * 10.0));

  // cursor glow
  col += ROSE * 0.05 * exp(-pd2 * 14.0);

  // click ripple
  if (uClick.z < 2.5) {
    float r = uClick.z * 0.55;
    float ring = exp(-pow((length(uv - uClick.xy) - r) * 28.0, 2.0)) * (1.0 - uClick.z / 2.5);
    col += mix(ROSE, AMBER, 0.5) * ring * 0.35;
  }
  return col;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  vec3 col = background(uv);

  if (uObjectOn > 0.5) {
    vec3 ro = vec3(0.0, 0.0, CAM_Z);
    vec3 rd = normalize(vec3(uv, -FOCAL));
    vec3 c = vec3(uObj.xy * CAM_Z / FOCAL, 0.0);
    float sc = uObj.z;

    // bounding sphere: only march pixels that can hit the object
    float R = 1.9 * sc;
    vec3 oc = ro - c;
    float b = dot(oc, rd);
    float h = b * b - (dot(oc, oc) - R * R);
    float minD = 1e5;

    if (h > 0.0) {
      float sh = sqrt(h);
      float t = max(-b - sh, 0.0);
      float tMax = -b + sh;
      bool hit = false;
      vec3 p;
      float steps = 0.0;
      for (int i = 0; i < 72; i++) {
        p = ro + rd * t;
        float d = map((p - c) / sc) * sc;
        minD = min(minD, d);
        if (d < 0.0015 * t) { hit = true; break; }
        t += d;
        steps += 1.0;
        if (t > tMax) break;
      }

      if (hit) {
        vec3 lp = (p - c) / sc;
        vec3 n = calcNormal(lp);
        vec3 v = -rd;
        vec3 lightPos = vec3(uPointer * CAM_Z / FOCAL, 2.5);
        vec3 L = normalize(lightPos - p);

        float dif = clamp(dot(n, L), 0.0, 1.0);
        float spec = pow(max(dot(reflect(-L, n), v), 0.0), 40.0);
        float fres = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 3.0);
        float ao = 1.0 - steps / 72.0;

        vec3 base = mix(ROSE, AMBER, 0.5 + 0.5 * n.y);
        base = mix(base, PINK, 0.25 + 0.25 * sin(n.x * 2.0 + uTime * 0.3));

        // dark glass body, light lives on the rim and in the highlight
        vec3 obj = base * (0.04 + 0.22 * dif) * (0.6 + 0.4 * ao);
        obj += spec * vec3(1.0, 0.86, 0.8) * 0.55;
        obj += fres * mix(AMBER, ROSE, 0.5) * 0.85;

        col = mix(col, obj, uObjAlpha);
      }
    }
    // soft halo around the silhouette
    col += ROSE * 0.10 * exp(-max(minD, 0.0) * 9.0 / max(sc, 0.2)) * uObjAlpha;
  }

  // vignette + dithering against banding
  col *= 1.0 - 0.35 * dot(uv * 0.8, uv * 0.8);
  col += (hash(gl_FragCoord.xy + uTime) - 0.5) / 255.0;

  gl_FragColor = vec4(col, 1.0);
}
`;
