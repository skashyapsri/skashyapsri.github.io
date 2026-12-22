import { motion } from "motion/react";
import { NOW, TRACK } from "../data/content";
import { useFigure } from "./Fig";

const START = 2015.5;
const pct = (y: number) => ((y - START) / (NOW - START)) * 100;

export default function Track() {
  const { ref, on, t } = useFigure(0.12);
  return (
    <div ref={ref} data-fig>
      <div className="axis" aria-hidden="true"><i /><div>{[2016, 2018, 2020, 2022, 2024, 2026].map((y) => <span key={y} style={{ left: `${pct(y)}%` }}>{y}</span>)}</div></div>
      <ol className="track">
        {TRACK.map((r, i) => {
          const left = pct(r.from), width = pct(r.to) - left, room = left + width < 78;
          return (
            <li key={r.name}>
              <div><b>{r.name}</b><span className="small soft">{r.role}<span className="yr">, {r.years.toLowerCase()}</span></span></div>
              <div className="lane">
                <motion.div className={`bar ${r.kind}`} style={{ left: `${left}%`, width: `${width}%` }} initial={{ scaleX: 0 }} animate={on ? { scaleX: 1 } : {}} transition={t(0.8, i * 0.06)} />
                <em style={room ? { left: `calc(${left + width}% + 10px)` } : { right: `calc(${100 - left}% + 10px)` }}>{r.years}</em>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
