import { useState, type ReactNode } from "react";

// A working miniature of three CredMatrix screens. The companies and figures are invented.
const TABS = ["Credit report", "Background check", "Portfolio"] as const;

const Dot = ({ tone }: { tone: "ok" | "warn" | "bad" | "off" }) => <i className={`dot ${tone}`} aria-hidden="true" />;
const Fact = ({ label, children }: { label: string; children: ReactNode }) => <div className="ca-fact"><span>{label}</span><b>{children}</b></div>;

const CHECKS = [
  { name: "MCA filings", tone: "ok", word: "Up to date", why: "Annual accounts and annual return are both filed for the latest year." },
  { name: "Bureau defaults", tone: "ok", word: "None", why: "No default is recorded against the company." },
  { name: "Severe cases", tone: "ok", word: "None", why: "No insolvency or criminal case names the company." },
  { name: "Pending cases", tone: "warn", word: "2 open", why: "Two commercial suits are pending in the Pune district court." },
  { name: "GST filing delay", tone: "ok", word: "On time", why: "All 12 monthly returns were filed by the due date." },
  { name: "EPF payment delay", tone: "warn", word: "1 late", why: "One monthly payment in the last 12 was made 6 days late." },
] as const;
const REVENUE = [["FY22", 41.2], ["FY23", 48.9], ["FY24", 55.6], ["FY25", 63.1], ["FY26", 74.8]] as const;

function Report() {
  const [pick, setPick] = useState(3);
  const c = 2 * Math.PI * 52;
  return (
    <>
      <div className="ca-banner">
        <div><h4>Example Valves Private Limited</h4><p>Company · Manufacturing · Pune</p></div>
        <span>Version 3 · pulled 18 Dec 2026</span>
      </div>
      <div className="ca-row three">
        <div className="ca-card ca-ring">
          <svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" stroke="#E1E1E1" /><circle cx="60" cy="60" r="52" stroke="#16a34a" strokeDasharray={c} strokeDashoffset={c * 0.24} strokeLinecap="round" transform="rotate(-90 60 60)" /><text x="60" y="69" textAnchor="middle">76</text></svg>
          <Fact label="Risk verdict">CM3</Fact>
        </div>
        <div className="ca-card"><Fact label="Recommended limit">₹2.40 Cr</Fact><small>Based on latest financials</small></div>
        <div className="ca-card"><Fact label="Outlook"><em className="up">Improving</em></Fact><small>Fundamentals trending up</small></div>
      </div>
      <div className="ca-row wide">
        <div className="ca-card">
          <h5>Key indicators</h5>
          <div className="ca-chips">{CHECKS.map((k, i) => <button key={k.name} aria-pressed={pick === i} onClick={() => setPick(i)}><Dot tone={k.tone} />{k.name}<b>{k.word}</b></button>)}</div>
          <p className="ca-why" aria-live="polite">{CHECKS[pick].why}</p>
        </div>
        <div className="ca-card">
          <h5>Revenue, ₹ crore</h5>
          <div className="ca-bars">{REVENUE.map(([y, r]) => <div key={y}><span>{r}</span><i style={{ height: `${r}%` }} /><small>{y}</small></div>)}</div>
        </div>
      </div>
    </>
  );
}

const FINDINGS = [
  { title: "Two commercial suits pending over unpaid supplier invoices", src: "District court record", match: "Same identifier on the page", state: "Included" },
  { title: "Won a three-year supply contract with a state water board", src: "Tender award notice", match: "Same name and place on the page", state: "Included" },
  { title: "New managing director appointed in June 2026", src: "MCA registry", match: "Same identifier on the page", state: "Included" },
  { title: "Penalty order against a similarly named trader in Surat", src: "Regulator order", match: "A different business with a similar name", state: "Left out" },
];

function Background() {
  const [open, setOpen] = useState(0);
  const f = FINDINGS[open];
  return (
    <>
      <div className="ca-banner"><div><h4>Background check</h4><p>What public records and the internet say, with a link to every source.</p></div><span>Report ready</span></div>
      <ol className="ca-steps">{["Searching public sources", "Reading pages", "Checking each finding is about this business", "Writing the report"].map((s) => <li key={s}><Dot tone="ok" />{s}</li>)}</ol>
      <div className="ca-row wide">
        <div className="ca-card ca-list">{FINDINGS.map((x, i) => <button key={x.title} aria-pressed={open === i} onClick={() => setOpen(i)}><b>{x.title}</b><span><Dot tone={x.state === "Included" ? "ok" : "off"} />{x.state} · {x.src}</span></button>)}</div>
        <div className="ca-card" aria-live="polite"><h5>Finding</h5><p className="ca-find">{f.title}</p><dl><dt>Source</dt><dd>{f.src}</dd><dt>{f.state === "Included" ? "How we know it is about this business" : "Why it was left out"}</dt><dd>{f.match}</dd></dl></div>
      </div>
    </>
  );
}

const BOOK = [
  ["Example Valves Pvt Ltd", 76, "CM3", "2.40", "Regular", "ok"], ["Sample Agro Foods LLP", 63, "CM4", "1.10", "Regular", "ok"], ["Demo Steel Traders", 48, "CM6", "0.35", "Irregular", "warn"],
  ["Placeholder Infra Pvt Ltd", 82, "CM2", "5.75", "Regular", "ok"], ["Specimen Textiles Pvt Ltd", 27, "CM8", null, "High irregularity", "bad"],
] as const;
const GRADE: Record<string, string> = { CM2: "#0c7a3a", CM3: "#2f7d2b", CM4: "#8a6200", CM6: "#a85300", CM8: "#c22a17" };

function Portfolio() {
  const [desc, setDesc] = useState(true);
  const rows = [...BOOK].sort((a, b) => (desc ? b[1] - a[1] : a[1] - b[1]));
  return (
    <>
      <div className="ca-banner"><div><h4>Portfolio</h4><p>Every company you give credit to, in one list.</p></div><span>5 companies</span></div>
      <div className="ca-card ca-table"><table>
        <thead><tr><th>Company</th><th><button onClick={() => setDesc(!desc)}>Score {desc ? "↓" : "↑"}</button></th><th>Rating</th><th>Limit</th><th className="hide-s">Compliance</th></tr></thead>
        <tbody>{rows.map(([n, s, g, l, c, t]) => <tr key={n}><td>{n}</td><td><span className="ca-meter"><i style={{ width: `${s}%`, background: GRADE[g] }} /></span>{s}</td><td><b style={{ color: GRADE[g] }}>{g}</b></td><td>{l ? `₹${l} Cr` : "Not advised"}</td><td className="hide-s"><Dot tone={t} />{c}</td></tr>)}</tbody>
      </table></div>
    </>
  );
}

export default function CreditApp({ logo }: { logo: string }) {
  const [tab, setTab] = useState(0);
  return (
    <div className="app credit">
      <div className="ca-top"><img src={logo} alt="CredMatrix" width="125" height="32" />
        <div className="ca-tabs" role="group" aria-label="CredMatrix screens">{TABS.map((t, i) => <button key={t} aria-pressed={tab === i} onClick={() => setTab(i)}>{t}</button>)}</div>
      </div>
      <div className="ca-body">{tab === 0 ? <Report /> : tab === 1 ? <Background /> : <Portfolio />}</div>
    </div>
  );
}
