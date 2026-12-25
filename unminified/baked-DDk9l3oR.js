import { t as e } from "./rolldown-runtime-7wO0g93q.js";
import { r as t } from "./make-BKKGQcjP.js";
import { d as n, v as r } from "./shell-Dpr4IyHB.js";
function i(e, t, n, i, a, o, s, c, l = {}) {
  let u = e.at(t, n, i, a).use(`crust`, S(l.colour ?? y, e), 0.22),
    d = l.slashes ?? 4,
    f = l.blunt ?? 2.6,
    p = e.random() * 9;
  r(
    u,
    16,
    10,
    (e, t) => {
      let n = e * 2 - 1,
        r = Math.max(0, 1 - Math.abs(n) ** +f) ** 0.5,
        i = -0.32 * Math.PI + t * 1.64 * Math.PI,
        a = Math.sin(i),
        l = Math.cos(i),
        u = Math.max(0, a),
        m = d ? (n * d * 0.55 + l * 0.32) * 2 : 0,
        h = d && Math.abs(n) < 0.86 ? Math.abs(Math.sin(m * Math.PI)) ** 0.35 : 1,
        g = 1 + 0.025 * Math.sin(n * 7 + p) - (1 - h) * 0.13 * u;
      return [
        (n * o) / 2,
        Math.max(0, c * 0.36 + a * c * 0.64 * g * (0.25 + 0.75 * r) - (1 - r) * c * 0.1),
        (s / 2) * l * r * g,
      ];
    },
    { u: o / 0.3, v: ((s + c) * 2) / 0.3 },
  );
}
function a(e, t, n, i, a, o = y) {
  let s = e.random() * 6,
    c = e.at(t, n, i, s).use(`crust`, S(o, e), 0.12),
    l = a * 0.85;
  r(
    c,
    22,
    9,
    (e, t) => {
      let n = e * Math.PI * 2,
        r = t * 1.08,
        i = Math.cos((Math.min(1, r) * Math.PI) / 2),
        o = Math.sin((Math.min(1, r) * Math.PI) / 2),
        s = Math.sin(n) * i,
        c = Math.cos(n) * i,
        u = Math.min(Math.abs(s), Math.abs(c)),
        d = o > 0.45 ? 0.1 * Math.exp((-u * u) / 0.006) * (o - 0.45) : 0;
      return [s * a * (t < 0.02 ? 0.86 : 1), o * l * (1 - d * 2.2), c * a * (t < 0.02 ? 0.86 : 1)];
    },
    { u: (a * 6.28) / 0.3, v: (a * 1.6) / 0.3 },
  );
}
function o(e, t, n, i, a, o = 1) {
  let s = e.at(t, n, i, a, 0, 0, o).use(`crust`, S([214, 148, 76], e), 0.42);
  r(
    s,
    22,
    7,
    (e, t) => {
      let n = e * 2 - 1,
        r = n * 1.15,
        i = Math.max(0, 1 - n * n) ** 0.62,
        a = 1 - 0.16 * ((Math.abs(n) * 4.2 + 0.5) % 1),
        o = t * Math.PI * 2,
        s = 0.036 * (0.16 + 0.84 * i) * (0.9 + a * 0.16),
        c = Math.sin(r) * 0.062,
        l = Math.cos(r) * 0.05,
        u = Math.cos(o) * s;
      return [c + Math.sin(r) * u, s * 0.85 + Math.sin(o) * s * 0.95, l + Math.cos(r) * u - 0.03];
    },
    { u: 0.8, v: 0.8 },
  );
}
function s(e, t, n, i, a, o = 0.6, s = 0) {
  let c = e.at(t, n, i, a, s).use(`crust`, S(y, e), 0.25);
  r(
    c,
    24,
    8,
    (e, t) => {
      let n = e * 2 - 1,
        r = Math.max(0, 1 - Math.abs(n) ** 7) ** 0.5,
        i = t * Math.PI * 2,
        a = Math.sin(i),
        s = Math.cos(i),
        c =
          1 -
          (1 - Math.abs(Math.sin((n * 2.6 + s * 0.25) * Math.PI)) ** 0.4) * 0.16 * Math.max(0, a);
      return [(n * o) / 2, 0.028 + a * 0.028 * r * c, s * 0.036 * r * c];
    },
    { u: o / 0.3, v: 0.7 },
  );
}
function c(e, t, n, r, i, a, o = e.use(`steel`, [214, 214, 212], 0.45)) {
  o.slab(t - i / 2, t + i / 2, n, n + 0.004, r - a / 2, r + a / 2, { bevel: 0, skip: [`bottom`] });
  for (let e of [-1, 1])
    (o.slab(t + (e * i) / 2 - 0.004, t + (e * i) / 2 + 0.004, n, n + 0.02, r - a / 2, r + a / 2, {
      bevel: 0,
    }),
      o.slab(t - i / 2, t + i / 2, n, n + 0.02, r + (e * a) / 2 - 0.004, r + (e * a) / 2 + 0.004, {
        bevel: 0,
      }));
}
function l(e, t, n, r, i, a, o = e.use(`enamel`, [246, 244, 238], 0.85)) {
  (o.lathe(
    t,
    n,
    r,
    [
      [i * 0.55, 0],
      [i * 0.55, 0.006],
      [i * 0.2, 0.02],
      [0.018, 0.045],
      [0.016, a - 0.04],
      [i * 0.3, a - 0.016],
      [i - 0.01, a - 0.012],
      [i, a - 0.018],
      [i + 0.006, a - 0.002],
      [i, a],
    ],
    30,
  ),
    o.disc(t, n + a - 0.001, r, i, 30));
}
function u(e, t, n, r, i, a) {
  (e.glass([226, 236, 234]).lathe(
    t,
    n,
    r,
    [
      [i, 0],
      [i, a * 0.55],
      [i * 0.93, a * 0.78],
      [i * 0.7, a * 0.93],
      [i * 0.3, a],
      [0.001, a],
    ],
    24,
  ),
    e.glass([226, 236, 234]).lathe(
      t,
      n + a,
      r,
      [
        [0.008, 0],
        [0.01, 0.012],
        [0.02, 0.026],
        [0.016, 0.044],
        [0.001, 0.05],
      ],
      12,
    ));
}
function d(e, t, n, r, i, a, o, s) {
  for (let e = 0; e < a; e++) {
    let c = (e / a) * Math.PI * 2;
    f(s, t + Math.sin(c) * i, n, r + Math.cos(c) * i, o);
  }
}
function f(e, t, n, i, a, o = 1.05, s = 2.4, c = 1) {
  let l = Math.round(16 * c),
    u = Math.round(8 * c);
  r(e, l, u, (e, r) => {
    let c = e * Math.PI * 2,
      l = 0.5 + 0.5 * Math.cos(c * 5 + r * s * 5),
      u = (1 - r) * (0.84 + 0.16 * l) + 0.02 * (1 - r),
      d = 0.5 + 0.5 * Math.sin((r * s - e) * Math.PI * 2),
      f = a * u * (0.93 + 0.07 * d);
    return [t + Math.sin(c) * f, n + a * o * (r + 0.05 * Math.sin(r * 9)), i + Math.cos(c) * f];
  });
}
function p(e, t, n, i, a, o, s) {
  let c = e.use(`icing`, s.ice, 0.32),
    l = s.cut ?? 0,
    u = l ? 0.5 : 0,
    f = Math.PI * 2 - (l ? l - 0.5 : 0),
    p = (e) =>
      a -
      (e > 0.93 ? 0.008 * ((e - 0.93) / 0.07) ** 2 : 0) +
      (s.side === `combed` ? 0.0022 * Math.sin((e * o) / 0.0065) : 0);
  if (
    (r(c, 40, s.side === `combed` ? 30 : 8, (e, r) => {
      let a = u + (f - u) * e,
        s = p(r) + 0.0012 * Math.sin(a * 9 + r * 4);
      return [t + Math.sin(a) * s, n + r * o, i + Math.cos(a) * s];
    }),
    r(c, 40, 4, (e, r) => {
      let s = u + (f - u) * e,
        c = (a - 0.008) * (1 - r);
      return [
        t + Math.sin(s) * c,
        n + o + 0.0012 * Math.sin(s * 6 + r * 9) * (1 - r),
        i + Math.cos(s) * c,
      ];
    }),
    l)
  )
    for (let [r, l] of [
      [u, 1],
      [f, -1],
    ]) {
      let u = Math.sin(r),
        d = Math.cos(r),
        f = (e, r, a, o, s) => {
          let c = (e, r) => [t + u * e, n + r, i + d * e];
          l > 0
            ? s.quad(c(r, a), c(e, a), c(e, o), c(r, o))
            : s.quad(c(e, a), c(r, a), c(r, o), c(e, o));
        };
      for (let t = 0; t < 4; t++)
        (f(
          0,
          a - 0.006,
          (o * t) / 4,
          (o * (t + 0.84)) / 4,
          e.use(`crumb`, s.inside ?? [226, 186, 120], 0.02),
        ),
          f(0, a - 0.006, (o * (t + 0.84)) / 4, (o * (t + 1)) / 4, c));
      f(a - 0.006, a, 0, o, c);
    }
  let g = e.use(`icing`, s.trim ?? s.ice, 0.35);
  if (
    (s.top === `swirls` && d(e, t, n + o - 0.002, i, a * 0.78, Math.round(a * 78), 0.024, g),
    s.top !== `plain` && s.side !== `naked`)
  )
    for (let e = 0, r = Math.round(a * 150); e < r; e++) {
      let o = (e / r) * Math.PI * 2;
      (l && (o < u || o > f)) ||
        g.lathe(
          t + Math.sin(o) * a,
          n + 0.004,
          i + Math.cos(o) * a,
          [
            [0.001, -0.004],
            [0.011, 0],
            [0.0125, 0.006],
            [0.008, 0.013],
            [0.001, 0.016],
          ],
          7,
        );
    }
  if (s.top === `berries`)
    for (let r = 0; r < 26; r++) {
      let s = r * 2.4,
        c = a * 0.75 * Math.sqrt(r / 26);
      h(e, t + Math.sin(s) * c, n + o, i + Math.cos(s) * c, 0.8 + e.random() * 0.4);
    }
  if (s.top === `crumbs`)
    for (let r = 0; r < 150; r++) {
      let r = e.random() * 6.3,
        c = a * 0.97 * Math.sqrt(e.random()),
        d = 0.003 + e.random() * 0.004;
      (l && (r % 6.2832 < u || r % 6.2832 > f)) ||
        e
          .use(`crumb`, S(s.trim ?? b, e, 40), 0)
          .at(t + Math.sin(r) * c, n + o, i + Math.cos(r) * c, r)
          .box(0, 0, 0, d * 1.7, d, d, { bevel: 0 });
    }
  if (s.top === `flowers`)
    for (let r = 0; r < 9; r++) {
      let s = r * 0.52 + 1,
        c = a * (0.62 + 0.12 * Math.sin(r * 3));
      m(e, t + Math.sin(s) * c, n + o, i + Math.cos(s) * c, 0.02 + 0.008 * ((r * 7) % 3), g);
    }
}
function m(e, t, n, i, a, o) {
  for (let e = 0; e < 3; e++)
    for (let s = 0; s < 3 + e; s++) {
      let c = (s / (3 + e)) * 6.283 + e * 0.7,
        l = a * (0.35 + e * 0.32),
        u = 0.25 + e * 0.28;
      r(
        o,
        4,
        3,
        (r, o) => {
          let s = c + (r - 0.5) * (2.3 - e * 0.3),
            d = l * (0.55 + o * (0.4 + u * 0.5)),
            f = a * (0.25 + o * (1.05 - e * 0.22)) - (r - 0.5) * (r - 0.5) * a * 0.9 * o;
          return [t + Math.sin(s) * d, n + f, i + Math.cos(s) * d];
        },
        { both: !0 },
      );
    }
}
function h(e, t, n, r, i = 1) {
  e.use(`plain`, S([196, 30, 34], e), 0.6)
    .at(t, n, r, e.random() * 6, 0.25, 0.2)
    .lathe(
      0,
      0,
      0,
      [
        [0.001, 0],
        [0.0105 * i, 0.003],
        [0.0115 * i, 0.009 * i],
        [0.007 * i, 0.019 * i],
        [0.001, 0.024 * i],
      ],
      8,
    );
}
function g(e, t, n, r, i, a = {}) {
  let o = e.use(`paper`, a.paper ?? [238, 226, 206]),
    s = [],
    c = [];
  for (let e = 0; e <= 22; e++) {
    let i = (e / 22) * Math.PI * 2,
      a = e % 2 ? 1 : 0.93,
      l = Math.sin(i),
      u = Math.cos(i),
      d = e % 2 ? 0.5 : -0.5,
      f = [Math.sin(i + d), -0.2, Math.cos(i + d)];
    (s.push(o.vertex([t + l * 0.025 * a, n, r + u * 0.025 * a], f, e / 7, 0)),
      c.push(o.vertex([t + l * 0.034 * a, n + 0.036, r + u * 0.034 * a], f, e / 7, 0.1)),
      e && (o.triangle(s[e - 1], s[e], c[e]), o.triangle(s[e - 1], c[e], c[e - 1])));
  }
  if (
    (e.use(`crumb`, a.dark ? [98, 58, 38] : [226, 176, 108], 0.05).lathe(
      t,
      n + 0.033,
      r,
      [
        [0.034, 0],
        [0.036, 0.006],
        [0.028, 0.012],
      ],
      9,
    ),
    f(e.use(`icing`, i, 0.35), t, n + 0.038, r, 0.034, 1, 2.2, 0.64),
    a.sprinkles)
  )
    for (let i = 0; i < 16; i++) {
      let i = e.random() * 6.28,
        a = 0.15 + e.random() * 0.6,
        o = 0.034 * (1 - a) + 0.001,
        s = [
          [236, 96, 128],
          [250, 214, 86],
          [98, 178, 214],
          [255, 255, 255],
          [130, 196, 110],
        ][Math.floor(e.random() * 5)];
      e.use(`plain`, s, 0.5)
        .at(t + Math.sin(i) * o, n + 0.04 + 0.034 * a, r + Math.cos(i) * o, e.random() * 6, 0.6)
        .box(0, 0, 0, 0.006, 0.0016, 0.0016, { bevel: 0 });
    }
}
function _(e, t, n, i, a, o, s = {}) {
  let c = (e, o, s, c) =>
    r(
      e,
      15,
      7,
      (e, r) => {
        let l = e * 6.2832,
          u = (s + (c - s) * r) * 6.2832,
          d = a * 0.42 + o,
          f = a * 0.6 + Math.cos(u) * d * 0.95;
        return [t + Math.sin(l) * f, n + a * 0.36 + Math.sin(u) * d * 0.86, i + Math.cos(l) * f];
      },
      { u: 1.2, v: 0.7 },
    );
  if (
    (c(e.use(`crust`, S(o, e), 0.35), 0, 0, 1),
    s.ice && c(e.use(`icing`, s.ice, 0.7), 0.0025, 0.03 + e.random() * 0.02, 0.47),
    s.seeds)
  )
    for (let r = 0; r < 22; r++) {
      let r = e.random() * 6.28,
        o = (0.1 + e.random() * 0.3) * 6.28,
        s = a * 0.42,
        c = a * 0.6 + Math.cos(o) * s * 0.95;
      e.use(`plain`, e.random() < 0.5 ? [240, 226, 190] : [40, 38, 40], 0.3)
        .at(t + Math.sin(r) * c, n + a * 0.36 + Math.sin(o) * s * 0.86, i + Math.cos(r) * c, r)
        .box(0, 0, 0, 0.004, 0.0016, 0.002, { bevel: 0 });
    }
}
function v(e, t, n, i, a, o, s, c, l) {
  let u = e.at(t, n, i, a).use(`canvas`, l),
    d = e.random() * 10;
  r(
    u,
    24,
    12,
    (e, t) => {
      let n = e * Math.PI * 2,
        r = Math.sin(n),
        i = Math.cos(n),
        a = Math.abs(r) ** 0.6 * Math.sign(r),
        l = Math.abs(i) ** 0.6 * Math.sign(i),
        u =
          Math.sin(Math.min(1, t * 1.25 + 0.18) * Math.PI * 0.62) *
          (t > 0.82 ? 1 - (t - 0.82) * 3.2 : 1),
        f = 1 + 0.035 * Math.sin(n * 5 + d + t * 3) * t;
      return [
        ((a * o) / 2) * Math.max(0.06, u) * f,
        s * (t > 0.9 ? 0.9 + (t - 0.9) * 0.8 : t),
        ((l * c) / 2) * Math.max(0.06, u) * f,
      ];
    },
    { u: ((o + c) * 2) / 0.5, v: s / 0.5 },
  );
}
var y, b, x, S, C, w;
function T() {
  return (T = e(() => {
    (t(),
      n(),
      (y = [206, 146, 82]),
      (b = [150, 92, 48]),
      (x = [232, 190, 126]),
      (S = (e, t, n = 26) => {
        let r = (t.random() - 0.5) * n;
        return [e[0] + r, e[1] + r * 0.9, e[2] + r * 0.7];
      }),
      (C = (e, t, n, r, i) => {
        e.use(`enamel`, [248, 247, 243], 0.85).lathe(
          t,
          n,
          r,
          [
            [i * 0.55, 0],
            [i * 0.62, 0.006],
            [i, 0.02],
            [i * 0.985, 0.022],
            [i * 0.6, 0.01],
            [0.001, 0.008],
          ],
          22,
        );
      }),
      (w = (e, t, n, r, i = [247, 246, 241], a = [62, 38, 24]) => {
        let o = e.use(`enamel`, i, 0.85);
        (o.lathe(
          t,
          n,
          r,
          [
            [0.02, 0],
            [0.022, 0.006],
            [0.034, 0.025],
            [0.041, 0.06],
            [0.039, 0.06],
            [0.036, 0.05],
          ],
          16,
        ),
          e.use(`plain`, a, 0.8).disc(t, n + 0.051, r, 0.0365, 14),
          o.tube(
            [
              [t + 0.038, n + 0.05, r],
              [t + 0.058, n + 0.046, r],
              [t + 0.058, n + 0.026, r],
              [t + 0.034, n + 0.02, r],
            ],
            0.0042,
            6,
          ));
      }));
  }))();
}
export {
  h as _,
  a,
  u as c,
  g as d,
  T as f,
  v as g,
  _ as h,
  s as i,
  o as l,
  C as m,
  b as n,
  p as o,
  i as p,
  x as r,
  l as s,
  y as t,
  w as u,
  c as v,
};
