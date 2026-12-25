import { n as e, t } from "./rolldown-runtime-7wO0g93q.js";
import { A as n, T as r } from "./places-BT_HeIBS.js";
import { i, n as a, r as o, s, t as c } from "./places-DOSoHGu0.js";
import { bt as l, xt as u } from "./places-CnBW9m4_.js";
import { r as d, t as f } from "./places-CMPmu29T.js";
import { a as p, n as m, t as h } from "./places-CVef_9yH.js";
import { v as g, y as _ } from "./places-B36mBf37.js";
import { n as v, r as y, t as b } from "./places-CDW-enjI.js";
function x(e, t, n = `near`) {
  let r = t.tint ?? [255, 255, 255];
  return e
    .pen(`solid`, { shadow: n })
    .surface(t.surface ?? `iron.painted`, t.wear ?? 0.35, t.gloss ?? 0)
    .tint(r[0], r[1], r[2])
    .shade(1)
    .data(0, 0, 0, 0.4);
}
function S(e, t, n, r, i) {
  let a = r[0] - t[0],
    o = r[1] - t[1],
    s = r[2] - t[2],
    c = i[0] - n[0],
    l = i[1] - n[1],
    u = i[2] - n[2],
    d = o * u - s * l,
    f = s * c - a * u,
    p = a * l - o * c,
    m = Math.hypot(d, f, p);
  if (m < 1e-9) return;
  ((d /= m), (f /= m), (p /= m));
  let h = Math.abs(f) > 0.85,
    g = Math.abs(d) > Math.abs(p),
    _ = (t) =>
      e.vertex(
        t[0],
        t[1],
        t[2],
        d,
        f,
        p,
        h ? t[0] : g ? -t[2] * Math.sign(d) : t[0],
        h ? -t[2] : t[1],
      );
  e.quad(_(t), _(n), _(r), _(i));
}
function ee(e, t, n, r) {
  let i = n[0] - t[0],
    a = n[1] - t[1],
    o = n[2] - t[2],
    s = r[0] - t[0],
    c = r[1] - t[1],
    l = r[2] - t[2],
    u = a * l - o * c,
    d = o * s - i * l,
    f = i * c - a * s,
    p = Math.hypot(u, d, f) || 1,
    m = (t) => e.vertex(t[0], t[1], t[2], u / p, d / p, f / p, t[0], t[1]);
  e.triangle(m(t), m(n), m(r));
}
function C(e, t, n, r, i, a) {
  n - t > 0.001 && i - r > 0.001 && S(e, [t, r, a], [n, r, a], [n, i, a], [t, i, a]);
}
function w(e, t, n, r, i, a, o, s = {}) {
  (C(e, t, n, r, i, o),
    s.over !== !1 && S(e, [t, i, o], [n, i, o], [n, i, a], [t, i, a]),
    s.left !== !1 && S(e, [t, r, a], [t, r, o], [t, i, o], [t, i, a]),
    s.right !== !1 && S(e, [n, r, o], [n, r, a], [n, i, a], [n, i, o]),
    s.under !== !1 &&
      (e.shade(0.65), S(e, [t, r, a], [n, r, a], [n, r, o], [t, r, o]), e.shade(1)));
}
function te(e, t, n, r, i, a, o = `plain`, s = 0, c = r > 8.6) {
  let l = x(e, t, `near`),
    u = i - r;
  if (e.lod > 0) {
    e.lod === 1 && w(l, n - a * 0.95, n + a * 0.95, r, i, s, s + a, { under: !1, over: !1 });
    return;
  }
  let d = o === `corinthian` || o === `fluted` ? a * 2.5 : a * 1.1,
    f = a * 0.9,
    p = a < 0.1 ? 4 : c ? 5 : o === `fluted` ? 10 : 6;
  w(l, n - a * 1.35, n + a * 1.35, r, r + f * 0.55, s, s + a * 1.35, { under: !1 });
  let m = (e, t, r, i, a = 1, o = 1, c = 0) => {
    let u = (t - i) / Math.max(0.001, r - e),
      d = 1 / Math.hypot(1, u),
      f = 0,
      m = 0;
    for (let h = 0; h <= p; h++) {
      let g = -Math.PI / 2 + (Math.PI * h) / p,
        _ = Math.sin(g),
        v = Math.cos(g),
        y = c && h % 2 ? 1 - c : 1;
      l.shade(a * (y < 1 ? 0.72 : 1));
      let b = l.vertex(n + _ * t * y, e, s + v * t * y, _ * d, u * d, v * d, g * t, e);
      l.shade(o * (y < 1 ? 0.72 : 1));
      let x = l.vertex(n + _ * i * y, r, s + v * i * y, _ * d, u * d, v * d, g * t, r);
      (h && l.quad(f, b, x, m), (f = b), (m = x));
    }
    l.shade(1);
  };
  if (
    (!c && a > 0.1 && m(r + f * 0.55, a * 1.28, r + f, a * 1.02),
    m(r + f * (c || a <= 0.1 ? 0.55 : 1), a, i - d, a * 0.86, 1, 1, o === `fluted` && !c ? 0.1 : 0),
    o === `corinthian` || o === `fluted`)
  ) {
    c
      ? m(i - d, a * 0.95, i - d * 0.14, a * 1.36, 0.8, 0.7)
      : (m(i - d, a * 1.02, i - d * 0.93, a * 1.02),
        m(i - d * 0.93, a * 0.86, i - d * 0.14, a * 1.3, 0.6, 0.7));
    for (let [e, t, r, o] of [
      [0, i - d * 0.93, d * 0.42, 5],
      [1, i - d * 0.62, d * 0.46, 4],
    ])
      for (let i = 0; i < (c ? 0 : o); i++) {
        let c = -Math.PI / 2 + (Math.PI * (i + 0.5)) / o,
          u = 0.3,
          d = Math.sin(c - u),
          f = Math.cos(c - u),
          p = Math.sin(c + u),
          m = Math.cos(c + u),
          h = Math.sin(c),
          g = Math.cos(c),
          _ = a * (0.92 + e * 0.04),
          v = a * (1.2 + e * 0.22);
        (l.shade(0.95),
          S(
            l,
            [n + d * _, t, s + f * _],
            [n + p * _, t, s + m * _],
            [n + p * v * 0.98, t + r, s + m * v * 0.98],
            [n + d * v * 0.98, t + r, s + f * v * 0.98],
          ),
          l.shade(0.55),
          ee(
            l,
            [n + d * v * 0.98, t + r, s + f * v * 0.98],
            [n + p * v * 0.98, t + r, s + m * v * 0.98],
            [n + h * v * 1.16, t + r * 0.8, s + g * v * 1.16],
          ),
          l.shade(1));
      }
  } else m(i - d, a * 0.86, i - d * 0.45, a * 1.2, 0.9, 0.8);
  (w(
    l,
    n - a * 1.42,
    n + a * 1.42,
    i - d * 0.14 - (o === `corinthian` || o === `fluted` ? 0 : d * 0.31),
    i,
    s,
    s + a * 1.42,
  ),
    o === `grec` &&
      w(l, n - a * 0.3, n + a * 0.3, r + u * 0.62, i - d, s + a * 0.8, s + a * 0.99, { over: !1 }));
}
function ne(e, t, n, r, i, a, o, s = `plain`, c = t) {
  let l = x(e, t, `all`),
    u = r - n,
    d = a - i,
    f = e.lod === 0;
  if (e.lod === 2 || u < 0.02 || o < 0.02) return;
  if (!f || s === `plain`) {
    w(l, n, r, i, a, 0, o, { under: i > 0.5, over: !0 });
    return;
  }
  if (s === `quoin` || s === `rustic`) {
    let e = Math.max(2, Math.round(d / (s === `rustic` ? 0.62 : d > 12 || i > 12 ? 0.95 : 0.46))),
      t = d / e;
    (l.shade(0.7),
      C(l, n, r, i, a, o * 0.45),
      l.shade(1),
      S(l, [n, i, 0], [n, i, o * 0.45], [n, a, o * 0.45], [n, a, 0]),
      S(l, [r, i, o * 0.45], [r, i, 0], [r, a, 0], [r, a, o * 0.45]));
    for (let a = 0; a < e; a++) {
      let e = s === `quoin` && a % 2 ? u * 0.12 : 0,
        c = i + a * t + 0.02,
        d = c > 10;
      w(
        l,
        n + e,
        r - e,
        c,
        c + t - 0.04,
        o * 0.45,
        o,
        d ? { over: !1, under: !1, left: o > 0.15, right: o > 0.15 } : void 0,
      );
    }
    return;
  }
  if (s === `round`) {
    E(e, t, (n + r) / 2, i, a, u * 0.42);
    return;
  }
  let p = x(e, c, `near`),
    m = Math.min(0.5, d * 0.07),
    h =
      s === `corinthian`
        ? Math.min(u * 1.15, d * 0.16, 1.1)
        : s === `panel` || s === `banded`
          ? 0.16
          : Math.min(0.36, u * 0.4);
  if (
    (w(p, n - 0.04, r + 0.04, i, i + m, 0, o + 0.05, { under: !1 }),
    w(l, n, r, i + m, a - h, 0, o, { under: !1, over: !1 }),
    s === `panel`)
  ) {
    let e = Math.min(0.16, u * 0.22),
      t = i + m + e * 1.3,
      s = a - h - e * 1.3;
    u > 0.26 &&
      s > t &&
      (l.shade(0.78), T(l, n + e, r - e, t, s, o + 0.004, 0.035, 0.02), l.shade(1));
  }
  if (s === `banded`)
    for (let e = i + m + 0.5; e < a - h - 0.2; e += 0.95)
      w(p, n - 0.01, r + 0.01, e, e + 0.24, 0, o + 0.018);
  if (s === `corinthian`) {
    let e = a - h;
    (w(p, n - 0.02, r + 0.02, e, e + 0.05, 0, o + 0.03),
      l.shade(0.8),
      w(l, n + 0.02, r - 0.02, e + 0.05, a - h * 0.14, 0, o, { under: !1, over: !1 }),
      l.shade(1));
    let t = Math.max(3, Math.round(u / (a > 12 ? 0.28 : 0.18)));
    for (let [r, i, s] of [
      [0, e + 0.05, h * 0.44],
      [1, e + h * 0.36, h * 0.44],
    ])
      for (let e = 0; e < t - r; e++) {
        let c = n + ((e + 0.5 + r / 2) * u) / t,
          l = (u / t) * 0.42,
          d = o + 0.012;
        (p.shade(0.95),
          S(
            p,
            [c - l, i, d],
            [c + l, i, d],
            [c + l, i + s, d + 0.05 + r * 0.03],
            [c - l, i + s, d + 0.05 + r * 0.03],
          ),
          a < 14 &&
            (p.shade(0.5),
            S(
              p,
              [c - l, i + s, d + 0.05 + r * 0.03],
              [c + l, i + s, d + 0.05 + r * 0.03],
              [c + l * 0.6, i + s * 0.86, d + 0.1 + r * 0.03],
              [c - l * 0.6, i + s * 0.86, d + 0.1 + r * 0.03],
            ),
            p.shade(1)));
      }
    w(p, n - 0.07, r + 0.07, a - h * 0.14, a, 0, o + 0.1);
  } else
    (w(p, n - 0.03, r + 0.03, a - h, a - h * 0.55, 0, o + 0.03, { over: !1 }),
      w(p, n - 0.06, r + 0.06, a - h * 0.55, a, 0, o + 0.07));
}
function T(e, t, n, r, i, a, o, s) {
  let c = o,
    l = [
      [
        [t, r, a + s],
        [n, r, a + s],
        [n - c, r + c, a],
        [t + c, r + c, a],
      ],
      [
        [n, r, a + s],
        [n, i, a + s],
        [n - c, i - c, a],
        [n - c, r + c, a],
      ],
      [
        [n, i, a + s],
        [t, i, a + s],
        [t + c, i - c, a],
        [n - c, i - c, a],
      ],
      [
        [t, i, a + s],
        [t, r, a + s],
        [t + c, r + c, a],
        [t + c, i - c, a],
      ],
    ];
  for (let t of l) S(e, ...t);
}
function re(e, t, n, r, i, a, o) {
  if (e.lod > 0) {
    e.lod === 1 && a > 0.8 && w(x(e, t), n - i / 2, n + i / 2, r - a, r, 0, o * 0.6);
    return;
  }
  let s = x(e, t),
    c = [
      [0.14, 0],
      [0.3, 0.04],
      [0.34, 0.14],
      [0.26, 0.3],
      [0.34, 0.5],
      [0.62, 0.66],
      [0.94, 0.76],
      [1, 0.88],
      [1, 1],
    ],
    l = n - i / 2,
    u = n + i / 2;
  for (let e = 0; e + 1 < c.length; e++) {
    let [t, n] = [c[e][0] * o, r - a + c[e][1] * a],
      [i, d] = [c[e + 1][0] * o, r - a + c[e + 1][1] * a];
    (s.shade(e > 3 && e < 6 ? 0.8 : 1),
      S(s, [l, n, t], [u, n, t], [u, d, i], [l, d, i]),
      S(s, [u, n, t], [u, n, 0], [u, d, 0], [u, d, i]),
      S(s, [l, n, 0], [l, n, t], [l, d, i], [l, d, 0]));
  }
  (s.shade(0.6),
    S(s, [l, r - a, 0], [u, r - a, 0], [u, r - a, c[0][0] * o], [l, r - a, c[0][0] * o]),
    s.shade(1));
}
function ie(e, t, n, r, i, a) {
  if (e.lod > 1) return;
  let o = e.use(t);
  (o.box(n, r, i, a * 0.36, a * 0.16, a * 0.36, [`bottom`]),
    o.lathe(
      n,
      r,
      i,
      [
        [a * 0.12, a * 0.16],
        [a * 0.07, a * 0.26],
        [a * 0.2, a * 0.42],
        [a * 0.25, a * 0.62],
        [a * 0.17, a * 0.74],
        [a * 0.2, a * 0.8],
        [a * 0.08, a * 0.9],
        [0, a],
      ],
      e.lod ? 6 : 12,
    ));
}
function ae(e, t, n, r, i, a, o, s = 0.19) {
  let c = x(e, t, `near`),
    l = a * 0.14,
    u = a * 0.15,
    d = 0.13;
  if (e.lod === 2) return;
  if ((w(c, n, r, i + a - u, i + a, o - d / 2, o + d / 2 + 0.03), e.lod === 1)) {
    (c.shade(0.7), C(c, n, r, i, i + a - u, o), c.shade(1));
    return;
  }
  w(c, n, r, i, i + l, o - d / 2, o + d / 2);
  let f = i > 8.6,
    p = Math.max(1, Math.round((r - n) / (f ? s * 1.3 : s))),
    m = i + l,
    h = i + a - u,
    g = m + (h - m) * 0.34;
  for (let e = 0; e < p; e++) {
    let t = n + ((e + 0.5) * (r - n)) / p,
      i = Math.min(0.06, ((r - n) / p) * 0.36),
      a = i * 0.4;
    for (let [e, n, r, s] of f
      ? [[m, i, h, a * 1.5]]
      : [
          [m, a * 1.3, g, i],
          [g, i, h, a],
        ])
      (S(c, [t - n, e, o], [t, e, o + n], [t, r, o + s], [t - s, r, o]),
        S(c, [t, e, o + n], [t + n, e, o], [t + s, r, o], [t, r, o + s]));
  }
}
function E(e, t, n, r, i, a) {
  let o = e.use(t),
    s = [-Math.PI / 2, Math.PI / 2],
    c = i - r;
  if (e.lod > 0)
    o.lathe(
      n,
      r,
      0,
      [
        [a, 0],
        [a * 0.9, c],
      ],
      8,
      s,
    );
  else {
    (o.box(n, r, a * 0.6, a * 2.6, a * 0.5, a * 1.9, [`back`, `bottom`]),
      o.lathe(
        n,
        r,
        0,
        [
          [a * 1.28, a * 0.5],
          [a * 1.28, a * 0.75],
          [a * 1.05, a * 0.85],
          [a * 1.12, a],
          [a, a * 1.1],
          [a, c * 0.35],
          [a * 0.87, c - a * 1.1],
          [a, c - a * 1.05],
          [a * 0.95, c - a * 0.9],
          [a * 1.2, c - a * 0.45],
        ],
        24,
        s,
      ));
    for (let e of [-1, 1])
      o.tube(
        [
          [n + e * a * 1.08, i - a * 0.66, 0],
          [n + e * a * 1.08, i - a * 0.66, a * 1.28],
        ],
        a * 0.38,
        10,
      );
    (o.box(n, i - a * 0.46, a * 0.62, a * 2.3, a * 0.22, a * 1.6, [`back`]),
      o.box(n, i - a * 0.24, a * 0.66, a * 2.6, a * 0.24, a * 1.75, [`back`]));
  }
}
function D(e, t, n, r, i = !0) {
  for (let a = 0; a + 1 < t.length; a++) {
    let [o, s] = [t[a], t[a + 1]],
      c = Math.hypot(s[0] - o[0], s[1] - o[1]) || 1,
      l = ((-(s[1] - o[1]) / c) * n) / 2,
      u = (((s[0] - o[0]) / c) * n) / 2;
    (S(
      e,
      [o[0] - l, o[1] - u, r],
      [s[0] - l, s[1] - u, r],
      [s[0] + l, s[1] + u, r],
      [o[0] + l, o[1] + u, r],
    ),
      i &&
        S(
          e,
          [s[0] - l, s[1] - u, r - 0.004],
          [o[0] - l, o[1] - u, r - 0.004],
          [o[0] + l, o[1] + u, r - 0.004],
          [s[0] + l, s[1] + u, r - 0.004],
        ));
  }
}
var O, k, A, j;
function M() {
  return (M = t(() => {
    (f(),
      (O = (e, t, n = 0.35) => ({ surface: e, tint: d(e, t[0], t[1], t[2]), wear: n })),
      (k = (e, t = 0.18) => O(`iron.painted`, e, t)),
      (A = (e, t) => [e[0] * t, e[1] * t, e[2] * t]),
      (j = (e, t, n, r, i, a, o) =>
        Array.from({ length: o + 1 }, (s, c) => {
          let l = i + ((a - i) * c) / o;
          return [e + Math.cos(l) * n, t + Math.sin(l) * r];
        })));
  }))();
}
var oe, se;
function ce() {
  return (ce = t(() => {
    ((oe = {
      "CANAL GIFTS & LUGGAGE": `luggage`,
      "WATCHES  BAGS  SCARVES": `watches`,
      "PERFUME   JEWELRY   SOUVENIRS": `souvenirs`,
      "PHONE  REPAIR  UNLOCK": `phones`,
      "EARLE & SON  SNEAKERS": `sneakers`,
      "MADERA HOME": `homewares`,
      "BOLT & BOBBIN  TRIMMINGS": `trimmings`,
      "HUDSON FIRST BANK": `bank`,
      "NORTH DAKOTA DENIM": `denim`,
      "ACME PAPER & TWINE": `stationery`,
      "VELO CLUB": `bicycles`,
      "LUNETTES  OPTICIANS": `optician`,
      "THE BUTTON HOUSE": `trimmings`,
      C3B: `furniture`,
      NAGU: `homewares`,
      "GRAND STREET SOUND  RECORDS & HI-FI": `records`,
      "GRAND STREET SOUND": `records`,
      "SPRUCE ST. BAGELS": `bagels`,
      "HALF MOON SHOES": `shoes`,
      "ATELIER NUAGE": `boutique`,
      "JADE RIVER MART": `asiangifts`,
      "SURPLUS  ARMY & NAVY": `vintage`,
      "YELLOW CAT  SNEAKERS": `streetwear`,
      "SILK EXCHANGE CAF\u00c9": `cafe`,
      "BROOME LIGHTING": `lighting`,
      "CORNER FLOWERS & FRUIT": `florist`,
      "OLMSTED SHIRTS": `menswear`,
      "SOLE MATES": `shoes`,
      "PIXEL & PINE": `electronics`,
      "OLD HARBOUR": `fashion`,
      ZAFRA: `fashion`,
      "BOND & BOWERY OUTFITTERS": `menswear`,
      "TWO BRIDGES BOOTS": `shoes`,
      "HOTEL CROWN DELI": `deli`,
      FROND: `cosmetics`,
      "FIRST CHANDLERS BANK": `bank`,
      SWIFT: `sports`,
      "LITTLE ATLAS MAPS": `books`,
      "EMILIO FALCONE": `designer`,
      "PAPERWORK  STATIONERS": `stationery`,
      "CAF\u00c9 YAMAN\u00c9": `tea`,
      "SAINT LAZARE": `designer`,
      "THE SOCK DRAWER": `menswear`,
      "VICTORINE'S": `lingerie`,
      PRAVA: `designer`,
      TANGO: `fashion`,
      "FOURTEEN FLOWERS": `florist`,
      "K&V": `fashion`,
      "HALL OF NEW ART": `gallery`,
      "PIZZA BY THE SLICE": `pizza`,
      STRIDE: `sneakers`,
      "DRUM & MASK  WORLD GALLERY": `gallery`,
      "LEEBY DENIM CO.": `denim`,
      "TIN CUP COFFEE": `coffee`,
      "BASIN GASKET & FOAM": `hardware`,
      "LUCKY 8 LOTTO": `newsagent`,
      "GOLD  DIAMONDS  WE BUY": `goldbuyer`,
      "CANAL ELECTRONICS": `electronics`,
      "T-SHIRTS 5 FOR 20": `souvenirs`,
      "CANAL DENIM": `denim`,
      "BEADS  TRIM  ZIPPERS": `trimmings`,
      "HOWARD ST. HARDWARE": `hardware`,
      "RIVET & LACE": `bags`,
      "MIRA BEAUTY SUPPLY": `beautysupply`,
      "MODERN LUGGAGE": `luggage`,
      "OMEGA JEANS": `denim`,
      "NATION OF LAUNDRY": `laundromat`,
      "HI-LO STEREO": `electronics`,
      "GUITAR ATTIC": `instruments`,
      "BROADWAY BEAUTY": `beautysupply`,
      "SNEAKER ANNEX": `sneakers`,
      "KIND THREADS  VINTAGE": `vintage`,
      "BROAD CAF\u00c9": `bistro`,
      "SPRING ROLLS & CO": `vietnamese`,
      "TINY HAT SHOP": `hats`,
      "VAPE & SMOKE": `smoke`,
      "NORTHERN MOUNTAINEER": `sports`,
      "BAGS  BAGS  BAGS": `bags`,
      "EYE SPY SUNGLASSES": `optician`,
      "MISTER MARGARITA": `taqueria`,
      "ARLISS SHOES": `shoes`,
      "LEEBY & CO. WORKWEAR": `denim`,
      "DRUMMONDELL'S": `fashion`,
      "CAPT. VARLEY": `shoes`,
      "LITTLE SAIGON SANDWICH": `vietnamese`,
      "SKATE PARLOUR": `streetwear`,
      "FROZEN YOGURT LAB": `icecream`,
      TREKKETS: `sneakers`,
      "WHIFF BAR": `cosmetics`,
      "GERALD FORST": `bags`,
      ARETZIA: `fashion`,
      "SPRING STREET NEWS": `newsagent`,
      "POMELO TERRITORY": `fashion`,
      "SPRING LOFTS": `realestate`,
      "GUILD SAVONA": `fashion`,
      "NED HOLLIS": `shoes`,
      "BLACK SHEEP KNITS": `boutique`,
      UNIKURA: `fashion`,
      "CARTOUCHE BAGS": `bags`,
      "THE REPUBLIC STORE": `fashion`,
      "DUNE JUICE BAR": `juice`,
      "COMET SNEAKERS": `sneakers`,
      "DUNN & DELLAROCCA": `gourmet`,
      "POTTERS & MOTHS": `vintage`,
      "LORENZO LOCAL": `menswear`,
      "SILVER BIRCH": `cosmetics`,
      TRANSOM: `fashion`,
      "ART CENTER  12 FLOORS OF GALLERIES": `gallery`,
      "TR\u00c8S JEAN": `denim`,
      "PATCHWORK  BARCELONA": `fashion`,
      "LITTLE GIANT KARAOKE": `bar`,
      "TARRINGTON OREGON": `fashion`,
      "CHERRY LANE BANK": `bank`,
      "STOOTHOFF & CO.  CHINA  SILVER  CHANDELIERS": `lighting`,
      "CHINA  GLASS  SILVER": `homewares`,
      "STOOTHOFF & CO.": `homewares`,
      MADEFAIR: `denim`,
      TIPTOP: `fashion`,
      "BROOMFIELD & HUNT": `menswear`,
      "NEW TIDE DENIM BARN": `denim`,
      "TAMBOUR  SEWING  MACHINES": `fabrics`,
      "PRANZA CAFF\u00c8": `cafe`,
      THÉLIA: `cosmetics`,
      "THE LOG ROOM": `books`,
      SCHOLARIUM: `books`,
      "BOOKS  TOYS  CLUBS": `toys`,
      "\u00c9COLE DE CUISINE": `kitchensupply`,
      "L\u2019ENCRE RESTAURANT": `restaurant`,
      "DESK & DRAFTING": `artsupplies`,
      "GALERIE MERCER": `gallery`,
      "AMERICAN HERON": `fashion`,
    }),
      (se = (e) => oe[e] ?? `boutique`));
  }))();
}
function le(e, t, n) {
  let r = e.at(0, t.base - e.where(0, 0, 0)[1], 0),
    i = n.high ?? t.high,
    a = t.ring,
    o = a.length,
    s = r.lod,
    c = a.map((e, t) => {
      let r = a[(t + 1) % o];
      return {
        i: t,
        a: e,
        b: r,
        l: Math.hypot(r[0] - e[0], r[1] - e[1]),
        yaw: Math.atan2(r[1] - e[1], r[0] - e[0]),
        front: n.fronts[e[4]],
        kind: e[4],
      };
    });
  for (let e of c) e.front && e.l < 2.2 && (e.front = void 0);
  let l = n.party ?? { surface: `brick.old`, wear: 0.6 };
  for (let [e, a] of c.entries()) {
    let u = r.use(a.front?.wall ?? l).at(a.a[0], 0, a.a[1], a.yaw);
    if (a.front)
      pe(
        u,
        a.front,
        a.l,
        i,
        (e) => a.a[2] + ((a.b[2] - a.a[2]) * e) / a.l,
        ue(c, a, 1),
        ue(c, a, -1),
      );
    else {
      if (n.advert?.[0] === e && s < 2) {
        let e = Math.max(-1, a.a[3] - 0.4),
          t = i - a.a[3],
          r = Math.min(t * 0.62, a.l * 0.5);
        (u.wall(0, a.l, e, i, []),
          m(u, a.l / 2, i - t * 0.12 - r / 2, 0.004, a.l * 0.84, r, n.advert[1]));
      } else Ee(u, a, i, n, t.year, t.x + t.z);
      let r = a.a[3] >= i - 0.1 ? i : a.a[3] - 0.42,
        l = a.kind === `-` && r > 1 && s < 2;
      (l && c[(a.i + o - 1) % o].front && u.wall(0, Math.min(1.6, a.l / 2), -1, r, []),
        l && c[(a.i + 1) % o].front && u.wall(Math.max(a.l - 1.6, a.l / 2), a.l, -1, r, []));
    }
    s === 0 &&
      u.stop([
        [0, 0],
        [a.l, 0],
      ]);
  }
  for (let e of de(c)) Te(r, e, i);
  (De(r, t, n, i), n.more?.(r, s, t));
}
function ue(e, t, n) {
  let r = e[(t.i + n + e.length) % e.length];
  return !r.front || !t.front || !Oe(r.front, t.front)
    ? !1
    : Math.sin(n > 0 ? r.yaw - t.yaw : t.yaw - r.yaw) < -0.25;
}
function de(e) {
  let t = [],
    n = e.length,
    r = e.findIndex(
      (t, r) => !t.front || !e[(r + n - 1) % n].front || !Oe(t.front, e[(r + n - 1) % n].front),
    );
  for (let i = 0; i < n; i++) {
    let a = e[(Math.max(0, r) + i) % n],
      o = t.at(-1);
    if (!a.front) continue;
    let s = o?.at(-1);
    s && (s.i + 1) % n === a.i && Oe(s.front, a.front) ? o.push(a) : t.push([a]);
  }
  return t;
}
function fe(e, t, n) {
  let r = e.crown && e.crown.kind !== `none` ? (e.crown.high ?? 1.1) : 0,
    i = t - (e.crown?.parapet ?? 0) - r,
    a = e.ground?.high ?? 0,
    o = 0,
    s = 0;
  for (let t of e.tiers)
    ((o += t.floors * (t.high ?? 1)),
      (s += (t.cap && t.cap !== `none` ? (t.capHigh ?? 0.6) : 0) + (t.frieze ?? 0)));
  let c = (i - a - s) / o,
    l = [],
    u = [],
    d = a;
  for (let t of e.tiers) {
    for (let e = 0; e < t.floors; e++) (l.push(d), (d += c * (t.high ?? 1)));
    (u.push(d), (d += (t.cap && t.cap !== `none` ? (t.capHigh ?? 0.6) : 0) + (t.frieze ?? 0)));
  }
  return (l.push(d), { ground: a, floors: l, top: i, foot: n, crownAt: i, tierTops: u });
}
function pe(e, t, n, r, i, o, s) {
  let c = fe(t, r, i);
  if (e.lod === 2) {
    (e.wall(0, n, t.ground ? t.ground.high : -1, r, [{ x: 0, y: 0, w: n, h: r * 0.42 }]),
      t.ground &&
        e
          .use(t.ground.look ?? t.trim)
          .wall(0, n, -1, t.ground.high, [{ x: 0, y: 0, w: n, h: t.ground.high * 0.6 }]));
    return;
  }
  t.ground ? _e(e, t, t.ground, n, i, o, s) : e.wall(0, n, -1, 0.001, []);
  let l = 0,
    u = c.ground;
  if (t.draw) {
    t.draw(e, n, c, r, { left: s, right: o });
    return;
  }
  let d = [];
  if (
    (t.tiers.forEach((r, i) => {
      let a = u,
        f =
          c.floors[l + 1] !== void 0 && r.floors > 1
            ? c.floors[l + 1] - c.floors[l]
            : c.tierTops[i] - a;
      (he(e, d, t, r, n, a, f, i, o, s),
        (l += r.floors),
        (u = c.floors[l]),
        u > c.tierTops[i] + 0.001 && e.use(r.trim ?? t.trim).wall(0, n, c.tierTops[i], u, []));
    }),
    r > c.top + 0.001 && e.use(t.crown?.look ?? t.trim).wall(0, n, c.top, r, []),
    t.escape &&
      a(e, d, {
        id: n.toFixed(2),
        width: n,
        top: r,
        floors: [0, ...c.floors],
        paint: t.escape === !0 ? void 0 : t.escape,
      }),
    e.lod === 0 && t.crown?.ends !== !1 && t.crown && t.crown.kind !== `none`)
  ) {
    let r = t.crown.high ?? 1.1;
    for (let [i, a] of [
      [0.22, s],
      [n - 0.22, o],
    ])
      a || re(e, t.crown.look ?? t.trim, i, c.top + r * 0.98, 0.3, r * 1.25, r * 0.98);
  }
  for (let n of t.pediments ?? [])
    e.use(t.crown?.look ?? t.trim)
      .at(0, 0, -0.2)
      .pediment((n.from + n.to) / 2, r + 0.012, n.to - n.from, n.rise, 0.5, { round: n.round });
  for (let i of t.crown?.urns ?? []) ie(e, t.crown?.look ?? t.trim, i < 0 ? n + i : i, r, 0.1, 1.2);
  t.more?.(e, n, c);
}
function me(e, t, n, r, i, a = n) {
  let o = t.length,
    s = t.reduce((e, t) => e + t, 0),
    c = t.reduce((e, t, n) => e + t * (i?.[n] ?? 1), 0),
    l = (e - (o - 1) * n - 2 * a - (s - o) * r) / c,
    u = [],
    d = [[0, a]],
    f = [],
    p = a;
  return (
    t.forEach((e, t) => {
      let s = l * (i?.[t] ?? 1);
      for (let n = 0; n < e; n++)
        (u.push({ x: p, w: s, group: t, first: n === 0, last: n === e - 1 }),
          (p += s),
          n < e - 1 && (f.push(p + r / 2), (p += r)));
      (d.push([p, p + (t < o - 1 ? n : a)]), (p += t < o - 1 ? n : a));
    }),
    (d[o][1] = e),
    { bays: u, piers: d, mulls: f }
  );
}
function he(e, t, n, r, i, a, o, s, c, l) {
  let u = r.pier ?? 0.6,
    d = r.mull ?? 0.32,
    f = r.pierOut ?? 0.14,
    p = r.wall ?? n.wall,
    m = r.trim ?? n.trim,
    h = r.sash ?? n.sash ?? [44, 42, 40],
    {
      bays: g,
      piers: _,
      mulls: v,
    } = me(
      i,
      r.per
        ? Array(Math.max(1, Math.round(i / r.per))).fill(r.groups?.[0] ?? 1)
        : (r.groups ?? [Math.max(2, Math.round(i / 1.9))]),
      u,
      d,
      r.wide,
    ),
    y = a + o * r.floors,
    b = r.under ?? 0.2,
    S = r.over ?? 0.12,
    ee = r.band ?? 0,
    re = e.use(p),
    ie = r.deep ?? 0.24,
    E = r.mullKind ?? `plain`,
    D = r.mullLook ?? m,
    O = { surface: `paint.gloss`, tint: h, wear: 0.35 };
  for (let n = 0; n < r.floors; n++) {
    let l = a + n * o,
      h = l + b * o,
      y = l + o * (1 - S) - ee * 0.6,
      k = r.arcade && n === r.floors - 1,
      A = [],
      j = l > 9.6,
      M =
        l > 17 &&
        E === `flat` &&
        d < 0.5 &&
        !k &&
        (r.head ?? `flat`) === `flat` &&
        r.fill !== `brick`,
      oe = r.fill ?? (j ? `fixed` : `sash`);
    if (k) {
      let e = 0;
      for (let t of ge(g)) {
        let n = g[e],
          i = g[e + t - 1],
          a = n.x,
          s = i.x + i.w;
        ((e += t),
          A.push({
            x: a,
            y: h,
            w: s - a,
            h: Math.min(o * 0.94, y - h + 0.2),
            head: `arch`,
            rise: Math.min((s - a) / 2, (y - h) * 0.62),
            depth: ie,
            fill: `fixed`,
            panes: [t, 2],
            frame: O,
            trim: m,
            sill: !1,
            glass: r.glass ?? { room: `loft` },
          }));
      }
    } else if (M) {
      let e = 0;
      for (let t of ge(g)) {
        let n = g[e],
          i = g[e + t - 1];
        ((e += t),
          A.push({
            x: n.x,
            y: h,
            w: i.x + i.w - n.x,
            h: y - h,
            depth: ie,
            fill: `fixed`,
            panes: [1, 2],
            frame: O,
            trim: m,
            sill: !1,
            glass: r.glass ?? { room: `loft`, blinds: 0.16 },
          }));
      }
    } else
      for (let e of g)
        A.push({
          x: e.x,
          y: h,
          w: e.w,
          h: y - h,
          head: r.head ?? `flat`,
          rise: r.rise,
          depth: ie,
          fill: oe,
          panes:
            oe === `fixed` && r.fill !== `fixed`
              ? [1, 2]
              : l > 9.5 && r.panes && r.panes[0] * r.panes[1] > 2
                ? [2, 1]
                : (r.panes ?? [1, 1]),
          frame: O,
          trim: m,
          sill: r.spandrel === `balusters` || d < 0.5 ? !1 : void 0,
          glass: r.glass ?? { room: `loft`, blinds: 0.16 },
        });
    if (
      (re.wall(
        0,
        i,
        l,
        l + o,
        e.lod
          ? A.map((e) => ({ ...e, x: e.x + 0.09, w: e.w - 0.18, y: e.y + 0.07, h: e.h - 0.16 }))
          : A,
        { thick: ie },
      ),
      t.push(...A),
      M)
    ) {
      let t = x(e, D, `near`);
      for (let n of v) C(t, n - d / 2, n + d / 2, h, y, e.lod ? 0.02 : -0.03);
    }
    if (e.lod > 0) {
      if (r.spandrel === `iron`) for (let t of g) C(x(e, D), t.x, t.x + t.w, l + ee, h, 0.01);
      continue;
    }
    let se = x(e, m, `near`),
      ce = x(e, D, `near`);
    if (d < 0.5 || r.spandrel)
      for (let e of g)
        w(se, e.x - 0.04, e.x + e.w + 0.04, h - 0.09, h, 0, 0.09, {
          left: !j,
          right: !j,
          under: l < 20,
        });
    if (r.surround && !k && r.fill !== `brick`)
      for (let e of g) {
        let t = r.head === `arch` ? Math.min(r.rise ?? 9, e.w / 2) : 0,
          n = y - t,
          i = 0.14;
        for (let r of [e.x - i, e.x + e.w])
          w(se, r, r + i, h, n, 0, 0.075, { under: !1, over: !j && !!t, left: !j, right: !j });
        if (
          (w(se, e.x - i - 0.06, e.x + e.w + i + 0.06, h - 0.16, h, 0, 0.15, {
            left: !j,
            right: !j,
          }),
          r.head !== `arch` &&
            r.head !== `hood` &&
            r.head !== `pediment` &&
            (w(se, e.x - i, e.x + e.w + i, y, y + 0.2, 0, 0.075, { over: !1, under: !1 }),
            w(se, e.x - i - 0.1, e.x + e.w + i + 0.1, y + 0.2, y + 0.33, 0, j ? 0.16 : 0.24),
            !j))
        )
          for (let t of [e.x - i + 0.02, e.x + e.w + i - 0.14])
            w(se, t, t + 0.12, y - 0.12, y + 0.2, 0, 0.18, { over: !1 });
      }
    if (r.spandrel && r.spandrel !== `plain` && h - l > 0.3)
      for (let t of g) {
        let i = t.x + 0.04,
          a = t.x + t.w - 0.04,
          o = l + (n || s ? 0.08 : 0.16),
          c = h - 0.14;
        if (r.spandrel === `balusters`)
          (C(ce.shade(0.6), t.x - d / 2, t.x + t.w + d / 2, o, c, 0.006),
            ce.shade(1),
            ae(e, m, t.x - d / 2 + 0.2, t.x + t.w + d / 2 - 0.2, o, c - o, 0.13));
        else if (r.spandrel === `iron`)
          (C(ce.shade(0.85), t.x, t.x + t.w, l + 0.01, h - 0.09, 0.012),
            ce.shade(1),
            l < 20 && T(ce, i + 0.06, a - 0.06, o + 0.03, c, 0.014, 0.05, 0.035));
        else if (
          (l < 24 && T(se, i + 0.05, a - 0.05, o, c, 0.002, 0.05, 0.03),
          r.spandrel === `rosette` && l < 13)
        ) {
          let t = (i + a) / 2,
            n = (o + c) / 2,
            r = Math.min(0.16, (c - o) * 0.32);
          e.use(m)
            .at(t, n, 0.01)
            .turn(0, -Math.PI / 2)
            .lathe(
              0,
              0,
              0,
              [
                [r, 0],
                [r * 0.75, 0.05],
                [0, 0.06],
              ],
              7,
            );
        }
      }
    if (r.spandrel === `balusters`)
      for (let e of v) w(se, e - 0.24, e + 0.24, l + 0.04, h, 0, 0.26);
    if (E !== `none` && !r.mullGiant && !k)
      for (let t of v)
        E === `flat` && M
          ? w(ce, t - d * 0.42, t + d * 0.42, h, y + 0.02, -0.03, 0.09, { under: !1, over: !1 })
          : E === `flat`
            ? (w(ce, t - d * 0.42, t + d * 0.42, h, y + 0.02, 0, 0.09, { under: !1, over: !1 }),
              j || w(ce, t - d * 0.5, t + d * 0.5, y - 0.14, y + 0.02, 0, 0.13))
            : te(
                e,
                D,
                t,
                h,
                r.mullTall
                  ? l + o - ee * 0.75
                  : y + (r.head === `arch` ? -Math.min(r.rise ?? 9, g[0].w / 2) + 0.06 : 0.06),
                Math.min(0.2, d * 0.46),
                E,
              );
    !r.giant &&
      u > 0.1 &&
      _.forEach(([t, i], a) =>
        ne(
          e,
          r.pierKind === `corinthian` || r.pierKind === `panel` || r.pierKind === `doric` ? m : p,
          t,
          a === _.length - 1 && c ? i + f : i,
          l + (n ? ee * 0.2 : 0),
          l + o - ee * 0.75,
          f,
          r.pierKind ?? `plain`,
          m,
        ),
      );
  }
  if (e.lod > 0)
    (r.giant || f >= 0.12) &&
      _.forEach(([t, n], r) => ne(e, p, t, r === _.length - 1 && c ? n + f : n, a, y, f));
  else if (
    (r.giant &&
      _.forEach(([t, n], i) =>
        ne(
          e,
          r.pierKind === `corinthian` || r.pierKind === `panel` ? m : p,
          t,
          i === _.length - 1 && c ? n + f : n,
          a,
          y,
          f,
          r.pierKind ?? `doric`,
          m,
        ),
      ),
    r.mullGiant && E !== `none`)
  )
    for (let t of v)
      E === `flat`
        ? w(x(e, D), t - d * 0.44, t + d * 0.44, a + o * b, y - o * S * 0.5, 0, 0.12)
        : te(e, D, t, a + 0.05, y - o * S * 0.6, Math.min(0.24, d * 0.46), E);
}
function ge(e) {
  let t = [];
  for (let n of e) (n.first && t.push(0), t[t.length - 1]++);
  return t;
}
function _e(e, t, n, r, i, a, o) {
  let s = n.post ?? 0.42,
    c = n.look ?? t.trim,
    l = n.out ?? 0.16,
    u = n.fascia ?? 0.62,
    d = n.cap === `none` ? 0 : (n.capHigh ?? 0.42),
    f = n.high - d,
    m = f - u,
    v = { surface: `paint.gloss`, tint: n.frame ?? [30, 30, 31], wear: 0.25 },
    { bays: y } = me(r, [n.per ? Math.max(1, Math.round(r / n.per)) : n.bays], s, s),
    b = [],
    S = n.wall ?? c,
    ee = Ce(y, n, r);
  for (let e of ee) {
    let t = y[e.from],
      n = y[e.to],
      r = Me(e, y, i);
    b.push({
      x: t.x,
      y: r - 0.45,
      w: n.x + n.w - t.x,
      h: m - r + 0.45,
      depth: 0.2,
      fill: `none`,
      sill: !1,
    });
  }
  (y.forEach((t, a) => {
    let o = n.doors?.[a] ?? `shop`,
      s = i(t.x + t.w / 2) + (o === `dock` ? 0.78 : 0.16),
      c = m - s;
    if (o === `wall`) return;
    let l = n.glass ?? { room: `shop` },
      u = {
        x: t.x,
        y: s,
        w: t.w,
        h: c,
        depth: o === `doors` || o === `door` ? 0.34 : 0.2,
        frame: v,
        sill: !1,
        glass: l,
      };
    o !== `shop` &&
      o !== `doors` &&
      b.push(
        o === `door`
          ? { ...u, fill: `door`, glass: { room: `lobby` } }
          : o === `lobby`
            ? { ...u, fill: e.lod ? `fixed` : `doors`, glass: { room: `lobby` }, panes: [1, 1] }
            : {
                ...u,
                h: Math.min(c, 3.6),
                fill: o === `dock` ? `doors` : `shutter`,
                glass: void 0,
                frame:
                  o === `dock`
                    ? {
                        surface: `steel.painted`,
                        tint: ke[Math.round(r * 10 + t.x) % ke.length],
                        wear: 0.45,
                      }
                    : void 0,
              },
      );
  }),
    e.use(S).wall(0, r, -1.2, f, b, { thick: 0.36 }),
    n.high > f && e.use(c).wall(0, r, f, n.high, []));
  let T = n.posts ?? `plain`,
    re = T === `plain` || T === `corinthian` || T === `grec` || T === `fluted`;
  if (e.lod === 0 && T !== `none`) {
    let t = y.slice(1).map((e) => e.x - s / 2);
    for (let n of t) {
      let t = i(n) + 0.12;
      (ee.some((e) => y[e.from].x < n && y[e.to].x > n) &&
        w(x(e, c, `near`), n - s * 0.36, n + s * 0.36, t, m, -0.09, 0.002, { over: !1, under: !1 }),
        re
          ? te(e, c, n, t, m + 0.05, Math.min(0.2, s * 0.44), T)
          : ne(e, c, n - s / 2, n + s / 2, t, m + 0.05, l * 0.7, T));
    }
    for (let [t, n] of [
      [0, s],
      [r - s, r + (a ? l : 0)],
    ])
      ne(
        e,
        c,
        t,
        n,
        i((t + n) / 2) + 0.1,
        f - 0.02,
        l,
        T === `plain` || T === `fluted` || T === `grec` ? `panel` : T,
      );
    w(x(e, c, `near`), s, r - s, m - 0.05, m + 0.07, 0, 0.1);
  } else if (e.lod === 1) {
    let t = x(e, c);
    for (let e of y.slice(1)) C(t, e.x - s, e.x, i(e.x), m, 0.04);
  }
  for (let t of n.signs ?? []) {
    if (t.from >= y.length) continue;
    let r = Math.min(y.length - 1, t.to),
      i = y[r],
      a = y[Math.max(0, t.from)].x,
      o = i.x + i.w,
      s = Se(e, t, a, o, v),
      c = m + 0.08,
      l = f - 0.04;
    if ((g(e, s, a + 0.05, o - 0.05, Math.max(c, l - (t.high ?? 0.62)), l, e.random), t.awning))
      for (let n = t.from; n <= r; n++)
        _(
          e,
          s,
          {
            kind: `cloth`,
            colour: t.awning,
            deep: 1.35,
            drop: 0.75,
            valance: 0.26,
            text: n === Math.round((t.from + r) / 2),
          },
          y[n].x - 0.04,
          y[n].x + y[n].w + 0.04,
          m + 0.02,
        );
    for (let r = 0; r < (t.banners ?? 0); r++)
      be(
        e,
        a + ((o - a) * (r + 0.5)) / t.banners + (t.banners === 1 ? -(o - a) * 0.42 : 0),
        n.high + 0.55,
        t,
      );
  }
  for (let t of ee) we(e, t.sign, v, y, t, Me(t, y, i) + (o ? 0.014 : 0), m - (o ? 0.01 : 0));
  y.forEach((t, r) => {
    if (n.doors?.[r] !== `dock` || e.lod > 0) return;
    let a = i(t.x + t.w / 2) + 0.12,
      o = t.x - s * 0.4,
      c = t.w + s * 0.8,
      l = 1.05,
      u = 0.66,
      d = e.use({ surface: `stone.granite`, wear: 0.7 });
    (d.box(o + c / 2, a - 0.3, l / 2, c, 0.96, l, [`back`, `bottom`]),
      e.use(`ground.steelDeck`).face([
        [o + 0.06, a + u + 0.006, 0.99],
        [o + c - 0.06, a + u + 0.006, 0.99],
        [o + c - 0.06, a + u + 0.006, 0.02],
        [o + 0.06, a + u + 0.006, 0.02],
      ]),
      e.use(`iron.worn`).box(o + c / 2, a + u - 0.1, 1.056, c + 0.02, 0.105, 0.05, []));
    for (let e = 0; e < 3; e++)
      d.box(o + c + 0.17 + e * 0.3, a - 0.3, l * 0.4, 0.3, 0.3 + u * (0.75 - e * 0.25), l * 0.75, [
        `back`,
        `bottom`,
      ]);
    e.stop(
      [
        [o, 0],
        [o, l],
        [o + c, l],
        [o + c, 0],
      ],
      0.8,
    );
  });
  let ie = ve(e),
    ae = y.flatMap((t, r) =>
      (n.doors?.[r] ?? `shop`) === `shop` || n.doors?.[r] === `doors`
        ? [...e.where(t.x + t.w / 2, i(t.x + t.w / 2) + 1.9, 0), ie]
        : [],
    );
  if (
    (ae.length && e.sheet.keep({ windows: Float32Array.from(ae) }),
    n.flag && e.lod < 2 && ye(e, r * 0.5, n.high + 1.1, n.flag),
    e.lod === 0)
  ) {
    let t = y.find((e, t) => n.doors?.[t] === `lobby`),
      a = ie,
      o = Math.round(r * 37) % 5;
    if (
      (n.no &&
        t &&
        e.sign(t.x + t.w / 2, m - 0.42, -0.3, Math.min(0.9, t.w * 0.6), 0.3, {
          text: String(n.no),
          letters: `gilt`,
          ink: [224, 186, 98],
          board: null,
          raised: 0.002,
        }),
      o < 3 && y.length > 2)
    ) {
      let t = y[1 + (o % (y.length - 1))].x - s / 2;
      e.sheet.stand(`shop.siamese`, ...e.where(t, i(t) + 0.75, l * 0.7), a);
    }
    if (o > 1)
      for (let t of y)
        e.sheet.stand(`shop.gooseneck`, ...e.where(t.x + t.w / 2, f - 0.02, 0.02), a);
  }
  if (
    (e.lod === 0 &&
      y.forEach((t, a) => {
        if (n.doors?.[a] !== `shutter`) return;
        let o = i(t.x + t.w / 2) + 0.25,
          c = Math.round(r * 100) + a;
        (p(e.at(0, 0, -0.17), t.x + 0.1, o, t.w - 0.2, 2.4, 0, c % 3 ? 0.8 : 1),
          c % 2 && h(e, t.x - s + 0.02, o + 0.6, s - 0.04, 1.3, l * 0.7 + 0.02));
      }),
    n.awning && e.lod < 2)
  ) {
    let t = Se(e, { from: 0, to: 0, text: `` }, 0, 4, v);
    y.forEach((r, i) => {
      (n.doors?.[i] ?? `shop`) === `shop` &&
        _(
          e,
          t,
          { kind: `cloth`, colour: n.awning, deep: 1.2, drop: 0.6, valance: 0.24, text: !1 },
          r.x + 0.03,
          r.x + r.w - 0.03,
          m - 0.05,
        );
    });
  }
}
function ve(e) {
  let t = e.where(0, 0, 0),
    n = e.where(0, 0, 1);
  return Math.atan2(n[0] - t[0], t[2] - n[2]);
}
function ye(e, t, n, r) {
  (e.use({ surface: `paint.gloss`, tint: [224, 222, 214], wear: 0.3 }).tube(
    [
      [t, n, 0.1],
      [t, n + 1.9, 2.2],
    ],
    0.03,
    6,
  ),
    e.at(t, n + 1.75, 0.9, Math.PI / 2).flag(0, 0.25, 0, 1.5, 0.95, r));
}
function be(e, t, n, r) {
  let i = 0.85,
    a = e.use({ surface: `canvas`, tint: r.board ?? [236, 234, 228], wear: 0.3 });
  for (let e of [1, -1])
    a.at(t + e * 0.012, n, 0.7749999999999999, e > 0 ? -Math.PI / 2 : Math.PI / 2).face([
      [-0.85 / 2, 0, 0],
      [i / 2, 0, 0],
      [i / 2, 3, 0],
      [-0.85 / 2, 3, 0],
    ]);
  if (e.lod > 0) return;
  let o = e.use({ surface: `iron.painted`, tint: [32, 32, 34] });
  for (let e of [-0.03, 3.03])
    o.tube(
      [
        [t, n + e, 0],
        [t, n + e, 1.2 + 0.12],
      ],
      0.022,
      5,
    );
  for (let a of [1, -1])
    e.at(t + a * 0.016, n + 3 / 2, 0.7749999999999999, a > 0 ? -Math.PI / 2 : Math.PI / 2)
      .turn(0, 0, Math.PI / 2)
      .sign(0, 0, 0, 2.64, i * 0.62, {
        text: r.text.split(`  `)[0],
        letters: r.letters,
        ink: r.ink ?? [240, 238, 232],
        board: null,
        raised: 0.001,
      });
}
function xe(e, t, n, r, i, a) {
  let o = 7;
  for (let e of a) o = (o * 31 + e.charCodeAt(0)) % 9973;
  return {
    width: n,
    foot: -0.4,
    head: r,
    pave: -0.1,
    trade: t.trade ?? se(t.text),
    name: /^x\d/.test(t.text) ? void 0 : t.text,
    colours: { frame: i.tint, sign: t.board ?? void 0, letters: t.ink ?? [240, 238, 232] },
    lettering: t.letters,
    seed: a,
    place: `soho-east`,
    look: {
      body: Ae[o % 5],
      frame: i,
      gate: `none`,
      clad: null,
      blade: !1,
      awning: null,
      wear: 0.25,
    },
  };
}
function Se(e, t, n, r, i) {
  let a = y(xe(e, t, r - n, 3.6, i, t.text));
  return { ...a, sign: { ...a.sign, line: ``, style: t.board ? `board` : `cut` } };
}
function Ce(e, t, n) {
  let r = [],
    i = (e) =>
      t.signs?.find((t) => e >= t.from && e <= t.to) ??
      t.signs?.find((t) => e === t.from - 1 || e === t.to + 1);
  return (
    e.forEach((a, o) => {
      let s = t.doors?.[o] ?? `shop`,
        c = r.at(-1),
        l = i(o);
      if (s !== `shop` && s !== `doors`) return;
      if (
        c &&
        c.to === o - 1 &&
        (l ? c.sign === l : c.sign.text.startsWith(`x`)) &&
        a.x + a.w - e[c.from].x < 10.5 &&
        !(s === `doors` && c.door >= 0)
      ) {
        ((c.to = o), s === `doors` && (c.door = o));
        return;
      }
      let u = Math.round(n * 100) + o;
      r.push({
        from: o,
        to: o,
        door: s === `doors` ? o : -1,
        sign: l ?? {
          from: o,
          to: o,
          text: `x` + u,
          trade:
            t.glass?.room === `loft`
              ? [`furniture`, `gallery`, `lighting`, `gallery`][r.length % 4]
              : je[u % 7],
        },
      });
    }),
    r
  );
}
function we(e, t, n, r, i, a, o) {
  let s = r[i.from],
    c = r[i.to],
    l = c.x + c.w - s.x,
    u = i.door < 0 ? void 0 : r[i.door],
    d = xe(e, t, l, o - a, n, t.text),
    f =
      i.to > i.from
        ? {
            ...d.look,
            body: [`iron`, `metal`, `iron`, `frameless`, `iron`][Ae.indexOf(d.look.body)],
          }
        : d.look;
  b(e.at(s.x, a, 0), {
    ...d,
    look: f,
    part: i.from,
    door: u
      ? {
          at: (u.x + u.w / 2 - s.x) / l,
          wide: Math.min(u.w - 0.1, u.w > 1.75 ? 1.8 : 1),
          leaves: u.w > 1.75 ? 2 : 1,
          deep: u.w > 2.2 && i.from % 2 ? 0.9 : 0,
        }
      : !1,
  });
}
function Te(e, t, n) {
  let r = t[0].front,
    i = fe(r, n, () => 0),
    a = [...t.map((e) => [e.a[0], e.a[1]]), [t.at(-1).b[0], t.at(-1).b[1]]],
    o = (t) => e.use(t ?? r.trim),
    s = t.reduce((e, t) => e + t.l, 0),
    c = (e, t, n) =>
      e === `none`
        ? `simple`
        : e === `dentil` && (s > 40 || t > 18)
          ? n > 0.7
            ? `modillion`
            : `simple`
          : e;
  if (r.ground && r.ground.cap !== `none`) {
    let e = r.ground.capHigh ?? 0.42;
    o(r.ground.look).cornice(a, r.ground.high - e, c(r.ground.cap ?? `simple`, 0, e), e);
  }
  let l = 0;
  (r.tiers.forEach((t, n) => {
    if (t.band && e.lod < 2)
      for (let e = 0; e < t.floors - (t.cap && t.cap !== `none` ? 1 : 0); e++) {
        let r = e === t.floors - 1 ? i.tierTops[n] : i.floors[l + e + 1],
          s = t.band;
        o(t.trim).sweep(a, r - s * 0.75, [
          [0.02, 0],
          [0.08, s * 0.08],
          [0.1, s * 0.34],
          [0.24, s * 0.5],
          [0.26, s * 0.68],
          [0.32, s * 0.78],
          [0.33, s * 0.94],
          [0, s],
        ]);
      }
    if (t.cap && t.cap !== `none`) {
      let e = t.capHigh ?? 0.6;
      o(t.trim).cornice(a, i.tierTops[n] + (t.frieze ?? 0), c(t.cap, i.tierTops[n], e), e);
    }
    l += t.floors;
  }),
    r.crown &&
      r.crown.kind !== `none` &&
      o(r.crown.look).cornice(
        a,
        i.top,
        c(r.crown.kind, i.top, r.crown.high ?? 1.1),
        r.crown.high ?? 1.1,
      ),
    r.crown?.rail &&
      r.crown.parapet &&
      o(r.crown.look).balustrade(
        a.map((e) => e),
        n - r.crown.parapet,
        r.crown.parapet,
        `stone`,
      ));
}
function Ee(e, t, n, r, i, a) {
  let o = t.kind === `-` ? t.a[3] : 0,
    s = Math.max(1, Math.round((n - 1) / 4));
  o >= n - 0.1 ||
    t.l < 0.05 ||
    (t.l < 1.2 || r.back === `bare`
      ? e.wall(0, t.l, Math.max(-1, o - 0.4), n, [])
      : c(e, {
          id: Math.round(t.a[0] * 97 + t.a[1] * 31),
          width: t.l,
          top: n,
          hidden: o,
          floors: Array.from({ length: s + 1 }, (e, t) => (t * (n - 1)) / s),
          kind: t.kind === `-` ? `party` : t.l > 9 ? `rear` : `court`,
          year: i,
          brick: Ne[Math.abs(Math.round(a * 7)) % Ne.length],
        }));
}
function De(e, t, n, r) {
  let a = t.ring.map((e) => !!n.fronts[e[4]]);
  i(e, {
    id: t.x + `/` + t.z,
    outline: t.ring.map((e) => [e[0], e[1]]),
    top: r,
    floors: Math.max(1, Math.round(r / 4)),
    year: t.year,
    use: n.house === !1 ? `office` : `loft`,
    tank: !!n.tank,
    parapet: n.parapet,
    back: n.party,
    hidden: t.ring.map((e) => (e[4] === `-` ? e[3] : 0)),
    front: a,
    ...(n.roof?.surface === `roof.green` ? { colour: [96, 104, 66] } : {}),
  });
}
var Oe, ke, Ae, je, Me, Ne;
function Pe() {
  return (Pe = t(() => {
    (o(),
      v(),
      s(),
      ce(),
      M(),
      (Oe = (e, t) =>
        e === t ||
        (e.tiers.length === t.tiers.length &&
          e.tiers.every(
            (e, n) =>
              e.floors === t.tiers[n].floors &&
              e.high === t.tiers[n].high &&
              e.cap === t.tiers[n].cap,
          ) &&
          e.crown?.kind === t.crown?.kind &&
          e.crown?.high === t.crown?.high &&
          e.ground?.high === t.ground?.high)),
      (ke = [
        [62, 70, 66],
        [96, 58, 44],
        [70, 86, 104],
        [124, 122, 114],
        [40, 42, 44],
        [112, 40, 36],
      ]),
      (Ae = [`wood`, `metal`, `wood`, `frameless`, `metal`]),
      (je = [`designer`, `boutique`, `shoes`, `gallery`, `fashion`, `vacant`, `furniture`]),
      (Me = (e, t, n) => {
        let r = t[e.door < 0 ? e.from : e.door],
          i = t[e.door < 0 ? e.to : e.door];
        return n((r.x + i.x + i.w) / 2) + 0.16;
      }),
      (Ne = [
        [`brick.old`, [122, 88, 76]],
        [`brick.painted`, [184, 176, 160]],
        [`brick.old`, [110, 76, 68]],
        [`brick.old`, [150, 128, 108]],
        [`stucco`, [156, 150, 140]],
        [`brick.old`, [132, 84, 70]],
        [`brick.old`, [104, 88, 82]],
        [`brick.painted`, [202, 194, 178]],
        [`brick.old`, [146, 112, 92]],
        [`stucco`, [126, 122, 116]],
        [`brick.old`, [118, 74, 62]],
        [`brick.old`, [128, 96, 84]],
        [`brick.old`, [164, 146, 122]],
      ].map(([e, t]) => O(e, t, 0.45))));
  }))();
}
function Fe(e, t) {
  let n = e === void 0 ? [] : Array.isArray(e) ? e : [e];
  return {
    signs: n.map((e) => ({ from: 0, to: t - 1, ...e })),
    ...(n[0]?.awning ? { awning: n[0].awning } : {}),
    ...(n[0]?.frame ? { frame: n[0].frame } : {}),
  };
}
function N(e, t, n, r = {}) {
  let i = k(e),
    a = r.ground?.bays ?? Math.max(2, Math.round(n.reduce((e, t) => e + t, 0) / 1.5));
  return {
    wall: i,
    trim: i,
    sash: r.sash ?? Le,
    tiers: [
      {
        floors: t,
        groups: n,
        pier: 0.55,
        pierKind: `panel`,
        pierOut: 0.16,
        mull: 0.38,
        mullKind: `corinthian`,
        under: 0.17,
        over: 0.1,
        band: 0.42,
        spandrel: `panel`,
        deep: 0.3,
        ...r.tier,
      },
    ],
    ground: {
      high: r.high ?? 5,
      bays: a,
      posts: `corinthian`,
      post: 0.42,
      look: i,
      cap: `simple`,
      capHigh: 0.45,
      doors: r.doors ?? Re(a),
      ...Fe(r.shop, a),
      ...r.ground,
    },
    crown: { kind: `bracketed`, high: 1.25, look: i, ...r.crown },
    ...r.front,
  };
}
function P(e, t, n, r, i = {}) {
  let a = O(e, t, 0.14),
    o = k(A(t, 0.96)),
    s = i.ground?.bays ?? Math.max(2, Math.round(r * 0.7));
  return {
    wall: a,
    trim: a,
    sash: i.sash ?? Le,
    tiers: [
      {
        floors: n,
        groups: [r],
        pier: 0.55,
        pierKind: `quoin`,
        pierOut: 0.06,
        mull: 0.95,
        mullKind: `none`,
        head: `hood`,
        under: 0.2,
        over: 0.2,
        deep: 0.26,
        panes: [1, 1],
        surround: (i.tier?.mullKind ?? `none`) === `none`,
        ...i.tier,
      },
    ],
    ground: {
      high: i.high ?? 4.9,
      bays: s,
      posts: `corinthian`,
      post: 0.38,
      look: o,
      cap: `simple`,
      capHigh: 0.42,
      doors: i.doors ?? Re(s),
      ...Fe(i.shop, s),
      ...i.ground,
    },
    crown: { kind: `bracketed`, high: 1.15, look: o, ...i.crown },
    ...i.front,
  };
}
function F(e, t, n, r, i = {}) {
  let a = O(`stone.limestone`, t, 0.25),
    o = k(i.ground?.look?.tint ?? A(t, 0.72)),
    s = i.ground?.bays ?? Math.max(2, Math.round(r.reduce((e, t) => e + t, 0) / 1.6));
  return {
    wall: e,
    trim: a,
    sash: i.sash ?? Le,
    tiers: [
      {
        floors: n,
        groups: r,
        pier: 0.8,
        pierKind: `plain`,
        pierOut: 0.16,
        giant: !0,
        mull: 0.3,
        mullKind: `flat`,
        mullLook: o,
        head: `segment`,
        under: 0.2,
        over: 0.14,
        deep: 0.32,
        spandrel: `panel`,
        ...i.tier,
      },
    ],
    ground: {
      high: i.high ?? 5,
      bays: s,
      posts: `panel`,
      post: 0.46,
      look: o,
      cap: `simple`,
      capHigh: 0.45,
      doors: i.doors ?? Re(s),
      ...Fe(i.shop, s),
      ...i.ground,
    },
    crown: { kind: `bracketed`, high: 1.2, look: a, ...i.crown },
    ...i.front,
  };
}
function I(e, t, n, r, i, a = {}) {
  let o = k(a.metal ?? [66, 70, 66]),
    s = a.baseFloors ?? 2,
    c = a.topFloors ?? 2,
    l = a.ground?.bays ?? Math.max(2, i.length > 1 ? i.length : Math.round(i[0])),
    u = {
      groups: i,
      pier: 1.1,
      mull: 0.3,
      mullLook: o,
      mullKind: `flat`,
      deep: 0.42,
      spandrel: `iron`,
      giant: !0,
      pierOut: 0.14,
    };
  return {
    wall: t,
    trim: n,
    sash: a.sash ?? Le,
    tiers: [
      {
        ...u,
        floors: s,
        wall: e,
        pierKind: `banded`,
        cap: `modillion`,
        capHigh: 0.75,
        high: 1.04,
        ...a.tier,
      },
      {
        ...u,
        floors: r - 1 - s - c,
        pierKind: `plain`,
        under: 0.22,
        over: 0.06,
        cap: `simple`,
        capHigh: 0.5,
        ...a.mid,
      },
      {
        ...u,
        floors: c,
        pierKind: `corinthian`,
        arcade: !0,
        under: 0.16,
        over: 0.08,
        ...a.topTier,
      },
    ],
    ground: {
      high: a.high ?? 5.6,
      bays: l,
      posts: `panel`,
      post: 0.9,
      look: e,
      wall: e,
      cap: `dentil`,
      capHigh: 0.6,
      doors: a.doors ?? Re(l),
      ...Fe(a.shop, l),
      ...a.ground,
    },
    crown: { kind: `deep`, high: 1.9, look: n, ...a.crown },
    ...a.front,
  };
}
function Ie(e, t, n, r = {}) {
  let i = k(r.iron ?? [74, 78, 74], 0.55),
    a = r.ground?.bays ?? Math.max(2, Math.round(n * 0.75));
  return {
    wall: e,
    trim: O(`stone.limestone`, [176, 166, 148], 0.6),
    sash: r.sash ?? Le,
    tiers: [
      {
        floors: t,
        groups: [n],
        pier: 0.6,
        pierKind: `plain`,
        pierOut: 0,
        mull: 0.9,
        mullKind: `none`,
        head: `lintel`,
        under: 0.2,
        over: 0.2,
        deep: 0.24,
        panes: [2, 1],
        glass: { room: `loft`, blinds: 0.3 },
        ...r.tier,
      },
    ],
    ground: {
      high: r.high ?? 4.6,
      bays: a,
      posts: `doric`,
      post: 0.4,
      out: 0.12,
      look: i,
      cap: `simple`,
      capHigh: 0.36,
      doors:
        r.doors ??
        Object.fromEntries(
          Array.from({ length: a }, (e, t) => [
            t,
            t % 3 == 0 ? `shutter` : t % 3 == 1 ? `dock` : `shop`,
          ]),
        ),
      ...Fe(r.shop, a),
      ...r.ground,
    },
    crown: { kind: `simple`, high: 0.7, ends: !1, ...r.crown },
    escape: n > 3 && n % 2 == 0,
    ...r.front,
  };
}
function L(e, t, n = {}, r = {}, i = {}) {
  let a = e.ground ? { ...e.ground, signs: [], awning: void 0, ...n } : void 0;
  return {
    ...e,
    pediments: void 0,
    more: void 0,
    tiers: e.tiers.map((e, n) => ({
      ...e,
      ...r,
      groups: t[Math.min(n, t.length - 1)] ?? e.groups,
    })),
    ground: a,
    crown: e.crown ? { ...e.crown, urns: void 0 } : void 0,
    ...i,
  };
}
var Le, Re, R;
function ze() {
  return (ze = t(() => {
    (M(),
      (Le = [40, 40, 40]),
      (Re = (e, t = 0) =>
        e < 3 ? { [e - 1]: `doors` } : { [t]: `lobby`, [Math.floor(e / 2)]: `doors` }),
      (R = (e, t = 0.45) =>
        O(
          e[0] > 165 && e[1] > e[0] * 0.74
            ? `brick.buff`
            : e[0] - e[2] > 70
              ? `brick.face`
              : e[0] > 165
                ? `brick.buff`
                : `brick.old`,
          e[0] > 165 && e[1] > e[0] * 0.74 ? [e[0], e[1] * 1.01, e[2] * 1.1] : e,
          t,
        )));
  }))();
}
function Be(e, t, n, r, i, a, o = 0.86) {
  (D(
    e,
    [
      [t, r + o],
      [n, r + o],
    ],
    0.05,
    i,
  ),
    D(
      e,
      [
        [t, r + o * 0.32],
        [n, r + o * 0.32],
      ],
      0.03,
      i,
    ));
  let s = Math.round((n - t) / (a ? 0.2 : 0.3));
  for (let a = 0; a <= s; a++) {
    let c = t + ((n - t) * a) / s;
    D(
      e,
      [
        [c, r],
        [c, r + o],
      ],
      a % 5 ? 0.02 : 0.045,
      i,
      a % 5 == 0,
    );
  }
  if (a)
    for (let a = t + 0.5; a < n - 0.3; a += 1)
      (D(e, j(a - 0.22, r + o * 0.66, 0.2, o * 0.22, 0, Math.PI * 1.6, 7), 0.032, i + 0.01, !1),
        D(
          e,
          j(a + 0.22, r + o * 0.66, 0.2, o * 0.22, Math.PI, -Math.PI * 0.6, 7),
          0.032,
          i + 0.01,
          !1,
        ));
}
var Ve, He, Ue, We, Ge, Ke, qe, Je, Ye, Xe, Ze, Qe, $e, et, tt, nt, rt, it, at, ot;
function st() {
  return (st = t(() => {
    (M(),
      Pe(),
      ze(),
      (Ve = (e, t = 0.18) => O(`stone.limestone`, e, t)),
      (He = (e, t = 0.4) => O(`terracotta`, e, t)),
      (Ue = { surface: `paint.gloss`, tint: [40, 42, 42], wear: 0.3 }),
      (We = (() => {
        let e = [222, 208, 178],
          t = k(e, 0.28),
          n = 0.62,
          r = 0.96,
          i = (e) => (i, a, o) => {
            if (i.lod > 0) return;
            let { bays: s } = me(a, [e], n, r),
              c = x(i, t),
              l = o.floors[1] - o.floors[0],
              u = i.use(t);
            for (let e = 0; e < 4; e++) {
              let n = o.floors[e],
                r = n + 0.26 * l,
                a = n + l * 0.94 - 0.372 - s[0].w / 2;
              for (let o of s) {
                for (let e of [o.x - 0.1, o.x + o.w + 0.1])
                  te(i, t, e, r, a + 0.02, 0.078, `plain`);
                e < 2 &&
                  u.arch(o.x + o.w / 2, a + 0.02, o.w, o.w / 2, {
                    ring: 0.17,
                    out: 0.1,
                    keystone: !0,
                  });
                for (let e of [-1, 1]) {
                  let t = o.x + o.w / 2 + e * (o.w / 2 + 0.02),
                    n = a + o.w / 2 - 0.02;
                  S(
                    c,
                    [t - 0.1, n - 0.16, 0.012],
                    [t + 0.1, n - 0.16, 0.012],
                    [t + 0.12, n + 0.1, 0.05],
                    [t - 0.12, n + 0.1, 0.05],
                  );
                }
                w(
                  c,
                  o.x + o.w / 2 - 0.28,
                  o.x + o.w / 2 + 0.28,
                  n + l - 0.4,
                  n + l - 0.2,
                  0,
                  0.14,
                  { over: !1 },
                );
              }
            }
            for (let e of s) {
              let t = e.x + e.w / 2;
              (w(c, t - 0.5, t + 0.5, o.top - 0.02, o.top + 0.16, 0, 0.09, { over: !1 }),
                u
                  .at(t, o.top + 0.3, 0.08)
                  .turn(0, -Math.PI / 2)
                  .lathe(
                    0,
                    0,
                    0,
                    [
                      [0.17, 0],
                      [0.14, 0.09],
                      [0, 0.14],
                    ],
                    8,
                  ));
            }
            e === 9 && i.use(t).clock(a / 2, o.floors[0] + l * 0.96, 0.32, 0.42);
          },
          a = {
            ...N(e, 4, [9], {
              high: 5.3,
              crown: { kind: `bracketed`, high: 1.55, ends: !1 },
              tier: {
                pier: n,
                pierKind: `corinthian`,
                pierOut: 0.2,
                mull: r,
                mullKind: `fluted`,
                mullTall: !0,
                head: `arch`,
                trimHead: !0,
                under: 0.26,
                over: 0.06,
                band: 0.62,
                spandrel: `balusters`,
                deep: 0.36,
                sash: [58, 48, 40],
              },
              ground: {
                bays: 9,
                post: 0.44,
                posts: `fluted`,
                capHigh: 0.62,
                fascia: 0.6,
                cap: `modillion`,
                doors: { 4: `doors` },
                frame: [50, 42, 36],
              },
              shop: [
                {
                  text: `STOOTHOFF & CO.  CHINA  SILVER  CHANDELIERS`,
                  from: 1,
                  to: 7,
                  board: [44, 36, 30],
                  ink: [226, 196, 130],
                  high: 0.44,
                },
              ],
            }),
            more: i(9),
          };
        return {
          id: `haughwout-building`,
          name: `Iron store at Broome Street`,
          party: R([140, 88, 72], 0.6),
          fronts: {
            B: a,
            O: {
              ...L(a, [[14]], {
                bays: 14,
                doors: { 4: `doors`, 12: `lobby` },
                signs: [
                  {
                    from: 0,
                    to: 4,
                    text: `CHINA  GLASS  SILVER`,
                    board: [44, 36, 30],
                    ink: [226, 196, 130],
                    high: 0.44,
                  },
                  {
                    from: 8,
                    to: 11,
                    text: `STOOTHOFF & CO.`,
                    board: [44, 36, 30],
                    ink: [226, 196, 130],
                    high: 0.44,
                  },
                ],
              }),
              more: i(14),
            },
          },
        };
      })()),
      (Ge = (() => {
        let e = [150, 108, 84],
          t = R([142, 70, 52]),
          n = F(t, e, 4, [2], {
            high: 5.4,
            tier: {
              pier: 0.85,
              pierKind: `banded`,
              pierOut: 0.3,
              giant: !0,
              mull: 0.5,
              mullKind: `flat`,
              mullLook: O(`stone.brownstone`, e),
              head: `arch`,
              spandrel: `rosette`,
              trim: O(`stone.brownstone`, e),
            },
            crown: {
              kind: `bracketed`,
              high: 1.1,
              parapet: 3.4,
              look: He([150, 88, 66]),
              ends: !1,
            },
            ground: {
              bays: 2,
              look: O(`stone.brownstone`, [138, 98, 78]),
              posts: `rustic`,
              post: 0.9,
            },
            shop: { text: `MADEFAIR`, board: [34, 34, 34], from: 1, to: 1 },
          }),
          r = (n) => (r, i, a) => {
            let o = a.top + 1.1,
              s = 3.2;
            if (
              (r.use({ surface: `roof.slate`, wear: 0.5 }).face([
                [0, o, -0.5],
                [i, o, -0.5],
                [i, o + s, -1.5],
                [0, o + s, -1.5],
              ]),
              r.lod !== 2)
            )
              for (let [i, a] of n) {
                let n = r.at(0, 0, -0.35);
                (n.use(t).wall(
                  i - a / 2,
                  i + a / 2,
                  o,
                  o + s * 0.78,
                  [0, 1].map((t) => ({
                    x: i - a / 2 + 0.3 + t * ((a - 0.3) / 2),
                    y: o + 0.4,
                    w: (a - 0.9) / 2,
                    h: 1.7,
                    head: `arch`,
                    depth: 0.14,
                    fill: `fixed`,
                    panes: [1, 2],
                    frame: Ue,
                    trim: He(e),
                    sill: !1,
                  })),
                ),
                  n
                    .use(He([158, 96, 72]))
                    .at(0, 0, -0.2)
                    .pediment(i, o + s * 0.78, a + 0.4, 1.1, 0.36, { round: a > 4 }),
                  r.use(t).face([
                    [i - a / 2, o, -1.3],
                    [i - a / 2, o, -0.35],
                    [i - a / 2, o + s * 0.78, -0.35],
                    [i - a / 2, o + s * 0.78, -1.3],
                  ]),
                  r.use(t).face([
                    [i + a / 2, o, -0.35],
                    [i + a / 2, o, -1.3],
                    [i + a / 2, o + s * 0.78, -1.3],
                    [i + a / 2, o + s * 0.78, -0.35],
                  ]));
              }
          },
          i = (e, t, n, r) => {
            let i = e.at(t, r, n);
            (i.use(He([150, 92, 70])).box(0, 0, 0, 1.1, 1.5, 1.1, [`bottom`]),
              i.use(`copper.green`).box(0, 1.5, 0, 1.34, 0.12, 1.34, []),
              i.use(`copper.green`).lathe(
                0,
                1.62,
                0,
                [
                  [0.62, 0],
                  [0.6, 0.25],
                  [0.42, 0.62],
                  [0.14, 0.9],
                  [0.05, 1.1],
                  [0.05, 1.5],
                  [0, 1.55],
                ],
                10,
              ));
          },
          a = L(n, [[2, 2, 3, 2, 2]], {
            bays: 7,
            posts: `rustic`,
            post: 0.9,
            doors: { 3: `doors`, 6: `lobby` },
            signs: [{ from: 0, to: 1, text: `MADEFAIR`, board: [34, 34, 34] }],
          });
        return {
          name: `486 Broadway`,
          parapet: 0.2,
          house: !1,
          party: t,
          fronts: {
            B: { ...n, more: r([[3.35, 4.6]]) },
            O: {
              ...a,
              more: r([
                [3.4, 4.6],
                [15.2, 6.4],
                [27, 4.6],
              ]),
            },
            C: { ...a, tiers: a.tiers.map((e) => ({ ...e, groups: [3] })), more: void 0 },
          },
          more: (e, t, n) => {
            if (t === 2) return;
            let r = n.ring.findIndex((e) => e[4] === `O`),
              a = n.ring[r],
              o = n.ring[(r + 1) % n.ring.length],
              s = Math.hypot(o[0] - a[0], o[1] - a[1]),
              c = (o[0] - a[0]) / s,
              l = (o[1] - a[1]) / s;
            for (let t of [0.9, 5.9, s - 5.9, s - 0.9])
              i(e, a[0] + c * t + l * 0.75, a[1] + l * t - c * 0.75, n.high - 3.4);
          },
        };
      })()),
      (Ke = (() => {
        let e = [228, 224, 212],
          t = k(e),
          n = N(e, 4, [3, 3, 3], {
            high: 4.7,
            crown: { kind: `simple`, high: 0.55, ends: !1 },
            ground: {
              bays: 6,
              look: k([134, 124, 114]),
              posts: `plain`,
              doors: { 1: `doors`, 4: `doors`, 5: `lobby` },
            },
            shop: [
              { text: `PITPAT`, banners: 1, from: 0, to: 2, board: [20, 20, 22], high: 0.6 },
              {
                text: `BROOMFIELD & HUNT`,
                from: 3,
                to: 4,
                board: [236, 232, 222],
                ink: [30, 30, 30],
              },
            ],
          }),
          r = [
            {
              floors: 3,
              groups: [3, 3, 3],
              pier: 0.98,
              pierKind: `round`,
              giant: !0,
              pierOut: 0.42,
              mull: 0.2,
              mullKind: `plain`,
              mullGiant: !0,
              under: 0.14,
              over: 0.05,
              spandrel: `iron`,
              deep: 0.4,
            },
            {
              floors: 1,
              high: 0.78,
              groups: [3, 3, 3],
              pier: 0.98,
              pierKind: `panel`,
              pierOut: 0.16,
              mull: 0.34,
              mullKind: `flat`,
              under: 0.16,
              over: 0.1,
              spandrel: `panel`,
              deep: 0.4,
            },
          ];
        return {
          id: `roosevelt-building`,
          name: `White iron lofts near Broome Street`,
          fronts: {
            B: {
              ...n,
              tiers: r,
              more: (e, n, r) => {
                if (e.lod === 2) return;
                let i = r.top;
                if (
                  (e.use(t).sweep(
                    [
                      [0, 0],
                      [n, 0],
                    ],
                    i - 0.95,
                    [
                      [0.04, 0],
                      [0.1, 0.04],
                      [0.1, 0.12],
                      [0.16, 0.35],
                      [0.32, 0.62],
                      [0.62, 0.86],
                      [0.62, 0.95],
                      [0, 0.95],
                    ],
                  ),
                  e.lod > 0)
                )
                  return;
                let a = x(e, t),
                  { piers: o, bays: s } = me(n, [3, 3, 3], 0.98, 0.2),
                  c = r.floors[3];
                for (let e = 0.4; e < n - 0.2; e += 1.02) {
                  let t = [
                    [0.1, 0.1],
                    [0.17, 0.35],
                    [0.34, 0.62],
                    [0.64, 0.86],
                  ];
                  for (let n = 0; n < 3; n++)
                    S(
                      a,
                      [e - 0.05, i - 0.95 + t[n][1], t[n][0] + 0.05],
                      [e + 0.05, i - 0.95 + t[n][1], t[n][0] + 0.05],
                      [e + 0.05, i - 0.95 + t[n + 1][1], t[n + 1][0] + 0.05],
                      [e - 0.05, i - 0.95 + t[n + 1][1], t[n + 1][0] + 0.05],
                    );
                }
                for (let [e, t] of o)
                  for (let r of [-1, 1]) {
                    let i = r < 0 ? e : t,
                      o = s[0].w * 1.02;
                    if (!(i < 0.3 || i > n - 0.3))
                      for (let [e, t] of [
                        [1, 0.14],
                        [0.72, 0.07],
                      ])
                        D(
                          a,
                          j(
                            i + r * o * e,
                            c - o * e * 0.98,
                            o * e,
                            o * e * 0.98,
                            r > 0 ? Math.PI : 0,
                            Math.PI / 2,
                            8,
                          ),
                          t,
                          0.16,
                          !1,
                        );
                  }
              },
            },
            C: Ie(R([150, 86, 66]), 4, 3),
          },
          tank: [-4, -6],
        };
      })()),
      (qe = (() => {
        let e = R([190, 166, 128]),
          t = Ve([196, 180, 150]),
          n = O(`copper.green`, [112, 152, 132], 0.35),
          r = F(e, [198, 182, 152], 5, [2, 2, 2], {
            high: 5.6,
            tier: { wall: t, groups: [2, 2, 2] },
            crown: { kind: `modillion`, high: 1, parapet: 7.4, look: t, ends: !1 },
            ground: {
              bays: 3,
              posts: `panel`,
              post: 0.95,
              look: t,
              wall: t,
              cap: `simple`,
              capHigh: 0.5,
              doors: { 0: `lobby`, 1: `doors` },
            },
            shop: {
              text: `NEW TIDE DENIM BARN`,
              from: 1,
              to: 2,
              board: [30, 34, 30],
              ink: [230, 206, 150],
            },
          }),
          i = [
            {
              floors: 4,
              groups: [2, 2, 2],
              pier: 1.25,
              pierOut: 0.2,
              pierKind: `plain`,
              giant: !0,
              mull: 0.2,
              mullKind: `plain`,
              mullLook: k([70, 84, 74]),
              arcade: !0,
              spandrel: `iron`,
              under: 0.2,
              over: 0.05,
              wall: e,
              trim: t,
              deep: 0.5,
            },
            {
              floors: 1,
              high: 0.8,
              groups: [3, 3, 3],
              pier: 1.05,
              pierOut: 0.1,
              mull: 0.34,
              mullKind: `plain`,
              head: `arch`,
              wall: e,
              trim: t,
              under: 0.22,
              over: 0.12,
            },
          ];
        return {
          id: `new-era-building`,
          name: `Lofts under the copper roof`,
          parapet: 0.1,
          fronts: {
            B: {
              ...r,
              tiers: i,
              more: (e, t, r) => {
                let i = r.top + 1,
                  a = 7.2,
                  o = e.use(n),
                  s = [
                    [-0.15, 0],
                    [-0.2, 2.4],
                    [-0.6, 4.6],
                    [-1.4, 6.2],
                    [-2.5, a],
                  ];
                for (let e = 0; e + 1 < s.length; e++)
                  o.face([
                    [0, i + s[e][1], s[e][0]],
                    [t, i + s[e][1], s[e][0]],
                    [t, i + s[e + 1][1], s[e + 1][0]],
                    [0, i + s[e + 1][1], s[e + 1][0]],
                  ]);
                for (let e of [0, t])
                  o.face(
                    (e ? [...s, [-2.5, 0]] : [...s, [-2.5, 0]].reverse()).map(([t, n]) => [
                      e,
                      i + n,
                      t,
                    ]),
                  );
                if (
                  (o.face([
                    [0, i + a, -2.5],
                    [t, i + a, -2.5],
                    [t, i + a, -4],
                    [0, i + a, -4],
                  ]),
                  e.lod !== 2)
                ) {
                  for (let r = 0; r < 3; r++) {
                    let a = (t * (r + 0.5)) / 3,
                      o = r === 1 ? 3.6 : 3,
                      s = e.at(0, 0, 0.06).use(n);
                    (s.wall(
                      a - o / 2,
                      a + o / 2,
                      i + 0.05,
                      i + 3.3,
                      [0, 1].map((e) => ({
                        x: a - o / 2 + 0.28 + e * ((o - 0.42) / 2 + 0.06),
                        y: i + 0.5,
                        w: (o - 0.7) / 2,
                        h: 2.3,
                        fill: `fixed`,
                        panes: [1, 2],
                        depth: 0.16,
                        frame: Ue,
                        sill: !1,
                      })),
                    ),
                      s
                        .at(0, 0, -0.2)
                        .pediment(a, i + 3.3, o + 0.5, 1.3, 0.42, { round: r === 1 }));
                    for (let e of [a - o / 2, a + o / 2])
                      s.face(
                        e < a
                          ? [
                              [e, i, -1.2],
                              [e, i, 0],
                              [e, i + 3.3, 0],
                              [e, i + 3.3, -1.2],
                            ]
                          : [
                              [e, i, 0],
                              [e, i, -1.2],
                              [e, i + 3.3, -1.2],
                              [e, i + 3.3, 0],
                            ],
                      );
                    let c = e.at(a, i + 4.75, -0.62);
                    (c
                      .use(n)
                      .wall(-0.75, 0.75, 0, 1.5, [
                        {
                          x: -0.42,
                          y: 0.2,
                          w: 0.84,
                          h: 1.05,
                          head: `arch`,
                          fill: `fixed`,
                          depth: 0.12,
                          frame: Ue,
                          sill: !1,
                        },
                      ]),
                      c.use(n).at(0, 0, -0.2).pediment(0, 1.5, 1.8, 0.6, 0.3));
                    for (let e of [-0.75, 0.75])
                      c.use(n).face(
                        e < 0
                          ? [
                              [e, 0, -1.3],
                              [e, 0, 0],
                              [e, 1.5, 0],
                              [e, 1.5, -1.3],
                            ]
                          : [
                              [e, 0, 0],
                              [e, 0, -1.3],
                              [e, 1.5, -1.3],
                              [e, 1.5, 0],
                            ],
                      );
                  }
                  if (e.lod === 0) {
                    let r = x(e, n);
                    for (let e = 0.6; e < t; e += 0.75)
                      for (let t = 1; t + 1 < s.length; t++)
                        S(
                          r,
                          [e - 0.025, i + s[t][1], s[t][0] + 0.04],
                          [e + 0.025, i + s[t][1], s[t][0] + 0.04],
                          [e + 0.025, i + s[t + 1][1], s[t + 1][0] + 0.04],
                          [e - 0.025, i + s[t + 1][1], s[t + 1][0] + 0.04],
                        );
                  }
                }
              },
            },
            M: Ie(R([176, 140, 104]), 7, 6),
          },
        };
      })()),
      (Je = (() => {
        let e = [52, 68, 58],
          t = k(e, 0.35),
          n = He([108, 72, 62]),
          r = He([142, 104, 88]),
          i = R([132, 78, 62]),
          a = (a, o) => (s, c, l, u) => {
            let d = l.ground,
              f = u - 1.2,
              p = (f - d) / 11,
              m = o,
              h = c - o,
              g = (m + h) / 2,
              _ = s.lod === 0,
              v = k(A(e, 0.8)),
              y = d + p * 9.35,
              b = y - p * 0.1,
              S = Math.min((h - m) * 0.24, p * 1.25);
            for (let e of [0, 1]) {
              let a = e ? h : 0,
                o = e ? c : m,
                l = [];
              for (let e = 0; e < 11; e++)
                l.push({
                  x: (a + o) / 2 - 0.56,
                  y: d + e * p + 0.62,
                  w: 1.12,
                  h: p - 1.25,
                  depth: 0.24,
                  fill: e > 4 ? `fixed` : `sash`,
                  panes: e > 4 ? [2, 2] : [2, 1],
                  frame: v,
                  sill: !1,
                  glass: { room: `loft` },
                });
              if ((s.use(i).wall(a, o, d, f, l, { thick: 0.3 }), s.lod > 0)) continue;
              let u = x(s, n),
                g = x(s, r),
                _ = x(s, t);
              for (let e = 0; e < 11; e++) {
                let t = d + e * p,
                  n = (a + o) / 2;
                (T(u, a + 0.3, o - 0.3, t + 0.22, t + p - 0.1, 0.002, 0.14, 0.05),
                  w(g, n - 0.8, n + 0.8, t + p - 0.6, t + p - 0.28, 0, 0.07),
                  w(g, n - 0.74, n - 0.56, t + 0.62, t + p - 0.62, 0, 0.045, {
                    over: !1,
                    under: !1,
                  }),
                  w(g, n + 0.56, n + 0.74, t + 0.62, t + p - 0.62, 0, 0.045, {
                    over: !1,
                    under: !1,
                  }),
                  w(_, a, o, t - 0.09, t + 0.13, 0, 0.1));
              }
              for (let e of [a, o - 0.2]) {
                w(_, e, e + 0.2, d, f, 0, 0.13, { under: !1, over: !1 });
                for (let t = d + 0.3; t < d + p * 4; t += 0.42)
                  for (let n of [0.05, 0.15])
                    w(_, e + n - 0.015, e + n + 0.015, t, t + 0.03, 0.13, 0.145, { under: !1 });
              }
            }
            let ee = s.at(0, 0, -0.62),
              C = y + S * 0.4,
              te = (h - m) / a,
              ne = [];
            for (let e = 0; e < 10; e++)
              for (let t = 0; t < a; t++)
                ne.push({
                  x: m + t * te + 0.07,
                  y: d + e * p + 0.66,
                  w: te - 0.14,
                  h: p - 0.72,
                  depth: 0.1,
                  fill: `fixed`,
                  panes: [1, 2],
                  frame: v,
                  sill: !1,
                  glass: { room: `loft`, blinds: 0.1 },
                });
            (ee.use(t).wall(m, h, d, d + 10 * p, ne, { thick: 0.14 }),
              s.use(t).face([
                [m, d, 0],
                [m, d, -0.62],
                [m, C, -0.62],
                [m, C, 0],
              ]),
              s.use(t).face([
                [h, d, -0.62],
                [h, d, 0],
                [h, C, 0],
                [h, C, -0.62],
              ]));
            let re = j(g, b, (h - m) / 2, S, Math.PI, 0, _ ? 18 : 6),
              ie = s.use(i);
            for (let e = 0; e + 1 < re.length; e++) {
              let n = re[e],
                r = re[e + 1];
              (ie.face([
                [n[0], n[1], 0],
                [r[0], r[1], 0],
                [r[0], d + 10 * p, 0],
                [n[0], d + 10 * p, 0],
              ]),
                s.use(t).face([
                  [r[0], r[1], 0],
                  [n[0], n[1], 0],
                  [n[0], n[1], -0.62],
                  [r[0], r[1], -0.62],
                ]));
            }
            let ae = [];
            for (let e = 0; e < a + 1; e++) {
              let t = (h - m) / (a + 1);
              ae.push({
                x: m + e * t + 0.16,
                y: d + 10 * p + 0.9,
                w: t - 0.32,
                h: p - 1.3,
                depth: 0.2,
                fill: `fixed`,
                panes: [1, 2],
                frame: v,
                sill: !1,
              });
            }
            (s.use(i).wall(m, h, d + 10 * p, f, ae, { thick: 0.24 }),
              s.use(t).cornice(
                [
                  [0, 0],
                  [c, 0],
                ],
                f,
                `simple`,
                0.7,
              ),
              s.use(t).wall(0, c, f + 0.7, u, []));
            let E = d + 10 * p + 0.35,
              O = 1.5;
            if ((s.use(t).box(g, E, O / 2, c, 0.16, O, [`back`]), s.lod === 2)) return;
            if (!_) {
              for (let e = 1; e < 10; e++)
                s.use(t).box(g, d + e * p + 0.08, 0.12, h - m, 0.5, 0.1, [`back`]);
              return;
            }
            let M = x(s, t),
              oe = x(s, t, `near`);
            for (let e of [
              0.25,
              o - 0.15,
              ...Array.from({ length: a - 1 }, (e, t) => m + (t + 1) * te),
              c - o + 0.15,
              c - 0.25,
            ]) {
              let n = x(s.at(e, 0, 0, Math.PI / 2), t, `near`);
              (D(n, j(0, E, 1.42, 1.6, 0, -Math.PI / 2, 8), 0.09, 0),
                D(n, j(0.62, E - 0.42, 0.3, 0.3, 0, Math.PI * 2, 10), 0.045, 0));
            }
            for (let e of [0.94, 0.8])
              D(
                M,
                j(g, b - 0.02, ((h - m) / 2) * e, S * e, Math.PI, 0, 18),
                e > 0.9 ? 0.14 : 0.07,
                -0.1,
                !1,
              );
            for (let e = 1; e < 12; e++) {
              let t = Math.PI * (1 - e / 12);
              D(
                M,
                [
                  [g + Math.cos(t) * ((h - m) / 2) * 0.8, b + Math.sin(t) * S * 0.8],
                  [g + Math.cos(t) * ((h - m) / 2) * 0.94, b + Math.sin(t) * S * 0.94],
                ],
                0.05,
                -0.1,
                !1,
              );
            }
            for (let e = 0; e < 10; e++) {
              let t = d + e * p + 0.12,
                n = m + 0.05,
                r = h - 0.05,
                i = 0.34;
              (w(oe, n, r, t - 0.08, t, -0.62, i), Be(oe, n, r, t, i, e < 5));
              for (let e of [0, 1]) {
                let n = e ? (h + c) / 2 : m / 2;
                (w(oe, n - 0.72, n + 0.72, t + 0.4, t + 0.46, 0, 0.36),
                  Be(oe, n - 0.72, n + 0.72, t + 0.46, 0.36, !1, 0.62));
              }
            }
          },
          o = {
            wall: i,
            trim: r,
            tiers: [{ floors: 11 }],
            ground: {
              high: 5.6,
              bays: 3,
              posts: `panel`,
              post: 0.6,
              look: t,
              wall: t,
              cap: `simple`,
              capHigh: 0.4,
              doors: { 0: `lobby`, 1: `doors` },
              frame: A(e, 0.6),
              signs: [
                {
                  from: 1,
                  to: 2,
                  text: `TAMBOUR  SEWING  MACHINES`,
                  board: [30, 44, 38],
                  ink: [224, 192, 116],
                },
              ],
              glass: { room: `shop` },
            },
            draw: a(5, 2.6),
          };
        return {
          id: `little-singer-building`,
          name: `Lofts with green balconies`,
          party: R([150, 92, 72], 0.6),
          fronts: {
            B: o,
            P: {
              ...o,
              ground: {
                ...o.ground,
                bays: 2,
                doors: { 0: `doors`, 1: `lobby` },
                signs: [
                  {
                    from: 0,
                    to: 0,
                    text: `PRANZA CAFF\u00c8`,
                    board: [30, 44, 38],
                    ink: [224, 192, 116],
                  },
                ],
              },
              draw: a(3, 2.4),
            },
          },
          tank: [4, 4],
        };
      })()),
      (Ye = (() => {
        let e = O(`stone.granite`, [172, 168, 160], 0.45),
          t = k([112, 118, 114]),
          n = [4, 4, 4],
          r = {
            groups: n,
            pier: 1.5,
            pierOut: 0.3,
            pierKind: `quoin`,
            giant: !0,
            mull: 0.26,
            mullKind: `plain`,
            mullLook: t,
            spandrel: `iron`,
            under: 0.2,
            over: 0.05,
            deep: 0.5,
            cap: `simple`,
            capHigh: 0.45,
          };
        return {
          id: `rouss-building`,
          name: `Granite lofts`,
          parapet: 1,
          fronts: {
            B: {
              ...I(e, e, e, 9, n, {
                high: 5.8,
                ground: {
                  flag: `us`,
                  bays: 9,
                  post: 0.8,
                  posts: `panel`,
                  look: e,
                  wall: e,
                  doors: { 1: `doors`, 4: `lobby`, 7: `doors` },
                },
                shop: [
                  {
                    text: `TH\u00c9LIA`,
                    banners: 2,
                    from: 0,
                    to: 3,
                    board: [18, 18, 20],
                    high: 0.6,
                  },
                  { text: `THE LOG ROOM`, from: 5, to: 8, board: [30, 44, 60] },
                ],
              }),
              tiers: [
                { ...r, floors: 1, spandrel: `balusters` },
                { ...r, floors: 2 },
                { ...r, floors: 2 },
                { ...r, floors: 2 },
                { ...r, floors: 2, pierKind: `corinthian`, cap: `none` },
              ],
              crown: { kind: `bracketed`, high: 1.6, parapet: 0.5, look: t },
              more: (t, n, r) => {
                let i = r.top + 1.6;
                for (let r of [5.1, n - 5.1]) {
                  let n = 8.6,
                    a = 6.6;
                  if (
                    (t
                      .at(0, 0, -0.7)
                      .use(e)
                      .face([
                        [r - n / 2, i, 0],
                        [r + n / 2, i, 0],
                        [r, i + a, 0],
                      ]),
                    t.use(`roof.slate`).face([
                      [r - n / 2, i, -7],
                      [r - n / 2, i, -0.7],
                      [r, i + a, -0.7],
                      [r, i + a, -7],
                    ]),
                    t.use(`roof.slate`).face([
                      [r + n / 2, i, -0.7],
                      [r + n / 2, i, -7],
                      [r, i + a, -7],
                      [r, i + a, -0.7],
                    ]),
                    t.use(e).face([
                      [r + n / 2, i, -7],
                      [r - n / 2, i, -7],
                      [r, i + a, -7],
                    ]),
                    t.lod > 1)
                  )
                    continue;
                  let o = t.at(0, 0, -0.66);
                  (o.use(e).wall(
                    r - 2.2,
                    r + 2.2,
                    i + 0.2,
                    i + 2.9,
                    [-1, 0, 1].map((e) => ({
                      x: r + e * 1.35 - 0.5,
                      y: i + 0.55,
                      w: 1,
                      h: 1.9,
                      depth: 0.2,
                      fill: `fixed`,
                      panes: [1, 2],
                      frame: Ue,
                      sill: !1,
                    })),
                  ),
                    o.use(e).pediment(r, i + 2.9, 4.9, 1.2, 0.3));
                }
                (t
                  .use(e)
                  .at(0, 0, -0.3)
                  .pediment(n / 2, i, 8, 2, 0.5, { round: !0 }),
                  t.lod === 0 &&
                    t.sign(n / 2, i + 0.75, 0.21, 4.6, 0.6, {
                      text: `ANNO 1889`,
                      ink: [70, 66, 60],
                      board: null,
                    }));
              },
            },
            M: Ie(R([160, 96, 74]), 9, 12, { iron: [96, 70, 60] }),
          },
          tank: [4, -10],
        };
      })()),
      (Xe = (() => {
        let e = O(`steel.painted`, [226, 224, 216], 0.2),
          t = O(`steel.painted`, [158, 48, 40], 0.25),
          n = O(`steel.painted`, [52, 82, 68], 0.25);
        return {
          name: `557 Broadway`,
          parapet: 0.5,
          house: !1,
          fronts: {
            B: {
              wall: n,
              trim: e,
              tiers: [{ floors: 9 }],
              ground: {
                high: 6.4,
                bays: 3,
                posts: `none`,
                post: 1.1,
                look: e,
                wall: n,
                cap: `none`,
                doors: { 1: `doors` },
                frame: [46, 70, 60],
                signs: [
                  {
                    from: 0,
                    to: 0,
                    text: `SCHOLARIUM`,
                    banners: 1,
                    board: [186, 34, 34],
                    high: 0.7,
                  },
                  { from: 2, to: 2, text: `BOOKS  TOYS  CLUBS`, board: [186, 34, 34] },
                ],
              },
              draw: (r, i, a, o) => {
                let s = a.ground,
                  c = (o - 1.6 - s) / 9,
                  l = 0.58,
                  u = [0.75, (i + 0.75) / 3, (2 * i - 0.75) / 3, i - 0.75],
                  d = [];
                for (let e = 0; e < 9; e++)
                  for (let t = 0; t < 3; t++)
                    for (let r = 0; r < 2; r++) {
                      let i = u[t] + l + 0.05,
                        a = (u[t + 1] - l - 0.05 - i - 0.16) / 2;
                      d.push({
                        x: i + r * (a + 0.16),
                        y: s + e * c + 0.72,
                        w: a,
                        h: c - 0.78,
                        depth: 0.14,
                        fill: `fixed`,
                        panes: [2, 2],
                        frame: n,
                        sill: !1,
                        glass: { room: `office` },
                      });
                    }
                if ((r.use(n).wall(0, i, s, o, d, { thick: 0.2 }), r.lod !== 2)) {
                  for (let e = 0; e <= 9; e++) {
                    let n = s + e * c,
                      a = r.use(t);
                    (a.box(i / 2, n + 0.02, 0.3, i, 0.08, 0.56, [`back`]),
                      a.box(i / 2, n + 0.1, 0.22, i, 0.42, 0.14, [`back`, `top`, `bottom`]),
                      a.box(i / 2, n + 0.52, 0.3, i, 0.08, 0.56, [`back`]));
                  }
                  for (let t = 0; t < 9; t++)
                    for (let n of u)
                      r.use(e).lathe(
                        n,
                        s + t * c + 0.6,
                        0.05,
                        [
                          [l, 0],
                          [l, c - 0.58],
                        ],
                        24,
                        [-Math.PI / 2, Math.PI / 2],
                      );
                  r.use(e).box(i / 2, o - 1, 0.45, i, 1, 0.9, [`back`]);
                }
              },
              more: void 0,
            },
            M: {
              ...N([150, 62, 50], 8, [2, 2], {
                high: 6.4,
                tier: {
                  mullKind: `flat`,
                  head: `segment`,
                  rise: 0.5,
                  pierKind: `plain`,
                  pier: 0.9,
                  pierOut: 0.4,
                  giant: !0,
                  spandrel: `iron`,
                  fill: `fixed`,
                  panes: [3, 2],
                  band: 0.4,
                },
                crown: { kind: `simple`, high: 0.8, ends: !1 },
                ground: { bays: 2, posts: `plain`, doors: { 0: `dock` } },
              }),
            },
          },
        };
      })()),
      (Ze = [230, 229, 219]),
      (Qe = (e, t, n) => {
        let r = N(Ze, 5, e, {
            high: 5.2,
            ground: { bays: t, look: k([219, 219, 209]), posts: `corinthian` },
            crown: { kind: `bracketed`, high: 1.5 },
            shop: n,
          }),
          i = {
            groups: e,
            pier: 0.95,
            pierOut: 0.26,
            pierKind: `corinthian`,
            giant: !0,
            mull: 0.34,
            mullKind: `flat`,
            spandrel: `panel`,
            under: 0.17,
            over: 0.1,
            deep: 0.34,
            cap: `simple`,
            capHigh: 0.4,
            sash: [34, 39, 42],
          };
        return {
          ...r,
          tiers: [
            { ...i, floors: 1 },
            { ...i, floors: 2 },
            { ...i, floors: 2, cap: `none` },
          ],
        };
      }),
      ($e = Qe([6], 4, {
        text: `\u00c9COLE DE CUISINE`,
        from: 0,
        to: 3,
        board: [236, 234, 226],
        ink: [30, 40, 80],
      })),
      (et = {
        name: `462 Broadway`,
        fronts: {
          B: $e,
          G: L($e, [[6, 6, 6, 6]], {
            bays: 15,
            doors: { 3: `doors`, 8: `lobby`, 12: `shutter` },
            signs: [
              {
                from: 0,
                to: 2,
                text: `\u00c9COLE DE CUISINE`,
                board: [236, 234, 226],
                ink: [30, 40, 80],
              },
              { from: 4, to: 7, text: `L\u2019ENCRE RESTAURANT`, board: [30, 40, 80] },
            ],
          }),
          C: L($e, [[6]], { bays: 4, doors: { 0: `dock`, 2: `shutter` } }, { pierKind: `doric` }),
        },
        tank: [12, 2],
      }),
      (tt = {
        name: `464 Broadway`,
        fronts: {
          B: L($e, [[6]], {
            bays: 4,
            doors: { 1: `doors`, 3: `lobby` },
            signs: [{ from: 0, to: 2, text: `DESK & DRAFTING`, board: [228, 120, 40] }],
          }),
          C: L($e, [[6]], { bays: 4, doors: { 1: `dock`, 3: `shutter` } }, { pierKind: `doric` }),
        },
      }),
      (nt = (() => {
        let e = O(`steel.painted`, [70, 78, 86], 0.2),
          t = N([70, 78, 86], 6, [1, 1, 1, 1], {
            high: 5.4,
            tier: {},
            ground: { bays: 4, posts: `none`, post: 0.3, cap: `none` },
            crown: { kind: `coping`, high: 0.25, ends: !1 },
            shop: { text: `GALERIE MERCER`, from: 2, to: 3, board: [22, 26, 34] },
          }),
          n = (t, n, r, i, a) => {
            let o = (28 - r.ground) / 6,
              s = Math.max(2, Math.round(n / 5.2)),
              c = n / s;
            t.use(e).curtain(0, n, r.ground, 28, c / 2, o, {
              spandrel: 0.34,
              frame: e,
              mullion: 0.09,
              glass: { room: `loft`, blinds: 0.2, tint: [196, 214, 232] },
            });
            let l = t.at(0, 0, -7);
            l.use(e).curtain(5, n - 5, 28, i, c / 2, o, {
              spandrel: 0.3,
              frame: e,
              glass: { room: `home`, tint: [190, 208, 230] },
            });
            {
              let e = a.left ? 7 : 0;
              t.use(`roof.gravel`).face([
                [e, 28, 0],
                [n, 28, 0],
                [n, 28, -7],
                [e, 28, -7],
              ]);
            }
            for (let t of [5, n - 5])
              l.use(e).face(
                t === 5
                  ? [
                      [t, 28, -9],
                      [t, 28, 0],
                      [t, i, 0],
                      [t, i, -9],
                    ]
                  : [
                      [t, 28, 0],
                      [t, 28, -9],
                      [t, i, -9],
                      [t, i, 0],
                    ],
              );
            if (t.lod === 2) return;
            let u = x(t, { surface: `steel.painted`, tint: [150, 40, 48], wear: 0.15 }),
              d = x(t, { surface: `steel.painted`, tint: [46, 74, 140], wear: 0.15 }),
              f = x(t, e);
            for (let e = 0; e < 6; e++)
              for (let t = 0; t < s; t++) {
                let n = r.ground + e * o;
                (e * 7 + t * 3) % 4 == 0
                  ? C(u, t * c + 0.12, t * c + c * 0.24, n + o * 0.36, n + o - 0.08, 0.075)
                  : (e * 5 + t) % 4 == 1 &&
                    C(d, t * c + c * 0.76, (t + 1) * c - 0.12, n + o * 0.36, n + o - 0.08, 0.075);
              }
            for (let e = 0; e <= 6; e++)
              w(f, 0, n, r.ground + e * o - 0.12, r.ground + e * o + 0.1, 0, 0.55);
            for (let e = 0; e <= s; e++)
              w(f, Math.max(0, e * c - 0.14), Math.min(n, e * c + 0.14), 0, 28, 0, 0.3, {
                under: !1,
              });
          },
          r = { ...t, tiers: [{ floors: 6 }], draw: n };
        return {
          name: `465 Broadway`,
          house: !1,
          back: `bare`,
          party: O(`steel.painted`, [84, 92, 100], 0.3),
          parapet: 0.3,
          fronts: {
            B: r,
            G: {
              ...r,
              ground: {
                ...r.ground,
                bays: 10,
                doors: { 4: `lobby`, 1: `doors` },
                signs: [{ from: 0, to: 2, text: `GALERIE MERCER`, board: [22, 26, 34] }],
              },
            },
            M: { ...r, ground: { ...r.ground, signs: [] } },
          },
        };
      })()),
      (rt = (() => {
        let e = I(Ve([176, 168, 146]), R([202, 182, 138]), He([204, 188, 150]), 12, [2, 1, 2], {
            high: 5.6,
            sash: [214, 214, 204],
            metal: [178, 172, 148],
            mid: { spandrel: `panel`, mullKind: `flat` },
            ground: { bays: 3 },
            shop: { text: `AMERICAN HERON`, banners: 1, board: [20, 34, 74], high: 0.6 },
          }),
          t = {
            ...e,
            more: void 0,
            tiers: [{ floors: 11 }],
            ground: {
              ...e.ground,
              bays: 11,
              per: 5.2,
              posts: `none`,
              post: 0.4,
              look: k([52, 54, 60]),
              wall: k([52, 54, 60]),
              cap: `simple`,
              doors: { 2: `doors`, 8: `lobby` },
              signs: [{ from: 0, to: 5, text: `AMERICAN HERON`, board: [20, 34, 74], high: 0.62 }],
            },
            draw: (e, t, n, r) => {
              let i = (r - 1.4 - n.ground) / 11,
                a = Math.max(1, Math.round(t / 5.6)),
                o = t / a;
              e.use(R([178, 156, 118], 0.6)).wall(
                0,
                t,
                n.ground,
                r,
                Array.from({ length: e.lod === 2 ? 0 : 11 * a }, (e, t) => ({
                  x: ((t % a) + 0.5) * o - 0.7,
                  y: n.ground + Math.floor(t / a) * i + 1.1,
                  w: 1.4,
                  h: 2,
                  head: `lintel`,
                  fill: `fixed`,
                  panes: [1, 2],
                  depth: 0.16,
                  frame: k([70, 72, 70]),
                  trim: Ve([176, 168, 146]),
                  glass: { room: `loft`, blinds: 0.3 },
                })),
              );
            },
          };
        return {
          name: `599 Broadway`,
          party: R([178, 156, 118], 0.6),
          fronts: { B: e, W: t, M: Ie(R([186, 160, 120]), 11, 6) },
          tank: [-10, 4],
        };
      })()),
      (it = (() => {
        let e = O(`stone.limestone`, [206, 198, 182], 0.25),
          t = O(`steel.painted`, [64, 62, 58], 0.2),
          n = {
            wall: e,
            trim: e,
            tiers: [{ floors: 9 }],
            ground: {
              high: 5.6,
              bays: 8,
              per: 5.4,
              posts: `none`,
              post: 0.5,
              look: e,
              wall: e,
              cap: `none`,
              doors: { 1: `doors`, 4: `lobby` },
              signs: [
                {
                  from: 0,
                  to: 2,
                  text: `MERIDIAN COFFEE HALL`,
                  trade: `coffee`,
                  board: null,
                  ink: [30, 30, 30],
                },
              ],
            },
            draw: (n, r, i, a) => {
              let o = (a - 0.9 - i.ground) / 9,
                s = Math.max(2, Math.round(r / 3.1));
              if (
                (n
                  .use(t)
                  .curtain(0, r, i.ground, a - 0.9, r / s, o, {
                    spandrel: 0.1,
                    frame: t,
                    mullion: 0.07,
                    glass: { room: `office`, tint: [206, 216, 214] },
                  }),
                n.use(e).wall(0, r, a - 0.9, a, []),
                n.lod !== 2)
              )
                for (let t = 0; t <= 9; t++) {
                  let a = i.ground + t * o,
                    s = t % 3 == 0 ? 1.15 : 0.42;
                  (n.use(e).box(r / 2, a - 0.24, s / 2, r, 0.4, s, [`back`]),
                    t % 3 == 0 &&
                      t > 0 &&
                      n.lod === 0 &&
                      (n.use({ surface: `steel.painted`, tint: [60, 60, 58] }).railing(
                        [
                          [0.1, a + 0.16, s - 0.08],
                          [r - 0.1, a + 0.16, s - 0.08],
                        ],
                        0.95,
                        `pipe`,
                      ),
                      n.vines(0.3, r - 0.3, a + 0.16, a + 0.8, 0.55, 0.2)));
                }
            },
          };
        return {
          name: `300 Lafayette Street`,
          house: !1,
          back: `bare`,
          parapet: 0.9,
          roof: { surface: `roof.green`, wear: 0.3 },
          party: e,
          fronts: {
            L: n,
            W: { ...n, ground: { ...n.ground, signs: [] } },
            C: { ...n, ground: { ...n.ground, signs: [], doors: { 3: `dock` } } },
          },
        };
      })()),
      (at = (() => {
        let e = N([204, 204, 194], 4, [3], {
          high: 4.4,
          tier: {
            pier: 0.42,
            pierKind: `panel`,
            pierOut: 0.12,
            mull: 0.24,
            mullKind: `plain`,
            head: `segment`,
            rise: 0.22,
            under: 0.09,
            over: 0.07,
            band: 0.36,
            spandrel: void 0,
            glass: { room: `loft`, blinds: 0 },
            sash: [92, 92, 86],
          },
          crown: { kind: `bracketed`, high: 1 },
          ground: {
            bays: 3,
            posts: `corinthian`,
            post: 0.3,
            doors: { 0: `doors` },
            riser: 0.3,
            fascia: 0.3,
            frame: [92, 92, 86],
            glass: { room: `loft` },
          },
        });
        return {
          name: `101 Spring Street`,
          party: R([150, 94, 76], 0.6),
          fronts: {
            S: e,
            M: L(e, [[5, 5]], { bays: 10, doors: { 6: `doors` }, glass: { room: `loft` } }),
          },
        };
      })()),
      (ot = {
        623800918: We,
        4265285806: Ge,
        3206179646: Ke,
        1476638254: qe,
        838893793: Je,
        50118105: Ye,
        3937378967: Xe,
        4059363202: et,
        3944019659: tt,
        1457139770: nt,
        3345458929: rt,
        4201919005: it,
        1704698975: at,
      }));
  }))();
}
var ct;
function lt() {
  return (lt = t(() => {
    ct = {
      1004793311: {
        x: 37,
        z: 345,
        base: 6.15,
        high: 13.3,
        year: 1822,
        ring: [
          [-2.69, 10.54, 0.05, 0, `r`],
          [-1.8, 9.15, 0.08, 13.3, `-`],
          [10.61, -10.35, 0.43, 0, `G`],
          [3.93, -14.5, 0.37, 0, `C`],
          [-9.38, 6.41, 0, 13.3, `-`],
        ],
      },
      1013657721: {
        x: 94,
        z: 261,
        base: 7.43,
        high: 20.3,
        year: 1850,
        ring: [
          [-4.61, -7.01, 0.11, 0, `C`],
          [-8.47, -0.91, 0, 20.2, `-`],
          [4.92, 7.57, 0.2, 0, `r`],
          [8.79, 1.45, 0.32, 0, `r`],
        ],
      },
      1028856423: {
        x: 265,
        z: 65,
        base: 10.94,
        high: 3.5,
        year: 1907,
        ring: [
          [-5.19, 2.25, 0, 0, `r`],
          [2.26, 6.65, 0.16, 0, `L`],
          [4.52, -1.03, 0.15, 3.5, `-`],
          [-1.23, -4.44, 0.02, 0, `r`],
          [-2.11, -2.96, 0.01, 3.5, `-`],
        ],
      },
      1033708822: {
        x: 42,
        z: 393,
        base: 5.53,
        high: 107,
        year: 2010,
        ring: [
          [7.63, -18.96, 0.63, 0, `r`],
          [-0.51, -6.15, 0.32, 0, `r`],
          [-4.31, -8.5, 0.31, 22.5, `-`],
          [-19.43, -17.84, 0.26, 0, `C`],
          [-25.6, -7.93, 0.03, 0, `r`],
          [-6.18, 4.07, 0.07, 0, `r`],
          [-7.82, 7.05, 0, 0, `r`],
          [-2.69, 10.22, 0.01, 51.5, `-`],
          [15.33, 21.35, 0.08, 0, `L`],
          [32.36, -3.69, 0.72, 23.5, `-`],
        ],
      },
      1040396593: {
        x: 190,
        z: 170,
        base: 9.13,
        high: 47.7,
        year: 2004,
        ring: [
          [-3.58, -12.95, 0.62, 0, `r`],
          [-3.81, -12.61, 0.62, 0, `r`],
          [-6.88, -14.55, 0.55, 24, `-`],
          [-29.72, -29.01, 0.08, 0, `C`],
          [-33.79, -22.58, 0, 23.1, `-`],
          [-10.35, -7.73, 0.48, 0, `r`],
          [-7.88, -6.17, 0.53, 0, `r`],
          [-17.95, 9.75, 0.34, 30.9, `-`],
          [5.75, 24.75, 0.8, 0, `L`],
          [6.99, 22.01, 0.83, 0, `L`],
          [9.27, 18.07, 0.87, 0, `L`],
          [12, 14.45, 0.92, 0, `L`],
          [15.67, 10.3, 1, 0, `L`],
          [17.21, 8.09, 1.03, 0, `L`],
          [19.13, 4.55, 1.07, 0, `L`],
          [20.13, 2.05, 1.1, 18.8, `-`],
          [-0.28, -10.86, 0.69, 0, `r`],
        ],
      },
      1047093607: {
        x: -147,
        z: 390,
        base: 3.54,
        high: 10.1,
        year: 1808,
        ring: [
          [-5.94, 3.21, 0.01, 0, `N`],
          [-0.52, 8.08, 0.04, 6.2, `-`],
          [6.33, -2.78, 0.09, 10.1, `-`],
          [0.26, -6.62, 0.03, 10.1, `-`],
        ],
      },
      1061935736: {
        x: 322,
        z: -206,
        base: 12.24,
        high: 29.9,
        year: 2016,
        ring: [
          [-25.9, -14.43, 0.01, 29.2, `-`],
          [-3.1, 1.7, 0.02, 0, `r`],
          [8.91, 10.2, 0, 29.2, `-`],
          [23.82, 20.75, 0, 0, `C`],
          [33.35, 4.43, 0.26, 0, `W`],
          [-14.28, -10.74, 0.07, 0, `W`],
          [-25.45, -15.25, 0.02, 0, `B`],
        ],
      },
      1078453066: {
        x: 62,
        z: 361,
        base: 6.3,
        high: 8,
        year: 1822,
        ring: [
          [-7.3, 7.14, 0, 8, `-`],
          [-2.58, 10.04, 0.02, 7.5, `-`],
          [10.66, -10.77, 0.47, 0, `G`],
          [5.96, -13.69, 0.44, 7, `-`],
          [-6.04, 5.18, 0.04, 0, `r`],
        ],
      },
      1081731810: {
        x: 228,
        z: -213,
        base: 10.47,
        high: 26.2,
        year: 1860,
        ring: [
          [-28.47, -11.84, 0, 26.2, `-`],
          [22.63, 20.46, 1.01, 0, `B`],
          [27.57, 12.66, 1.14, 25.5, `-`],
          [-23.54, -19.66, 0.1, 0, `M`],
        ],
      },
      1097073627: {
        x: 229,
        z: 49,
        base: 9.88,
        high: 47.9,
        year: 1898,
        ring: [
          [-7.86, 23.44, 0.32, 23, `-`],
          [8.13, -1.84, 0.4, 0, `r`],
          [7.33, -2.35, 0.38, 0, `r`],
          [6.56, -1.14, 0.38, 0, `r`],
          [2.64, -3.6, 0.28, 0, `r`],
          [5.1, -7.49, 0.29, 47.9, `-`],
          [1.07, -10.02, 0.2, 0, `r`],
          [-3.68, -13, 0.1, 0, `C`],
          [-21.36, 14.97, 0, 0, `S`],
        ],
      },
      1170964248: {
        x: 112,
        z: 133,
        base: 8.08,
        high: 26.6,
        year: 1860,
        ring: [
          [-4.61, 1.9, 0.39, 0, `r`],
          [-7.7, -0.06, 0.36, 0, `r`],
          [-4.09, -5.73, 0.43, 14.2, `-`],
          [-25.1, -19.09, 0.18, 0, `B`],
          [-32.18, -7.94, 0.01, 22.1, `-`],
          [-5.7, 8.9, 0.34, 0, `r`],
          [-10.4, 16.29, 0.24, 0, `r`],
          [-3.03, 20.97, 0.34, 26.6, `-`],
          [15.29, 32.63, 0.56, 0, `C`],
          [34.27, 1.87, 0.91, 12, `-`],
          [13.7, -11.21, 0.69, 0, `r`],
          [10.92, -6.85, 0.63, 0, `r`],
          [8.46, -8.42, 0.6, 0, `r`],
          [7.82, -7.4, 0.59, 0, `r`],
          [5.94, -8.6, 0.57, 0, `r`],
          [-0.34, 1.27, 0.45, 0, `r`],
          [-3.1, -0.47, 0.42, 0, `r`],
        ],
      },
      1190490643: {
        x: 80,
        z: 155,
        base: 7.7,
        high: 14.3,
        year: 1866,
        ring: [
          [-15.45, -5.92, 0, 14.3, `-`],
          [5.68, 7.51, 0.33, 0, `r`],
          [8.96, 9.59, 0.38, 0, `r`],
          [12.98, 3.26, 0.46, 14.3, `-`],
          [-11.42, -12.26, 0.09, 0, `B`],
        ],
      },
      1204545836: {
        x: 180,
        z: -108,
        base: 10.37,
        high: 41.7,
        year: 1917,
        ring: [
          [-9.03, -14.68, 0.15, 41.7, `-`],
          [-17.31, -1.76, 0, 41.7, `-`],
          [8.16, 14.57, 0.54, 0, `B`],
          [16.45, 1.65, 0.71, 0, `P`],
        ],
      },
      1220446976: {
        x: -4,
        z: 157,
        base: 6.35,
        high: 50.9,
        year: 1896,
        ring: [
          [-23.36, -20.58, 0.11, 0, `M`],
          [-28.37, -12.65, 0, 25.5, `-`],
          [23.03, 19.81, 0.46, 0, `B`],
          [28.04, 11.88, 0.58, 0, `O`],
        ],
      },
      1233562145: {
        x: -53,
        z: 203,
        base: 5.55,
        high: 10.7,
        year: 1855,
        ring: [
          [-13.58, -4.47, 0, 0, `r`],
          [10.29, 10.6, 0.2, 10.7, `-`],
          [14.48, 3.97, 0.29, 10.7, `-`],
          [-9.38, -11.1, 0.09, 0, `M`],
        ],
      },
      1239445005: {
        x: 319,
        z: -194,
        base: 11.97,
        high: 29.5,
        year: 1884,
        ring: [
          [-1.52, -8.19, 0.25, 0, `r`],
          [-0.11, -10.31, 0.29, 29.5, `-`],
          [-22.9, -26.43, 0.28, 0, `B`],
          [-30.9, -13.55, 0.09, 29.5, `-`],
          [-8.09, 3.16, 0.06, 29.5, `-`],
          [-9.65, 5.29, 0.02, 29.5, `-`],
          [2.26, 14.01, 0, 29.5, `-`],
          [3.57, 12.22, 0.03, 29.5, `-`],
          [18.06, 22.84, 0.02, 0, `C`],
          [26.82, 8.75, 0.27, 29.5, `-`],
          [11.93, -1.79, 0.27, 0, `r`],
          [10.22, 0.53, 0.23, 0, `r`],
          [7.6, 0.78, 0.2, 0, `r`],
          [-1.06, -5.56, 0.22, 0, `r`],
        ],
      },
      1242872801: {
        x: -57,
        z: 422,
        base: 4.23,
        high: 22.8,
        year: 1868,
        ring: [
          [-11.31, 10.39, 0, 0, `r`],
          [-4.64, 14.4, 0.06, 14, `-`],
          [10.68, -11.14, 0.36, 0, `H`],
          [4.01, -15.14, 0.3, 22.8, `-`],
        ],
      },
      1283617963: {
        x: -51,
        z: 365,
        base: 4.53,
        high: 9.7,
        year: 1938,
        ring: [
          [-10.98, -13.38, 0.11, 0, `B`],
          [-16.09, -5.23, 0, 9.7, `-`],
          [4.17, 7.05, 0.27, 0, `r`],
          [9.49, 10.27, 0.34, 9.7, `-`],
          [14.61, 2.12, 0.46, 9.7, `-`],
        ],
      },
      1297116531: {
        x: 121,
        z: -42,
        base: 8.84,
        high: 38.8,
        year: 1903,
        ring: [
          [-28.44, -13.62, 0, 27, `-`],
          [23.8, 19.87, 1.07, 0, `B`],
          [27.83, 13.57, 1.16, 27.7, `-`],
          [-24.4, -19.92, 0.09, 0, `M`],
        ],
      },
      1334968743: {
        x: 273,
        z: -20,
        base: 10.51,
        high: 25.1,
        year: 1895,
        ring: [
          [-6.86, -8.56, 0.11, 0, `C`],
          [-10.96, -1.81, 0, 4.1, `-`],
          [6.16, 8.59, 0.45, 0, `L`],
          [10.27, 1.84, 0.55, 0, `r`],
        ],
      },
      1339683580: {
        x: 90,
        z: 38,
        base: 8.44,
        high: 22.1,
        year: 1854,
        ring: [
          [10.23, 10.88, 0.38, 0, `B`],
          [14.33, 4.52, 0.48, 22.1, `-`],
          [-9.47, -10.85, 0.1, 0, `r`],
          [-13.57, -4.49, 0, 22, `-`],
        ],
      },
      1370149206: {
        x: 118,
        z: 302,
        base: 7.59,
        high: 18.9,
        year: 1879,
        ring: [
          [-1.87, -0.45, 0.18, 0, `r`],
          [-0.4, -2.79, 0.22, 0, `r`],
          [-4.91, -5.61, 0.16, 18.9, `-`],
          [-8.96, -8.14, 0.1, 0, `r`],
          [-12.74, -2.07, 0.01, 0, `r`],
          [7.08, 10.3, 0.25, 0, `L`],
          [10.85, 4.23, 0.35, 18.9, `-`],
          [4.29, 0.13, 0.28, 0, `r`],
          [1.98, -1.31, 0.25, 0, `r`],
          [0.51, 1.04, 0.21, 0, `r`],
        ],
      },
      1397166868: {
        x: -96,
        z: 302,
        base: 4.02,
        high: 24.9,
        year: 1860,
        ring: [
          [-27.73, -12.94, 0, 24.9, `-`],
          [23.83, 19.62, 0.6, 0, `B`],
          [27.64, 13.57, 0.69, 21.7, `-`],
          [-23.92, -18.99, 0.09, 0, `M`],
        ],
      },
      1406480590: {
        x: 22,
        z: 244,
        base: 6.25,
        high: 26.5,
        year: 1878,
        ring: [
          [12.61, 11.24, 0.38, 0, `r`],
          [15.72, 6.17, 0.45, 0, `r`],
          [13.25, 4.65, 0.41, 16.2, `-`],
          [-11.35, -10.46, 0.07, 0, `B`],
          [-14.46, -5.38, 0, 0, `r`],
          [-12.89, -4.41, 0.02, 8.7, `-`],
        ],
      },
      1438623720: {
        x: 58,
        z: 48,
        base: 7.53,
        high: 30.1,
        year: 1885,
        ring: [
          [37.71, 7.87, 1.19, 22.9, `-`],
          [6.49, -12.28, 0.68, 0, `r`],
          [0.72, -16.01, 0.59, 0, `r`],
          [7.36, -26.27, 0.73, 30.1, `-`],
          [-6.64, -35.31, 0.48, 0, `M`],
          [-29.78, 0.53, 0, 25.4, `-`],
          [-15.72, 9.59, 0.23, 0, `r`],
          [-10.77, 1.93, 0.34, 0, `r`],
          [-7.65, 1.45, 0.4, 0, `r`],
          [-0.49, 6.08, 0.51, 0, `r`],
          [0.19, 8.91, 0.51, 0, `r`],
          [-4.8, 16.65, 0.4, 25.4, `-`],
          [21.2, 33.44, 0.78, 0, `B`],
        ],
      },
      1457139770: {
        x: -53,
        z: 233,
        base: 5.13,
        high: 53.8,
        year: 2005,
        ring: [
          [20.5, 25.07, 0.43, 0, `B`],
          [31.72, 7.28, 0.69, 0, `r`],
          [-19.51, -25.07, 0.28, 0, `M`],
          [-30.74, -7.27, 0, 0, `G`],
        ],
      },
      1476638254: {
        x: 17,
        z: 117,
        base: 6.78,
        high: 35.2,
        year: 1893,
        ring: [
          [26.04, 22.5, 0.6, 0, `B`],
          [34.15, 9.95, 0.81, 17.2, `-`],
          [-17.34, -23.28, 0.16, 0, `M`],
          [-25.44, -10.73, 0, 20.7, `-`],
        ],
      },
      1486345627: {
        x: 132,
        z: 193,
        base: 8.43,
        high: 19.1,
        year: 1895,
        ring: [
          [4.2, -13.96, 0.34, 0, `C`],
          [-10.55, 9.32, 0, 0, `O`],
          [-3.54, 13.06, 0.13, 19.1, `-`],
          [10.88, -9.73, 0.47, 19.1, `-`],
        ],
      },
      1492116099: {
        x: -22,
        z: 491,
        base: 4.18,
        high: 10.5,
        year: 1857,
        ring: [
          [-16.27, 6.53, 0, 0, `N`],
          [-4.39, 17.34, 0.02, 10.5, `-`],
          [10.38, 1.11, 0.12, 0, `r`],
          [4.23, -3.57, 0.12, 0, `L`],
          [7.93, -7.64, 0.14, 0, `r`],
          [0.62, -12.03, 0.14, 10.5, `-`],
        ],
      },
      1498075649: {
        x: 313,
        z: -186,
        base: 11.87,
        high: 52.3,
        year: 1898,
        ring: [
          [-29.46, -14.24, 0.07, 52.2, `-`],
          [19.73, 21.79, 0.01, 0, `C`],
          [24.06, 14.84, 0.12, 29.6, `-`],
          [9.57, 4.22, 0.13, 29.6, `-`],
          [8.26, 6.01, 0.1, 29.6, `-`],
          [-3.65, -2.71, 0.12, 29.6, `-`],
          [-2.09, -4.84, 0.16, 29.6, `-`],
          [-24.9, -21.55, 0.19, 0, `B`],
        ],
      },
      1559734957: {
        x: 104,
        z: -10,
        base: 8.65,
        high: 27,
        year: 1940,
        ring: [
          [24.24, 13.68, 0.88, 20.5, `-`],
          [0.67, -1.43, 0.46, 20.5, `-`],
          [5.01, -8.19, 0.56, 26.7, `-`],
          [-10, -17.82, 0.24, 0, `r`],
          [-11.89, -14.87, 0.21, 25, `-`],
          [-22.44, 1.58, -0.01, 0, `S`],
          [16.06, 26.2, 0.68, 0, `B`],
        ],
      },
      1568912702: {
        x: 150,
        z: -118,
        base: 9.79,
        high: 32.9,
        year: 1899,
        ring: [
          [-12.49, 6.58, 0, 0, `r`],
          [-3.11, 12.59, 0.23, 0, `r`],
          [-0.7, 8.82, 0.28, 32.9, `-`],
          [11.75, -10.6, 0.49, 0, `P`],
          [2.38, -16.61, 0.23, 7.6, `-`],
        ],
      },
      1579986812: {
        x: 359,
        z: -148,
        base: 11.86,
        high: 29,
        year: 1884,
        ring: [
          [4.54, 10.65, 0.09, 0, `x`],
          [5.35, 10.46, 0.1, 0, `L`],
          [11.79, -0.39, 0.22, 29, `-`],
          [-8.81, -14.96, 0.16, 0, `C`],
          [-14.96, -4.59, 0.01, 0, `x`],
        ],
      },
      1593037978: {
        x: 181,
        z: 141,
        base: 9.29,
        high: 27.8,
        year: 1906,
        ring: [
          [-16.49, -6.69, 0, 23.8, `-`],
          [6.35, 7.78, 0.48, 0, `r`],
          [9.48, 9.76, 0.55, 20.2, `-`],
          [13.5, 3.42, 0.64, 0, `r`],
          [-12.48, -13.01, 0.07, 0, `C`],
        ],
      },
      164325069: {
        x: -31,
        z: 470,
        base: 4.12,
        high: 27.3,
        year: 1857,
        ring: [
          [19.94, -2.36, 0.28, 0, `r`],
          [13.81, -6.59, 0.29, 0, `r`],
          [10.47, -3.26, 0.27, 0, `r`],
          [-6.84, -17.21, 0.3, 0, `r`],
          [-8.42, -15.48, 0.28, 23.2, `-`],
          [-29.32, 7.46, 0, 0, `N`],
          [-7.27, 27.53, 0.06, 10.6, `-`],
          [9.68, 8.9, 0.2, 0, `r`],
        ],
      },
      1704698975: {
        x: 79,
        z: -25,
        base: 8.37,
        high: 23.2,
        year: 1871,
        ring: [
          [1.35, -11.56, 0.23, 0, `M`],
          [-11, 8.37, 0, 0, `S`],
          [-4.53, 12.74, 0.13, 23.2, `-`],
          [6.34, -4.22, 0.34, 0, `r`],
          [8.22, -7.16, 0.38, 23.2, `-`],
        ],
      },
      1710578117: {
        x: 256,
        z: 81,
        base: 10.88,
        high: 17,
        year: 1878,
        ring: [
          [-8.07, 6.3, 0, 0, `S`],
          [-1.05, 9.95, 0.16, 16.9, `-`],
          [8.31, -5.85, 0.2, 0, `r`],
          [1.52, -9.89, 0.05, 17, `-`],
        ],
      },
      1732386220: {
        x: 339,
        z: -120,
        base: 11.33,
        high: 23.9,
        year: 1905,
        ring: [
          [0.84, -27.63, 0.45, 0, `C`],
          [-23.76, 12.13, 0, 23.9, `-`],
          [-0.96, 26.24, 0.24, 0, `L`],
          [22.16, -11.15, 0.57, 0, `x`],
        ],
      },
      175580376: {
        x: 222,
        z: 129,
        base: 10.24,
        high: 18.9,
        year: 1900,
        ring: [
          [10.7, 12.42, 0.5, 0, `L`],
          [15.47, 4.89, 0.6, 8.6, `-`],
          [-7.06, -9.37, 0.08, 8.6, `-`],
          [-9.45, -5.6, 0.04, 0, `r`],
          [-11.82, -1.85, 0, 11.4, `-`],
        ],
      },
      1758735993: {
        x: -31,
        z: 381,
        base: 4.71,
        high: 25.4,
        year: 1868,
        ring: [
          [-13.89, 13.91, 0, 0, `H`],
          [-7.21, 17.97, 0.06, 22.7, `-`],
          [8.63, -7.26, 0.48, 0, `r`],
          [9.85, -9.21, 0.51, 0, `r`],
          [3.16, -13.26, 0.42, 0, `r`],
          [1.09, -9.95, 0.37, 17.2, `-`],
        ],
      },
      17614325: {
        x: 178,
        z: -8,
        base: 10.03,
        high: 26.6,
        year: 1864,
        ring: [
          [-13.52, -1.42, 0.04, 22.7, `-`],
          [6.98, 11.31, 0, 0, `r`],
          [13.22, 1.27, 0.07, 25, `-`],
          [-7.28, -11.46, 0.16, 0, `B`],
        ],
      },
      1780697661: {
        x: 140,
        z: -121,
        base: 9.59,
        high: 7.8,
        year: 2001,
        ring: [
          [-10.6, 7.91, 0, 7.8, `-`],
          [-4.09, 12.08, 0.17, 0, `r`],
          [-2.49, 9.58, 0.2, 7.8, `-`],
          [12.38, -13.61, 0.43, 0, `P`],
          [5.87, -17.77, 0.24, 0, `M`],
        ],
      },
      1786893538: {
        x: 15,
        z: 329,
        base: 5.84,
        high: 28,
        year: 1861,
        ring: [
          [-0.15, -14.16, 0.36, 17.4, `-`],
          [-13.06, 6.48, 0.01, 22.4, `-`],
          [-0.12, 14.52, 0.18, 0, `C`],
          [12.89, -6.14, 0.53, 0, `G`],
        ],
      },
      1792626651: {
        x: -7,
        z: 117,
        base: 6.63,
        high: 36.1,
        year: 1895,
        ring: [
          [1.9, 10.37, 0.16, 20.9, `-`],
          [10.54, -3.01, 0.32, 35.4, `-`],
          [-2.3, -11.29, 0.14, 0, `M`],
          [-10.93, 2.09, 0, 0, `O`],
        ],
      },
      1808855202: {
        x: -121,
        z: 372,
        base: 3.63,
        high: 23.2,
        year: 1871,
        ring: [
          [-8.93, -15.23, 0.09, 21.5, `-`],
          [-17.63, -1.47, 0, 23.2, `-`],
          [8.36, 14.95, 0.24, 0, `B`],
          [17.05, 1.17, 0.36, 0, `H`],
        ],
      },
      1819000916: {
        x: 83,
        z: 148,
        base: 7.79,
        high: 21.9,
        year: 1866,
        ring: [
          [-14.42, -5.26, 0, 14.2, `-`],
          [10.87, 10.81, 0.38, 0, `r`],
          [14.7, 4.8, 0.46, 21.9, `-`],
          [-10.59, -11.29, 0.09, 0, `B`],
        ],
      },
      1824854176: {
        x: 10,
        z: 97,
        base: 6.93,
        high: 17.7,
        year: 1868,
        ring: [
          [-10.77, -3.57, 0, 17.7, `-`],
          [8.19, 8.67, 0.27, 17.1, `-`],
          [11.57, 3.45, 0.35, 0, `r`],
          [-7.39, -8.79, 0.07, 0, `M`],
        ],
      },
      187652663: {
        x: 174,
        z: 24,
        base: 9.6,
        high: 45.5,
        year: 1900,
        ring: [
          [16.02, -2.42, 0.28, 0, `r`],
          [10.24, -6.02, 0.3, 0, `r`],
          [12.87, -10.24, 0.34, 23.2, `-`],
          [-13.67, -26.73, 0.39, 0, `B`],
          [-21.48, -14.17, 0.21, 44.5, `-`],
          [0.93, -0.25, 0.22, 0, `r`],
          [3.5, 0.5, 0.22, 0, `r`],
          [5.32, 1.67, 0.22, 0, `r`],
          [-2.7, 14.57, 0.07, 44.5, `-`],
          [-6.16, 20.15, 0.01, 0, `S`],
          [-0.08, 23.51, 0.01, 21.3, `-`],
        ],
      },
      1895136787: {
        x: -56,
        z: 455,
        base: 4.05,
        high: 23.4,
        year: 1867,
        ring: [
          [-15.98, 11.84, 0, 0, `N`],
          [-10.03, 17.27, 0.04, 23.2, `-`],
          [10.86, -5.68, 0.34, 0, `r`],
          [6.45, -9.69, 0.32, 0, `r`],
          [3.85, -6.83, 0.28, 0, `r`],
          [2.29, -8.24, 0.28, 22.9, `-`],
        ],
      },
      1936532630: {
        x: -2,
        z: 450,
        base: 4.44,
        high: 12.1,
        year: 1814,
        ring: [
          [-8.91, 6.88, 0.02, 0, `r`],
          [-2.78, 10.55, 0, 12.1, `-`],
          [8.14, -7.66, 0.14, 0, `H`],
          [2.01, -11.34, 0.16, 12.1, `-`],
        ],
      },
      1940990203: {
        x: 85,
        z: 284,
        base: 7.12,
        high: 21.3,
        year: 1861,
        ring: [
          [6.47, 8.66, 0.26, 0, `r`],
          [10.87, 1.7, 0.37, 21.3, `-`],
          [-8.08, -10.28, 0.09, 0, `C`],
          [-12.49, -3.32, 0, 21.3, `-`],
          [1.1, 5.27, 0.18, 0, `r`],
        ],
      },
      2036448024: {
        x: 53,
        z: 259,
        base: 6.6,
        high: 30.2,
        year: 1878,
        ring: [
          [-19.31, 6.8, 0, 29.7, `-`],
          [2.29, 20.07, 0.27, 0, `C`],
          [18.51, -6.36, 0.64, 30.2, `-`],
          [-3.09, -19.63, 0.37, 0, `r`],
        ],
      },
      2037488959: {
        x: -65,
        z: 282,
        base: 4.74,
        high: 23.9,
        year: 1868,
        ring: [
          [-16.73, -2.15, 0, 23.9, `-`],
          [8.96, 14.06, 0.27, 0, `B`],
          [16.78, 1.67, 0.46, 23.9, `-`],
          [-8.91, -14.54, 0.22, 0, `r`],
        ],
      },
      2038188088: {
        x: 110,
        z: 271,
        base: 7.72,
        high: 18.1,
        year: 1900,
        ring: [
          [-1.67, -5.61, 0.12, 0, `r`],
          [-5.48, 0.9, 0, 18.1, `-`],
          [1.44, 4.95, 0.11, 0, `r`],
          [5.25, -1.57, 0.23, 0, `r`],
        ],
      },
      2079290583: {
        x: 223,
        z: -205,
        base: 10.38,
        high: 29.7,
        year: 1880,
        ring: [
          [-28.18, -12.39, 0, 23.3, `-`],
          [22.93, 19.91, 0.99, 0, `B`],
          [27.63, 12.46, 1.1, 26.3, `-`],
          [-23.47, -19.84, 0.09, 0, `M`],
        ],
      },
      2106626617: {
        x: -129,
        z: 322,
        base: 3.57,
        high: 21.7,
        year: 1860,
        ring: [
          [11.78, 2.29, 0.4, 0, `r`],
          [6.34, -1.15, 0.32, 0, `r`],
          [8.45, -4.51, 0.37, 21.7, `-`],
          [-6.66, -14.05, 0.17, 0, `M`],
          [-9.91, -8.89, 0.09, 19.9, `-`],
          [-1.75, -3.74, 0.2, 19.9, `-`],
          [-11.39, 11.53, 0.01, 0, `H`],
          [1, 19.36, 0.19, 21.7, `-`],
        ],
      },
      2108702915: {
        x: 242,
        z: 32,
        base: 10.08,
        high: 53.1,
        year: 2009,
        ring: [
          [-11.94, 6.98, 0, 47.7, `-`],
          [-7.92, 9.56, 0.09, 0, `r`],
          [0.22, 14.8, 0.31, 0, `r`],
          [16.51, -11.1, 0.41, 23.6, `-`],
          [4.04, -18.48, 0.09, 0, `C`],
        ],
      },
      2115813194: {
        x: 218,
        z: -198,
        base: 10.29,
        high: 23.4,
        year: 1833,
        ring: [
          [-27.89, -11.94, 0, 23.4, `-`],
          [23.21, 20.36, 0.99, 0, `B`],
          [27.93, 12.91, 1.08, 23.4, `-`],
          [-23.18, -19.39, 0.09, 0, `M`],
        ],
      },
      2138768795: {
        x: 197,
        z: 36,
        base: 9.63,
        high: 30.1,
        year: 1885,
        ring: [
          [-15.98, 15.43, 0, 0, `S`],
          [-2.89, 22.66, 0.07, 0, `C`],
          [15.23, -6.48, 0.23, 23.1, `-`],
          [4.66, -13.05, 0.24, 0, `r`],
          [1.4, -7.82, 0.2, 0, `r`],
          [-0.72, -9.14, 0.21, 21.3, `-`],
        ],
      },
      2155807e3: {
        x: -72,
        z: 450,
        base: 3.96,
        high: 20.9,
        year: 1878,
        ring: [
          [-11.03, 6.8, 0, 0, `N`],
          [-5.23, 12.07, 0.05, 20.9, `-`],
          [11.54, -6.35, 0.31, 0, `r`],
          [5.75, -11.62, 0.27, 11.7, `-`],
        ],
      },
      2160948020: {
        x: 51,
        z: 201,
        base: 7.02,
        high: 21.7,
        year: 1879,
        ring: [
          [-15.64, -4.6, 0, 21.7, `-`],
          [10.32, 11.35, 0.47, 21.7, `-`],
          [14.89, 3.92, 0.62, 21.7, `-`],
          [-11.07, -12.03, 0.13, 0, `B`],
        ],
      },
      2203896220: {
        x: 31,
        z: 367,
        base: 5.75,
        high: 27,
        year: 1901,
        ring: [
          [-3.38, -15.59, 0.4, 0, `C`],
          [-15.71, 3.66, 0, 0, `r`],
          [-8.44, 8.15, 0.04, 4.8, `-`],
          [6.7, 17.5, 0.09, 0, `r`],
          [18.97, -1.78, 0.53, 0, `r`],
          [3.31, -11.46, 0.45, 13.7, `-`],
        ],
      },
      2210214148: {
        x: 198,
        z: 124,
        base: 9.51,
        high: 19,
        year: 1876,
        ring: [
          [8.32, 9.25, 0.66, 12.2, `-`],
          [12.18, 3.15, 0.73, 0, `r`],
          [8.47, 0.81, 0.64, 19, `-`],
          [-17.18, -15.44, 0.07, 0, `C`],
          [-21.04, -9.33, 0, 17.3, `-`],
          [3.12, 5.96, 0.54, 0, `r`],
          [4.93, 7.1, 0.58, 9.1, `-`],
        ],
      },
      2210756799: {
        x: 126,
        z: 254,
        base: 7.98,
        high: 27.2,
        year: 1874,
        ring: [
          [-5.26, 7.79, 0.14, 0, `r`],
          [0.73, 11.53, 0.23, 0, `r`],
          [4.19, 5.98, 0.34, 5.9, `-`],
          [17.48, -15.32, 0.78, 0, `O`],
          [4.62, -22.29, 0.53, 27.2, `-`],
          [-12.57, 5.25, 0, 0, `r`],
          [-6.18, 9.25, 0.11, 0, `r`],
        ],
      },
      226340305: {
        x: 217,
        z: 143,
        base: 10.01,
        high: 8.6,
        year: 1959,
        ring: [
          [7.57, 11.26, 0.56, 0, `L`],
          [11.84, 4.51, 0.65, 0, `r`],
          [8.44, 2.35, 0.59, 8.6, `-`],
          [4.59, -0.08, 0.51, 0, `r`],
          [-0.53, -3.32, 0.39, 8.6, `-`],
          [-14.07, -11.9, 0.08, 0, `r`],
          [-18.34, -5.16, 0, 8.6, `-`],
        ],
      },
      2267163573: {
        x: 90,
        z: 268,
        base: 7.31,
        high: 20.3,
        year: 1850,
        ring: [
          [-8.9, -0.9, 0, 20.3, `-`],
          [4.49, 7.57, 0.2, 0, `r`],
          [8.92, 0.57, 0.32, 20.3, `-`],
          [-4.47, -7.91, 0.12, 0, `C`],
        ],
      },
      2286179345: {
        x: 190,
        z: 11,
        base: 9.85,
        high: 22.9,
        year: 1910,
        ring: [
          [22.23, 18.52, 0.01, 0, `C`],
          [26.38, 11.82, 0.02, 22.9, `-`],
          [3.52, -2.38, 0.13, 0, `r`],
          [-5.03, -7.69, 0.18, 22.9, `-`],
          [-25.52, -20.42, 0.22, 0, `B`],
          [-29.67, -13.73, 0.14, 22.9, `-`],
          [-3.13, 2.77, 0.09, 0, `r`],
          [11.67, 11.96, 0.02, 22.9, `-`],
        ],
      },
      2326639434: {
        x: 72,
        z: 299,
        base: 6.75,
        high: 29.2,
        year: 1869,
        ring: [
          [-19.85, 13.91, -0.01, 0, `G`],
          [-6.26, 22.5, 0.15, 29, `-`],
          [12.35, -6.95, 0.52, 0, `r`],
          [14.11, -9.73, 0.55, 21.7, `-`],
          [0.51, -18.32, 0.37, 0, `C`],
        ],
      },
      2333165968: {
        x: -29,
        z: 329,
        base: 5.04,
        high: 24.7,
        year: 1877,
        ring: [
          [11.09, 11.99, 0.4, 0, `r`],
          [15.11, 5.56, 0.52, 23.2, `-`],
          [-11.83, -11.15, 0.1, 0, `B`],
          [-15.84, -4.73, 0, 24.7, `-`],
        ],
      },
      2357669686: {
        x: -50,
        z: 426,
        base: 4.29,
        high: 13.9,
        year: 1825,
        ring: [
          [-11.64, 10.4, 0, 0, `r`],
          [-4.64, 14.6, 0.06, 13.9, `-`],
          [10.68, -10.93, 0.35, 0, `H`],
          [3.68, -15.14, 0.3, 13.9, `-`],
        ],
      },
      2365375484: {
        x: 236,
        z: -226,
        base: 10.64,
        high: 27.5,
        year: 1867,
        ring: [
          [-27.46, -13.11, 0.01, 25.3, `-`],
          [23.66, 19.19, 1.08, 0, `B`],
          [27.83, 12.58, 1.19, 27.5, `-`],
          [-23.27, -19.72, 0.09, 0, `M`],
        ],
      },
      2365441348: {
        x: 265,
        z: 12,
        base: 10.13,
        high: 23.7,
        year: 1866,
        ring: [
          [-19.53, -7.2, 0, 23.5, `-`],
          [15.82, 13.73, 0.89, 0, `L`],
          [18.21, 5.64, 0.92, 23.7, `-`],
          [-15.18, -14.13, 0.08, 0, `C`],
        ],
      },
      2392826777: {
        x: -11,
        z: 507,
        base: 4.21,
        high: 17.9,
        year: 1915,
        ring: [
          [-10.39, 5.88, 0, 0, `N`],
          [-2.95, 12.66, 0.02, 0, `L`],
          [10.19, -6.66, 0.11, 0, `r`],
          [4.77, -10.79, 0.1, 17.9, `-`],
        ],
      },
      2424101909: {
        x: 211,
        z: 152,
        base: 9.92,
        high: 10.2,
        year: 1900,
        ring: [
          [-16.5, -7.58, 0.01, 10.2, `-`],
          [1.22, 3.65, 0.39, 0, `r`],
          [2.68, 4.57, 0.42, 10.2, `-`],
          [9.41, 8.83, 0.54, 0, `L`],
          [13.57, 2.26, 0.65, 8.7, `-`],
          [-12.34, -14.16, 0.09, 0, `r`],
        ],
      },
      2426049567: {
        x: 193,
        z: -30,
        base: 10.19,
        high: 22.8,
        year: 1854,
        ring: [
          [-12.76, -1.42, 0.15, 22.8, `-`],
          [6.51, 10.55, 0.01, 0, `r`],
          [12.37, 1.13, 0.1, 22.8, `-`],
          [-6.9, -10.85, 0.26, 0, `B`],
        ],
      },
      245589909: {
        x: 233,
        z: 127,
        base: 10.57,
        high: 18.6,
        year: 1900,
        ring: [
          [4.47, 6.89, 0.27, 0, `L`],
          [8.53, 0.47, 0.35, 18.6, `-`],
          [-3.65, -7.24, 0.07, 8.2, `-`],
          [-7.72, -0.83, -0.01, 18.6, `-`],
        ],
      },
      2462325550: {
        x: 283,
        z: -49,
        base: 10.84,
        high: 13.2,
        year: 1827,
        ring: [
          [-7.09, 5.34, 0, 13.2, `-`],
          [-0.98, 8.75, 0.12, 13.2, `-`],
          [7.02, -5.58, 0.22, 0, `P`],
          [1.65, -8.58, 0.15, 0, `C`],
        ],
      },
      2481373991: {
        x: 130,
        z: -56,
        base: 9,
        high: 23.9,
        year: 1888,
        ring: [
          [3.78, 1.96, 0.72, 0, `r`],
          [-4.01, -3.02, 0.56, 0, `r`],
          [-2.86, -4.81, 0.58, 23.9, `-`],
          [-25.01, -19.01, 0.09, 0, `M`],
          [-29.33, -12.27, 0, 23.9, `-`],
          [22.91, 21.22, 1.08, 0, `B`],
          [27.22, 14.47, 1.18, 23.9, `-`],
          [4.92, 0.17, 0.75, 0, `r`],
        ],
      },
      2486420312: {
        x: -62,
        z: 268,
        base: 4.93,
        high: 25.9,
        year: 1861,
        ring: [
          [-7.53, -14.87, 0.21, 25.9, `-`],
          [-15.25, -2.65, 0, 0, `r`],
          [-11.92, -0.54, 0.03, 23.7, `-`],
          [13.78, 15.67, 0.27, 0, `B`],
          [21.49, 3.46, 0.45, 0, `G`],
        ],
      },
      2514129479: {
        x: -56,
        z: 375,
        base: 4.33,
        high: 41.6,
        year: 1896,
        ring: [
          [7.81, -0.69, 0.44, 0, `r`],
          [9.18, -2.95, 0.47, 9.9, `-`],
          [-11.09, -15.23, 0.2, 0, `B`],
          [-20.94, 0.5, 0, 0, `H`],
          [4.63, 15.99, 0.31, 17.6, `-`],
          [13.09, 2.5, 0.51, 0, `r`],
        ],
      },
      2544743131: {
        x: -35,
        z: 205,
        base: 5.64,
        high: 41.8,
        year: 1895,
        ring: [
          [-27.38, -13.1, 0, 10.6, `-`],
          [24.02, 19.35, 0.4, 0, `B`],
          [28.42, 12.39, 0.51, 41.4, `-`],
          [-22.98, -20.07, 0.1, 0, `M`],
        ],
      },
      2546655220: {
        x: -72,
        z: 411,
        base: 4.05,
        high: 25.5,
        year: 1889,
        ring: [
          [-2.79, 17.52, 0.12, 0, `r`],
          [3.69, 21.39, 0.18, 23, `-`],
          [19.01, -4.14, 0.48, 0, `H`],
          [-13.26, -23.5, 0.14, 0, `B`],
          [-21.61, -9.59, 0, 25.5, `-`],
          [0.36, 3.59, 0.22, 0, `r`],
          [4.34, -3.03, 0.29, 0, `r`],
          [8.17, -0.74, 0.33, 0, `r`],
        ],
      },
      2598166660: {
        x: 37,
        z: 417,
        base: 4.78,
        high: 61,
        year: 1930,
        ring: [
          [-22.75, 12.12, 0, 0, `H`],
          [0.75, 26.18, 0.05, 0, `L`],
          [20.33, -2.65, 0.83, 11.7, `-`],
          [2.32, -13.76, 0.76, 0, `r`],
          [-3.79, -4.55, 0.51, 0, `r`],
          [-9.74, -8.31, 0.5, 24.7, `-`],
        ],
      },
      2658273420: {
        x: 107,
        z: 245,
        base: 7.6,
        high: 23.3,
        year: 1874,
        ring: [
          [-1.2, 9.5, 0.26, 0, `r`],
          [-0.23, 10.1, 0.27, 23.3, `-`],
          [16.7, -17.03, 0.76, 0, `O`],
          [3.74, -24.03, 0.5, 0, `C`],
          [-14.97, 5.95, 0, 0, `r`],
          [-3.46, 13.13, 0.19, 0, `r`],
        ],
      },
      2669690958: {
        x: -37,
        z: 433,
        base: 4.39,
        high: 27.7,
        year: 1868,
        ring: [
          [-11.43, 10.97, 0, 0, `r`],
          [-4.51, 15.12, 0.04, 25.5, `-`],
          [10.65, -10.15, 0.3, 0, `H`],
          [3.74, -14.31, 0.28, 22.5, `-`],
        ],
      },
      2673138744: {
        x: 174,
        z: 145,
        base: 9.21,
        high: 23.9,
        year: 1890,
        ring: [
          [-13.72, -4.01, 0, 23.9, `-`],
          [9.12, 10.45, 0.47, 0, `r`],
          [13.34, 3.78, 0.56, 23.9, `-`],
          [-9.49, -10.69, 0.08, 0, `C`],
        ],
      },
      2677692498: {
        x: 209,
        z: 105,
        base: 9.64,
        high: 46.5,
        year: 1908,
        ring: [
          [-0.95, 7.67, 0.51, 0, `r`],
          [3.41, 10.43, 0.61, 9.2, `-`],
          [5.16, 7.66, 0.64, 0, `r`],
          [9.16, 1.35, 0.71, 9.2, `-`],
          [17.22, -11.38, 0.83, 0, `S`],
          [-9.52, -25.92, 0.2, 0, `C`],
          [-24.46, -2.31, 0, 18.9, `-`],
          [-3.18, 11.17, 0.47, 0, `r`],
        ],
      },
      2680938329: {
        x: 224,
        z: -26,
        base: 10.07,
        high: 17.5,
        year: 1900,
        ring: [
          [12.49, 16.47, 0.01, 0, `C`],
          [20.54, 3.51, 0.19, 12.3, `-`],
          [-9.93, -15.43, 0.4, 17.5, `-`],
          [-17.98, -2.47, 0.22, 0, `r`],
          [0.12, 8.78, 0.05, 17.5, `-`],
        ],
      },
      2682495467: {
        x: 207,
        z: 156,
        base: 9.84,
        high: 19.7,
        year: 1909,
        ring: [
          [5.44, 2.55, 0.47, 0, `r`],
          [3.97, 1.62, 0.44, 0, `r`],
          [5.22, -0.36, 0.47, 10.3, `-`],
          [-12.5, -11.58, 0.09, 19.7, `-`],
          [-16.52, -5.24, 0, 0, `r`],
          [-13.27, -3.18, 0.07, 18.1, `-`],
          [9.39, 11.17, 0.53, 0, `L`],
          [13.41, 4.83, 0.62, 10.3, `-`],
          [6.68, 0.58, 0.5, 0, `r`],
        ],
      },
      2703340792: {
        x: -105,
        z: 340,
        base: 3.83,
        high: 25,
        year: 2012,
        ring: [
          [-4.95, -15.11, 0.24, 0, `r`],
          [-6.21, -13.13, 0.22, 23.8, `-`],
          [-17.53, 4.8, 0, 0, `H`],
          [7.8, 21.14, 0.28, 0, `B`],
          [20.58, 1.01, 0.53, 22.7, `-`],
        ],
      },
      271853701: {
        x: 85,
        z: 224,
        base: 7.42,
        high: 23.3,
        year: 1859,
        ring: [
          [5.6, -15.06, 0.49, 16.3, `-`],
          [-2.53, -1.8, 0.27, 0, `r`],
          [-11.23, 12.37, 0, 23.3, `-`],
          [-4.08, 16.75, 0.07, 0, `C`],
          [12.98, -11.05, 0.53, 0, `O`],
        ],
      },
      2725016881: {
        x: -22,
        z: 359,
        base: 4.74,
        high: 26,
        year: 1877,
        ring: [
          [6.63, -7.9, 0.7, 0, `r`],
          [2.36, -1.08, 0.58, 0, `r`],
          [-4.03, -5.05, 0.49, 25.1, `-`],
          [-30.97, -21.77, 0.1, 0, `B`],
          [-35.17, -15.05, 0, 17.2, `-`],
          [-4.68, 3.41, 0.44, 0, `r`],
          [8.11, 11.16, 0.6, 22.6, `-`],
          [16.79, 16.41, 0.68, 0, `C`],
          [24.94, 3.47, 0.92, 23.5, `-`],
        ],
      },
      2727526586: {
        x: 118,
        z: 296,
        base: 7.65,
        high: 19.2,
        year: 1906,
        ring: [
          [10.85, 10.23, 0.29, 0, `L`],
          [14.89, 3.75, 0.4, 19.2, `-`],
          [-7.61, -10.29, 0.1, 0, `r`],
          [-11.65, -3.82, 0, 0, `r`],
          [-8.95, -2.13, 0.04, 18.8, `-`],
          [-4.9, 0.39, 0.1, 0, `r`],
          [-2.74, -3.07, 0.15, 0, `r`],
          [6.46, 2.67, 0.28, 0, `r`],
          [4.3, 6.14, 0.22, 18.8, `-`],
        ],
      },
      2739303711: {
        x: 19,
        z: 132,
        base: 6.88,
        high: 50.5,
        year: 1897,
        ring: [
          [1.52, 4.36, 0.2, 21, `-`],
          [18.85, 15.55, 0.38, 0, `B`],
          [24.04, 7.5, 0.5, 35.1, `-`],
          [-6.48, -12.21, 0.17, 20.6, `-`],
          [-9.8, -11.15, 0.12, 20.6, `-`],
          [-16.51, -0.77, -0.01, 0, `O`],
          [-10.01, 3.43, 0.06, 21, `-`],
          [-4.38, -5.28, 0.17, 21, `-`],
          [4.17, 0.24, 0.26, 21, `-`],
        ],
      },
      2777883963: {
        x: 166,
        z: 158,
        base: 9.06,
        high: 23.2,
        year: 1893,
        ring: [
          [-14.01, -3.9, 0, 23.2, `-`],
          [9.44, 10.94, 0.47, 0, `r`],
          [13.66, 4.27, 0.55, 23.2, `-`],
          [-9.79, -10.58, 0.07, 0, `C`],
        ],
      },
      2781251395: {
        x: 264,
        z: 43,
        base: 10.64,
        high: 19,
        year: 1882,
        ring: [
          [-4.56, -3.46, 0.04, 0, `r`],
          [-9.15, 4.29, 0.03, 17.3, `-`],
          [7.53, 14.17, 0.43, 0, `L`],
          [12.41, -2.35, 0.39, 0, `r`],
          [-2.16, -10.98, 0.02, 0, `r`],
          [-6.08, -4.35, 0, 0, `r`],
        ],
      },
      2799444795: {
        x: 235,
        z: -66,
        base: 10.46,
        high: 27,
        year: 1884,
        ring: [
          [-18.27, -27.59, 0.75, 0, `B`],
          [-33.99, -2.28, 0.4, 11.9, `-`],
          [17.94, 29.99, 0.01, 0, `C`],
          [35.68, 1.43, 0.43, 0, `P`],
        ],
      },
      2862810239: {
        x: -1,
        z: 404,
        base: 4.85,
        high: 24,
        year: 1872,
        ring: [
          [3.29, -12.8, 0.45, 0, `C`],
          [-10.89, 9.48, 0.02, 0, `H`],
          [-4.21, 13.48, 0, 24, `-`],
          [9.87, -8.64, 0.45, 24, `-`],
        ],
      },
      2871614767: {
        x: 296,
        z: -40,
        base: 11.1,
        high: 5.9,
        year: 2004,
        ring: [
          [-3.08, -7.14, 0.04, 5.9, `-`],
          [-8.61, 2.75, 0, 5.9, `-`],
          [-4.5, 5.05, 0.11, 0, `r`],
          [-2.65, 6.08, 0.16, 0, `L`],
          [-2.39, 5.62, 0.16, 0, `r`],
          [2.99, 8.62, 0.29, 0, `L`],
          [10.71, -5.2, 0.27, 0, `P`],
          [5.32, -8.21, 0.17, 0, `r`],
          [2.87, -3.82, 0.17, 0, `P`],
        ],
      },
      288034912: {
        x: 236,
        z: 64,
        base: 10.2,
        high: 22.7,
        year: 1890,
        ring: [
          [-14.86, 8.44, 0, 0, `S`],
          [-0.96, 16.62, 0.36, 22.7, `-`],
          [14.42, -9.35, 0.44, 0, `r`],
          [1.13, -16.84, 0.08, 22.7, `-`],
        ],
      },
      2883242878: {
        x: 108,
        z: 171,
        base: 8.07,
        high: 29,
        year: 2017,
        ring: [
          [1, -17.09, 0.35, 0, `r`],
          [-0.68, -14.45, 0.31, 21.6, `-`],
          [-18.6, 13.72, 0, 0, `O`],
          [0.47, 24.37, 0.18, 0, `C`],
          [19.29, -5.37, 0.57, 26.6, `-`],
        ],
      },
      2911058510: {
        x: 16,
        z: 401,
        base: 4.78,
        high: 29,
        year: 1865,
        ring: [
          [5.72, 1.68, 0.54, 0, `r`],
          [-0.12, -2.02, 0.54, 0, `r`],
          [4.55, -9.36, 0.72, 0, `r`],
          [-8.75, -17.58, 0.69, 0, `C`],
          [-13.71, -9.8, 0.52, 24.1, `-`],
          [-7.13, -5.64, 0.52, 24.1, `-`],
          [-21.21, 16.48, 0.07, 0, `H`],
          [-1.75, 28.12, 0, 29, `-`],
          [11.26, 7.69, 0.5, 0, `r`],
          [17.16, -1.58, 0.75, 0, `r`],
          [10.44, -5.72, 0.73, 0, `r`],
        ],
      },
      2918568692: {
        x: 262,
        z: 56,
        base: 10.65,
        high: 17.3,
        year: 1873,
        ring: [
          [-10.66, -2.79, 0, 0, `r`],
          [1.78, 4.57, 0.31, 3.8, `-`],
          [7.52, 7.97, 0.44, 0, `L`],
          [9.53, 1.17, 0.42, 17.3, `-`],
          [-7.15, -8.71, 0.02, 0, `r`],
        ],
      },
      296114611: {
        x: 4,
        z: 123,
        base: 6.79,
        high: 20.7,
        year: 1872,
        ring: [
          [-1.97, 8.97, 0.08, 20.7, `-`],
          [5.2, -2.15, 0.21, 20.7, `-`],
          [8.52, -3.21, 0.26, 20.7, `-`],
          [-0.46, -9.01, 0.16, 20.7, `-`],
          [-9.1, 4.37, 0, 0, `O`],
        ],
      },
      2962857837: {
        x: 269,
        z: 4,
        base: 10.21,
        high: 23.7,
        year: 1895,
        ring: [
          [14.21, 13.64, 0.84, 0, `L`],
          [16.26, 6.69, 0.88, 0, `r`],
          [2.76, -1.5, 0.54, 20.9, `-`],
          [-15.23, -12.42, 0.09, 0, `C`],
          [-19.18, -6.13, 0, 23.6, `-`],
        ],
      },
      2981381920: {
        x: 106,
        z: 112,
        base: 8.36,
        high: 21,
        year: 1854,
        ring: [
          [-14.89, -4.71, 0.01, 13.9, `-`],
          [9.82, 10.99, 0.27, 0, `r`],
          [14.03, 4.37, 0.36, 21, `-`],
          [-10.67, -11.33, 0.11, 0, `B`],
        ],
      },
      3000536483: {
        x: 136,
        z: 277,
        base: 8.07,
        high: 17.1,
        year: 1872,
        ring: [
          [6.18, 9.26, 0.25, 0, `L`],
          [10.32, 2.6, 0.38, 17.1, `-`],
          [3.41, -1.71, 0.3, 0, `r`],
          [-8.84, -9.36, 0.13, 0, `r`],
          [-12.99, -2.7, -0.01, 17.1, `-`],
        ],
      },
      3006243156: {
        x: 133,
        z: 123,
        base: 8.72,
        high: 11.4,
        year: 1900,
        ring: [
          [-12.45, -4.48, -0.01, 0, `r`],
          [-7.3, -1.21, 0.05, 11.4, `-`],
          [13.27, 11.87, 0.27, 0, `C`],
          [16.75, 6.22, 0.34, 11.4, `-`],
          [-8.89, -10.08, 0.07, 0, `r`],
        ],
      },
      3039582728: {
        x: 238,
        z: 115,
        base: 10.63,
        high: 21.2,
        year: 1920,
        ring: [
          [-6.86, 3.31, 0.04, 8.2, `-`],
          [-8.03, 5.16, 0.02, 18.5, `-`],
          [3.53, 12.47, 0.29, 0, `L`],
          [15.54, -6.5, 0.49, 0, `S`],
          [1.72, -14.03, 0.17, 8.2, `-`],
          [-8.58, 2.22, 0, 8.2, `-`],
        ],
      },
      3045187682: {
        x: -12,
        z: 335,
        base: 5.14,
        high: 23.1,
        year: 1877,
        ring: [
          [14.94, 27.47, 0.52, 0, `C`],
          [26.88, 8.52, 0.88, 18.1, `-`],
          [0.99, -7.56, 0.52, 0, `r`],
          [-3.12, -10.1, 0.45, 7.2, `-`],
          [-24.81, -23.57, 0.1, 0, `B`],
          [-28.83, -17.15, 0, 23.1, `-`],
          [-1.9, -0.43, 0.42, 0, `r`],
          [4.49, 3.53, 0.51, 0, `r`],
          [-3.37, 16.1, 0.3, 21.5, `-`],
        ],
      },
      306922679: {
        x: -26,
        z: 446,
        base: 4.43,
        high: 14.4,
        year: 1810,
        ring: [
          [-2.99, 7.67, 0.02, 0, `r`],
          [-1.44, 8.6, 0.02, 14.4, `-`],
          [12.86, -15.23, 0.24, 0, `H`],
          [5.95, -19.37, 0.26, 14.4, `-`],
          [-9.91, 7.07, 0, 0, `r`],
          [-4.56, 10.29, 0, 0, `r`],
        ],
      },
      3073959459: {
        x: 163,
        z: 31,
        base: 9.51,
        high: 44.6,
        year: 1898,
        ring: [
          [4.91, 5.44, 0.16, 0, `r`],
          [12.55, -6.86, 0.31, 44.6, `-`],
          [-9.97, -20.85, 0.3, 0, `B`],
          [-22.15, -1.24, 0, 0, `S`],
          [4.64, 13.46, 0.09, 44.6, `-`],
          [8.3, 7.56, 0.16, 0, `r`],
        ],
      },
      3088789069: {
        x: 232,
        z: -220,
        base: 10.57,
        high: 25.4,
        year: 1866,
        ring: [
          [-27.54, -12.66, 0, 25.4, `-`],
          [23.57, 19.66, 1.04, 0, `B`],
          [27.66, 13.19, 1.15, 25.4, `-`],
          [-23.46, -19.11, 0.08, 0, `M`],
        ],
      },
      3106828012: {
        x: 127,
        z: 82,
        base: 8.84,
        high: 22.7,
        year: 1855,
        ring: [
          [-15.98, -6.03, 0, 22.7, `-`],
          [5.79, 7.18, 0.2, 0, `r`],
          [9.22, 9.26, 0.23, 0, `r`],
          [13.52, 2.17, 0.31, 22.7, `-`],
          [-11.53, -13.03, 0.11, 0, `B`],
        ],
      },
      311130583: {
        x: 187,
        z: 126,
        base: 9.44,
        high: 17.4,
        year: 1909,
        ring: [
          [-14.31, -4.59, 0, 0, `r`],
          [9.85, 10.7, 0.53, 0, `r`],
          [14.12, 3.96, 0.61, 17.4, `-`],
          [-10.04, -11.33, 0.07, 0, `C`],
        ],
      },
      3130456520: {
        x: 204,
        z: -43,
        base: 10.29,
        high: 24.8,
        year: 1855,
        ring: [
          [2.02, 14.53, 0, 17.3, `-`],
          [10.07, 1.57, 0.18, 17.3, `-`],
          [14.68, 4.44, 0.13, 12.1, `-`],
          [18.87, -2.31, 0.23, 12.1, `-`],
          [-7.21, -18.51, 0.46, 0, `B`],
          [-19.45, 1.2, 0.17, 0, `r`],
          [-17.91, 2.15, 0.16, 22.7, `-`],
        ],
      },
      3140042164: {
        x: -108,
        z: 316,
        base: 3.83,
        high: 31.3,
        year: 1860,
        ring: [
          [0.82, 1.88, 0.3, 22.7, `-`],
          [27.53, 18.76, 0.61, 0, `B`],
          [35.83, 5.62, 0.79, 25.1, `-`],
          [-15.73, -26.94, 0.19, 0, `M`],
          [-24.03, -13.8, 0, 24.9, `-`],
          [-1.7, 0.3, 0.28, 24.9, `-`],
          [-3.02, 2.39, 0.25, 24.9, `-`],
          [-4.87, 1.23, 0.23, 24.9, `-`],
          [-7.5, 5.39, 0.17, 0, `r`],
          [-3.14, 8.15, 0.23, 0, `r`],
        ],
      },
      3141920124: {
        x: -27,
        z: 219,
        base: 5.75,
        high: 20,
        year: 1855,
        ring: [
          [-15.71, -5.4, 0, 0, `r`],
          [11.82, 12, 0.2, 0, `B`],
          [16.02, 5.35, 0.29, 20, `-`],
          [-11.52, -12.03, 0.09, 10.5, `-`],
        ],
      },
      3157174960: {
        x: -84,
        z: 434,
        base: 3.74,
        high: 11.9,
        year: 1928,
        ring: [
          [-27.36, -2.99, 0.01, 0, `N`],
          [0.97, 22.8, 0.22, 11.9, `-`],
          [17.75, 4.37, 0.49, 0, `r`],
          [19.43, 2.53, 0.52, 0, `r`],
          [6.83, -5.03, 0.4, 11.9, `-`],
          [-17.42, -19.57, 0.17, 0, `B`],
        ],
      },
      3166470788: {
        x: -134,
        z: 388,
        base: 3.57,
        high: 14.1,
        year: 1823,
        ring: [
          [-12.74, -4.62, 0, 4.7, `-`],
          [13.24, 11.79, 0.19, 0, `B`],
          [17.32, 5.33, 0.25, 14.1, `-`],
          [-8.66, -11.07, 0.03, 14.1, `-`],
        ],
      },
      3185634126: {
        x: 73,
        z: 217,
        base: 7.28,
        high: 18.2,
        year: 1827,
        ring: [
          [-12.95, 10.94, 0, 18.2, `-`],
          [-5.79, 15.33, 0.08, 0, `r`],
          [2.91, 1.17, 0.37, 16.5, `-`],
          [10.84, -11.74, 0.6, 0, `O`],
          [3.44, -15.77, 0.55, 18.2, `-`],
        ],
      },
      318670332: {
        x: 144,
        z: 188,
        base: 8.56,
        high: 24.1,
        year: 1869,
        ring: [
          [5.98, -1.84, 0.47, 0, `r`],
          [5.44, -0.99, 0.46, 0, `r`],
          [3.17, -10.46, 0.41, 23.5, `-`],
          [-3.99, -14.98, 0.28, 0, `C`],
          [-7.8, -8.96, 0.21, 19, `-`],
          [-1.12, -4.73, 0.34, 19, `-`],
          [-15.54, 18.06, 0, 0, `O`],
          [-1.96, 25.31, 0.28, 24.1, `-`],
          [12.59, 2.35, 0.61, 0, `r`],
        ],
      },
      3198970581: {
        x: -120,
        z: 314,
        base: 3.74,
        high: 25,
        year: 1861,
        ring: [
          [-12.03, -11.8, 0.09, 0, `M`],
          [-15.66, -6.05, 0, 21.5, `-`],
          [-0.54, 3.5, 0.2, 0, `r`],
          [4.82, 6.88, 0.27, 25, `-`],
          [7.13, 3.23, 0.32, 25, `-`],
          [8.98, 4.39, 0.34, 25, `-`],
          [10.3, 2.3, 0.37, 25, `-`],
        ],
      },
      3206179646: {
        x: 59,
        z: 226,
        base: 6.67,
        high: 25.7,
        year: 1874,
        ring: [
          [21.92, 14.75, 0.82, 24.1, `-`],
          [14.78, 10.37, 0.75, 0, `r`],
          [8.22, 6.34, 0.69, 18.8, `-`],
          [-4.98, -1.76, 0.55, 24.9, `-`],
          [2.32, -13.65, 0.82, 22.1, `-`],
          [-23.64, -29.6, 0.35, 0, `B`],
          [-35.08, -10.96, -0.01, 25.7, `-`],
          [17.77, 21.5, 0.69, 0, `C`],
        ],
      },
      3227036725: {
        x: 119,
        z: 244,
        base: 7.87,
        high: 30.5,
        year: 1884,
        ring: [
          [-12.23, 11.1, 0, 0, `r`],
          [-5.57, 15.25, 0.11, 27.3, `-`],
          [11.62, -12.29, 0.64, 0, `O`],
          [4.7, -16.03, 0.49, 23, `-`],
        ],
      },
      3238578786: {
        x: 209,
        z: -185,
        base: 10.18,
        high: 56.2,
        year: 1897,
        ring: [
          [-7.68, -3.9, 0.4, 0, `r`],
          [4.74, 3.94, 0.65, 0, `r`],
          [2.87, 6.91, 0.63, 25.2, `-`],
          [24.04, 20.3, 1.02, 0, `B`],
          [32.21, 7.36, 1.1, 23.5, `-`],
          [-18.89, -24.94, 0.11, 0, `M`],
          [-27.06, -12.02, -0.01, 25.2, `-`],
          [-9.55, -0.95, 0.39, 0, `r`],
        ],
      },
      3265891074: {
        x: 93,
        z: 169,
        base: 7.98,
        high: 21.7,
        year: 1885,
        ring: [
          [-11.44, 11.63, 0, 0, `O`],
          [-3.6, 15.72, 0.09, 21.7, `-`],
          [14.32, -12.45, 0.4, 0, `r`],
          [6.88, -17.18, 0.3, 0, `r`],
          [-5.14, 1.72, 0.08, 21.7, `-`],
        ],
      },
      3274173242: {
        x: 113,
        z: -32,
        base: 8.72,
        high: 27.1,
        year: 1869,
        ring: [
          [9.47, 9.37, 0.76, 26.6, `-`],
          [25.52, 19.65, 1.05, 0, `B`],
          [31.8, 9.87, 1.19, 27.1, `-`],
          [-20.44, -23.62, 0.12, 0, `M`],
          [-26.72, -13.84, 0, 26.6, `-`],
          [-12.96, -5.01, 0.29, 0, `r`],
          [-11.21, -7.73, 0.33, 0, `r`],
          [-4.47, -3.41, 0.47, 0, `r`],
          [-6.21, -0.68, 0.44, 26.6, `-`],
          [2.65, 4.99, 0.62, 0, `r`],
          [4.35, 2.33, 0.66, 0, `r`],
          [11.17, 6.7, 0.8, 0, `r`],
        ],
      },
      3339784148: {
        x: -120,
        z: 334,
        base: 3.76,
        high: 23.9,
        year: 1860,
        ring: [
          [8.79, -7.13, 0.29, 0, `r`],
          [3.34, -10.59, 0.22, 21.5, `-`],
          [-8, 7.36, 0, 0, `H`],
          [-2.53, 10.8, 0.07, 23.9, `-`],
        ],
      },
      3345458929: {
        x: 244,
        z: -236,
        base: 10.73,
        high: 54.4,
        year: 1917,
        ring: [
          [-24.99, -19.66, 0.15, 0, `M`],
          [-31.27, -9.72, 0, 27.4, `-`],
          [19.83, 22.58, 1.1, 0, `B`],
          [27.77, 10.03, 1.29, 0, `W`],
          [4.99, -4.38, 0.94, 0, `r`],
          [3.33, -1.76, 0.9, 0, `W`],
        ],
      },
      3358646015: {
        x: -55,
        z: 443,
        base: 4.01,
        high: 22.9,
        year: 1858,
        ring: [
          [3.81, 1, 0.36, 0, `r`],
          [5.83, 2.21, 0.37, 22.9, `-`],
          [21.74, -24.31, 0.66, 0, `H`],
          [15.68, -27.93, 0.63, 14.2, `-`],
          [0.36, -2.4, 0.34, 0, `r`],
          [-2.49, 0.3, 0.3, 0, `r`],
          [-3.94, -1.02, 0.29, 0, `r`],
          [-5.46, 0.65, 0.26, 20.9, `-`],
          [-22.23, 19.07, 0, 0, `N`],
          [-16.98, 23.84, 0.04, 22.9, `-`],
          [1.29, 3.77, 0.32, 0, `r`],
        ],
      },
      3360753468: {
        x: 81,
        z: 311,
        base: 6.9,
        high: 28.9,
        year: 1869,
        ring: [
          [15.73, -11.13, 0.55, 0, `r`],
          [3.36, -18.95, 0.37, 28.9, `-`],
          [-15.26, 10.5, 0, 0, `G`],
          [-2.78, 18.29, 0.14, 0, `r`],
        ],
      },
      3367841318: {
        x: -141,
        z: 395,
        base: 3.58,
        high: 6.2,
        year: 1955,
        ring: [
          [-6.52, 3.08, 0, 0, `N`],
          [-1.58, 7.5, 0.03, 4.7, `-`],
          [5.86, -4.29, 0.09, 6.2, `-`],
          [0.33, -7.78, 0.05, 6.2, `-`],
        ],
      },
      3373496186: {
        x: 135,
        z: 71,
        base: 8.95,
        high: 49.6,
        year: 1901,
        ring: [
          [-19.53, -2.03, 0, 22.6, `-`],
          [5.52, 13.17, 0.2, 0, `r`],
          [11.75, 2.91, 0.31, 43.9, `-`],
          [13.46, 0.08, 0.34, 43.9, `-`],
          [-11.31, -14.96, 0.18, 0, `B`],
        ],
      },
      3383284439: {
        x: 19,
        z: 251,
        base: 6.16,
        high: 8.8,
        year: 1858,
        ring: [
          [-14.85, -3.34, 0, 8.8, `-`],
          [10.65, 12.32, 0.39, 0, `r`],
          [15.61, 4.24, 0.47, 8.8, `-`],
          [-9.9, -11.42, 0.11, 0, `B`],
        ],
      },
      3384322738: {
        x: -160,
        z: 361,
        base: 3.38,
        high: 23.4,
        year: 1862,
        ring: [
          [-16.28, 11.29, 0.01, 0, `N`],
          [-4.82, 21.57, 0.08, 22, `-`],
          [16.77, -12.63, 0.16, 0, `H`],
          [3.94, -20.73, -0.01, 0, `M`],
        ],
      },
      3396955128: {
        x: 92,
        z: 27,
        base: 8.49,
        high: 35.3,
        year: 1920,
        ring: [
          [-5.98, -14.34, 0.2, 33.4, `-`],
          [-14.2, -1.62, 0, 0, `r`],
          [-11.46, 0.15, 0.05, 22, `-`],
          [11.27, 14.83, 0.42, 0, `B`],
          [19.49, 2.11, 0.62, 0, `S`],
        ],
      },
      3401956401: {
        x: 46,
        z: 347,
        base: 6.23,
        high: 30,
        year: 1894,
        ring: [
          [-10.81, 7.16, 0, 0, `r`],
          [-4.34, 11.23, 0.03, 26.2, `-`],
          [8.1, -8.31, 0.41, 0, `G`],
          [1.61, -12.35, 0.35, 13.2, `-`],
        ],
      },
      340962708: {
        x: 6,
        z: 462,
        base: 4.4,
        high: 60.9,
        year: 1961,
        ring: [
          [0.14, -19.66, 0.18, 12.1, `-`],
          [-10.78, -1.46, 0.04, 0, `r`],
          [-15.58, 6.53, 0, 0, `r`],
          [5.85, 19.37, 0.02, 0, `L`],
          [22.83, -6.05, 0.2, 0, `H`],
        ],
      },
      3411770036: {
        x: 81,
        z: 41,
        base: 8.21,
        high: 22.2,
        year: 1854,
        ring: [
          [14.71, 14.87, 0.51, 0, `B`],
          [19.23, 7.88, 0.61, 22.2, `-`],
          [-4.57, -7.49, 0.23, 0, `r`],
          [-12, -12.29, 0.1, 0, `r`],
          [-16.53, -5.29, 0, 22.2, `-`],
        ],
      },
      3427392622: {
        x: 223,
        z: -45,
        base: 10.26,
        high: 12.1,
        year: 1860,
        ring: [
          [-4.32, 6.44, 0.16, 12.1, `-`],
          [21.54, 22.51, 0, 0, `C`],
          [29.94, 8.99, 0.21, 12.1, `-`],
          [-21.99, -23.28, 0.6, 0, `B`],
          [-26.21, -16.51, 0.49, 12.1, `-`],
          [-0.13, -0.31, 0.26, 12.1, `-`],
        ],
      },
      342869664: {
        x: 204,
        z: -177,
        base: 10.07,
        high: 25.3,
        year: 1860,
        ring: [
          [20.74, 25.44, 1.11, 0, `B`],
          [29.04, 12.3, 1.13, 25.3, `-`],
          [7.87, -1.09, 0.74, 0, `r`],
          [-4.55, -8.94, 0.5, 25.3, `-`],
          [-22.06, -20.02, 0.1, 0, `M`],
          [-31.1, -6.99, 0, 25.3, `-`],
        ],
      },
      3448338655: {
        x: 52,
        z: 348,
        base: 6.28,
        high: 30,
        year: 1911,
        ring: [
          [-9.84, 9.45, 0, 0, `r`],
          [-0.74, 15.21, 0.05, 7, `-`],
          [11.24, -3.62, 0.43, 0, `G`],
          [2.1, -9.31, 0.36, 26.8, `-`],
        ],
      },
      3452599651: {
        x: -24,
        z: 315,
        base: 5.25,
        high: 7.1,
        year: 1863,
        ring: [
          [-12.81, -3.57, -0.01, 7.1, `-`],
          [8.87, 9.9, 0.34, 0, `r`],
          [12.71, 3.76, 0.45, 7.1, `-`],
          [-8.96, -9.69, 0.09, 0, `B`],
        ],
      },
      3456761872: {
        x: 284,
        z: -141,
        base: 11.29,
        high: 52.8,
        year: 1897,
        ring: [
          [-30.42, -11.04, 0.06, 52.6, `-`],
          [-9.45, 3.33, 0.03, 0, `r`],
          [-7.64, 0.68, 0.05, 0, `r`],
          [4.39, 9.77, 0.02, 0, `r`],
          [3.27, 11.39, 0.01, 52.6, `-`],
          [20.07, 22.9, -0.01, 0, `C`],
          [33.96, 0.55, 0.24, 52.7, `-`],
          [-14.24, -37.06, 0.31, 0, `B`],
        ],
      },
      3463397474: {
        x: -151,
        z: 368,
        base: 3.45,
        high: 21.9,
        year: 1862,
        ring: [
          [-7.86, 19.92, 0.05, 21.6, `-`],
          [14.45, -15.41, 0.18, 0, `H`],
          [7.77, -19.63, 0.09, 21.9, `-`],
          [-13.82, 14.57, 0.01, 0, `N`],
        ],
      },
      3477813323: {
        x: 139,
        z: 91,
        base: 8.71,
        high: 30.7,
        year: 1882,
        ring: [
          [-5.78, 2.24, 0.31, 0, `r`],
          [-7.23, -0.17, 0.31, 0, `r`],
          [-6.22, -1.82, 0.33, 22.8, `-`],
          [-27.98, -15.03, 0.13, 0, `B`],
          [-33.65, -6.1, 0, 30.7, `-`],
          [18.56, 25.58, 0.49, 0, `C`],
          [34.77, -0.7, 0.77, 30.7, `-`],
          [11.85, -14.62, 0.58, 0, `r`],
          [3.46, -0.8, 0.43, 0, `r`],
          [5.87, 0.67, 0.45, 0, `r`],
          [3.74, 4.18, 0.41, 0, `r`],
          [-0.97, 5.16, 0.35, 0, `r`],
        ],
      },
      3482536848: {
        x: 36,
        z: 114,
        base: 7.2,
        high: 16.8,
        year: 1869,
        ring: [
          [15.15, 12.95, 0.39, 0, `B`],
          [18.52, 7.72, 0.48, 0, `r`],
          [-14.43, -13.55, 0.08, 16.8, `-`],
          [-17.81, -8.33, 0, 16.8, `-`],
        ],
      },
      3540436164: {
        x: 201,
        z: -11,
        base: 9.87,
        high: 25.2,
        year: 1874,
        ring: [
          [7.97, -11.15, 0.33, 0, `r`],
          [4.12, -4.96, 0.27, 0, `r`],
          [-1.49, -8.44, 0.33, 23.1, `-`],
          [-20.76, -20.42, 0.47, 0, `r`],
          [-22.27, -21.36, 0.47, 0, `B`],
          [-30.28, -8.46, 0.32, 25.2, `-`],
          [-8.67, 4.97, 0.22, 0, `r`],
          [-7.34, 2.83, 0.24, 0, `r`],
          [-2.78, 5.67, 0.2, 0, `r`],
          [-4.55, 8.52, 0.18, 0, `r`],
          [-1.68, 10.3, 0.16, 0, `r`],
          [-7.47, 19.63, 0.11, 22.9, `-`],
          [15.38, 33.82, 0, 0, `C`],
          [35.49, 1.47, 0.21, 17.7, `-`],
          [23.13, -6.22, 0.25, 0, `r`],
          [21.11, -2.98, 0.21, 0, `r`],
        ],
      },
      3552619866: {
        x: 69,
        z: 375,
        base: 6.16,
        high: 22.9,
        year: 1890,
        ring: [
          [-15.24, -7.44, 0.14, 0, `r`],
          [-19.37, -0.96, 0, 7.4, `-`],
          [5.36, 14.31, 0.09, 0, `L`],
          [23.52, -12.42, 0.74, 0, `G`],
          [17.74, -16.01, 0.71, 15.1, `-`],
          [4.52, 4.75, 0.22, 7.7, `-`],
        ],
      },
      3612244754: {
        x: 89,
        z: 139,
        base: 7.89,
        high: 22.3,
        year: 1859,
        ring: [
          [-16.59, -2.29, -0.01, 21.8, `-`],
          [8.7, 13.8, 0.36, 0, `r`],
          [16.11, 2.13, 0.52, 22.3, `-`],
          [-9.18, -13.94, 0.2, 0, `B`],
        ],
      },
      3654158210: {
        x: 83,
        z: 214,
        base: 7.65,
        high: 16.1,
        year: 1859,
        ring: [
          [-7.09, 4.17, 0, 0, `r`],
          [-0.53, 8.19, 0.04, 16.1, `-`],
          [7.6, -5.06, 0.26, 0, `O`],
          [0.84, -8.74, 0.23, 16.1, `-`],
        ],
      },
      3692624994: {
        x: 42,
        z: 77,
        base: 7.1,
        high: 25.8,
        year: 1879,
        ring: [
          [17.14, 36.42, 0.71, 0, `B`],
          [37.62, 4.7, 1.21, 25.8, `-`],
          [11.2, -12.35, 0.83, 0, `r`],
          [0.26, -19.41, 0.66, 25.8, `-`],
          [-13.78, -28.47, 0.43, 0, `M`],
          [-34.25, 3.24, 0, 0, `r`],
          [-17.94, 13.77, 0.25, 25.8, `-`],
        ],
      },
      3695300932: {
        x: 107,
        z: -27,
        base: 8.6,
        high: 26.7,
        year: 1869,
        ring: [
          [-1.91, -2.7, 0.52, 0, `r`],
          [-8.81, -7.11, 0.38, 0, `r`],
          [-6.96, -10.01, 0.41, 26.7, `-`],
          [-20.72, -18.84, 0.12, 0, `M`],
          [-26.65, -9.56, 0, 23, `-`],
          [-19.76, -5.15, 0.15, 0, `r`],
          [-13, -0.81, 0.29, 20.5, `-`],
          [25.58, 23.91, 1.03, 0, `B`],
          [31.52, 14.65, 1.17, 26.7, `-`],
          [15.47, 4.37, 0.88, 0, `r`],
          [13.75, 7.04, 0.85, 0, `r`],
          [6.93, 2.67, 0.71, 0, `r`],
          [8.65, -0.01, 0.74, 26.7, `-`],
          [-0.06, -5.59, 0.56, 0, `r`],
        ],
      },
      3716283647: {
        x: 156,
        z: 199,
        base: 8.84,
        high: 27.7,
        year: 1897,
        ring: [
          [-13.96, 14.31, 0, 0, `O`],
          [-6.88, 18.08, 0.15, 27.7, `-`],
          [7.41, -4.5, 0.47, 0, `r`],
          [9.25, -7.42, 0.5, 0, `r`],
          [2.51, -11.69, 0.36, 0, `r`],
          [0.59, -8.67, 0.33, 23.8, `-`],
        ],
      },
      3720242433: {
        x: 119,
        z: -7,
        base: 9.11,
        high: 20,
        year: 1852,
        ring: [
          [-14.33, -4.43, 0, 20, `-`],
          [9.24, 10.68, 0.42, 0, `B`],
          [13.58, 3.91, 0.52, 20, `-`],
          [-9.99, -11.19, 0.1, 20, `-`],
        ],
      },
      3727081024: {
        x: 187,
        z: -149,
        base: 9.87,
        high: 38.2,
        year: 1882,
        ring: [
          [-33.57, -2.93, 0, 0, `P`],
          [17.54, 29.39, 1.31, 0, `B`],
          [33.77, 3.71, 1.31, 25.5, `-`],
          [-17.46, -29.26, 0.17, 0, `M`],
        ],
      },
      3752528086: {
        x: -24,
        z: 188,
        base: 5.83,
        high: 22.7,
        year: 1870,
        ring: [
          [-29.7, -9.87, 0, 22.7, `-`],
          [21.71, 22.59, 0.42, 0, `B`],
          [30.22, 9.1, 0.64, 17, `-`],
          [-21.18, -23.35, 0.21, 0, `M`],
        ],
      },
      3807061673: {
        x: 89,
        z: 276,
        base: 7.21,
        high: 22.3,
        year: 1861,
        ring: [
          [6.02, 9.16, 0.26, 0, `r`],
          [10.2, 2.55, 0.37, 0, `r`],
          [5.48, -0.43, 0.3, 20.4, `-`],
          [-7.9, -8.9, 0.1, 0, `C`],
          [-12.08, -2.28, 0, 21.2, `-`],
        ],
      },
      3820346170: {
        x: 150,
        z: 264,
        base: 8.37,
        high: 18.3,
        year: 1999,
        ring: [
          [7.52, -17.73, 0.61, 5.5, `-`],
          [-6.3, 4.41, 0.15, 0, `r`],
          [-10.59, 11.29, 0, 16.8, `-`],
          [-4.5, 15.09, 0.08, 0, `L`],
          [13.85, -14.3, 0.69, 0, `O`],
        ],
      },
      3831671704: {
        x: -53,
        z: 463,
        base: 4.09,
        high: 23.2,
        year: 1871,
        ring: [
          [-13.03, 9.27, 0, 0, `N`],
          [-7.32, 14.46, 0.03, 23.2, `-`],
          [13.57, -8.49, 0.31, 0, `r`],
          [7.86, -13.68, 0.3, 23.2, `-`],
        ],
      },
      3848635058: {
        x: 124,
        z: 289,
        base: 7.75,
        high: 26.7,
        year: 1893,
        ring: [
          [-13.41, -3.17, 0, 19.1, `-`],
          [8.89, 10.75, 0.3, 0, `L`],
          [13, 4.17, 0.42, 23.4, `-`],
          [-9.31, -9.76, 0.12, 0, `r`],
        ],
      },
      3883885129: {
        x: 110,
        z: 105,
        base: 8.46,
        high: 23.2,
        year: 1878,
        ring: [
          [-14.67, -4.33, 0.01, 20.9, `-`],
          [10.03, 11.37, 0.26, 0, `r`],
          [14.03, 5.09, 0.35, 23.2, `-`],
          [-10.67, -10.62, 0.1, 0, `B`],
        ],
      },
      3889236886: {
        x: 106,
        z: 277,
        base: 7.6,
        high: 19.7,
        year: 1850,
        ring: [
          [-5.53, 1.83, 0, 0, `r`],
          [1.4, 5.88, 0.11, 0, `r`],
          [5.44, -1.05, 0.23, 18.2, `-`],
          [-1.48, -5.1, 0.12, 0, `r`],
        ],
      },
      3891088805: {
        x: -11,
        z: 305,
        base: 5.44,
        high: 42,
        year: 1896,
        ring: [
          [5.3, 5.22, 0.41, 0, `r`],
          [9.24, 7.67, 0.47, 14.2, `-`],
          [12.87, 1.85, 0.57, 0, `G`],
          [-12.97, -14.06, 0.11, 0, `B`],
          [-17.77, -6.39, 0, 20.7, `-`],
          [4.09, 7.17, 0.38, 0, `r`],
        ],
      },
      3891216264: {
        x: 265,
        z: -6,
        base: 10.3,
        high: 20.8,
        year: 1895,
        ring: [
          [6.76, 8.51, 0.45, 0, `L`],
          [10.95, 1.61, 0.56, 4.3, `-`],
          [-6.94, -9.25, 0.1, 0, `C`],
          [-11.23, -2.42, 0, 20.8, `-`],
        ],
      },
      3933791680: {
        x: 199,
        z: 115,
        base: 9.58,
        high: 19,
        year: 1876,
        ring: [
          [7.47, 9.81, 0.57, 0, `r`],
          [9.84, 6.08, 0.61, 9.2, `-`],
          [11.19, 3.94, 0.64, 0, `r`],
          [6.83, 1.18, 0.53, 19, `-`],
          [-14.46, -12.31, 0.06, 0, `C`],
          [-18.18, -6.44, 0, 18.9, `-`],
        ],
      },
      3937378967: {
        x: 146,
        z: -96,
        base: 9.42,
        high: 40.4,
        year: 1999,
        ring: [
          [-2.57, -4.47, 0.52, 0, `r`],
          [-12.15, -10.66, 0.29, 0, `r`],
          [-10.51, -13.19, 0.32, 8, `-`],
          [-16.6, -17.09, 0.17, 0, `M`],
          [-25.11, -3.82, 0, 40.4, `-`],
          [25.47, 28.61, 1.1, 0, `B`],
          [33.99, 15.33, 1.3, 40.4, `-`],
          [8.63, -0.92, 0.78, 0, `r`],
          [5.2, 4.39, 0.7, 0, `r`],
          [3.04, 5.1, 0.65, 0, `r`],
          [-3.85, 0.65, 0.5, 0, `r`],
          [-4.24, -1.88, 0.49, 0, `r`],
        ],
      },
      3944019659: {
        x: 24,
        z: 265,
        base: 5.97,
        high: 30.3,
        year: 1900,
        ring: [
          [24.17, 27.48, 0.77, 0, `C`],
          [32.09, 14.56, 0.91, 30.3, `-`],
          [9.67, 0.79, 0.63, 0, `r`],
          [5.63, -1.69, 0.58, 9, `-`],
          [-19.87, -17.34, 0.19, 0, `r`],
          [-21.42, -18.3, 0.17, 0, `B`],
          [-29.36, -5.38, 0, 30, `-`],
        ],
      },
      3971357631: {
        x: 60,
        z: 355,
        base: 6.33,
        high: 7,
        year: 1822,
        ring: [
          [-8.74, 8.21, 0, 0, `r`],
          [-4.04, 11.18, 0.01, 7, `-`],
          [7.96, -7.69, 0.41, 0, `G`],
          [3.24, -10.62, 0.38, 7, `-`],
        ],
      },
      3975439698: {
        x: 65,
        z: 211,
        base: 7.21,
        high: 24.4,
        year: 1873,
        ring: [
          [-10.98, 13.24, 0.01, 24.4, `-`],
          [-4.95, 16.94, 0.07, 18.3, `-`],
          [11.44, -9.77, 0.62, 0, `O`],
          [5.22, -13.16, 0.56, 21.5, `-`],
        ],
      },
      3978530862: {
        x: -19,
        z: 380,
        base: 4.77,
        high: 26.8,
        year: 1868,
        ring: [
          [-19.21, 18.97, 0, 0, `H`],
          [-6.07, 26.92, 0.08, 0, `C`],
          [13.79, -4.59, 0.65, 21.9, `-`],
          [5.13, -9.83, 0.57, 0, `r`],
          [3.54, -7.3, 0.53, 0, `r`],
          [1.18, -8.73, 0.5, 0, `r`],
          [-0.73, -5.69, 0.45, 0, `r`],
          [1.63, -4.26, 0.48, 0, `r`],
          [1.16, -3.5, 0.47, 0, `r`],
          [-3.38, -6.26, 0.42, 21.9, `-`],
        ],
      },
      4045179824: {
        x: 70,
        z: 16,
        base: 8.01,
        high: 33.9,
        year: 1900,
        ring: [
          [-18.64, -3.31, 0, 29.6, `-`],
          [-4.64, 5.72, 0.25, 0, `r`],
          [5.81, 12.47, 0.43, 0, `r`],
          [7.8, 9.39, 0.48, 33.9, `-`],
          [16.02, -3.34, 0.68, 0, `S`],
          [-8.43, -19.12, 0.23, 0, `M`],
        ],
      },
      4055939418: {
        x: 221,
        z: 115,
        base: 10.19,
        high: 8.6,
        year: 1979,
        ring: [
          [10.14, 3.31, 0.48, 8.6, `-`],
          [8.42, 2.22, 0.44, 8.6, `-`],
          [18.72, -14.03, 0.61, 0, `S`],
          [5.22, -21.38, 0.28, 8.6, `-`],
          [-2.84, -8.66, 0.16, 0, `r`],
          [-2.34, -8.34, 0.17, 0, `r`],
          [-6.33, -2.02, 0.11, 0, `r`],
          [-6.84, -2.33, 0.09, 8.6, `-`],
          [-8.59, 0.43, 0.06, 0, `r`],
          [-10.82, 3.95, 0.03, 8.6, `-`],
          [-12.15, 6.06, 0, 0, `r`],
          [-8.45, 8.41, 0.09, 8.6, `-`],
          [-6.06, 4.63, 0.13, 8.6, `-`],
          [4.28, 11.17, 0.37, 8.6, `-`],
          [8.35, 4.76, 0.45, 8.6, `-`],
          [8.97, 5.16, 0.46, 8.6, `-`],
        ],
      },
      4059363202: {
        x: 17,
        z: 283,
        base: 5.78,
        high: 30.2,
        year: 1880,
        ring: [
          [-30.79, -9.64, 0, 0, `G`],
          [22.72, 23.22, 0.82, 0, `C`],
          [31.17, 9.48, 0.96, 30.2, `-`],
          [-22.36, -23.38, 0.19, 0, `B`],
        ],
      },
      4071701786: {
        x: 83,
        z: -19,
        base: 8.51,
        high: 25.1,
        year: 1871,
        ring: [
          [-8.21, 6.24, 0, 0, `S`],
          [-1.44, 10.58, 0.13, 25.1, `-`],
          [9.1, -5.87, 0.35, 0, `r`],
          [2.33, -10.22, 0.2, 23.1, `-`],
        ],
      },
      4091763785: {
        x: 127,
        z: 281,
        base: 7.86,
        high: 23.3,
        year: 1891,
        ring: [
          [10, 12.17, 0.31, 0, `L`],
          [14.55, 4.88, 0.45, 17.3, `-`],
          [-3.99, -6.7, 0.2, 0, `r`],
          [-8.51, -9.52, 0.14, 0, `r`],
          [-13.05, -2.23, 0, 23.3, `-`],
        ],
      },
      4095406154: {
        x: -42,
        z: 370,
        base: 4.64,
        high: 17.3,
        year: 1876,
        ring: [
          [12.09, 1.04, 0.44, 0, `r`],
          [10.38, 0, 0.42, 0, `r`],
          [15.34, -7.58, 0.54, 17.3, `-`],
          [-15.17, -26.05, 0.1, 0, `B`],
          [-19.98, -18.38, 0, 9.6, `-`],
          [5.61, -2.88, 0.35, 9.6, `-`],
          [0.48, 5.28, 0.23, 0, `r`],
          [-0.92, 7.52, 0.2, 17.3, `-`],
          [-9.37, 20.99, 0, 0, `H`],
          [-2.89, 24.91, 0.07, 17.3, `-`],
        ],
      },
      4127014300: {
        x: 29,
        z: 98,
        base: 7,
        high: 36,
        year: 2005,
        ring: [
          [-21.93, -17.43, 0.09, 0, `M`],
          [-26.42, -10.47, 0, 0, `r`],
          [25.33, 22.05, 0.68, 0, `B`],
          [29.49, 15.05, 0.8, 25.9, `-`],
          [-5.18, -6.85, 0.35, 0, `r`],
        ],
      },
      4131482724: {
        x: 197,
        z: -165,
        base: 10.04,
        high: 25.3,
        year: 1860,
        ring: [
          [-27.46, -13.26, 0, 25.3, `-`],
          [23.77, 19.71, 1.14, 0, `B`],
          [27.74, 13.44, 1.14, 25.3, `-`],
          [-24.1, -18.99, 0.03, 0, `M`],
        ],
      },
      4150938075: {
        x: 204,
        z: 165,
        base: 9.82,
        high: 18.1,
        year: 1900,
        ring: [
          [-14.27, -5.86, 0, 18.1, `-`],
          [6.2, 7.11, 0.41, 0, `r`],
          [8.39, 8.49, 0.45, 0, `L`],
          [12.39, 2.17, 0.55, 18.1, `-`],
          [-10.27, -12.18, 0.09, 0, `r`],
        ],
      },
      415952245: {
        x: -17,
        z: 177,
        base: 6.04,
        high: 16.8,
        year: 1856,
        ring: [
          [-28.18, -12.35, 0, 16.8, `-`],
          [23.22, 20.1, 0.43, 0, `B`],
          [27.54, 13.27, 0.54, 16.8, `-`],
          [-23.87, -19.18, 0.11, 0, `M`],
        ],
      },
      4159649001: {
        x: 144,
        z: 253,
        base: 8.32,
        high: 5.6,
        year: 1901,
        ring: [
          [-13.81, 6.98, 0, 0, `r`],
          [-0.3, 15.41, 0.2, 5.6, `-`],
          [13.52, -6.73, 0.66, 0, `O`],
          [-0.52, -14.32, 0.44, 5.6, `-`],
        ],
      },
      4201919005: {
        x: 372,
        z: -174,
        base: 12.02,
        high: 37.3,
        year: 2017,
        ring: [
          [23.58, -15.73, 0.53, 0, `W`],
          [-1.26, -22.5, 0.51, 0, `C`],
          [-21.81, 11.04, 0, 28.8, `-`],
          [-1.21, 25.61, 0.06, 0, `L`],
        ],
      },
      4246389639: {
        x: 290,
        z: -46,
        base: 10.97,
        high: 13.6,
        year: 1827,
        ring: [
          [-7.98, 5.75, -0.01, 13.6, `-`],
          [-2.61, 8.75, 0.13, 6, `-`],
          [2.91, -1.14, 0.17, 0, `r`],
          [5.39, -5.57, 0.19, 0, `P`],
          [0.02, -8.58, 0.09, 13.1, `-`],
        ],
      },
      4248685785: {
        x: 301,
        z: -171,
        base: 11.53,
        high: 52.5,
        year: 1898,
        ring: [
          [-31.18, -7.16, 0.07, 52.5, `-`],
          [17.08, 30.34, 0, 0, `C`],
          [31.73, 6.79, 0.35, 52.5, `-`],
          [-17.46, -29.24, 0.41, 0, `B`],
        ],
      },
      4256734506: {
        x: 127,
        z: 108,
        base: 8.56,
        high: 34.7,
        year: 1882,
        ring: [
          [-2.89, 4.92, 0.23, 11.6, `-`],
          [22.75, 21.22, 0.5, 0, `C`],
          [30.56, 8.58, 0.64, 30.8, `-`],
          [-21.65, -23.1, 0.15, 0, `B`],
          [-27.67, -13.62, 0, 23.1, `-`],
          [-1.63, 2.94, 0.26, 0, `r`],
        ],
      },
      4261757218: {
        x: -145,
        z: 375,
        base: 3.5,
        high: 21.6,
        year: 1863,
        ring: [
          [-7.94, 18.21, 0.05, 10.1, `-`],
          [15.07, -18.23, 0.22, 0, `H`],
          [8.45, -22.41, 0.13, 21.6, `-`],
          [-13.86, 12.92, 0, 0, `N`],
        ],
      },
      4265285806: {
        x: 55,
        z: 194,
        base: 7.15,
        high: 26.1,
        year: 1900,
        ring: [
          [-15.07, -5.03, 0, 21.6, `-`],
          [10.89, 10.92, 0.49, 24.5, `-`],
          [15.22, 3.84, 0.62, 0, `O`],
          [-11.57, -10.74, 0.09, 0, `B`],
        ],
      },
      4289340011: {
        x: 68,
        z: 362,
        base: 6.32,
        high: 7.5,
        year: 1822,
        ring: [
          [-8.58, 9.04, 0, 7.5, `-`],
          [-4.11, 11.81, 0.02, 7.5, `-`],
          [9.14, -8.99, 0.48, 0, `G`],
          [4.66, -11.77, 0.45, 7.5, `-`],
        ],
      },
      4289414243: {
        x: 261,
        z: 20,
        base: 10.08,
        high: 23.6,
        year: 1900,
        ring: [
          [7.27, 6.73, 0.68, 0, `r`],
          [17.7, 12.9, 0.94, 0, `L`],
          [19.82, 5.73, 0.94, 23.6, `-`],
          [-15.53, -15.2, 0.05, 0, `C`],
          [-19.36, -9.1, 0, 0, `r`],
          [-14.96, -6.49, 0.09, 23.6, `-`],
          [-2.5, 0.9, 0.41, 0, `r`],
          [-0.97, 1.8, 0.45, 0, `r`],
          [0.15, -0.07, 0.46, 0, `r`],
          [8.41, 4.82, 0.69, 0, `r`],
        ],
      },
      436184425: {
        x: -128,
        z: 382,
        base: 3.6,
        high: 23.6,
        year: 1869,
        ring: [
          [-14.66, -5.07, 0, 14.1, `-`],
          [11.32, 11.33, 0.22, 0, `B`],
          [15.36, 4.95, 0.27, 23.2, `-`],
          [-10.63, -11.47, 0.03, 21.5, `-`],
        ],
      },
      438966908: {
        x: -88,
        z: 282,
        base: 4.23,
        high: 31.3,
        year: 1869,
        ring: [
          [23.96, 26.72, 0.58, 0, `B`],
          [31.96, 14.06, 0.78, 24.4, `-`],
          [6.26, -2.16, 0.51, 0, `r`],
          [-13.68, -14.75, 0.29, 31.3, `-`],
          [-19.6, -18.49, 0.23, 0, `M`],
          [-27.59, -5.83, 0, 21.5, `-`],
        ],
      },
      445566367: {
        x: -31,
        z: 437,
        base: 4.43,
        high: 25.5,
        year: 1889,
        ring: [
          [-10.51, 11.12, 0, 0, `r`],
          [-4.21, 14.9, 0.01, 14.4, `-`],
          [10.95, -10.37, 0.26, 0, `H`],
          [4.65, -14.15, 0.26, 25.5, `-`],
        ],
      },
      454228980: {
        x: -90,
        z: 261,
        base: 4.46,
        high: 34.2,
        year: 1882,
        ring: [
          [-10.13, 3.84, 0.1, 0, `r`],
          [6.46, 14.32, 0.29, 0, `r`],
          [12.76, 4.34, 0.47, 26.4, `-`],
          [20.47, -7.87, 0.68, 0, `G`],
          [-2.07, -22.09, 0.45, 0, `M`],
          [-17.6, 2.51, 0, 31.1, `-`],
          [-11.66, 6.26, 0.06, 0, `r`],
        ],
      },
      456358756: {
        x: -13,
        z: 449,
        base: 4.42,
        high: 27.3,
        year: 1893,
        ring: [
          [2.09, 7.88, 0.04, 12.1, `-`],
          [13.01, -10.34, 0.18, 0, `H`],
          [-0.14, -18.23, 0.25, 14.4, `-`],
          [-14.44, 5.6, 0.03, 0, `r`],
          [-1.45, 13.33, 0, 0, `r`],
        ],
      },
      466924411: {
        x: 282,
        z: -35,
        base: 10.7,
        high: 24,
        year: 1907,
        ring: [
          [3.82, 10.21, 0.42, 0, `L`],
          [9.5, 0.05, 0.51, 6.3, `-`],
          [-6.09, -8.66, 0.14, 0, `C`],
          [-12.28, 1.23, 0.01, 0, `r`],
        ],
      },
      467251159: {
        x: 125,
        z: -48,
        base: 8.92,
        high: 27.6,
        year: 1885,
        ring: [
          [-28.4, -13.92, 0.01, 27.6, `-`],
          [23.83, 19.57, 1.08, 0, `B`],
          [27.91, 13.22, 1.16, 24, `-`],
          [-24.33, -20.27, 0.08, 0, `M`],
        ],
      },
      50118105: {
        x: 141,
        z: -67,
        base: 9.09,
        high: 47.9,
        year: 1890,
        ring: [
          [16.22, 25.47, 1.09, 0, `B`],
          [32.13, 0.67, 1.45, 0, `r`],
          [30.48, -0.39, 1.43, 40.7, `-`],
          [-20.11, -32.82, 0.33, 0, `M`],
          [-36.01, -8.01, 0, 23.8, `-`],
          [-13.86, 6.19, 0.49, 0, `r`],
          [-6.07, 11.18, 0.66, 23.8, `-`],
        ],
      },
      511289248: {
        x: 75,
        z: 366,
        base: 6.34,
        high: 14.9,
        year: 1822,
        ring: [
          [-11.11, 7.81, 0, 14.9, `-`],
          [-1.48, 13.75, 0.04, 14.9, `-`],
          [11.74, -7.01, 0.53, 0, `G`],
          [2.14, -12.99, 0.46, 7.5, `-`],
        ],
      },
      519067016: {
        x: 23,
        z: 138,
        base: 6.94,
        high: 20.9,
        year: 1860,
        ring: [
          [-14.01, -2.57, 0, 0, `O`],
          [11.88, 14.15, 0.25, 0, `B`],
          [14.85, 9.55, 0.32, 20.9, `-`],
          [-2.48, -1.64, 0.14, 20.9, `-`],
          [0.17, -5.76, 0.2, 20.9, `-`],
          [-8.38, -11.28, 0.11, 20.9, `-`],
        ],
      },
      519096184: {
        x: 25,
        z: 238,
        base: 6.32,
        high: 16.1,
        year: 1863,
        ring: [
          [10.25, 10.65, 0.34, 0, `r`],
          [14.45, 3.82, 0.45, 16.1, `-`],
          [-10.15, -11.29, 0.1, 0, `B`],
          [-14.35, -4.46, 0, 16.1, `-`],
        ],
      },
      529361731: {
        x: -16,
        z: 311,
        base: 5.34,
        high: 20.8,
        year: 1854,
        ring: [
          [6.5, 8.87, 0.39, 0, `r`],
          [10.69, 2.16, 0.5, 0, `r`],
          [9.08, 1.16, 0.48, 20.8, `-`],
          [-12.77, -12.39, 0.1, 0, `B`],
          [-16.96, -5.69, 0, 7, `-`],
          [4.7, 7.76, 0.36, 0, `r`],
        ],
      },
      552625555: {
        x: 278,
        z: -131,
        base: 11.21,
        high: 52.7,
        year: 1897,
        ring: [
          [7.6, 3.83, 0.07, 0, `r`],
          [-5.07, -4.31, 0.1, 0, `r`],
          [-3.45, -6.67, 0.11, 52.7, `-`],
          [-24.42, -21.04, 0.14, 0, `B`],
          [-32.56, -7.94, 0.12, 52.7, `-`],
          [19.07, 24.16, 0, 0, `C`],
          [26.07, 12.9, 0.07, 52.7, `-`],
          [9.27, 1.39, 0.09, 0, `r`],
        ],
      },
      555757339: {
        x: -11,
        z: 167,
        base: 6.14,
        high: 25.7,
        year: 1870,
        ring: [
          [-29.87, -9.18, 0.01, 16.7, `-`],
          [21.54, 23.27, 0.44, 0, `B`],
          [30.03, 9.81, 0.67, 25.7, `-`],
          [-21.37, -22.65, 0.21, 0, `M`],
        ],
      },
      565719768: {
        x: 103,
        z: 120,
        base: 8.26,
        high: 14,
        year: 1856,
        ring: [
          [9.73, 10.32, 0.3, 0, `r`],
          [13.93, 3.7, 0.38, 14, `-`],
          [-11.89, -12.71, 0.11, 0, `B`],
          [-16.1, -6.09, 0, 14, `-`],
          [4.92, 7.27, 0.25, 0, `r`],
        ],
      },
      573811624: {
        x: 175,
        z: 201,
        base: 8.99,
        high: 31,
        year: 1894,
        ring: [
          [0.78, 30.33, 0.47, 0, `L`],
          [23.02, -4.81, 0.98, 0, `r`],
          [20.7, -6.28, 0.94, 31, `-`],
          [-2.45, -20.94, 0.49, 0, `r`],
          [-8.93, -10.69, 0.37, 0, `r`],
          [3.51, -2.81, 0.62, 0, `r`],
          [0.87, 1.37, 0.57, 0, `r`],
          [-11.59, -6.51, 0.32, 27.6, `-`],
          [-25.88, 16.08, 0, 0, `O`],
        ],
      },
      596403148: {
        x: 316,
        z: -83,
        base: 11.08,
        high: 55.8,
        year: 1927,
        ring: [
          [-22.79, 12.43, 0, 0, `P`],
          [-0.24, 24.33, 0.27, 0, `L`],
          [21.62, -11.02, 0.49, 24.1, `-`],
          [0, -24.4, 0.25, 0, `C`],
        ],
      },
      621864461: {
        x: 160,
        z: 168,
        base: 8.91,
        high: 26.8,
        year: 1896,
        ring: [
          [-15.94, -1.37, 0, 23.1, `-`],
          [7.5, 13.48, 0.47, 0, `r`],
          [15.44, 0.94, 0.62, 23.3, `-`],
          [-8.01, -13.9, 0.15, 0, `C`],
        ],
      },
      623800918: {
        x: 76,
        z: 166,
        base: 7.48,
        high: 22.9,
        year: 1857,
        ring: [
          [11.86, 4.72, 0.58, 0, `r`],
          [6.61, 1.38, 0.51, 0, `r`],
          [9.69, -3.49, 0.55, 14.5, `-`],
          [-11.45, -16.92, 0.22, 0, `B`],
          [-22.29, 0.13, 0, 0, `O`],
          [5.56, 14.63, 0.5, 22.2, `-`],
        ],
      },
      646067652: {
        x: 46,
        z: 236,
        base: 6.42,
        high: 46.7,
        year: 1903,
        ring: [
          [27.05, 17.57, 0.84, 0, `C`],
          [30.77, 11.5, 0.94, 25.9, `-`],
          [-22.07, -20.95, 0.24, 0, `r`],
          [-23.47, -21.81, 0.22, 0, `B`],
          [-31.15, -9.29, 0, 16, `-`],
          [-6.72, 5.71, 0.35, 0, `r`],
          [-2.77, -0.73, 0.47, 0, `r`],
          [3.9, 3.37, 0.55, 30.4, `-`],
          [25.52, 16.63, 0.82, 0, `r`],
        ],
      },
      648393657: {
        x: -35,
        z: 339,
        base: 4.84,
        high: 25,
        year: 1877,
        ring: [
          [-17.97, -1.77, 0, 21.8, `-`],
          [8.98, 14.95, 0.39, 0, `r`],
          [17.09, 1.99, 0.6, 24.9, `-`],
          [-9.84, -14.73, 0.2, 0, `B`],
        ],
      },
      655812867: {
        x: 252,
        z: 70,
        base: 10.56,
        high: 22.5,
        year: 1890,
        ring: [
          [-16.96, 10.62, 0, 0, `S`],
          [-4.07, 17.3, 0.32, 17.3, `-`],
          [5.53, 1.1, 0.37, 0, `r`],
          [7.82, -2.76, 0.38, 3.9, `-`],
          [10.9, -7.96, 0.39, 0, `r`],
          [-1.58, -15.35, 0.08, 22.3, `-`],
        ],
      },
      681370182: {
        x: 152,
        z: 69,
        base: 9.13,
        high: 43.7,
        year: 1903,
        ring: [
          [-3.54, 2.08, 0.16, 43.7, `-`],
          [-5.24, 4.9, 0.13, 0, `r`],
          [-1.14, 7.39, 0.16, 30.3, `-`],
          [21.77, 21.3, 0.35, 0, `C`],
          [33.37, 2.49, 0.5, 0, `S`],
          [-19.87, -26.24, 0.18, 0, `B`],
          [-28.31, -12.96, 0, 43.7, `-`],
        ],
      },
      717287242: {
        x: -83,
        z: 415,
        base: 3.91,
        high: 26.4,
        year: 1868,
        ring: [
          [5.83, 13.98, 0.23, 0, `r`],
          [13.65, 0.96, 0.38, 0, `r`],
          [11.36, -0.41, 0.36, 25.6, `-`],
          [-10.61, -13.59, 0.14, 0, `B`],
          [-18.42, -0.57, 0, 11.7, `-`],
        ],
      },
      759471162: {
        x: -95,
        z: 330,
        base: 4.07,
        high: 22.5,
        year: 1876,
        ring: [
          [-14.95, -5.11, 0, 22.5, `-`],
          [10.58, 11.01, 0.29, 0, `B`],
          [14.53, 4.76, 0.37, 22.5, `-`],
          [-11, -11.37, 0.08, 0, `r`],
        ],
      },
      786486817: {
        x: 153,
        z: 177,
        base: 8.84,
        high: 23.2,
        year: 1888,
        ring: [
          [-12.99, -3.98, 0, 23.2, `-`],
          [-5.44, 0.8, 0.14, 0, `r`],
          [10.45, 10.86, 0.46, 0, `r`],
          [14.5, 4.48, 0.54, 23.2, `-`],
          [-8.94, -10.37, 0.07, 0, `C`],
        ],
      },
      78761809: {
        x: -140,
        z: 323,
        base: 3.46,
        high: 20,
        year: 1860,
        ring: [
          [1.09, -9.89, 0.2, 0, `M`],
          [-8.56, 5.38, 0.01, 0, `H`],
          [-0.39, 10.53, 0.12, 20, `-`],
          [9.25, -4.74, 0.31, 20, `-`],
        ],
      },
      820548820: {
        x: 269,
        z: -13,
        base: 10.41,
        high: 4.2,
        year: 1928,
        ring: [
          [-10.94, -2.25, -0.01, 4.2, `-`],
          [6.19, 8.14, 0.43, 0, `L`],
          [10.16, 1.59, 0.55, 4.2, `-`],
          [-6.96, -8.81, 0.1, 0, `C`],
        ],
      },
      825603086: {
        x: -132,
        z: 402,
        base: 3.61,
        high: 4.7,
        year: 1955,
        ring: [
          [-10.58, 0.5, 0, 0, `N`],
          [2.26, 12.02, 0.05, 0, `B`],
          [11.24, -2.21, 0.15, 4.7, `-`],
          [-3.14, -11.29, 0.06, 4.7, `-`],
        ],
      },
      832054452: {
        x: -16,
        z: 502,
        base: 4.2,
        high: 20.6,
        year: 1868,
        ring: [
          [-10.39, 6.34, 0, 0, `N`],
          [-5.39, 10.88, 0.01, 17.9, `-`],
          [9.77, -5.79, 0.11, 0, `r`],
          [4.38, -9.89, 0.1, 10.5, `-`],
        ],
      },
      833440886: {
        x: -92,
        z: 296,
        base: 4.11,
        high: 21.6,
        year: 1856,
        ring: [
          [-27.92, -12.99, 0, 21.6, `-`],
          [23.64, 19.57, 0.6, 0, `B`],
          [27.96, 12.72, 0.7, 21.6, `-`],
          [-23.59, -19.83, 0.12, 0, `M`],
        ],
      },
      838893793: {
        x: 166,
        z: -106,
        base: 10.07,
        high: 47.3,
        year: 1904,
        ring: [
          [22.16, 12.57, 0.84, 42, `-`],
          [-3.31, -3.76, 0.3, 42, `-`],
          [4.97, -16.68, 0.45, 0, `P`],
          [-4.25, -22.6, 0.21, 32.6, `-`],
          [-16.69, -3.18, 0, 0, `r`],
          [-7.68, 2.59, 0.21, 0, `r`],
          [-11.7, 8.86, 0.12, 39.8, `-`],
          [13.99, 25.33, 0.65, 0, `B`],
        ],
      },
      844945585: {
        x: 263,
        z: 81,
        base: 11.04,
        high: 16.7,
        year: 1897,
        ring: [
          [3.82, -7.88, 0.06, 0, `r`],
          [2.85, -8.46, 0.04, 0, `r`],
          [1.31, -5.86, 0.04, 16.7, `-`],
          [-8.05, 9.95, 0, 0, `S`],
          [-2.32, 12.92, 0.12, 0, `L`],
        ],
      },
      85748253: {
        x: -1,
        z: 321,
        base: 5.65,
        high: 17.6,
        year: 1826,
        ring: [
          [-10.01, 6.45, 0.01, 17.6, `-`],
          [2.94, 14.48, 0.2, 17.6, `-`],
          [15.85, -6.16, 0.55, 0, `G`],
          [2.87, -14.15, 0.36, 17.6, `-`],
          [-0.77, -8.33, 0.26, 0, `r`],
          [-4.3, -2.69, 0.17, 0, `r`],
          [2.17, 1.34, 0.27, 0, `r`],
          [-1.39, 7.02, 0.17, 0, `r`],
          [-7.86, 3, 0.07, 0, `r`],
        ],
      },
      887885132: {
        x: 221,
        z: 140,
        base: 10.17,
        high: 11.5,
        year: 1960,
        ring: [
          [4.8, 4.76, 0.44, 0, `r`],
          [8.22, 6.92, 0.5, 0, `L`],
          [11.7, 1.42, 0.57, 11.5, `-`],
          [-10.82, -12.85, 0.07, 11.5, `-`],
          [-14.68, -6.75, 0, 8.4, `-`],
          [-4.52, -0.32, 0.23, 0, `r`],
          [-4.14, -0.91, 0.24, 0, `r`],
          [0.98, 2.34, 0.36, 0, `r`],
          [0.6, 2.93, 0.35, 8.4, `-`],
          [4.42, 5.34, 0.43, 0, `L`],
        ],
      },
      93586602: {
        x: 262,
        z: -108,
        base: 11.03,
        high: 54.2,
        year: 1897,
        ring: [
          [-36.45, 1.04, 0.29, 0, `P`],
          [17.23, 29.85, 0, 0, `C`],
          [35.07, 1.16, 0.18, 52.9, `-`],
          [-16.56, -30.94, 0.3, 0, `B`],
        ],
      },
      944358016: {
        x: -30,
        z: 198,
        base: 5.74,
        high: 41.3,
        year: 1895,
        ring: [
          [-27.98, -13.07, 0, 41.3, `-`],
          [23.42, 19.39, 0.41, 0, `B`],
          [27.71, 12.59, 0.51, 22.8, `-`],
          [-23.7, -19.87, 0.09, 0, `M`],
        ],
      },
      982358911: {
        x: 185,
        z: 37,
        base: 9.61,
        high: 21.3,
        year: 1886,
        ring: [
          [-11.08, 10.51, 0, 0, `S`],
          [-3.98, 14.43, 0.02, 21.3, `-`],
          [11.28, -10.14, 0.23, 0, `r`],
          [4.4, -14.41, 0.26, 21.3, `-`],
        ],
      },
    };
  }))();
}
function ut(e, t, n, r) {
  return {
    B: I(z([200, 187, 162]), R([198, 176, 140]), B([202, 188, 160]), 12, e, {
      tier: { pier: 1.3, spandrel: `panel` },
      mid: { pier: 1.3 },
      topTier: { pier: 1.3 },
      metal: [96, 92, 82],
      ground: { bays: t, post: 0.9 },
      shop: n,
    }),
    C: H(r, 11, V),
  };
}
var z, B, dt, ft, pt, V, mt, ht, gt, _t, vt, yt, bt, xt, St, H, Ct, wt, Tt, Et, Dt, Ot, kt;
function At() {
  return (At = t(() => {
    (M(),
      Pe(),
      st(),
      lt(),
      ze(),
      (z = (e, t = 0.14) => O(`stone.limestone`, e, t)),
      (B = (e, t = 0.28) => O(`terracotta`, e, t)),
      (dt = (e) => O(`stone.granite`, e, 0.25)),
      (ft = [146, 76, 58]),
      (pt = [134, 84, 68]),
      (V = [188, 160, 122]),
      (mt = [186, 164, 130]),
      (ht = [
        [134, 84, 68],
        [156, 92, 72],
        [118, 78, 68],
        [168, 122, 96],
        [140, 74, 58],
        [128, 104, 94],
        [172, 160, 142],
      ]),
      (gt = [
        [74, 78, 74],
        [40, 56, 72],
        [112, 42, 38],
        [34, 36, 38],
        [158, 152, 136],
        [58, 76, 60],
        [108, 84, 60],
        [186, 180, 166],
        [70, 64, 84],
      ]),
      (_t = [`dsr`, `sDl`, `rsd`, `oDs`, `ddr`, `lsD`, `sdr`, `Dsd`, `rls`]),
      (vt = [`lintel`, `segment`, `flat`, `lintel`, `keystone`]),
      (yt = [
        [2, 1],
        [2, 2],
        [1, 1],
        [3, 2],
      ]),
      (bt = [
        [30, 30, 32],
        [44, 62, 50],
        [92, 42, 36],
        [70, 72, 74],
      ]),
      (xt = [
        [`SNOWSHOE CERAMICS`, `homewares`, [226, 220, 206], [40, 60, 90]],
        [`THE BACK DOOR`, `bar`, [28, 24, 26], [236, 170, 60]],
        [`ATELIER BISE`, `tailor`, [52, 44, 40], [232, 220, 190]],
        [`PLUM & PULLEY`, `restaurant`, [96, 34, 58], [244, 226, 200]],
        [`MERCER STREET MUSIC`, `instruments`, [30, 62, 74], [240, 214, 140]],
        [`ONE FLIGHT UP`, `gallery`, null, [240, 238, 232]],
        [`KNOT & NEEDLE`, `rugs`, [150, 60, 40], [244, 236, 216]],
        [`OYSTERMAN`, `seafood`, [30, 52, 84], [240, 238, 230]],
        [`SLOW SUNDAY`, `vintage`, [236, 196, 80], [30, 30, 32]],
        [`TALL ORDER`, `coffee`, [238, 234, 224], [30, 30, 32]],
        [`NINTH LOFT`, `furniture`, [34, 36, 38], [236, 232, 222]],
        [`GRIT & GLAZE`, `lighting`, [62, 80, 64], [238, 228, 196]],
        [`FILM STOCK`, `cameras`, [196, 40, 36], [248, 244, 236]],
        [`MARROW & THYME`, `bistro`, [36, 54, 44], [236, 214, 150]],
        [`PAPER CRANE`, `ramen`, [168, 30, 34], [248, 240, 224]],
        [`ROOFTOP SEED CO.`, `plants`, [46, 92, 60], [244, 240, 226]],
      ].map(([e, t, n, r]) => ({ from: 0, to: 0, text: e, trade: t, board: n, ink: r }))),
      (St = 0),
      (H = (e, t, n) => {
        let r = St++,
          i = Math.max(2, Math.round(e * 0.75)),
          a = Array.from(
            { length: i },
            (e, t) => _t[(r * 4 + Math.floor(t / 3) * 5) % _t.length][t % 3],
          ),
          o = a.indexOf(`D`),
          s = { d: `dock`, r: `shutter`, o: `door`, l: `lobby`, D: `doors` },
          c = o > 0 && a[o - 1] === `s` ? o - 1 : o,
          l = a[o + 1] === `s` ? o + 1 : o;
        return Ie(R(n ?? ht[(r * 3) % ht.length], 0.6), t, e, {
          iron: gt[(r * 5) % gt.length],
          high: 4.4 + (r % 4) * 0.15,
          tier: {
            head: vt[(r * 2) % vt.length],
            rise: 0.26,
            panes: yt[(r * 3) % yt.length],
            ...(r % 3 == 1 ? { band: 0.3 } : {}),
            ...(r % 4 == 2 ? { pierKind: `quoin`, pierOut: 0.06 } : {}),
          },
          crown: {
            kind: [`simple`, `dentil`, `coping`, `bracketed`][r % 4],
            high: [0.7, 0.75, 0.25, 0.95][r % 4],
          },
          ground: {
            bays: i,
            doors: Object.fromEntries(a.flatMap((e, t) => (e === `s` ? [] : [[t, s[e]]]))),
            ...(o >= 0 ? { signs: [{ ...xt[r % xt.length], from: c, to: l }] } : {}),
          },
          front: { escape: e > 2 && r % 5 != 3 && bt[(r * 3) % bt.length] },
        });
      }),
      (Ct = {
        825603086: {
          name: `419 Broadway`,
          party: R(pt),
          house: !1,
          fronts: (() => {
            let e = {
              ...F(R([172, 160, 140]), [196, 188, 170], 0, [1], {
                high: 4.1,
                crown: { kind: `coping`, high: 0.2, parapet: 0.3, ends: !1 },
              }),
              tiers: [],
            };
            return {
              B: {
                ...e,
                ground: {
                  ...e.ground,
                  bays: 4,
                  signs: [
                    { from: 0, to: 1, text: `CANAL GIFTS & LUGGAGE`, board: [188, 34, 38] },
                    {
                      from: 2,
                      to: 3,
                      text: `WATCHES  BAGS  SCARVES`,
                      board: [242, 196, 36],
                      ink: [22, 22, 24],
                    },
                  ],
                },
              },
              N: {
                ...e,
                ground: {
                  ...e.ground,
                  bays: 4,
                  signs: [
                    { from: 0, to: 3, text: `PERFUME   JEWELRY   SOUVENIRS`, board: [28, 70, 150] },
                  ],
                },
              },
            };
          })(),
        },
        3166470788: {
          name: `423 Broadway`,
          parapet: 0.3,
          fronts: {
            B: F(R(ft), [170, 152, 128], 2, [3], {
              high: 4.6,
              tier: {
                mull: 1.05,
                mullKind: `none`,
                head: `lintel`,
                giant: !1,
                pierOut: 0,
                spandrel: void 0,
                panes: [3, 2],
              },
              crown: { high: 0.9, look: k([112, 92, 78]) },
              shop: { text: `PHONE  REPAIR  UNLOCK`, board: [26, 90, 60] },
            }),
            M: H(3, 2),
          },
        },
        436184425: {
          name: `425 Broadway`,
          fronts: {
            B: N([214, 214, 206], 4, [3], {
              tier: { mullKind: `plain`, rise: 0.22, head: `segment`, trimHead: !1 },
              shop: { text: `EARLE & SON  SNEAKERS` },
              front: { pediments: [{ from: 1.6, to: 6, rise: 0.95, round: !0 }] },
            }),
            M: H(3, 4),
          },
        },
        1808855202: {
          name: `427 Broadway`,
          fronts: (() => {
            let e = N([216, 208, 188], 4, [1, 4, 1], {
              tier: { head: `arch`, spandrel: `rosette`, pier: 0.45, mull: 0.42 },
              shop: [
                { text: `MADERA HOME`, to: 1 },
                { text: `BOLT & BOBBIN  TRIMMINGS`, from: 2 },
              ],
              front: { pediments: [{ from: 3.6, to: 12.6, rise: 1.5 }] },
            });
            return {
              B: e,
              H: L(e, [[3, 3, 3, 3]], {
                bays: 8,
                doors: { 5: `doors`, 7: `lobby` },
                signs: [{ from: 0, to: 2, text: `MADERA HOME` }],
              }),
            };
          })(),
        },
        2703340792: {
          name: `433 Broadway`,
          house: !1,
          back: `bare`,
          fronts: (() => {
            let e = N([92, 94, 96], 5, [2, 2, 2, 2], {
              high: 4.8,
              tier: {
                mullKind: `flat`,
                mull: 0.12,
                pier: 0.34,
                pierKind: `plain`,
                pierOut: 0.2,
                giant: !0,
                under: 0.06,
                over: 0.05,
                spandrel: void 0,
                band: 0,
                fill: `fixed`,
                panes: [1, 1],
                deep: 0.3,
              },
              ground: { posts: `none`, bays: 4, cap: `none`, post: 0.34 },
              shop: { text: `HUDSON FIRST BANK`, from: 1, to: 2, board: [20, 62, 110] },
              crown: { kind: `coping`, high: 0.25, ends: !1 },
            });
            return { B: e, H: L(e, [[2, 2, 2, 2, 2]], { bays: 5 }) };
          })(),
        },
        759471162: {
          name: `441 Broadway`,
          fronts: {
            B: F(R(ft), [186, 176, 156], 4, [3], {
              tier: { head: `flat`, mull: 0.16, spandrel: `iron`, mullLook: k([52, 66, 58]) },
              crown: { kind: `simple`, high: 0.8 },
              shop: { text: `NORTH DAKOTA DENIM`, board: [30, 44, 84] },
            }),
            M: H(3, 4),
          },
        },
        3140042164: {
          name: `443 Broadway`,
          fronts: {
            B: P(`stone.limestone`, [208, 202, 188], 4, 6, {
              tier: { head: `arch`, mull: 0.8, over: 0.16, trimHead: !0 },
              crown: { kind: `bracketed`, high: 1.5, look: k([204, 198, 184]) },
              front: { pediments: [{ from: 4.6, to: 10.9, rise: 1.5, round: !0 }] },
              shop: [
                { text: `ACME PAPER & TWINE`, to: 1 },
                { text: `VELO CLUB`, from: 2, board: [206, 84, 34] },
              ],
            }),
            M: H(6, 4, V),
          },
        },
        1397166868: {
          name: `447 Broadway`,
          fronts: {
            B: P(`stone.limestone`, [196, 184, 162], 4, 3, {
              tier: { head: `arch`, rise: 0.5, mull: 0.5, mullKind: `flat`, band: 0.4, over: 0.15 },
              shop: { text: `LUNETTES  OPTICIANS`, board: [38, 54, 46] },
            }),
            M: H(4, 4),
          },
        },
        833440886: {
          name: `449 Broadway`,
          fronts: {
            B: P(`stone.marble`, [205, 203, 196], 4, 3, {
              shop: { text: `THE BUTTON HOUSE`, board: [120, 28, 36] },
            }),
            M: H(3, 4),
          },
        },
        438966908: {
          name: `451 Broadway`,
          fronts: {
            B: I(z([206, 197, 178]), z([206, 197, 178]), z([206, 197, 178]), 6, [3, 3], {
              baseFloors: 1,
              topFloors: 1,
              high: 6,
              mid: { spandrel: `panel` },
              crown: { high: 1.3, kind: `modillion` },
              ground: { bays: 3, cap: `simple` },
              shop: {
                text: `C3B`,
                board: [236, 232, 222],
                ink: [24, 24, 26],
                high: 0.9,
                from: 1,
                to: 1,
              },
            }),
            M: N([196, 192, 178], 4, [3, 3], {
              tier: { mullKind: `plain` },
              ground: { doors: { 0: `dock`, 2: `shutter` } },
            }),
          },
        },
        2037488959: {
          name: `455 Broadway`,
          fronts: {
            B: P(`stone.limestone`, [190, 181, 164], 4, 5, {
              tier: { head: `lintel` },
              shop: { text: `NAGU`, banners: 1, board: [126, 22, 34] },
            }),
          },
        },
        2486420312: {
          name: `459 Broadway`,
          fronts: (() => {
            let e = P(`stone.limestone`, [212, 202, 182], 4, 6, {
              tier: {
                groups: [6],
                head: `arch`,
                mull: 0.5,
                mullKind: `corinthian`,
                band: 0.5,
                pier: 0.9,
                pierKind: `quoin`,
                pierOut: 0.1,
                over: 0.1,
                spandrel: `panel`,
              },
              crown: { high: 1.4 },
              shop: [
                {
                  text: `GRAND STREET SOUND  RECORDS & HI-FI`,
                  board: [22, 22, 24],
                  ink: [246, 190, 60],
                },
              ],
            });
            return {
              B: e,
              G: L(e, [[1, 5, 1, 5, 1]], {
                bays: 9,
                doors: { 4: `doors`, 8: `lobby` },
                signs: [
                  {
                    from: 0,
                    to: 3,
                    text: `GRAND STREET SOUND`,
                    board: [22, 22, 24],
                    ink: [246, 190, 60],
                  },
                ],
              }),
            };
          })(),
        },
        3141920124: {
          name: `471 Broadway`,
          fronts: {
            B: P(`stone.limestone`, [202, 192, 174], 4, 3, {
              tier: { head: `flat` },
              shop: { text: `SPRUCE ST. BAGELS`, board: [232, 222, 196], ink: [70, 40, 26] },
            }),
          },
        },
        2544743131: {
          name: `473 Broadway`,
          fronts: {
            B: I(z([192, 184, 166]), z([192, 184, 166]), z([192, 184, 166]), 8, [3], {
              topFloors: 1,
              baseFloors: 2,
              ground: { bays: 3 },
              crown: { kind: `coping`, high: 0.3, ends: !1 },
              metal: [196, 190, 174],
              shop: { text: `HALF MOON SHOES` },
            }),
            M: Ie(R(V), 7, 4),
          },
        },
        944358016: {
          name: `475 Broadway`,
          fronts: {
            B: I(z([196, 188, 170]), z([196, 188, 170]), z([196, 188, 170]), 8, [3], {
              topFloors: 1,
              baseFloors: 2,
              ground: { bays: 3 },
              crown: { kind: `coping`, high: 0.3, ends: !1 },
              metal: [196, 190, 174],
              shop: { text: `ATELIER NUAGE` },
            }),
            M: Ie(R(V), 7, 4),
          },
          tank: [0, 4],
        },
        3752528086: {
          name: `477 Broadway`,
          fronts: {
            B: N([214, 202, 176], 4, [3, 3], {
              tier: { head: `segment`, rise: 0.35 },
              ground: { look: k([166, 34, 30]) },
              shop: {
                text: `JADE RIVER MART`,
                banners: 2,
                board: [236, 186, 46],
                ink: [160, 24, 24],
                high: 0.6,
              },
            }),
            M: H(6, 4),
          },
        },
        415952245: {
          name: `481 Broadway`,
          fronts: {
            B: P(`stone.limestone`, [184, 176, 162], 3, 3, {
              tier: { fill: `brick`, head: `flat` },
              crown: { kind: `coping`, high: 0.2, ends: !1 },
              shop: { text: `SURPLUS  ARMY & NAVY`, board: [64, 70, 44] },
            }),
            M: H(4, 3),
          },
        },
        555757339: {
          name: `483 Broadway`,
          fronts: {
            B: N([224, 216, 194], 4, [3, 3], {
              tier: { mullKind: `plain` },
              crown: { urns: [0.3, 7.95, -0.3] },
              shop: {
                text: `YELLOW CAT  SNEAKERS`,
                banners: 1,
                board: [244, 200, 40],
                ink: [20, 20, 22],
                high: 0.6,
              },
            }),
            M: H(6, 4),
          },
        },
        1220446976: {
          name: `487 Broadway`,
          fronts: (() => {
            let e = I(z([176, 166, 148]), R([150, 120, 92]), B([186, 170, 144]), 12, [3], {
              baseFloors: 2,
              topFloors: 3,
              metal: [120, 122, 114],
              tier: { pierKind: `banded`, pier: 1 },
              mid: { spandrel: `panel`, pierKind: `quoin`, pier: 1 },
              topTier: { pier: 1, spandrel: `rosette` },
              ground: { bays: 3 },
              crown: { high: 2.2 },
              shop: { text: `SILK EXCHANGE CAF\u00c9`, board: [24, 40, 34], ink: [226, 196, 120] },
            });
            return {
              B: e,
              O: L(e, [[3, 3, 3, 3, 3, 3, 3, 3, 3]], {
                bays: 9,
                doors: { 4: `lobby`, 1: `doors` },
                signs: [
                  {
                    from: 0,
                    to: 1,
                    text: `SILK EXCHANGE CAF\u00c9`,
                    board: [24, 40, 34],
                    ink: [226, 196, 120],
                  },
                  {
                    from: 6,
                    to: 7,
                    text: `BROOME LIGHTING`,
                    board: [226, 222, 210],
                    ink: [30, 30, 30],
                  },
                ],
              }),
              M: L(e, [[3]], { doors: { 0: `shutter`, 1: `dock` } }),
            };
          })(),
          tank: [10, -4],
        },
        519067016: {
          name: `489 Broadway`,
          fronts: (() => {
            let e = P(`stone.limestone`, [176, 166, 152], 4, 2, {
              high: 4.6,
              tier: { head: `lintel`, mull: 0.8 },
              crown: { high: 1 },
              ground: { bays: 2 },
              shop: { text: `CORNER FLOWERS & FRUIT`, awning: [30, 78, 48] },
            });
            return {
              B: e,
              O: L(
                e,
                [[12]],
                {
                  bays: 8,
                  doors: { 5: `door`, 7: `shutter` },
                  awning: [30, 78, 48],
                  signs: [{ from: 0, to: 2, text: `CORNER FLOWERS & FRUIT`, board: [30, 78, 48] }],
                },
                { wall: R([140, 86, 70]), pier: 0.7 },
              ),
            };
          })(),
        },
        2739303711: {
          name: `491 Broadway`,
          fronts: {
            B: I(z([188, 180, 164]), z([208, 200, 182]), z([208, 200, 182]), 12, [4], {
              topFloors: 2,
              metal: [70, 76, 72],
              pier: 0.8,
              crown: { kind: `deep`, high: 2, look: O(`copper.green`, [112, 152, 134], 0.4) },
              ground: { bays: 3 },
              shop: { text: `OLMSTED SHIRTS` },
            }),
            M: H(3, 10, V),
            O: I(z([188, 180, 164]), z([208, 200, 182]), z([208, 200, 182]), 12, [3], {
              topFloors: 2,
              metal: [70, 76, 72],
              crown: { kind: `deep`, high: 2, look: O(`copper.green`, [112, 152, 134], 0.4) },
              ground: { bays: 2 },
            }),
          },
        },
        3482536848: {
          name: `499 Broadway`,
          fronts: {
            B: P(`stone.limestone`, [204, 194, 176], 3, 3, {
              shop: { text: `SOLE MATES`, board: [236, 232, 224], ink: [190, 40, 60] },
            }),
          },
        },
        4127014300: {
          name: `501 Broadway`,
          house: !1,
          back: `bare`,
          fronts: {
            B: N([66, 72, 76], 6, [3], {
              tier: {
                mullKind: `flat`,
                mull: 0.1,
                pier: 0.3,
                pierKind: `plain`,
                giant: !0,
                under: 0.05,
                over: 0.05,
                spandrel: void 0,
                band: 0.12,
                fill: `fixed`,
                panes: [1, 1],
              },
              ground: { bays: 2, posts: `none`, cap: `none` },
              crown: { kind: `coping`, high: 0.25, ends: !1 },
              shop: { text: `PIXEL & PINE` },
            }),
            M: N([66, 72, 76], 6, [3], {
              tier: {
                mullKind: `flat`,
                mull: 0.1,
                pier: 0.3,
                pierKind: `plain`,
                giant: !0,
                under: 0.05,
                over: 0.05,
                spandrel: void 0,
                band: 0.12,
                fill: `fixed`,
                panes: [1, 1],
              },
              ground: { bays: 2, posts: `none`, cap: `none` },
              crown: { kind: `coping`, high: 0.25, ends: !1 },
            }),
          },
        },
        3692624994: {
          name: `503 Broadway`,
          fronts: {
            B: N([226, 222, 210], 4, [1, 4, 1, 1, 4, 1, 1, 1, 1], {
              tier: { mullKind: `grec`, pier: 0.5, mull: 0.36, head: `segment`, rise: 0.18 },
              crown: { high: 1.6 },
              ground: { bays: 12, doors: { 2: `doors`, 5: `doors`, 9: `doors`, 11: `lobby` } },
              shop: [
                {
                  text: `OLD HARBOUR`,
                  banners: 2,
                  from: 1,
                  to: 5,
                  board: [24, 44, 92],
                  high: 0.66,
                },
                {
                  text: `ODRA`,
                  banners: 1,
                  from: 7,
                  to: 10,
                  board: [240, 238, 232],
                  ink: [16, 16, 18],
                  high: 0.66,
                },
              ],
            }),
            M: H(15, 4, [150, 92, 74]),
          },
          tank: [6, 6],
        },
        1438623720: {
          name: `513 Broadway`,
          fronts: {
            B: F(R([148, 72, 54]), [170, 130, 100], 5, [4, 5, 4], {
              tier: {
                pier: 1,
                pierOut: 0.3,
                head: `segment`,
                rise: 0.25,
                spandrel: `rosette`,
                mullLook: k([96, 48, 40]),
              },
              crown: { kind: `bracketed`, high: 1.5, look: B([150, 84, 62]) },
              ground: {
                bays: 9,
                doors: { 1: `doors`, 4: `lobby`, 6: `doors` },
                look: k([92, 46, 40]),
              },
              shop: [
                {
                  text: `BOND & BOWERY OUTFITTERS`,
                  from: 0,
                  to: 3,
                  board: [36, 30, 28],
                  ink: [220, 188, 120],
                },
                { text: `TWO BRIDGES BOOTS`, from: 5, to: 8, board: [36, 30, 28] },
              ],
              front: {
                pediments: [
                  { from: 1, to: 8.2, rise: 2 },
                  { from: 11, to: 19.4, rise: 2.6 },
                  { from: 22.2, to: 29.4, rise: 2 },
                ],
              },
            }),
            M: H(16, 5),
          },
          tank: [-8, 4],
        },
        3411770036: {
          name: `521 Broadway`,
          fronts: {
            B: P(`stone.marble`, [214, 211, 203], 4, 3, {
              tier: { head: `segment`, rise: 0.3, trimHead: !0, over: 0.18 },
              crown: { high: 1.5, look: O(`stone.marble`, [210, 207, 198]) },
              shop: { text: `HOTEL CROWN DELI`, board: [44, 84, 60] },
            }),
          },
        },
        1339683580: {
          name: `523 Broadway`,
          fronts: {
            B: P(`stone.marble`, [220, 217, 209], 4, 3, {
              tier: { head: `flat` },
              crown: { high: 1.5, look: O(`stone.marble`, [214, 211, 203]) },
              shop: { text: `FROND`, board: [20, 20, 22] },
            }),
          },
        },
        3396955128: {
          name: `525 Broadway`,
          fronts: (() => {
            let e = F(R([194, 168, 132]), [200, 190, 168], 7, [2, 2, 2], {
              high: 5.2,
              tier: { head: `flat`, mull: 0.22, pier: 0.95 },
              crown: { kind: `modillion`, high: 1.3 },
              ground: { bays: 5 },
              shop: { text: `FIRST CHANDLERS BANK`, board: [16, 78, 150] },
            });
            return {
              B: e,
              S: L(e, [[2, 2, 2, 2, 2, 1]], {
                bays: 9,
                doors: { 8: `lobby`, 4: `doors` },
                signs: [{ from: 0, to: 3, text: `FIRST CHANDLERS BANK`, board: [16, 78, 150] }],
              }),
            };
          })(),
        },
        1559734957: {
          name: `529 Broadway`,
          house: !1,
          back: `bare`,
          parapet: 0.4,
          fronts: (() => {
            let e = N([198, 176, 146], 5, [1, 1, 1], {
              high: 5.4,
              tier: {
                wall: B([196, 172, 140]),
                trim: B([196, 172, 140]),
                mull: 0.2,
                mullKind: `none`,
                pier: 1.1,
                pierKind: `panel`,
                pierOut: 0.3,
                giant: !0,
                under: 0.05,
                over: 0.05,
                spandrel: void 0,
                band: 0.3,
                fill: `fixed`,
                panes: [2, 1],
                deep: 0.5,
                sash: [46, 46, 48],
              },
              crown: { kind: `simple`, high: 0.8, look: B([196, 172, 140]), ends: !1 },
              ground: {
                bays: 3,
                posts: `panel`,
                post: 1.1,
                look: B([196, 172, 140]),
                glass: { room: `shop`, lit: 1 },
              },
              shop: { text: `HASTE`, from: 1, to: 1, board: null, ink: [20, 20, 20], high: 1 },
            });
            return {
              B: e,
              S: L(
                e,
                [[1, 1, 1, 1, 1, 1, 1, 1]],
                { bays: 8, doors: { 5: `doors` } },
                { pier: 0.5, pierOut: 0.12, panes: [3, 1] },
              ),
            };
          })(),
        },
        3720242433: {
          name: `535 Broadway`,
          fronts: {
            B: P(`stone.limestone`, [186, 177, 160], 4, 4, {
              tier: { mull: 0.7 },
              shop: { text: `LITTLE ATLAS MAPS`, board: [198, 190, 164], ink: [60, 40, 30] },
            }),
            M: H(4, 4),
          },
        },
        3695300932: {
          name: `537 Broadway`,
          fronts: {
            B: N([188, 190, 184], 4, [1, 3], {
              tier: { spandrel: `panel`, head: `segment`, rise: 0.3 },
              crown: { high: 1.3, urns: [-0.4] },
              shop: { text: `EMILIO FALCONE`, board: [24, 24, 26] },
              front: {
                pediments: [
                  { from: 0.2, to: 2.9, rise: 0.7, round: !0 },
                  { from: 4.2, to: 10.8, rise: 1.9 },
                ],
              },
            }),
            M: {
              ...N([188, 190, 184], 4, [5], {
                tier: { mullKind: `plain`, pierKind: `rustic`, pier: 0.7 },
                ground: { doors: { 1: `dock`, 2: `shutter` } },
              }),
            },
          },
        },
        3274173242: {
          name: `541 Broadway`,
          fronts: {
            B: N([212, 206, 186], 4, [3, 1], {
              tier: { spandrel: `balusters`, head: `segment`, rise: 0.3 },
              crown: { high: 1.3, urns: [0.4] },
              shop: { text: `PAPERWORK  STATIONERS`, board: [196, 58, 40] },
              front: {
                pediments: [
                  { from: 0.3, to: 6.9, rise: 1.9 },
                  { from: 8.6, to: 11.3, rise: 0.7, round: !0 },
                ],
              },
            }),
            M: N([212, 206, 186], 4, [5], {
              tier: { mullKind: `plain`, pierKind: `rustic`, pier: 0.7, band: 0 },
              ground: { doors: { 0: `dock`, 3: `shutter` } },
            }),
          },
        },
        1297116531: {
          name: `543 Broadway`,
          fronts: {
            B: I(
              O(`stone.marble`, [216, 212, 202]),
              O(`stone.marble`, [216, 212, 202]),
              O(`stone.marble`, [216, 212, 202]),
              9,
              [3],
              {
                topFloors: 2,
                metal: [60, 74, 66],
                crown: { kind: `coping`, high: 0.25, ends: !1 },
                ground: { bays: 2 },
                mid: { pier: 0.7 },
                shop: { text: `CAF\u00c9 YAMAN\u00c9`, board: [226, 92, 40] },
              },
            ),
            M: H(4, 8, V),
          },
        },
        467251159: {
          name: `545 Broadway`,
          fronts: {
            B: N([224, 216, 196], 5, [3], {
              tier: { mullKind: `flat` },
              shop: { text: `SAINT LAZARE` },
            }),
            M: H(3, 5),
          },
        },
        2481373991: {
          name: `547 Broadway`,
          fronts: {
            B: F(R([160, 92, 70]), [186, 170, 140], 5, [3], {
              tier: { head: `lintel`, mull: 0.5 },
              shop: { text: `THE SOCK DRAWER`, board: [230, 224, 210], ink: [30, 60, 110] },
            }),
            M: H(3, 4),
          },
        },
      }),
      (wt = {
        2883242878: {
          name: `42 Crosby Street`,
          house: !1,
          back: `bare`,
          party: O(`steel.painted`, [126, 120, 110], 0.3),
          fronts: (() => {
            let e = O(`steel.painted`, [138, 130, 116], 0.15),
              t = N([138, 130, 116], 5, [1], {
                high: 5,
                tier: {
                  per: 4.6,
                  wall: e,
                  trim: e,
                  pier: 0.5,
                  pierKind: `plain`,
                  pierOut: 0.3,
                  giant: !0,
                  mullKind: `none`,
                  mull: 0.2,
                  under: 0.1,
                  over: 0.08,
                  band: 0.3,
                  spandrel: void 0,
                  fill: `fixed`,
                  panes: [3, 1],
                  deep: 0.5,
                  sash: [52, 48, 44],
                },
                crown: { kind: `coping`, high: 0.3, ends: !1 },
                ground: { bays: 5, per: 4.6, posts: `none`, cap: `none`, post: 0.5, look: e },
                shop: { text: `IL CORBEZZOLO`, trade: `trattoria`, board: [104, 26, 30] },
              });
            return {
              O: t,
              C: L(t, [[1]], {
                bays: 7,
                doors: { 3: `lobby` },
                signs: [{ from: 4, to: 6, text: `GALLERY CROSBY`, trade: `gallery` }],
              }),
            };
          })(),
        },
      }),
      (Tt = {
        1204545836: {
          name: `565 Broadway`,
          parapet: 0.5,
          fronts: (() => {
            let e = P(`stone.marble`, [210, 205, 192], 4, 6, {
                high: 5.3,
                tier: {
                  wall: O(`stone.marble`, [210, 205, 192]),
                  head: `hood`,
                  mull: 0.85,
                  high: 1.05,
                  cap: `simple`,
                  capHigh: 0.5,
                },
                ground: { bays: 3, look: k([38, 46, 42]), posts: `fluted`, post: 0.5 },
                crown: { kind: `coping`, high: 0.25, ends: !1 },
                shop: { text: `VICTORINE'S`, board: [28, 26, 30], ink: [236, 196, 204] },
              }),
              t = {
                ...e,
                tiers: [
                  ...e.tiers,
                  {
                    floors: 4,
                    groups: [6],
                    mull: 0.95,
                    mullKind: `none`,
                    pier: 0.55,
                    pierOut: 0,
                    head: `lintel`,
                    wall: R([190, 166, 130]),
                    under: 0.2,
                    over: 0.22,
                  },
                ],
              };
            return {
              B: t,
              P: L(t, [[9], [9]], {
                bays: 8,
                doors: { 4: `doors`, 7: `lobby` },
                signs: [
                  {
                    from: 0,
                    to: 3,
                    text: `VICTORINE'S`,
                    board: [28, 26, 30],
                    ink: [236, 196, 204],
                  },
                ],
              }),
            };
          })(),
          tank: [4, -6],
        },
        3727081024: {
          name: `575 Broadway`,
          fronts: (() => {
            let e = [198, 184, 162],
              t = F(R([158, 84, 62]), e, 5, [5, 5], {
                high: 5.4,
                ground: {
                  bays: 6,
                  look: k([52, 44, 40]),
                  posts: `corinthian`,
                  post: 0.5,
                  doors: { 2: `doors`, 5: `lobby` },
                  cap: `bracketed`,
                  capHigh: 0.6,
                },
                crown: { kind: `bracketed`, high: 1.9, look: k([120, 66, 52]) },
                shop: {
                  text: `FROLA`,
                  from: 0,
                  to: 4,
                  board: [18, 18, 20],
                  ink: [232, 226, 210],
                  high: 0.56,
                },
              }),
              n = {
                groups: [5, 5],
                pier: 1.5,
                pierOut: 0.22,
                pierKind: `banded`,
                mull: 0.62,
                mullKind: `none`,
                deep: 0.42,
                trim: z(e),
                sash: [58, 48, 44],
              },
              r = {
                ...t,
                tiers: [
                  { ...n, floors: 1, head: `segment`, cap: `simple`, capHigh: 0.45, high: 1 },
                  {
                    ...n,
                    floors: 1,
                    head: `arch`,
                    over: 0.1,
                    cap: `simple`,
                    capHigh: 0.45,
                    high: 1.12,
                  },
                  {
                    ...n,
                    floors: 2,
                    giant: !0,
                    mullKind: `corinthian`,
                    mullGiant: !0,
                    mull: 0.5,
                    mullLook: O(`stone.marble`, [206, 200, 186]),
                    spandrel: `panel`,
                    cap: `simple`,
                    capHigh: 0.5,
                  },
                  { ...n, floors: 1, head: `arch`, over: 0.12, high: 0.92 },
                ],
              };
            return {
              B: r,
              P: L(
                r,
                [[1, 4, 4, 4, 4, 1]],
                {
                  bays: 13,
                  doors: { 1: `doors`, 7: `doors`, 12: `lobby` },
                  look: k([52, 44, 40]),
                  signs: [
                    { from: 0, to: 3, text: `FROLA`, board: [18, 18, 20], ink: [232, 226, 210] },
                  ],
                },
                {
                  pier: 1.1,
                  mull: 1,
                  mullKind: `none`,
                  mullGiant: !1,
                  giant: !1,
                  spandrel: void 0,
                },
              ),
              M: H(14, 5, [156, 86, 66]),
            };
          })(),
          tank: [-12, 6],
        },
        4131482724: {
          name: `577 Broadway`,
          fronts: {
            B: P(`stone.limestone`, [204, 195, 178], 4, 3, {
              tier: { head: `lintel` },
              shop: { text: `SALAK`, board: [236, 234, 228], ink: [20, 20, 22] },
            }),
            M: H(3, 4),
          },
        },
        342869664: {
          name: `579 Broadway`,
          fronts: {
            B: P(`stone.limestone`, [196, 187, 170], 4, 6, {
              tier: { head: `lintel` },
              shop: [
                { text: `FOURTEEN FLOWERS`, to: 1, board: [232, 214, 210], ink: [110, 30, 50] },
                { text: `K&V`, banners: 1, from: 2, board: [200, 22, 32], high: 0.56 },
              ],
            }),
            M: H(6, 4),
          },
        },
        3238578786: {
          name: `583 Broadway`,
          fronts: {
            B: I(z([208, 199, 182]), R(mt), B([206, 194, 170]), 12, [2, 2, 2], {
              baseFloors: 2,
              metal: [84, 84, 76],
              ground: { bays: 3 },
              shop: {
                text: `HALL OF NEW ART`,
                board: [236, 234, 228],
                ink: [16, 16, 18],
                high: 0.6,
              },
            }),
            M: H(6, 11, V),
          },
          tank: [-4, 4],
        },
        2115813194: {
          name: `589 Broadway`,
          fronts: {
            B: F(R([150, 98, 82]), [172, 160, 142], 4, [4], {
              tier: {
                head: `flat`,
                mull: 0.9,
                mullKind: `none`,
                giant: !1,
                pierOut: 0,
                spandrel: void 0,
              },
              crown: { kind: `simple`, high: 0.5, ends: !1 },
              shop: { text: `PIZZA BY THE SLICE`, board: [204, 34, 30], ink: [250, 236, 190] },
            }),
            M: H(4, 4),
          },
        },
        2079290583: {
          name: `591 Broadway`,
          fronts: {
            B: F(R([152, 84, 62]), [184, 160, 128], 5, [3], {
              tier: { mull: 0.24, spandrel: `rosette`, head: `flat`, arcade: !0 },
              crown: { kind: `bracketed`, high: 1.1 },
              ground: { posts: `corinthian` },
              shop: { text: `TRAIPSE`, board: [24, 24, 26] },
              front: { pediments: [{ from: 1.4, to: 7.4, rise: 1.5 }] },
            }),
            M: H(4, 5),
          },
        },
        1081731810: {
          name: `593 Broadway`,
          fronts: {
            B: P(`stone.marble`, [204, 201, 192], 5, 3, {
              tier: { groups: [1, 1, 1], wide: [1, 1.5, 1], pier: 0.9, head: `arch`, over: 0.16 },
              crown: { high: 1.2 },
              shop: { text: `DRUM & MASK  WORLD GALLERY`, board: [84, 50, 34] },
            }),
            M: H(3, 5),
          },
        },
        3088789069: {
          name: `595 Broadway`,
          fronts: {
            B: F(R([116, 84, 76]), [150, 134, 116], 4, [3], {
              tier: { head: `flat`, mull: 0.2, spandrel: `plain` },
              crown: { kind: `coping`, high: 0.3, ends: !1 },
              shop: { text: `LEEBY DENIM CO.`, board: [190, 28, 36] },
            }),
            M: H(3, 4),
          },
        },
        2365375484: {
          name: `597 Broadway`,
          fronts: {
            B: N([218, 214, 204], 4, [3], {
              tier: {
                mullKind: `flat`,
                mull: 0.5,
                pierKind: `corinthian`,
                wall: O(`stone.marble`, [214, 211, 202]),
                trim: O(`stone.marble`, [214, 211, 202]),
              },
              crown: { kind: `modillion` },
              shop: { text: `TIN CUP COFFEE`, board: [36, 54, 46] },
            }),
            M: H(3, 4),
          },
        },
      }),
      (Et = {
        3157174960: {
          name: `420 Broadway`,
          house: !1,
          fronts: (() => {
            let e = F(R([196, 172, 136]), [206, 196, 174], 1, [3, 3], {
              high: 5.1,
              tier: {
                mull: 0.2,
                pier: 0.9,
                pierKind: `corinthian`,
                pierOut: 0.2,
                head: `flat`,
                spandrel: void 0,
                under: 0.12,
                panes: [1, 2],
                fill: `fixed`,
              },
              crown: { kind: `modillion`, high: 0.8, parapet: 0.9, ends: !1 },
              ground: { bays: 5, look: k([60, 56, 52]) },
              shop: [
                {
                  text: `BASIN GASKET & FOAM`,
                  from: 0,
                  to: 2,
                  board: [236, 200, 44],
                  ink: [24, 24, 26],
                  high: 0.6,
                },
                { text: `LUCKY 8 LOTTO`, from: 3, to: 4, board: [30, 92, 170] },
              ],
            });
            return {
              B: e,
              N: L(e, [[3, 3, 3, 3]], {
                bays: 10,
                signs: [
                  {
                    from: 0,
                    to: 2,
                    text: `GOLD  DIAMONDS  WE BUY`,
                    board: [250, 214, 60],
                    ink: [170, 20, 24],
                    high: 0.6,
                  },
                  { from: 3, to: 5, text: `CANAL ELECTRONICS`, board: [190, 26, 30], high: 0.6 },
                  {
                    from: 6,
                    to: 9,
                    text: `T-SHIRTS 5 FOR 20`,
                    board: [240, 240, 236],
                    ink: [20, 60, 150],
                    high: 0.6,
                  },
                ],
              }),
            };
          })(),
        },
        717287242: {
          name: `424 Broadway`,
          advert: [4, 0.2],
          party: R([156, 92, 70], 0.6),
          fronts: {
            B: P(`stone.marble`, [200, 197, 188], 5, 6, {
              front: { escape: !0 },
              tier: { mull: 0.55, mullKind: `flat`, head: `flat`, band: 0.34, spandrel: `panel` },
              crown: { kind: `simple`, high: 0.8 },
              shop: [
                { text: `CANAL DENIM`, banners: 1, to: 1, board: [24, 50, 110] },
                {
                  text: `BEADS  TRIM  ZIPPERS`,
                  from: 2,
                  board: [236, 232, 220],
                  ink: [130, 24, 60],
                },
              ],
            }),
            C: H(6, 5),
          },
        },
        2546655220: {
          name: `428 Broadway`,
          fronts: (() => {
            let e = F(R([146, 82, 62]), [142, 100, 80], 5, [2, 2, 2], {
              tier: {
                pierKind: `corinthian`,
                head: `flat`,
                mull: 0.3,
                trim: O(`stone.brownstone`, [132, 96, 78]),
              },
              crown: {
                kind: `bracketed`,
                high: 1,
                parapet: 0.9,
                look: O(`stone.brownstone`, [132, 96, 78]),
              },
              shop: { text: `HOWARD ST. HARDWARE`, board: [188, 30, 34], ink: [250, 240, 214] },
            });
            return {
              B: e,
              H: L(e, [[3, 3, 3, 3, 3]], {
                bays: 9,
                doors: { 4: `doors`, 8: `shutter` },
                signs: [
                  {
                    from: 0,
                    to: 3,
                    text: `HOWARD ST. HARDWARE`,
                    board: [188, 30, 34],
                    ink: [250, 240, 214],
                  },
                ],
              }),
            };
          })(),
        },
        2514129479: {
          name: `434 Broadway`,
          fronts: (() => {
            let e = I(z([196, 184, 160]), R([184, 158, 122]), B([198, 178, 146]), 9, [3, 3], {
              baseFloors: 1,
              topFloors: 2,
              high: 5.6,
              metal: [64, 74, 66],
              ground: { bays: 4 },
              shop: { text: `RIVET & LACE`, board: [28, 28, 30] },
            });
            return { B: e, H: L(e, [[2, 2, 2, 2, 2]], { bays: 6 }) };
          })(),
          tank: [4, 2],
        },
        1283617963: {
          name: `440 Broadway`,
          house: !1,
          parapet: 0.4,
          fronts: {
            B: {
              ...N([206, 196, 176], 1, [3], {
                high: 5,
                tier: {
                  mullKind: `none`,
                  mull: 0.2,
                  fill: `fixed`,
                  band: 0,
                  wall: z([206, 196, 176]),
                },
                crown: { kind: `simple`, high: 0.6, ends: !1 },
                shop: { text: `MIRA BEAUTY SUPPLY`, board: [218, 60, 120] },
              }),
            },
          },
        },
        4095406154: {
          name: `442 Broadway`,
          fronts: {
            B: F(O(`stucco`, [198, 192, 180]), [186, 180, 168], 3, [4], {
              tier: {
                mull: 0.9,
                mullKind: `none`,
                giant: !1,
                pierOut: 0,
                spandrel: void 0,
                head: `flat`,
              },
              crown: { kind: `coping`, high: 0.25, ends: !1 },
              shop: { text: `MODERN LUGGAGE` },
            }),
            H: H(3, 3, [186, 178, 164]),
          },
        },
        2725016881: {
          name: `444 Broadway`,
          fronts: {
            B: N([118, 132, 128], 4, [3], {
              tier: {
                mullKind: `grec`,
                head: `arch`,
                rise: 0.5,
                spandrel: `rosette`,
                trim: k([206, 200, 180]),
              },
              shop: { text: `OMEGA JEANS`, board: [206, 28, 34] },
            }),
            C: H(6, 4),
          },
        },
        648393657: {
          name: `446 Broadway`,
          fronts: {
            B: N([232, 227, 211], 4, [3, 3], {
              tier: { pierKind: `quoin`, head: `flat` },
              shop: [
                { text: `NATION OF LAUNDRY`, to: 1 },
                { text: `HI-LO STEREO`, from: 2, board: [244, 178, 40], ink: [24, 24, 24] },
              ],
            }),
          },
        },
        2333165968: {
          name: `450 Broadway`,
          fronts: {
            B: N([232, 227, 211], 4, [3], {
              tier: { pierKind: `quoin`, head: `flat` },
              shop: { text: `GUITAR ATTIC`, board: [70, 30, 26], ink: [238, 212, 160] },
            }),
          },
        },
        3045187682: {
          name: `452 Broadway`,
          fronts: {
            B: N([204, 178, 120], 4, [3], {
              high: 4.4,
              tier: {
                mullKind: `grec`,
                head: `arch`,
                rise: 0.5,
                spandrel: `rosette`,
                trim: k([120, 66, 48]),
              },
              shop: { text: `BROADWAY BEAUTY` },
            }),
            C: H(9, 4),
          },
        },
        3452599651: {
          name: `454 Broadway`,
          house: !1,
          parapet: 0.3,
          fronts: {
            B: {
              ...F(R([196, 186, 168]), [200, 192, 176], 0, [1], {
                high: 5.6,
                crown: { kind: `coping`, high: 0.2, ends: !1 },
                ground: { bays: 2 },
                shop: { text: `SNEAKER ANNEX`, board: [236, 70, 40], high: 0.7 },
              }),
              tiers: [{ floors: 1, groups: [1], fill: `none`, under: 0.98, over: 0.01, pier: 0.2 }],
            },
          },
        },
        529361731: {
          name: `456 Broadway`,
          fronts: {
            B: P(`stone.limestone`, [192, 183, 166], 4, 4, {
              tier: { mull: 0.7 },
              shop: { text: `KIND THREADS  VINTAGE`, board: [226, 220, 204], ink: [50, 80, 66] },
            }),
          },
        },
        3891088805: {
          name: `458 Broadway`,
          fronts: (() => {
            let e = I(z([184, 172, 148]), R([198, 176, 138]), B([202, 188, 160]), 9, [2], {
              baseFloors: 1,
              topFloors: 2,
              metal: [74, 74, 68],
              tier: { pier: 0.9 },
              mid: { pier: 0.9 },
              topTier: { pier: 0.9 },
              ground: { bays: 2 },
              shop: {
                text: `BROAD CAF\u00c9`,
                board: [22, 60, 46],
                ink: [240, 220, 160],
                awning: [22, 60, 46],
              },
            });
            return {
              B: e,
              G: L(
                e,
                [[2, 3, 3, 3, 2]],
                {
                  bays: 8,
                  doors: { 3: `lobby`, 7: `door` },
                  signs: [
                    {
                      from: 0,
                      to: 2,
                      text: `BROAD CAF\u00c9`,
                      board: [22, 60, 46],
                      ink: [240, 220, 160],
                    },
                  ],
                },
                { pier: 0.9 },
              ),
            };
          })(),
        },
        3383284439: {
          name: `470 Broadway`,
          house: !1,
          parapet: 0.4,
          fronts: {
            B: F(R([150, 96, 80]), [184, 174, 156], 1, [3], {
              high: 4.8,
              tier: { head: `flat`, giant: !1, mull: 0.8, mullKind: `none`, spandrel: void 0 },
              crown: { kind: `coping`, high: 0.2, ends: !1 },
              shop: { text: `SPRING ROLLS & CO`, board: [236, 110, 40] },
            }),
          },
        },
        1406480590: {
          name: `472 Broadway`,
          fronts: {
            B: F(R([122, 74, 60]), [168, 150, 130], 5, [2], {
              tier: { head: `segment`, mull: 0.9, mullKind: `none`, giant: !1 },
              ground: { bays: 2 },
              shop: { text: `TINY HAT SHOP`, board: [30, 30, 60], ink: [240, 200, 110] },
            }),
          },
        },
        519096184: {
          name: `474 Broadway`,
          fronts: {
            B: F(R([140, 92, 80]), [160, 146, 130], 3, [3], {
              high: 4.4,
              tier: {
                head: `lintel`,
                mull: 0.95,
                mullKind: `none`,
                giant: !1,
                pierOut: 0,
                spandrel: void 0,
              },
              crown: { high: 0.9, look: k([70, 62, 58]) },
              shop: { text: `VAPE & SMOKE`, board: [40, 18, 60], ink: [120, 240, 160] },
            }),
          },
        },
        646067652: {
          name: `476 Broadway`,
          fronts: {
            B: I(z([192, 180, 158]), R([138, 80, 62]), B([190, 172, 142]), 11, [2, 2], {
              topFloors: 2,
              metal: [58, 62, 58],
              mid: { spandrel: `panel` },
              ground: { bays: 3 },
              shop: { text: `NORTHERN MOUNTAINEER`, board: [26, 44, 40] },
            }),
            C: H(3, 10),
          },
          tank: [-3, 2],
        },
        2160948020: {
          name: `484 Broadway`,
          fronts: {
            B: F(R([152, 88, 68]), [180, 164, 138], 4, [4], {
              tier: { head: `lintel`, mull: 0.5, mullKind: `none` },
              crown: { kind: `simple`, high: 0.7 },
              shop: { text: `BAGS  BAGS  BAGS`, board: [244, 220, 60], ink: [20, 20, 20] },
            }),
          },
        },
        1190490643: {
          name: `494 Broadway`,
          fronts: {
            B: P(`stone.marble`, [216, 212, 202], 3, 3, {
              high: 4.6,
              crown: { high: 0.9 },
              shop: { text: `EYE SPY SUNGLASSES`, board: [236, 60, 90] },
            }),
          },
        },
        1819000916: {
          name: `496 Broadway`,
          fronts: {
            B: P(`stone.limestone`, [182, 173, 157], 4, 3, {
              shop: { text: `MISTER MARGARITA`, board: [26, 110, 96] },
            }),
          },
        },
        3612244754: {
          name: `500 Broadway`,
          fronts: {
            B: P(`stone.limestone`, [208, 198, 178], 4, 6, {
              tier: { mull: 0.8 },
              shop: [
                { text: `ARLISS SHOES`, to: 1 },
                { text: `LEEBY & CO. WORKWEAR`, from: 2, board: [186, 24, 34] },
              ],
            }),
          },
        },
        1170964248: {
          name: `502 Broadway`,
          fronts: {
            B: P(`stone.marble`, [222, 219, 210], 4, 6, {
              high: 5.4,
              tier: {
                groups: [6],
                mull: 0.36,
                mullKind: `plain`,
                mullGiant: !1,
                head: `arch`,
                rise: 0.55,
                under: 0.12,
                over: 0.08,
                spandrel: `rosette`,
                pier: 0.7,
                pierKind: `quoin`,
                pierOut: 0.08,
                band: 0,
              },
              crown: { kind: `modillion`, high: 1.4, urns: [0.4, -0.4] },
              shop: { text: `DRUMMONDELL'S`, board: [18, 18, 20], banners: 2, high: 0.62 },
            }),
            C: H(14, 4),
          },
        },
        565719768: {
          name: `506 Broadway`,
          parapet: 0.4,
          fronts: {
            B: P(`stone.limestone`, [202, 193, 176], 2, 3, {
              crown: { high: 0.8 },
              shop: { text: `CAPT. VARLEY`, board: [18, 18, 20], ink: [244, 214, 60] },
            }),
          },
        },
        2981381920: {
          name: `508 Broadway`,
          fronts: {
            B: P(`stone.limestone`, [198, 187, 166], 4, 3, {
              shop: { text: `LITTLE SAIGON SANDWICH`, board: [210, 50, 36] },
            }),
          },
        },
        3883885129: {
          name: `510 Broadway`,
          fronts: {
            B: P(`stone.limestone`, [188, 179, 163], 4, 3, {
              tier: { head: `pediment` },
              shop: { text: `SKATE PARLOUR`, board: [240, 238, 230], ink: [20, 20, 22] },
            }),
          },
        },
        4256734506: {
          name: `512 Broadway`,
          fronts: {
            B: F(R([150, 86, 64]), [176, 120, 88], 6, [4], {
              tier: { head: `flat`, spandrel: `rosette`, mull: 0.28, mullLook: B([168, 100, 74]) },
              crown: { kind: `bracketed`, high: 1.3, look: B([160, 94, 70]) },
              shop: { text: `FROZEN YOGURT LAB`, board: [236, 236, 232], ink: [226, 60, 130] },
            }),
            C: H(6, 6),
          },
        },
        3477813323: {
          name: `514 Broadway`,
          fronts: {
            B: F(R([150, 86, 64]), [176, 120, 88], 5, [4], {
              tier: { head: `flat`, spandrel: `rosette`, mull: 0.28, mullLook: B([168, 100, 74]) },
              crown: { kind: `bracketed`, high: 1.3, look: B([160, 94, 70]) },
              shop: { text: `TREKKETS`, board: [20, 60, 130] },
            }),
            C: H(12, 5),
          },
        },
        3106828012: {
          name: `518 Broadway`,
          fronts: {
            B: P(`stone.limestone`, [198, 188, 168], 4, 4, {
              tier: { mull: 0.7 },
              crown: { kind: `coping`, high: 0.25, ends: !1 },
              shop: { text: `WHIFF BAR`, board: [232, 228, 220], ink: [40, 40, 44] },
            }),
          },
        },
        3373496186: {
          name: `520 Broadway`,
          fronts: {
            B: I(z([212, 203, 186]), z([212, 203, 186]), z([212, 203, 186]), 11, [2, 2, 2], {
              metal: [72, 80, 74],
              ground: { bays: 3 },
              shop: { text: `GERALD FORST`, banners: 1, board: [236, 232, 222], ink: [30, 26, 22] },
            }),
            C: H(6, 10, V),
          },
        },
        681370182: {
          name: `524 Broadway`,
          fronts: (() => {
            let e = I(dt([178, 172, 162]), R([190, 166, 128]), B([196, 184, 160]), 11, [2, 2], {
              high: 5.8,
              metal: [56, 62, 58],
              tier: { wall: z([194, 184, 166]) },
              ground: { bays: 3 },
              shop: { text: `ELUSPIA`, board: [238, 234, 226], ink: [26, 26, 28] },
            });
            return {
              B: e,
              S: L(e, [[2, 2, 2, 2, 2, 2, 2]], {
                bays: 9,
                doors: { 4: `lobby`, 7: `doors` },
                signs: [
                  { from: 0, to: 2, text: `ELUSPIA`, board: [238, 234, 226], ink: [26, 26, 28] },
                  {
                    from: 5,
                    to: 8,
                    text: `GONDEMAR`,
                    trade: `bistro`,
                    board: [132, 22, 26],
                    ink: [232, 198, 120],
                    awning: [150, 24, 28],
                  },
                ],
              }),
              C: L(e, [[2, 2, 2]], { bays: 4, doors: { 1: `dock`, 3: `shutter` } }),
            };
          })(),
          tank: [8, -2],
        },
        3073959459: {
          name: `530 Broadway`,
          fronts: (() => {
            let e = I(
              z([196, 192, 184]),
              R([186, 164, 130]),
              B([190, 178, 154]),
              11,
              [3, 2, 2, 2],
              {
                high: 5.6,
                metal: [70, 58, 50],
                ground: { bays: 5, doors: { 2: `doors`, 4: `lobby` } },
                shop: [
                  { text: `POMELO TERRITORY`, banners: 1, from: 0, to: 2, board: [24, 24, 26] },
                  { text: `SPRING LOFTS`, from: 4, to: 4, board: null, ink: [60, 50, 40] },
                ],
              },
            );
            return {
              B: e,
              S: L(e, [[2, 3, 3, 3, 2]], {
                bays: 7,
                doors: { 5: `doors` },
                signs: [{ from: 0, to: 3, text: `POMELO TERRITORY`, board: [24, 24, 26] }],
              }),
            };
          })(),
          tank: [-4, -4],
        },
        187652663: {
          name: `536 Broadway`,
          fronts: {
            B: I(z([210, 205, 192]), R([204, 190, 160]), z([210, 205, 192]), 11, [4], {
              topFloors: 2,
              metal: [66, 70, 66],
              crown: { kind: `coping`, high: 0.3, ends: !1 },
              ground: { bays: 3 },
              shop: { text: `GUILD SAVONA`, board: [236, 234, 228], ink: [20, 20, 22] },
            }),
            S: I(z([210, 205, 192]), R([204, 190, 160]), z([210, 205, 192]), 11, [3], {
              topFloors: 2,
              metal: [66, 70, 66],
              crown: { kind: `coping`, high: 0.3, ends: !1 },
              ground: { bays: 2 },
            }),
          },
        },
        2286179345: {
          name: `540 Broadway`,
          fronts: {
            B: P(`stone.marble`, [224, 222, 214], 4, 3, {
              tier: {
                head: `arch`,
                pierKind: `quoin`,
                pier: 0.8,
                pierOut: 0.07,
                mull: 0.6,
                mullKind: `flat`,
              },
              crown: { high: 1.3, look: O(`stone.marble`, [220, 217, 208]) },
              shop: { text: `NED HOLLIS`, banners: 1, board: [18, 18, 20] },
              front: { pediments: [{ from: 2.6, to: 5.4, rise: 0.9, round: !0 }] },
            }),
            C: H(3, 4),
          },
        },
        17614325: {
          name: `542 Broadway`,
          fronts: {
            B: N([226, 224, 216], 5, [1, 2, 1], {
              high: 5.2,
              tier: {
                wall: O(`stone.marble`, [220, 217, 208]),
                trim: O(`stone.marble`, [220, 217, 208]),
                pierKind: `corinthian`,
                pier: 0.7,
              },
              crown: { high: 1.3, urns: [2.6, -2.6] },
              shop: { text: `BLACK SHEEP KNITS`, board: [24, 24, 24] },
            }),
          },
        },
        3540436164: {
          name: `546 Broadway`,
          fronts: {
            B: N([222, 215, 198], 4, [5], {
              tier: { mullKind: `flat` },
              ground: { bays: 4 },
              shop: {
                text: `UNIKURA`,
                banners: 2,
                from: 1,
                to: 3,
                board: [206, 20, 30],
                high: 0.62,
              },
            }),
            C: H(13, 4),
          },
        },
        2426049567: {
          name: `550 Broadway`,
          fronts: {
            B: N([234, 231, 221], 5, [5], {
              high: 4.7,
              tier: { mullKind: `flat`, band: 0.34 },
              shop: { text: `CARTOUCHE BAGS`, board: [196, 164, 110], ink: [30, 24, 20] },
            }),
          },
        },
        3130456520: {
          name: `552 Broadway`,
          fronts: {
            B: P(`stone.limestone`, [212, 202, 182], 5, 10, {
              high: 5.3,
              tier: {
                groups: [6, 4],
                pier: 0.7,
                head: `segment`,
                rise: 0.4,
                mull: 0.45,
                mullKind: `flat`,
                pierKind: `panel`,
                pierOut: 0.12,
                spandrel: `panel`,
              },
              ground: { bays: 6, doors: { 1: `doors`, 4: `doors`, 5: `lobby` } },
              shop: [
                { text: `THE REPUBLIC STORE`, to: 3 },
                { text: `DUNE JUICE BAR`, from: 4, board: [250, 190, 70], ink: [60, 30, 20] },
              ],
            }),
          },
        },
        3427392622: {
          name: `558 Broadway`,
          house: !1,
          fronts: {
            B: F(R([128, 78, 62]), [178, 166, 146], 1, [3], {
              high: 5.2,
              tier: { head: `flat`, mull: 0.16, under: 0.1, panes: [1, 2], fill: `fixed` },
              crown: { kind: `coping`, high: 0.3, ends: !1 },
              shop: { text: `COMET SNEAKERS`, board: [24, 24, 26], ink: [240, 60, 60] },
            }),
            C: H(6, 1),
          },
        },
        2799444795: {
          name: `560 Broadway`,
          fronts: (() => {
            let e = F(R([156, 84, 62]), [176, 150, 114], 5, [3, 2, 2, 3], {
              high: 5.2,
              tier: {
                head: `segment`,
                pierKind: `banded`,
                pier: 1.1,
                pierOut: 0.26,
                mull: 0.3,
                spandrel: `rosette`,
                mullLook: k([128, 70, 54]),
                sash: [56, 48, 44],
              },
              crown: { kind: `bracketed`, high: 1.7, look: B([166, 104, 78]) },
              ground: { bays: 8, look: k([104, 56, 46]), doors: { 3: `doors`, 7: `lobby` } },
              shop: {
                text: `DUNN & DELLAROCCA`,
                from: 0,
                to: 6,
                board: [240, 236, 226],
                ink: [20, 20, 22],
                high: 0.52,
              },
              front: {
                pediments: [
                  { from: 11.2, to: 18.6, rise: 1.9 },
                  { from: 0.1, to: 2, rise: 0.5, round: !0 },
                  { from: 27.8, to: 29.7, rise: 0.5, round: !0 },
                ],
              },
            });
            return {
              B: e,
              P: L(
                e,
                [[2, 3, 3, 3, 3, 2]],
                {
                  bays: 13,
                  doors: { 2: `doors`, 9: `lobby` },
                  signs: [
                    {
                      from: 0,
                      to: 5,
                      text: `DUNN & DELLAROCCA`,
                      board: [240, 236, 226],
                      ink: [20, 20, 22],
                    },
                  ],
                },
                { pier: 1, pierKind: `plain`, pierOut: 0.12 },
              ),
              C: L(
                e,
                [[3, 3, 3]],
                { bays: 8, doors: { 1: `dock`, 4: `shutter`, 6: `dock` } },
                { pierKind: `plain`, pierOut: 0.1, spandrel: void 0 },
              ),
            };
          })(),
          tank: [10, 0],
        },
        93586602: {
          name: `568 Broadway`,
          fronts: (() => {
            let e = I(
              z([186, 177, 160]),
              R([178, 152, 118]),
              B([184, 172, 150]),
              12,
              [2, 2, 2, 2],
              {
                high: 5.8,
                metal: [58, 66, 62],
                sash: [50, 56, 54],
                tier: { pier: 2, groups: [2, 2, 2, 2] },
                mid: { pier: 2 },
                topTier: { pier: 2 },
                ground: { bays: 7, post: 1.1, doors: { 3: `lobby`, 1: `doors`, 5: `doors` } },
                shop: [
                  {
                    text: `POTTERS & MOTHS`,
                    banners: 1,
                    from: 0,
                    to: 2,
                    board: [30, 30, 32],
                    ink: [250, 210, 70],
                  },
                  { text: `LORENZO LOCAL`, from: 4, to: 6, board: [24, 24, 26] },
                ],
              },
            );
            return {
              B: e,
              P: L(e, [[2, 2, 2, 2, 2, 2]], {
                bays: 11,
                doors: { 5: `doors`, 9: `doors` },
                signs: [
                  {
                    from: 0,
                    to: 4,
                    text: `POTTERS & MOTHS`,
                    board: [30, 30, 32],
                    ink: [250, 210, 70],
                  },
                ],
              }),
              C: L(
                e,
                [[2, 2, 2, 2]],
                { bays: 6, doors: { 0: `dock`, 2: `shutter`, 4: `dock` } },
                { pierKind: `plain` },
              ),
            };
          })(),
          tank: [10, 4],
        },
        552625555: {
          name: `580 Broadway`,
          fronts: ut(
            [2, 2],
            3,
            { text: `SILVER BIRCH`, board: [238, 234, 226], ink: [24, 24, 26] },
            5,
          ),
        },
        3456761872: {
          name: `584 Broadway`,
          fronts: ut(
            [2, 2, 2, 2],
            6,
            [
              { text: `TRANSOM`, from: 0, to: 2, board: [20, 20, 22] },
              {
                text: `ART CENTER  12 FLOORS OF GALLERIES`,
                from: 3,
                to: 5,
                board: [236, 234, 228],
                ink: [24, 24, 26],
              },
            ],
            9,
          ),
          tank: [2, 6],
        },
        4248685785: {
          name: `594 Broadway`,
          fronts: {
            B: I(z([190, 181, 165]), z([190, 181, 165]), z([190, 181, 165]), 12, [2, 2, 2], {
              tier: { pier: 1.5 },
              mid: { pier: 1.5 },
              topTier: { pier: 1.5 },
              metal: [92, 92, 84],
              ground: { bays: 5, post: 1 },
              shop: [
                { text: `TR\u00c8S JEAN`, from: 0, to: 1, board: [24, 70, 160] },
                { text: `PATCHWORK  BARCELONA`, from: 2, to: 4, board: [226, 60, 40] },
              ],
            }),
            C: H(10, 11, V),
          },
        },
        1498075649: {
          name: `598 Broadway`,
          fronts: {
            B: I(z([180, 168, 148]), R([124, 80, 68]), B([170, 150, 124]), 12, [3], {
              tier: { pier: 0.8 },
              mid: { pier: 0.8 },
              topTier: { pier: 0.8 },
              metal: [70, 62, 56],
              ground: { bays: 2, post: 0.7 },
              shop: { text: `LITTLE GIANT KARAOKE`, board: [160, 30, 110] },
            }),
            C: H(3, 11),
          },
        },
        1239445005: {
          name: `600 Broadway`,
          fronts: {
            B: N([236, 231, 215], 5, [3, 3], {
              tier: { mullKind: `flat`, pierKind: `corinthian` },
              crown: { high: 1.5 },
              shop: {
                text: `TARRINGTON OREGON`,
                banners: 1,
                board: [60, 30, 26],
                ink: [238, 226, 200],
                high: 0.6,
              },
            }),
            C: H(6, 5),
          },
        },
        1061935736: {
          name: `606 Broadway`,
          house: !1,
          back: `bare`,
          parapet: 0.3,
          fronts: (() => {
            let e = N([78, 80, 82], 5, [2], {
              high: 5.2,
              tier: {
                per: 5.6,
                mullKind: `flat`,
                mull: 0.12,
                pier: 0.3,
                pierKind: `plain`,
                pierOut: 0.24,
                giant: !0,
                under: 0.05,
                over: 0.05,
                spandrel: void 0,
                band: 0.2,
                fill: `fixed`,
                panes: [1, 1],
                deep: 0.34,
              },
              ground: { bays: 7, per: 5.6, posts: `none`, cap: `none`, post: 0.3 },
              crown: { kind: `coping`, high: 0.3, ends: !1 },
              shop: { text: `CHERRY LANE BANK`, from: 0, to: 2, board: [150, 20, 34] },
            });
            return {
              W: e,
              B: L(e, [[2, 2]], { bays: 2 }),
              C: L(e, [[2, 2]], { bays: 2, doors: { 1: `shutter` } }),
            };
          })(),
        },
      }),
      (Dt = { 433: `us`, 525: `us`, 568: `us`, 486: `us`, 599: `us`, 459: `city` }),
      (Ot = (e) =>
        Object.entries(e).flatMap(([e, t]) => {
          let n = Number(e),
            r = ct[n];
          if (!r) return [];
          let i = parseInt(t.name),
            a = t.fronts.B ? `B` : Object.keys(t.fronts)[0],
            o = t.fronts[a],
            s = a === `B` ? Dt[i] : void 0,
            c =
              o?.ground && i
                ? {
                    ...t,
                    fronts: {
                      ...t.fronts,
                      [a]: { ...o, ground: { ...o.ground, no: i, ...(s ? { flag: s } : {}) } },
                    },
                  }
                : t,
            l = Math.max(...r.ring.map((e) => Math.hypot(e[0], e[1]))) + 3;
          return {
            id: `soho-east-` + (t.id ?? t.name).toLowerCase().replace(/ /g, `-`),
            name: t.name,
            x: r.x,
            z: r.z,
            radius: l,
            height: r.high + 8,
            replaces: [n],
            build: (e) => le(e, r, c),
            why: t.why ?? `SoHo-Cast Iron Historic District designation report, 1973`,
          };
        })),
      (kt = [...Ot(ot), ...Ot(Ct), ...Ot(wt), ...Ot(Tt), ...Ot(Et)]));
  }))();
}
var jt, Mt, Nt, Pt, Ft, It;
function Lt() {
  return (Lt = t(() => {
    (lt(),
      (jt = ct[1033708822]),
      (Mt = jt.ring.findIndex((e) => e[4] === `C`)),
      (Nt = jt.ring[Mt]),
      (Pt = jt.ring[(Mt + 1) % jt.ring.length]),
      (Ft = Math.hypot(Pt[0] - Nt[0], Pt[1] - Nt[1])),
      (It = {
        id: `soho-east-arbour`,
        name: `The arbour on Crosby Street`,
        x: jt.x + (Nt[0] + Pt[0]) / 2,
        z: jt.z + (Nt[1] + Pt[1]) / 2,
        yaw: Math.atan2(Pt[1] - Nt[1], Pt[0] - Nt[0]),
        radius: 9,
        height: 7,
        build(e, t) {
          if (t === 2) return;
          let n = Ft / 2,
            r = e.use({ surface: `iron.painted`, tint: [40, 44, 40], wear: 0.4 });
          if ((e.use(`glass.dark`).box(0, 0, 0.06, 2.5, 3, 0.06, [`back`, `bottom`]), t === 0))
            for (let e of [0.15, 0.75, 1.35])
              r.tube(
                [
                  [-1.35, 0, e],
                  [-1.35, 2.4, e],
                  [-1, 3, e],
                  [0, 3.3, e],
                  [1, 3, e],
                  [1.35, 2.4, e],
                  [1.35, 0, e],
                ],
                0.035,
                6,
              );
          (e.vines(-n + 0.2, -1.3, 0.1, 5.6, 0.12, 1),
            e.vines(1.3, n - 0.2, 0.1, 5.6, 0.12, 1),
            e.vines(-1.5, 1.5, 3.1, 5.8, 0.12, 1));
          for (let [t, n] of [
            [-1.42, Math.PI / 2],
            [1.42, -Math.PI / 2],
          ])
            e.at(t, 0, 0.8, n).vines(-0.7, 0.7, 0, 3, 0, 1);
          if (
            (e
              .at(0, 3.32, 0.75)
              .turn(0, -Math.PI / 2)
              .vines(-1.4, 1.4, -0.7, 0.7, 0, 1),
            t === 0)
          )
            for (let t of [-1.5, 1.5]) e.lamp(t, 2.1, 1.42, 0.11, [255, 214, 160], 0.9);
        },
      }));
  }))();
}
function Rt(e, t, n, r, i) {
  let a = e.use({ surface: `steel.painted`, tint: [52, 58, 54], wear: 0.3 });
  a.lathe(
    t,
    0,
    n,
    [
      [0.24, 0],
      [0.24, 0.03],
      [0.03, 0.06],
      [0.03, 0.7],
      [0.4, 0.71],
      [0.4, 0.74],
      [0, 0.742],
    ],
    10,
  );
  for (let e = 0; e < 3; e++) {
    let r = i + e * 2.1;
    a.lathe(
      t + Math.cos(r) * 0.78,
      0,
      n + Math.sin(r) * 0.78,
      [
        [0.15, 0],
        [0.05, 0.05],
        [0.05, 0.42],
        [0.17, 0.44],
        [0.17, 0.47],
        [0, 0.475],
      ],
      7,
    );
  }
  if (!r) return;
  e.use(`wood.varnished`).tube(
    [
      [t, 0.7, n],
      [t, 2.62, n],
    ],
    0.024,
    5,
  );
  let o = e.use({ surface: `canvas`, tint: r, wear: 0.3 }),
    s = 1.35;
  for (let e = 0; e < 8; e++) {
    let r = (e / 8) * Math.PI * 2,
      i = ((e + 1) / 8) * Math.PI * 2,
      a = [t + Math.cos(r) * s, 2.1, n + Math.sin(r) * s],
      c = [t + Math.cos(i) * s, 2.1, n + Math.sin(i) * s],
      l = [t, 2.6, n];
    (o.face([c, a, l]),
      o.face([a, c, l]),
      o.face([[c[0], 1.94, c[2]], [a[0], 1.94, a[2]], a, c]),
      o.face([[a[0], 1.94, a[2]], [c[0], 1.94, c[2]], c, a]));
  }
}
var zt, Bt, Vt, Ht, Ut, Wt, Gt, Kt, qt, Jt, Yt, Xt, Zt, Qt, $t, en, tn, nn, rn, an, on;
function sn() {
  return (sn = t(() => {
    (n(),
      (zt = 100.4),
      (Bt = 321.6),
      (Vt = 0.555),
      (Ht = Math.cos(Vt)),
      (Ut = Math.sin(Vt)),
      (Wt = (e, t) => [zt + e * Ht - t * Ut, Bt + e * Ut + t * Ht]),
      (Gt = [
        [-2, -6.9, 13.9, 16.9],
        [-12.6, -6.9, -5.1, 16.9],
        [-2, -18, 13.9, -10.4],
        [-12.6, -18, -5.1, -10.4],
      ]),
      (Kt = [
        [11.6, 13.8, r.HoneyLocust, 11],
        [11.4, 3.6, r.HoneyLocust, 9.5],
        [11.8, -4.4, r.HoneyLocust, 12],
        [1.2, 14.2, r.HoneyLocust, 9],
        [-10.4, 14, r.Ginkgo, 10],
        [-10.6, -1.5, r.Ginkgo, 8],
        [11.2, -14.6, r.HoneyLocust, 10],
        [0.6, -14.8, r.Cherry, 6.5],
      ]),
      (qt = Kt.map(([e, t, n, r]) => [...Wt(e, t).map((e) => Math.round(e * 10) / 10), n, r])),
      (Jt = () => {
        let e = [],
          t = (t, n, r, i) => {
            let [a, o] = Wt(n, r);
            e.push({ prop: t, x: a, z: o, yaw: (n * 7 + r * 3) % 6, scale: i });
          };
        for (let e = 0; e < 26; e++)
          t(
            e % 9 == 7 ? `shrub.grass` : `shrub.yew`,
            12.9 - (e % 3) * 0.12,
            -5.6 + e * 0.76,
            0.98 + ((e * 5) % 4) * 0.07,
          );
        for (let e = 0; e < 15; e++)
          t(
            e % 8 == 6 ? `shrub.grass` : `shrub.yew`,
            9.6 - e * 0.76,
            15.9 + (e % 3) * 0.1,
            0.98 + ((e * 3) % 4) * 0.07,
          );
        for (let e = 0; e < 7; e++) t(`shrub.yew`, -5.9 - e * 0.76, 15.9, 0.98 + (e % 3) * 0.08);
        for (let e = 0; e < 9; e++)
          t(
            e % 3 == 1 ? `shrub.autumn` : `shrub.laurel`,
            -11.8,
            14 - e * 2.3,
            0.75 + (e % 3) * 0.15,
          );
        for (let e = 0; e < 12; e++)
          t(
            e % 2 ? `shrub.mums` : `shrub.mumsRed`,
            11.7 - (e % 4) * 0.75 - (e >> 2) * 0.3,
            14.9 - (e >> 2) * 0.7,
            0.9,
          );
        return e;
      }),
      (Yt = Jt()),
      (Xt = {
        id: `soho-east-court`,
        name: `The court over the water tunnel`,
        x: zt,
        z: Bt,
        yaw: Vt,
        radius: 26,
        height: 3,
        build(e, t) {
          if (t > 1) return;
          let n = (e, t) => 0.12 + e * 0.0105 - t * 0.0131,
            r = e.use({ surface: `iron.painted`, tint: [34, 38, 36], wear: 0.3 });
          if (t === 0)
            for (let [e, t, i, a] of Gt) {
              let o = (e, t) => ((e > 10 && Math.abs(t) > 15) || (e < -12 && t > 15) ? 3.2 : 0.7),
                s = [],
                c = [];
              for (let [n, r, s, l, u, d] of [
                [e, a, 0, -1, 1, 0],
                [i, a, -1, 0, 0, -1],
                [i, t, 0, 1, -1, 0],
                [e, t, 1, 0, 0, 1],
              ]) {
                let e = o(n, r);
                (c.push([n + s * e, r + l * e]),
                  e > 1 && c.push([n + (s + u) * e * 0.29, r + (l + d) * e * 0.29]),
                  c.push([n + u * e, r + d * e]));
              }
              (c.forEach(([e, t], n) => {
                let [r, i] = c[(n + 1) % c.length],
                  a = Math.max(1, Math.round(Math.hypot(r - e, i - t) / 2.2));
                for (let n = 0; n < a; n++) s.push([e + ((r - e) * n) / a, t + ((i - t) * n) / a]);
              }),
                s.push(s[0]),
                r.tube(
                  s.map(([e, t]) => [e, n(e, t) + 0.42, t]),
                  0.022,
                  5,
                ));
              for (let [e, t] of s.slice(0, -1))
                r.box(e, n(e, t) - 0.1, t, 0.035, 0.52, 0.035, [`top`, `bottom`]);
            }
          let i = 4.6,
            a = 4.4,
            o = n(i, a);
          e.use({ surface: `stone.granite`, wear: 0.4 }).box(i, o - 0.3, a, 5.2, 0.62, 3.6, [
            `bottom`,
          ]);
          let s = e.use(`ground.steelDeck`);
          for (let e of [-1, 1]) s.box(i + e * 1.16, o + 0.32, a, 2.24, 0.05, 2.9, [`bottom`]);
          if (t === 0)
            for (let t of [-1, 1])
              e.use(`steel.brushed`).tube(
                [
                  [i + t * 0.2, o + 0.37, 4.1000000000000005],
                  [i + t * 0.2, o + 0.45, 4.1000000000000005],
                  [i + t * 0.2, o + 0.45, 4.7],
                  [i + t * 0.2, o + 0.37, 4.7],
                ],
                0.015,
                5,
              );
          for (let [r, i] of [
            [5.8, 0.8000000000000003],
            [4.199999999999999, 0.5000000000000004],
          ])
            e.use({ surface: `steel.painted`, tint: [58, 78, 66], wear: 0.4 }).lathe(
              r,
              n(r, i) - 0.1,
              i,
              [
                [0.22, 0],
                [0.22, 1.3],
                [0.36, 1.36],
                [0.36, 1.62],
                [0.2, 1.78],
                [0, 1.82],
              ],
              t ? 6 : 12,
            );
          e.stop(
            [
              [1.9999999999999996, 2.6000000000000005],
              [7.199999999999999, 2.6000000000000005],
              [7.199999999999999, 6.2],
              [1.9999999999999996, 6.2],
              [1.9999999999999996, 2.6000000000000005],
            ],
            0.4,
          );
        },
      }),
      (Zt = [
        [-5.6, 0.4],
        [-6.2, 6.4],
        [-9.3, -3.4],
        [-10.2, 2.4],
        [-9.8, 7],
        [-15.4, -1.8],
        [-18.4, -4.6],
      ]),
      (Qt = 3),
      ($t = 489),
      (en = (e, t) => [Qt + e * Ht - t * Ut, $t + e * Ut + t * Ht]),
      (tn = [
        [-6, -5.5, r.Pear, 8],
        [-13.5, 3, r.Cherry, 6],
        [-15, -6.5, r.Pear, 9],
      ].map(([e, t, n, r]) => [...en(e, t), n, r])),
      (nn = [
        [`planter.trough`, -3.2, -8, 0],
        [`planter.trough`, -3.2, -5.4, 0],
        [`planter.trough`, -3.2, 8.4, 0],
        [`shrub.laurel`, -20, -8.4, 1.1],
        [`shrub.laurel`, -17.6, -8.6, 1],
        [`shrub.autumn`, -11.6, -8.8, 1],
        [`shrub.laurel`, -9.8, -8.7, 1.1],
        [`shrub.yew`, -7.8, -8.8, 1.2],
        [`shrub.mums`, -5.6, -8.6, 1],
        [`shrub.mumsRed`, -4.9, -8.4, 1],
        [`shrub.yew`, -14.6, 7, 1.1],
        [`shrub.autumn`, -13.4, 8.2, 1],
      ].map(([e, t, n, r]) => {
        let [i, a] = en(t, n);
        return {
          prop: e,
          x: i,
          z: a,
          yaw: e.startsWith(`planter`) ? Vt + Math.PI / 2 : t + n,
          ...(r ? { scale: r } : {}),
        };
      })),
      (rn = {
        id: `soho-east-yard`,
        name: `The garden bar behind the hotel on Howard Street`,
        x: Qt,
        z: $t,
        yaw: Vt,
        radius: 25,
        height: 5,
        build(e, t) {
          if (t === 2) return;
          let n = e.use({ surface: `brick.old`, wear: 0.5 }),
            r = [1.6, 5],
            i = -1.7;
          for (let [n, a] of [
            [-10, r[0]],
            [r[1], 10.2],
          ]) {
            let r = e.at(i, 0, 0);
            (r
              .use({ surface: `brick.old`, wear: 0.5 })
              .box(0, -0.3, (n + a) / 2, 0.3, 0.9, a - n, [`bottom`]),
              r
                .use(`stone.limestone`)
                .box(0, 0.6, (n + a) / 2, 0.38, 0.07, a - n + 0.04, [`bottom`]),
              t === 0 &&
                r.use({ surface: `iron.painted`, tint: [30, 32, 32] }).railing(
                  [
                    [0, 0.67, n],
                    [0, 0.67, a],
                  ],
                  1.25,
                  `picket`,
                ),
              e.stop([
                [i, n],
                [i, a],
              ]));
          }
          for (let t of r)
            (n.box(i, -0.3, t, 0.5, 3.1, 0.5, [`bottom`]),
              e.use(`stone.limestone`).box(i, 2.8, t, 0.6, 0.1, 0.6, []));
          let a = e.use({ surface: `iron.painted`, tint: [30, 32, 32] });
          a.tube(
            [
              [i, 2.9, r[0]],
              [i, 3.5, r[0] + 0.6],
              [i, 3.72, (r[0] + r[1]) / 2],
              [i, 3.5, r[1] - 0.6],
              [i, 2.9, r[1]],
            ],
            0.035,
            6,
          );
          for (let t of [1, -1])
            e.at(i + t * 0.04, 3.25, (r[0] + r[1]) / 2, (t * Math.PI) / -2).sign(
              0,
              0,
              0,
              2.5,
              0.42,
              { text: `THE BACK GARDEN`, board: [34, 52, 42], ink: [236, 220, 170], raised: 0.01 },
            );
          if ((e.at(0, 0, -9.95).vines(-21, -4, 0, 6.5, 0, 0.55), t > 0)) return;
          let o = [
            [206, 92, 58],
            [232, 222, 198],
            void 0,
            [206, 92, 58],
            [232, 222, 198],
            void 0,
            [206, 92, 58],
          ];
          Zt.forEach(([t, n], r) => Rt(e, t, n, o[r], r * 1.3));
          for (let [t, n] of [
            [
              [-2, 3.6, 1.6],
              [-21, 4.6, -9.6],
            ],
            [
              [-2, 3.6, 5],
              [-17.5, 4.4, 4.6],
            ],
            [
              [-2, 3.6, 1.6],
              [-12, 4.6, -9.6],
            ],
          ]) {
            a.cable(t, n, 0.7, 0.008);
            for (let r = 1; r < 12; r++) {
              let i = r / 12;
              e.lamp(
                t[0] + (n[0] - t[0]) * i,
                t[1] + (n[1] - t[1]) * i - 2.8 * i * (1 - i) - 0.07,
                t[2] + (n[2] - t[2]) * i,
                0.045,
                [255, 206, 140],
                0.35,
              );
            }
          }
        },
      }),
      (an = [
        [0, 0],
        [0, 1],
        [1, 2],
        [3, 0],
        [3, 2],
        [4, 1],
      ].map(([e, t]) => {
        let n = e * 1.3 + t * 2.1,
          r = Math.cos(n),
          i = Math.sin(n),
          [a, o] = en(Zt[e][0] + r * 0.78, Zt[e][1] + i * 0.78);
        return {
          x: a,
          z: o,
          yaw: Math.atan2(-r * Ht + i * Ut, r * Ut + i * Ht),
          doing: t % 2 ? `eat` : `sit`,
          seat: 0.47,
          regular: e === 0,
        };
      })),
      (on = {
        id: `soho-east-hoarding`,
        name: `The hoarding at Canal and Lafayette Street`,
        x: 19.4,
        z: 529.9,
        yaw: 2.302,
        radius: 13,
        height: 18,
        build(e, t) {
          let n = 0.55;
          if (
            (e
              .at(4, 0, n)
              .sign(0, 12.85, 0.12, 17, 8.5, { art: `board.mattress`, lit: `front`, raised: 0.01 }),
            t === 2)
          )
            return;
          let r = e.use({ surface: `steel.painted`, tint: [62, 66, 64], wear: 0.5 });
          if ((r.box(4, 8.42, n, 17.36, 8.86, 0.2, []), !(t > 0))) {
            for (let e = 0; e < 6; e++) {
              let t = -3.9 + (e * 15.8) / 5;
              (r.box(t, 7.5, 0.25000000000000006, 0.14, 9.9, 0.14, [`bottom`]),
                r.box(t, 7.75, 0.8, 0.08, 0.08, 1.1, []));
            }
            (e.use(`ground.steelDeck`).box(4, 7.8, 1.05, 17, 0.05, 0.7, []),
              r.railing(
                [
                  [4 - 17 / 2, 7.85, 1.3900000000000001],
                  [12.5, 7.85, 1.3900000000000001],
                ],
                0.95,
                `pipe`,
              ));
            for (let t = 0; t < 5; t++) {
              let n = -2.8 + (t * 13.6) / 4;
              (r.tube(
                [
                  [n, 7.84, 1.35],
                  [n, 8.049999999999999, 2.05],
                ],
                0.03,
                5,
              ),
                e.lamp(n, 8.1, 2.05, 0.1, [255, 238, 210], 0.6));
            }
          }
        },
      }));
  }))();
}
var cn, ln, un, dn;
function fn() {
  return (fn = t(() => {
    ((cn = [
      {
        id: `soho-east.lift`,
        title: `Fifth floor: chandeliers`,
        line: `The first passenger lift in any shop ran here in 1857. A minute to the top.`,
        x: 50,
        z: 152,
        by: `bell`,
        radius: 17,
        hint: `A shop of iron arches on Broadway once had the only lift in town. Ring for it.`,
        cue: `lights+tune`,
        settings: {
          n: 6,
          dx: 8.6,
          dy: 5.6,
          dz: 5.2,
          ex: 8.6,
          ey: 21.4,
          ez: 5.2,
          size: 0.34,
          each: 0.75,
          hold: 14,
          wire: !1,
          sag: 0,
          "tune.on": `bell`,
          "tune.gap": 0.75,
        },
      },
      {
        id: `soho-east.darning`,
        title: `A stitch in time`,
        line: `Twelve floors built to sell sewing machines. Somebody upstairs still does mending.`,
        x: 193,
        z: -84,
        by: `stop`,
        radius: 13,
        hint: `Wait under the green balconies just south of Prince Street, and look up.`,
        cue: `lower`,
        settings: { what: `basket`, high: 15, to: 2.2, secs: 16, dx: -4.4, dz: -4.6 },
      },
      {
        id: `soho-east.underfoot`,
        title: `Hold on to your hat`,
        line: `The yellow line has run a few feet below this street since 1917.`,
        x: 199,
        z: -84,
        by: `pass`,
        radius: 14,
        hint: `Ride over the gratings by the Prince Street station.`,
        cue: `train+sail`,
        settings: {
          secs: 9,
          wide: 1.2,
          long: 8,
          dx: 10,
          dz: -16,
          "sail.what": `hat`,
          "sail.after": 2.5,
          "sail.dy": 0.4,
          "sail.ey": 6,
          "sail.ex": 20,
          "sail.ez": -34,
        },
      },
      {
        id: `soho-east.canal`,
        title: `Canal Street, literally`,
        line: `There was a canal here until 1819, with a stone bridge for Broadway. It leaks.`,
        x: -127,
        z: 432,
        by: `trick`,
        radius: 18,
        hint: `Broadway and Canal: jump it, as if it were still wet.`,
        cue: `jet+steam`,
        settings: {
          high: 4.6,
          wide: 0.5,
          secs: 10,
          dx: 3.4,
          dz: -5.6,
          "steam.strong": 2,
          "steam.wide": 1.1,
          "steam.secs": 12,
        },
      },
      {
        id: `soho-east.bookcat`,
        title: `Staff recommendation`,
        line: `This bookshop gives away all it earns. The cat works for free too.`,
        x: 320,
        z: -128,
        by: `bell`,
        radius: 15,
        hint: `Somebody small minds the bookshop on the setts of Crosby Street. One ring will do.`,
        cue: `animal+tune`,
        settings: {
          who: `cat`,
          n: 2,
          dx: 3.4,
          dz: -2,
          ex: -4.4,
          ez: 5,
          speed: 1.7,
          tint: `#d08a3c`,
          "tune.on": `bell`,
        },
      },
      {
        id: `soho-east.samples`,
        title: `Sample sale`,
        line: `The queue formed first. Nobody in it knows yet what is being sold.`,
        x: 353,
        z: -101,
        by: `pass`,
        radius: 15,
        hint: `Lafayette Street, where people queue outside a red sign.`,
        cue: `bits+drop`,
        settings: {
          what: `tickets`,
          from: `burst`,
          n: 130,
          wide: 7,
          high: 7,
          secs: 9,
          colour: `#d8262c`,
          dx: -4.4,
          dy: 1.6,
          dz: -2.8,
          "drop.what": `cap`,
          "drop.n": 5,
          "drop.high": 4,
          "drop.ex": 0,
          "drop.ez": 0,
        },
      },
    ]),
      (ln = [
        {
          id: `start`,
          x: 78.2,
          z: -40.4,
          yaw: 205,
          pitch: 6,
          what: `The dock at Mercer and Spring, setts, iron and the glass corner house`,
          start: !0,
        },
        {
          id: `haughwout`,
          x: 36,
          z: 176,
          yaw: 62,
          pitch: 15,
          fov: 66,
          what: `The iron store with its rows of arches at Broadway and Broome`,
        },
        {
          id: `singer`,
          x: 197,
          z: -78,
          yaw: 312,
          pitch: 25,
          fov: 72,
          what: `Green iron balconies between white steel and white marble`,
        },
        {
          id: `prince`,
          x: 214,
          z: -103,
          yaw: 212,
          pitch: 7,
          what: `Broadway south from Prince Street, brick to the left and green iron to the right`,
        },
        {
          id: `spring`,
          x: 128,
          z: 29,
          yaw: 32,
          pitch: 8,
          what: `Broadway north from Spring Street`,
        },
        {
          id: `grand`,
          x: -29,
          z: 274,
          yaw: 33,
          pitch: 9,
          what: `Broadway north from Grand Street: white iron, red iron and the arches at Broome`,
        },
        {
          id: `canal`,
          x: -131,
          z: 438,
          yaw: 30,
          pitch: 7,
          what: `Canal Street looking up Broadway`,
        },
        {
          id: `crosby`,
          x: 198,
          z: 66,
          yaw: 212,
          pitch: 8,
          what: `Crosby Street on its setts, narrow between fire escapes`,
        },
        {
          id: `crosby-north`,
          x: 283,
          z: -69,
          yaw: 33,
          pitch: 8,
          what: `Crosby Street north of Prince, by the bookshop`,
        },
        {
          id: `howard`,
          x: -88,
          z: 372,
          yaw: 118,
          pitch: 7,
          what: `Howard Street from Broadway, the brick corner of 1888 and the hotel at the end`,
        },
        {
          id: `canal-mercer`,
          x: -192,
          z: 382,
          yaw: 30,
          pitch: 10,
          fov: 70,
          what: `The marble store at Canal and Mercer Street with its brick flank`,
        },
        {
          id: `grand-crosby`,
          x: 32,
          z: 328,
          yaw: 45,
          pitch: 10,
          fov: 70,
          what: `Crosby Street between the white iron corners of Grand Street`,
        },
        {
          id: `prince-crosby`,
          x: 276,
          z: -60,
          yaw: 50,
          pitch: 16,
          fov: 74,
          what: `The tall loft over Prince and Crosby Street`,
        },
        {
          id: `houston`,
          x: 300,
          z: -258,
          yaw: 214,
          pitch: 16,
          fov: 70,
          what: `The corner of Broadway from across Houston Street`,
        },
        {
          id: `lafayette`,
          x: 352,
          z: -96,
          yaw: 205,
          pitch: 6,
          what: `The dock at Lafayette and Jersey Street`,
          start: !0,
        },
        {
          id: `above`,
          x: 20,
          z: 330,
          yaw: 28,
          pitch: -24,
          eye: 95,
          fov: 50,
          what: `Broadway and its roofs from the air`,
        },
      ]),
      (un = [
        `stand`,
        `phone`,
        `talk`,
        `talk`,
        `phone`,
        `look`,
        `stand`,
        `phone`,
        `talk`,
        `talk`,
        `stand`,
        `phone`,
        `stand`,
      ]),
      (dn = un.map((e, t) => {
        let n = 13 + t * 1.05,
          r = 1.15 + ((t * 7) % 3) * 0.12;
        return {
          x: 338 + 0.527 * n + 0.85 * r,
          z: -93.8 - 0.85 * n + 0.527 * r,
          yaw: e === `talk` && t % 2 ? 0.55 : Math.PI + 0.55 + (((t * 5) % 7) - 3) * 0.12,
          doing: e,
        };
      })));
  }))();
}
var pn, mn, U, W, hn, G, gn, _n, vn, yn, bn, xn;
function Sn() {
  return (Sn = t(() => {
    (At(),
      M(),
      ze(),
      (pn = (e, t = 0.2) => O(`stone.limestone`, e, t)),
      (mn = (e, t = 0.3) => O(`terracotta`, e, t)),
      (U = [24, 24, 26]),
      (W = [240, 237, 229]),
      (hn = [62, 46, 38]),
      (G = (e) => {
        let t = { d: `dock`, r: `shutter`, o: `door`, l: `lobby`, w: `wall`, D: `doors` };
        return {
          bays: e.length,
          doors: Object.fromEntries([...e].flatMap((e, n) => (e === `s` ? [] : [[n, t[e]]]))),
        };
      }),
      (gn = {
        2658273420: {
          name: `425 Broome Street`,
          fronts: (() => {
            let e = N([212, 203, 182], 4, [5], {
              high: 4.8,
              sash: hn,
              tier: { head: `segment`, rise: 0.34, pier: 0.6, mull: 0.42 },
              crown: { high: 1.35 },
              ground: G(`sDss`),
              shop: {
                text: `LANDING GEAR BICYCLES`,
                trade: `bicycles`,
                board: [34, 92, 62],
                ink: W,
              },
            });
            return {
              O: e,
              C: L(
                e,
                [[3, 3, 3, 3]],
                {
                  ...G(`sslrsDsrdsl`),
                  signs: [
                    {
                      from: 0,
                      to: 1,
                      text: `LANDING GEAR BICYCLES`,
                      trade: `bicycles`,
                      board: [34, 92, 62],
                      ink: W,
                    },
                    {
                      from: 4,
                      to: 6,
                      text: `THE IRON POT`,
                      trade: `restaurant`,
                      board: [30, 30, 32],
                      ink: [226, 188, 110],
                    },
                    { from: 9, to: 9, text: `PAPER MOON PRESS`, trade: `gallery` },
                  ],
                },
                { mullKind: `plain` },
                { escape: !0 },
              ),
            };
          })(),
        },
        271853701: {
          name: `429 Broome Street`,
          party: R([146, 92, 74]),
          fronts: (() => {
            let e = P(`stone.limestone`, [204, 190, 164], 4, 3, {
              high: 4.6,
              tier: { head: `segment`, rise: 0.28, pier: 0.8, surround: !1 },
              crown: { high: 1.2 },
              ground: G(`sDo`),
              shop: {
                text: `BROOME ST. FRAMES`,
                trade: `frames`,
                board: [84, 30, 34],
                ink: [236, 214, 160],
              },
            });
            return {
              O: e,
              C: L(
                e,
                [[13]],
                {
                  ...G(`sslwrsDsdr`),
                  signs: [
                    {
                      from: 0,
                      to: 1,
                      text: `BROOME ST. FRAMES`,
                      trade: `frames`,
                      board: [84, 30, 34],
                      ink: [236, 214, 160],
                    },
                    {
                      from: 5,
                      to: 7,
                      text: `OTTO & DAUGHTER`,
                      trade: `antiques`,
                      board: W,
                      ink: U,
                    },
                  ],
                },
                { wall: R([150, 92, 74]), mull: 1.25, head: `lintel` },
                { escape: [66, 40, 36] },
              ),
            };
          })(),
        },
        318670332: {
          name: `428 Broome Street`,
          fronts: (() => {
            let e = P(`stone.marble`, [220, 216, 206], 4, 6, {
              high: 4.9,
              tier: {
                head: `arch`,
                rise: 0.5,
                mull: 0.5,
                mullKind: `flat`,
                band: 0.42,
                pier: 0.8,
                over: 0.14,
              },
              crown: { high: 1.4, look: k([196, 192, 182]) },
              ground: G(`sDssl`),
              shop: [{ text: `HUTCHINGSON`, trade: `menswear`, from: 0, to: 3, board: U, ink: W }],
              front: { pediments: [{ from: 5.2, to: 10.2, rise: 1.2 }] },
            });
            return {
              O: e,
              C: L(e, [[3]], G(`dr`), {
                head: `lintel`,
                mullKind: `none`,
                mull: 1,
                band: 0,
                wall: R([144, 96, 80]),
              }),
            };
          })(),
        },
        1486345627: {
          name: `430 Broome Street`,
          fronts: (() => {
            let e = F(R([194, 160, 110]), [150, 92, 66], 4, [3], {
              high: 4.5,
              tier: {
                head: `segment`,
                rise: 0.3,
                arcade: !0,
                pierKind: `banded`,
                pier: 0.75,
                spandrel: `rosette`,
                mullLook: mn([150, 88, 64]),
                trim: mn([154, 90, 66]),
              },
              crown: { kind: `dentil`, high: 0.8, look: mn([154, 90, 66]), ends: !1 },
              ground: { ...G(`sD`), look: k([128, 34, 36]) },
              shop: {
                text: `ROCADE`,
                trade: `vintage`,
                board: [128, 30, 34],
                ink: [238, 214, 150],
              },
              front: { pediments: [{ from: 0.9, to: 7, rise: 2.1 }] },
            });
            return {
              O: e,
              C: L(
                e,
                [[3, 3, 2, 3]],
                {
                  ...G(`sslDsrsd`),
                  look: k([128, 34, 36]),
                  signs: [
                    {
                      from: 0,
                      to: 1,
                      text: `ROCADE`,
                      trade: `vintage`,
                      board: [128, 30, 34],
                      ink: [238, 214, 150],
                    },
                    {
                      from: 3,
                      to: 4,
                      text: `SALT & TIDE OYSTERS`,
                      trade: `fishmonger`,
                      board: [32, 62, 84],
                      ink: W,
                    },
                  ],
                },
                {},
                { pediments: [{ from: 15, to: 20.4, rise: 1.7 }], escape: [70, 34, 32] },
              ),
            };
          })(),
        },
        786486817: {
          name: `43 Crosby Street`,
          fronts: {
            C: {
              ...F(R([122, 78, 68]), [168, 142, 118], 4, [3], {
                high: 4.6,
                tier: {
                  head: `segment`,
                  rise: 0.28,
                  arcade: !0,
                  spandrel: `rosette`,
                  mullLook: k([82, 54, 46]),
                },
                crown: { kind: `bracketed`, high: 1, look: k([92, 60, 50]) },
                ground: { ...G(`sDo`), look: k([48, 58, 54]) },
                shop: {
                  text: `DUNE & DAUGHTERS`,
                  trade: `furniture`,
                  from: 0,
                  to: 1,
                  board: [226, 214, 190],
                  ink: [70, 50, 40],
                },
              }),
              escape: !0,
            },
          },
        },
        2036448024: {
          name: `30 Crosby Street`,
          fronts: {
            C: {
              ...F(R([148, 78, 60]), [186, 172, 148], 5, [2, 3, 3, 2], {
                high: 4.9,
                tier: {
                  head: `segment`,
                  rise: 0.26,
                  spandrel: void 0,
                  mull: 0.5,
                  mullKind: `none`,
                  pier: 0.95,
                  panes: [2, 2],
                },
                crown: { kind: `simple`, high: 0.9, look: k([64, 68, 64]) },
                ground: { ...G(`dslrsDsdr`), look: k([58, 66, 62]) },
                shop: { text: `HALFTONE`, trade: `gallery`, from: 4, to: 6, board: null, ink: W },
              }),
              escape: !0,
            },
          },
          tank: [4, 6],
        },
        2138768795: {
          name: `81 Spring Street`,
          fronts: (() => {
            let e = F(R([196, 158, 108]), [176, 150, 116], 5, [3, 3], {
              high: 4.9,
              tier: {
                head: `flat`,
                pierKind: `banded`,
                pier: 1,
                pierOut: 0.2,
                spandrel: `panel`,
                mullLook: k([78, 66, 54]),
                band: 0.3,
                giant: !1,
              },
              crown: { kind: `bracketed`, high: 1.4, look: k([120, 96, 70]) },
              ground: { ...G(`ssDsl`), look: k([46, 44, 42]) },
              shop: {
                text: `VINYER`,
                trade: `shoes`,
                from: 0,
                to: 3,
                board: [24, 38, 30],
                ink: [228, 206, 150],
              },
            });
            return {
              S: e,
              C: L(
                e,
                [[3, 3, 3, 3, 2]],
                {
                  ...G(`rsDslrdsDsd`),
                  look: k([46, 44, 42]),
                  signs: [
                    {
                      from: 1,
                      to: 3,
                      text: `EL TENEDOR`,
                      trade: `taqueria`,
                      board: [196, 76, 36],
                      ink: W,
                      awning: [196, 76, 36],
                    },
                    {
                      from: 7,
                      to: 9,
                      text: `SETT & STONE`,
                      trade: `homewares`,
                      board: [226, 220, 206],
                      ink: U,
                    },
                  ],
                },
                {},
                { escape: !0 },
              ),
            };
          })(),
          tank: [-4, 6],
        },
        2677692498: {
          name: `72 Spring Street`,
          fronts: (() => {
            let e = I(
              pn([198, 188, 168]),
              R([186, 162, 128]),
              mn([194, 178, 150]),
              12,
              [3, 3, 3, 3],
              {
                baseFloors: 2,
                topFloors: 2,
                high: 5.4,
                metal: [70, 78, 74],
                tier: { pier: 1 },
                mid: { pier: 1, spandrel: `panel` },
                topTier: { pier: 1 },
                crown: { kind: `modillion`, high: 1.6 },
                ground: { ...G(`sDslsDss`), post: 0.7 },
                shop: [
                  {
                    text: `GECA DESIGN STORE`,
                    trade: `homewares`,
                    from: 0,
                    to: 2,
                    board: W,
                    ink: U,
                    high: 0.5,
                  },
                  {
                    text: `SUR LA RUE`,
                    trade: `kitchensupply`,
                    from: 4,
                    to: 7,
                    board: [170, 30, 36],
                    ink: W,
                    high: 0.5,
                  },
                ],
              },
            );
            return {
              S: e,
              C: L(
                e,
                [[3, 3, 3, 2]],
                {
                  ...G(`srdslsr`),
                  post: 0.7,
                  signs: [{ from: 3, to: 3, text: `STILL LIFE`, trade: `florist` }],
                },
                { pierKind: `plain` },
              ),
            };
          })(),
          tank: [-6, 4],
        },
        1097073627: {
          name: `75 Spring Street`,
          fronts: (() => {
            let e = I(pn([214, 204, 182]), pn([208, 198, 176]), pn([214, 204, 182]), 9, [2, 2], {
              baseFloors: 1,
              topFloors: 3,
              high: 5.6,
              metal: [54, 72, 62],
              tier: { pier: 1.15 },
              mid: { pier: 1.15 },
              topTier: { pier: 1.15 },
              crown: { kind: `deep`, high: 1.7 },
              ground: { ...G(`sDl`), post: 0.8 },
              shop: {
                text: `SUR LE MARBRE`,
                trade: `gourmet`,
                from: 0,
                to: 1,
                board: [28, 52, 44],
                ink: [232, 208, 146],
              },
            });
            return {
              S: e,
              C: L(
                e,
                [[2, 2, 2, 2]],
                {
                  ...G(`srdslDsr`),
                  post: 0.8,
                  signs: [
                    {
                      from: 5,
                      to: 6,
                      text: `SCISSOR PALACE`,
                      trade: `hair`,
                      board: U,
                      ink: [238, 60, 110],
                    },
                  ],
                },
                { pierKind: `plain` },
                { escape: [128, 44, 40] },
              ),
            };
          })(),
        },
        596403148: {
          name: `67 Prince Street`,
          house: !1,
          fronts: (() => {
            let e = I(pn([204, 192, 168]), R([136, 86, 72]), pn([204, 192, 168]), 15, [3, 3, 3], {
              baseFloors: 2,
              topFloors: 2,
              high: 5.6,
              metal: [74, 60, 52],
              sash: [60, 72, 66],
              tier: { pier: 1.3, pierKind: `plain` },
              mid: { pier: 1.3, pierKind: `plain`, pierOut: 0.22 },
              topTier: { pier: 1.3, arcade: !1, pierKind: `plain`, spandrel: `panel` },
              crown: { kind: `dentil`, high: 0.9, parapet: 1.4, ends: !1 },
              ground: { ...G(`sDssDs`), post: 0.9 },
              shop: [
                {
                  text: `LA PALOMA TORREFACTION`,
                  trade: `coffee`,
                  from: 0,
                  to: 2,
                  board: [236, 228, 208],
                  ink: [120, 40, 34],
                },
                {
                  text: `CALAMUS`,
                  trade: `stationery`,
                  from: 3,
                  to: 5,
                  board: [92, 34, 36],
                  ink: [232, 212, 166],
                },
              ],
            });
            return {
              P: e,
              L: L(e, [[3, 3, 3, 3, 3]], {
                ...G(`sDslssDssr`),
                post: 0.9,
                signs: [
                  { from: 0, to: 2, text: `NORRIS & LANE`, trade: `designer`, board: U, ink: W },
                  {
                    from: 4,
                    to: 8,
                    text: `FABIAN NASSAR`,
                    trade: `furniture`,
                    board: [46, 54, 60],
                    ink: W,
                  },
                ],
              }),
              C: L(e, [[3, 3, 3, 3, 3]], {
                ...G(`srdslsrdsD`),
                post: 0.9,
                signs: [
                  {
                    from: 8,
                    to: 9,
                    text: `LA PALOMA TORREFACTION`,
                    trade: `coffee`,
                    board: [236, 228, 208],
                    ink: [120, 40, 34],
                  },
                ],
              }),
            };
          })(),
          tank: [6, 8],
        },
      }),
      (_n = {
        2862810239: {
          name: `28 Howard Street`,
          fronts: (() => {
            let e = N([222, 216, 204], 4, [3], {
              high: 4.6,
              tier: { pier: 0.45, mullKind: `corinthian` },
              crown: { high: 1.3 },
              ground: G(`sDs`),
              shop: { text: `RICARDO OWL`, trade: `designer`, board: U, ink: W },
            });
            return {
              H: e,
              C: L(
                e,
                [[3, 3, 3, 2]],
                {
                  ...G(`slsDssrso`),
                  signs: [
                    { from: 2, to: 5, text: `RICARDO OWL`, trade: `designer`, board: U, ink: W },
                  ],
                },
                { mullKind: `plain` },
                { escape: !0 },
              ),
            };
          })(),
        },
        2911058510: {
          name: `22 Howard Street`,
          fronts: (() => {
            let e = F(R([140, 82, 66]), [190, 180, 160], 5, [3, 3, 3], {
              high: 4.8,
              tier: {
                head: `lintel`,
                mull: 0.95,
                mullKind: `none`,
                giant: !1,
                pierOut: 0,
                spandrel: void 0,
                panes: [2, 2],
              },
              crown: { kind: `bracketed`, high: 1.2, look: k([70, 62, 56]) },
              ground: { ...G(`sDslsrsD`), look: k([172, 166, 152]), posts: `corinthian` },
              shop: [
                {
                  text: `FLAGG ART MATERIALS`,
                  trade: `artsupplies`,
                  from: 0,
                  to: 2,
                  board: [176, 40, 36],
                  ink: W,
                },
                {
                  text: `DE LEMMA`,
                  trade: `restaurant`,
                  from: 6,
                  to: 7,
                  board: [26, 62, 46],
                  ink: [232, 212, 160],
                  awning: [26, 62, 46],
                },
              ],
            });
            return {
              H: { ...e, escape: !0 },
              C: L(e, [[4]], { ...G(`rsd`), look: k([172, 166, 152]) }),
            };
          })(),
        },
        3978530862: {
          name: `32 Howard Street`,
          fronts: (() => {
            let e = P(`stone.sandstone`, [156, 112, 88], 5, 6, {
              high: 5,
              tier: { head: `segment`, rise: 0.3, mull: 0.75, over: 0.18, surround: !0 },
              crown: { high: 1.3, look: k([118, 84, 66]) },
              ground: { ...G(`sDssl`), look: k([52, 40, 36]) },
              shop: {
                text: `KRANTZ LEATHER`,
                trade: `bags`,
                from: 0,
                to: 3,
                board: [38, 32, 30],
                ink: [224, 190, 130],
              },
            });
            return {
              H: e,
              C: L(
                e,
                [[5, 5, 4]],
                {
                  ...G(`sslrdsDsrsdr`),
                  look: k([52, 40, 36]),
                  signs: [
                    {
                      from: 0,
                      to: 1,
                      text: `KRANTZ LEATHER`,
                      trade: `bags`,
                      board: [38, 32, 30],
                      ink: [224, 190, 130],
                    },
                    {
                      from: 5,
                      to: 7,
                      text: `NIGHT SCHOOL`,
                      trade: `bar`,
                      board: [20, 30, 52],
                      ink: [246, 214, 120],
                    },
                  ],
                },
                { wall: R([136, 78, 62]), head: `lintel`, mull: 1.1, surround: !1 },
                { escape: !0 },
              ),
            };
          })(),
        },
        78761809: {
          name: `54 Howard Street`,
          fronts: (() => {
            let e = P(`stone.limestone`, [208, 198, 176], 4, 3, {
              high: 4.6,
              tier: { head: `arch`, pier: 0.9, mull: 0.7, over: 0.17 },
              crown: { high: 1.2 },
              ground: G(`sDs`),
              shop: { text: `THEOREM 47`, trade: `designer`, board: [236, 120, 40], ink: W },
            });
            return {
              H: e,
              M: L(
                e,
                [[7]],
                {
                  ...G(`sslDsr`),
                  signs: [
                    {
                      from: 3,
                      to: 4,
                      text: `MERCER ST. OYSTERS`,
                      trade: `fishmonger`,
                      board: [150, 26, 30],
                      ink: W,
                      awning: [150, 26, 30],
                    },
                  ],
                },
                { head: `segment`, rise: 0.3 },
              ),
            };
          })(),
        },
        2106626617: {
          name: `50 Howard Street`,
          fronts: (() => {
            let e = P(`stone.marble`, [216, 212, 200], 4, 6, {
              high: 4.8,
              tier: { head: `pediment`, mull: 0.85, pierKind: `quoin`, pier: 0.8, over: 0.22 },
              crown: { high: 1.3 },
              ground: G(`sDssl`),
              shop: {
                text: `PROP & PATINA`,
                trade: `antiques`,
                from: 0,
                to: 3,
                board: [46, 62, 70],
                ink: [236, 226, 200],
              },
            });
            return { H: e, M: L(e, [[2]], G(`dr`), { head: `lintel` }) };
          })(),
        },
        3384322738: {
          name: `309 Canal Street`,
          fronts: (() => {
            let e = P(`stone.marble`, [212, 204, 186], 4, 6, {
              high: 4.8,
              tier: {
                head: `arch`,
                mull: 0.6,
                mullKind: `flat`,
                pier: 1,
                pierKind: `quoin`,
                band: 0.36,
                over: 0.13,
              },
              crown: { high: 1.5 },
              ground: G(`sDsrl`),
              shop: [
                {
                  text: `CANAL RADIO & SURPLUS`,
                  trade: `electronics`,
                  from: 0,
                  to: 2,
                  board: [250, 130, 30],
                  ink: U,
                  high: 0.7,
                },
              ],
            });
            return {
              N: e,
              H: L(e, [[6]], {
                ...G(`sDssl`),
                signs: [
                  {
                    from: 0,
                    to: 3,
                    text: `CABLE & CONSTANT`,
                    trade: `fabrics`,
                    board: [110, 26, 40],
                    ink: [238, 220, 176],
                  },
                ],
              }),
              M: L(
                e,
                [[5, 5, 5]],
                {
                  ...G(`slsDsrsDswd`),
                  signs: [
                    {
                      from: 0,
                      to: 0,
                      text: `CABLE & CONSTANT`,
                      trade: `fabrics`,
                      board: [110, 26, 40],
                      ink: [238, 220, 176],
                    },
                    {
                      from: 2,
                      to: 4,
                      text: `VINS DE LA RUE`,
                      trade: `wine`,
                      board: [70, 20, 32],
                      ink: [236, 216, 170],
                      awning: [70, 20, 32],
                    },
                    { from: 6, to: 8, text: `LAMP WORKS`, trade: `lighting`, board: W, ink: U },
                  ],
                },
                {
                  head: `segment`,
                  rise: 0.3,
                  mullKind: `none`,
                  mull: 1,
                  wall: R([148, 92, 74]),
                  band: 0,
                },
                { escape: !0 },
              ),
            };
          })(),
        },
      }),
      (vn = {
        ...(() => {
          let e = N([232, 227, 213], 5, [3, 3], {
            high: 5,
            tier: {
              pier: 0.6,
              pierKind: `corinthian`,
              mull: 0.4,
              mullKind: `corinthian`,
              band: 0.46,
            },
            crown: { high: 1.5 },
            ground: G(`sDssl`),
            shop: {
              text: `GRAND LIGHTING SUPPLY`,
              trade: `lighting`,
              from: 0,
              to: 3,
              board: W,
              ink: [176, 30, 34],
              high: 0.6,
            },
          });
          return {
            2326639434: {
              name: `134 Grand Street`,
              party: R([150, 96, 80]),
              fronts: {
                G: {
                  ...e,
                  ground: {
                    ...e.ground,
                    ...G(`sDsls`),
                    signs: [
                      {
                        from: 0,
                        to: 2,
                        text: `FERRY & SONS PASTICCERIA`,
                        trade: `bakery`,
                        board: [28, 62, 50],
                        ink: [238, 214, 150],
                        awning: [28, 62, 50],
                      },
                    ],
                  },
                },
                C: L(
                  e,
                  [[3, 3, 3, 3, 3]],
                  {
                    ...G(`slrsDsdsrsdl`),
                    signs: [
                      {
                        from: 3,
                        to: 5,
                        text: `LOFT & LEVEL`,
                        trade: `furniture`,
                        board: U,
                        ink: W,
                      },
                    ],
                  },
                  { pierKind: `panel`, mullKind: `plain` },
                  { escape: !0 },
                ),
              },
            },
            3360753468: {
              name: `138 Grand Street`,
              party: R([142, 84, 68], 0.6),
              advert: [3, 0.62],
              fronts: { G: { ...e, escape: !0 } },
              tank: [-2, -8],
            },
          };
        })(),
        1786893538: {
          name: `129 Grand Street`,
          fronts: (() => {
            let e = P(`stone.limestone`, [200, 188, 164], 4, 6, {
              high: 5,
              tier: { head: `hood`, mull: 0.85, pierKind: `quoin`, pier: 0.7 },
              crown: { high: 1.4 },
              ground: G(`sDssl`),
              shop: {
                text: `TAMBOURINE HOME`,
                trade: `homewares`,
                from: 0,
                to: 3,
                board: [34, 38, 44],
                ink: W,
              },
            });
            return {
              G: e,
              C: L(
                e,
                [[9]],
                {
                  ...G(`srlsDsdr`),
                  signs: [
                    {
                      from: 3,
                      to: 5,
                      text: `MAURICE PELL`,
                      trade: `designer`,
                      board: null,
                      ink: U,
                      awning: [30, 32, 36],
                    },
                  ],
                },
                { wall: R([142, 92, 76]), head: `lintel`, mull: 1.2 },
                { escape: !0 },
              ),
            };
          })(),
        },
        454228980: {
          name: `107 Grand Street`,
          fronts: (() => {
            let e = F(R([200, 176, 136]), [206, 194, 168], 7, [3, 3, 3, 3], {
              high: 5.3,
              tier: {
                head: `flat`,
                pier: 1,
                mull: 0.24,
                spandrel: `iron`,
                mullLook: k([70, 64, 54]),
                pierKind: `banded`,
              },
              crown: { kind: `modillion`, high: 1.5 },
              ground: { ...G(`sDslsDs`), post: 0.7, look: k([58, 54, 48]) },
              shop: [
                {
                  text: `INK & AWL`,
                  trade: `cobbler`,
                  from: 0,
                  to: 2,
                  board: [52, 36, 28],
                  ink: [236, 208, 150],
                },
                { text: `ORMOND SHOE WORKS`, trade: `shoes`, from: 4, to: 6, board: W, ink: U },
              ],
            });
            return {
              G: e,
              M: L(
                e,
                [[3, 3, 3, 3]],
                { ...G(`srdslDsr`), post: 0.7, look: k([58, 54, 48]) },
                { pierKind: `plain` },
              ),
            };
          })(),
        },
      }),
      (yn = {
        2210756799: {
          name: `419 Broome Street`,
          fronts: {
            O: N([222, 218, 206], 5, [6], {
              high: 4.9,
              tier: { head: `segment`, rise: 0.3, mullKind: `corinthian` },
              crown: { high: 1.4 },
              ground: G(`sDssl`),
              shop: {
                text: `THE LONG TABLE`,
                trade: `restaurant`,
                from: 0,
                to: 3,
                board: [40, 48, 44],
                ink: [234, 214, 160],
              },
              front: { escape: !0 },
            }),
          },
        },
        3227036725: {
          name: `423 Broome Street`,
          fronts: {
            O: F(R([142, 74, 58]), [168, 140, 112], 6, [3], {
              high: 4.7,
              tier: { head: `flat`, arcade: !0, spandrel: `rosette`, mullLook: k([66, 50, 44]) },
              crown: { kind: `bracketed`, high: 1.2, look: k([92, 54, 44]) },
              ground: G(`sD`),
              shop: { text: `TWO CHAIRS BARBERS`, trade: `barber`, board: [180, 28, 34], ink: W },
            }),
          },
        },
        3975439698: {
          name: `435 Broome Street`,
          fronts: {
            O: N([200, 194, 178], 4, [3], {
              high: 4.7,
              tier: {
                head: `arch`,
                rise: 0.45,
                mullKind: `corinthian`,
                spandrel: `rosette`,
                pier: 0.5,
              },
              crown: { high: 1.3, urns: [0.4, -0.4] },
              ground: G(`sDo`),
              shop: { text: `ELEVEN WHITE WALLS`, trade: `gallery`, board: null, ink: U },
              front: { pediments: [{ from: 1.2, to: 5.9, rise: 1.3, round: !0 }] },
            }),
          },
        },
        3185634126: {
          name: `433 Broome Street`,
          fronts: {
            O: N([218, 202, 168], 3, [3], {
              high: 4.2,
              tier: { mullKind: `corinthian`, pier: 0.7, pierKind: `quoin` },
              crown: { high: 1 },
              ground: G(`sDs`),
              shop: {
                text: `HAL DUERSTEN`,
                trade: `jeweller`,
                board: [28, 40, 60],
                ink: [236, 214, 150],
              },
              front: { pediments: [{ from: 1.6, to: 6.8, rise: 1 }] },
            }),
          },
        },
        3265891074: {
          name: `438 Broome Street`,
          fronts: {
            O: N([74, 92, 104], 4, [4], {
              high: 4.6,
              tier: { mullKind: `plain`, mull: 0.22, pier: 0.5, spandrel: `iron` },
              crown: { kind: `bracketed`, high: 1.2 },
              ground: G(`sDs`),
              shop: {
                text: `VOLT & AMPERE`,
                trade: `lighting`,
                board: [74, 92, 104],
                ink: [246, 220, 130],
              },
            }),
          },
        },
        296114611: {
          name: `448 Broome Street`,
          fronts: {
            O: N([226, 219, 200], 4, [4], {
              high: 4.6,
              tier: {
                head: `arch`,
                rise: 0.5,
                mullKind: `grec`,
                mull: 0.34,
                spandrel: `rosette`,
                trim: k([214, 206, 184]),
              },
              crown: { high: 1.4, urns: [0.4, 4.2, -0.4] },
              ground: G(`sDs`),
              shop: {
                text: `TESSA WINGRAVE`,
                trade: `designer`,
                board: [226, 219, 200],
                ink: [96, 42, 48],
              },
            }),
          },
        },
        1792626651: {
          name: `450 Broome Street`,
          fronts: (() => {
            let e = I(pn([196, 184, 160]), mn([204, 190, 160]), mn([204, 190, 160]), 9, [3, 3], {
              baseFloors: 1,
              topFloors: 2,
              high: 5.2,
              metal: [88, 78, 64],
              tier: { pier: 0.9 },
              mid: { pier: 0.9, spandrel: `rosette` },
              topTier: { pier: 0.9 },
              crown: { kind: `deep`, high: 1.5 },
              ground: { ...G(`sDl`), post: 0.7 },
              shop: {
                text: `UZU`,
                trade: `designer`,
                from: 0,
                to: 1,
                board: W,
                ink: U,
                high: 0.8,
                banners: 1,
              },
            });
            return { O: e, M: L(e, [[3, 3]], { ...G(`srds`), post: 0.7 }) };
          })(),
        },
      }),
      (bn = {
        982358911: {
          name: `83 Spring Street`,
          fronts: {
            S: N([216, 211, 196], 4, [4], {
              high: 4.6,
              tier: { mullKind: `grec`, pierKind: `panel`, mull: 0.3 },
              crown: { high: 1.2 },
              ground: G(`sDo`),
              shop: { text: `BALAKLAVA`, trade: `streetwear`, board: [232, 60, 50], ink: W },
            }),
          },
        },
        4045179824: {
          name: `96 Spring Street`,
          fronts: (() => {
            let e = F(O(`brick.painted`, [204, 188, 160], 0.5), [206, 194, 168], 7, [3, 3, 3, 3], {
              high: 5.2,
              tier: {
                head: `segment`,
                rise: 0.24,
                pier: 1,
                mull: 0.3,
                spandrel: `panel`,
                mullLook: k([92, 84, 70]),
              },
              crown: { kind: `bracketed`, high: 1.5, look: k([170, 154, 126]) },
              ground: { ...G(`sDssDsl`), look: k([40, 42, 44]) },
              shop: [
                { text: `FLORIANNE`, trade: `designer`, from: 0, to: 2, board: U, ink: W },
                {
                  text: `ATLAS & PINE`,
                  trade: `furniture`,
                  from: 3,
                  to: 5,
                  board: [44, 62, 54],
                  ink: [236, 220, 176],
                },
              ],
            });
            return {
              S: e,
              M: L(e, [[3, 3, 3]], {
                ...G(`sDsls`),
                look: k([40, 42, 44]),
                signs: [
                  {
                    from: 0,
                    to: 2,
                    text: `THE CORNER ROOM`,
                    trade: `cafe`,
                    board: [122, 34, 36],
                    ink: [240, 224, 180],
                    awning: [122, 34, 36],
                  },
                ],
              }),
            };
          })(),
          tank: [-4, 2],
        },
      }),
      (xn = [gn, _n, vn, yn, bn].flatMap(Ot)));
  }))();
}
function Cn(e, t, n) {
  if (
    (e
      .use({ surface: `cloth`, tint: n, wear: 0.4 })
      .box(0, 0.16, 0, t, 0.6, 0.72, [`top`, `bottom`]),
    e
      .use({ surface: `cloth`, tint: n, wear: 0.3 })
      .box(0, 0.76, 0, t + 0.02, 0.012, 0.74, [`bottom`]),
    e.lod === 0)
  )
    for (let n of [-t / 2 + 0.06, t / 2 - 0.06])
      for (let t of [-0.3, 0.3])
        e.use(`steel.galvanised`).box(n, 0, t, 0.025, 0.2, 0.025, [`bottom`, `top`]);
}
function wn(e, t) {
  if (e.lod > 0) return;
  let n = e.at(t * 0.22, 0, -0.95, 0.3),
    r = n.use({ surface: `steel.painted`, tint: [52, 54, 58] });
  for (let e of [-0.2, 0.2])
    (r.tube(
      [
        [e, 0, -0.2],
        [e, 0.46, 0.16],
      ],
      0.011,
      4,
    ),
      r.tube(
        [
          [e, 0, 0.2],
          [e, 0.86, -0.24],
        ],
        0.011,
        4,
      ));
  (n.use({ surface: `canvas`, tint: [40, 62, 92] }).box(0, 0.43, 0, 0.42, 0.025, 0.4, []),
    n
      .use({ surface: `canvas`, tint: [40, 62, 92] })
      .at(0, 0.62, -0.16)
      .turn(0, -0.2)
      .box(0, 0, 0, 0.42, 0.2, 0.015, []),
    e.sheet.stand(`clutter.crates`, ...e.where(-t * 0.28, 0, -0.85), e.random() * 6));
}
function Tn(e, t) {
  let n = e.random,
    r = Math.round(t / 0.42);
  for (let [i, a, o, s] of [
    [0, 0.775, 0.18, -0.42],
    [1, 0.86, -0.18, -0.3],
  ])
    for (let c = 0; c < r; c++) {
      let l = n.between(0.26, 0.38),
        u = l * n.between(1, 1.35),
        d = -t / 2 + (t * (c + 0.5)) / r,
        f = e.at(d, a + i * 0.06, o).turn(n.between(-0.05, 0.05), s);
      (f
        .use({ surface: `wood.painted`, tint: n.chance(0.6) ? [26, 26, 28] : [214, 206, 190] })
        .box(0, 0, 0, l, u, 0.018, [`bottom`]),
        e.lod === 0 &&
          f.sign(0, u / 2, 0.01, l - 0.05, u - 0.05, {
            art: `poster`,
            board: null,
            raised: 0.001,
          }));
    }
  let i = e.at(t / 2 + 0.35, 0, -0.05, -0.25),
    a = i.use({ surface: `steel.painted`, tint: [30, 30, 32] });
  for (let e of [-0.42, 0.42]) a.box(e, 0, 0, 0.03, 1.75, 0.03, [`bottom`]);
  for (let t = 0; t < 3; t++)
    for (let n = 0; n < 2; n++) {
      let r = i.at(-0.2 + n * 0.41, 0.42 + t * 0.45, 0.03);
      (r.use({ surface: `wood.painted`, tint: [26, 26, 28] }).box(0, 0, 0, 0.34, 0.4, 0.018, []),
        e.lod === 0 &&
          r.sign(0, 0.2, 0.01, 0.3, 0.36, { art: `poster`, board: null, raised: 0.001 }));
    }
}
function En(e, t) {
  let n = Math.round(t / 0.36);
  for (let r = 0; r < 2; r++)
    for (let i = 0; i < n; i++) {
      let a = e.at(-t / 2 + (t * (i + 0.5)) / n, 0.772, 0.18 - r * 0.36),
        o = e.lod ? 1 : 1 + e.random.whole(3);
      for (let t = 0; t < o; t++)
        a.use({ surface: `cloth`, tint: e.random.choose(An), wear: 0.2 }).lathe(
          0,
          t * 0.045,
          0,
          [
            [0.155, 0],
            [0.15, 0.012],
            [0.1, 0.018],
            [0.095, 0.1],
            [0.07, 0.12],
            [0, 0.108],
          ],
          10,
        );
    }
  if (e.lod === 0)
    for (let n = 0; n < 6; n++) {
      let r = -t / 2 + 0.1 + n * 0.13;
      e.use({ surface: `cloth`, tint: e.random.choose(An) }).box(r, 0.2, 0.375, 0.1, 0.56, 0.02, [
        `back`,
      ]);
    }
}
function Dn(e, t) {
  for (let n of [-1, 1]) {
    let r = e.at(n * t * 0.25, 0.775, -0.05).turn(0, -0.5);
    if (
      (r
        .use({ surface: `paint.matt`, tint: [232, 230, 222] })
        .box(0, 0, 0, t * 0.44, 0.62, 0.02, []),
      !(e.lod > 0))
    )
      for (let n = 0; n < 5; n++)
        for (let i = 0; i < 5; i++) {
          let a = -t * 0.18 + i * t * 0.09,
            o = 0.08 + n * 0.115,
            s = r.use(`glass.dark`);
          for (let e of [-0.032, 0.032]) s.box(a + e, o, 0.02, 0.052, 0.042, 0.012, [`back`]);
          r.use({
            surface: `plastic`,
            tint: e.random.choose([
              [22, 22, 24],
              [96, 58, 30],
              [160, 30, 36],
              [228, 224, 214],
            ]),
          }).box(a, o + 0.038, 0.02, 0.13, 0.01, 0.016, [`back`]);
        }
  }
}
function On(e, t) {
  let n = e.random;
  for (let r of [0.22, -0.02, -0.26]) {
    let i = -t / 2 + 0.05;
    for (; i < t / 2 - 0.06;) {
      let t = e.lod ? 0.3 : n.between(0.016, 0.045),
        a = n.between(0.17, 0.25);
      (e
        .use({
          surface: `cardboard`,
          tint: [n.between(90, 255), n.between(70, 230), n.between(60, 210)],
          wear: 0.4,
        })
        .box(i + t / 2, 0.775, r, t, a, 0.15, [`bottom`]),
        (i += t + 0.002));
    }
  }
}
var kn, An, jn, Mn, Nn, Pn;
function Fn() {
  return (Fn = t(() => {
    ((kn = 0.15),
      (An = [
        [38, 36, 36],
        [94, 66, 46],
        [152, 124, 88],
        [72, 78, 60],
        [122, 36, 40],
        [48, 58, 84],
        [196, 180, 152],
      ]),
      (jn = { prints: Tn, hats: En, glasses: Dn, books: On }),
      (Mn = [
        [34, 34, 38],
        [44, 56, 86],
        [98, 32, 36],
        [70, 76, 62],
      ]),
      (Nn = [
        [143.7, 18.4, 122, `books`, !0],
        [161.5, -10.3, 122, `prints`, !0],
        [166.4, -18, 122, `hats`],
        [186.1, -49.9, 122, `glasses`],
        [162.5, -41.8, 302, `prints`],
        [148.1, -18.6, 302, `hats`],
        [130.3, 10, 302, `books`, !0],
        [98.8, 89.7, 122, `prints`],
        [85.4, 81.2, 302, `glasses`],
      ]),
      (Pn = Nn.map(([e, t, n, r, i], a) => ({
        id: `soho-east-stall-` + a,
        name: `A street stall`,
        x: e,
        z: t,
        yaw: (n * Math.PI) / 180 + Math.PI,
        radius: 2.2,
        height: 2.6,
        build(e, t) {
          if (t === 2) return;
          let n = e.at(0, kn, 0),
            o = 1.8 + (a % 3) * 0.3;
          if ((Cn(n, o, Mn[a % Mn.length]), jn[r](n, o), wn(n, o), i)) {
            let e = n.at(-o * 0.1, 0, -0.55),
              t = a % 2 ? [38, 92, 66] : [196, 58, 44];
            (e.use(`steel.galvanised`).tube(
              [
                [0, 0, 0],
                [0, 2.25, 0],
              ],
              0.018,
              6,
            ),
              e.use({ surface: `canvas`, tint: t, wear: 0.35 }).lathe(
                0,
                1.95,
                0,
                [
                  [1.25, 0],
                  [0.62, 0.27],
                  [0, 0.42],
                ],
                8,
              ),
              e.use({ surface: `canvas`, tint: [t[0] * 0.55, t[1] * 0.55, t[2] * 0.55] }).lathe(
                0,
                1.94,
                0,
                [
                  [0, 0.4],
                  [1.24, 0],
                ],
                8,
              ));
          }
          t === 0 &&
            n.stop(
              [
                [-o / 2, 0.4],
                [o / 2, 0.4],
                [o / 2, -0.4],
                [-o / 2, -0.4],
                [-o / 2, 0.4],
              ],
              0.9,
            );
        },
      }))));
  }))();
}
var K, q, In, Ln, Rn, zn, Bn, Vn, J, Y, X, Z, Hn, Q, Un, Wn, $, Gn, Kn;
function qn() {
  return (qn = t(() => {
    ((K = `LPC 1973`),
      (q = `LPC 2010`),
      (In = `seen from the street`),
      (Ln = [220, 215, 202]),
      (Rn = [150, 80, 60]),
      (zn = [122, 66, 54]),
      (Bn = [190, 164, 128]),
      (Vn = [112, 70, 60]),
      (J = (e, t, n, r = {}, i = K) => ({
        style: `CastIron`,
        surface: `iron.painted`,
        tint: e,
        year: t,
        floors: n,
        settings: r,
        why: i,
      })),
      (Y = (e, t, n, r = {}, i = q) => ({
        style: `Loft`,
        surface: e[0] > 170 ? `brick.buff` : `brick.face`,
        tint: e,
        year: t,
        floors: n,
        settings: r,
        why: i,
      })),
      (X = (e, t, n, r = {}, i = K) => ({
        style: `Loft`,
        surface: `stone.marble`,
        tint: e,
        year: t,
        floors: n,
        settings: r,
        why: i,
      })),
      (Z = (e, t, n, r = K) => ({
        style: `Rowhouse`,
        surface: `brick.flemish`,
        tint: e,
        year: t,
        floors: n,
        stoop: !1,
        why: r,
      })),
      (Hn = {
        3198970581: J([226, 223, 213], 1861, 6, { order: `corinthian`, head: `flat` }),
        1824854176: { style: `Warehouse`, year: 1868, floors: 4, why: K },
        1792626651: {
          year: 1895,
          floors: 9,
          style: `Loft`,
          surface: `terracotta`,
          tint: [196, 184, 158],
          settings: { crown: `cornice`, lights: 3 },
          why: K,
        },
        4045179824: Y([196, 172, 136], 1900, 8, { crown: `cornice`, lights: 3 }, K),
        1780697661: {
          style: `Infill`,
          floors: 2,
          surface: `panel.metal`,
          tint: [92, 104, 102],
          settings: { kind: `taxpayer` },
          why: In,
        },
        1568912702: {
          year: 1899,
          floors: 8,
          style: `Loft`,
          surface: `brick.iron`,
          tint: [150, 108, 80],
          trim: [158, 142, 112],
          fireEscape: !0,
          settings: { crown: `arches`, lights: 2, baseRows: 1 },
        },
        78761809: X([206, 198, 182], 1860, 5, { heads: `segment` }),
        3339784148: X([200, 190, 168], 1860, 5, { heads: `arch`, frame: `hood` }),
        454228980: Y([196, 176, 142], 1882, 8, { crown: `cornice` }, K),
        4071701786: {
          style: `Warehouse`,
          surface: `brick.buff`,
          tint: [192, 166, 128],
          year: 1871,
          floors: 6,
          why: K,
        },
        982358911: J([214, 210, 198], 1886, 5, { order: `square`, head: `flat`, pediment: `none` }),
        2138768795: Y(Bn, 1885, 6, { head: `segment`, each: 3, bands: !0 }, K),
        655812867: {
          ...Y(Rn, 1890, 6, { head: `segment`, each: 2, top: `corbel` }),
          fireEscape: !0,
        },
        288034912: {
          ...Y(Rn, 1890, 6, { head: `segment`, each: 2, top: `corbel` }),
          fireEscape: !0,
        },
        2677692498: Y([186, 164, 134], 1908, 12, { crown: `cornice`, lights: 3 }),
        1097073627: {
          year: 1898,
          floors: 9,
          style: `Loft`,
          surface: `stone.limestone`,
          tint: [210, 200, 180],
          settings: { crown: `arches`, crownRows: 3, lights: 2 },
          why: q,
        },
        844945585: {
          style: `Tenement`,
          year: 1897,
          floors: 5,
          surface: `brick.buff`,
          tint: [180, 150, 116],
          fireEscape: !0,
          why: q,
        },
        4246389639: { ...Z([132, 78, 66], 1827, 3), fireEscape: !0 },
        2462325550: { ...Z([152, 88, 70], 1827, 3) },
        596403148: {
          ...Y([140, 90, 74], 1927, 15, { crown: `deco`, lights: 3 }, `map height and year`),
          surface: `brick.face`,
        },
        2871614767: {
          style: `Infill`,
          floors: 1,
          surface: `panel.metal`,
          tint: [118, 84, 74],
          settings: { kind: `taxpayer` },
        },
        2203896220: { ...Y([190, 166, 134], 1901, 6, { arcade: 4, each: 3 }), fireEscape: !1 },
        1940990203: {
          style: `Tenement`,
          year: 1861,
          floors: 5,
          surface: `brick.old`,
          tint: [150, 92, 72],
          fireEscape: !0,
          why: q,
        },
        3807061673: {
          style: `Tenement`,
          year: 1861,
          floors: 5,
          surface: `brick.old`,
          tint: [134, 76, 62],
          fireEscape: !0,
          why: q,
        },
        2267163573: {
          style: `Tenement`,
          year: 1850,
          floors: 5,
          surface: `brick.painted`,
          tint: [176, 168, 152],
          fireEscape: !0,
          why: q,
        },
        1013657721: {
          style: `Tenement`,
          year: 1850,
          floors: 5,
          surface: `brick.old`,
          tint: [128, 72, 58],
          fireEscape: !0,
          why: q,
        },
        786486817: { ...Y(Vn, 1888, 5, { arcade: 3, each: 2 }), fireEscape: !0 },
        621864461: { ...Y(zn, 1896, 7, { arcade: 5, each: 2, top: `metal` }), fireEscape: !0 },
        2777883963: { ...Y(Rn, 1893, 6, { head: `segment`, each: 2 }), fireEscape: !0 },
        2673138744: {
          ...Y([200, 184, 156], 1890, 6, { arcade: 4, each: 3 }),
          surface: `brick.painted`,
          fireEscape: !0,
        },
        1593037978: {
          style: `Warehouse`,
          year: 1906,
          floors: 4,
          surface: `brick.brown`,
          tint: zn,
          why: q,
        },
        311130583: { ...Y([126, 74, 60], 1909, 5, { each: 3, head: `lintel` }), fireEscape: !0 },
        2210214148: {
          style: `Warehouse`,
          year: 1876,
          floors: 5,
          surface: `stone.brownstone`,
          tint: [128, 94, 76],
          fireEscape: !0,
          why: q,
        },
        3933791680: {
          style: `Warehouse`,
          year: 1876,
          floors: 5,
          surface: `stone.brownstone`,
          tint: [128, 94, 76],
          fireEscape: !0,
          why: q,
        },
        4289414243: { ...Y(Rn, 1900, 6, { arcade: 4, each: 3 }), fireEscape: !0 },
        2962857837: { ...Y([146, 84, 66], 1895, 6, { each: 3, head: `lintel` }), fireEscape: !0 },
        3891216264: { ...Y(Bn, 1895, 6, { arcade: 4, each: 2 }), fireEscape: !0 },
        1334968743: { ...Y([158, 98, 76], 1895, 7, { arcade: 5, each: 3 }), fireEscape: !0 },
        466924411: { ...Y([120, 82, 64], 1907, 7, { each: 2, head: `flat` }), fireEscape: !0 },
        2108702915: {
          style: `Loft`,
          surface: `brick.brown`,
          tint: [150, 124, 104],
          year: 2009,
          floors: 11,
          waterTank: !1,
          settings: { crown: `parapet`, lights: 4, baseRows: 1, crownRows: 1, each: 2 },
        },
        1732386220: {
          ...Y(
            [138, 92, 72],
            1891,
            6,
            { arcade: 4, each: 3, top: `corbel` },
            `map year and height`,
          ),
          fireEscape: !0,
        },
        1579986812: {
          ...Y(
            [128, 74, 60],
            1883,
            7,
            { each: 3, head: `segment`, bands: !0 },
            `map year and height`,
          ),
        },
        1033708822: { style: `GlassTower`, year: 2010, floors: 26 },
        2911058510: {
          style: `Warehouse`,
          surface: `stone.marble`,
          tint: [206, 199, 184],
          year: 1865,
          floors: 6,
          fireEscape: !0,
          why: q,
        },
        2862810239: {
          ...J([222, 214, 196], 1872, 5, { order: `corinthian`, head: `flat` }, q),
          fireEscape: !0,
        },
        1936532630: { ...Z([126, 72, 58], 1814, 3, q) },
        306922679: { ...Z([136, 78, 60], 1810, 3, q) },
        2357669686: { ...Z([144, 84, 66], 1825, 3, q) },
        445566367: {
          ...J([188, 182, 166], 1889, 5, { head: `arch`, order: `slim` }, q),
          fireEscape: !0,
        },
        1242872801: { ...X([204, 196, 178], 1868, 5, { heads: `segment` }, q), fireEscape: !0 },
        2669690958: X([222, 218, 208], 1868, 5, { heads: `flat` }, q),
        1758735993: X([218, 214, 205], 1868, 5, { heads: `segment` }, q),
        3978530862: { ...Y([132, 74, 60], 1868, 6, { each: 3, head: `segment` }), fireEscape: !0 },
        340962708: {
          style: `MidcenturyOffice`,
          surface: `brick.buff`,
          tint: [176, 162, 140],
          year: 1961,
          floors: 14,
        },
        2598166660: {
          style: `PrewarOffice`,
          surface: `stone.limestone`,
          tint: [196, 184, 162],
          year: 1930,
          floors: 13,
          settings: { crown: `deco` },
        },
        2326639434: {
          ...J([226, 219, 202], 1869, 6, { order: `corinthian`, head: `flat`, group: 3 }, q),
          fireEscape: !0,
        },
        3360753468: {
          ...J([226, 219, 202], 1869, 6, { order: `corinthian`, head: `flat`, group: 3 }, q),
          fireEscape: !0,
        },
        1004793311: { ...Z([150, 92, 74], 1822, 3, q), fireEscape: !0 },
        3971357631: Z([148, 86, 66], 1822, 2, q),
        1078453066: Z([132, 76, 62], 1822, 2, q),
        4289340011: Z([156, 98, 78], 1822, 2, q),
        511289248: { ...Z([128, 72, 58], 1822, 4, q), fireEscape: !0 },
        3401956401: { ...Y([124, 72, 58], 1894, 7, { arcade: 5, each: 2 }), fireEscape: !0 },
        3448338655: {
          style: `Loft`,
          surface: `terracotta`,
          tint: [222, 214, 198],
          year: 1911,
          floors: 7,
          settings: { crown: `cornice`, lights: 3 },
          why: q,
        },
        85748253: {
          style: `Rowhouse`,
          surface: `brick.painted`,
          tint: [188, 168, 140],
          year: 1836,
          floors: 4,
          stoop: !1,
          why: q,
        },
        3185634126: J([214, 200, 172], 1827, 4, { order: `corinthian`, pediment: `gable` }),
        3654158210: Z([142, 82, 66], 1825, 3),
        3975439698: J([190, 182, 164], 1873, 5, { head: `arch`, pediment: `round` }),
        3265891074: J([92, 104, 110], 1885, 5, { order: `slim`, head: `flat` }),
        296114611: J(
          [222, 214, 196],
          1872,
          5,
          { head: `arch`, order: `corinthian`, urns: !0 },
          `LPC 1973: by Calvert Vaux, with leaves cast into its arches`,
        ),
        2658273420: {
          ...J([210, 202, 184], 1874, 6, { order: `corinthian`, head: `soft` }, q),
          fireEscape: !0,
        },
        573811624: {
          ...Y([148, 88, 68], 1894, 7, { arcade: 5, each: 3, top: `metal` }),
          fireEscape: !0,
        },
        3227036725: Y([134, 74, 60], 1884, 7, { arcade: 5, each: 3 }),
        3716283647: Y([138, 78, 62], 1897, 7, { arcade: 5, each: 3 }),
        1486345627: { ...Y(Bn, 1895, 5, { each: 3, head: `segment` }), fireEscape: !0 },
        271853701: X([214, 205, 186], 1859, 5, { heads: `segment` }, q),
        2392826777: {
          style: `Warehouse`,
          surface: `brick.painted`,
          tint: [178, 178, 172],
          floors: 5,
          why: In,
        },
        832054452: { ...X(Ln, 1868, 5, { heads: `segment` }), fireEscape: !0 },
        1492116099: {
          style: `Infill`,
          surface: `brick.painted`,
          tint: [156, 152, 144],
          year: 1925,
          floors: 2,
          settings: { kind: `taxpayer` },
        },
        164325069: {
          ...X([212, 206, 194], 1855, 6, {
            heads: `flat`,
            frame: `hood`,
            ends: `quoins`,
            centre: !0,
          }),
          fireEscape: !0,
        },
        3831671704: {
          style: `Warehouse`,
          surface: `brick.old`,
          tint: [146, 94, 78],
          year: 1871,
          floors: 5,
          fireEscape: !0,
          why: K,
        },
        1895136787: {
          style: `Warehouse`,
          surface: `brick.old`,
          tint: [116, 78, 70],
          year: 1867,
          floors: 5,
          fireEscape: !0,
          why: K,
        },
        3358646015: { ...X([218, 212, 199], 1857, 5, { heads: `flat` }), fireEscape: !0 },
        2155807e3: {
          ...Y([120, 76, 68], 1878, 5, { arcade: 4, each: 1, top: `gable` }, K),
          fireEscape: !0,
        },
        1047093607: Z([136, 80, 64], 1808, 3),
        4261757218: X([202, 199, 190], 1863, 5, { heads: `flat`, centre: !0 }),
        3463397474: X([210, 200, 180], 1862, 5, { heads: `arch segment`, ends: `pilaster` }),
        3384322738: X([206, 196, 176], 1856, 5, { heads: `arch segment`, ends: `quoins` }),
        3552619866: Y([140, 80, 62], 1890, 6, { each: 3, head: `segment` }),
        3820346170: Y([156, 98, 78], 1999, 5, { each: 3, head: `flat` }, `map year`),
        1040396593: {
          style: `Modern`,
          surface: `brick.buff`,
          tint: [182, 162, 134],
          year: 2004,
          floors: 11,
        },
        820548820: { style: `Infill`, floors: 1, settings: { kind: `taxpayer` } },
      }),
      (Q = (e, t, n, r = {}) => ({ building: e, trade: t, ...(n ? { name: n } : {}), ...r })),
      (Un = [186, 26, 32]),
      (Wn = [24, 24, 26]),
      ($ = [244, 242, 236]),
      (Gn = [
        Q(2462325550, `bistro`, `VELAY`, {
          edge: 1,
          colours: { frame: [36, 52, 44], sign: [36, 52, 44], letters: [226, 200, 130] },
        }),
        Q(4246389639, `winebar`, `THE SMALL LODGE`, { colours: { frame: [90, 28, 30] } }),
        Q(596403148, `coffee`, `LA PALOMA TORREFACTION`, {
          edge: 2,
          from: 0,
          to: 12,
          colours: { frame: [120, 40, 34], sign: [236, 228, 208], letters: [120, 40, 34] },
        }),
        Q(596403148, `designer`, `NORRIS & LANE`, { edge: 1 }),
        Q(2871614767, `restaurant`, `THE SERVICE ISLAND`, {
          colours: { sign: [230, 224, 206], letters: Un },
        }),
        Q(1780697661, `designer`, `ERIK & ANSEL`, { edge: 0, colours: { frame: [40, 46, 46] } }),
        Q(1568912702, `optician`, `TOBIAS FELLOWS`),
        Q(4045179824, `designer`, `FLORIANNE`, {
          edge: 0,
          colours: { frame: Wn, sign: Wn, letters: $ },
        }),
        Q(4071701786, `tea`, `KONDITORI LUND`),
        Q(982358911, `streetwear`, `BALAKLAVA`),
        Q(2138768795, `shoes`, `VINYER`),
        Q(655812867, `cafe`, `SPRING & CROSBY ESPRESSO`, { awning: !0 }),
        Q(288034912, `deli`, `CORNER FARM DELI`, {
          awning: !0,
          colours: { awning: [30, 96, 56], sign: [30, 96, 56], letters: $ },
        }),
        Q(2677692498, `cosmetics`, `GECA DESIGN STORE`, {
          edge: 0,
          from: 0,
          to: 14,
          colours: { sign: $, letters: Wn },
        }),
        Q(2677692498, `homewares`, `SUR LA RUE`, { edge: 0, from: 17, to: 30 }),
        Q(1097073627, `hair`, `SCISSOR PALACE`, { edge: 1 }),
        Q(844945585, `trattoria`, `FULVIA PIZZA`, { edge: 1, awning: !0 }),
        Q(1732386220, `books`, `GOOD WORKS BOOKSHOP & CAF\u00c9`, {
          edge: 0,
          from: 10,
          to: 30,
          colours: { frame: [46, 62, 54], sign: [46, 62, 54], letters: [236, 220, 170] },
        }),
        Q(1732386220, `streetwear`, `SUPERB`, {
          edge: 1,
          from: 14,
          to: 24,
          colours: { frame: $, sign: Un, letters: $ },
        }),
        Q(1732386220, `records`, `OTHER SOUNDS`, { edge: 1, from: 26, to: 36 }),
        Q(1940990203, `coffee`, `SUNDAYS SURF & COFFEE`, {
          colours: { frame: $, sign: $, letters: [40, 80, 120] },
        }),
        Q(3807061673, `vintage`, `WHAT MARTHA WORE`),
        Q(2108702915, `hotel`, `CROSBY YARD HOTEL`, {
          edge: 0,
          colours: { frame: Wn, awning: [40, 40, 44] },
        }),
        Q(786486817, `furniture`, `DUNE & DAUGHTERS`),
        Q(621864461, `gallery`, `GALLERY 47`),
        Q(311130583, `lighting`, `FILAMENT`),
        Q(2203896220, `florist`, `STEM & THORN`),
        Q(1936532630, `cobbler`, `R. HOBEL`, {
          colours: { frame: [70, 44, 30], sign: [236, 224, 190], letters: [60, 30, 20] },
        }),
        Q(306922679, `furniture`, `B. D. WALNUT`),
        Q(1242872801, `boutique`, `OPENING REMARKS`, {
          colours: { sign: [250, 220, 60], letters: Wn },
        }),
        Q(2669690958, `designer`, `INA VOLKER`),
        Q(445566367, `frames`, void 0),
        Q(2357669686, `bar`, `THE HOWARD TAP`),
        Q(2862810239, `designer`, `RICARDO OWL`, { colours: { frame: Wn } }),
        Q(2326639434, `bakery`, `FERRY & SONS PASTICCERIA`, { edge: 1, awning: !0 }),
        Q(3360753468, `lighting`, `GRAND LIGHTING SUPPLY`),
        Q(1004793311, `pub`, `THE TOUGH JOHN`, { edge: 1 }),
        Q(3971357631, `paint`, `GRAND PAINTS`),
        Q(1078453066, `locksmith`, void 0),
        Q(4289340011, `barber`, `GRAND ST. BARBERS`),
        Q(511289248, `deli`, void 0, { awning: !0 }),
        Q(3401956401, `kitchensupply`, void 0),
        Q(3185634126, `jeweller`, `HAL DUERSTEN`),
        Q(3654158210, `cafe`, `FLAGPOLE COFFEE & HOTCAKES`, { awning: !0 }),
        Q(3975439698, `gallery`, void 0),
        Q(3265891074, `lighting`, `VOLT & AMPERE`),
        Q(296114611, `designer`, `TESSA WINGRAVE`),
        Q(573811624, `restaurant`, `OSTERIA LAFAYETTE`, { edge: 1, from: 0, to: 16, awning: !0 }),
        Q(2658273420, `bicycles`, `LANDING GEAR BICYCLES`, { edge: 1 }),
        Q(3227036725, `barber`, void 0),
        Q(1492116099, `luggage`, `LUGGAGE CITY`, {
          colours: { sign: [244, 206, 40], letters: Un },
        }),
        Q(2392826777, `goldbuyer`, `CANAL GOLD CENTER`, {
          edge: 1,
          colours: { sign: [246, 216, 70], letters: [150, 16, 20] },
        }),
        Q(832054452, `electronics`, `HI-FI HARBOR`, { colours: { sign: Un, letters: $ } }),
        Q(164325069, `hardware`, `SHEET PLASTICS & ACRYLICS`, {
          from: 0,
          to: 14,
          colours: { sign: [28, 88, 170], letters: $ },
        }),
        Q(164325069, `souvenirs`, `NEW YORK GIFTS`, {
          from: 14,
          to: 29.5,
          colours: { sign: [240, 240, 234], letters: Un },
        }),
        Q(3831671704, `watches`, `TIME SQUARED WATCHES`),
        Q(1895136787, `beautysupply`, `PERFUME PALACE`),
        Q(3358646015, `paint`, `BERYL PAINT`, { colours: { frame: Un, sign: Un, letters: $ } }),
        Q(2155807e3, `phones`, void 0),
        Q(3367841318, `dumplings`, void 0),
        Q(1047093607, `souvenirs`, `HATS HATS HATS`),
        Q(4261757218, `bags`, `HANDBAG EXPRESS`),
        Q(3463397474, `luggage`, void 0),
        Q(3384322738, `electronics`, `CANAL RADIO & SURPLUS`, {
          colours: { sign: [250, 130, 30], letters: Wn },
        }),
      ]),
      (Kn = []));
  }))();
}
var Jn = e({ place: () => Yn }),
  Yn;
function Xn() {
  return (Xn = t(() => {
    (u(),
      At(),
      Lt(),
      sn(),
      fn(),
      Sn(),
      Fn(),
      qn(),
      (Yn = {
        id: `soho-east`,
        name: `SoHo`,
        outline: l[`soho-east`],
        landmarks: [...kt, ...xn, It, Xt, rn, on, ...Pn],
        buildings: Hn,
        fronts: Gn,
        things: [...Kn, ...Yt, ...nn],
        trees: [...qt, ...tn],
        stays: [...dn, ...an],
        eggs: cn,
        spots: ln,
        mood: {
          crowd: 1.9,
          traffic: 0.9,
          trash: 0.9,
          trees: 0.5,
          awnings: 0.7,
          neon: 0.3,
          graffiti: 1.2,
          steam: 1.1,
          vendors: 1.7,
          sounds: { crowd: 0.7, shops: 0.5, subway: 0.5 },
        },
      }));
  }))();
}
export { Jn as n, Xn as t };
