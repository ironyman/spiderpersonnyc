import { t as e } from "./rolldown-runtime-7wO0g93q.js";
import { a as t, c as n, i as r, l as i, o as a, r as o, s, t as c } from "./cafe-CWwdk0Hb.js";
function l(e, t) {
  if (t === 0) return e;
  let n = Object.assign(Object.create(e), {
    at: (n, r, i, a) => l(e.at(n, r, i, a), t),
    turn: (n, r, i) => l(e.turn(n, r, i), t),
    use: (n) => l(e.use(n), t),
    upTo: (e) => (t <= e ? n : void 0),
    box(n, r, i, a, o, s, c) {
      Math.max(a, o, s) >= u[t] && e.box(n, r, i, a, o, s, c);
    },
    lathe(n, r, i, a, o = 12, s) {
      Math.max(...a.map((e) => Math.max(e[0] * 2, e[1] - a[0][1]))) >= u[t] &&
        e.lathe(n, r, i, a, Math.max(t === 1 ? 6 : 5, Math.round(o * (t === 1 ? 0.55 : 0.35))), s);
    },
    tube(n, r, i = 6) {
      r >= d[t] && e.tube(n, r, Math.min(i, t === 1 ? 4 : 3));
    },
    sign(n, r, i, a, o, s) {
      (s.art ? o > 0.2 * t : o > 0.15 * t) && e.sign(n, r, i, a, o, s);
    },
    lamp() {},
  });
  return (Object.defineProperty(n, "lod", { value: t }), n);
}
var u, d;
function f() {
  return (f = e(() => {
    ((u = [0, 0.07, 0.2]), (d = [0, 0.0055, 0.018]));
  }))();
}
function p(e, t) {
  let n = t.round[e.lod],
    r = t.rows[e.lod],
    i = e.pen(`solid`, { shadow: t.shadow ?? `near` }),
    a = t.tint ?? [255, 255, 255];
  i.surface(t.surface, t.wear ?? 0.2, t.gloss ?? 0)
    .tint(a[0], a[1], a[2])
    .data(0, 0, 0, t.seed ?? e.random());
  let o = 0.5 / Math.max(n, 12),
    s = [];
  for (let e = 0; e <= r; e++) {
    let a = e / r,
      c = [],
      l = 0,
      u = null;
    for (let e = 0; e <= n; e++) {
      let r = (e / n) * Math.PI * 2,
        s = t.at(r, a),
        d = t.at(r - o * 5, a),
        f = t.at(r + o * 5, a),
        p = t.at(r, Math.max(0, a - o * 1.5)),
        m = t.at(r, Math.min(1, a + o * 1.5)),
        h = f[0] - d[0],
        g = f[1] - d[1],
        _ = f[2] - d[2],
        v = m[0] - p[0],
        y = m[1] - p[1],
        b = m[2] - p[2],
        x = g * b - _ * y,
        S = _ * v - h * b,
        C = h * y - g * v,
        w = Math.hypot(x, S, C);
      if (
        (w < 1e-9 ? ((x = 0), (S = a < 0.5 ? -1 : 1), (C = 0)) : ((x /= w), (S /= w), (C /= w)),
        u && (l += Math.hypot(s[0] - u[0], s[1] - u[1], s[2] - u[2])),
        (u = s),
        t.colour)
      ) {
        let e = t.colour(r, a, s);
        i.tint(e[0], e[1], e[2]);
      }
      (i.shade(t.shade ? t.shade(r, a, s) : Math.min(1, 0.45 + s[1] * 2.2)),
        c.push(i.vertex(s[0], s[1], s[2], x, S, C, l, s[1])));
    }
    s.push(c);
  }
  for (let e = 0; e < r; e++)
    for (let t = 0; t < n; t++) i.quad(s[e][t], s[e][t + 1], s[e + 1][t + 1], s[e + 1][t]);
}
function m(e, t, n, r = 0) {
  let i = Math.floor(e),
    a = Math.floor(t),
    o = Math.floor(n),
    s = (e) => e * e * (3 - 2 * e),
    c = s(e - i),
    l = s(t - a),
    u = s(n - o),
    d = (e, t, n) => _(i + e, a + t, o + n, r);
  return (
    2 *
      g(
        g(g(d(0, 0, 0), d(1, 0, 0), c), g(d(0, 1, 0), d(1, 1, 0), c), l),
        g(g(d(0, 0, 1), d(1, 0, 1), c), g(d(0, 1, 1), d(1, 1, 1), c), l),
        u,
      ) -
    1
  );
}
function h(e, t) {
  let n = 1;
  for (; n < e.length - 1 && e[n][0] < t;) n++;
  let [r, i] = [e[n - 1], e[n]],
    a = Math.max(0, Math.min(1, (t - r[0]) / (i[0] - r[0] || 1)));
  return g(r[1], i[1], a * a * (3 - 2 * a));
}
var g, _, v;
function y() {
  return (y = e(() => {
    ((g = (e, t, n) => e + (t - e) * n),
      (_ = (e, t, n, r) => {
        let i =
          Math.imul(e | 0, 374761393) ^
          Math.imul(t | 0, 668265263) ^
          Math.imul(n | 0, 2147483647) ^
          Math.imul(r | 0, 1274126177);
        return ((i = Math.imul(i ^ (i >>> 13), 1103515245)), ((i ^ (i >>> 16)) >>> 0) / 4294967295);
      }),
      (v = (e, t, n, r = 0) => 1 - Math.abs(m(e, t, n, r))));
  }))();
}
function b(e, t, n, i) {
  let a = e.use({ surface: n === 1 ? `plastic` : `steel.painted`, tint: t, wear: 0.6 });
  if (n === 1)
    (a.box(0, 0, 0, 0.46, 0.06, 0.42, [`bottom`]),
      a.prism(s(0.44, 0.4, 0.05), 0.06, 1.02, { top: !1 }),
      a.prism(s(0.44, 0.4, 0.05), 1.02, 1.1, { taper: 0.12 }));
  else {
    let t = e.use({ surface: `iron.painted`, tint: r(40), wear: 0.7 });
    (t.box(0, 0, 0, 0.34, 0.03, 0.34, [`bottom`]),
      t.box(0, 0.03, 0, 0.1, 0.4, 0.1, [`bottom`, `top`]),
      a.box(0, 0.42, 0, 0.5, 0.64, 0.42),
      n === 2
        ? a.box(-0.12, 1.06, -0.02, 0.24, 0.18, 0.3, [`bottom`])
        : a.prism(s(0.5, 0.42, 0.03), 1.06, 1.1, { taper: 0.1 }));
  }
  let o = e.upTo(1);
  if (!o) return;
  let c = n === 1 ? 0.2 : 0.21,
    l = n === 1 ? 0.52 : 0.55,
    u = n === 1 ? 0.94 : 0.98;
  o.use({ surface: `glass.dark` }).box(0, l, c + 0.004, 0.35, u - l, 0.008, [`back`]);
  let d = o.upTo(0);
  if (!d) return;
  d.sign(0, (l + u) / 2, c + 0.0085, 0.29, u - l - 0.04, { art: `paper.front`, board: null });
  let f = d.use({
    surface: n === 1 ? `plastic` : `steel.painted`,
    tint: [t[0] * 0.8, t[1] * 0.8, t[2] * 0.8],
    wear: 0.6,
  });
  for (let e of [-1, 1]) f.box(e * 0.19, l - 0.02, c + 0.01, 0.03, u - l + 0.04, 0.02, [`back`]);
  (f.box(0, u, c + 0.01, 0.35, 0.02, 0.02, [`back`]),
    f.box(0, l - 0.02, c + 0.01, 0.35, 0.02, 0.02, [`back`]),
    d.use(`steel.brushed`).tube(
      [
        [-0.09, l - 0.06, c + 0.01],
        [-0.09, l - 0.06, c + 0.04],
        [0.09, l - 0.06, c + 0.04],
        [0.09, l - 0.06, c + 0.01],
      ],
      0.009,
      5,
    ),
    n === 2 &&
      (d.use(`steel.brushed`).box(-0.12, 1.12, 0.132, 0.14, 0.08, 0.008, [`back`]),
      d.use(T(20)).box(-0.12, 1.155, 0.138, 0.05, 0.008, 0.004, [`back`])));
  let p = [
    [214, 208, 190],
    [226, 190, 40],
    [60, 120, 160],
    [200, 60, 60],
    [236, 236, 236],
    [40, 40, 44],
  ];
  for (let e = 0; e < i; e++) {
    let t = (e % 3) - 1,
      r = d.use({ surface: `paint.matt`, tint: p[Math.floor(d.random() * p.length)], wear: 0.5 }),
      i = 0.05 + d.random() * 0.07,
      a = 0.04 + d.random() * 0.06,
      o = 0.5 + d.random() * 0.45,
      s = (d.random() - 0.5) * 0.22;
    t
      ? r
          .at(t * (n === 1 ? 0.2205 : 0.2505), o, s, (t * -Math.PI) / 2)
          .turn(0, 0, (d.random() - 0.5) * 0.5)
          .box(0, 0, 0, i, a, 0.0015, [`back`])
      : r
          .at(s, 0.1 + d.random() * 0.25 + (n === 1 ? 0 : 0.34), c + 0.001)
          .turn(0, 0, (d.random() - 0.5) * 0.4)
          .box(0, 0, 0, i, a, 0.0015, [`back`]);
  }
}
function x(e) {
  let t = e.use({ surface: `steel.painted`, tint: [52, 58, 52], wear: 0.4 });
  (t.box(0, 0.2, 0, 1.9, 1.06, 0.5), t.prism(s(1.98, 0.58, 0.05), 1.26, 1.3, { bottom: !0 }));
  for (let e of [-0.8, 0.8]) t.box(e, 0, 0, 0.12, 0.2, 0.4, [`bottom`, `top`]);
  let n = e.upTo(1);
  for (let e = 0; n && e < 8; e++) {
    let t = -0.7 + (e % 4) * 0.467,
      i = 0.27 + (e > 3 ? 0.5 : 0);
    n.use({ surface: `steel.painted`, tint: [70, 77, 70], wear: 0.4 }).box(
      t,
      i,
      0.252,
      0.42,
      0.44,
      0.02,
      [`back`],
    );
    let a = n.upTo(0);
    a &&
      (a.use(`glass.dark`).box(t, i + 0.1, 0.264, 0.33, 0.28, 0.006, [`back`]),
      a
        .use({
          surface: `paint.matt`,
          tint: [
            [206, 204, 196],
            [196, 70, 56],
            [80, 130, 170],
            [222, 196, 90],
            [210, 208, 200],
            [120, 160, 110],
            [60, 60, 66],
            [206, 200, 186],
          ][e],
          wear: 0.1,
        })
        .box(t, i + 0.12, 0.2685, 0.25, 0.24, 0.001, [`back`]),
      a
        .use({ surface: `paint.matt`, tint: e % 2 ? r(240) : r(40), wear: 0.1 })
        .box(t, i + 0.3, 0.2695, 0.21, 0.035, 0.001, [`back`]),
      a.use(`steel.brushed`).box(t, i + 0.04, 0.27, 0.14, 0.025, 0.03, [`back`]));
  }
}
function S(e) {
  let t = 0.28,
    n = 0.9;
  (e.use(`concrete`).box(0, 0, 0, 0.38, 0.06, 1, [`bottom`]),
    e
      .use({ surface: `steel.brushed`, wear: 0.3 })
      .prism(s(t, n, 0.06), 0.06, 2.9, { top: { surface: `steel.painted`, tint: r(60) } }));
  let i = e.upTo(1);
  if (!i) return;
  let a = [
    [
      [22, 60, 116],
      [240, 244, 250],
      [226, 232, 240],
    ],
    [
      [30, 34, 40],
      [250, 214, 90],
      [40, 40, 48],
    ],
  ];
  for (let n of [-1, 1]) {
    let o = i.at((n * t) / 2, 0, 0, (-n * Math.PI) / 2),
      [s, c, l] = a[n > 0 ? 0 : 1];
    (o.use({ surface: `glass.dark`, gloss: 0.2 }).box(0, 0.98, 0.002, 0.78, 1.5, 0.008, [`back`]),
      o.sign(0, 1.87, 0.008, 0.7, 1.02, {
        art: n > 0 ? `shelter.ad.c` : `shelter.ad.e`,
        board: null,
        lit: `box`,
      }));
    let u = o
      .pen(`glow`, { shadow: `none` })
      .tint(...s)
      .data(0.06, 0.16, 0, 0.4);
    (u.quad(
      u.vertex(-0.35, 1.03, 0.0085, 0, 0, 1, 0, 0),
      u.vertex(0.35, 1.03, 0.0085, 0, 0, 1, 1, 0),
      u.vertex(0.35, 1.34, 0.0085, 0, 0, 1, 1, 1),
      u.vertex(-0.35, 1.34, 0.0085, 0, 0, 1, 0, 1),
    ),
      e.lod > 0 ||
        (o.sign(0, 1.185, 0.009, 0.6, 0.2, {
          text:
            n > 0
              ? `FREE CALLS
AND A MAP`
              : `LOOK UP
NICE DAY`,
          letters: `grotesk`,
          ink: c,
          board: null,
        }),
        o
          .use({ surface: `steel.painted`, tint: r(34), wear: 0.2 })
          .box(0, 2.6, 0, 0.78, 0.18, 0.006, [`back`])));
  }
  let o = e.upTo(0)?.at(0, 0, n / 2);
  if (o) {
    (o.use({ surface: `steel.painted`, tint: r(30) }).box(0, 0.9, 0, 0.2, 0.56, 0.012, [`back`]),
      o.use(`glass.dark`).box(0, 1.18, 0.012, 0.15, 0.21, 0.004, [`back`]));
    for (let e = 0; e < 9; e++)
      o.use(`steel.brushed`).box(
        -0.04 + (e % 3) * 0.04,
        1 + Math.floor(e / 3) * 0.035,
        0.012,
        0.026,
        0.022,
        0.006,
        [`back`],
      );
    o.use({ surface: `paint.gloss`, tint: [190, 36, 30] }).box(0, 0.93, 0.012, 0.05, 0.035, 0.008, [
      `back`,
    ]);
  }
}
function C(e) {
  let t = 0.26,
    n = [
      [0.2, [206, 84, 26]],
      [0.62, [222, 218, 208]],
      [1.04, [206, 84, 26]],
      [1.46, [222, 218, 208]],
      [1.88, [206, 84, 26]],
      [2.3, [222, 218, 208]],
      [2.72, [206, 84, 26]],
      [3.14, [206, 84, 26]],
    ];
  (e
    .use({ surface: `steel.painted`, tint: [206, 84, 26], wear: 0.7 })
    .prism(s(0.86, 0.86, 0.08), 0, 0.1),
    e.use({ surface: `steel.painted`, tint: [206, 84, 26], wear: 0.7 }).lathe(
      0,
      0.1,
      0,
      [
        [0.4, 0],
        [0.38, 0.03],
        [t, 0.12],
      ],
      18,
    ));
  for (let r = 0; r + 1 < n.length; r++)
    e.use({ surface: `plastic`, tint: n[r][1], wear: 0.65 }).lathe(
      0,
      0,
      0,
      [
        [t, n[r][0]],
        [t, n[r + 1][0]],
      ],
      18,
    );
  (e.use({ surface: `plastic`, tint: [40, 36, 34] }).lathe(
    0,
    0,
    0,
    [
      [0.23500000000000001, 3.14],
      [0.23, 2.6],
      [0, 2.58],
    ],
    18,
  ),
    e.use({ surface: `plastic`, tint: [206, 84, 26], wear: 0.6 }).lathe(
      0,
      0,
      0,
      [
        [t, 3.1],
        [0.28, 3.11],
        [0.28, 3.15],
        [0.23500000000000001, 3.15],
      ],
      18,
    ));
  let r = e.upTo(0);
  if (r) {
    for (let e of [0.62, 1.46, 2.3])
      r.use(`steel.galvanised`).lathe(
        0,
        e - 0.015,
        0,
        [
          [t, 0],
          [0.268, 0.003],
          [0.268, 0.027],
          [t, 0.03],
        ],
        18,
      );
    for (let e = 0; e < 3; e++) {
      let n = (e / 3) * Math.PI * 2 + 0.5;
      (r.use({ surface: `steel.galvanised` }).tube(
        [
          [Math.sin(n) * t, 1.9, Math.cos(n) * t],
          [Math.sin(n) * 1.02, 0.03, Math.cos(n) * 1.02],
        ],
        0.006,
        4,
      ),
        r
          .use({ surface: `concrete` })
          .box(Math.sin(n) * 1.02, 0, Math.cos(n) * 1.02, 0.2, 0.12, 0.2, [`bottom`]));
    }
  }
}
function w(e, t) {
  let n = 3.9,
    i = 1.5,
    a = e.use({ surface: `steel.painted`, tint: [66, 70, 74], wear: 0.35 }),
    o = e.use({ surface: `steel.brushed`, wear: 0.3 });
  a.box(0, 0, 0, n, 0.14, i, [`bottom`]);
  for (let e of [-1.89, n / 2 - 0.06])
    for (let t of [-0.69, i / 2 - 0.06]) o.box(e, 0.14, t, 0.12, 2.36, 0.12, [`bottom`, `top`]);
  let c = e.use({ surface: `steel.painted`, tint: [84, 88, 92], wear: 0.4 });
  (c.prism(s(4.2, 2.5, 0.12, 0, 0.3), 2.5, 2.66, { bottom: !0, top: { surface: `roof.silver` } }),
    c.box(0, 2.66, -0.1, 3.6, 0.1, 1.1, [`bottom`]));
  let l = (e, t, n) => {
    (e
      .use({ surface: `steel.painted`, tint: r(44) })
      .box(0, 0.34, 0.01, t + 0.1, 2, 0.04, [`back`]),
      e.sign(0, 1.34, 0.032, Math.min(t, 1.26), Math.min(t, 1.26) / 0.686, {
        art: `shelter.ad.` + `abdf`[n % 4],
        board: null,
        lit: `box`,
      }));
  };
  if ((a.box(0, 0.14, -0.69, 3.66, 2.36, 0.05, [`bottom`, `top`]), e.lod < 2)) {
    (l(e.at(-0.92, 0, -0.715, Math.PI), 1.26, 0), l(e.at(0.92, 0, -0.715, Math.PI), 1.26, 1));
    for (let t of [-1, 1]) {
      let r = e.at(t * (n / 2 - 0.06), 0, 0, (-t * Math.PI) / 2);
      (r
        .use({ surface: `steel.painted`, tint: [66, 70, 74] })
        .box(0, 0.14, 0, 1.26, 2.36, 0.05, [`bottom`, `top`]),
        l(r.at(0, 0, 0.025), 1.05, t > 0 ? 2 : 3));
    }
  } else a.box(0, 0.14, 0, n, 2.36, i, [`bottom`, `top`]);
  let u = e.at(0, 0, i / 2 - 0.06);
  if (t) {
    let t = u.use({ surface: `steel.galvanised`, wear: 0.7 });
    if (e.lod) {
      t.box(0, 0.14, 0, 3.66, 2.36, 0.04);
      return;
    }
    for (let e = 0; e < 30; e++)
      t.box(0, 0.14 + e * 0.0787, e % 2 ? 0.012 : 0, 3.66, 0.0787, 0.03, [`back`, `bottom`]);
    return;
  }
  (u.use(`steel.galvanised`).box(0, 2.26, 0, 3.66, 0.24, 0.14, [`top`]),
    a.box(0, 0.14, i / 2 - 0.2, 3.66, 0.78, 0.26, [`bottom`]),
    o.box(0, 0.92, i / 2 - 0.1, 3.6999999999999997, 0.04, 0.5),
    e.use({ surface: `paint.matt`, tint: r(46) }).box(0, 0.96, -0.63, 3.6, 1.3, 0.04));
  let d = e.upTo(0);
  if (!d) {
    (e.use({ surface: `paint.matt`, tint: [132, 112, 96] }).box(0, 1, -0.2, 3.5, 1.1, 0.05),
      e
        .use({ surface: `paint.matt`, tint: [140, 122, 112] })
        .box(0, 0.2, i / 2 - 0.05, 3.4, 0.68, 0.05));
    return;
  }
  let f = [
      [206, 44, 40],
      [236, 196, 52],
      [40, 104, 176],
      [54, 140, 84],
      [240, 240, 236],
      [226, 120, 40],
      [120, 70, 150],
      [30, 32, 40],
      [238, 150, 170],
      [96, 180, 200],
      [180, 150, 110],
    ],
    p = () => f[Math.floor(d.random() * f.length)],
    m = d.pen(`solid`, { shadow: `none` }).surface(`paint.gloss`, 0.1),
    h = (e, t, n, r, i, a, o, s) => {
      let c = Math.hypot(r - n, i - a),
        l = (i - a) / c,
        u = (r - n) / c;
      (m.tint(o[0], o[1], o[2]).shade(s),
        m.quad(
          m.vertex(e, n, i, 0, l, u, 0, 0),
          m.vertex(t, n, i, 0, l, u, 0.2, 0),
          m.vertex(t, r, a, 0, l, u, 0.2, 0.2),
          m.vertex(e, r, a, 0, l, u, 0, 0.2),
        ));
    },
    g = (e, t, n, r, i, a, o) => {
      let s = p(),
        c = p(),
        l = (e) => i - a * e;
      (h(e, e + n, t, t + r, l(0), l(1), s, o),
        h(
          e + n * 0.12,
          e + n * 0.88,
          t + r * 0.76,
          t + r * 0.92,
          l(0.76) + 0.003,
          l(0.92) + 0.003,
          c,
          o,
        ),
        h(
          e + n * (0.15 + 0.2 * d.random()),
          e + n * 0.8,
          t + r * 0.1,
          t + r * 0.66,
          l(0.1) + 0.003,
          l(0.66) + 0.003,
          [200 + 40 * d.random(), 160 + 40 * d.random(), 130 + 40 * d.random()],
          o,
        ));
    };
  for (let e = 0; e < 2; e++)
    for (let t = -1.75; t < n / 2 - 0.4; t += 0.235)
      g(t, 0.2 + e * 0.35, 0.21, 0.29, 0.77 - e * 0.03, 0.05, 0.85);
  for (let e = 0; e < 4; e++)
    for (let t = -1.73; t < n / 2 - 0.4; t += 0.25)
      (Math.abs(t) > 0.5 || e > 2) &&
        g(t, 1 + e * 0.3, 0.21, 0.27, -0.45 - e * 0.03, 0.04, 0.5 + e * 0.05);
  for (let e = 0; e < 3; e++)
    for (let t = -1.7; t < n / 2 - 0.3; t += 0.09 + 0.05 * d.random()) {
      if (t > -0.3 && t < 0.35) continue;
      let n = p();
      d.use({ surface: `paint.gloss`, tint: n, wear: 0.1 }).box(
        t,
        0.96 + e * 0.035,
        0.81 - e * 0.12,
        0.075,
        0.05,
        0.1,
        [`bottom`, `back`],
      );
    }
  d.lamp(0, 2.44, 0.35, 0.05, [240, 244, 255], 0.5);
  let _ = d.pen(`glow`, { shadow: `none` }).tint(236, 242, 255).data(0.25, 0.7, 0, 0.1);
  _.quad(
    _.vertex(-1.4, 2.48, 0.12, 0, -1, 0, 0, 0),
    _.vertex(1.4, 2.48, 0.12, 0, -1, 0, 1, 0),
    _.vertex(1.4, 2.48, 0.22, 0, -1, 0, 1, 1),
    _.vertex(-1.4, 2.48, 0.22, 0, -1, 0, 0, 1),
  );
}
var T, E, D;
function ee() {
  return (ee = e(() => {
    (a(),
      (T = (e) => ({ surface: `paint.matt`, tint: r(e) })),
      (E = [16, 42, 120]),
      (D = {
        newsRed: { to: E, build: (e) => b(e, [168, 34, 30], 1, 4) },
        newsBlue: { to: E, build: (e) => b(e, [30, 66, 132], 2, 5) },
        newsYellow: { to: E, build: (e) => b(e, [214, 170, 34], 1, 3) },
        newsGreen: { to: E, build: (e) => b(e, [34, 88, 58], 0, 4) },
        newsWhite: { to: E, build: (e) => b(e, [206, 206, 200], 2, 6) },
        newsBlack: { to: E, build: (e) => b(e, [40, 42, 46], 0, 5) },
        newsRack: { to: [18, 50, 160], build: x },
        pillar: { to: [22, 70, 330], build: S },
        chimney: { to: [24, 80, 380], build: C },
        newsstand: { to: [26, 80, 330], build: (e) => w(e, !1) },
        newsstandShut: { to: [26, 80, 330], build: (e) => w(e, !0) },
      }));
  }))();
}
function te(e, t) {
  let n = e.at(t.x ?? 0, t.y ?? 0, t.z ?? 0, t.turn ?? 0),
    { wide: r, deep: i, high: a, seed: o, lean: s = 0, clear: c } = t,
    l = 9 + (o % 4);
  p(n, {
    surface: c ? `bag.clear` : `bag.black`,
    wear: 0.15,
    gloss: c ? 0.1 : 0,
    round: [28, 17, 8],
    rows: [16, 10, 6],
    shadow: `all`,
    seed: (o % 17) / 17,
    at(e, t) {
      let n = Math.sin(e),
        c = Math.cos(e),
        u = h(ne, t),
        d = h(N, t),
        f = (t < 0.8) * 0.13 * m(n * 1.5 + 7, d * 2.6, c * 1.5, o) * (t > 0.06 ? 1 : 0.4),
        p = Math.max(0, (t - 0.35) / 0.5),
        g =
          Math.min(1, p) *
            (0.035 + 0.05 * (t < 0.84 ? p : 0.4)) *
            Math.sin(e * l + 2.4 * m(n * 2, t * 3, c * 2, o + 5)) +
          0.026 * (v(n * 3.4, d * 5, c * 3.4, o + 9) - 0.6),
        _ = u * (1 + f) + g,
        y = a * (d + (t > 0.1 && t < 0.8 ? 0.05 * m(n * 1.2, 3, c * 1.2, o + 2) : 0)),
        b = s * d * d * a;
      return [n * _ * r * 0.5 + b, Math.max(0, y), c * _ * i * 0.5];
    },
    shade: (e, t, n) => Math.min(1, 0.34 + n[1] * 2) * (t > 0.8 && t < 0.93 ? 0.62 : 1),
    colour: c
      ? (e, t, n) => {
          let r = Math.floor((m(n[0] * 9, n[1] * 9, n[2] * 9, o) * 0.5 + 0.5) * P.length * 0.999),
            i = P[Math.max(0, r)],
            a = t > 0.72 ? 0.8 : 0.42;
          return [i[0] * (1 - a) + 206 * a, i[1] * (1 - a) + 212 * a, i[2] * (1 - a) + 216 * a];
        }
      : void 0,
  });
}
function O(e, t, n, r, i, a, o, s = 0, c = {}) {
  let l = e
    .at(t, n, r, s)
    .use({ surface: `cardboard`, tint: c.tint ?? [255, 250, 242], wear: 0.3 });
  l.box(0, 0, 0, i, a, o, c.open ? [`top`, `bottom`] : [`bottom`]);
  let u = l.upTo(0);
  if (u) {
    if (c.open) {
      for (let e of [-1, 1])
        (u
          .at((e * i) / 2, a, 0)
          .turn(0, 0, -e * 0.9)
          .box(0, 0, 0, 0.006, o * 0.46, o * 0.96),
          u
            .at(0, a, (e * o) / 2)
            .turn(0, -e * 1.1)
            .box(0, 0, 0, i * 0.96, o * 0.4, 0.006));
      u.use({ tint: [120, 104, 84] }).box(0, a * 0.5, 0, i - 0.01, 0.01, o - 0.01);
    } else {
      if (c.tape !== !1) {
        let e = u.use({ surface: `plastic`, tint: [196, 164, 118], wear: 0.2 });
        (e.box(0, a + 0.0015, 0, i * 1.002, 0.001, 0.05, [`bottom`]),
          e.box(i / 2 + 0.001, a * 0.72, 0, 0.001, a * 0.28, 0.05),
          e.box(-i / 2 - 0.001, a * 0.72, 0, 0.001, a * 0.28, 0.05));
      }
      c.mark &&
        u
          .use({ surface: `paint.matt`, tint: c.mark, wear: 0.3 })
          .box(i * 0.12, a * 0.3, o / 2 + 0.001, i * 0.5, a * 0.32, 0.001);
    }
  }
}
function k(e, t, n, r) {
  let i = 0;
  for (let a = 0; a < t; a++) {
    let t = 0.008 + 0.012 * e.random(),
      a = 0.82 + 0.2 * e.random();
    (e
      .at((e.random() - 0.5) * 0.07, i, (e.random() - 0.5) * 0.07, (e.random() - 0.5) * 0.14)
      .use({ surface: `cardboard`, tint: [255 * a, 248 * a, 238 * a], wear: 0.35 })
      .box(0, 0, 0, n * (0.72 + 0.28 * e.random()), t, r * (0.74 + 0.26 * e.random())),
      (i += t + 0.003));
  }
  let a = e.upTo(0)?.use({ surface: `plastic`, tint: [232, 230, 220] });
  (a?.box(n * 0.18, 0.001, 0, 0.008, i + 0.006, r * 1.03),
    a?.box(0, 0.001, r * 0.1, n * 1.03, i + 0.006, 0.008));
}
function A(e, t, n, r, i, a) {
  let o = e.at(t, n, r, i).use({ surface: `plastic`, tint: a, wear: 0.5 }),
    s = 0.33;
  if (e.lod > 0) {
    o.box(0, 0, 0, s, 0.28, s, [`bottom`]);
    return;
  }
  let c = [a[0] * 0.34, a[1] * 0.34, a[2] * 0.34];
  o.use({ tint: c }).box(
    0,
    0.01,
    0,
    0.30000000000000004,
    0.22000000000000003,
    0.30000000000000004,
    [`bottom`],
  );
  for (let e of [0, 0.115, 0.23500000000000004]) o.box(0, e, 0, s, e ? 0.045 : 0.03, s, [`bottom`]);
  for (let e = 0; e < 4; e++) {
    let t = o.at(0, 0, 0, (e * Math.PI) / 2);
    for (let e of [-1, -0.35, 0.35, 1])
      t.box(e * (s / 2 - 0.018), 0.02, s / 2 - 0.009, 0.034, 0.25, 0.017, [
        `bottom`,
        `top`,
        `back`,
      ]);
  }
}
function j(e, t, n) {
  let r = 0.56,
    a = 0.62,
    o = 0.92,
    c = e.use({ surface: `plastic`, tint: t, wear: 0.55 });
  c.prism(s(r * 0.84, a * 0.78, 0.06, 0, 0.02), 0.09, 0.1, { bottom: !0, top: !1 });
  let l = s(r * 0.84, a * 0.78, 0.06, 0, 0.02),
    u = s(r, a, 0.06),
    d = c
      .pen(`solid`)
      .surface(`plastic`, 0.5)
      .tint(...t),
    f = 0;
  for (let e = 0; e < l.length; e++) {
    let t = (e + 1) % l.length,
      n = l[e],
      r = l[t],
      i = u[t],
      a = u[e],
      s = Math.hypot(r[0] - n[0], r[1] - n[1]) || 1,
      c = -(r[1] - n[1]) / s,
      p = (r[0] - n[0]) / s;
    d.shade(0.6);
    let m = d.vertex(n[0], 0.1, n[1], c, -0.1, p, f, 0.1),
      h = d.vertex(r[0], 0.1, r[1], c, -0.1, p, f + s, 0.1);
    (d.shade(1),
      d.quad(
        m,
        h,
        d.vertex(i[0], o, i[1], c, -0.1, p, f + s, o),
        d.vertex(a[0], o, a[1], c, -0.1, p, f, o),
      ),
      (f += s));
  }
  (c.prism(s(0.6100000000000001, 0.67, 0.07), 0.87, o, { bottom: !0, top: { surface: `rubber` } }),
    c
      .at(0, o, -0.62 / 2)
      .turn(0, n ? 0.42 : 0)
      .prism(s(0.5900000000000001, 0.66, 0.07, 0, a / 2), 0, 0.05, { taper: 0.08, bottom: n }),
    c.at(0, 0.9, -0.62 / 2 - 0.07).box(0, 0, 0, r * 0.7, 0.03, 0.03));
  for (let t of [-1, 1])
    (c.box(t * r * 0.33, 0.88, -0.62 / 2 - 0.03, 0.04, 0.05, 0.1),
      e.lod < 2 && i(e, t * r * 0.43, 0.1, -0.22, 0.1, 0.05, { rim: [60, 62, 64] }));
  n && te(e, { wide: 0.5, deep: 0.52, high: 0.36, seed: 4, y: 0.8, z: 0.03 });
}
function M(e, t, n, r, i = 0) {
  let a = e.at(t, n, r, i).use({ surface: `wood.weathered`, wear: 0.5, tint: [236, 224, 204] });
  if (e.lod > 0) a.box(0, 0, 0, 1.2, 0.14, 1);
  else {
    for (let e of [-0.44, 0, 0.44]) a.box(0, 0.02, e, 1.2, 0.09, 0.09);
    for (let e = 0; e < 7; e++) a.box(-0.55 + e * 0.1833, 0.11, 0, 0.1, 0.02, 1);
    for (let e of [-0.55, 0, 0.55]) a.box(e, 0, 0, 0.1, 0.02, 1);
  }
}
var ne, N, P, F, I;
function L() {
  return (L = e(() => {
    (y(),
      a(),
      (ne = [
        [0, 0.74],
        [0.05, 0.95],
        [0.2, 1.04],
        [0.42, 1],
        [0.62, 0.84],
        [0.76, 0.52],
        [0.85, 0.19],
        [0.89, 0.12],
        [0.94, 0.2],
        [1, 0.3],
      ]),
      (N = [
        [0, 0],
        [0.05, 0.015],
        [0.2, 0.2],
        [0.42, 0.5],
        [0.62, 0.74],
        [0.76, 0.86],
        [0.85, 0.93],
        [0.89, 0.96],
        [0.94, 1.02],
        [1, 1.1],
      ]),
      (P = [
        [226, 226, 222],
        [188, 160, 122],
        [206, 214, 222],
        [120, 150, 186],
        [210, 206, 196],
        [168, 186, 168],
        [236, 236, 232],
        [176, 60, 52],
      ]),
      (F = (e) => ({ build: (t) => te(t, e), to: [13, 34, 130] })),
      (I = {
        bagA: F({ wide: 0.66, deep: 0.6, high: 0.62, seed: 11, lean: 0.08 }),
        bagB: F({ wide: 0.74, deep: 0.62, high: 0.5, seed: 23, lean: -0.14 }),
        bagC: F({ wide: 0.56, deep: 0.54, high: 0.68, seed: 37, lean: 0.04 }),
        bagD: F({ wide: 0.7, deep: 0.66, high: 0.56, seed: 52, lean: 0.2 }),
        bagClearA: F({ wide: 0.7, deep: 0.62, high: 0.6, seed: 64, clear: !0, lean: -0.06 }),
        bagClearB: F({ wide: 0.6, deep: 0.62, high: 0.66, seed: 78, clear: !0, lean: 0.1 }),
        cartons: {
          to: [14, 36, 110],
          build(e) {
            (O(e, -0.26, 0, 0.02, 0.52, 0.36, 0.42, 0.12, { mark: [150, 44, 36] }),
              O(e, 0.3, 0, -0.06, 0.44, 0.3, 0.5, -0.2, { tint: [236, 226, 214] }),
              O(e, -0.16, 0.36, 0, 0.42, 0.28, 0.36, 0.5),
              O(e, 0.34, 0.3, -0.06, 0.34, 0.22, 0.34, 0.1, { open: !0 }));
          },
        },
        cartonOpen: {
          to: [14, 36, 90],
          build: (e) => O(e, 0, 0, 0, 0.5, 0.34, 0.4, 0, { open: !0 }),
        },
        flats: { to: [14, 36, 100], build: (e) => k(e, 13, 1.05, 0.72) },
        flatsUp: {
          to: [14, 36, 100],
          build: (e) =>
            k(
              e
                .turn(0, 0, 0)
                .at(0, 0, 0.2)
                .turn(0, -Math.PI / 2 + 0.24)
                .at(0, 0, -0.36),
              9,
              1.1,
              0.78,
            ),
        },
        crates: {
          to: [13, 40, 110],
          build(e) {
            (A(e, 0, 0, 0, 0.05, [40, 74, 142]),
              A(e, 0.01, 0.28, 0, -0.12, [150, 34, 34]),
              A(e, 0, 0.56, 0.01, 0.1, r(56)),
              A(e, 0.4, 0, 0.05, 0.3, [40, 74, 142]));
          },
        },
        crateStack: {
          to: [13, 40, 110],
          build(e) {
            for (let t = 0; t < 5; t++)
              A(
                e,
                (t % 2) * 0.01,
                0.28 * t,
                0,
                0.06 * ((t * 7) % 3) - 0.06,
                t % 2 ? r(48) : [52, 92, 60],
              );
            for (let t = 0; t < 3; t++) A(e, -0.37, 0.28 * t, 0.02, 0.05 * t, [34, 66, 130]);
          },
        },
        binGrey: { to: [16, 40, 130], build: (e) => j(e, [74, 78, 80], !1) },
        binBrown: { to: [16, 40, 130], build: (e) => j(e, [92, 62, 42], !1) },
        binFull: { to: [16, 40, 130], build: (e) => j(e, [58, 62, 64], !0) },
        pallets: {
          to: [13, 40, 120],
          build(e) {
            (M(e, 0, 0, 0), M(e, 0.03, 0.14, 0.02, 0.03), M(e, -0.02, 0.28, 0, -0.04));
          },
        },
        delivery: {
          to: [13, 40, 120],
          build(e) {
            M(e, 0, 0, 0);
            for (let t = 0; t < 3; t++)
              for (let n = 0; n < 2; n++)
                for (let r = 0; r < 3; r++)
                  (r < 2 || (t + n) % 2 == 0) &&
                    O(
                      e,
                      -0.4 + t * 0.4,
                      0.14 + r * 0.3,
                      -0.25 + n * 0.49,
                      0.385,
                      0.29,
                      0.47,
                      (e.random() - 0.5) * 0.06,
                      {
                        tape: r > 0,
                        mark: (t + n + r) % 3 ? void 0 : [40, 90, 140],
                        tint: [255, 246 - (t % 2) * 8, 232],
                      },
                    );
          },
        },
      }));
  }))();
}
function R(e, t, n, r, i, a, o, s, c) {
  let l = e.pen(`glow`, { shadow: `none` }).tint(o[0], o[1], o[2]).data(s, c, 0, 0.3);
  l.quad(
    l.vertex(t, r, i, 0, -1, 0, 0, 0),
    l.vertex(n, r, i, 0, -1, 0, 1, 0),
    l.vertex(n, r, a, 0, -1, 0, 1, 1),
    l.vertex(t, r, a, 0, -1, 0, 0, 1),
  );
}
function z(e, t, n, r, i, a, o, s) {
  e.use({ surface: `paint.gloss`, tint: s, wear: 0.3 }).box(
    (t + n) / 2,
    r,
    0,
    n - t,
    i - r,
    0.008,
    [`back`],
  );
  let c = e.upTo(0),
    l = (n - t) / a,
    u = (i - r) / o;
  if (!c) return;
  let d = [
      [226, 182, 84],
      [232, 218, 186],
      [204, 146, 72],
    ],
    f = [
      [122, 68, 38],
      [154, 86, 44],
      [182, 108, 58],
      [100, 54, 34],
    ],
    p = [
      [88, 128, 56],
      [188, 54, 42],
      [232, 230, 216],
      [120, 150, 70],
    ],
    m = c.pen(`solid`, { shadow: `none` }).surface(`paint.gloss`, 0.15),
    h = (e, t, n, r, i, a, o = 0) => {
      let s = 0.86 + 0.24 * c.random();
      m.tint(i[0] * s, i[1] * s, i[2] * s);
      let l = Array.from({ length: a }, (i, s) => {
        let l = o + (s / a) * Math.PI * 2,
          u = n * (a < 9 ? 0.75 + 0.4 * c.random() : 1);
        return m.vertex(
          e + Math.cos(l) * u,
          t + Math.sin(l) * u * 0.8,
          r,
          0,
          0,
          1,
          Math.cos(l) * u,
          Math.sin(l) * u,
        );
      });
      for (let e = 1; e + 1 < a; e++) m.triangle(l[0], l[e], l[e + 1]);
    };
  for (let e = 0; e < a; e++)
    for (let n = 0; n < o; n++) {
      let i = t + (e + 0.5) * l,
        a = r + (n + 0.54) * u,
        o = (e) => e[Math.floor(c.random() * e.length)],
        s = Math.min(l, u * 1.1) * 0.42,
        m = c.random() * 6,
        g = o(d),
        _ = o(f);
      (c
        .use({
          surface: `paint.gloss`,
          tint: [
            [38, 33, 30],
            [104, 34, 28],
            [54, 44, 34],
          ][(e + n) % 3],
          wear: 0.25,
        })
        .box(i, a - u * 0.5, 0.008, l * 0.95, u * 0.92, 0.002, [`back`]),
        h(i, a, s, 0.0108, [196, 196, 192], 16),
        h(i, a, s * 0.93, 0.0114, [226, 226, 222], 16),
        h(i, a, s * 0.7, 0.012, [206, 204, 198], 16));
      for (let e = 0; e < 26; e++) {
        let t = m + c.random() * 6.283,
          n = s * 0.74 * Math.sqrt(c.random()),
          r = Math.sin(t - m),
          l = 0.0126 + e * 12e-5;
        h(
          i + Math.cos(t) * n,
          a + Math.sin(t) * n * 0.8,
          s * (r > 0.75 ? 0.13 : 0.19),
          l,
          r > 0.72 ? o(p) : r > 0 ? _ : g,
          6,
          t,
        );
      }
      c.use({ surface: `paint.gloss`, tint: [236, 190, 60], wear: 0.2 }).box(
        i,
        a - u * 0.46,
        0.0105,
        l * 0.62,
        u * 0.075,
        0.001,
        [`back`],
      );
    }
}
function B(e, t, n, r) {
  let i = e.upTo(0);
  i &&
    [
      [206, 40, 30],
      [236, 194, 44],
      [232, 232, 226],
      [60, 120, 50],
    ].forEach((e, a) =>
      i.use({ surface: `plastic`, tint: e, wear: 0.2 }).lathe(
        t + a * 0.085,
        n,
        r + (a % 2) * 0.03,
        [
          [0.03, 0],
          [0.03, 0.14],
          [0.012, 0.17],
          [0.005, 0.21],
        ],
        7,
      ),
    );
}
function re(e, t, n, r, i, a = 2) {
  let o = e.upTo(0),
    s = [
      [196, 30, 34],
      [220, 220, 224],
      [28, 80, 160],
      [36, 130, 70],
      [238, 150, 40],
      [110, 190, 220],
    ];
  if (o)
    for (let e = 0; e < a; e++)
      for (let a = 0, c = t; c < n; c += 0.078, a++)
        o.use({
          surface: `paint.gloss`,
          tint: s[Math.floor(a / 3 + e) % s.length],
          wear: 0.1,
        }).lathe(
          c,
          r,
          i - e * 0.085,
          [
            [0.031, 0],
            [0.033, 0.01],
            [0.033, 0.1],
            [0.027, 0.118],
            [0, 0.116],
          ],
          7,
        );
}
function V(e, t, n, r) {
  e.use({ surface: `steel.painted`, tint: [206, 206, 200], wear: 0.6 }).lathe(
    t,
    n,
    r,
    [
      [0.12, 0],
      [0.15, 0.06],
      [0.15, 0.3],
      [0.09, 0.38],
      [0.06, 0.38],
      [0.06, 0.44],
      [0, 0.44],
    ],
    10,
  );
}
function H(e, n, a) {
  let o = 2.7,
    c = e.use(G);
  (c.box(0, 0.42, 0, o, 0.64, 1.4),
    e.use({ surface: `iron.worn` }).box(0, 0.34, 0, 2.4000000000000004, 0.08, 0.9999999999999999),
    c.box(0, 1.06, -0.7 + 0.03, o, 1.2199999999999998, 0.05));
  for (let e of [-1, 1])
    (c.box((e * o) / 2 - e * 0.025, 1.06, -0.3, 0.05, 1.2199999999999998, 0.7999999999999999),
      c.box((e * o) / 2 - e * 0.04, 1.06, 0.6599999999999999, 0.08, 1.2199999999999998, 0.08));
  (c.prism(s(2.8200000000000003, 1.52, 0.1), 2.28, 2.3699999999999997, { bottom: !0 }),
    e.use({ surface: `steel.brushed`, wear: 0.7 }).lathe(
      -0.7,
      2.3699999999999997,
      -0.2,
      [
        [0.14, 0],
        [0.14, 0.22],
        [0.24, 0.24],
        [0.24, 0.32],
        [0, 0.36],
      ],
      10,
    ));
  for (let t of [-1, 1])
    for (let n of [-0.44, 0.1])
      i(e, n, 0.22, t * 0.5599999999999999, 0.22, 0.15, { side: !0, rim: [120, 122, 124] });
  (e
    .use({ surface: `steel.painted`, tint: r(46), wear: 0.7 })
    .box(1.6500000000000001, 0.36, 0, 0.62, 0.06, 0.08),
    V(e, 1.57, 0.42, 0.16),
    V(e, 1.57, 0.42, -0.18));
  let l = e.at(0, 0, 0.7);
  (c.box(0, 1.05, 0.82, 2.6, 0.03, 0.3),
    l
      .use({ surface: `paint.gloss`, tint: n, wear: 0.3 })
      .box(0, 1.9399999999999997, 0, o, 0.34, 0.05));
  let u = e.use({ surface: `canvas`, tint: a, wear: 0.3 });
  for (let t = 0; t < 10; t++) {
    let r = -2.7 / 2 + (t * o) / 10,
      i = r + o / 10,
      s = t % 2 ? u : e.use({ surface: `canvas`, tint: n, wear: 0.3 });
    (s.face([
      [r, 1.8599999999999999, 1.44],
      [i, 1.8599999999999999, 1.44],
      [i, 2.3, 0.75],
      [r, 2.3, 0.75],
    ]),
      s.face([
        [r, 1.7199999999999998, 1.44],
        [i, 1.7199999999999998, 1.44],
        [i, 1.8599999999999999, 1.44],
        [r, 1.8599999999999999, 1.44],
      ]));
    let c = s
      .pen(`solid`, { shadow: `none` })
      .surface(`canvas`, 0.3)
      .tint(...(t % 2 ? a : n))
      .shade(0.5);
    c.quad(
      c.vertex(i, 1.8539999999999999, 1.44, 0, -1, 0, 0, 0),
      c.vertex(r, 1.8539999999999999, 1.44, 0, -1, 0, 1, 0),
      c.vertex(r, 2.2939999999999996, 0.75, 0, -1, 0, 1, 1),
      c.vertex(i, 2.2939999999999996, 0.75, 0, -1, 0, 0, 1),
    );
  }
  if (e.lod < 2) {
    z(l.at(0, 0, 0.002), -1.29, o / 2 - 0.06, 0.47, 1.03, 6, 1, q);
    let t = e.at(0, 0, -0.7, Math.PI),
      i = t.upTo(0);
    if (
      (t
        .use({ surface: `paint.gloss`, tint: n, wear: 0.4 })
        .box(0, 1.98, 0, o, 0.24, 0.012, [`back`]),
      t
        .use({ surface: `paint.gloss`, tint: a, wear: 0.4 })
        .box(0, 1.94, 0, o, 0.04, 0.014, [`back`]),
      t.sign(0, 2.1, 0.013, o * 0.8, 0.17, {
        text: `CHICKEN  LAMB  FALAFEL`,
        letters: `slab`,
        ink: n === K ? [250, 214, 60] : [240, 236, 222],
        board: null,
      }),
      i)
    ) {
      for (let e = 0; e <= 4; e++)
        i.use({ surface: `steel.brushed`, wear: 0.6 }).box(
          -1.33 + (e * 2.66) / 4,
          0.42,
          0,
          0.03,
          1.52,
          0.008,
          [`back`],
        );
      (z(i.at(-0.66, 0, 0.004), -0.62, 0.62, 1.16, 1.84, 3, 1, q),
        i.use({ surface: `steel.painted`, tint: r(70) }).louvres(0.35, 1.1, 0.55, 0.9, 0.004),
        i.use(`rubber`).box(0, 0.4, 0, 2.72, 0.05, 0.03, [`back`]));
      for (let e of [-1, 1])
        i.use({ surface: `plastic`, tint: [190, 30, 24], gloss: 0.3 }).box(
          e * (o / 2 - 0.1),
          0.47,
          0.004,
          0.1,
          0.06,
          0.02,
          [`back`],
        );
    }
    for (let t of [-1, 1]) {
      let n = e.at((t * o) / 2, 0, 0, (-t * Math.PI) / 2);
      (n.sign(t * 0.1, 1.76, 0.004, 0.62, 0.34, { art: `w.halal`, ink: J, board: null }),
        n.sign(t * 0.1, 1.42, 0.004, 1.1, 0.2, {
          text: `GYRO & RICE`,
          letters: `slab`,
          ink: K,
          board: null,
        }));
    }
  }
  let d = e.upTo(0);
  if (d) {
    (l.sign(-1, 2.11, 0.053, 0.5, 0.26, {
      art: `w.halal`,
      board: null,
      ink: n === K ? [250, 214, 60] : [200, 30, 26],
    }),
      l.sign(0.26, 2.11, 0.052, o * 0.7, 0.26, {
        text: `HALAL FOOD`,
        letters: `slab`,
        ink: n === K ? [250, 214, 60] : [200, 30, 26],
        board: null,
      }),
      d.use({ surface: `steel.brushed`, wear: 0.7 }).box(-0.5, 1.06, -0.2, 1.2, 0.1, 0.6),
      d.use({ surface: `iron.worn` }).box(-0.5, 1.16, -0.2, 1.1, 0.02, 0.5),
      t(
        d,
        -0.95,
        -0.5,
        -0.35,
        0,
        () => 1.18,
        0.05,
        [
          [150, 84, 40],
          [176, 104, 52],
        ],
        `paint.matt`,
      ),
      t(
        d,
        -0.4,
        0,
        -0.35,
        0,
        () => 1.18,
        0.045,
        [
          [230, 180, 70],
          [238, 200, 96],
        ],
        `paint.matt`,
      ),
      d
        .use({ surface: `steel.brushed`, wear: 0.8 })
        .box(-0.5, 1.86, -0.34, 1.4, 0.3, 0.6, [`top`]));
    for (let e = 0; e < 4; e++)
      (d.use(G).box(0.45 + (e % 2) * 0.32, 1.07, -0.2 + Math.floor(e / 2) * 0.3, 0.3, 0.06, 0.27),
        t(
          d,
          0.32 + (e % 2) * 0.32,
          0.58 + (e % 2) * 0.32,
          -0.31 + Math.floor(e / 2) * 0.3,
          -0.09 + Math.floor(e / 2) * 0.3,
          () => 1.12,
          0.05,
          [
            [
              [96, 150, 60],
              [206, 60, 44],
              [236, 232, 214],
              [214, 180, 120],
            ][e],
          ],
          `paint.matt`,
        ));
    (B(e, 0.3, 1.08, 0.86),
      re(e, -1.2, -0.2, 1.08, 0.8999999999999999),
      d
        .use({ surface: `paint.gloss`, tint: [236, 236, 232] })
        .box(0.95, 1.08, 0.84, 0.16, 0.13, 0.12),
      d.use({ surface: `paint.matt`, tint: [222, 196, 150] }).lathe(
        1.16,
        1.08,
        0.82,
        [
          [0.035, 0],
          [0.045, 0.2],
          [0, 0.2],
        ],
        8,
      ),
      R(d, -1.1, 1.1, 2.275, 0.1, 0.2, [255, 236, 206], 0.3, 0.9));
    for (let e = 0; e < 9; e++)
      d.lamp(
        -2.7 / 2 + 0.15 + e * 0.3,
        1.6799999999999997,
        1.42,
        0.03,
        [
          [255, 70, 50],
          [255, 210, 80],
          [90, 230, 120],
        ][e % 3],
        0.5,
      );
  }
}
function U(e, r, a) {
  let o = a ? 1.25 : 1.75,
    c = e.use(G);
  (c.prism(s(o, 0.78, 0.05), 0.34, 0.94), c.box(0, 0.94, 0, o + 0.06, 0.03, 0.8400000000000001));
  for (let t of [-1, 1]) i(e, o * 0.2, 0.3, t * 0.45, 0.3, 0.07, { side: !0 });
  (i(e, -o * 0.38, 0.12, 0, 0.12, 0.06, { side: !0 }),
    e.use(`steel.galvanised`).box(-o * 0.38, 0.2, 0, 0.05, 0.15, 0.05),
    c.tube(
      [
        [o / 2, 0.8, -0.26],
        [o / 2 + 0.22, 0.86, -0.26],
        [o / 2 + 0.22, 0.86, 0.26],
        [o / 2, 0.8, 0.26],
      ],
      0.018,
      6,
    ),
    n(e, -o * 0.22, -0.1, 1.15, 2.5, r));
  let l = e.at(0, 0, 0.39);
  e.lod < 2 &&
    z(
      l.at(0, 0, 0.002),
      -o / 2 + 0.08,
      o / 2 - 0.08,
      0.42,
      0.88,
      a ? 3 : 5,
      1,
      a ? [40, 70, 140] : q,
    );
  let u = e.upTo(0);
  if (!u) return;
  if (a) {
    (u.use(`copper.brown`).lathe(
      0.22,
      0.97,
      0,
      [
        [0.1, 0],
        [0.2, 0.06],
        [0.24, 0.14],
        [0.23, 0.14],
        [0.18, 0.07],
        [0, 0.06],
      ],
      14,
    ),
      t(
        u,
        0.08,
        0.36,
        -0.14,
        0.14,
        () => 1.05,
        0.035,
        [
          [150, 88, 40],
          [120, 66, 30],
          [176, 112, 58],
        ],
        `paint.matt`,
      ));
    let e = u.use({ surface: `paint.gloss`, tint: [240, 236, 226] });
    for (let t = 0; t < 12; t++)
      e.at(-0.5 + (t % 6) * 0.09, 0.97, 0.06 + Math.floor(t / 6) * 0.12).lathe(
        0,
        0,
        0,
        [
          [0.02, 0],
          [0.038, 0.14],
          [0, 0.13],
        ],
        6,
      );
    u.use({ surface: `glass.dark` }).box(-0.28, 0.97, -0.2, 0.5, 0.26, 0.16);
    return;
  }
  for (let e of [-0.02, 0.32])
    (c.box(e, 0.97, -0.06, 0.31, 0.03, 0.42),
      c.tube(
        [
          [e - 0.07, 1, 0],
          [e - 0.07, 1.04, 0],
          [e + 0.07, 1.04, 0],
          [e + 0.07, 1, 0],
        ],
        0.008,
        5,
      ));
  let d = u.use(G);
  for (let [e, t] of [
    [0.54, -0.2],
    [0.8, -0.2],
    [0.54, 0.12],
    [0.8, 0.12],
  ])
    d.tube(
      [
        [e, 0.97, t],
        [e, 1.52, t],
      ],
      0.008,
      4,
    );
  for (let e = 0; e < 3; e++) {
    d.box(0.67, 1.1 + e * 0.18, -0.04, 0.3, 0.008, 0.36);
    for (let t = 0; t < 5; t++)
      u.use({ surface: `paint.gloss`, tint: [150, 84, 38], wear: 0.2 })
        .at(0.67 + (t % 2 ? 0.06 : -0.06), 1.115 + e * 0.18, -0.16 + t * 0.065)
        .turn(0, 0.3)
        .tube(
          [
            [-0.05, 0, 0],
            [-0.035, 0.05, 0],
            [0.035, 0.05, 0],
            [0.05, 0, 0],
            [0, 0.02, 0],
            [-0.05, 0, 0],
          ],
          0.012,
          5,
        );
  }
  (re(e, -0.82, -0.34, 0.97, 0.3, 3),
    B(e, -0.24, 0.97, 0.28),
    u
      .use({ surface: `steel.painted`, tint: [150, 34, 30], wear: 0.5 })
      .box(-o / 2 - 0.24, 0, -0.05, 0.4, 0.42, 0.5),
    u
      .use({ surface: `plastic`, tint: [232, 232, 230] })
      .box(-o / 2 - 0.24, 0.42, -0.05, 0.42, 0.05, 0.52),
    V(e, o / 2 + 0.1, 0.36, -0.05));
}
function ie(e) {
  let n = 2.3,
    r = 1.35,
    a = e.use(G),
    o = r / 2;
  (a.box(0, 0.4, 0, n, 0.64, r),
    a.prism(s(2.4, 1.4500000000000002, 0.08), 2.1, 2.2, { bottom: !0 }));
  for (let e of [-1.115, n / 2 - 0.035])
    for (let t of [-1, 1])
      a.box(e, 1.04, t * 0.64, 0.07, 1.0600000000000003, 0.07, [`bottom`, `top`]);
  a.box(-0.1, 1.04, 0.645, 0.05, 1.0600000000000003, 0.05, [`bottom`, `top`]);
  for (let t of [-1, 1])
    i(e, 0.15, 0.24, t * 0.555, 0.24, 0.15, { side: !0, rim: [120, 122, 124] });
  (a.box(0.55, 1.03, 0.805, 1.1, 0.03, 0.28),
    e
      .use({ surface: `steel.painted`, tint: [70, 44, 30], wear: 0.3 })
      .box(0, 1.86, o, n, 0.24, 0.04),
    e
      .use({ surface: `paint.gloss`, tint: [70, 44, 30], wear: 0.3 })
      .box(0, 0.46, o, 2.0999999999999996, 0.34, 0.01, [`back`]),
    e.use(G).box(0, 1.04, -0.655, n, 1.0600000000000003, 0.04));
  let c = e.upTo(0);
  if (!c) {
    e.use({ surface: `paint.matt`, tint: [150, 120, 86] }).box(
      0,
      1.06,
      0,
      2.0999999999999996,
      0.7,
      1.05,
    );
    return;
  }
  (c.sign(0, 1.9800000000000002, 0.7150000000000001, n * 0.8, 0.19, {
    text: `COFFEE  TEA  BAGELS`,
    letters: `grotesk.condensed`,
    ink: [244, 232, 208],
    board: null,
  }),
    c.sign(0, 0.63, 0.685, n * 0.66, 0.22, {
      text: `GOOD MORNING`,
      letters: `script.bold`,
      ink: [244, 232, 208],
      board: null,
    }));
  let l = [
    [196, 136, 74],
    [214, 160, 98],
    [120, 70, 40],
    [232, 190, 200],
    [238, 226, 206],
  ];
  for (let e = 0; e < 4; e++) {
    let t = 1.08 + e * 0.22;
    c.use(G).box(-0.62, t, 0.34, 0.96, 0.01, 0.42);
    for (let n = 0; n < 7; n++)
      for (let r = 0; r < 3; r++)
        c.use({ surface: `paint.matt`, tint: l[(e * 2 + (n >> 1)) % 5], wear: 0.1 }).lathe(
          -1.04 + n * 0.14,
          t + 0.01,
          0.2 + r * 0.14,
          e % 2
            ? [
                [0.018, 0.012],
                [0.03, 0],
                [0.058, 0.01],
                [0.058, 0.03],
                [0.035, 0.044],
                [0.018, 0.03],
              ]
            : [
                [0.05, 0],
                [0.06, 0.02],
                [0.045, 0.05],
                [0, 0.058],
              ],
          7,
        );
  }
  (c.use(G).lathe(
    0.35,
    1.05,
    -0.2,
    [
      [0.17, 0],
      [0.17, 0.5],
      [0.12, 0.56],
      [0, 0.6],
    ],
    12,
  ),
    c.use(G).lathe(
      0.78,
      1.05,
      -0.2,
      [
        [0.17, 0],
        [0.17, 0.5],
        [0.12, 0.56],
        [0, 0.6],
      ],
      12,
    ));
  for (let e = 0; e < 5; e++)
    c.use({ surface: `paint.gloss`, tint: e % 2 ? [36, 84, 150] : [236, 236, 230] }).lathe(
      0.95,
      1.06,
      0.47500000000000003 - e * 0.1,
      [
        [0.032, 0],
        [0.045, 0.26],
        [0, 0.26],
      ],
      7,
    );
  (t(c, 0.1, 0.34, 0.24, 0.5, () => 1.05, 0.08, [
    [226, 170, 40],
    [200, 40, 34],
    [238, 150, 40],
  ]),
    R(c, -1, 1, 2.096, -0.1, 0, [255, 238, 210], 0.3, 0.9));
}
function W(e, n, r) {
  let i = Math.round(n / 0.42),
    a = n / i,
    o = 0.36;
  (e
    .use({ surface: `wood.painted`, tint: [40, 92, 60], wear: 0.6 })
    .box(0, 0, -0.1, n, 0.42, 0.72, [`bottom`]),
    e
      .use({ surface: `canvas`, tint: [50, 120, 74], wear: 0.3 })
      .box(0, 0.05, 0.275, n, 0.37, 0.01, [`back`]));
  for (let s = 0; s < r; s++) {
    let r = 0.44 + s * 0.24,
      c = 0.3 - s * o * 0.86,
      l = c - o;
    e.use({ surface: `wood.planks`, wear: 0.5 }).box(0, 0.4, (l + c) / 2, n, r - 0.4 + 0.02, o, [
      `bottom`,
    ]);
    for (let s = 0; s < i; s++) {
      let i = -n / 2 + (s + 0.5) * a,
        u = Y[Math.floor(e.random() * Y.length)],
        d = e.use({ surface: `wood.planks`, wear: 0.3, tint: [255, 240, 214] });
      (d.box(i, r, c - 0.01, a - 0.02, 0.09, 0.014),
        e.lod === 0 &&
          d
            .at(i - a / 2 + 0.012, r, (l + c) / 2)
            .turn(0, 0.32)
            .box(0, 0, 0, 0.012, 0.1, o),
        t(
          e,
          i - a / 2 + 0.03,
          i + a / 2 - 0.03,
          l + 0.03,
          c - 0.03,
          (e, t) => r + 0.05 + ((c - t) / o) * 0.13,
          u.size,
          u.c,
          `paint.gloss`,
        ));
      let f = e.upTo(0);
      if (f && e.random() < 0.7) {
        let e = f.at(i, r + 0.2 + 0.05 * f.random(), l + 0.08);
        (e
          .use({
            surface: `paint.matt`,
            tint: f.random() < 0.5 ? [244, 240, 226] : [250, 220, 70],
            wear: 0.1,
          })
          .box(0, 0, 0, 0.15, 0.1, 0.003),
          e
            .use({ surface: `paint.matt`, tint: [190, 30, 26] })
            .box(0.01, 0.025, 0.002, 0.08, 0.045, 0.001, [`back`]));
      }
    }
  }
}
function ae(e, n) {
  let i = [
    [
      [214, 40, 60],
      [190, 24, 44],
    ],
    [
      [244, 196, 210],
      [236, 160, 184],
    ],
    [
      [250, 210, 60],
      [244, 188, 40],
    ],
    [[244, 242, 234]],
    [
      [150, 84, 170],
      [176, 110, 190],
    ],
    [
      [238, 124, 50],
      [246, 150, 70],
    ],
  ];
  for (let a = 0; a < 2; a++) {
    e.use({ surface: `wood.painted`, tint: [52, 54, 52], wear: 0.5 }).box(
      0,
      0,
      0.22 - a * 0.42,
      n,
      a ? 0.36 : 0.06,
      0.4,
      [`bottom`],
    );
    let o = Math.round(n / 0.34);
    for (let s = 0; s < o; s++) {
      let c = -n / 2 + ((s + 0.5) * n) / o,
        l = a ? 0.36 : 0.06,
        u = 0.22 - a * 0.42,
        d = i[Math.floor(e.random() * i.length)],
        f = 0.34 + 0.12 * e.random();
      (e.use({ surface: `plastic`, tint: r(38), wear: 0.4 }).lathe(
        c,
        l,
        u,
        [
          [0.1, 0],
          [0.135, 0.3],
          [0, 0.28],
        ],
        9,
      ),
        e.use({ surface: `cloth`, tint: [66, 100, 50], wear: 0.1 }).lathe(
          c,
          l + 0.26,
          u,
          [
            [0.09, 0],
            [0.17, f * 0.6],
            [0, f * 0.72],
          ],
          8,
        ),
        t(
          e,
          c - 0.15,
          c + 0.15,
          u - 0.15,
          u + 0.15,
          (e, t) => l + 0.26 + f * 0.62 - 2.4 * ((e - c) ** 2 + (t - u) ** 2),
          0.065,
          d,
          `cloth`,
        ));
    }
  }
}
var G, K, q, J, Y, X, oe;
function se() {
  return (se = e(() => {
    (a(),
      L(),
      (G = { surface: `steel.brushed`, wear: 0.35 }),
      (K = [196, 36, 30]),
      (q = [240, 190, 40]),
      (J = [34, 110, 62]),
      (Y = [
        {
          c: [
            [206, 36, 30],
            [190, 48, 34],
            [214, 70, 40],
          ],
          size: 0.085,
        },
        {
          c: [
            [238, 134, 28],
            [242, 148, 40],
          ],
          size: 0.085,
        },
        {
          c: [
            [240, 206, 56],
            [236, 198, 48],
          ],
          size: 0.075,
        },
        {
          c: [
            [116, 168, 58],
            [132, 182, 70],
          ],
          size: 0.085,
        },
        {
          c: [
            [92, 34, 60],
            [74, 28, 52],
          ],
          size: 0.045,
        },
        {
          c: [
            [222, 60, 44],
            [206, 44, 36],
          ],
          size: 0.05,
        },
        {
          c: [
            [86, 120, 44],
            [104, 138, 52],
          ],
          size: 0.06,
        },
        {
          c: [
            [236, 178, 110],
            [228, 150, 88],
          ],
          size: 0.08,
        },
        {
          c: [
            [64, 56, 40],
            [72, 88, 44],
          ],
          size: 0.085,
        },
        {
          c: [
            [44, 60, 120],
            [36, 48, 100],
          ],
          size: 0.035,
        },
      ]),
      (X = [18, 55, 300]),
      (oe = {
        cartHalal: { to: X, build: (e) => H(e, K, q) },
        cartGyro: { to: X, build: (e) => H(e, J, [236, 232, 220]) },
        cartDogs: {
          to: X,
          build: (e) =>
            U(
              e,
              [
                [30, 76, 150],
                [240, 196, 50],
              ],
              !1,
            ),
        },
        cartDogsRed: {
          to: X,
          build: (e) =>
            U(
              e,
              [
                [196, 40, 34],
                [238, 232, 220],
              ],
              !1,
            ),
        },
        cartNuts: {
          to: X,
          build: (e) =>
            U(
              e,
              [
                [34, 66, 130],
                [34, 66, 130],
                [232, 230, 222],
                [232, 230, 222],
              ],
              !0,
            ),
        },
        cartCoffee: { to: X, build: ie },
        cartFruit: {
          to: X,
          build(e) {
            (W(e, 2.1, 3),
              n(e.at(-0.5, 0, 0), 0, -0.55, 1.3, 2.45, [
                [40, 116, 66],
                [226, 226, 214],
              ]),
              n(e.at(0.75, 0, 0.05), 0, -0.55, 1.2, 2.3, [
                [40, 116, 66],
                [226, 226, 214],
              ]),
              A(e, 1.3, 0, 0, 0.2, [34, 66, 130]),
              A(e, 1.3, 0.28, 0, 0.05, [150, 34, 34]));
          },
        },
        produce: { to: [16, 45, 140], build: (e) => W(e, 2.1, 2) },
        flowers: { to: [16, 45, 140], build: (e) => ae(e, 1.7) },
      }));
  }))();
}
function Z(e, t = 0, n = 0, r = 0.72, i = 0) {
  let a = e.at(t, 0, n, i),
    o = r / 0.72;
  a.use({ surface: `rubber`, wear: 0.7 }).prism(s(0.37 * o, 0.37 * o, 0.05), 0, 0.035);
  let c = (e) => 0.135 * o * (1 - (e / r) * 0.78),
    l = { surface: `plastic`, tint: Q, wear: 0.6 },
    u = { surface: `plastic`, tint: [232, 232, 230], wear: 0.45, gloss: 0.1 },
    d = (e, t, n) =>
      a.use(n).lathe(
        0,
        0,
        0,
        [
          [c(e * r), e * r],
          [c(t * r), t * r],
        ],
        16,
      );
  (d(0.045, 0.42, l),
    d(0.42, 0.56, u),
    d(0.56, 0.68, l),
    d(0.68, 0.82, u),
    d(0.82, 1, l),
    a.use({ surface: `plastic`, tint: [60, 26, 12] }).lathe(
      0,
      0,
      0,
      [
        [c(r), r],
        [0, r - 0.01],
      ],
      16,
    ));
}
function ce(e, t, n, r, i, a, o = Q, s = $, c = 0.02) {
  e.use({ surface: `plastic`, tint: s, wear: 0.6 }).box((t + n) / 2, r, a, n - t, i - r, c);
  let l = e.upTo(1),
    u = i - r,
    d = 0.3;
  if (l)
    for (let e of [1, -1])
      for (let s = t - u + d * 0.4; s < n; s += d) {
        let f = (e) => Math.max(t, Math.min(n, e)),
          p = a + e * (c / 2 + 0.002),
          m = [
            [s, r],
            [s + d / 2, r],
            [s + d / 2 + u, i],
            [s + u, i],
          ].map(([e, a]) => [
            f(e),
            e < t ? a + (t - e) * +(a === r) : e > n ? a - (e - n) * +(a === i) : a,
            p,
          ]);
        (m[1][0] - m[0][0] < 0.01 && m[2][0] - m[3][0] < 0.01) ||
          l.use({ surface: `plastic`, tint: o, wear: 0.6 }).face(e > 0 ? m : [...m].reverse());
      }
}
function le(e) {
  for (let t of [-0.56, 0.56])
    for (let n of [-1, 1])
      e.use({ surface: `steel.galvanised`, wear: 0.6 }).tube(
        [
          [t, 0, n * 0.3],
          [t, 1.02, n * 0.03],
        ],
        0.02,
        5,
      );
  (ce(e, -0.61, 0.61, 0.76, 0.97, 0.05), ce(e, -0.61, 0.61, 0.36, 0.57, 0.15));
  let t = e.upTo(0);
  if (t) {
    for (let e of [-0.56, 0.56]) t.use(`steel.galvanised`).box(e, 0.3, 0, 0.02, 0.02, 0.44);
    (t.use({ surface: `plastic`, tint: [46, 44, 40] }).box(-0.5, 1, 0.03, 0.1, 0.1, 0.09),
      t
        .use({ surface: `plastic`, tint: [240, 150, 20], gloss: 0.4 })
        .at(-0.5, 1.19, 0.03)
        .turn(0, Math.PI / 2)
        .lathe(
          0,
          -0.04,
          0,
          [
            [0, 0],
            [0.085, 0],
            [0.095, 0.02],
            [0.095, 0.06],
            [0.085, 0.08],
            [0, 0.085],
          ],
          12,
        ),
      t
        .use({ surface: `canvas`, tint: [188, 176, 146], wear: 0.6 })
        .at(0.56, 0.3, 0.02, 0.2)
        .prism(s(0.3, 0.42, 0.1), 0.02, 0.1, { taper: 0.18 }));
  }
}
function ue(e) {
  let t = e.use({ surface: `steel.galvanised`, wear: 0.5 });
  for (let e of [-1, 1])
    for (let n of [-1, 1])
      t.tube(
        [
          [0, 0.3, 0],
          [e * 0.5, 0.015, n * 0.42],
        ],
        0.014,
        5,
      );
  (t.tube(
    [
      [0, 0.26, 0],
      [0, 1.75, -0.02],
    ],
    0.017,
    6,
  ),
    e.at(0, 1.12, 0.012).sign(0, 0, 0, 1.1, 1.1, { art: `road.work`, board: null }));
  let n = e.upTo(1);
  n &&
    n
      .at(0, 1.12, -0.012, 0)
      .turn(0, 0, Math.PI / 4)
      .use({ surface: `steel.galvanised` })
      .box(0, -0.38, 0, 0.76, 0.76, 0.004);
}
function de(e) {
  let t = e.use({ surface: `wood.painted`, tint: [32, 62, 122], wear: 0.6 });
  t.box(0, 0.78, 0, 3.4, 0.19, 0.05);
  for (let e of [-1.25, 1.25]) {
    for (let n of [-1, 1])
      t.at(e, 0, n * 0.3)
        .turn(0, n * 0.3)
        .box(0, 0, 0, 0.09, 1.02, 0.04, [`bottom`]);
    t.box(e, 0.3, 0, 0.08, 0.08, 0.44);
  }
  for (let t of [0, Math.PI])
    e.upTo(0)
      ?.at(0, 0, 0, t)
      .sign(0, 0.875, 0.0255, 2.7, 0.12, {
        text: `PLEASE STAY BEHIND THE LINE`,
        letters: `grotesk.condensed`,
        ink: $,
        board: null,
      });
}
function fe(e) {
  let t = e.use({ surface: `steel.galvanised`, wear: 0.5 }),
    n = 2.2,
    r = 1.08;
  t.tube(
    [
      [-2.2 / 2, 0.16, 0],
      [-2.2 / 2, 0.9800000000000001, 0],
      [-1, r, 0],
      [n / 2 - 0.1, r, 0],
      [n / 2, 0.9800000000000001, 0],
      [n / 2, 0.16, 0],
      [-2.2 / 2, 0.16, 0],
    ],
    0.019,
    6,
  );
  let i = e.upTo(1);
  for (let e = 1; i && e < 18; e++) {
    let t = -2.2 / 2 + (n * e) / 18;
    i.upTo(0)
      ?.use(`steel.galvanised`)
      .tube(
        [
          [t, 0.16, 0],
          [t, r, 0],
        ],
        0.007,
        4,
      );
  }
  for (let e of [-0.8, 0.8])
    t.tube(
      [
        [e, 0.17, 0],
        [e, 0.02, 0.02],
        [e, 0.015, 0.32],
      ],
      0.016,
      5,
    );
  for (let e of [-0.8, 0.8])
    t.tube(
      [
        [e, 0.03, 0.02],
        [e, 0.015, -0.32],
      ],
      0.016,
      5,
    );
}
function pe(e) {
  let t = { surface: `plastic`, tint: Q, wear: 0.6 },
    n = { surface: `plastic`, tint: [232, 232, 230], wear: 0.5 };
  e.use({ surface: `rubber`, wear: 0.7 }).lathe(
    0,
    0,
    0,
    [
      [0.36, 0],
      [0.36, 0.05],
      [0.3, 0.07],
    ],
    20,
  );
  let r = [
    [0.07, 0.3, t, 0.29],
    [0.3, 0.42, n, 0.28],
    [0.42, 0.54, t, 0.275],
    [0.54, 0.66, n, 0.265],
    [0.66, 0.78, t, 0.26],
    [0.78, 0.88, n, 0.25],
  ];
  for (let [t, n, i, a] of r)
    e.use(i).lathe(
      0,
      0,
      0,
      [
        [a + 0.004, t],
        [a, t + 0.01],
        [a, n - 0.01],
        [a - 0.005, n],
      ],
      20,
    );
  (e.use(t).lathe(
    0,
    0,
    0,
    [
      [0.245, 0.88],
      [0.235, 0.98],
      [0.2, 1.01],
      [0, 1.015],
    ],
    20,
  ),
    e
      .upTo(0)
      ?.use(t)
      .tube(
        [
          [-0.08, 1.01, 0],
          [-0.08, 1.08, 0],
          [0.08, 1.08, 0],
          [0.08, 1.01, 0],
        ],
        0.018,
        5,
      ));
}
function me(e) {
  let t = [
      [0.3, 0],
      [0.3, 0.08],
      [0.16, 0.33],
      [0.09, 0.84],
      [0.08, 0.86],
    ],
    n = e.use({ surface: `concrete`, wear: 0.75 }),
    r = n.pen(`solid`).surface(`concrete`, 0.75);
  for (let e of [1, -1])
    for (let n = 0; n + 1 < t.length; n++) {
      let [i, a] = t[n],
        [o, s] = t[n + 1],
        c = Math.hypot(i - o, s - a) || 1,
        l = (e * (s - a)) / c,
        u = (i - o) / c;
      r.shade(n < 2 ? 0.7 : 1);
      let d = [
        r.vertex((-e * 3) / 2, a, e * i, 0, u, l, 0, a),
        r.vertex((e * 3) / 2, a, e * i, 0, u, l, 3, a),
        r.vertex((e * 3) / 2, s, e * o, 0, u, l, 3, s),
        r.vertex((-e * 3) / 2, s, e * o, 0, u, l, 0, s),
      ];
      r.quad(d[0], d[1], d[2], d[3]);
    }
  r.shade(1);
  let i = [
    r.vertex(-3 / 2, 0.86, 0.08, 0, 1, 0, 0, 0),
    r.vertex(3 / 2, 0.86, 0.08, 0, 1, 0, 3, 0),
    r.vertex(3 / 2, 0.86, -0.08, 0, 1, 0, 3, 0.16),
    r.vertex(-3 / 2, 0.86, -0.08, 0, 1, 0, 0, 0.16),
  ];
  r.quad(i[0], i[1], i[2], i[3]);
  for (let e of [1, -1]) {
    let r = [
      ...t.map(([t, n]) => [(e * 3) / 2, n, t]),
      ...[...t].reverse().map(([t, n]) => [(e * 3) / 2, n, -t]),
    ];
    n.face(e > 0 ? [...r].reverse() : r);
  }
}
function he(e) {
  let t = 4.4,
    n = e.use({ surface: `steel.painted`, tint: [38, 92, 74], wear: 0.85 });
  for (let r of [-1, 1]) {
    n.box(0, 0.16, (r * 2) / 2, t, 1.1900000000000002, 0.05);
    let i = e.upTo(1);
    for (let e = 0; i && e < 8; e++)
      i.use({ surface: `steel.painted`, tint: [34, 82, 66], wear: 0.85 }).box(
        -4.4 / 2 + 0.25 + (e * 3.9000000000000004) / 7,
        0.16,
        r * 1.055,
        0.09,
        1.1500000000000001,
        0.07,
        [r > 0 ? `back` : `front`],
      );
    (n.box((r * t) / 2, 0.16, 0, 0.05, 1.1900000000000002, 2),
      n.box(0, 1.3, r * 1.03, 4.5200000000000005, 0.1, 0.12),
      n.box(0, 0, r * 0.6, t, 0.16, 0.16));
  }
  for (let e of [-1, 1]) n.box((e * t) / 2, 1.3, 0, 0.12, 0.1, 2);
  (n.box(0, 0.14, 0, t, 0.05, 2),
    e
      .use({ surface: `ground.rock`, wear: 0.6 })
      .box(0, 0.9500000000000001, 0, 4.340000000000001, 0.12, 1.94, [`bottom`]));
  let r = e.upTo(1);
  for (let e = 0; r && e < 34; e++) {
    let t = (r.random() - 0.5) * 3.5000000000000004,
      n = (r.random() - 0.5) * 1.3,
      i = 0.16 + 0.4 * r.random(),
      a = e % 5,
      o = r
        .at(t, 0.8900000000000001 + 0.22 * r.random(), n, r.random() * 3)
        .turn(0, (r.random() - 0.5) * 0.8, (r.random() - 0.5) * 0.8);
    a === 0
      ? o.use({ surface: `wood.planks`, wear: 0.5 }).box(0, 0.1, 0, 1.3 * i + 0.7, 0.05, 0.11)
      : a === 1
        ? o.use({ surface: `brick.red`, wear: 0.6 }).box(0, 0, 0, i, i * 0.6, i * 0.8)
        : a === 2
          ? o
              .use({ surface: `paint.matt`, tint: [210, 206, 196], wear: 0.6 })
              .box(0, 0.14, 0, i * 1.6, 0.02, i * 1.4)
          : a === 3
            ? o.use(`concrete`).box(0, 0, 0, i * 1.1, i * 0.5, i)
            : o.use(`steel.rust`).tube(
                [
                  [-i, 0.2, 0],
                  [i, 0.3, 0.1],
                  [i * 1.4, 0.5, 0],
                ],
                0.025,
                5,
              );
  }
}
function ge(e) {
  let t = e.use({ surface: `plastic`, tint: [42, 92, 134], wear: 0.5 }),
    n = 1.12,
    i = 2.1;
  (t.prism(s(n, n, 0.08), 0.08, i, { top: !1 }),
    e
      .use({ surface: `plastic`, tint: r(70) })
      .box(0, 0, 0, 1.1600000000000001, 0.09, 1.1800000000000002, [`bottom`]),
    e
      .use({ surface: `plastic`, tint: [214, 216, 214], wear: 0.4 })
      .prism(s(1.1600000000000001, 1.1600000000000001, 0.1), i, 2.34, { taper: 0.34 }));
  let a = e.upTo(1);
  if (a) {
    (a
      .use({ surface: `plastic`, tint: [50, 106, 150], wear: 0.5 })
      .box(0, 0.2, n / 2, 0.72, 1.78, 0.03, [`back`]),
      a
        .upTo(0)
        ?.use({ surface: `plastic`, tint: r(40) })
        .box(0.28, 1.05, 0.5750000000000001, 0.08, 0.12, 0.03, [`back`]));
    for (let e of [-1, 1])
      a.upTo(0)
        ?.at((e * n) / 2, 0, 0, (-e * Math.PI) / 2)
        .use({ surface: `plastic`, tint: r(30) })
        .louvres(-0.36, 0.36, 1.74, 1.94, 0);
  }
}
var Q, $, _e;
function ve() {
  return (ve = e(() => {
    (a(),
      (Q = [232, 84, 20]),
      ($ = [226, 226, 220]),
      (_e = {
        cone: { to: [15, 45, 170], build: (e) => Z(e) },
        coneSmall: { to: [13, 40, 130], build: (e) => Z(e, 0, 0, 0.46) },
        cones: {
          to: [13, 40, 140],
          build(e) {
            Z(e);
            for (let t = 1; t < 4; t++)
              e.at(0.01 * t, t * 0.09, 0.006 * t, t)
                .use({ surface: `plastic`, tint: Q, wear: 0.6 })
                .lathe(
                  0,
                  0,
                  0,
                  [
                    [0.14, 0.03],
                    [0.13, 0.06],
                    [0.035, 0.72],
                  ],
                  14,
                );
          },
        },
        barrier: { to: [18, 55, 200], build: le },
        workSign: { to: [18, 60, 240], build: ue },
        trestle: { to: [18, 55, 200], build: de },
        crowd: { to: [16, 55, 200], build: fe },
        drum: { to: [17, 55, 220], build: pe },
        jersey: { to: [25, 70, 260], build: me },
        skip: { to: [25, 75, 320], build: he },
        toilet: { to: [22, 70, 300], build: ge },
      }));
  }))();
}
var ye;
function be() {
  return (be = e(() => {
    (ee(), o(), L(), se(), ve(), (ye = { ...I, ...D, ..._e, ...oe, ...c }));
  }))();
}
export { p as a, y as i, be as n, f as o, h as r, l as s, ye as t };
