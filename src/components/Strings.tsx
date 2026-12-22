import { useEffect, useRef } from "react";

// Seven instruments on the seven notes of the scale, Sa to Ni.
const STRINGS = [
  { name: "Piano", hz: 261.63, damp: 0.996 },
  { name: "Mridangam", hz: 294.33, damp: 0.972 },
  { name: "Sitar", hz: 327.03, damp: 0.9985 },
  { name: "Guitar", hz: 348.83, damp: 0.997 },
  { name: "Djembe", hz: 392.44, damp: 0.965 },
  { name: "Ukulele", hz: 436.05, damp: 0.993 },
  { name: "Handpan", hz: 490.55, damp: 0.999 },
];

/** Karplus-Strong pluck: a burst of noise circulating through a damped delay line. */
function pluck(ctx: AudioContext, hz: number, damp: number) {
  const rate = ctx.sampleRate, len = Math.floor(rate * 2.2), period = Math.round(rate / hz);
  const buf = ctx.createBuffer(1, len, rate), out = buf.getChannelData(0);
  for (let i = 0; i < period; i++) out[i] = Math.random() * 2 - 1;
  for (let i = period; i < len; i++) out[i] = damp * 0.5 * (out[i - period] + out[Math.max(i - period - 1, 0)]);
  const src = ctx.createBufferSource(), gain = ctx.createGain();
  src.buffer = buf;
  gain.gain.setValueAtTime(0.28, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 2.1);
  src.connect(gain).connect(ctx.destination);
  src.start();
}

export default function Strings() {
  const paths = useRef<(SVGPathElement | null)[]>([]);
  const rafs = useRef<number[]>([]);
  const audio = useRef<AudioContext | null>(null);
  useEffect(() => () => { rafs.current.forEach(cancelAnimationFrame); audio.current?.close(); }, []);

  const swing = (i: number) => {
    const el = paths.current[i];
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    cancelAnimationFrame(rafs.current[i]);
    const t0 = performance.now();
    const step = (now: number) => {
      const s = (now - t0) / 1000, y = 26 + 30 * Math.exp(-2.6 * s) * Math.cos(s * (46 + i * 7));
      el.setAttribute("d", `M0 26Q300 ${s > 2.2 ? 26 : y.toFixed(1)} 600 26`);
      if (s <= 2.2) rafs.current[i] = requestAnimationFrame(step);
    };
    rafs.current[i] = requestAnimationFrame(step);
  };
  const play = (i: number) => {
    audio.current ??= new AudioContext();
    void audio.current.resume();
    pluck(audio.current, STRINGS[i].hz, STRINGS[i].damp);
    swing(i);
  };

  return (
    <ul className="strings">
      {STRINGS.map((s, i) => (
        <li key={s.name}>
          <button onClick={() => play(i)} onPointerEnter={(e) => e.pointerType === "mouse" && swing(i)}>
            <span>{s.name}</span>
            <svg viewBox="0 0 600 52" preserveAspectRatio="none" aria-hidden="true">
              <path ref={(el) => { paths.current[i] = el; }} d="M0 26Q300 26 600 26" fill="none" stroke="var(--acc)" strokeWidth={4.6 - i * 0.5} vectorEffect="non-scaling-stroke" />
            </svg>
          </button>
        </li>
      ))}
    </ul>
  );
}
