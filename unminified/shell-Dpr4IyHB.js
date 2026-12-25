import { t as e } from "./rolldown-runtime-7wO0g93q.js";
import { r as t, t as n } from "./places-BS6SNCXl.js";
import { n as r, r as i } from "./make-BKKGQcjP.js";
import { i as a, n as o, r as s, t as c } from "./fronts-D6XHnBmO.js";
import { f as l, g as u } from "./goods-B-DkZaFI.js";
function d(e, t, n, r, i = {}) {
  let a = 0.001,
    o = i.u ?? 1,
    s = i.v ?? 1,
    [c, l, u, d] = i.rect ?? [0, 0, 1, 1],
    f = [],
    p = [];
  for (let m = 0; m <= n; m++) {
    (f.push([]), p.push([]));
    for (let h = 0; h <= t; h++) {
      let g = h / t,
        _ = m / n,
        v = r(g, _),
        y = r(Math.max(0, g - a), _),
        b = r(Math.min(1, g + a), _),
        x = r(g, Math.max(0, _ - a)),
        S = r(g, Math.min(1, _ + a)),
        C = T([b[0] - y[0], b[1] - y[1], b[2] - y[2]], [S[0] - x[0], S[1] - x[1], S[2] - x[2]]),
        w = Math.hypot(C[0], C[1], C[2]);
      if (w < 1e-12) {
        let e = 0.02 + 0.96 * _,
          t = 0.02 + 0.96 * g,
          n = r(Math.max(0, t - 0.01), e),
          i = r(Math.min(1, t + 0.01), e),
          a = r(t, Math.max(0, e - 0.01)),
          o = r(t, Math.min(1, e + 0.01));
        ((C = T([i[0] - n[0], i[1] - n[1], i[2] - n[2]], [o[0] - a[0], o[1] - a[1], o[2] - a[2]])),
          (w = Math.hypot(C[0], C[1], C[2]) || 1));
      }
      let E = [C[0] / w, C[1] / w, C[2] / w],
        D = i.print ? c + (u - c) * g : g * o,
        O = i.print ? d + (l - d) * _ : _ * s;
      (f[m].push(e.vertex(v, E, D, O, i.layer ?? -1)),
        i.both &&
          p[m].push(
            e.vertex(
              [v[0] - E[0] * 4e-4, v[1] - E[1] * 4e-4, v[2] - E[2] * 4e-4],
              [-E[0], -E[1], -E[2]],
              D,
              O,
              i.layer ?? -1,
            ),
          ));
    }
  }
  for (let r = 0; r < n; r++)
    for (let n = 0; n < t; n++) {
      let t = f[r][n],
        a = f[r][n + 1],
        o = f[r + 1][n + 1],
        s = f[r + 1][n];
      if ((e.triangle(t, a, o), e.triangle(t, o, s), i.both)) {
        let t = p[r][n],
          i = p[r][n + 1],
          a = p[r + 1][n + 1],
          o = p[r + 1][n];
        (e.triangle(t, a, i), e.triangle(t, o, a));
      }
    }
}
function f(e, t, n, r) {
  return t === `back`
    ? e.at(0, 0, -r)
    : t === `left`
      ? e.at(0, 0, -w, -Math.PI / 2)
      : t === `right`
        ? e.at(n, 0, -r, Math.PI / 2)
        : e.at(n, 0, -w, Math.PI);
}
function p(e, t, n, r, i, a, o = 0) {
  let s = E(
    t,
    n,
    a.flatMap((e) => [e[0], e[1]]),
  );
  for (let t = 0; t + 1 < s.length; t++) {
    let n = (s[t] + s[t + 1]) / 2,
      c = a.filter((e) => e[0] < n && e[1] > n),
      l = E(
        r,
        i,
        c.flatMap((e) => [e[2], e[3]]),
      );
    for (let n = 0; n + 1 < l.length; n++) {
      let r = (l[n] + l[n + 1]) / 2;
      c.some((e) => e[2] < r && e[3] > r) ||
        e.quad([s[t], l[n], o], [s[t + 1], l[n], o], [s[t + 1], l[n + 1], o], [s[t], l[n + 1], o], {
          from: [s[t], l[n]],
        });
    }
  }
}
function m(e, t) {
  let { w: r, d: i, h: a } = t,
    o = c[t.id],
    u = n.find((e) => e.id === t.id).door,
    d = [...o.panes, [u[0], u[1], 0, o.doorHigh]];
  (t.floor.quad([0, 0, 0], [r, 0, 0], [r, 0, -i], [0, 0, -i]),
    t.ceiling.quad([0, a, -i], [r, a, -i], [r, a, -w], [0, a, -w]));
  let m = { left: i - w, right: i - w, back: r, front: r },
    g = d.map(([e, t, n, i]) => [r - t, r - e, n, i]);
  for (let e of [`left`, `right`, `back`, `front`]) {
    if (t.without?.includes(e)) continue;
    let n = m[e],
      o = e === `front` ? g : [],
      s = t.dado?.to ?? 0;
    if (
      (p(f(t.wall, e, r, i), 0, n, s, a, o),
      t.dado && (p(f(t.dado.finish, e, r, i), 0, n, 0, s, o), t.dado.rail))
    )
      for (let [a, c] of D(
        0,
        n,
        o.filter((e) => e[2] < s && e[3] > s),
      ))
        h(f(t.dado.rail, e, r, i), a, c, s, [
          [0, -0.03],
          [0.018, -0.025],
          [0.03, 0],
          [0.03, 0.018],
          [0, 0.022],
        ]);
    if (t.skirting)
      for (let [a, s] of D(
        0,
        n,
        o.filter((e) => e[2] < 0.1),
      ))
        h(f(t.skirting, e, r, i), a, s, 0, [
          [0.018, 0],
          [0.018, 0.11],
          [0.008, 0.13],
          [0, 0.135],
        ]);
    t.cornice &&
      h(f(t.cornice, e, r, i), 0, n, a, [
        [0, -0.14],
        [0.012, -0.135],
        [0.02, -0.1],
        [0.05, -0.05],
        [0.1, -0.02],
        [0.12, 0],
      ]);
  }
  let _ = t.reveal ?? e.use(`paint`, o.paint, 0.5);
  for (let [e, t, n, i] of d) {
    let a = -w,
      o = -s + 0.03;
    (_.quad([e, n, o], [e, n, a], [e, i, a], [e, i, o]),
      _.quad([t, n, a], [t, n, o], [t, i, o], [t, i, a]),
      _.quad([e, i, a], [t, i, a], [t, i, o], [e, i, o]),
      n > 0.02 && _.quad([e, n, o], [t, n, o], [t, n, a], [e, n, a]));
    let c = _.at(r, 0, -w, Math.PI),
      l = 0.07;
    for (let [a, o, s, u] of [
      [r - e, r - e + l, n, i + l],
      [r - t - l, r - t, n, i + l],
      [r - t, r - e, i, i + l],
    ])
      d.some(
        (r) =>
          r[0] < (e + t) / 2 &&
          r[1] > (e + t) / 2 &&
          Math.abs(r[3] - n) < 0.3 &&
          s === n &&
          u - s < 0.1,
      ) || c.slab(a, o, s, u, 0, 0.018, { skip: [`back`] });
    n > 0.02 && c.slab(r - t - l, r - e + l, n - 0.05, n, 0, 0.05, { skip: [`back`] });
  }
  for (let [t, n, r, i] of d) e.opening(t, n, r, i);
  l(e, t.id, i);
}
function h(e, t, n, r, i) {
  e.moulding([t, 0], [n, 0], r, i);
}
function g(e, t, n, r, i, a = {}) {
  let { kind: o = `globe`, radius: s = 0.15, rgb: c = k, power: l = 30 } = a,
    u = a.metal ?? e.use(`brass`, O),
    d = e.lamp(c);
  if (
    (u.tube(
      [
        [t, n + s * (o === `dome` ? 0.9 : 1.05), r],
        [t, i, r],
      ],
      0.006,
      6,
    ),
    u.lathe(
      t,
      i - 0.035,
      r,
      [
        [0.012, 0],
        [0.05, 0.012],
        [0.06, 0.035],
      ],
      14,
    ),
    o === `globe`)
  )
    (d.lathe(t, n, r, M(s, 9), 18),
      u.lathe(
        t,
        n + s * 0.93,
        r,
        [
          [s * 0.42, 0],
          [s * 0.42, 0.02],
          [s * 0.2, 0.05],
          [0.01, 0.06],
        ],
        14,
      ));
  else if (o === `school`)
    (d.lathe(
      t,
      n,
      r,
      [
        [0.001, -s * 0.72],
        [s * 0.5, -s * 0.68],
        [s * 0.92, -s * 0.42],
        [s, -s * 0.05],
        [s * 0.86, s * 0.25],
        [s * 0.55, s * 0.48],
        [s * 0.4, s * 0.62],
        [s * 0.38, s * 0.95],
      ],
      20,
    ),
      u.lathe(
        t,
        n + s * 0.9,
        r,
        [
          [s * 0.44, 0],
          [s * 0.44, 0.035],
          [s * 0.15, 0.06],
          [0.01, 0.07],
        ],
        14,
      ));
  else {
    let i = a.shade ?? e.use(`enamel`, [40, 66, 58]),
      c =
        o === `dome`
          ? [
              [s, -s * 0.12],
              [s * 0.97, s * 0.12],
              [s * 0.8, s * 0.45],
              [s * 0.45, s * 0.72],
              [s * 0.18, s * 0.86],
              [s * 0.16, s * 1.05],
              [0.01, s * 1.08],
            ]
          : [
              [s, -s * 0.1],
              [s * 0.3, s * 0.7],
              [s * 0.24, s * 0.95],
              [0.01, s],
            ];
    (i.lathe(t, n, r, c, 22),
      e.use(`enamel`, [244, 240, 228]).lathe(
        t,
        n - 0.002,
        r,
        [...c]
          .reverse()
          .slice(2)
          .map(([e, t]) => [Math.max(0.001, e - 0.003), t]),
        22,
      ),
      d.lathe(t, n + s * 0.1, r, M(s * 0.28, 6), 10));
  }
  let f = s * (o === `globe` || o === `school` ? 1.5 : 1.2);
  if (
    (e.light(
      t,
      n - s * (o === `globe` ? 1.02 : o === `school` ? 0.75 : 0.02),
      r,
      f,
      f,
      c,
      ((l * 0.0225) / (f * f)) * 10,
    ),
    o === `globe` || o === `school`)
  ) {
    for (let i of [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
    ])
      e.light(
        t + i[0] * s * 1.02,
        n,
        r + i[2] * s * 1.02,
        f,
        f,
        c,
        ((l * 0.0225) / (f * f)) * 7,
        i,
      );
    e.light(t, n + s * 1.2, r, f, f, c, ((l * 0.0225) / (f * f)) * 4, [0, 1, 0]);
  }
}
function _(e, t, n, r, i, a, o, s = j) {
  (e
    .use(`enamel`, [236, 238, 238])
    .slab(t - i / 2 - 0.03, t + i / 2 + 0.03, n - 0.06, n, r - a / 2 - 0.03, r + a / 2 + 0.03, {
      skip: [`top`],
    }),
    e
      .lamp(s)
      .quad(
        [t - i / 2, n - 0.062, r - a / 2],
        [t + i / 2, n - 0.062, r - a / 2],
        [t + i / 2, n - 0.062, r + a / 2],
        [t - i / 2, n - 0.062, r + a / 2],
      ),
    e.light(t, n - 0.066, r, i, a, s, o));
}
function v(e, t, n, r, i, a = k) {
  (e.use(`enamel`, [240, 238, 232]).lathe(
    t,
    n - 0.012,
    r,
    [
      [0.045, 0.012],
      [0.05, 0],
      [0.07, 0],
      [0.075, 0.012],
    ],
    16,
  ),
    e
      .lamp(a)
      .quad(
        [t - 0.035, n - 0.004, r - 0.035],
        [t + 0.035, n - 0.004, r - 0.035],
        [t + 0.035, n - 0.004, r + 0.035],
        [t - 0.035, n - 0.004, r + 0.035],
      ),
    e.light(t, n - 0.014, r, 0.1, 0.1, a, i));
}
function y(e, t, n, r, i, a, o = 0.74) {
  (i.lathe(
    t,
    o - 0.025,
    n,
    [
      [0.01, 0],
      [r - 0.006, 0],
      [r, 0.006],
      [r, 0.019],
      [r - 0.006, 0.025],
    ],
    28,
  ),
    i.disc(t, o, n, r - 0.006, 28),
    a.lathe(
      t,
      0,
      n,
      [
        [0.21, 0],
        [0.21, 0.012],
        [0.12, 0.03],
        [0.035, 0.06],
        [0.028, 0.1],
        [0.028, o - 0.08],
        [0.06, o - 0.045],
        [0.12, o - 0.026],
      ],
      18,
    ),
    e.solid(t - r * 0.8, n - r * 0.8, t + r * 0.8, n + r * 0.8, o));
}
function b(e, t, n, r, i, a = i) {
  let o = i.at(t, 0, n, r);
  a.at(t, 0, n, r).lathe(
    0,
    0.435,
    0,
    [
      [0.01, 0],
      [0.19, 0],
      [0.2, 0.01],
      [0.2, 0.022],
      [0.185, 0.03],
      [0.12, 0.024],
      [0.001, 0.022],
    ],
    20,
  );
  for (let [e, t] of [
    [-1, 1],
    [1, 1],
  ])
    o.tube(
      [
        [e * 0.145, 0.44, t * 0.13],
        [e * 0.165, 0.2, t * 0.165],
        [e * 0.18, 0, t * 0.195],
      ],
      0.0145,
      7,
    );
  let s = [];
  for (let e = 0; e <= 14; e++) {
    let t = (e / 14) * 2 - 1,
      n = 1 - Math.abs(t) ** 3.2;
    s.push([t * 0.19 * (1 - 0.1 * n), 0.44 + n * 0.46, -0.155 - n * 0.075]);
  }
  (o.tube(
    [[-0.175, 0, -0.22], [-0.18, 0.22, -0.18], ...s, [0.18, 0.22, -0.18], [0.175, 0, -0.22]],
    0.0145,
    7,
  ),
    o.tube(
      s.slice(1, 14).map(([e, t, n]) => [e * 0.62, 0.44 + (t - 0.44) * 0.78, n + 0.012]),
      0.011,
      6,
    ),
    o.tube(
      Array.from({ length: 17 }, (e, t) => {
        let n = (t / 16) * Math.PI * 2;
        return [Math.sin(n) * 0.155, 0.21, Math.cos(n) * 0.155];
      }),
      0.009,
      5,
    ));
}
function x(e, t, n, r, i, a) {
  (i.lathe(
    t,
    r - 0.07,
    n,
    [
      [0.15, 0],
      [0.17, 0.008],
      [0.178, 0.03],
      [0.17, 0.055],
      [0.14, 0.068],
      [0.08, 0.074],
      [0.001, 0.076],
    ],
    22,
  ),
    a.lathe(
      t,
      r - 0.085,
      n,
      [
        [0.05, 0],
        [0.165, 0.004],
        [0.17, 0.018],
      ],
      18,
    ));
  for (let e = 0; e < 4; e++) {
    let i = (e * Math.PI) / 2 + Math.PI / 4,
      o = Math.sin(i),
      s = Math.cos(i);
    a.tube(
      [
        [t + o * 0.11, r - 0.08, n + s * 0.11],
        [t + o * 0.2, 0, n + s * 0.2],
      ],
      0.014,
      7,
    );
  }
  (a.tube(
    Array.from({ length: 19 }, (e, r) => {
      let i = (r / 18) * Math.PI * 2;
      return [t + Math.sin(i) * 0.178, 0.24, n + Math.cos(i) * 0.178];
    }),
    0.009,
    6,
  ),
    e.solid(t - 0.18, n - 0.18, t + 0.18, n + 0.18, r));
}
function S(e, t, n, i, a, o, s, c, l = {}) {
  let { mat: u = 0, bar: d = 0.025, z: f = 0 } = l,
    p = i / 2 + u,
    m = a / 2 + u;
  (u &&
    e
      .use(`paper`, [246, 243, 234])
      .quad(
        [t - p, n - m, f + 0.012],
        [t + p, n - m, f + 0.012],
        [t + p, n + m, f + 0.012],
        [t - p, n + m, f + 0.012],
      ),
    e.use(`paper`, r, 0.5).card(t, n, f + (u ? 0.0135 : 0.012), i, a, o, s));
  for (let e of [-1, 1])
    (c.slab(
      t + e * p + (e < 0 ? -d : 0),
      t + e * p + (e < 0 ? 0 : d),
      n - m - d,
      n + m + d,
      f,
      f + 0.024,
      { skip: [`back`] },
    ),
      c.slab(
        t - p,
        t + p,
        n + e * m + (e < 0 ? -d : 0),
        n + e * m + (e < 0 ? 0 : d),
        f,
        f + 0.024,
        { skip: [`back`] },
      ));
}
function C(e, t, n, r, i, a, o) {
  let s = e.at(t, n, r, i),
    c = s.use(`plastic`, [36, 37, 40]);
  (c.box(0, 0, 0, 0.4, 0.09, 0.4),
    s.use(`steel`).slab(-0.17, 0.17, 0.03, 0.06, 0.2, 0.203, { bevel: 0 }),
    c.lathe(
      0,
      0.09,
      -0.04,
      [
        [0.09, 0],
        [0.09, 0.01],
        [0.02, 0.02],
        [0.018, 0.12],
      ],
      12,
    ));
  let l = s.at(0, 0.27, -0.03, 0, 0.28);
  (l.use(`plastic`, [30, 31, 33], 0.5).box(0, -0.12, -0.012, 0.36, 0.25, 0.022),
    a
      ? l.use(`paper`, [150, 156, 164], 0).screen().card(0, 0.005, 5e-4, 0.33, 0.21, a, o)
      : l
          .use(`plain`, [24, 40, 60], 0.9)
          .quad(
            [-0.165, -0.1, 5e-4],
            [0.165, -0.1, 5e-4],
            [0.165, 0.11, 5e-4],
            [-0.165, 0.11, 5e-4],
          ),
    c.box(0.29, 0, 0.02, 0.14, 0.13, 0.2),
    s.use(`paper`).slab(0.24, 0.34, 0.13, 0.17, 0.03, 0.032, { bevel: 0 }));
}
var w, T, E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    (i(),
      a(),
      u(),
      t(),
      (w = o),
      (T = (e, t) => [
        e[1] * t[2] - e[2] * t[1],
        e[2] * t[0] - e[0] * t[2],
        e[0] * t[1] - e[1] * t[0],
      ]),
      (E = (e, t, n) =>
        [...new Set([e, t, ...n.filter((n) => n > e + 1e-4 && n < t - 1e-4)])].sort(
          (e, t) => e - t,
        )),
      (D = (e, t, n) => {
        let r = e,
          i = [];
        for (let e of [...n].sort((e, t) => e[0] - t[0]))
          (e[0] > r + 0.02 && i.push([r, e[0]]), (r = Math.max(r, e[1])));
        return (t > r + 0.02 && i.push([r, t]), i);
      }),
      (O = [222, 246, 250]),
      (k = [255, 206, 150]),
      (A = [255, 238, 214]),
      (j = [232, 244, 255]),
      (M = (e, t, n = 1) =>
        Array.from({ length: t + 1 }, (r, i) => {
          let a = -Math.PI / 2 + (i / t) * Math.PI;
          return [Math.max(5e-4, Math.cos(a) * e), Math.sin(a) * e * n];
        })));
  }))();
}
export {
  x as _,
  k as a,
  v as c,
  N as d,
  _ as f,
  m as g,
  y as h,
  A as i,
  f as l,
  p as m,
  w as n,
  h as o,
  g as p,
  O as r,
  b as s,
  j as t,
  S as u,
  d as v,
  C as y,
};
