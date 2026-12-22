import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Frame, useFigure } from "./Fig";

const VOICES = [
  { name: "Warm", text: "New episode is up! Make some tea first, it's a long one.", f: (x: number) => Math.sin(x * 5) * 0.75 + Math.sin(x * 11) * 0.2 },
  { name: "Dry", text: "Episode 40 is out. It has a plot this time.", f: (x: number) => Math.sin(x * 3) * 0.22 + Math.sin(x * 17) * 0.1 },
  { name: "Brisk", text: "Episode 40. Out now. Start at minute three.", f: (x: number) => Math.sign(Math.sin(x * 9)) * 0.62 * Math.abs(Math.sin(x * 9)) ** 0.35 },
];
function wave(f: (x: number) => number, amp: number, phase: number) {
  let d = "";
  for (let i = 0; i <= 120; i++) {
    const x = i / 120, env = Math.sin(Math.PI * x);
    d += `${i ? "L" : "M"}${(40 + x * 600).toFixed(1)} ${(176 + f(x * 6.28 + phase) * env * amp).toFixed(1)}`;
  }
  return d;
}
const LINES = VOICES.map((v) => [92, 64, 36].map((a, k) => wave(v.f, a, k * 0.22)));

/** One announcement in three voices: the waveform and the draft change together. */
export default function VoiceFigure() {
  const { ref, on, reduce, t } = useFigure();
  const [v, setV] = useState(0);
  return (
    <Frame innerRef={ref} className="fig cream-bg voice">
      <svg viewBox="0 0 680 330" aria-hidden="true">
        {["#ffc79f", "#ff8a4a", "#0b1a30"].map((c, k) => (
          <motion.path key={c} fill="none" stroke={c} strokeWidth={k === 2 ? 4 : 3} strokeLinecap="round" strokeLinejoin="round"
            d={LINES[0][k]} initial={{ pathLength: 0 }} animate={on ? { pathLength: 1, d: LINES[v][k] } : {}}
            transition={{ pathLength: t(1.5, k * 0.15), d: reduce ? { duration: 0 } : { type: "spring", stiffness: 70, damping: 13, delay: k * 0.04 } }} />
        ))}
      </svg>
      <div className="voice-body">
        <div className="voice-tabs" role="group" aria-label="Voice">
          {VOICES.map((x, i) => (
            <button key={x.name} aria-pressed={i === v} onClick={() => setV(i)}>
              {i === v && <motion.span layoutId="voice" className="voice-pill" transition={t(0.4)} />}
              <span>{x.name}</span>
            </button>
          ))}
        </div>
        <div className="voice-bubble" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p key={v} initial={{ opacity: 0, y: reduce ? 0 : 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={t(0.25)}>{VOICES[v].text}</motion.p>
          </AnimatePresence>
        </div>
      </div>
    </Frame>
  );
}
