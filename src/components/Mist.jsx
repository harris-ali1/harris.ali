import { useEffect, useRef, useState } from "react";
import { INTRO, introState, onIntroDone, prefersReducedMotion, startIntro } from "../intro.js";
import { MIST_COLORS, getTheme, onThemeChange } from "../theme.js";

// Full-screen mist behind the whole page: a small WebGL fbm shader for the
// intro (spread, wave rings, split along the slash), then a slow drift.
// Scrolling only changes the layer's opacity and position, never the shader.

const VERT = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 u_res;
uniform float u_time;  // seconds since load, for the drift
uniform float u_t;     // intro clock, frozen at the end
uniform float u_split; // 0..1, how far the halves are pushed apart
uniform vec2 u_n;      // normal of the screen diagonal
uniform float u_strength;
uniform float u_settled;       // haze density once the intro ends
uniform float u_settledStreak; // swirl streak density once the intro ends
uniform vec3 u_deep;   // mist colors of the current theme (src/theme.js)
uniform vec3 u_mid;
uniform vec3 u_bright;
uniform vec3 u_bg;
uniform vec3 u_deep0;  // colors of the theme being replaced, during a swap
uniform vec3 u_mid0;
uniform vec3 u_bright0;
uniform vec3 u_bg0;
uniform float u_swap;  // 0..1 progress of a theme swap; 1 when idle

