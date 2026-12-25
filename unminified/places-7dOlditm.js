import { t as e } from "./rolldown-runtime-7wO0g93q.js";
import { E as t, v as n, y as r } from "./places-DOSoHGu0.js";
import { A as i, E as a, M as o, N as s, P as c, T as l } from "./places-DvkThrSN.js";
function u(e, t) {
  if (e.at) return [...e.at];
  let n = e.n ?? 0,
    r = e.ends ?? 0,
    i = (t - r * 2) / Math.max(1, n);
  return Array.from({ length: n }, (e, t) => r + (t + 0.5) * i);
}
function d(e, n, r, i = 0) {
  let a = i;
  for (let i of r) {
    let r = i.finish === void 0 ? e : e.use(i.finish),
      o = i.w ?? 1.2,
      s = i.up ?? 0.9,
      c = i.tall ?? i.h - s - 0.7,
      l = (i.more ?? []).map((e) => ({ ...e, y: e.y + a })),
      d = l.length;
    for (let e of u(i, n))
      l.slice(0, d).some((t) => e + o / 2 > t.x - 0.1 && e - o / 2 < t.x + t.w + 0.1) ||
        l.push({ x: e - o / 2, y: a + s, w: o, h: c, ...i.open });
    if (e.lod === 1 && a >= 30) {
      r.wall(0, n, a, a + i.h, []);
      for (let e of l)
        r.glass(
          [
            [e.x, e.y, 0.03],
            [e.x + e.w, e.y, 0.03],
            [e.x + e.w, e.y + e.h, 0.03],
            [e.x, e.y + e.h, 0.03],
          ],
          e.glass,
        );
    } else r.wall(0, n, a, a + i.h, l);
    (i.rustic && t(r, 0, n, a, a + i.h, l, { high: i.rustic, out: 0.053 }), (a += i.h));
  }
  return a;
}
function f(e, t, r) {
  let i = r.from ?? 0,
    a = i ? 0 : (r.foot ?? 1.2),
    o = [...t, t[0]];
  (n(e, t, (n, o, s) => {
    if (o < 0.02) return;
    let c = r.side?.(s, o, t[s], t[(s + 1) % t.length]);
    if (c === null) return;
    a && e.lod < 2 && (r.footFinish ? n.use(r.footFinish) : n).wall(0, o, -a, 0, []);
    let l = c ? d(n, o, c, i) : i;
    l < r.height - 0.01 && n.wall(0, o, l, r.height, []);
  }),
    e.use(r.roof ?? `roof.gravel`).face(t.map(([e, t]) => [e, r.height, t])));
  for (let t of r.cornices ?? [])
    (t.finish ? e.use(t.finish) : e).cornice(t.path ?? o, t.y, t.kind, t.h);
  r.stop !== !1 && !i && e.stop(o);
}
function p(e, t, n) {
  if (e.lod === 2) return;
  let r = e.where(0, 0, 0),
    i = e.where(0, 0, 1),
    a = Math.atan2(r[0] - i[0], -(r[2] - i[2]));
  t.keep({ windows: n.flatMap(([t, n, r]) => [...e.where(t, n, r), a]) });
}
function m(e, t) {
  let n = o(e, !1),
    r = t / 2,
    i = (t) => e.map((e, i) => [e[0] + n[i][0] * r * t, e[1] + n[i][1] * r * t]);
  return [...i(1), ...i(-1).reverse()];
}
function h(e, t, n, r, i = 2.1) {
  if (e.lod === 2) return;
  let a = e.use({ surface: `canvas`, tint: r, wear: 0.15 }),
    o = 2.55,
    s = i / 2,
    c = [
      [-s, 0.3],
      [-s * 0.62, 0.62],
      [s * 0.62, 0.62],
      [s, 0.3],
    ];
  for (let e = 0; e < 3; e++) {
    let [r, i] = c[e],
      [s, l] = c[e + 1];
    a.face([
      [t + r, o + i, n],
      [t + s, o + l, n],
      [t + s, o + l, 0],
      [t + r, o + i, 0],
    ]);
  }
  (a.face([
    [t - s, o, n],
    [t + s, o, n],
    ...c
      .slice()
      .reverse()
      .map(([e, r]) => [t + e, o + r, n]),
  ]),
    a.face([
      [t + s, o, n],
      [t + s, o, 0],
      [t + s, 2.8499999999999996, 0],
      [t + s, 2.8499999999999996, n],
    ]),
    a.face([
      [t - s, o, 0],
      [t - s, o, n],
      [t - s, 2.8499999999999996, n],
      [t - s, 2.8499999999999996, 0],
    ]),
    e.use({ surface: `canvas`, tint: [120, 116, 108] }).face([
      [t - s, 2.61, 0],
      [t + s, 2.61, 0],
      [t + s, 2.61, n],
      [t - s, 2.61, n],
    ]));
  let l = e.upTo(0)?.use({ surface: `gold`, wear: 0.3 });
  for (let r of [-1, 1])
    (l?.tube(
      [
        [t + r * (s - 0.08), 0, n - 0.1],
        [t + r * (s - 0.08), 2.65, n - 0.1],
      ],
      0.035,
      8,
    ),
      l &&
        e.stop(
          [
            [t + r * (s - 0.08), n - 0.12],
            [t + r * (s - 0.08), n - 0.08],
          ],
          2.6,
          0.06,
        ));
}
var g, _, v, y, b, x, S;
function ee() {
  return (ee = e(() => {
    (r(),
      i(),
      (g = Math.PI / 180),
      (_ = 118.32 * g),
      (v = -61.68 * g),
      -151.68 * g,
      (y = 28.32 * g),
      (b = { surface: `iron.painted`, tint: [26, 27, 28], wear: 0.3 }),
      (x = { surface: `paint.gloss`, tint: [226, 223, 212], wear: 0.2 }),
      (S = { surface: `paint.gloss`, tint: [38, 36, 33], wear: 0.25 }));
  }))();
}
var te;
function ne() {
  return (ne = e(() => {
    te = class {
      pen;
      constructor(e) {
        this.pen = e.pen(`glow`, { shadow: `none` }).surface(`paint.matt`).data(0.1, 0.045, 0, 0.5);
      }
      quad(e, t, n) {
        let r = [e[1][0] - e[0][0], e[1][1] - e[0][1], e[1][2] - e[0][2]],
          i = [e[3][0] - e[0][0], e[3][1] - e[0][1], e[3][2] - e[0][2]],
          a = [r[1] * i[2] - r[2] * i[1], r[2] * i[0] - r[0] * i[2], r[0] * i[1] - r[1] * i[0]],
          o = Math.hypot(a[0], a[1], a[2]) || 1,
          s = e.map(
            (e, r) => (
              this.pen.tint(t[0] * n[r], t[1] * n[r], t[2] * n[r]),
              this.pen.vertex(
                e[0],
                e[1],
                e[2],
                a[0] / o,
                a[1] / o,
                a[2] / o,
                +(r === 1 || r === 2),
                +(r > 1),
              )
            ),
          );
        this.pen.quad(s[0], s[1], s[2], s[3]);
      }
      box(e, t, n, r, i, a, o, s = 1) {
        let c = e - r / 2,
          l = e + r / 2,
          u = t + i,
          d = n + a / 2,
          f = n - a / 2,
          p = [s, s, s, s],
          m = [s * 0.72, s * 0.72, s * 0.9, s * 0.9];
        (this.quad(
          [
            [c, t, d],
            [l, t, d],
            [l, u, d],
            [c, u, d],
          ],
          o,
          m,
        ),
          this.quad(
            [
              [l, t, f],
              [c, t, f],
              [c, u, f],
              [l, u, f],
            ],
            o,
            m,
          ),
          this.quad(
            [
              [l, t, d],
              [l, t, f],
              [l, u, f],
              [l, u, d],
            ],
            o,
            m,
          ),
          this.quad(
            [
              [c, t, f],
              [c, t, d],
              [c, u, d],
              [c, u, f],
            ],
            o,
            m,
          ),
          this.quad(
            [
              [c, u, d],
              [l, u, d],
              [l, u, f],
              [c, u, f],
            ],
            o,
            p,
          ));
      }
      sky() {
        this.pen.data(0.24, 0.008, 0, 0.5);
      }
      lamp(e) {
        this.pen.data(e ? 0.24 : 0.1, e ? 0.1 : 0.045, 0, 0.5);
      }
    };
  }))();
}
function re(e) {
  let t = new te(e),
    n = A / 60,
    r = Math.round((O + le) * 60),
    i = (e) => 0.72 + 0.28 * Math.min(1, Math.max(0, e / fe));
  for (let a = 0; a < r; a++) {
    let r = a / 60,
      o = (a + 1) / 60,
      s = k + a * n,
      c = s + n,
      l = P(r),
      u = P(o),
      d = i(l),
      f = r >= O + 0.06 ? ue : D;
    (t.quad([F(s, E, l), F(c, E, u), F(c, f, u), F(s, f, l)], pe, [
      d * 0.74,
      d * 0.74,
      d * 0.95,
      d * 0.95,
    ]),
      t.quad([F(s, f, l - j), F(s, E, l - j), F(c, E, u - j), F(c, f, u - j)].reverse(), me, [
        d * 0.62,
        d * 0.5,
        d * 0.5,
        d * 0.62,
      ]));
    let p = o + 1 <= O + le + 1e-6,
      m = p ? P(r + 1) - j : M,
      h = p ? P(o + 1) - j : M,
      g = m - 0.55,
      _ = h - 0.55;
    (t.quad([F(c, E, u), F(s, E, l), F(s, E, g), F(c, E, _)], I, [
      d * 0.7,
      d * 0.7,
      d * 0.98,
      d * 0.98,
    ]),
      t.lamp(!0),
      t.quad(
        [F(c, E - 0.004, _), F(s, E - 0.004, g), F(s, E - 0.16, m), F(c, E - 0.16, h)],
        [255, 246, 226],
        [0.9, 0.9, 1, 1],
      ),
      t.lamp(!1));
    let v = l + N,
      y = u + N,
      b = f + 0.16,
      x = r < 0.5 ? [0, 0] : [l - j, u - j];
    (t.quad([F(s, f, x[0]), F(c, f, x[1]), F(c, f, y), F(s, f, v)].reverse(), I, [
      d,
      d,
      d * 0.86,
      d * 0.86,
    ]),
      t.quad([F(s, b, l), F(c, b, u), F(c, b, y), F(s, b, v)], I, [
        d * 0.66,
        d * 0.66,
        d * 0.8,
        d * 0.8,
      ]),
      t.quad([F(s, b, v), F(c, b, y), F(c, f, y), F(s, f, v)], I, [d, d, d, d]),
      e.deck([F(s, f, l), F(c, f, u), F(c, E, u), F(s, E, l)].reverse()),
      e.stop(
        [
          [w + Math.sin(s) * (f + 0.08), T + Math.cos(s) * (f + 0.08)],
          [w + Math.sin(c) * (f + 0.08), T + Math.cos(c) * (f + 0.08)],
        ],
        r < 0.5 ? u + N : 1.31 + 0.1,
        0.08,
        r < 0.5 ? 0 : l - j,
      ));
  }
  let a = k + r * n,
    o = k + (O + 0.06 + 1 / 60 / 2) * A;
  for (let [n, r, i, s, c, l] of [
    [a, ue, E, fe - j, fe + N, 1],
    [o, ue, D + 0.16, fe - j, fe + N, 1],
    [k + Math.PI, D, E, 0, P(0.5) - j, 0],
    [k, D, D + 0.16, 0, ce + N, 1],
  ]) {
    let a = [F(n, r, s), F(n, i, s), F(n, i, c), F(n, r, c)];
    (t.quad(a, I, [0.8, 0.8, 0.9, 0.9]),
      l
        ? t.quad([a[1], a[0], a[3], a[2]], I, [0.8, 0.8, 0.9, 0.9])
        : t.quad([a[1], a[0], a[3], a[2]], I, [0.7, 0.7, 0.8, 0.8]),
      e.stop(
        [
          [a[0][0], a[0][2]],
          [a[1][0], a[1][2]],
        ],
        c - s - (s ? de : 0),
        0.08,
        s + (s ? de : 0),
      ));
  }
  for (let e = 0; e < 60; e++) {
    let r = k + e * n,
      i = r + n,
      a = e / 60,
      o = P(a) - j;
    for (let [e, n, a, o] of [
      [0, 3.1, [206, 198, 184], 0.95],
      [3.1, 3.35, [150, 108, 66], 0.9],
      [3.35, D, [206, 198, 184], 0.9],
    ])
      t.quad([F(r, e || 0.001, 0.16), F(r, n, 0.16), F(i, n, 0.16), F(i, e || 0.001, 0.16)], a, [
        o,
        o * 0.94,
        o * 0.94,
        o,
      ]);
    if (a >= 0.5) {
      t.quad(
        [F(r, D, 0.16), F(r, E, 0.16), F(i, E, 0.16), F(i, D, 0.16)],
        pe,
        [0.8, 0.62, 0.62, 0.8],
      );
      let e = r + n / 2,
        s = Math.abs(e - A - C.at) < C.half ? C.high : 0.16,
        c = P(a + 1 / 60) - j;
      t.quad([F(i, E, s), F(r, E, s), F(r, E, o), F(i, E, c)], I, [0.6, 0.6, 0.74, 0.74]);
    }
  }
  e.deck(Array.from({ length: 16 }, (e, t) => F((t / 16) * A, E + 0.9, 0.17)));
  for (let t = 0; t < 40; t++) {
    let n = (t / 40) * A - Math.PI,
      r = n + A / 40,
      i = (n + r) / 2,
      a = [n, r].map((e) => [w + Math.sin(e) * (E + 0.1), T + Math.cos(e) * (E + 0.1)]);
    Math.abs(i - C.at) < C.half + 0.04 ? e.stop(a, 25, 0.1, C.high + de) : e.stop(a, 30, 0.1, 0);
  }
  for (let e = 0; e < 60; e++) {
    let r = e * n,
      i = r + n;
    (t.quad(
      [F(r, 9.2, M), F(r, E, M), F(i, E, M), F(i, 9.2, M)].reverse(),
      me,
      [0.95, 0.7, 0.7, 0.95],
    ),
      t.quad([F(i, 9.2, M), F(r, 9.2, M), F(r, 9.2, 28.5), F(i, 9.2, 28.5)], I, [1, 1, 1, 1]));
  }
  t.sky();
  for (let e = 0; e < 12; e++)
    for (let [n, r, i, a] of [
      [9.15, 28.45, 5, 29.9],
      [5, 29.9, 0.4, 30.6],
    ]) {
      let o = (e / 12) * A + 0.035,
        s = ((e + 1) / 12) * A - 0.035;
      t.quad(
        [F(o, i, a), F(o, n, r), F(s, n, r), F(s, i, a)].reverse(),
        [226, 238, 255],
        [1, 0.94, 0.94, 1],
      );
    }
  t.lamp(!1);
  for (let e = 0; e < 12; e++) {
    let n = (e / 12) * A;
    {
      let e = (e, t, r) => [
        w + Math.sin(n) * e + Math.cos(n) * r,
        t,
        T + Math.cos(n) * e - Math.sin(n) * r,
      ];
      t.quad(
        [
          e(9.2, 27.5, -0.07),
          e(9.2, 27.5, 0.07),
          e(0.2, 29.9, 0.07),
          e(0.2, 29.9, -0.07),
        ].reverse(),
        I,
        [0.66, 0.66, 0.66, 0.66],
      );
    }
    for (let e of [-1, 1]) {
      let r = e * 0.07,
        i = (e, t) => [
          w + Math.sin(n) * e + Math.cos(n) * r,
          t,
          T + Math.cos(n) * e - Math.sin(n) * r,
        ],
        a = [i(9.2, 27.5), i(0.2, 29.9), i(0.2, 30.6), i(9.2, 28.6)];
      t.quad(e > 0 ? a : [a[1], a[0], a[3], a[2]], I, [0.72, 0.72, 0.8, 0.8]);
    }
  }
  (ie(t), ae(e, t));
}
function ie(e) {
  let t = [
    [196, 48, 38],
    [28, 62, 118],
    [236, 178, 52],
    [34, 34, 38],
    [70, 122, 96],
    [226, 118, 62],
    [236, 226, 204],
    [140, 60, 92],
    [88, 150, 178],
  ];
  for (let n = 0; n < O * 13; n++) {
    let r = 0.08 + n / 13;
    if (r > O + 0.3) break;
    let i = k + r * A,
      a = 1.5 + ((n * 7) % 5) * 0.32,
      o = 1.3 + ((n * 3) % 4) * 0.28,
      s = P(r) + 0.95,
      c = a / 2 / E,
      l = 0.9,
      u = F(i + c, E - 0.03, 0),
      d = F(i - c, E - 0.03, 0),
      f = (e, t, n) => [
        u[0] + (d[0] - u[0]) * e - Math.sin(i) * n,
        s + t * o,
        u[2] + (d[2] - u[2]) * e - Math.cos(i) * n,
      ],
      p = (t, n, r, i, a, o) => {
        e.quad([f(t, r, o), f(n, r, o), f(n, i, o), f(t, i, o)], a, [l, l, l, l]);
      },
      m = (e) => t[(n * 4 + e * 5 + ((n * n) % 3)) % t.length];
    if (
      (p(-0.025, 1.025, -0.03, 1.03, he, 0),
      p(0, 1, 0, 1, n % 3 ? [238, 232, 216] : m(1), 0.012),
      n % 5 == 0)
    )
      (p(0, 1, 0, 0.26, m(2), 0.02),
        p(0, 0.62, 0.26, 0.42, m(3), 0.02),
        p(0.34, 1, 0.26, 0.34, m(4), 0.024),
        p(0.66, 0.8, 0.6, 0.78, m(5), 0.02));
    else if (n % 5 == 1)
      for (let e = 0; e < 7; e++) p(0.06 + e * 0.128, 0.15 + e * 0.128, 0.08, 0.92, m(e), 0.02);
    else if (n % 5 == 2) {
      for (let e = 0; e < 10; e++) {
        let t = (e / 10) * Math.PI,
          n = Math.cos(t) * 0.36,
          r = Math.sin(t) * 0.36 * (o / a);
        p(0.5 - r, 0.5 + r, 0.5 + n - 0.036, 0.5 + n, m(2), 0.02);
      }
      p(0.1, 0.9, 0.08, 0.12, m(3), 0.022);
    } else
      n % 5 == 3
        ? (p(0.1, 0.32, 0.12, 0.86, m(1), 0.02),
          p(0.39, 0.61, 0.12, 0.64, m(2), 0.02),
          p(0.68, 0.9, 0.12, 0.42, m(3), 0.02))
        : (p(0.12, 0.58, 0.14, 0.7, m(2), 0.02),
          p(0.42, 0.9, 0.38, 0.9, m(3), 0.026),
          p(0.3, 0.44, 0.05, 0.95, m(5), 0.032));
  }
}
function ae(e, t) {
  let n = 2.2,
    r = -17.4,
    i = -3.45,
    a = 4.42,
    o = (e) => {
      let t = e - T;
      return w - Math.sqrt(Math.max(0, (E + 0.2) ** 2 - t * t));
    };
  for (let e = 0; e < 14; e++) {
    let i = r + (13.95 * e) / 14,
      s = r + (13.95 * (e + 1)) / 14,
      c = o(i),
      l = o(s),
      u = 0.62 + (0.3 * e) / 14;
    (t.quad(
      [
        [n, 0.16, s],
        [l, 0.16, s],
        [c, 0.16, i],
        [n, 0.16, i],
      ],
      pe,
      [u, u, u, u],
    ),
      t.quad(
        [
          [n, a, i],
          [c, a, i],
          [l, a, s],
          [n, a, s],
        ],
        me,
        [0.7, 0.7, 0.7, 0.7],
      ));
  }
  (t.quad(
    [
      [n, 0, r],
      [o(r), 0, r],
      [o(r), a, r],
      [n, a, r],
    ],
    I,
    [0.66, 0.66, 0.84, 0.84],
  ),
    t.quad(
      [
        [n, 0, i],
        [n, 0, r],
        [n, a, r],
        [n, a, i],
      ],
      I,
      [0.74, 0.62, 0.78, 0.92],
    ));
  let s = -2.02;
  for (let e = 0; e < 24; e++) {
    let n = s + (1.12 * e) / 24,
      r = s + (1.12 * (e + 1)) / 24,
      i = Math.abs((n + r) / 2 - C.at) < C.half;
    t.quad(
      [
        F(n, E + 0.2, i ? C.high : 0),
        F(r, E + 0.2, i ? C.high : 0),
        F(r, E + 0.2, a),
        F(n, E + 0.2, a),
      ],
      I,
      [0.72, 0.72, 0.86, 0.86],
    );
  }
  {
    let e = C.at - C.half,
      n = C.at + C.half,
      r = C.high;
    t.quad([F(n, E + 0.2, r), F(n, E, r), F(e, E, r), F(e, E + 0.2, r)], me, [0.7, 0.7, 0.7, 0.7]);
  }
  for (let e of [-1, 1]) {
    let n = C.at + e * C.half,
      r = [F(n, E, 0), F(n, E + 0.2, 0), F(n, E + 0.2, C.high), F(n, E, C.high)];
    t.quad(e > 0 ? [r[1], r[0], r[3], r[2]] : r, I, [0.7, 0.7, 0.8, 0.8]);
  }
  t.lamp(!0);
  for (let e = 0; e < 5; e++)
    for (let n = 0; n < 3; n++) {
      let r = 4.4 + e * 3,
        i = -15 + n * 4.4;
      r > o(i) - 0.8 ||
        t.quad(
          [
            [r - 0.22, 4.4, i - 0.22],
            [r + 0.22, 4.4, i - 0.22],
            [r + 0.22, 4.4, i + 0.22],
            [r - 0.22, 4.4, i + 0.22],
          ],
          [255, 238, 206],
          [1, 1, 1, 1],
        );
    }
  (t.lamp(!1),
    t.box(5.2, 0, -12.2, 1, 1.08, 5.4, [232, 226, 212], 0.95),
    t.box(5.2, 1.08, -12.2, 1.1, 0.05, 5.5, [120, 84, 56], 0.9));
  for (let e of [-14, -12.2, -10.4]) t.box(4.95, 1.13, e, 0.06, 0.34, 0.5, [44, 46, 50], 0.8);
  t.box(9.4, 0, -16.6, 5, 0.45, 0.7, [120, 84, 56], 0.85);
  let c = [
    [196, 48, 38],
    [28, 62, 118],
    [236, 178, 52],
    [70, 122, 96],
    [238, 232, 216],
  ];
  for (let e = 0; e < 3; e++) {
    t.box(2.55, 0.5 + e * 0.62, -7.4, 0.5, 0.04, 5.4, [214, 206, 192], 0.8);
    for (let n = 0; n < 16; n++)
      t.box(
        2.55,
        0.54 + e * 0.62,
        -9.9 + n * 0.33,
        0.34,
        0.28 + ((n * 5 + e) % 4) * 0.05,
        0.12 + ((n * 3) % 3) * 0.05,
        c[(e * 2 + n * 3) % 5],
        0.85,
      );
  }
  (e.deck([
    [n, 0.17, -2.25],
    [w - E + 1.6, 0.17, -2.25],
    [w - E + 1.6, 0.17, r],
    [n, 0.17, r],
  ]),
    e.stop(
      [
        [n, i],
        [n, r],
        [o(r) + 0.5, r],
      ],
      6,
      0.1,
      0,
    ),
    e.stop(
      [
        [4.7, -9.5],
        [5.7, -9.5],
        [5.7, -14.9],
        [4.7, -14.9],
        [4.7, -9.5],
      ],
      1.1,
      0.05,
      0,
    ),
    e.stop(
      [
        [6.9, -16.3],
        [11.9, -16.3],
      ],
      0.45,
      0.05,
      0,
    ));
}
var oe, C, w, T, E, D, se, O, k, ce, A, j, M, N, le, ue, de, fe, P, F, I, pe, me, he;
function ge() {
  return (ge = e(() => {
    (ne(),
      (oe = {
        x: 29.8,
        z: -12.2,
        outer: 12.4,
        inner: 8.2,
        rise: 4.6,
        turns: 5,
        from: -0.88,
        floor: 0.18,
      }),
      (C = { at: -1.3, half: 0.19, high: 3.3 }),
      ({ x: w, z: T, outer: E, inner: D, rise: se, turns: O, from: k, floor: ce } = oe),
      (A = Math.PI * 2),
      (j = 0.26),
      (M = 27.2),
      (N = 1.05),
      (le = 0.42),
      (ue = 3.4),
      (de = 1),
      (fe = ce + se * O),
      (P = (e) => ce + se * Math.min(O, Math.max(0, e))),
      (F = (e, t, n) => [w + Math.sin(e) * t, n, T + Math.cos(e) * t]),
      (I = [242, 238, 228]),
      (pe = [196, 188, 174]),
      (me = [226, 221, 210]),
      (he = [70, 66, 62]));
  }))();
}
function _e(e, [t, n], r, i, a, o, s, c) {
  e.lathe(
    t,
    0,
    n,
    e.lod === 0
      ? [
          [s, r + 0.1],
          [a - 0.12, r],
          [a, r + 0.1],
          [o, i - 0.16],
          [o - 0.05, i - 0.03],
          [o - 0.2, i],
          [s, i],
        ]
      : [
          [s, r],
          [a, r],
          [o, i],
          [s, i],
        ],
    c,
  );
}
function ve(e, [t, n], r, i, a, o) {
  let s = (e, r, i) => [
    t + Math.sin((i / 16) * Math.PI * 2) * e,
    r,
    n + Math.cos((i / 16) * Math.PI * 2) * e,
  ];
  for (let t = 0; t < 16; t++) e.face([s(a, r, t), s(a, r, t + 1), s(o, i, t + 1), s(o, i, t)]);
  e.face(Array.from({ length: 16 }, (e, t) => s(o, i, t)));
}
function ye(e, t) {
  let n = t === 0 ? 96 : 40,
    r = e.use(be),
    [i, a] = we,
    [o, s] = L,
    u = e.use(Se);
  if (t === 2) {
    (Ee.forEach(([e, t, n, i], a) => {
      (ve(u, we, a ? Ee[a - 1][1] : 8.8, e, n - 0.7, n - 0.7), ve(r, we, e, t, n, i));
    }),
      ve(e.use({ surface: `glass.block`, tint: [190, 205, 210] }), we, 28.2, 29.6, 9.2, 5),
      ve(u, L, 10, 15.2, 6.3, 6.3),
      ve(r, L, 11.9, 13.1, 7.3, 7.4),
      ve(r, L, 15.2, 17.1, 8.2, 8.5),
      r.prism(
        [
          [-14.9, 1.25],
          [21.4, 1.25],
          ...l(i, a, 14.6, -0.4, Math.PI / 2, 5),
          [i + 14.6, -30.6],
          [-14.9, -30.6],
        ],
        0,
        9,
        { top: { surface: `roof.gravel` } },
      ),
      r.prism(
        [
          [41.2, -19.8],
          [46, -22.4],
          [46, -30.6],
          [38, -31],
          [36, -26],
        ],
        8.8,
        27,
      ),
      e.use(xe).prism(
        [
          [-14.9, -19.4],
          [15.3, -19.4],
          [15.3, -30.6],
          [-14.9, -30.6],
        ],
        9,
        41.4,
        { top: { surface: `roof.gravel` } },
      ));
    return;
  }
  (Ee.forEach(([t, o, s, c], l) => {
    _e(r, we, t, o, s, c, l === 3 ? 15.4 : 12.5, n);
    let d = l ? Ee[l - 1][1] : 8.8,
      f = l ? Ee[l - 1][3] - 0.75 : 12.7;
    u.lathe(
      i,
      0,
      a,
      [
        [f, d],
        [f + 0.25, t + 0.05],
      ],
      n,
    );
    let p = e.upTo(0)?.use({ surface: `steel.painted`, tint: [120, 122, 120] });
    if (p)
      for (let e = 0; e < 72; e++) {
        let n = (e / 72) * Math.PI * 2;
        p.at(i + Math.sin(n) * (f + 0.16), d, a + Math.cos(n) * (f + 0.16), -n).box(
          0,
          0,
          0,
          0.05,
          t - d,
          0.12,
          [`top`, `bottom`, `back`],
        );
      }
  }),
    e.use(`roof.gravel`).lathe(
      i,
      0,
      a,
      [
        [15.4, 27.45],
        [9.6, 27.5],
      ],
      n,
    ),
    r.lathe(
      i,
      0,
      a,
      [
        [15.4, 28.2],
        [15.4, 27.4],
      ],
      n,
    ),
    r.lathe(
      i,
      0,
      a,
      [
        [9.7, 27.4],
        [9.7, 28.5],
        [9.2, 28.6],
      ],
      48,
    ),
    e
      .use({ surface: `glass.block`, tint: [190, 205, 210] })
      .dome(i, 28.5, a, 9.2, 2.3, { sides: 24 }));
  let d = e.upTo(1)?.use({ surface: `steel.painted`, tint: [214, 212, 204] });
  if (d)
    for (let e = 0; e < 12; e++) {
      let t = (e / 12) * Math.PI * 2,
        n = [];
      for (let e = 0; e <= 5; e++) {
        let r = (e / 5) * (Math.PI / 2);
        n.push([
          i + Math.sin(t) * Math.cos(r) * 9.25,
          28.5 + Math.sin(r) * 2.36,
          a + Math.cos(t) * Math.cos(r) * 9.25,
        ]);
      }
      d.tube(n, 0.12, 4);
    }
  r.prism(
    [
      [41.2, -19.8],
      [46, -22.4],
      [46, -30.6],
      [38, -31],
      [36, -26],
    ],
    8.8,
    27,
    { top: { surface: `roof.gravel` } },
  );
  let p = t === 0 ? 28 : 12,
    h = 14.6,
    g = [
      [-14.9, 1.25],
      [21.4, 1.25],
      ...l(i, a, h, -0.4, Math.PI / 2, p),
      [i + h, -30.6],
      [-14.9, -30.6],
    ];
  (r.prism(g, 4.5, 9, {
    top: { surface: `roof.gravel` },
    bottom: !0,
    holes: t === 0 ? [c(12.55, 48, i, a)] : [],
  }),
    e
      .upTo(0)
      ?.use(be)
      ?.sweep([[-14.9, -12], ...g.slice(0, -1)], 8.9, [
        [0, 0],
        [0.06, 0.04],
        [0.06, 0.2],
        [-0.3, 0.2],
        [-0.3, 0.06],
      ]),
    r.lathe(
      i,
      0,
      a,
      [
        [12.62, -1],
        [12.62, 4.5],
      ],
      n,
      [t ? -1 : -0.9, Math.PI / 2],
    ),
    r.at(i + 12.62, 0, a, -Math.PI / 2).wall(0, 18.2, -1, 4.5, []));
  let _ = e.at(0, 0, -3.4).use(Ce),
    v = { mullion: 0.09, glass: { room: `lobby`, lit: 0.9 } };
  if (t > 0) _.curtain(-2.8, 19.1, 0, 4.5, 1.35, 4.5, v);
  else {
    (_.curtain(-2.8, R[0], 0, 4.5, 1.35, 4.5, v), _.curtain(R[1], 19.1, 0, 4.5, 1.35, 4.5, v));
    for (let e of R) _.box(e, 0, 0.02, 0.16, 4.5, 0.3, [`bottom`]);
    (_.box((R[0] + R[1]) / 2, 3.15, 0.02, R[1] - R[0], 0.22, 0.3),
      _.curtain(R[0], R[1], 3.37, 4.5, 1.35, 1.13, v),
      re(e));
  }
  (r
    .at(0, 0, -3.4)
    .wall(-14.6, -2.8, -1, 4.5, [
      { x: -12.4, y: 0, w: 2.6, h: 2.9, fill: `doors`, depth: 0.25, frame: Ce },
    ]),
    r.at(-14.9, 0, -30.4, Math.PI / 2).wall(0, 31.6, -1, 4.5, [], { back: !0, thick: 0.35 }));
  {
    let t = e.use(Se);
    for (let e of [-0.55, -0.15, 0.25]) {
      let n = e;
      (t
        .at(i + Math.sin(n) * 12.64, 2.1, a + Math.cos(n) * 12.64, -n)
        .turn(0, Math.PI / 2)
        .lathe(
          0,
          0,
          0,
          [
            [0.78, 0],
            [0.78, 0.05],
            [0, 0.05],
          ],
          24,
        ),
        r
          .at(i + Math.sin(n) * 12.64, 2.1, a + Math.cos(n) * 12.64, -n)
          .turn(0, Math.PI / 2)
          .lathe(
            0,
            0,
            0,
            [
              [0.78, 0],
              [0.98, 0],
              [0.98, 0.1],
              [0.78, 0.1],
              [0.78, 0],
            ],
            24,
          ));
    }
    for (let e of Te) r.prism(m(e, 0.62), -0.7, 1.16);
    e.use(`ground.mulch`).face([
      [16.4, 0.5, 0.6],
      [26, 0.5, 3.9],
      [40, 0.5, 4.5],
      [42, 0.5, 0],
      [42, 0.5, -7],
      [30, 0.5, 0],
    ]);
  }
  (r.prism(
    [
      [-14.9, 0.4],
      [3.4, 0.4],
      [3.4, -18.5],
      [-14.9, -18.5],
    ],
    9,
    10.1,
    { top: { surface: `roof.gravel` } },
  ),
    u.lathe(
      o,
      0,
      s,
      [
        [6.3, 10.1],
        [6.3, 15.6],
      ],
      t === 0 ? 48 : 24,
    ),
    _e(r, L, 11.9, 13.1, 7.3, 7.45, 6, t === 0 ? 64 : 28),
    _e(r, L, 15.2, 17.1, 8.2, 8.5, 5, t === 0 ? 64 : 28),
    e.use(`roof.gravel`).lathe(
      o,
      0,
      s,
      [
        [5.2, 17.05],
        [0.01, 17.1],
      ],
      24,
    ),
    _e(r, L, 17.1, 18, 3.4, 3.5, 0.01, t === 0 ? 40 : 12));
  let y = e.upTo(0)?.use(be);
  if (y)
    for (let e = 0; e < 28; e++) {
      let t = (e / 28) * Math.PI * 2;
      y.at(o + Math.sin(t) * 6.35, 13.1, s + Math.cos(t) * 6.35, -t).box(0, 0, 0, 0.22, 2.15, 0.3, [
        `top`,
        `bottom`,
        `back`,
      ]);
    }
  let b = 41.4;
  f(
    e.use(xe),
    [
      [-14.9, -19.4],
      [15.3, -19.4],
      [15.3, -30.6],
      [-14.9, -30.6],
    ],
    {
      height: b,
      from: 9,
      roof: `roof.gravel`,
      side: (e, t) =>
        e === 3 || e === 1
          ? [{ h: 32.4 }]
          : [{ h: 32.4, at: t > 20 ? [t * 0.94] : [], w: 1.2, up: 1, tall: 30 }],
      cornices: [{ y: b, kind: `coping`, h: 0.25 }],
    },
  );
  let x = e.upTo(0)?.use({ surface: `stone.limestone`, tint: [180, 178, 181] });
  if (x) {
    let e = (e, t) => {
      for (let n = 2.9; n < t - 0.5; n += 2.9)
        e.box(n, 9, 0.02, 0.09, 32.4, 0.04, [`back`, `bottom`]);
      for (let n = 12.6; n < 40.4; n += 3.6) e.box(t / 2, n, 0.03, t, 0.09, 0.06, [`back`]);
    };
    (e(x.at(-14.9, 0, -19.4), 30.2),
      e(x.at(-14.9, 0, -30.6, Math.PI / 2), 11.2),
      e(x.at(15.3, 0, -19.4, -Math.PI / 2), 11.2));
  }
  (e
    .upTo(0)
    ?.sign(5.2, 5.35, 1.25, 12.6, 0.62, {
      text: `MUSEUM`,
      letters: `deco`,
      ink: [92, 74, 52],
      board: null,
      raised: 0.05,
    }),
    e.stop([
      [R[0], -3.4],
      [-14.9, -3.4],
      [-14.9, -30.6],
      [i + 12.6, -30.6],
      [i + 12.6, a],
    ]),
    e.stop([
      [R[1], -3.4],
      [20.6, -3.4],
    ]));
  for (let t of Te) e.stop(t, 1.16, 0.3);
}
var be, xe, Se, Ce, we, L, R, Te, Ee, De;
function Oe() {
  return (Oe = e(() => {
    (i(),
      ee(),
      ge(),
      (be = { surface: `stucco`, tint: [229, 223, 209], wear: 0.22 }),
      (xe = { surface: `panel.stone`, tint: [212, 205, 190], wear: 0.2 }),
      (Se = { surface: `glass.dark`, tint: [255, 255, 255] }),
      (Ce = { surface: `bronze`, tint: [120, 110, 100] }),
      (we = [29.8, -12.2]),
      (L = [-5.9, -8.4]),
      (R = [9.2, 14.2]),
      (Te = [
        [
          [-15, -19.1],
          [-15.4, 4],
          [-4.5, 4.4],
          [-2.2, 4.3],
          [-0.8, 3.6],
          [0.1, 2.8],
          [0.6, 1.6],
          [0.6, 0.2],
        ],
        [
          [14.8, 0],
          [17.6, 1.8],
          [19.7, 2.8],
          [21.9, 3.5],
          [24.1, 4],
          [26.4, 4.2],
          [40.1, 4.8],
          [42, 4.9],
          [42.2, 0.2],
          [46, 0.4],
          [46, -14.3],
        ],
      ]),
      (Ee = [
        [9.7, 13.2, 13.5, 14],
        [14.35, 17.85, 14.1, 14.65],
        [19, 22.5, 14.75, 15.35],
        [23.6, 28.2, 15.45, 16.3],
      ]),
      (De = {
        id: `spiral-museum`,
        name: `The spiral museum`,
        x: 3412.9,
        z: -6688.99,
        yaw: _,
        radius: 60,
        height: 42,
        replaces: [3332346964, 4190160694, 813115576],
        build: ye,
      }));
  }))();
}
var ke, Ae, je, Me, Ne, Pe, Fe;
function Ie() {
  return (Ie = e(() => {
    ((ke = (28.32 * Math.PI) / 180),
      (Ae = [
        `museum-mile.banner.spiral`,
        `museum-mile.banner.columns`,
        `museum-mile.banner.wheel`,
      ]),
      (je = [
        [3123.4, -6207.6],
        [3146.7, -6213.8],
        [3141.1, -6240.4],
        [3163.8, -6250.9],
        [3160.1, -6275.6],
        [3184.8, -6289.8],
        [3181.1, -6314.6],
        [3203.9, -6325],
        [3200.3, -6349.7],
        [3221.6, -6358.3],
        [3242, -6395.1],
        [3263.6, -6435.8],
        [3282.7, -6471],
        [3303.7, -6510.2],
        [3322.7, -6544.9],
        [3359.3, -6613.4],
        [3397.4, -6683.9],
        [3419, -6723.4],
        [3439.1, -6760.6],
        [3453.6, -6779.5],
        [3455.8, -6791.8],
        [3474.7, -6827.2],
        [3493.8, -6862.4],
        [3512.7, -6897.7],
        [3548.5, -6964.1],
        [3586.3, -7034.2],
        [3607.6, -7072.4],
        [3627.5, -7109.7],
        [3647.9, -7147.1],
        [3666.5, -7182.4],
        [3691.3, -7228],
        [3710.2, -7263.3],
        [3727.2, -7299],
        [3747.1, -7332.1],
        [3765, -7365.4],
        [3784.1, -7400.5],
        [3803.1, -7435.8],
        [3823.2, -7472.9],
        [3841.1, -7506.1],
        [3860.2, -7541.3],
        [3878.3, -7573.9],
        [3896.3, -7608.9],
        [3915.8, -7644.7],
        [3934.6, -7679.9],
        [3955.2, -7717.6],
        [3974.2, -7752.8],
        [3992.5, -7787.7],
        [4011.7, -7822.8],
      ]),
      (Me = [
        [
          [3133.8, -6273.7],
          [3140, -6285.4],
          [3150.2, -6279.7],
          [3143.9, -6268.2],
        ],
        [
          [3143.9, -6292.7],
          [3150.3, -6304.2],
          [3160.4, -6298.8],
          [3154.4, -6287.3],
        ],
        [
          [3069.4, -6154.3],
          [3075.7, -6165.8],
          [3085.8, -6160.5],
          [3079.7, -6148.7],
        ],
        [
          [3079.8, -6173.5],
          [3086, -6185],
          [3096.1, -6179.5],
          [3089.9, -6168],
        ],
      ]),
      (Ne = Me.flatMap(([e, t, n, r], i) => {
        let a = [],
          o = (i, a) => [
            e[0] + (t[0] - e[0]) * i + (r[0] - e[0]) * a + (e[0] - t[0] + n[0] - r[0]) * i * a,
            e[1] + (t[1] - e[1]) * i + (r[1] - e[1]) * a + (e[1] - t[1] + n[1] - r[1]) * i * a,
          ],
          s = (e, t, n, r) => {
            let [s, c] = o(t, n);
            a.push({
              prop: e,
              x: +s.toFixed(2),
              z: +c.toFixed(2),
              yaw: (t * 13.7 + n * 29.3 + i) % 6.28,
              scale: r,
            });
          },
          c = Math.hypot(t[0] - e[0], t[1] - e[1]),
          l = Math.hypot(r[0] - e[0], r[1] - e[1]),
          u = 0.55 / c,
          d = 0.55 / l;
        for (let e = 0; e <= 17; e++)
          for (let t of [d, 1 - d])
            s(`shrub.box`, u + (e / 17) * (1 - 2 * u), t, 0.95 + (e % 3) * 0.05);
        for (let e = 1; e < 15; e++)
          for (let t of [u, 1 - u])
            s(`shrub.box`, t, d + (e / 15) * (1 - 2 * d), 0.95 + (e % 3) * 0.05);
        for (let e = 0; e < 7; e++)
          for (let t = 0; t < 6; t++) {
            let n = (e + t) % 3 == 0;
            s(
              n ? `shrub.grass` : i % 2 ? `shrub.mumsRed` : `shrub.mums`,
              0.16 + e * 0.113 + (t % 2) * 0.03,
              0.18 + t * 0.128,
              n ? 1.05 : 1.2,
            );
          }
        return a;
      })),
      (Pe = [
        { prop: `clutter.cartDogs`, x: 3125.2, z: -6212.9, yaw: 5.207 },
        { prop: `clutter.cartNuts`, x: 3127.8, z: -6217.7, yaw: 5.207 },
        { prop: `clutter.cartHalal`, x: 3136.4, z: -6233.6, yaw: 5.207 },
        { prop: `clutter.cartDogsRed`, x: 3142.7, z: -6245.2, yaw: 5.207 },
        { prop: `clutter.cartCoffee`, x: 3145.5, z: -6250.5, yaw: 5.207 },
        { prop: `clutter.cartDogs`, x: 3390, z: -6672, yaw: 5.207 },
        { prop: `clutter.cartCoffee`, x: 3515.7, z: -6905.2, yaw: 5.207 },
        { prop: `clutter.cartDogsRed`, x: 3959.1, z: -7726.8, yaw: 5.207 },
      ]),
      (Fe = [...Pe, ...je.map(([e, t], n) => ({ prop: Ae[n % 3], x: e, z: t, yaw: ke })), ...Ne]));
  }))();
}
function Le(e, t, n, r) {
  let i = new Set();
  for (let e = z; e < U; e += 0.84) i.add(Math.round(e * 1e3) / 1e3);
  for (let e = 0; e <= 12; e++)
    i.add(Math.round((U + Math.sin((e / 12) * (Math.PI / 2)) * 6.64) * 1e3) / 1e3);
  for (let e of n) {
    i.add(e.from);
    for (let t = 0; t <= 8; t++)
      i.add(Math.round((e.spring + Math.sin((t / 8) * (Math.PI / 2)) * e.half) * 1e3) / 1e3);
  }
  let a = [...i].sort((e, t) => e - t),
    o = 6.64,
    s = (e) => (e <= U ? o : Math.sqrt(Math.max(0, o * o - (e - U) ** 2))),
    c = (e) => 1 - 0.2 * Math.exp(-(B - Math.abs(e)) / 1.1);
  for (let i = 0; i + 1 < a.length; i++) {
    let o = a[i],
      l = a[i + 1];
    if (l - o < 0.004) continue;
    let u = [[-s(o), -s(l)]];
    for (let e of n)
      o >= e.from - 0.001 &&
        o < e.spring + e.half - 0.001 &&
        u.push([e.c - Ke(e, o), e.c - Ke(e, l)], [e.c + Ke(e, o), e.c + Ke(e, l)]);
    u.push([s(o), s(l)]);
    for (let n = 0; n + 1 < u.length; n += 2) {
      let [i, a] = [u[n], u[n + 1]],
        s = Math.max(1, Math.round((a[0] - i[0]) / 1.7)),
        d = Math.floor((o - z) / 0.84);
      for (let u = 0; u < s; u++) {
        let f = (e, t) => i[t] + ((a[t] - i[t]) * e) / s,
          p = 0.87 + 0.13 * Math.abs(Math.sin(r * 3.1 + d * 5.7 + u * 2.3 + n)),
          m = (0.6 + 0.32 * Math.min(1, (o - z) / 10)) * p,
          h = (0.6 + 0.32 * Math.min(1, (l - z) / 10)) * p;
        e.quad([t(f(u, 0), o), t(f(u + 1, 0), o), t(f(u + 1, 1), l), t(f(u, 1), l)], G, [
          m * c(f(u, 0)),
          m * c(f(u + 1, 0)),
          h * c(f(u + 1, 1)),
          h * c(f(u, 1)),
        ]);
        let g = m * 0.74,
          _ = (e, n) => t(e, n, 0.004);
        if (
          (Math.abs((o - z) / 0.84 - Math.round((o - z) / 0.84)) < 0.01 &&
            e.quad(
              [_(f(u, 0), o), _(f(u + 1, 0), o), _(f(u + 1, 0), o + 0.022), _(f(u, 0), o + 0.022)],
              q,
              [g, g, g, g],
            ),
          u)
        ) {
          let t = ((d % 2) * 0.5 * (a[0] - i[0])) / s,
            n = f(u, 0) - t,
            r = f(u, 1) - t;
          e.quad([_(n, o), _(n + 0.02, o), _(r + 0.02, l), _(r, l)], q, [g, g, g, g]);
        }
      }
    }
  }
}
function Re(e, t, n, r = 0.5) {
  let i = (e, r, i) => t(n.c + Math.cos(e) * r, n.spring + Math.sin(e) * r, i);
  for (let t = 0; t < 14; t++) {
    let a = Math.PI - (t / 14) * Math.PI,
      o = Math.PI - ((t + 1) / 14) * Math.PI;
    (e.quad(
      [i(a, n.half, 0.1), i(o, n.half, 0.1), i(o, n.half + r, 0.1), i(a, n.half + r, 0.1)],
      K,
      t % 2 ? [0.95, 0.95, 0.95, 0.95] : [0.88, 0.88, 0.88, 0.88],
    ),
      e.quad(
        [i(o, n.half, 0.1), i(a, n.half, 0.1), i(a, n.half, 0), i(o, n.half, 0)],
        q,
        [0.7, 0.7, 0.7, 0.7],
      ));
  }
  for (let r of [-1, 1]) {
    let i = n.c + r * (n.half + 0.55),
      a = n.from,
      o = n.spring - 0.05,
      s = 0.36,
      c = (e, n, r) => {
        let a = (e / 8) * Math.PI;
        return t(i - Math.cos(a) * n, r, Math.sin(a) * n);
      };
    for (let [t, n, r, i] of [
      [a, a + 0.3, 0.52, 0.5],
      [a + 0.3, o - 0.55, s, s * 0.88],
      [o - 0.55, o - 0.15, s * 0.9, 0.52],
      [o - 0.15, o + 0.1, 0.58, 0.58],
    ])
      for (let a = 0; a < 8; a++) {
        let o = 0.66 + 0.34 * Math.sin(((a + 0.5) / 8) * Math.PI);
        e.quad([c(a, r, t), c(a + 1, r, t), c(a + 1, i, n), c(a, i, n)], K, [
          o * 0.86,
          o * 0.86,
          o,
          o,
        ]);
      }
  }
}
function ze(e) {
  let t = new te(e),
    n = [-14.4, 0, V],
    r = -1.8000000000000007,
    i = -14.8;
  for (let e of n) {
    for (let n = 0; n < 10; n++)
      for (let r = 0; r < 10; r++) {
        let i = -6.5 + (n * 2 * B) / 10,
          a = i + (2 * B) / 10,
          o = -6.5 + (r * 2 * B) / 10,
          s = o + (2 * B) / 10,
          c = (e, t) => 0.6 + 0.4 * Math.max(0, 1 - Math.hypot(e, t) / 7.5),
          l = 0.88 + 0.12 * ((n + r) % 2) - 0.04 * Math.abs(Math.sin(n * 3.7 + r * 9.1 + e));
        t.quad(
          [
            [e + i, z, H + s],
            [e + a, z, H + s],
            [e + a, z, H + o],
            [e + i, z, H + o],
          ],
          Ue,
          [c(i, s) * l, c(a, s) * l, c(a, o) * l, c(i, o) * l],
        );
      }
    let n = (t) => [
        [e - t, H + t],
        [e + t, H + t],
        [e + t, H - t],
        [e - t, H - t],
      ],
      r = (e, r, i) => {
        let a = n(e),
          o = n(r);
        for (let e = 0; e < 4; e++) {
          let n = (e + 1) % 4;
          t.quad(
            [
              [a[e][0], 4.526, a[e][1]],
              [a[n][0], 4.526, a[n][1]],
              [o[n][0], 4.526, o[n][1]],
              [o[e][0], 4.526, o[e][1]],
            ],
            i,
            [0.8, 0.8, 0.8, 0.8],
          );
        }
      };
    (r(5.9, 5.55, We), r(5.35, 5.25, We));
  }
  for (let e of [-14.4 / 2, V / 2])
    t.quad(
      [
        [e - W, z, r],
        [e + W, z, r],
        [e + W, z, i],
        [e - W, z, i],
      ],
      We,
      [0.8, 0.8, 0.8, 0.8],
    );
  let a = B * Math.SQRT2,
    o = 1.9;
  for (let e of n) {
    let n = (e) => 6.55 / Math.max(Math.abs(Math.cos(e)), Math.abs(Math.sin(e))),
      r = (e) => U + Math.sqrt(Math.max(0, a * a - e * e)),
      i = [0, 0.1, 0.22, 0.36, 0.52, 0.7, 0.82, 1];
    for (let a = 0; a < 28; a++)
      for (let s = 0; s + 1 < i.length; s++) {
        let c = ((a + 0.5) / 28) * Math.PI * 2,
          l = ((a + 1.5) / 28) * Math.PI * 2,
          u = 6.3,
          d = (t, i, a) => {
            let c = s >= 6 || i > 0.83 ? n(t) : u,
              l = 0.82,
              d = i <= l ? o + (i / l) * 4.4 : u + (c - u) * ((i - l) / 0.18000000000000005);
            return [e + Math.cos(t) * d, r(d) + a, H + Math.sin(t) * d];
          },
          f = i[s],
          p = i[s + 1],
          m = (e) => 1 - 0.34 * e;
        if (s === 0 || s >= 5) {
          t.quad([d(l, f, 0), d(c, f, 0), d(c, p, 0), d(l, p, 0)], K, [m(f), m(f), m(p), m(p)]);
          continue;
        }
        let h = 0.2,
          g = c + (l - c) * h,
          _ = l - (l - c) * h,
          v = f + (p - f) * h,
          y = p - (p - f) * h,
          b = (e, t) => d(e, t, 0),
          x = (e, t) => d(e, t, 0.3),
          S = m((f + p) / 2);
        for (let [e, n, r, i] of [
          [b(l, f), b(c, f), b(g, v), b(_, v)],
          [b(_, y), b(g, y), b(c, p), b(l, p)],
          [b(g, v), b(c, f), b(c, p), b(g, y)],
          [b(l, f), b(_, v), b(_, y), b(l, p)],
        ])
          t.quad([e, n, r, i], K, [S, S, S, S]);
        t.quad([x(_, v), x(g, v), x(g, y), x(_, y)], G, [S * 0.8, S * 0.8, S * 0.86, S * 0.86]);
        for (let [e, n, r] of [
          [b(g, v), b(_, v), 0.66],
          [b(_, y), b(g, y), 0.94],
          [b(g, y), b(g, v), 0.74],
          [b(_, v), b(_, y), 0.74],
        ])
          t.quad([n, e, [e[0], e[1] + 0.3, e[2]], [n[0], n[1] + 0.3, n[2]]], q, [
            S * r,
            S * r,
            S * r * 0.85,
            S * r * 0.85,
          ]);
      }
    t.sky();
    for (let n = 0; n < 16; n++) {
      let i = (n / 16) * Math.PI * 2,
        a = ((n + 1) / 16) * Math.PI * 2,
        s = r(o) + 0.25;
      t.quad(
        [
          [e, s, H],
          [e, s, H],
          [e + Math.cos(a) * o, s, H + Math.sin(a) * o],
          [e + Math.cos(i) * o, s, H + Math.sin(i) * o],
        ].reverse(),
        [232, 240, 255],
        [1, 1, 1, 1],
      );
    }
    t.lamp(!1);
    for (let n = 0; n < 24; n++) {
      let i = (n / 24) * Math.PI * 2,
        a = ((n + 1) / 24) * Math.PI * 2,
        s = r(o),
        c = (t, n, r) => [e + Math.cos(t) * n, r, H + Math.sin(t) * n];
      (t.quad(
        [c(i, o, s + 0.3), c(a, o, s + 0.3), c(a, o, s - 0.12), c(i, o, s - 0.12)],
        K,
        [1, 1, 0.9, 0.9],
      ),
        t.quad(
          [c(i, o, s - 0.12), c(a, o, s - 0.12), c(a, 2.3, s - 0.1), c(i, 2.3, s - 0.1)],
          q,
          [0.95, 0.95, 0.95, 0.95],
        ));
    }
  }
  for (let e of [-14.4 / 2, V / 2]) {
    let n = (t, n) => [e + n, U + Math.sin(t) * 6.45, H + Math.cos(t) * 6.45],
      r = 0.9200000000000002;
    for (let i = 0; i < 20; i++) {
      let a = (i / 20) * Math.PI,
        o = ((i + 1) / 20) * Math.PI,
        s = (t, n) => [e + n, U + Math.sin(t) * 7.1, H + Math.cos(t) * 7.1];
      (t.quad([n(o, r), s(o, r), s(a, r), n(a, r)], G, [0.74, 0.74, 0.74, 0.74]),
        t.quad(
          [
            n(a, -0.9200000000000002),
            s(a, -0.9200000000000002),
            s(o, -0.9200000000000002),
            n(o, -0.9200000000000002),
          ],
          G,
          [0.74, 0.74, 0.74, 0.74],
        ),
        t.quad(
          [n(a, r), n(a, -0.9200000000000002), n(o, -0.9200000000000002), n(o, r)],
          K,
          ((e) => [e, e, e, e])(
            (i % 2 ? 0.84 : 0.78) * (0.8 + 0.2 * Math.sin(((i + 0.5) / 20) * Math.PI)),
          ),
        ));
    }
  }
  for (let [e, n] of [
    [-14.4 / 2, W],
    [V / 2, W],
  ])
    for (let [a, o] of [
      [r, -1],
      [i, 1],
    ]) {
      let r = (t, n, r) => (o > 0 ? [e + t, n, a + r] : [e - t, n, a - r]);
      for (let [e, i, a, o] of [
        [z, 5.02, n + 0.14, 0.34],
        [5.02, 10.52, n + 0.03, 0.22],
        [10.52, U, n + 0.14, 0.36],
      ])
        (t.quad([r(-a, e, o), r(a, e, o), r(a, i, o), r(-a, i, o)], K, [0.8, 0.8, 0.94, 0.94]),
          t.quad([r(-a, e, 0), r(-a, e, o), r(-a, i, o), r(-a, i, 0)], q, [0.8, 0.8, 0.86, 0.86]),
          t.quad([r(a, e, o), r(a, e, 0), r(a, i, 0), r(a, i, o)], q, [0.8, 0.8, 0.86, 0.86]),
          t.quad([r(-a, i, o), r(a, i, o), r(a, i, 0), r(-a, i, 0)], K, [0.9, 0.9, 0.9, 0.9]));
    }
  for (let e of [-14.4 / 2, V / 2])
    for (let [n, r] of [
      [-1.7700000000000007, -1],
      [-14.83, 1],
    ]) {
      let i = e - r * 1.4,
        a = e + r * 1.4;
      t.quad(
        [
          [i, 11.02, n],
          [a, 11.02, n],
          [a, 17.72, n],
          [i, 17.72, n],
        ],
        G,
        [0.66, 0.66, 0.72, 0.72],
      );
    }
  let s =
      (e) =>
      (t, n, r = 0) => [e + t, n, i + r],
    c =
      (e) =>
      (t, n, i = 0) => [e - t, n, r - i],
    l = (e, t, n = 0) => [-20.9 + n, t, H - e],
    u = (e, t, n = 0) => [20.9 - n, t, H + e],
    d = { c: 0, half: J.half, from: z, spring: 10.12 },
    f = { c: 0, half: 3.4, from: z, spring: 9.12 };
  (n.forEach((n, r) => {
    (Le(t, s(n), [r === 1 ? d : f], r), Re(t, s(n), r === 1 ? d : f));
    let i = n === 0 ? 0 : n < 0 ? -1.3 : 1.3,
      a = {
        c: i,
        half: 3.75,
        from: z,
        spring: 13.969999999999999,
        half: 3.6,
        spring: 12.419999999999998,
      };
    Le(t, c(n), [a], r + 5);
    let o = e.use({ surface: `bronze`, tint: [150, 140, 126] }),
      l = n - i;
    for (let e of [8.87, 11.12, 13.12]) o.box(l, e, -1.5, 7.4, e < 9.52 ? 0.4 : 0.07, 0.12);
    for (let e of n ? [-1.9, 1.9] : [-2.95, 2.95])
      o.box(l + e, z, -1.5, 0.16, 12.6, 0.12, [`bottom`]);
    for (let e of [-3.7, 3.7]) t.box(l + e, z, -1.71, 0.24, 4.4, 0.2, q, 0.85);
    if (n) {
      let e = [
        [l + 3.7, z, -1.72],
        [l - 3.7, z, -1.72],
        [l - 3.7, 8.82, -1.72],
        [l + 3.7, 8.82, -1.72],
      ];
      (t.quad(e, Ge, [0.9, 0.9, 1, 1]), t.quad([e[1], e[0], e[3], e[2]], Ge, [0.4, 0.4, 0.4, 0.4]));
    }
  }),
    Le(t, l, [f], 11),
    Re(t, l, f),
    Le(t, u, [f], 12),
    Re(t, u, f));
  let p = (e, n) => {
    let r = f.half,
      i = f.spring + r,
      a = [
        [196, 150, 96],
        [150, 68, 56],
        [82, 104, 96],
        [120, 92, 120],
      ][n % 4];
    (t.quad(
      [e(-r, z, -2.6), e(r, z, -2.6), e(r, i, -2.6), e(-r, i, -2.6)],
      a,
      [0.62, 0.62, 0.9, 0.9],
    ),
      t.quad([e(-r, z, 0), e(-r, z, -2.6), e(-r, i, -2.6), e(-r, i, 0)], G, [0.6, 0.5, 0.6, 0.7]),
      t.quad([e(r, z, -2.6), e(r, z, 0), e(r, i, 0), e(r, i, -2.6)], G, [0.5, 0.6, 0.7, 0.6]),
      t.quad([e(-r, z, 0), e(r, z, 0), e(r, z, -2.6), e(-r, z, -2.6)], Ue, [0.74, 0.74, 0.6, 0.6]),
      t.quad([e(-r, i, -2.6), e(r, i, -2.6), e(r, i, 0), e(-r, i, 0)], q, [0.6, 0.6, 0.6, 0.6]));
    let o = e(0, z, -1.1);
    Be(t, o[0], o[2], n);
  };
  (p(s(-14.4), 0), p(s(V), 1), p(l, 2), p(u, 3), Ve(t), He(t, e));
  let m = 20.9;
  (e.deck([
    [-20.9, z, 0.3],
    [m, z, 0.3],
    [m, z, -17.8],
    [-20.9, z, -17.8],
  ]),
    e.stop(
      [
        [-2.95, -1.5],
        [-4.2, -1.5],
        [-4.2, r],
        [-20.9, r],
        [-20.9, i],
        [-J.half - 0.1, i],
        [-J.half - 0.1, J.end],
        [J.half + 0.1, J.end],
        [J.half + 0.1, i],
        [m, i],
        [m, r],
        [4.2, r],
        [4.2, -1.5],
        [2.95, -1.5],
      ],
      26,
      0.1,
      0,
    ),
    e.stop(
      Array.from({ length: 9 }, (e, t) => [
        Math.sin((t / 8) * Math.PI * 2) * 2.3,
        H + Math.cos((t / 8) * Math.PI * 2) * 2.3,
      ]),
      6,
      0.08,
      0,
    ));
}
function Be(e, t, n, r) {
  let i = (e, r, i) => [t + Math.sin(e) * r, i, n + Math.cos(e) * r];
  (e.box(t, z, n, 1.3, 1.2, 1.3, K, 0.9),
    ((t, n) => {
      for (let r = 0; r + 1 < t.length; r++)
        for (let a = 0; a < 12; a++) {
          let o = (a / 12) * Math.PI * 2,
            s = ((a + 1) / 12) * Math.PI * 2,
            c = 0.72 + 0.28 * Math.max(0, Math.cos(o - 0.6));
          e.quad(
            [
              i(o, t[r][0], t[r][1]),
              i(s, t[r][0], t[r][1]),
              i(s, t[r + 1][0], t[r + 1][1]),
              i(o, t[r + 1][0], t[r + 1][1]),
            ],
            n,
            [c, c, c, c],
          );
        }
    })(
      [
        [0.3, 5.72],
        [0.16, 5.859999999999999],
        [0.5, 6.319999999999999],
        [0.56, 6.67],
        [0.44, 6.819999999999999],
        [0.52, 6.9399999999999995],
      ],
      q,
    ));
  let a = [
    [
      [246, 226, 196],
      [236, 168, 70],
      [206, 82, 50],
    ],
    [
      [250, 244, 236],
      [226, 150, 170],
      [180, 60, 92],
    ],
    [
      [250, 238, 170],
      [240, 244, 240],
      [228, 180, 60],
    ],
    [
      [196, 160, 214],
      [250, 246, 240],
      [140, 92, 170],
    ],
  ];
  for (let i = 0; i < 96; i++) {
    let o = (e) => {
        let t = Math.sin(i * e + r * 3.7) * 43758.5453;
        return t - Math.floor(t);
      },
      s = o(12.9898) * Math.PI * 2,
      c = Math.acos(1 - 1.25 * o(78.233)),
      l = 0.55 + 0.45 * Math.cbrt(o(37.719)),
      u = Math.sin(c) * 1.05 * l,
      d = 7.27 + Math.cos(c) * 1.25 * l,
      f = 0.085 + 0.04 * ((i * 7) % 3),
      p = i % 4 == 3 ? [82, 108, 62] : a[r % 4][i % 3],
      m = t + Math.sin(s) * u,
      h = n + Math.cos(s) * u,
      g = (e) => [
        [t - 0.012 * e, 6.8999999999999995, n + 0.01],
        [t + 0.012 * e, 6.8999999999999995, n + 0.01],
        [m + 0.008 * e, d, h],
        [m - 0.008 * e, d, h],
      ];
    (e.quad(g(1), [74, 92, 52], [0.7, 0.7, 0.8, 0.8]),
      e.quad(g(-1), [74, 92, 52], [0.7, 0.7, 0.8, 0.8]));
    let _ = [m, d + f, h],
      v = [m, d - f * 0.8, h],
      y = [0, 1, 2, 3].map((e) => [
        m + Math.sin(e * 1.5708 + i) * f * 1.15,
        d,
        h + Math.cos(e * 1.5708 + i) * f * 1.15,
      ]);
    for (let t = 0; t < 4; t++) {
      let n = y[t],
        r = y[(t + 1) % 4];
      (e.quad([n, r, _, _], p, [0.84, 0.84, 1, 1]),
        e.quad([r, n, v, v], p, [0.72, 0.72, 0.5, 0.5]));
    }
  }
}
function Ve(e) {
  let t = (e, t, n) => [
      Math.sin(((e + 0.5) / 8) * Math.PI * 2) * t,
      n,
      H + Math.cos(((e + 0.5) / 8) * Math.PI * 2) * t,
    ],
    n = [126, 84, 52],
    r = [226, 214, 192];
  for (let i = 0; i < 8; i++)
    (e.quad(
      [t(i, 2.2, z), t(i + 1, 2.2, z), t(i + 1, 2.2, 5.6), t(i, 2.2, 5.6)],
      n,
      [0.74, 0.74, 0.95, 0.95],
    ),
      e.quad(
        [t(i, 2.32, 5.6), t(i + 1, 2.32, 5.6), t(i + 1, 2.32, 5.68), t(i, 2.32, 5.68)],
        r,
        [0.9, 0.9, 0.9, 0.9],
      ),
      e.quad(
        [t(i, 2.32, 5.68), t(i + 1, 2.32, 5.68), t(i + 1, 1.6, 5.68), t(i, 1.6, 5.68)],
        r,
        [1, 1, 1, 1],
      ),
      e.quad(
        [t(i + 1, 1.6, z), t(i, 1.6, z), t(i, 1.6, 5.68), t(i + 1, 1.6, 5.68)],
        n,
        [0.6, 0.6, 0.8, 0.8],
      ));
  Be(e, 0, H, 1);
}
function He(e, t) {
  let { half: n, foot: r, head: i, rise: a, end: o } = J,
    s = -14.8,
    c = (i - r) / 44,
    l = a / 44,
    u = z + a;
  e.quad(
    [
      [-n, z, s],
      [n, z, s],
      [n, z, r],
      [-n, z, r],
    ],
    Ue,
    [0.8, 0.8, 0.78, 0.78],
  );
  for (let t = 0; t < 44; t++) {
    let i = r + t * c,
      a = z + t * l,
      o = 0.76 + (0.16 * t) / 44;
    (e.quad(
      [
        [-n, a, i],
        [n, a, i],
        [n, a + l, i],
        [-n, a + l, i],
      ],
      K,
      [o * 0.78, o * 0.78, o * 0.84, o * 0.84],
    ),
      e.quad(
        [
          [-n, a + l, i],
          [n, a + l, i],
          [n, a + l, i + c],
          [-n, a + l, i + c],
        ],
        Ue,
        [o * 1.04, o * 1.04, o * 1.04, o * 1.04],
      ));
  }
  e.quad(
    [
      [-n, u, i],
      [n, u, i],
      [n, u, o],
      [-n, u, o],
    ],
    Ue,
    [0.9, 0.9, 0.86, 0.86],
  );
  let d = u + 2.6;
  for (let c = 0; c < 16; c++) {
    let l = s + ((o - s) * c) / 16,
      f = s + ((o - s) * (c + 1)) / 16,
      p = (e) => (e > r ? z : e < i ? u : z + ((r - e) / (r - i)) * a),
      m = 0.985 + (c % 2) * 0.015,
      h = 0.8 * m;
    (e.quad(
      [
        [-n, p(l) - 0.3, l],
        [-n, p(f) - 0.3, f],
        [-n, d, f],
        [-n, d, l],
      ],
      G,
      [h, h, 0.92 * m, 0.92 * m],
    ),
      e.quad(
        [
          [n, p(f) - 0.3, f],
          [n, p(l) - 0.3, l],
          [n, d, l],
          [n, d, f],
        ],
        G,
        [h, h, 0.92 * m, 0.92 * m],
      ));
    for (let t = 0; t < 10; t++) {
      let r = (e, t) => [
        Math.cos((e / 10) * Math.PI) * n,
        d + Math.sin((e / 10) * Math.PI) * n * 0.62,
        t,
      ];
      e.quad(
        [r(t + 1, f), r(t, f), r(t, l), r(t + 1, l)],
        K,
        (c + t) % 2 ? [0.9, 0.9, 0.9, 0.9] : [0.885, 0.885, 0.885, 0.885],
      );
    }
    for (let [t, r] of [
      [-n, 1],
      [n, -1],
    ])
      for (let n = 1; n < 16; n++) {
        let i = z + n * 0.84 - 0.3;
        if (i < Math.max(p(l), p(f)) || i > d - 0.1) continue;
        let a = t + r * 0.004,
          o = n % 2 ? (l + f) / 2 : l,
          s = [
            [a, i, l],
            [a, i, f],
            [a, i + 0.022, f],
            [a, i + 0.022, l],
          ],
          c = [
            [a, i, o],
            [a, i, o - 0.02],
            [a, Math.min(d, i + 0.84), o - 0.02],
            [a, Math.min(d, i + 0.84), o],
          ];
        for (let t of [s, c])
          e.quad(r > 0 ? t : [t[1], t[0], t[3], t[2]], q, [0.66, 0.66, 0.66, 0.66]);
      }
    for (let e of [-n + 0.09, n - 0.09])
      f <= r + 0.01 &&
        t.use({ surface: `bronze` }).tube(
          [
            [e, p(l) + 0.95, l],
            [e, p(f) + 0.95, f],
          ],
          0.035,
          6,
        );
  }
  for (let t = 0; t < 12; t++) {
    let r = (e) => [Math.cos(e * Math.PI) * n, 10.12 + Math.sin(e * Math.PI) * n, -14.83],
      i = (e) => [Math.cos(e * Math.PI) * n, d + Math.sin(e * Math.PI) * n * 0.62 + 0.05, -14.83],
      a = t / 12,
      o = (t + 1) / 12;
    e.quad([r(a), r(o), i(o), i(a)], G, [0.8, 0.8, 0.9, 0.9]);
  }
  let f = o + 0.02;
  for (let t = 0; t < 12; t++) {
    let r = (e) => [Math.cos(e * Math.PI) * n, d + Math.sin(e * Math.PI) * n * 0.62, f],
      i = r(1 - t / 12),
      a = r(1 - (t + 1) / 12);
    e.quad([[i[0], u, f], [a[0], u, f], a, i], [150, 66, 54], [0.8, 0.8, 0.95, 0.95]);
  }
  let p = (t, n, r, i, a, o) => {
    e.quad(
      [
        [t, u + r, f + o],
        [n, u + r, f + o],
        [n, u + i, f + o],
        [t, u + i, f + o],
      ],
      a,
      [1, 1, 1, 1],
    );
  };
  (p(-3.1, 3.1, 0.9, 4.3, [196, 156, 82], 0.02),
    p(-2.95, 2.95, 1.05, 4.15, [52, 70, 96], 0.05),
    [
      [236, 150, 78],
      [232, 176, 108],
      [206, 150, 132],
      [150, 130, 150],
      [104, 112, 146],
      [72, 90, 126],
    ].forEach((e, t) => p(-2.95, 2.95, 2.25 + t * 0.317, 2.25 + (t + 1) * 0.317, e, 0.06)),
    p(0.9, 1.5, 2.3, 2.75, [255, 226, 150], 0.07));
  for (let e = 0; e < 9; e++)
    p(
      -2.95 + ((e * 1.7) % 5),
      -2.4 + ((e * 1.7) % 5) + (e % 3) * 0.3,
      1.15 + e * 0.11,
      1.2 + e * 0.11,
      e % 2 ? [226, 150, 96] : [90, 112, 140],
      0.07,
    );
  for (let [e, t] of [
    [-2.1, 1],
    [-1.5, 1.5],
    [-0.4, 0.8],
  ])
    (p(e - 0.03, e + 0.03, 2, 2.1 + t, [40, 36, 40], 0.08),
      p(e - 0.3, e + 0.34, 1.95, 2.08, [40, 36, 40], 0.08),
      p(e + 0.04, e + 0.34, 2.15, 2 + t * 0.8, [236, 220, 190], 0.08));
  for (let t of [-2.6, 2.6]) e.box(t, u, o + 1.4, 0.9, 0.46, 2, [120, 84, 56], 0.9);
  (t.deck([
    [-n, z, -14.600000000000001],
    [n, z, -14.600000000000001],
    [n, z, r],
    [-n, z, r],
  ]),
    t.deck([
      [-n, z, r],
      [n, z, r],
      [n, u, i],
      [-n, u, i],
    ]),
    t.deck([
      [-n, u, i],
      [n, u, i],
      [n, u, o],
      [-n, u, o],
    ]));
}
var z, B, V, H, U, W, G, K, q, Ue, We, Ge, J, Ke;
function qe() {
  return (qe = e(() => {
    (ne(),
      (z = 4.52),
      (B = 6.5),
      (V = 14.4),
      (H = -8.3),
      (U = 11.219999999999999),
      (W = V / 2 - B),
      (G = [232, 221, 198]),
      (K = [240, 231, 212]),
      (q = [196, 182, 156]),
      (Ue = [212, 201, 180]),
      (We = [140, 74, 58]),
      (Ge = [70, 56, 40]),
      (J = { half: 4.2, foot: -16.2, head: -31.4, rise: 5.4, end: -41 }),
      (Ke = (e, t) =>
        t < e.from - 1e-6
          ? 0
          : t <= e.spring
            ? e.half
            : Math.sqrt(Math.max(0, e.half ** 2 - (t - e.spring) ** 2))));
  }))();
}
function Je(e) {
  let t = Array.from({ length: 5 }, (t, n) => e / 2 + (n - 2) * 7.1);
  return [
    { h: ft, at: [e * 0.1, ...t, e * 0.9], w: 1.7, tall: 2.5, up: 1.3, open: ht, finish: rt },
    {
      h: 12.400000000000002,
      at: t,
      w: 3.2,
      tall: 8.2,
      up: 1.4,
      open: mt,
      more: [
        { x: e * 0.1 - 1.3, y: 1.4, w: 2.6, h: 6.4, ...pt(2.6) },
        { x: e * 0.9 - 1.3, y: 1.4, w: 2.6, h: 6.4, ...pt(2.6) },
      ],
      finish: Y,
    },
  ];
}
function Ye(e, t) {
  let n = e.use(X),
    r = t / 2 - 3 * 7.1,
    i = t / 2 + 3 * 7.1;
  for (let e = 0; e < 6; e++)
    n.at(0, 0, 0.55).column(t / 2 + (e - 2.5) * 7.1, 5.55, 0, 10.900000000000002, 0.62, `ionic`);
  (n.box(t / 2, ft, 0.6, i - r, 0.35, 1.5, [`back`]),
    n.box(t / 2, 16.450000000000003, 0.6, i - r, 1.15, 1.5, [`back`, `top`]),
    n.cornice(
      [
        [r, 0],
        [r, 1.35],
        [i, 1.35],
        [i, 0],
      ],
      $,
      `modillion`,
      1.1,
    ),
    e.use(Y).box(t / 2, 18.700000000000003, -1.4, i - r - 0.6, 2.5, 4, [`bottom`]),
    n.cornice(
      [
        [r + 0.3, -3],
        [r + 0.3, 0.6],
        [i - 0.3, 0.6],
        [i - 0.3, -3],
      ],
      21.200000000000003,
      `simple`,
      0.45,
    ));
  for (let e of [1, t * 0.1 + 3.6, t * 0.9 - 3.6, t - 1])
    n.pilaster(e, 5.55, 16.5, 1.2, 0.28, `ionic`);
}
function Xe(e, t, n, r) {
  let i = e.use(X),
    a = (n - t - 2) / r;
  for (let e = 0; e <= r; e++) i.pilaster(t + 1 + e * a, 5.55, 16.5, 0.95, 0.24, `doric`);
}
function Ze(e, t) {
  let n = 4.5,
    r = 7.7,
    i = 20.3,
    a = 27.2,
    o = 13.1,
    s = 3.75,
    c = e.use(Y),
    l = e.use(X),
    u = [-1, 0, 1].map((e) => ({
      x: e * o - s,
      y: 9.1,
      w: s * 2,
      h: 8.6,
      head: `arch`,
      rise: s,
      fill: `fixed`,
      panes: [5, 5],
      depth: 1.5,
      frame: Z,
      trim: st,
      sill: !1,
      glass: { room: `hall`, lit: 0.9 },
    })),
    d = [-1, 0, 1].map((e) => ({
      x: e * o - s,
      y: n,
      w: s * 2,
      h: 4.3,
      fill: t === 0 && e === 0 ? `none` : `revolving`,
      depth: 1.5,
      frame: Z,
      glass: { room: `lobby`, lit: 1 },
    }));
  (e.use(rt).wall(-30.4, Q, -1.5, n, []),
    c.wall(
      -30.4,
      Q,
      n,
      20.299999999999997,
      [
        ...u,
        ...d,
        ...[-1, 1].map((e) => ({ x: e * 26.4 - 1.25, y: 9.7, w: 2.5, h: 6.4, ...pt(2.5) })),
      ],
      { thick: 1.6 },
    ));
  for (let e of [-1, 0, 1]) l.arch(e * o, 13.95, s * 2, s, { ring: 0.75, out: 0.25, keystone: !0 });
  for (let e of [-1, 1]) l.box(e * 26.4, 8.9, 0.2, 4.2, 0.5, 0.4, [`back`]);
  (c.wall(-30.4, Q, 20.299999999999997, a, []),
    l.box(0, i, 0.2, Q * 2, 0.5, 0.4, [`back`]),
    l.cornice(
      [
        [-30.4, -6],
        [-30.4, 0.01],
        [Q, 0.01],
        [Q, -6],
      ],
      22.2,
      `modillion`,
      1.2,
    ),
    l.cornice(
      [
        [-30.4, -24],
        [-30.4, 0.02],
        [Q, 0.02],
        [Q, -24],
      ],
      26.7,
      `simple`,
      0.5,
    ));
  for (let [e, t] of [
    [-30.4, Math.PI / 2],
    [Q, -Math.PI / 2],
  ])
    c.at(e, 0, t > 0 ? -26 : 0, t).wall(0, 26, 0, a, []);
  (c.at(Q, 0, -26, Math.PI).wall(0, Q * 2, $, a, []),
    e.use(`roof.gravel`).face([
      [-30.4, a, 0],
      [Q, a, 0],
      [Q, a, -26],
      [-30.4, a, -26],
    ]));
  for (let t of [-1, 0, 1])
    e.use(ot)
      .at(t * 17, a, -13)
      .roof(`hip`, 9, 9, 0, 2.2);
  for (let a = 0; a < 4; a++) {
    let s = (a - 1.5) * o,
      c = l.at(s, 0, 0);
    (c.box(0, -1, 1.7, 5.3, 5.47, 3.6, [`back`, `bottom`]),
      c.box(0, n, 1.65, 4.9, 3.2, 3.3, [`back`, `bottom`]),
      c.cornice(
        [
          [-2.45, 0],
          [-2.45, 3.3],
          [2.45, 3.3],
          [2.45, 0],
        ],
        7.3500000000000005,
        `simple`,
        0.35,
      ));
    for (let e of [-1, 1])
      (c.column(e * 1.3, r, 1.95, 12.600000000000001, 0.8, `corinthian`),
        c.pilaster(e * 1.3, r, i, 1.3, 0.25, `plain`));
    (c.box(0, 20.32, 1.55, 4.7, 1.879999999999998, 3.1, [`back`]),
      c.cornice(
        [
          [-2.35, 0],
          [-2.35, 3.1],
          [2.35, 3.1],
          [2.35, 0],
        ],
        22.2,
        `modillion`,
        1.2,
      ));
    let u = e.use(it).at(s, 0, 0);
    [
      [4.5, 1.05, 3],
      [3.9, 1.05, 2.7],
      [3, 1, 2.3],
      [1.9, 0.9, 1.8],
    ].reduce((e, [n, r, i], a) => {
      if (t === 0) {
        let t = 3 - (a > 1);
        for (let o = 0; o < t; o++)
          u.box(
            -n / 2 + ((o + 0.5) * n) / t,
            e,
            i / 2 + 0.05 + ((o * 7 + a * 3) % 3) * 0.05,
            n / t - 0.05,
            r - 0.03,
            i,
            [`back`, `bottom`],
          );
      } else u.box(0, e, i / 2, n, r, i, [`back`, `bottom`]);
      return e + r;
    }, 23.4);
  }
  if (t < 2)
    for (let [t, n, r] of [
      [-26.4, [150, 32, 36], [236, 226, 204]],
      [26.4, [24, 62, 110], [240, 190, 70]],
    ])
      Qe(e.at(t, 0, 0.75), 4.2, 5.7, 11.5, n, r);
  ($e(e, t, n), t === 0 && ze(e));
}
function Qe(e, t, n, r, i, a) {
  e.use({ surface: `canvas`, tint: i, wear: 0.1 }).box(0, n, 0, t, r, 0.03);
  let o = e.use({ surface: `canvas`, tint: a, wear: 0.1 }),
    s = t * 0.36,
    c = (e, t) => [Math.sin(e) * t, n + r * 0.62 + Math.cos(e) * t, 0.022];
  (o.face(Array.from({ length: 28 }, (e, t) => c((-t / 28) * Math.PI * 2, s))),
    o.face([
      [-t * 0.36, n + r * 0.12, 0.022],
      [t * 0.36, n + r * 0.12, 0.022],
      [t * 0.36, n + r * 0.15, 0.022],
      [-t * 0.36, n + r * 0.15, 0.022],
    ]),
    o.face([
      [-t * 0.36, n + r * 0.2, 0.022],
      [t * 0.1, n + r * 0.2, 0.022],
      [t * 0.1, n + r * 0.23, 0.022],
      [-t * 0.36, n + r * 0.23, 0.022],
    ]),
    e.use(b).tube(
      [
        [-t / 2 - 0.2, n + r, 0],
        [t / 2 + 0.2, n + r, 0],
      ],
      0.05,
      6,
    ));
}
function $e(e, t, n) {
  let r = e.use(at),
    i = 14.4,
    a = -1.55,
    o = t === 0 ? 34 : t === 1 ? 11 : 1,
    s = 16.8 / (t === 2 ? 1 : o),
    c = (n - a) / o;
  if (t === 2) {
    r.prism(
      [
        [-26.4, 15],
        [26.4, 15],
        [26.4, 0],
        [-26.4, 0],
      ],
      -1.5,
      n,
      { taper: 0.3 },
    );
    return;
  }
  for (let e = 0; e < o; e++) {
    let t = n - (e + 1) * c,
      a = i + e * s,
      o = 3 + e * s,
      l = e ? s : 0,
      u = r.pen(`solid`),
      d = a,
      f = o;
    if (
      (u.shade(0.93),
      r.face([
        [-d, t, f],
        [d, t, f],
        [d, t + c, f],
        [-d, t + c, f],
      ]),
      r.face([
        [d, t, f],
        [d, t, 0],
        [d, t + c, 0],
        [d, t + c, f],
      ]),
      r.face([
        [-d, t, 0],
        [-d, t, f],
        [-d, t + c, f],
        [-d, t + c, 0],
      ]),
      u.shade(1),
      l)
    ) {
      let e = t + c,
        n = a - s,
        i = o - s;
      (r.face([
        [-d, e, f],
        [d, e, f],
        [n, e, i],
        [-n, e, i],
      ]),
        r.face([
          [d, e, f],
          [d, e, 0],
          [n, e, 0],
          [n, e, i],
        ]),
        r.face([
          [-d, e, 0],
          [-d, e, f],
          [-n, e, i],
          [-n, e, 0],
        ]));
    } else
      r.face([
        [-d, n, f],
        [d, n, f],
        [d, n, 0],
        [-d, n, 0],
      ]);
  }
  let l = e.upTo(0);
  if (!l) return;
  let u = i + (o - 1) * s,
    d = 3 + (o - 1) * s,
    f = a + c,
    p = l.use({ surface: `bronze`, tint: [190, 180, 160] });
  (l.deck([
    [-14.4, n, 3],
    [i, n, 3],
    [i, n, 0],
    [-14.4, n, 0],
  ]),
    l.deck([
      [-u, f, d],
      [u, f, d],
      [i, n, 3],
      [-14.4, n, 3],
    ]),
    l.deck([
      [u, f, d],
      [u, f, 0],
      [i, n, 0],
      [i, n, 3],
    ]),
    l.deck([
      [-u, f, 0],
      [-u, f, d],
      [-14.4, n, 3],
      [-14.4, n, 0],
    ]));
  for (let e of [-11.5, -4, 4, 11.5])
    for (let t of [-0.5, 0.5]) {
      p.tube(
        [
          [e + t, n + 0.92, 2.4],
          [e + t, n + 0.92, 3],
          [e + t, -0.63, d],
          [e + t, -0.63, d + 0.4],
        ],
        0.026,
        6,
      );
      for (let r = 0; r <= 5; r++) {
        let i = r / 5;
        p.tube(
          [
            [e + t, n + (a - n) * i, 3 + (d - 3) * i],
            [e + t, n + (a - n) * i + 0.92, 3 + (d - 3) * i],
          ],
          0.02,
          5,
        );
      }
    }
}
function et(e, t) {
  let n = 14.4,
    r = 0.5,
    i = s(n, n),
    o = a(12.9, 12.9, 3.78);
  e.use(at).prism(i, -0.8, r, { holes: [o] });
  let c = e.pen(`water`, { shadow: `none` }).tint(60, 74, 78).data(0.12, 0.25, 0, 0.25),
    l = o.map(([e, t]) => c.vertex(e, 0.4, t, 0, 1, 0, e, t));
  for (let e = 1; e + 1 < l.length; e++) c.triangle(l[0], l[e], l[e + 1]);
  t > 0 ||
    (e.use(Z).lathe(
      0,
      0.36,
      0,
      [
        [0.16, 0],
        [0.1, 0.14],
        [0, 0.14],
      ],
      10,
    ),
    e.stop([...i, i[0]], r));
}
function tt(e) {
  let t = e.use({ surface: `canvas`, tint: [186, 34, 38], wear: 0.1 }),
    n = e.use({ surface: `steel.painted`, tint: [64, 62, 58], wear: 0.2 }),
    r = e.use({ surface: `wood.varnished`, tint: [210, 190, 170] });
  for (let i of [-1, 1])
    for (let a = 0; a < 10; a++) {
      let o = lt + i * (62 + (a % 5) * 4.1),
        s = -8.2 + Math.floor(a / 5) * 3.4,
        c = vt(o, s),
        l = 1.45,
        u = (e, t) =>
          Array.from({ length: 8 }, (n, r) => [
            o + Math.sin((r / 8) * Math.PI * 2) * t,
            c + e,
            s + Math.cos((r / 8) * Math.PI * 2) * t,
          ]),
        d = u(2.35, l),
        f = u(2.2, l);
      for (let e = 0; e < 8; e++) {
        let n = (e + 1) % 8;
        (t.face([d[e], d[n], [o, c + 2.95, s]]),
          t.face([f[e], f[n], d[n], d[e]]),
          t.face([[o, c + 2.9, s], d[n], d[e]]));
      }
      (n.tube(
        [
          [o, c, s],
          [o, c + 2.95, s],
        ],
        0.03,
        6,
      ),
        n.lathe(
          o,
          c,
          s,
          [
            [0.34, 0],
            [0.34, 0.05],
            [0.04, 0.09],
          ],
          10,
        ),
        r.lathe(
          o,
          c + 0.7,
          s,
          [
            [0, 0],
            [0.42, 0],
            [0.42, 0.04],
            [0, 0.04],
          ],
          14,
        ));
      for (let e of [0.7, 2.6, 4.5]) {
        let t = o + Math.sin(e) * 0.85,
          i = s + Math.cos(e) * 0.85,
          a = r.at(t, c, i, -e);
        (a.box(0, 0.43, 0, 0.4, 0.035, 0.4), a.box(0, 0.62, 0.19, 0.4, 0.26, 0.03));
        let l = n.at(t, c, i, -e);
        for (let e of [-0.17, 0.17])
          for (let t of [-0.17, 0.17]) l.box(e, 0, t, 0.025, 0.43, 0.025, [`bottom`, `top`]);
      }
      e.stop(
        [
          [o, s - 0.02],
          [o, s + 0.02],
        ],
        2.9,
        0.45,
      );
    }
  for (let t of Me) {
    let n = Math.cos(v),
      r = Math.sin(v),
      i = t.map(([e, t]) => {
        let i = e - 3170.49,
          a = t + 6333.88;
        return [i * n + a * r, a * n - i * r];
      }),
      a = [...i, i[0]];
    (e.use(b).railing(
      a.map(([e, t]) => [e, vt(e, t), t]),
      0.55,
      `pipe`,
    ),
      e.stop(a, 0.6, 0.1));
  }
  for (let t of Pe.slice(0, 5)) {
    let n = Math.cos(v),
      r = Math.sin(v),
      i = t.x - 3170.49,
      a = t.z + 6333.88,
      o = i * n + a * r,
      s = a * n - i * r;
    e.stop(
      [
        [o - 0.8, s - 0.4],
        [o + 0.8, s - 0.4],
        [o + 0.8, s + 0.4],
        [o - 0.8, s + 0.4],
        [o - 0.8, s - 0.4],
      ],
      2.2,
      0.1,
    );
  }
  let i = [
    [226, 214, 190],
    [200, 92, 60],
    [70, 112, 150],
    [214, 176, 74],
    [92, 130, 86],
    [60, 58, 62],
    [190, 120, 140],
  ];
  for (let t of [-186, -181, -176, -66, -61, -56]) {
    let n = e.at(t, vt(t, 15.6), 15.6, Math.PI);
    (n.use({ surface: `cloth`, tint: [40, 42, 50] }).box(0, 0, 0, 2.3, 0.78, 0.75, [`bottom`]),
      n.use({ surface: `plastic`, tint: [60, 60, 62] }).box(0, 0.78, -0.3, 2.2, 1.25, 0.04));
    for (let e = 0; e < 12; e++)
      n.use({ surface: `cardboard`, tint: i[(e * 5 + t * 3 + 700) % 7] }).box(
        -0.92 + (e % 6) * 0.37,
        0.86 + Math.floor(e / 6) * 0.58,
        -0.27,
        0.31,
        0.46,
        0.02,
        [`back`],
      );
    for (let e = 0; e < 5; e++)
      n.use({ surface: `cardboard`, tint: i[(e * 3 + t + 400) % 7] })
        .at(-0.9 + e * 0.45, 0.79, 0.1)
        .turn(0, -0.5)
        .box(0, 0, 0, 0.36, 0.28, 0.1);
    n.stop(
      [
        [-1.15, -0.4],
        [1.15, -0.4],
        [1.15, 0.4],
        [-1.15, 0.4],
        [-1.15, -0.4],
      ],
      1.6,
    );
  }
}
function nt(e, t) {
  let n = e.use(Y);
  f(n, ct, {
    height: $,
    foot: 3,
    footFinish: rt,
    stop: !1,
    side: (e, t, n, r) =>
      n[1] === 0 && r[1] === 0
        ? Je(t)
        : n[1] === -11.8 && r[1] === -11.8
          ? null
          : t > 8
            ? _t(t)
            : void 0,
    cornices: [
      { y: 4.9, kind: `simple`, h: 0.55, finish: X, path: dt },
      { y: 16.5, kind: `dentil`, h: 1.1, finish: X, path: dt },
    ],
  });
  for (let [e, r] of [
    [-208.9, -151.2],
    [-90.4, -32.3],
  ]) {
    let i = n.at(e, 0, -11.8);
    (t < 2 && i.use(rt).wall(0, r - e, -3, 0, []), d(i, r - e, gt(8)));
  }
  if (t < 2) {
    (Ye(e.at(-272.3, 0, 0), 63.4), Ye(e.at(-32.2, 0, 0), 64.4));
    let t = e.at(0, 0, -11.8);
    (Xe(t, -208.9, -151.2, 8), Xe(t, -90.4, -32.3, 8));
    let n = e.use(X);
    for (let [e, t] of [
      [-208.2, -151.2],
      [-90.4, -32.9],
    ])
      n.balustrade(
        [
          [e, -12],
          [t, -12],
        ],
        $,
        1.2,
        `stone`,
      );
    for (let [e, t, r, i] of [
      [-271.9, -262.5, -218.7, -209.3],
      [-31.8, -21.6, 21.6, 31.8],
    ])
      (n.balustrade(
        [
          [e, -0.2],
          [t, -0.2],
        ],
        $,
        1.2,
        `stone`,
      ),
        n.balustrade(
          [
            [r, -0.2],
            [i, -0.2],
          ],
          $,
          1.2,
          `stone`,
        ));
  }
  Ze(e.at(lt, 0, ut), t);
  let r = e.upTo(0);
  r && tt(r);
  let i = e.use(ot),
    a = (t, n, r, a, o = 3) => {
      (e.use(X).box(t, $, n, r + 0.8, 1.1, a + 0.8, [`bottom`, `top`]),
        i.at(t, 18.700000000000003, n).roof(`hip`, r, a, 0, o));
    };
  for (let e of [-255, -226, -15, 14]) a(e, -52, 12, 62);
  for (let e of [-190, -165, -76, -50]) a(e, -62, 10, 58);
  (a(lt, -62, 16, 40, 4),
    a(lt, -112, 26, 22, 5),
    a(-235, -142, 34, 36, 3.5),
    a(-68, -125, 50, 14),
    e.use(ot).prism(c(16, 8, lt, -166, !0), $, 26.6, { taper: 0.72 }),
    e
      .at(32.36, 0, -20, -Math.PI / 2)
      .use({ surface: `panel.metal`, tint: [120, 124, 124] })
      .curtain(2, 88, 1.2, 16.4, 2.4, 3.8, {
        spandrel: 0,
        mullion: 0.1,
        glass: { room: `hall`, lit: 0.5 },
      }),
    e
      .at(19.9, 0, -116, -Math.PI / 2)
      .use({ surface: `panel.metal`, tint: [120, 124, 124] })
      .curtain(0, 52, 1.2, 16.4, 2.4, 3.8, {
        spandrel: 0,
        mullion: 0.1,
        glass: { room: `hall`, lit: 0.5 },
      }));
  let o = ut;
  e.stop([[-117.85, o], [-90.4, o], ...dt, [-151.2, o], [-123.75, o]]);
  for (let [n, r] of yt) et(e.at(n, vt(n, r), r), t);
}
var Y, X, rt, it, at, ot, Z, st, ct, lt, Q, ut, dt, ft, $, pt, mt, ht, gt, _t, vt, yt, bt;
function xt() {
  return (xt = e(() => {
    (i(),
      ee(),
      Ie(),
      qe(),
      (Y = { surface: `stone.ashlar`, tint: [254, 251, 233], wear: 0.3 }),
      (X = { surface: `stone.limestone`, tint: [254, 251, 235], wear: 0.25 }),
      (rt = { surface: `stone.rusticated`, tint: [252, 239, 230], wear: 0.35 }),
      (it = { surface: `stone.rusticated`, tint: [254, 241, 232], wear: 0.5 }),
      (at = { surface: `stone.granite`, tint: [236, 230, 222], wear: 0.3 }),
      (ot = { surface: `glass.block`, tint: [186, 200, 206] }),
      (Z = { surface: `bronze`, tint: [150, 146, 140] }),
      (st = X),
      (ct = [
        [32.3, -112.5],
        [19.8, -112.5],
        [19.7, -170.8],
        [-33.2, -170.8],
        [-33.2, -148.1],
        [-103.3, -148.1],
        [-104.5, -152.9],
        [-101.7, -155.7],
        [-91.7, -155.7],
        [-91.7, -166.1],
        [-115.3, -189.6],
        [-126.3, -189.6],
        [-149.8, -166.2],
        [-149.8, -155.7],
        [-139.8, -155.8],
        [-137.1, -152.9],
        [-138.3, -148.1],
        [-208.9, -148],
        [-208.9, -170],
        [-261.9, -170],
        [-261.8, -114.5],
        [-272.3, -114.6],
        [-272.3, 0],
        [-208.9, 0],
        [-208.9, -11.8],
        [-32.3, -11.8],
        [-32.2, 0],
        [32.2, 0],
      ]),
      (lt = -120.8),
      (Q = 30.4),
      (ut = -8.6),
      (dt = [[-90.4, -11.8], ...ct.slice(25), ...ct.slice(0, 25), [-151.2, -11.8]]),
      (ft = 5.2),
      ($ = 17.6),
      (pt = (e) => ({
        head: `arch`,
        panes: [3, 5],
        depth: 0.45,
        trim: st,
        frame: Z,
        rise: e / 2,
        glass: { room: `hall`, blinds: 0.5, lit: 0.3 },
      })),
      (mt = {
        head: `flat`,
        panes: [3, 5],
        depth: 0.45,
        trim: st,
        frame: Z,
        glass: { room: `hall`, blinds: 0.6, lit: 0.3 },
      }),
      (ht = {
        head: `flat`,
        panes: [2, 2],
        depth: 0.5,
        sill: !1,
        frame: Z,
        glass: { room: `office`, lit: 0.5 },
      }),
      (gt = (e) => [
        { h: ft, n: e, w: 1.6, tall: 2.4, up: 1.3, open: ht, finish: rt, ends: 1 },
        { h: 12.400000000000002, n: e, w: 3, tall: 8.4, up: 1.3, open: pt(3), finish: Y, ends: 1 },
      ]),
      (_t = (e) => [
        { h: ft, finish: rt },
        {
          h: 12.400000000000002,
          n: Math.max(1, Math.floor(e / 9)),
          w: 2.4,
          tall: 7,
          up: 1.8,
          open: mt,
          finish: Y,
        },
      ]),
      (vt = (e, t) => -0.7 + 0.0118 * (e + 82.4) - 0.026 * (t - 3.5)),
      (yt = [
        [-159.4, 3.4],
        [-82.4, 3.5],
      ]),
      (bt = {
        id: `great-museum`,
        name: `The great museum in the park`,
        x: 3170.49,
        z: -6333.88,
        yaw: v,
        radius: 300,
        height: 32,
        replaces: [2385393725],
        build: nt,
      }));
  }))();
}
export {
  m as _,
  Fe as a,
  S as c,
  _ as d,
  x as f,
  ee as g,
  p as h,
  Ie as i,
  b as l,
  h as m,
  xt as n,
  De as o,
  f as p,
  bt as r,
  Oe as s,
  yt as t,
  y as u,
};
