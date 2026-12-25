import { t as e } from "./rolldown-runtime-7wO0g93q.js";
import { v as t, y as n } from "./places-DOSoHGu0.js";
import { A as r, k as i } from "./places-DvkThrSN.js";
function a(e, t, n, r, i) {
  let a = (t - e) / r;
  return Array.from({ length: r }, (t, r) => ({ ...i, x: e + a * (r + 0.5) - i.w / 2, y: n }));
}
function o(e, t, n, r, i, o, s) {
  return Array.from({ length: o }, (o, c) => a(e, t, n + c * i, r, s)).flat();
}
function s(e, n, r, i, a = {}) {
  let { roof: o = { surface: `roof.tar` }, parapet: s = 0.9, coping: l, from: u = 0 } = a;
  (t(e, n, (e, t, n) => {
    let a = i(t, n, e);
    a && e.wall(0, t, u, r, a);
  }),
    c(e, n, r, { roof: o, parapet: s, coping: l }));
}
function c(e, t, n, r = {}) {
  let { roof: a = { surface: `roof.tar` }, parapet: o = 0.9, coping: s } = r,
    c = e.lod === 0 ? n - o : n,
    l = e.lod === 0 ? i(t, -0.3) : t;
  (e.use(a).face(l.map(([e, t]) => [e, c, t])),
    e.lod > 0 ||
      (l.forEach((t, r) => {
        let i = l[(r + 1) % l.length];
        e.face([
          [i[0], c, i[1]],
          [t[0], c, t[1]],
          [t[0], n, t[1]],
          [i[0], n, i[1]],
        ]);
      }),
      s !== !1 &&
        e.use(s ?? { surface: `stone.limestone` }).sweep(
          t,
          n,
          [
            [0.05, 0],
            [0.05, 0.1],
            [-0.34, 0.1],
            [-0.34, 0],
          ],
          { closed: !0 },
        )));
}
function l(e, t, n, r, i, a, o = 0.12) {
  let s = (t + n) / 2;
  if (
    (e.face([
      [t, r, 0],
      [n, r, 0],
      [s, r + i, 0],
    ]),
    e.lod === 2)
  )
    return;
  let c = e.use(a ?? { surface: `stone.limestone` }),
    l = 0.35,
    u = (n - t) / 2,
    d = Math.hypot(u, i),
    f = u / d,
    p = i / d;
  for (let t of [-1, 1]) {
    let n = [s + t * u, r],
      a = [s, r + i],
      d = [n[0] - (t * l) / p, r],
      m = [s, r + i - l / f],
      h = t < 0 ? [n, d, m, a] : [d, n, a, m];
    c.face(h.map(([e, t]) => [e, t, o]));
    let g = t < 0 ? n : a,
      _ = t < 0 ? a : n;
    c.face([
      [g[0], g[1], o],
      [_[0], _[1], o],
      [_[0], _[1], -0.4],
      [g[0], g[1], -0.4],
    ]);
    let v = t < 0 ? m : d,
      y = t < 0 ? d : m;
    e.lod === 0 &&
      c.face([
        [v[0], v[1], o],
        [y[0], y[1], o],
        [y[0], y[1], 0],
        [v[0], v[1], 0],
      ]);
  }
}
function u(e, t, n, r, i, a = { surface: `stone.limestone` }) {
  if (e.lod === 2) return;
  let o = e.use(a),
    s = i * 0.11;
  (o.box(t, n, r, s, i, s, [`bottom`]), o.box(t, n + i * 0.62, r, i * 0.56, s, s * 0.96));
}
function d(e, t, n, r, i, a = 16) {
  e.face(h(i, e.lod === 0 ? a : 8, t, n).map(([e, t]) => [e, t, r]));
}
var f, p, m, h;
function g() {
  return (g = e(() => {
    (n(),
      r(),
      (f = 0.4939),
      (p = (e) =>
        e
          .trim()
          .split(/\s+/)
          .map((e) => e.split(`,`).map(Number))),
      (m = (e, t, n) => {
        (e.stop([...t, t[0]], n),
          e.lod < 2 &&
            e.use({ surface: `stone.granite`, wear: 0.6 }).prism(t, -3.6, 0, { top: !1 }));
      }),
      (h = (e, t, n = 0, r = 0) =>
        Array.from({ length: t }, (i, a) => {
          let o = (a / t) * Math.PI * 2;
          return [n + Math.cos(o) * e, r + Math.sin(o) * e];
        })));
  }))();
}
function _(e) {
  let t = e.at(0, v.over, 0).upTo(1);
  if (!t) return;
  let n = (e) => ({ surface: `wood.painted`, tint: e, wear: 0.7 }),
    r = n([130, 178, 160]),
    i = n([92, 128, 162]),
    a = t.at(-3.2, 0, 0);
  if (
    (a.use(r).box(0, 0, -0.9, 4.6, 2.1, 1.5, [`front`]),
    a.use(i).box(0, 0, -0.1, 4.6, 0.5, 0.12),
    a.use(i).box(0, 1.95, -0.5, 4.9, 0.16, 2.3),
    a.use({ surface: `roof.tar` }).face([
      [-2.5, 2.12, 0.7],
      [2.5, 2.12, 0.7],
      [2.5, 2.35, -1.7],
      [-2.5, 2.35, -1.7],
    ]),
    e.lod === 0)
  ) {
    for (let e = 0; e <= 6; e++) a.use(i).box(-2.25 + e * 0.75, 0.5, -0.1, 0.07, 1.46, 0.07);
    a.use({ surface: `steel.galvanised` }).railing(
      [
        [-2.25, 0.4, -0.08],
        [2.25, 0.4, -0.08],
      ],
      1.6,
      `mesh`,
    );
    for (let e = 0; e < 11; e++) {
      let t = a.at(-2 + ((e * 0.37) % 4), e % 3 ? 2.2 : 0.95, e % 3 ? 0.25 : -0.4, e * 1.3),
        n = 110 + (e % 4) * 30;
      t.use({ surface: `cloth`, tint: [n, n + 3, n + 14] }).tube(
        [
          [0, 0.06, -0.14],
          [0, 0.1, -0.02],
          [0, 0.14, 0.09],
          [0, 0.21, 0.12],
        ],
        0.05,
        6,
      );
    }
    a.at(2.8, 0, -0.4)
      .use(`wood.weathered`)
      .railing(
        [
          [0, 0, 0],
          [0, 0, 0.4],
        ],
        2.4,
        `pipe`,
      );
    let e = t.at(3.4, 0, 1.2, 0.6);
    (e.use(`steel.brushed`).box(0, 0.43, 0, 0.42, 0.04, 0.42),
      e.use(`steel.brushed`).box(0, 0.6, -0.2, 0.4, 0.3, 0.03));
    for (let [t, n] of [
      [-0.19, -0.19],
      [0.19, -0.19],
      [0.19, 0.19],
      [-0.19, 0.19],
    ])
      e.use(`steel.brushed`).tube(
        [
          [t, 0, n],
          [t, 0.43, n],
        ],
        0.012,
        4,
      );
  }
  let o = t.at(1.9, 0, 0.7, -0.4),
    s = (e) => o.use({ surface: `cloth`, tint: e }),
    c = [
      [-0.1, 0, 0],
      [-0.11, 0.45, 0.02],
      [-0.08, 0.88, 0],
    ];
  for (let e of [1, -1])
    s([52, 62, 84]).tube(
      c.map(([t, n, r]) => [t * e, n, r]),
      0.085,
      7,
    );
  s([206, 202, 190]).lathe(
    0,
    0.84,
    0,
    [
      [0.17, 0],
      [0.19, 0.18],
      [0.22, 0.44],
      [0.2, 0.56],
      [0.08, 0.64],
    ],
    10,
  );
  for (let e of [1, -1])
    o.use({ surface: `cloth`, tint: [168, 120, 92] }).tube(
      [
        [e * 0.2, 1.38, 0],
        [e * 0.24, 1.3, 0.24],
        [e * 0.06, 1.24 + (e > 0 ? 0.12 : 0), 0.42],
      ],
      0.045,
      6,
    );
  (o.use({ surface: `cloth`, tint: [168, 120, 92] }).lathe(
    0,
    1.46,
    -0.02,
    [
      [0.05, 0],
      [0.06, 0.08],
      [0.1, 0.14],
      [0.105, 0.24],
      [0.06, 0.32],
    ],
    10,
  ),
    s([70, 76, 66]).lathe(
      0,
      1.68,
      -0.03,
      [
        [0.115, 0],
        [0.12, 0.05],
        [0.09, 0.13],
        [0, 0.15],
      ],
      10,
    ),
    o.use({ surface: `cloth`, tint: [70, 76, 66] }).box(0, 1.69, 0.12, 0.16, 0.015, 0.12));
}
var v, y;
function b() {
  return (b = e(() => {
    (g(),
      (v = { x: 5396, z: -8105, roof: 20, over: 16.75 }),
      (y = [
        {
          id: `pigeon-loft`,
          name: `The pigeon loft`,
          x: v.x,
          z: v.z,
          yaw: f,
          radius: 7,
          height: 21,
          build: _,
        },
      ]));
  }))();
}
export {
  u as a,
  l as c,
  g as d,
  p as f,
  f as i,
  m as l,
  o as m,
  b as n,
  d as o,
  a as p,
  y as r,
  c as s,
  v as t,
  s as u,
};
