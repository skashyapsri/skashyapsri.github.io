import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import books from "../data/books.json";

type Book = (typeof books)[number];
const has = (g: string) => (b: Book) => (b.g as string[]).includes(g);
const VIEWS: [string, (b: Book) => boolean][] = [
  ["All", () => true], ["Five stars", (b) => b.r === 5], ["Read", (b) => b.s === "read"], ["Reading now", (b) => b.s === "currently-reading"], ["Up next", (b) => b.s === "to-read"],
  ["Self-help", has("self-help")], ["Business", has("business")], ["Investment", has("investment")], ["Biography", has("biography")],
];
const rated = books.filter((b) => b.r > 0);
const STATS = [[books.length, "books on the shelf"], [books.filter((b) => b.s === "read").length, "read so far"], [books.filter((b) => b.r === 5).length, "rated five stars"], [(rated.reduce((a, b) => a + b.r, 0) / rated.length).toFixed(1), "average rating"]];
const PAGE = 18;

function Cover({ b }: { b: Book }) {
  const [bad, setBad] = useState(!b.c);
  return bad ? <span className="no-cover"><b>{b.t}</b><span>{b.a}</span></span>
    : <img src={`https://covers.openlibrary.org/b/${b.c}-L.jpg`} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={() => setBad(true)} onLoad={(e) => e.currentTarget.naturalWidth < 20 && setBad(true)} />;
}

export default function Shelf() {
  const [view, setView] = useState(0), [all, setAll] = useState(false), reduce = useReducedMotion();
  const list = books.filter(VIEWS[view][1]), shown = all ? list : list.slice(0, PAGE);
  return (
    <div className="shelf">
      <ul className="tiles">{STATS.map(([n, l]) => <li key={l}><b>{n}</b><span>{l}</span></li>)}</ul>
      <div className="filters" role="group" aria-label="Filter books">{VIEWS.map(([n, f], i) => <button key={n} aria-pressed={view === i} onClick={() => { setView(i); setAll(false); }} data-ev="book_filter">{n} <span>{books.filter(f).length}</span></button>)}</div>
      <ul className="covers"><AnimatePresence mode="popLayout" initial={false}>{shown.map((b, i) => (
        <motion.li key={b.t + b.a} layout={!reduce} initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.35, delay: reduce ? 0 : (i % PAGE) * 0.018 }}>
          <div className="cover"><Cover b={b} />{b.r > 0 && <span className="stars" aria-label={`Rated ${b.r} of 5`}>{b.r}/5</span>}</div>
          <b>{b.t}</b><span>{b.a}</span>
        </motion.li>))}</AnimatePresence></ul>
      {list.length > PAGE && <button className="btn line" onClick={() => setAll(!all)}>{all ? "Show fewer" : `Show all ${list.length} books`}</button>}
      <p className="cap">Covers from <a href="https://openlibrary.org" target="_blank" rel="noopener">Open Library</a>.</p>
    </div>
  );
}