float hash(vec2 p) {
  p = mod(p, 289.0); // keep values small so low-precision GPUs don't overflow
  p = fract(p * vec2(0.1031, 0.1030) * 13.7);
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm3(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 3; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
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

void main() {
  vec2 p = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y;
  float side = sign(dot(p, u_n));
  p -= side * u_n * u_split * 0.035;

  float t = u_t;
  float dist = length(p);
  float ang = atan(p.y, p.x);

  vec2 q = vec2(fbm3(p * 2.2 + u_time * 0.03), fbm3(p * 2.2 + vec2(5.2, 1.3) - u_time * 0.025));
  float rot = 1.6 * (1.0 - smoothstep(0.0, 2.4, t)) + u_time * 0.02;
  mat2 m = mat2(cos(rot), -sin(rot), sin(rot), cos(rot));
  float smoke = fbm(m * p * 2.6 + q * 1.8);

  float spread = smoothstep(0.0, ${INTRO.spread.toFixed(2)}, t);
  spread = 1.0 - pow(1.0 - spread, 3.0);
  float radius = mix(0.02, 1.6, spread);
  float edge = (smoke - 0.5) * 0.35;
  float mask = 1.0 - smoothstep(radius - 0.35, radius, dist + edge);

  float r1 = mix(0.0, 2.2, smoothstep(0.0, 1.7, t));
  float ring1 = exp(-pow((dist + edge * 0.5 - r1) / 0.045, 2.0)) * (1.0 - smoothstep(0.9, 1.7, t));
  float t2 = max(t - 0.28, 0.0);
  float r2 = mix(0.0, 2.2, smoothstep(0.0, 1.9, t2));
  float ring2 = exp(-pow((dist + edge * 0.5 - r2) / 0.06, 2.0)) * (1.0 - smoothstep(1.0, 1.9, t2)) * step(0.001, t2) * 0.7;

  float streak = smoothstep(0.55, 1.0, sin(ang * 5.0 + dist * 6.0 - rot * 3.0 + q.x * 4.0)) * smoothstep(0.1, 0.5, dist);
  float settle = smoothstep(1.2, 2.6, t);
  float density = mask * smoke * mix(1.1, u_settled, settle) + mask * streak * smoke * mix(0.6, u_settledStreak, settle);
  float glow = (ring1 + ring2) * (0.6 + smoke);

  // Theme swap (Revenant Reign): the old mist drains dark, new smoke rolls
  // in from the bottom and the sides, bursts above the name, then settles.
  float k = u_swap;
  vec2 uv = gl_FragCoord.xy / u_res;
  float edgeD = min(uv.y * 0.8, min(uv.x, 1.0 - uv.x) * 1.15);
  float front = mix(-0.15, 0.95, 1.0 - pow(1.0 - smoothstep(0.12, 0.8, k), 2.0));
  float nm = 1.0 - smoothstep(front - 0.14, front, edgeD + (smoke - 0.5) * 0.3);
  float drain = smoothstep(0.0, 0.25, k) * (1.0 - nm);
  float billow = nm * smoothstep(0.1, 0.35, k) * (1.0 - smoothstep(0.7, 1.0, k));
  density = density * (1.0 - 0.85 * drain) + billow * smoke * smoke * 1.9;
  vec2 bc = vec2(0.0, 0.2);
  float bt = smoothstep(0.5, 0.62, k) * (1.0 - smoothstep(0.62, 0.9, k));
  float br = mix(0.04, 0.42, smoothstep(0.5, 0.85, k));
  float burst = exp(-pow(length(p - bc) / br, 2.0)) * bt * (0.6 + smoke * 0.8);
  glow += burst * 0.95;

  vec3 deep = mix(u_deep0, u_deep, nm);
  vec3 mid = mix(u_mid0, u_mid, nm);
  vec3 bright = mix(u_bright0, u_bright, nm);
  float a = clamp(density * 0.75 + glow * 0.9, 0.0, 1.0);
  if (!(a == a)) a = 0.0; // NaN guard
  a = clamp(a * u_strength, 0.0, 1.0);
  vec3 col = mix(mix(deep, mid, smoke), bright, clamp(glow / (density + glow + 0.0001), 0.0, 1.0));
  // Blend over the page color here and output an opaque pixel, so the look
  // doesn't depend on how a GPU/browser composites canvas transparency.
  vec3 bg = mix(u_bg0, u_bg, nm); // page background
  gl_FragColor = vec4(mix(bg, col, a), 1.0);
}
`;

// "bright": the hero stays filled with teal mist that darkens as you scroll.
// "dark": the mist settles into a faint haze after the intro.
export const MIST_LOOK = "dark";

// Overall mist strength: lower it (e.g. 0.8) to tone either look down.
export const MIST_STRENGTH = 1.0;

const SETTLED = MIST_LOOK === "bright" ? { haze: 2.4, streak: 0.5 } : { haze: 0.28, streak: 0.12 };

const ease = (x) => 1 - Math.pow(1 - x, 3);

// 0 → out to full split → hold → back to 0, over INTRO.splitDur.
function splitAt(t) {
  const k = (t - INTRO.splitStart) / INTRO.splitDur;
  if (k <= 0 || k >= 1) return 0;
  if (k < 0.18) return ease(k / 0.18);
  if (k < 0.45) return 1;
  return 1 - ease((k - 0.45) / 0.55);
}

function compile(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
}

export default function Mist() {
  const layerRef = useRef(null);
  const canvasRef = useRef(null);
  const [fallback, setFallback] = useState(false);

  // Scroll: the mist drifts up and thins as you leave the hero.
  useEffect(() => {
    const el = layerRef.current;
    let raf = 0;
    const apply = () => {
      raf = 0;
      const s = window.scrollY / window.innerHeight;
      let o;
      if (s < 1) o = 1 - 0.65 * s;
      else if (s < 2) o = 0.35 - 0.23 * (s - 1);
      else o = Math.max(0.06, 0.12 - 0.03 * (s - 2));
      const y = prefersReducedMotion() ? 0 : -Math.min(200, s * 90);
      el.style.opacity = o.toFixed(3);
      el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Heading wisps: browsers without view() timelines get a one-time
  // animation when each section label scrolls into view.
  useEffect(() => {
    if (CSS.supports("animation-timeline: view()")) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("wisp-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.6 }
    );
    document.querySelectorAll(".section-label").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // The shader.
  useEffect(() => {
    if (fallback) return;
    const canvas = canvasRef.current;
    const gl = canvas.getContext("webgl", { alpha: false, antialias: false });
    if (!gl) {
      setFallback(true);
      startIntro();
      return;
    }
    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    const prog = gl.createProgram();
    if (!vs || !fs) {
      setFallback(true);
      startIntro();
      return;
    }
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      setFallback(true);
      startIntro();
      return;
    }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = {
      res: gl.getUniformLocation(prog, "u_res"),
      time: gl.getUniformLocation(prog, "u_time"),
      t: gl.getUniformLocation(prog, "u_t"),
      split: gl.getUniformLocation(prog, "u_split"),
      n: gl.getUniformLocation(prog, "u_n"),
      strength: gl.getUniformLocation(prog, "u_strength"),
      settled: gl.getUniformLocation(prog, "u_settled"),
      settledStreak: gl.getUniformLocation(prog, "u_settledStreak"),
      deep: gl.getUniformLocation(prog, "u_deep"),
      mid: gl.getUniformLocation(prog, "u_mid"),
      bright: gl.getUniformLocation(prog, "u_bright"),
      bg: gl.getUniformLocation(prog, "u_bg"),
      deep0: gl.getUniformLocation(prog, "u_deep0"),
      mid0: gl.getUniformLocation(prog, "u_mid0"),
      bright0: gl.getUniformLocation(prog, "u_bright0"),
      bg0: gl.getUniformLocation(prog, "u_bg0"),
      swap: gl.getUniformLocation(prog, "u_swap"),
    };
    gl.uniform1f(u.strength, MIST_STRENGTH);
    gl.uniform1f(u.settled, SETTLED.haze);
    gl.uniform1f(u.settledStreak, SETTLED.streak);

    // Theme colors: "to" is the current theme, "from" the one being replaced
    // while a swap plays (u_swap 0 → 1).
    const KEYS = ["deep", "mid", "bright", "bg"];
    const setColors = (from, to) =>
      KEYS.forEach((k) => {
        gl.uniform3fv(u[k + "0"], from[k]);
        gl.uniform3fv(u[k], to[k]);
      });
    let current = getTheme();
    setColors(MIST_COLORS[current], MIST_COLORS[current]);
    gl.uniform1f(u.swap, 1);

    const reduce = prefersReducedMotion();
    let start = Infinity; // set once the warm-up frame is drawn
    const endT = INTRO.total + 0.5;
    let skipped = introState.done;
    let raf = 0;
    let timer = 0;

    const resize = () => {
      // Render at reduced resolution (capped pixel budget) and let the
      // browser scale it up: smoke is soft, so nobody sees the difference.
      const MAX_PIXELS = 420000;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const scale = Math.min(w < 700 ? 0.4 : 0.5, Math.sqrt(MAX_PIXELS / (w * h)));
      canvas.width = Math.max(1, Math.round(w * scale));
      canvas.height = Math.max(1, Math.round(h * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
      const aspect = canvas.width / canvas.height;
      const len = Math.hypot(aspect, 1);
      gl.uniform2f(u.res, canvas.width, canvas.height);
      gl.uniform2f(u.n, -1 / len, aspect / len);
    };

    const draw = (now) => {
      const t = skipped ? endT : Math.max(0, Math.min((now - start) / 1000, endT));
      gl.uniform1f(u.time, reduce ? 0 : now / 1000);
      gl.uniform1f(u.t, t);
      gl.uniform1f(u.split, skipped ? 0 : splitAt(t));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      return t;
    };

    const visible = () => !document.hidden && window.scrollY < window.innerHeight * 3;

    const loop = (now) => {
      raf = 0;
      if (!visible()) {
        timer = window.setTimeout(() => (raf = requestAnimationFrame(loop)), 500);
        return;
      }
      const t = draw(now);
      if (reduce) return; // one still frame
      if (t < endT) raf = requestAnimationFrame(loop);
      else timer = window.setTimeout(() => (raf = requestAnimationFrame(loop)), 50); // ~20 fps drift
    };

    const restart = () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      raf = requestAnimationFrame(loop);
    };

    resize();
    // Warm-up: draw one frame at t = 0 (this is when the GPU actually
    // finishes compiling), wait for the fonts, then start the clock and the
    // CSS half of the intro together.
    draw(performance.now());
    gl.finish();
    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
    let cancelled = false;
    Promise.race([fontsReady, new Promise((r) => setTimeout(r, 700))]).then(() => {
      if (cancelled) return;
      requestAnimationFrame((now) => {
        start = now;
        startIntro();
        raf = requestAnimationFrame(loop);
      });
    });
    const offDone = onIntroDone(() => {
      skipped = true;
    });
    let swapRaf = 0;
    const offTheme = onThemeChange((theme, duration) => {
      const from = MIST_COLORS[current];
      current = theme;
      setColors(from, MIST_COLORS[theme]);
      cancelAnimationFrame(swapRaf);
      const t0 = performance.now();
      const step = (now) => {
        const k = duration ? Math.min(1, (now - t0) / duration) : 1;
        gl.uniform1f(u.swap, k);
        draw(now);
        if (k < 1) swapRaf = requestAnimationFrame(step);
        else setColors(MIST_COLORS[theme], MIST_COLORS[theme]);
      };
      swapRaf = requestAnimationFrame(step);
    });
    const onResize = () => {
      resize();
      restart();
    };
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", restart);

    return () => {
      cancelled = true;
      offDone();
      offTheme();
      cancelAnimationFrame(swapRaf);
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", restart);
    };
  }, [fallback]);

  return (
    <div ref={layerRef} className="mist-layer" aria-hidden="true">
      {fallback ? <div className="mist-fallback" /> : <canvas ref={canvasRef} className="mist-canvas" />}
    </div>
  );
}