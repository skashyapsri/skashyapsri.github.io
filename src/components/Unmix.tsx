import { useMemo, useState } from "react";

// Invented absorption curves with peaks roughly where these pigments absorb.
const N = 76, NM = Array.from({ length: N }, (_, i) => 400 + i * 4);
const PIGMENTS = [
  { name: "Chlorophyll", color: "#10b981", peaks: [[432, 15, 1], [662, 11, 0.72], [616, 14, 0.14]] },
  { name: "Pheophytin", color: "#f43f5e", peaks: [[410, 13, 1], [506, 11, 0.16], [668, 10, 0.5]] },
  { name: "Carotenoid", color: "#f59e0b", peaks: [[448, 17, 0.9], [478, 13, 0.82], [424, 13, 0.5]] },
].map((p) => ({ ...p, curve: NM.map((x) => p.peaks.reduce((s, [c, w, h]) => s + h * Math.exp(-((x - c) ** 2) / (2 * w * w)), 0)) }));
const NOISE = Array.from({ length: N }, (_, i) => Math.sin(i * 127.1) * 0.6 + Math.sin(i * 311.7) * 0.4);

/** Least squares by coordinate descent, with every amount held at zero or above. */
function unmix(y: number[]) {
  const a = [0, 0, 0];
  for (let it = 0; it < 200; it++) for (let k = 0; k < 3; k++) {
    const c = PIGMENTS[k].curve;
    let top = 0, bottom = 0;
    for (let i = 0; i < N; i++) { let rest = y[i]; for (let j = 0; j < 3; j++) if (j !== k) rest -= a[j] * PIGMENTS[j].curve[i]; top += c[i] * rest; bottom += c[i] * c[i]; }
    a[k] = Math.max(0, top / bottom);
  }
  return a;
}

export default function Unmix() {
  const [mix, setMix] = useState([0.55, 0.3, 0.7]);
  const [noise, setNoise] = useState(0.25);
  const { y, found } = useMemo(() => { const y = NM.map((_, i) => PIGMENTS.reduce((s, p, k) => s + mix[k] * p.curve[i], 0) + NOISE[i] * noise * 0.22); return { y, found: unmix(y) }; }, [mix, noise]);
  const X = (i: number) => (i / (N - 1)) * 600, Y = (v: number) => 250 - v * 104;
  let base = NM.map(() => 0);
  const layers = PIGMENTS.map((p, k) => { const top = base.map((b, i) => b + found[k] * p.curve[i]); const d = `M${top.map((v, i) => `${X(i)} ${Y(v)}`).join("L")}L${base.map((v, i) => `${X(i)} ${Y(v)}`).reverse().join("L")}Z`; base = top; return { d, color: p.color, name: p.name }; });
  return (
    <div className="unmix">
      <div className="un-plot">
        <svg viewBox="0 0 600 262" preserveAspectRatio="none" role="img" aria-label="Measured light absorption with the three separated pigments underneath">{layers.map((l) => <path key={l.name} d={l.d} fill={l.color} />)}<path d={y.map((v, i) => `M${X(i)} ${Y(v)}h.01`).join("")} stroke="var(--ink)" strokeWidth="5" strokeLinecap="round" vectorEffect="non-scaling-stroke" /></svg>
        <div className="un-light" aria-hidden="true" /><div className="un-axis"><span>400 nm</span><span>Wavelength of light</span><span>700 nm</span></div>
      </div>
      <div className="un-set">
        {PIGMENTS.map((p, k) => <div key={p.name} className="un-row"><label htmlFor={`mix-${k}`}><i style={{ background: p.color }} />{p.name}</label><input id={`mix-${k}`} type="range" min="0" max="1" step="0.01" value={mix[k]} style={{ accentColor: p.color }} onChange={(e) => setMix(mix.map((m, i) => (i === k ? +e.target.value : m)))} /><span>You mixed <b>{mix[k].toFixed(2)}</b></span><span>Model found <b>{found[k].toFixed(2)}</b></span></div>)}
        <div className="un-row noise"><label htmlFor="mix-noise">Sensor noise</label><input id="mix-noise" type="range" min="0" max="1" step="0.01" value={noise} style={{ accentColor: "var(--acc)" }} onChange={(e) => setNoise(+e.target.value)} /></div>
      </div>
    </div>
  );
}
