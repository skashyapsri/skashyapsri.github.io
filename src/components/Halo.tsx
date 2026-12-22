import { useCallback, useEffect, useRef, useState } from "react";
import { createNet, predict, score, trainStep, type Net, type Point } from "./net";

/** Pixels per unit of the model's input space. */
const unit = (w: number) => Math.min(262, w * 0.42);
const rgb = (el: Element, name: string) => { const n = parseInt(getComputedStyle(el).getPropertyValue(name).trim().slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const READY = 900;

/** Inside points sit around the head, outside ones circle them. Both drift, so the model never stops learning. */
function drift(pts: Point[], t: number) {
  for (let i = 0; i < 26; i++) { const a = i * 2.4 + t * 0.05, r = 0.76 * Math.sqrt((i + 1) / 26); pts[i] = { x: Math.cos(a) * r, y: Math.sin(a) * r, gold: 1 }; }
  for (let i = 0; i < 46; i++) { const a = i * 2.4 + 0.4 - t * 0.09, r = (i < 22 ? 1.08 : 1.25 + 0.85 * ((i * 0.618) % 1)) + 0.1 * Math.sin(a * 3 + t * 0.8); pts[26 + i] = { x: Math.cos(a) * r, y: Math.sin(a) * r, gold: 0 }; }
}

export default function Halo() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const net = useRef<Net>(null!), pts = useRef<Point[]>([]), hover = useRef<Point | null>(null), steps = useRef(0), still = useRef(false), once = useRef(() => {});
  const [stat, setStat] = useState({ step: 0, points: 72 });

  const draw = useCallback(() => {
    const c = canvas.current;
    if (!c) return;
    const w = c.clientWidth, h = c.clientHeight, sw = Math.round(w * 0.75), sh = Math.round(h * 0.75), U = unit(w);
    if (c.width !== sw || c.height !== sh) { c.width = sw; c.height = sh; }
    const g = c.getContext("2d")!, n = 60, m = Math.max(2, Math.round((n * h) / w)), field = new Float32Array((n + 1) * (m + 1));
    for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) field[j * (n + 1) + i] = score(net.current, ((i / n - 0.5) * w) / U, ((j / m) * h - h * 0.46) / U);
    const img = g.createImageData(sw, sh), d = img.data, to = rgb(c, "--halo"), end = rgb(c, "--halo2"), line = rgb(c, "--contour"), px = n / sw, py = m / sh;
    for (let y = 0; y < sh; y++) {
      const fy = y * py, j = Math.min(fy | 0, m - 1), v = fy - j;
      for (let x = 0; x < sw; x++) {
        const fx = x * px, i = Math.min(fx | 0, n - 1), u = fx - i, k = j * (n + 1) + i;
        const a = field[k], b = field[k + 1], e = field[k + n + 1], f = field[k + n + 2], top = a + (b - a) * u, bot = e + (f - e) * u;
        const z = top + (bot - top) * v, gx = (b - a + (f - e - b + a) * v) * px, gy = (bot - top) * py, grad = Math.sqrt(gx * gx + gy * gy) + 1e-4, o = (y * sw + x) * 4;
        const fill = Math.max(0, Math.min(1, 0.5 + z / grad));
        // Contour lines, like a map, at even steps of the score outside the shape.
        const near = Math.abs(z / 1.5 - Math.round(z / 1.5)) * 1.5, ink = z < 0 ? Math.max(0, 1.15 - near / grad) * Math.max(0, 0.75 + z / 16) : 0;
        const q = Math.min(1, Math.max(0, (x / sw) * 0.7 + (y / sh) * 0.7 - 0.2)); for (let s = 0; s < 3; s++) d[o + s] = fill ? to[s] + (end[s] - to[s]) * q : line[s]; d[o + 3] = 255 * Math.max(fill, Math.min(1, ink));
      }
    }
    g.putImageData(img, 0, 0);
    g.fillStyle = `rgb(${line})`;
    for (const p of pts.current) if (!p.gold || p.mine) { g.beginPath(); g.arc((p.x * U + w / 2) * 0.75, (p.y * U + h * 0.46) * 0.75, p.mine ? 4.5 : 2, 0, 7); g.fill(); }
  }, []);

  useEffect(() => {
    still.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    net.current = createNet(); drift(pts.current, 0);
    let raf = 0, visible = true, frame = 0;
    const report = () => setStat({ step: steps.current, points: pts.current.length });
    const learn = (k: number) => { const all = hover.current ? [...pts.current, hover.current, hover.current, hover.current, hover.current] : pts.current; for (let i = 0; i < k; i++) trainStep(net.current, all, steps.current < READY ? 0.025 : 0.012); steps.current += k; };
    once.current = () => { learn(500); draw(); report(); };
    const tick = () => {
      raf = 0;
      if (!visible) return;
      // Once it has settled, half the frame rate is enough and saves battery.
      if (steps.current < READY || hover.current || frame++ % 2 === 0) { if (steps.current > READY) drift(pts.current, (steps.current - READY) / 90); learn(steps.current < READY ? 5 : 3); draw(); if (steps.current % 60 < 5) report(); }
      raf = requestAnimationFrame(tick);
    };
    if (still.current) { learn(READY); draw(); report(); } else raf = requestAnimationFrame(tick);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf && !still.current) raf = requestAnimationFrame(tick); });
    const ro = new ResizeObserver(() => draw());
    io.observe(canvas.current!); ro.observe(canvas.current!);
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); };
  }, [draw]);

  const at = (e: React.PointerEvent<HTMLCanvasElement>) => { const r = e.currentTarget.getBoundingClientRect(), U = unit(r.width); return [(e.clientX - r.left - r.width / 2) / U, (e.clientY - r.top - r.height * 0.46) / U]; };
  /** A dropped point always disagrees with the model, so the shape has to move. */
  const add = (x: number, y: number) => {
    const gold = predict(net.current, x, y) > 0.5 ? 0 : 1;
    if (pts.current.length > 100) pts.current.splice(72, 3);
    for (const [dx, dy] of [[0, 0], [0.05, 0.03], [-0.04, 0.05]]) pts.current.push({ x: x + dx, y: y + dy, gold: gold as 0 | 1, mine: true });
    if (still.current) once.current();
  };

  return (
    <div className="halo" data-step={stat.step} data-points={stat.points}>
      <canvas ref={canvas} aria-hidden="true" onPointerMove={(e) => { if (e.pointerType === "mouse") { const [x, y] = at(e); hover.current = { x, y, gold: 1 }; } }} onPointerLeave={() => { hover.current = null; }} onClick={(e) => { const [x, y] = at(e as unknown as React.PointerEvent<HTMLCanvasElement>); add(x, y); }} />
      <p className="halo-note"><b>This shape is a neural network, learning live.</b> <button onClick={() => { const a = Math.random() * 6.28, r = 0.95 + Math.random() * 0.35; add(Math.cos(a) * r, Math.sin(a) * r * 0.8); }}>Reshape it</button></p>
    </div>
  );
}
