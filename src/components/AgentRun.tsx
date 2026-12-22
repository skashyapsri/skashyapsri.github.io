import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";

// A miniature of the workspace, recoloured and with invented data.
type Task = { tab: string; hint: string; ask: string; steps: [string, string][]; answer?: ReactNode };
const TOP = [["Asha Traders", 84], ["Blue Kite Studio", 61], ["Nimbus Foods", 47]] as const;
const TASKS: Task[] = [
  { tab: "Hand over a task", hint: "It waits for your approval", ask: "Who has gone quiet this month? Add a follow-up note to my ten best customers.",
    steps: [["Plan the work", "Find who went quiet, rank them, then draft a note for each"], ["Search messages", "1,284 conversations from the last 60 days"], ["Check the draft against the data", "Every name and number traced to a record"]] },
  { tab: "Ask a question", hint: "Answers come from your data", ask: "Which customers spent the most this month?",
    steps: [["Read the customer list", "212 active customers"], ["Add up this month's payments", "Matched to each customer"], ["Check the totals", "They agree with the payment records"]],
    answer: <><b>Three customers lead this month</b><ul className="ag-top3">{TOP.map(([n, v]) => <li key={n}><span>{n}</span><i style={{ width: `${v}%` }} /><b>₹{v},000</b></li>)}</ul></> },
  { tab: "Search your files", hint: "Every answer names its source", ask: "What does our refund policy say about late requests?",
    steps: [["Search the files", "48 documents in this project"], ["Read the best match", "refund-policy.pdf, page 3"], ["Check the answer", "The wording matches the document"]],
    answer: <><b>Late requests need a manager</b><p>Refunds asked for after 30 days need a manager's approval.</p><span className="ag-src">Source: refund-policy.pdf, page 3</span></> },
];
type Phase = "running" | "ask" | "approved" | "denied";

export default function AgentRun() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.3 });
  const reduce = useReducedMotion();
  const [pick, setPick] = useState(0);
  const task = TASKS[pick], count = task.steps.length;
  // Starts finished, so the screen is complete without JavaScript or motion.
  const [typed, setTyped] = useState(999);
  const [done, setDone] = useState(count);
  const [phase, setPhase] = useState<Phase>("ask");
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (reduce || !seen) return;
    setTyped(0); setDone(-1); setPhase("running");
    const len = task.ask.length, talk = len * 14;
    const typing = setInterval(() => setTyped((t) => { if (t >= len) clearInterval(typing); return t + 2; }), 28);
    const ids = Array.from({ length: count + 1 }, (_, i) => setTimeout(() => setDone(i), talk + 250 + i * 480));
    ids.push(setTimeout(() => setPhase("ask"), talk + 350 + count * 480));
    return () => { clearInterval(typing); ids.forEach(clearTimeout); };
  }, [seen, run, reduce, pick, count, task.ask]);

  const choose = (i: number) => { setPick(i); setPhase("ask"); setDone(count); setRun((r) => r + 1); };
  const running = phase === "running", state = running ? "Working" : phase === "ask" && !task.answer ? "Waiting for you" : "Finished";
  return (
    <div className="app agent" ref={ref}>
      <div className="ag-side"><p>Try one</p>{TASKS.map((t, i) => <button key={t.tab} aria-pressed={pick === i} onClick={() => choose(i)} data-ev="assistant_task"><b>{t.tab}</b><span>{t.hint}</span></button>)}</div>
      <div className="ag-main">
        <div className="ag-top"><b>Assistant</b><span>{state}</span></div>
        <div className="ag-body">
          <p className="ag-user" aria-label={task.ask}>{task.ask.slice(0, typed)}<i aria-hidden="true">{task.ask.slice(typed)}</i></p>
          <div className="ag-card"><ol>{task.steps.map(([a, b], i) => { const s = i < done ? "done" : i === done ? "now" : "next"; return <li key={a} className={s}><i aria-hidden="true" /><b>{a}</b>{s !== "next" && <span>{b}</span>}</li>; })}</ol></div>
          <div className="ag-slot" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              {phase === "ask" && <motion.div key={`ask-${pick}`} className={task.answer ? "ag-ask end" : "ag-ask"} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.25 }}>
                {task.answer ?? <><b>Approval required</b><p>The assistant wants to add a note to 10 people. Nothing changes until you say so.</p><div><button className="ok" onClick={() => setPhase("approved")}>Approve</button><button onClick={() => setPhase("denied")}>Deny</button></div></>}
              </motion.div>}
              {(phase === "approved" || phase === "denied") && <motion.div key="end" className="ag-ask end" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : 0.25 }}>
                <b>{phase === "approved" ? "Done. 10 notes added." : "Stopped. Nothing was changed."}</b><p>{phase === "approved" ? "38 people went quiet this month. Your ten best now have a follow-up note." : "38 people went quiet this month. The list is still here if you want it."}</p>
                <div><button onClick={() => choose(0)}>Run it again</button></div>
              </motion.div>}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
