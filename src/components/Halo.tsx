import { useCallback, useEffect, useRef, useState } from "react";
import { createNet, predict, trainStep, type Net, type Point } from "./net";

/** Pixels per unit of the model's input space. */
const unit = (w: number) => Math.min(262, w * 0.42);
const BANDS: [number, number[]][] = [[0.12, [0, 0, 0, 0]], [0.3, [18, 82, 60, 255]], [0.5, [34, 120, 86, 255]], [0.64, [240, 81, 45, 255]], [0.82, [255, 134, 32, 255]], [0.95, [255, 164, 10, 255]], [2, [255, 184, 0, 255]]];
const DONE = 900;

/** Gold points sit around the head, green ones outside. The model has to find the line between them. */
function startingPoints(): Point[] {
  const pts: Point[] = [];
  for (let i = 0; i < 26; i++) { const a = i * 2.4, r = 0.78 * Math.sqrt((i + 1) / 26); pts.push({ x: Math.cos(a) * r, y: Math.sin(a) * r, gold: 1 }); }
  for (let i = 0; i < 46; i++) { const a = i * 2.4 + 0.4, r = i < 20 ? 1.08 : 1.2 + 0.9 * ((i * 0.618) % 1); pts.push({ x: Math.cos(a) * r, y: Math.sin(a) * r, gold: 0 }); }
  return pts;
}

export default function Halo() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const net = useRef<Net>(null!), pts = useRef<Point[]>([]), steps = useRef(0), goal = useRef(DONE), raf = useRef(0), visible = useRef(true), still = useRef(false);
  const [stat, setStat] = useState({ step: 0, points: 72 });

  const draw = useCallback(() => {
    const c = canvas.current;
    if (!c) return;
    const w = c.clientWidth, h = c.clientHeight, sw = Math.round(w / 2), sh = Math.round(h / 2);
    if (c.width !== sw || c.height !== sh) { c.width = sw; c.height = sh; }
    const g = c.getContext("2d")!, n = 56, m = Math.max(2, Math.round((n * h) / w)), field = new Float32Array((n + 1) * (m + 1)), U = unit(w);
    for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) field[j * (n + 1) + i] = predict(net.current, ((i / n - 0.5) * w) / U, ((j / m) * h - h * 0.46) / U);
    const img = g.createImageData(sw, sh);
    for (let y = 0; y < sh; y++) {
      const fy = (y / sh) * m, j = Math.min(fy | 0, m - 1), v = fy - j;
      for (let x = 0; x < sw; x++) {
        const fx = (x / sw) * n, i = Math.min(fx | 0, n - 1), u = fx - i, k = j * (n + 1) + i;
        const p = (field[k] * (1 - u) + field[k + 1] * u) * (1 - v) + (field[k + n + 1] * (1 - u) + field[k + n + 2] * u) * v;
        const col = BANDS.find((b) => p < b[0])![1], o = (y * sw + x) * 4;
        img.data[o] = col[0]; img.data[o + 1] = col[1]; img.data[o + 2] = col[2]; img.data[o + 3] = col[3];
      }
    }
    g.putImageData(img, 0, 0);
    for (const p of pts.current) {
      g.beginPath(); g.arc((p.x * U + w / 2) / 2, (p.y * U + h * 0.46) / 2, p.mine ? 4 : 2.2, 0, 7);
      g.fillStyle = p.gold ? "#07271d" : "#cfe9dc"; g.fill();
      if (p.mine) { g.lineWidth = 1.5; g.strokeStyle = "#fff"; g.stroke(); }
    }
  }, []);

  const loop = useCallback(() => {
    cancelAnimationFrame(raf.current);
    const tick = () => {
      for (let k = 0; k < 4; k++) trainStep(net.current, pts.current);
      steps.current += 4;
      draw();
      setStat({ step: steps.current, points: pts.current.length });
      if (visible.current && steps.current < goal.current) raf.current = requestAnimationFrame(tick);
    };
    if (still.current) {
      while (steps.current < goal.current) { trainStep(net.current, pts.current); steps.current++; }
      draw(); setStat({ step: steps.current, points: pts.current.length });
    } else raf.current = requestAnimationFrame(tick);
  }, [draw]);

  const restart = useCallback(() => { net.current = createNet(); pts.current = startingPoints(); steps.current = 0; goal.current = DONE; loop(); }, [loop]);

  useEffect(() => {
    still.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    restart();
    const io = new IntersectionObserver(([e]) => { visible.current = e.isIntersecting; if (e.isIntersecting && steps.current > 0 && steps.current < goal.current) loop(); });
    const ro = new ResizeObserver(() => draw());
    io.observe(canvas.current!); ro.observe(canvas.current!);
    return () => { cancelAnimationFrame(raf.current); io.disconnect(); ro.disconnect(); };
  }, [restart, loop, draw]);

  /** A new point always disagrees with the model, so the boundary has to move. */
  const add = (x: number, y: number) => {
    const gold = predict(net.current, x, y) > 0.5 ? 0 : 1;
    if (pts.current.length > 110) pts.current.splice(pts.current.findIndex((p) => p.mine), 1);
    for (const [dx, dy] of [[0, 0], [0.05, 0.03], [-0.04, 0.05]]) pts.current.push({ x: x + dx, y: y + dy, gold: gold as 0 | 1, mine: true });
    goal.current = steps.current + 600;
    loop();
  };

  return (
    <div className="halo" data-step={stat.step} data-points={stat.points}>
      <canvas ref={canvas} aria-hidden="true" onPointerDown={(e) => { const r = e.currentTarget.getBoundingClientRect(), U = unit(r.width); add((e.clientX - r.left - r.width / 2) / U, (e.clientY - r.top - r.height * 0.46) / U); }} />
      <div className="halo-card">
        <p><b>Live demo.</b> A small neural network is learning to draw the shape behind me. Click the background to change it.</p>
        <div><button onClick={() => { const a = Math.random() * 6.28, r = 0.95 + Math.random() * 0.35; add(Math.cos(a) * r, Math.sin(a) * r * 0.8); }}>Change it for me</button><button onClick={restart}>Start again</button></div>
      </div>
    </div>
  );
}
