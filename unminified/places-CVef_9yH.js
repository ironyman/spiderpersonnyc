import { t as e } from "./rolldown-runtime-7wO0g93q.js";
import {
  X as t,
  Z as n,
  at as r,
  ct as i,
  et as a,
  nt as o,
  rt as s,
  st as c,
  tt as l,
} from "./places-DvkThrSN.js";
function u(e, n, r, i, s, c, l, u = {}) {
  let d = s / c,
    f = y
      .map((e) => ({ a: e, off: Math.abs(Math.log(e.aspect / d)) }))
      .sort((e, t) => e.off - t.off)
      .filter((e, t) => t < 3 || e.off < 0.5),
    p = f[Math.floor(l * f.length) % f.length].a,
    m = u.wear ?? 0.52 + 0.26 * ((l * 53.3) % 1),
    h = Math.min(s, c * p.aspect * 1.25),
    g = Math.min(c, (s / p.aspect) * 1.25),
    _ = { wear: m, gloss: -0.6 };
  p.ground &&
    t(e, n, r, h, g, p.ground, i + 0.004, { wear: Math.min(0.95, m + 0.08), gloss: -0.6 });
  let v = p.rows.reduce((e, t) => e + t[2], 0),
    b = r + g * 0.46,
    x = b;
  for (let [t, r, o, s] of p.rows) {
    let c = ((g * 0.92) / v) * o;
    (a(e, t, n, x - c / 2, i + 0.007, h * 0.88, c * (r.startsWith(`script`) ? 0.62 : 0.76), {
      ..._,
      letters: r,
      ink: s ? (p.second ?? p.ink) : p.ink,
    }),
      (x -= c));
  }
  if (p.ground && e.lod < 2)
    for (let a of [1, -1])
      t(e, n, r + a * g * 0.475, h * 0.95, g * 0.008, p.ink, i + 0.0065, { wear: m, gloss: -0.6 });
  p.mark &&
    o(e, p.mark, n + h * 0.36, b - g * 0.06, i + 0.007, g * 0.09, g * 0.09, { ..._, ink: p.ink });
}
function d(e, t, n, r, a, o, c, l = {}) {
  let u =
      typeof c == `string`
        ? `mural.` + c.replace(/^mural\./, ``)
        : b[Math.floor(c * b.length) % b.length],
    d = i(u);
  if (!d) return;
  let f = Math.min(o, a / d.aspect);
  s(e, u, t, n, r + 0.005, f * d.aspect, f, { wear: l.wear ?? 0.38, gloss: -0.5 });
}
function f(e, t, n, r, i, a, o) {
  let c = e.random;
  if (e.lod === 2 || o <= 0) return;
  if (i > 1.1 && r > 2 && c.chance(o * 0.6)) {
    let o = Math.min(i * 0.86, c.between(1, 1.7)),
      l = Math.min(r * 0.96, o * 1.78);
    s(
      e,
      c.choose(x),
      t + l / 2 + c() * (r - l),
      n + o / 2 + c() * Math.max(0, Math.min(0.5, i - o)),
      a + 0.004,
      l,
      l / 1.78,
      { wear: 0.3, gloss: 0 },
    );
  }
  let l = Math.min(9, Math.round(r * o * 1.1 * (0.5 + c())));
  for (let o = 0; o < l; o++) {
    let l = c.between(0.35, 1.05),
      u = l / 2;
    l > r ||
      u > i ||
      s(
        e,
        c.choose(S),
        t + l / 2 + c() * (r - l),
        n + u / 2 + c() * Math.max(0, Math.min(1.5, i - u)),
        a + 0.005 + o * 4e-4,
        l,
        u,
        { wear: 0.3 },
      );
  }
}
function p(e, t, n, r, i, a) {
  if (e.lod === 2) return;
  let o = e.random,
    c = Math.min(1.02, i * 0.96),
    l = c * 0.68,
    u = Math.max(1, Math.floor(i / c)),
    d = Math.floor(r / l),
    f = t + (r - d * l) / 2,
    p = o.choose(C),
    m = 0;
  for (let t = 0; t < d; t++) {
    m-- <= 0 && ((p = o.choose(C)), (m = 1 + o.whole(4)));
    for (let r = 0; r < u; r++)
      o.chance(0.06) ||
        s(
          e,
          p,
          f + (t + 0.5) * l + o.between(-0.012, 0.012),
          n + (r + 0.5) * c + o.between(-0.015, 0.015),
          a + 0.004 + (t % 2) * 6e-4,
          l * 0.995,
          c * 0.995,
          { wear: o.between(0.3, 0.62), gloss: -0.3 },
        );
  }
}
var m, h, g, _, v, y, b, x, S, C;
function w() {
  return (w = e(() => {
    (n(),
      c(),
      l(),
      (m = [226, 220, 204]),
      (h = [34, 32, 34]),
      (g = [206, 158, 62]),
      (_ = [140, 44, 34]),
      (v = [34, 56, 92]),
      (y = [
        {
          ground: h,
          ink: m,
          second: g,
          aspect: 1.5,
          rows: [
            [`HARROW & VANE`, `ghost`, 1.2],
            [`Fine Boots`, `script.bold`, 1.1, !0],
            [`WHOLESALE & RETAIL`, `slab.caps`, 0.5],
          ],
        },
        {
          ground: v,
          ink: m,
          second: g,
          aspect: 1.3,
          rows: [
            [`DRINK`, `slab.caps`, 0.6],
            [`Tolliver's`, `script.bold`, 1.4, !0],
            [`CELERY TONIC`, `ghost`, 1],
            [`FOR NERVES`, `slab.caps`, 0.5],
          ],
        },
        {
          ground: null,
          ink: m,
          aspect: 2.6,
          rows: [
            [`L. MANDELBAUM & SONS`, `ghost`, 1],
            [`CLOAKS \u00b7 SUITS \u00b7 SKIRTS`, `serif.spaced`, 0.6],
          ],
        },
        {
          ground: _,
          ink: m,
          aspect: 0.8,
          rows: [
            [`USE`, `slab.caps`, 0.5],
            [`GOLDEN`, `ghost`, 1],
            [`PIKE`, `ghost`, 1.2],
            [`FLOUR`, `ghost`, 1],
            [`RISES EARLY`, `slab.caps`, 0.42],
          ],
          mark: `crown.0`,
        },
        {
          ground: null,
          ink: m,
          second: m,
          aspect: 0.7,
          rows: [
            [`PIANOS`, `ghost`, 1],
            [`ORGANS`, `ghost`, 1],
            [`RENTED`, `slab.caps`, 0.7],
            [`TUNED`, `slab.caps`, 0.7],
            [`FORGIVEN`, `slab.caps`, 0.7],
          ],
        },
        {
          ground: [36, 74, 58],
          ink: m,
          second: g,
          aspect: 1.6,
          rows: [
            [`O'DOWD'S`, `slab.fat`, 1.1],
            [`Stables & Livery`, `serif.old`, 0.8, !0],
            [`HORSES BY THE DAY`, `ghost`, 0.55],
          ],
        },
        {
          ground: h,
          ink: g,
          second: m,
          aspect: 1.1,
          rows: [
            [`5\u00a2`, `slab.fat`, 1.6],
            [`LITTLE ADMIRAL`, `ghost`, 0.8, !0],
            [`CIGARS`, `ghost`, 1],
          ],
        },
        {
          ground: null,
          ink: h,
          aspect: 2,
          rows: [
            [`FURNITURE`, `slab.fat`, 1],
            [`STORED \u00b7 MOVED \u00b7 SHIPPED`, `ghost`, 0.55],
            [`FIREPROOF, MOSTLY`, `slab.caps`, 0.4],
          ],
        },
        {
          ground: m,
          ink: v,
          second: _,
          aspect: 1.2,
          rows: [
            [`Mother Keane's`, `script.bold`, 1, !0],
            [`SOAP`, `ghost`, 1.8],
            [`IT FLOATS, BARELY`, `slab.caps`, 0.4],
          ],
        },
        {
          ground: null,
          ink: m,
          aspect: 3.6,
          rows: [
            [`HOTEL BARDWELL ANNEX`, `ghost`, 1],
            [`ROOMS 50\u00a2 AND UP`, `slab.caps`, 0.55],
          ],
        },
        {
          ground: g,
          ink: h,
          second: _,
          aspect: 0.9,
          rows: [
            [`BUTTONS`, `ghost`, 1],
            [`BUCKLES`, `ghost`, 1],
            [`& BONE`, `script.bold`, 0.9, !0],
            [`STEIN \u00b7 PIKE \u00b7 CO.`, `slab.caps`, 0.45],
            [`4TH FLOOR`, `slab.caps`, 0.45],
          ],
        },
        {
          ground: null,
          ink: m,
          second: g,
          aspect: 1.4,
          rows: [
            [`NEVERFALL`, `slab.fat`, 1],
            [`SUSPENDERS`, `ghost`, 1, !0],
            [`SHELVE THE LOT`, `serif.slant`, 0.6],
          ],
        },
        {
          ground: h,
          ink: m,
          aspect: 0.5,
          rows: [
            [`PAPER`, `ghost`, 1],
            [`TWINE`, `ghost`, 1],
            [`BAGS`, `ghost`, 1],
            [`BOXES`, `ghost`, 1],
            [`LABELS`, `ghost`, 1],
            [`EST.`, `slab.caps`, 0.5],
            [`1887`, `slab.fat`, 0.9],
          ],
        },
      ]),
      (b = r.filter((e) => e.startsWith(`mural.`))),
      (x = r.filter((e) => e.startsWith(`throw.`))),
      (S = r.filter((e) => e.startsWith(`tag.`))),
      (C = r.filter((e) => e.startsWith(`poster.`))));
  }))();
}
export { f as a, d as i, u as n, w as r, p as t };
