import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";

// A miniature of the assistant at work, recoloured and with invented data.
const STEPS = [
  ["Plan", "Find who went quiet, rank them, then draft a note for each"],
  ["Search messages", "1,284 conversations from the last 60 days"],
  ["Read the customer list", "Matched to spending and last active date"],
  ["Check the draft against the data", "Every name and number traced to a record"],
];
type Phase = "running" | "ask" | "approved" | "denied";

export default function AgentRun() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.35 });
  const reduce = useReducedMotion();
  // Starts finished, so the screen is complete without JavaScript or motion.
  const [done, setDone] = useState(STEPS.length);
  const [phase, setPhase] = useState<Phase>("ask");
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (reduce || !seen) return;
    setDone(0); setPhase("running");
    const ids = STEPS.map((_, i) => setTimeout(() => setDone(i + 1), 400 + i * 500));
    ids.push(setTimeout(() => setPhase("ask"), 400 + STEPS.length * 500));
    return () => ids.forEach(clearTimeout);
  }, [seen, run, reduce]);

  const running = phase === "running";
  return (
    <div className="app agent" ref={ref}>
      <div className="ag-top"><b>Assistant</b><span>{running ? "Working" : phase === "ask" ? "Waiting for you" : "Finished"}</span></div>
      <div className="ag-body">
        <p className="ag-user">Who has gone quiet this month? Add a follow-up note to my ten best customers.</p>
        <div className="ag-card">
          <ol>{STEPS.map(([a, b], i) => {
            const s = i < done ? "done" : i === done ? "now" : "next";
            return <li key={a} className={s}><i aria-hidden="true" /><b>{a}</b>{s !== "next" && <span>{b}</span>}</li>;
          })}</ol>
        </div>
        <div className="ag-slot" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            {running && <motion.p key="wait" className="ag-wait" exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>It will ask before it changes anything.</motion.p>}
            {phase === "ask" && <motion.div key="ask" className="ag-ask" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.25 }}>
              <b>Approval required</b><p>The assistant wants to add a note to 10 people. Nothing changes until you say so.</p>
              <div><button className="ok" onClick={() => setPhase("approved")}>Approve</button><button onClick={() => setPhase("denied")}>Deny</button></div>
            </motion.div>}
            {(phase === "approved" || phase === "denied") && <motion.div key="end" className="ag-ask end" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : 0.25 }}>
              <b>{phase === "approved" ? "Done. 10 notes added." : "Stopped. Nothing was changed."}</b><p>{phase === "approved" ? "38 people went quiet this month. Your ten best now have a follow-up note." : "38 people went quiet this month. The list is still here if you want it."}</p>
              <div><button onClick={() => { setPhase("ask"); setRun(run + 1); }}>Run it again</button></div>
            </motion.div>}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
