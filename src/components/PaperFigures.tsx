import { motion } from "motion/react";
import { Frame, useFigure } from "./Fig";

const W = "#e9eff7", MUTE = "#8fa3bd", HOT = "#ff8a4a", BLUE = "#7fb2ee", RULE = "#2b3f5c";
const plot = (f: (x: number) => number, x0: number, x1: number, y0: number, h: number, n = 180) =>
  Array.from({ length: n + 1 }, (_, i) => { const x = i / n; return `${i ? "L" : "M"}${(x0 + x * (x1 - x0)).toFixed(1)} ${(y0 - f(x) * h).toFixed(1)}`; }).join("");
const g = (x: number, m: number, s: number) => Math.exp(-((x - m) ** 2) / (2 * s * s));
const jitter = (i: number) => { const v = Math.sin(i * 91.7) * 43758.5; return v - Math.floor(v) - 0.5; };

// Shape of the acoustic peaks (schematic)
const cl = (x: number) => 0.14 * (1 - x) + 0.86 * g(x, 0.15, 0.048) + 0.38 * g(x, 0.345, 0.045) + 0.39 * g(x, 0.53, 0.05) + 0.17 * g(x, 0.71, 0.045) + 0.11 * g(x, 0.88, 0.045);

/** `narrow` is the phone version: the same data on a squarer plot with larger labels. */
export function Spectrum({ narrow = false }: { narrow?: boolean }) {
  const { ref, on, t } = useFigure(0.3);
  const right = narrow ? 460 : 1260, font = narrow ? 18 : 17;
  const X = (x: number) => 20 + x * (right - 20);
  const pts = Array.from({ length: narrow ? 34 : 58 }, (_, i) => { const x = 0.012 + i * (narrow ? 0.0288 : 0.0168); const e = 0.02 + 0.075 * Math.exp(-x * 14) + 0.035 * x; return { x, e, y: cl(x) + jitter(i) * e * 1.5 }; });
  return (
    <Frame innerRef={ref}>
      <svg viewBox={`0 0 ${right + 20} 440`} role="img" aria-label="Schematic power spectrum: noisy points with error bars, and a smooth curve with five peaks drawn through them.">
        <path d={`M20 400H${right}`} stroke={RULE} strokeWidth="1.5" />
        {pts.map((p, i) => (
          <motion.g key={i} initial={{ opacity: 0 }} animate={on ? { opacity: 1 } : {}} transition={t(0.3, i * 0.016)}>
            <path d={`M${X(p.x)} ${400 - (p.y - p.e) * 350}V${400 - (p.y + p.e) * 350}`} stroke={MUTE} strokeWidth="1.5" />
            <circle cx={X(p.x)} cy={400 - p.y * 350} r="4" fill={W} />
          </motion.g>
        ))}
        <motion.path d={plot(cl, 20, right, 400, 350, 320)} fill="none" stroke={HOT} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={on ? { pathLength: 1 } : {}} transition={t(2.4, 0.7)} />
        <text x="20" y="430" fontSize={font} fill={MUTE}>Large patches of sky</text>
        <text x={right} y="430" fontSize={font} fill={MUTE} textAnchor="end">Small patches</text>
      </svg>
    </Frame>
  );
}

export function Copper() {
  const { ref, on, t } = useFigure();
  const pts = Array.from({ length: 9 }, (_, i) => ({ x: 214 + i * 19, y: 236 - i * 20 + jitter(i + 3) * 7 }));
  return (
    <Frame innerRef={ref}>
      <svg viewBox="0 0 420 280" role="img" aria-label="Green light passes through a purple water sample to a sensor, beside a straight calibration line.">
        <circle cx="26" cy="150" r="14" fill="#5fd38a" />
        <motion.path d="M44 150H78" stroke="#5fd38a" strokeWidth="14" initial={{ pathLength: 0 }} animate={on ? { pathLength: 1 } : {}} transition={t(0.4, 0.1)} />
        <motion.path d="M124 150H158" stroke="#5fd38a" strokeWidth="5" initial={{ pathLength: 0 }} animate={on ? { pathLength: 1 } : {}} transition={t(0.4, 0.8)} />
        <motion.rect x="82" width="38" rx="3" fill="#a56bd6" initial={{ height: 0, y: 216 }} animate={on ? { height: 116, y: 100 } : {}} transition={t(0.9, 0.2)} />
        <path d="M80 72V214a6 6 0 0 0 6 6h30a6 6 0 0 0 6-6V72" fill="none" stroke={W} strokeWidth="3" strokeLinecap="round" />
        <rect x="158" y="128" width="12" height="44" rx="3" fill={W} />
        <path d="M204 44V246H400" fill="none" stroke={RULE} strokeWidth="2" />
        <motion.path d="M208 242L392 50" stroke={HOT} strokeWidth="3.5" strokeLinecap="round" initial={{ pathLength: 0 }} animate={on ? { pathLength: 1 } : {}} transition={t(1, 1.1)} />
        {pts.map((p, i) => <motion.circle key={i} cx={p.x} cy={p.y} r="5" fill={W} initial={{ opacity: 0 }} animate={on ? { opacity: 1 } : {}} transition={t(0.25, 0.9 + i * 0.07)} />)}
        <text x="400" y="268" fontSize="14" fill={MUTE} textAnchor="end">Copper, ppm</text>
      </svg>
    </Frame>
  );
}

