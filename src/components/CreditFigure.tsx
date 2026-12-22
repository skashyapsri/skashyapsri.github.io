import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Frame, useFigure } from "./Fig";

const DOCS = ["Balance sheet", "GST returns", "Bank statement", "Court records"];
const FACTORS = [
  { name: "Leverage", v: 0.62, doc: 0, note: "Debt is 1.4 times equity" },
  { name: "Sales trend", v: 0.81, doc: 1, note: "GST sales up 18% in a year" },
  { name: "Cash flow", v: 0.7, doc: 2, note: "No bounced payments in 6 months" },
  { name: "Disputes", v: 0.45, doc: 3, note: "One open recovery suit" },
];
const docY = (i: number) => 34 + i * 106;
const facY = (i: number) => 62 + i * 78;

/** Four source documents feed four factors and one score. Picking a factor traces it back to its document. */
export default function CreditFigure() {
  const { ref, on, reduce, t } = useFigure();
  const [pick, setPick] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (!on || held || reduce) return;
    // One pass through the factors, then rest on the first.
    const ids = [1, 2, 3, 4].map((n) => setTimeout(() => setPick(n % 4), 1400 + n * 1300));
    return () => ids.forEach(clearTimeout);
  }, [on, held, reduce]);
  const choose = (i: number) => { setPick(i); setHeld(true); };

  return (
    <Frame innerRef={ref} className="fig sky-bg credit">
      <svg viewBox="0 0 680 480" role="group" aria-label="Four documents feed four risk factors and one score. Fictional company.">
        {DOCS.map((d, i) => {
          const lit = FACTORS[pick].doc === i;
          return (
            <motion.g key={d} initial={{ opacity: 0, x: -24 }} animate={on ? { opacity: 1, x: 0 } : {}} transition={t(0.6, i * 0.12)}>
              <path d={`M36 ${docY(i)}h118l22 22v66a6 6 0 0 1-6 6H36a6 6 0 0 1-6-6v-82a6 6 0 0 1 6-6z`} fill="#fff" stroke={lit ? "#0b1a30" : "#b9cbe0"} strokeWidth={lit ? 2.5 : 1.5} />
              <path d={`M154 ${docY(i)}v22h22`} fill="none" stroke={lit ? "#0b1a30" : "#b9cbe0"} strokeWidth="1.5" />
              <text x="44" y={docY(i) + 27} fontSize="13" fontWeight="600" fill="#0b1a30">{d}</text>
              {[0, 1, 2].map((r) => (
                <g key={r}>
                  <rect x="44" y={docY(i) + 42 + r * 14} width={62 - r * 11 + i * 4} height="5" rx="2.5" fill="#ccd9e8" />
                  <rect x="136" y={docY(i) + 42 + r * 14} width="26" height="5" rx="2.5" fill={lit && r === i % 3 ? "#e0440a" : "#ccd9e8"} />
                </g>
              ))}
            </motion.g>
          );
        })}
        {FACTORS.map((f, i) => {
          const y1 = docY(f.doc) + 44, y2 = facY(i) + 30, lit = pick === i;
          return (
            <motion.path key={f.name} d={`M178 ${y1}C236 ${y1} 236 ${y2} 292 ${y2}`} fill="none" stroke={lit ? "#e0440a" : "#9db3cd"} strokeWidth={lit ? 3.5 : 1.5} strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }} animate={on ? { pathLength: 1, opacity: 1 } : {}} transition={t(0.8, 0.5 + i * 0.12)} />
          );
        })}
        <motion.g initial={{ opacity: 0, y: 14 }} animate={on ? { opacity: 1, y: 0 } : {}} transition={t(0.6, 0.35)}>
          <rect x="292" y="26" width="356" height="428" rx="16" fill="#0b1a30" />
        </motion.g>
        {FACTORS.map((f, i) => {
          const lit = pick === i;
          return (
            <g key={f.name} role="button" tabIndex={0} aria-pressed={lit} aria-label={`${f.name}: ${f.note}. Source: ${DOCS[f.doc]}`} style={{ cursor: "pointer" }}
              onClick={() => choose(i)} onFocus={() => choose(i)} onPointerEnter={() => choose(i)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(i); } }}>
              <rect x="300" y={facY(i) - 14} width="340" height="74" rx="10" fill={lit ? "#1a3050" : "transparent"} />
              <text x="318" y={facY(i) + 12} fontSize="16" fontWeight="600" fill="#fff">{f.name}</text>
              <text x="622" y={facY(i) + 12} fontSize="16" fontWeight="600" textAnchor="end" fill={lit ? "#ff8a4a" : "#a8b8cc"}>{Math.round(f.v * 100)}</text>
              <rect x="318" y={facY(i) + 30} width="304" height="8" rx="4" fill="#2b3f5c" />
              <motion.rect x="318" y={facY(i) + 30} height="8" rx="4" fill={lit ? "#ff8a4a" : "#7fb2ee"} initial={{ width: 0 }} animate={on ? { width: 304 * f.v } : {}} transition={t(0.9, 0.9 + i * 0.12)} />
            </g>
          );
        })}
        <motion.g initial={{ opacity: 0 }} animate={on ? { opacity: 1 } : {}} transition={t(0.6, 1.5)}>
          <path d="M318 378h304" stroke="#2b3f5c" strokeWidth="1.5" />
          <text x="318" y="428" fontSize="46" fontWeight="680" fill="#fff" letterSpacing="-1.5">66</text>
          <text x="388" y="407" fontSize="14.5" fontWeight="600" fill="#fff">{FACTORS[pick].note}</text>
          <text x="388" y="428" fontSize="14.5" fill="#a8b8cc">From: {DOCS[FACTORS[pick].doc].toLowerCase()}</text>
        </motion.g>
      </svg>
    </Frame>
  );
}
