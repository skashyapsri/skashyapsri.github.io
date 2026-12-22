// A small neural network, 2 inputs, two hidden layers and 1 output, trained with Adam. No libraries.
export const HIDDEN = 6;
export type Point = { x: number; y: number; gold: 0 | 1; mine?: boolean };
export type Net = { w: Float64Array; b: Float64Array; mw: Float64Array; vw: Float64Array; mb: Float64Array; vb: Float64Array; t: number };
const H = HIDDEN, A = 2 * H, B = A + H * H, NW = B + H, NB = 2 * H + 1;
const h1 = new Float64Array(H), h2 = new Float64Array(H), d1 = new Float64Array(H), d2 = new Float64Array(H), gw = new Float64Array(NW), gb = new Float64Array(NB);

export function createNet(): Net {
  const f = (n: number) => new Float64Array(n), w = f(NW), b = f(NB);
  for (let i = 0; i < NW; i++) w[i] = (Math.random() * 2 - 1) * (i < A ? 1.6 : 0.9);
  for (let i = 0; i < NB; i++) b[i] = Math.random() * 0.8 - 0.4;
  return { w, b, mw: f(NW), vw: f(NW), mb: f(NB), vb: f(NB), t: 0 };
}

/** The raw score: above zero is inside the shape, below zero is outside. */
export function score({ w, b }: Net, x: number, y: number): number {
  for (let i = 0; i < H; i++) h1[i] = Math.tanh(w[i * 2] * x + w[i * 2 + 1] * y + b[i]);
  let o = b[2 * H];
  for (let j = 0; j < H; j++) {
    let s = b[H + j];
    for (let i = 0; i < H; i++) s += w[A + j * H + i] * h1[i];
    h2[j] = Math.tanh(s);
    o += w[B + j] * h2[j];
  }
  return o;
}
export const predict = (net: Net, x: number, y: number) => 1 / (1 + Math.exp(-score(net, x, y)));

/** One full pass over the points. Returns the average cross-entropy before the update. */
export function trainStep(net: Net, pts: Point[], rate = 0.025): number {
  gw.fill(0); gb.fill(0);
  const { w } = net, n = pts.length;
  let loss = 0;
  for (const { x, y, gold } of pts) {
    const p = predict(net, x, y), e = (p - gold) / n;
    loss -= Math.log(Math.max(gold ? p : 1 - p, 1e-9)) / n;
    gb[2 * H] += e;
    for (let j = 0; j < H; j++) { gw[B + j] += e * h2[j]; d2[j] = e * w[B + j] * (1 - h2[j] * h2[j]); gb[H + j] += d2[j]; }
    for (let i = 0; i < H; i++) {
      let s = 0;
      for (let j = 0; j < H; j++) { gw[A + j * H + i] += d2[j] * h1[i]; s += d2[j] * w[A + j * H + i]; }
      d1[i] = s * (1 - h1[i] * h1[i]);
      gw[i * 2] += d1[i] * x; gw[i * 2 + 1] += d1[i] * y; gb[i] += d1[i];
    }
  }
  net.t++;
  const c1 = 1 - 0.9 ** net.t, c2 = 1 - 0.999 ** net.t;
  const adam = (p: Float64Array, g: Float64Array, m: Float64Array, v: Float64Array) => {
    for (let i = 0; i < p.length; i++) { m[i] = 0.9 * m[i] + 0.1 * g[i]; v[i] = 0.999 * v[i] + 0.001 * g[i] * g[i]; p[i] -= (rate * (m[i] / c1)) / (Math.sqrt(v[i] / c2) + 1e-8); }
  };
  adam(w, gw, net.mw, net.vw); adam(net.b, gb, net.mb, net.vb);
  return loss;
}