export function Voltammogram() {
  const { ref, on, t } = useFigure();
  const open = (x: number) => 1 - Math.exp(-x * 22);
  const loop = (a: number) => {
    let d = "";
    for (let i = 0; i <= 90; i++) { const x = i / 90; d += `${i ? "L" : "M"}${(40 + x * 340).toFixed(1)} ${(158 - (0.18 * open(x) + 0.5 * x * x + a * g(x, 0.56, 0.075)) * 100).toFixed(1)}`; }
    for (let i = 90; i >= 0; i--) { const x = i / 90; d += `L${(40 + x * 340).toFixed(1)} ${(158 + (open(x) * (0.2 + 0.24 * (1 - x)) + a * 0.7 * g(x, 0.38, 0.08) - 0.86 * x ** 5) * 100).toFixed(1)}`; }
    return d + "Z";
  };
  return (
    <Frame innerRef={ref}>
      <svg viewBox="0 0 420 280" role="img" aria-label="Three nested voltammogram loops whose peaks grow as lead concentration rises.">
        <path d="M28 30V252H400" fill="none" stroke={RULE} strokeWidth="2" />
        {[0.22, 0.44, 0.7].map((a, i) => (
          <motion.path key={a} d={loop(a)} fill="none" stroke={[MUTE, BLUE, HOT][i]} strokeWidth={i === 2 ? 3.5 : 2.5} strokeLinejoin="round" initial={{ pathLength: 0, opacity: 0 }} animate={on ? { pathLength: 1, opacity: 1 } : {}} transition={{ ...t(1.7, i * 0.35), opacity: t(0.01, i * 0.35) }} />
        ))}
        <text x="400" y="272" fontSize="14" fill={MUTE} textAnchor="end">Voltage</text>
      </svg>
    </Frame>
  );
}

export function Pigments() {
  const { ref, on, t } = useFigure();
  const parts: [string, (x: number) => number][] = [
    ["#f2c14e", (x) => 0.5 * g(x, 0.2, 0.05) + 0.42 * g(x, 0.29, 0.03)],
    ["#e0813a", (x) => 0.36 * g(x, 0.25, 0.06) + 0.3 * g(x, 0.35, 0.035)],
    ["#7fae4b", (x) => 0.55 * g(x, 0.1, 0.045) + 0.4 * g(x, 0.86, 0.025)],
  ];
  const sum = (x: number) => parts.reduce((s, [, f]) => s + f(x), 0);
  return (
    <Frame innerRef={ref}>
      <svg viewBox="0 0 420 280" role="img" aria-label="An olive oil absorption spectrum separated into three overlapping pigment curves.">
        <path d="M20 246H400" stroke={RULE} strokeWidth="2" />
        {parts.map(([c, f], i) => (
          <motion.path key={c} d={plot(f, 20, 400, 246, 205) + "L400 246L20 246Z"} fill={c} fillOpacity="0.72" initial={{ opacity: 0, y: -40 }} animate={on ? { opacity: 1, y: 0 } : {}} transition={t(0.9, 1 + i * 0.18)} />
        ))}
        <motion.path d={plot(sum, 20, 400, 246, 205)} fill="none" stroke={W} strokeWidth="3" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={on ? { pathLength: 1 } : {}} transition={t(1.4)} />
        <text x="20" y="270" fontSize="14" fill={MUTE}>400 nm</text>
        <text x="400" y="270" fontSize="14" fill={MUTE} textAnchor="end">700 nm</text>
      </svg>
    </Frame>
  );
}
