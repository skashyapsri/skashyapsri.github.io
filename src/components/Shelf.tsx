import { useState } from "react";
import { motion } from "motion/react";
import books from "../data/books.json";
import { useFigure } from "./Fig";

const COLORS = ["#0b1a30", "#1257c4", "#e0440a", "#7fb2ee", "#fff", "#ff8a4a", "#8a2a08"];
let x = 0;
const SPINES = books.map((b, i) => {
  const w = 9 + Math.min(b.p, 900) / 26;
  const s = { ...b, x, w, h: 118 + ((i * 37) % 62), c: COLORS[(((i + 3) * 7919) % 104729 >> 3) % COLORS.length] };
  x += w + 1.5;
  return s;
});
const TOTAL = x;

/** Every book is drawn as wide as it is long. */
export default function Shelf() {
  const { ref, on, t } = useFigure(0.3);
  const [pick, setPick] = useState<number | null>(null);
  return (
    <div ref={ref} data-fig>
      <svg viewBox={`0 0 ${TOTAL} 206`} role="img" aria-label={`A shelf of ${books.length} books. The titles are listed below.`} onPointerLeave={() => setPick(null)}>
        {SPINES.map((s, i) => (
          <g key={s.t} onPointerEnter={() => setPick(i)} onPointerDown={() => setPick(i)}>
            <rect x={s.x} y="0" width={s.w + 1.5} height="198" fill="transparent" />
            <motion.g initial={{ y: 40, opacity: 0 }} animate={on ? { y: pick === i ? -12 : 0, opacity: 1 } : {}} transition={pick === null ? t(0.5, i * 0.012) : t(0.18)}>
              <rect x={s.x} y={198 - s.h} width={s.w} height={s.h} rx="1.5" fill={s.c} />
              <rect x={s.x} y={198 - s.h + 14} width={s.w} height="3" fill={s.c === "#fff" ? "#e0440a" : "#ffedd9"} opacity="0.75" />
            </motion.g>
          </g>
        ))}
        <rect x="0" y="198" width={TOTAL} height="6" fill="#0b1a30" />
      </svg>
      <p className="shelf-title" aria-hidden="true">{pick === null ? <span className="soft">Pick a spine to see its title.</span> : <><b>{SPINES[pick].t}</b><br />{SPINES[pick].a}</>}</p>
      <details><summary>List all {books.length} titles</summary><ul>{books.map((b) => <li key={b.t}>{b.t}, {b.a}</li>)}</ul></details>
    </div>
  );
}
