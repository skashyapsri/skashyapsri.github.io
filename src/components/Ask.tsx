import { useMemo, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

export type Doc = { title: string; kind: string; text: string[]; href: string };
const TRY = ["AI agents", "Leading a team", "Payments and finance", "AWS", "Healthcare", "Satellites", "Startups founded"];
const SAME: Record<string, string[]> = {
  agent: ["assistant", "approval", "mastra", "rag"], lead: ["led", "team", "head", "cto", "director"], team: ["led", "engineer", "developer"], finance: ["credit", "bank", "payment", "invest", "fund", "insurance"], fintech: ["credit", "bank", "payment", "invest"], payment: ["bank", "razorpay", "billing", "credit"],
  health: ["medical", "autism", "vaccine", "melanoma"], healthcare: ["health", "medical", "autism", "vaccine", "melanoma"], satellite: ["isro", "orbit", "mission", "istrac"], space: ["isro", "satellite", "nasa", "cosmic"], startup: ["founder", "founded", "co-founder", "funding"], found: ["founder", "co-founder"],
  cloud: ["aws", "lambda", "serverless", "google"], aws: ["lambda", "cloudformation", "serverless", "cognito"], teach: ["workshop", "student", "training", "mentor"], mobile: ["app", "phone", "react native"], llm: ["gpt-3", "llama", "rag", "assistant"], chatbot: ["assistant", "agent"], ml: ["machine", "learning", "model"], ai: ["machine", "gpt-3", "llama", "assistant", "model"],
};
const STOP = new Set("a an and are as at be been by can did do does for from has have he his how i in is it me my of on or that the their them they this to was what when where which who with work worked you your srikrishna experience any built build".split(" "));
const stem = (w: string) => (w.length > 4 ? w.replace(/(ings?|ed|es|s)$/, "") : w.length > 3 ? w.replace(/s$/, "") : w);
const words = (s: string) => s.toLowerCase().match(/[a-z0-9][a-z0-9+.#-]*[a-z0-9+#]|[a-z0-9]/g) ?? [];

/** BM25 over the site's own text, with a short list of related words for each query term. */
export default function Ask({ docs }: { docs: Doc[] }) {
  const [q, setQ] = useState(TRY[0]);
  const reduce = useReducedMotion();
  const index = useMemo(() => {
    const rows = docs.map((d) => { const t = words([d.title, d.title, d.kind, ...d.text].join(" ")).map(stem), tf = new Map<string, number>(); t.forEach((w) => tf.set(w, (tf.get(w) ?? 0) + 1)); return { d, tf, n: t.length }; });
    const df = new Map<string, number>();
    rows.forEach((r) => r.tf.forEach((_, w) => df.set(w, (df.get(w) ?? 0) + 1)));
    return { rows, df, avg: rows.reduce((a, r) => a + r.n, 0) / rows.length };
  }, [docs]);

  const { terms, hits } = useMemo(() => {
    const terms = new Map<string, number>();
    for (const w of words(q)) { if (STOP.has(w)) continue; terms.set(stem(w), 1); for (const s of SAME[w] ?? SAME[stem(w)] ?? []) if (!terms.has(stem(s))) terms.set(stem(s), 0.45); }
    const hits = index.rows.map((r) => {
      let s = 0;
      terms.forEach((weight, w) => { const f = r.tf.get(w); if (f) { const n = index.df.get(w)!; s += weight * Math.log(1 + (index.rows.length - n + 0.5) / (n + 0.5)) * ((f * 2.2) / (f + 1.2 * (0.35 + (0.65 * r.n) / index.avg))); } });
      return { d: r.d, s };
    }).filter((h) => h.s > 0.4).sort((a, b) => b.s - a.s).slice(0, 3);
    return { terms, hits };
  }, [q, index]);

  const mark = (s: string): ReactNode[] => s.split(/([A-Za-z0-9][A-Za-z0-9+.#-]*)/).map((p, i) => (i % 2 && terms.has(stem(p.toLowerCase().replace(/[.]$/, ""))) ? <mark key={i}>{p}</mark> : p));
  const best = (d: Doc) => { const score = (s: string) => words(s).reduce((a, w) => a + (terms.get(stem(w)) ?? 0), 0); return [...d.text].map((s, i) => ({ s, i, v: score(s) })).sort((a, b) => b.v - a.v || a.i - b.i).slice(0, 2).sort((a, b) => a.i - b.i); };

  return (
    <div className="askme">
      <form onSubmit={(e) => e.preventDefault()} role="search">
        <label htmlFor="ask-q">What do you need built?</label>
        <input id="ask-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try: payments, forecasting, mobile apps" autoComplete="off" />
        <div className="ask-try">{TRY.map((t) => <button type="button" key={t} aria-pressed={q === t} onClick={() => setQ(t)} data-ev="ask_suggestion">{t}</button>)}</div>
        <p className="ask-how">Searched {docs.length} entries for {terms.size} related words, kept the best {hits.length}.</p>
        <p className="ask-note">This is the search half of a RAG system, running in your browser. No language model writes the answers, so nothing here is made up.</p>
      </form>
      <ol aria-live="polite">
        {hits.map((h, i) => (
          <motion.li key={q + h.d.title} initial={reduce ? false : { opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35, delay: i * 0.08 }}>
            <span className="ask-bar" aria-hidden="true"><motion.i initial={reduce ? false : { scaleX: 0 }} animate={{ scaleX: h.s / hits[0].s }} transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }} /></span>
            <h3><a href={h.d.href}>{h.d.title}</a></h3><p className="meta">{h.d.kind}</p>
            {best(h.d).map((b) => <p key={b.i}>{mark(b.s)}</p>)}
          </motion.li>
        ))}
        {!hits.length && <li><h3>Nothing here matches that</h3><p>Try another word, or <a href="#contact">ask me directly</a>.</p></li>}
      </ol>
    </div>
  );
}
