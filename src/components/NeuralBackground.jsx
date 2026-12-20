import { useEffect, useRef } from "react";

// Same particle network as TaskIQ's landing page, in the portfolio's red.
const LINK_DIST = 150;
const LINE_ALPHA = 0.28;
// about one particle per 16,000px² of hero, so big screens don't look empty
const countFor = (w, h) => Math.max(40, Math.min(110, Math.round((w * h) / 16000)));
const RGB = "255,46,91"; // --accent
// Cursor: links to particles within MOUSE_DIST and nudges them away
const MOUSE_DIST = 180;
const MOUSE_ALPHA = 0.5;
const MOUSE_PUSH = 1.2;

export default function NeuralBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let particles = [];
    let frame = 0;
    let visible = true;
    const mouse = { x: 0, y: 0, active: false };

    function resize() {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (particles.length === 0) {
        // random positions and slow drift
        particles = Array.from({ length: countFor(width, height) }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 1.4 + 0.8,
          vx: (Math.random() - 0.5) * 0.18,
          vy: (Math.random() - 0.5) * 0.18,
          opacity: Math.random() * 0.5 + 0.3,
        }));
      } else {
        // keep existing particles inside the new bounds
        for (const p of particles) {
          p.x = Math.min(p.x, width);
          p.y = Math.min(p.y, height);
        }
      }
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);

      // Lines between nearby particles, fading with distance
      ctx.lineWidth = 0.6;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < LINK_DIST) {
            ctx.strokeStyle = `rgba(${RGB},${LINE_ALPHA * (1 - dist / LINK_DIST)})`;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Brighter lines from the cursor to nearby particles
      if (mouse.active) {
        ctx.lineWidth = 0.8;
        for (const p of particles) {
          const dist = Math.hypot(p.x - mouse.x, p.y - mouse.y);
          if (dist < MOUSE_DIST) {
            ctx.strokeStyle = `rgba(${RGB},${MOUSE_ALPHA * (1 - dist / MOUSE_DIST)})`;
            ctx.beginPath();
            ctx.moveTo(mouse.x, mouse.y);
            ctx.lineTo(p.x, p.y);
            ctx.stroke();
          }
        }
      }

      for (const p of particles) {
        ctx.fillStyle = `rgba(${RGB},${p.opacity})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function step() {
      // Particles drift and bounce off the edges
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        // Push away from the cursor, stronger the closer it is
        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 0 && dist < MOUSE_DIST) {
            const force = (1 - dist / MOUSE_DIST) * MOUSE_PUSH;
            p.x += (dx / dist) * force;
            p.y += (dy / dist) * force;
          }
        }

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
        p.x = Math.max(0, Math.min(width, p.x));
        p.y = Math.max(0, Math.min(height, p.y));
      }
      draw();
      frame = requestAnimationFrame(step);
    }

    function start() {
      if (!reduceMotion && visible && !document.hidden && !frame) {
        frame = requestAnimationFrame(step);
      }
    }
    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
    }

    resize();
    draw(); // one still frame, which is all reduced-motion users get
    start();

    // Only animate while the hero is on screen and the tab is visible
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      visible ? start() : stop();
    });
    io.observe(canvas);

    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);

    const ro = new ResizeObserver(() => {
      resize();
      draw();
    });
    ro.observe(canvas);

    // The canvas ignores pointer events so the hero stays clickable,
    // so track the cursor on the window and convert to canvas coordinates.
    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active =
        mouse.x >= 0 && mouse.x <= rect.width && mouse.y >= 0 && mouse.y <= rect.height;
    };
    const onLeave = () => (mouse.active = false);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-net" aria-hidden="true" />;
}
