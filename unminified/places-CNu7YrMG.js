import { n as e, t } from "./rolldown-runtime-7wO0g93q.js";
import { D as n, x as r, y as i } from "./places-DOSoHGu0.js";
import { bt as a, xt as o } from "./places-CnBW9m4_.js";
import { r as s, t as c } from "./places-CMPmu29T.js";
import { n as l, t as u } from "./places-By1af1e3.js";
import {
  c as d,
  d as f,
  f as p,
  g as m,
  h,
  i as g,
  l as _,
  n as v,
  o as y,
  p as b,
  r as x,
  s as S,
  u as C,
} from "./places-pieNMeot.js";
function w(e, t, n = !1, r) {
  let i = e.pen(`solid`),
    a = t.length,
    o = t[0].length,
    s = (e) => (n ? Math.max(0, Math.min(o - 1, e)) : (e + o) % o),
    c = t.map((e, n) =>
      e.map((c, l) => {
        let u = e[s(l - 1)],
          d = e[s(l + 1)],
          f = t[Math.max(0, n - 1)][l],
          p = t[Math.min(a - 1, n + 1)][l],
          m = d[0] - u[0],
          h = d[1] - u[1],
          g = d[2] - u[2],
          _ = p[0] - f[0],
          v = p[1] - f[1],
          y = p[2] - f[2],
          b = h * y - g * v,
          x = g * _ - m * y,
          S = m * v - h * _,
          C = Math.hypot(b, x, S);
        return (
          C < 1e-9 &&
            ((b = _), (x = v), (S = y), (C = Math.hypot(b, x, S) || 1), n === 0 && (C = -C)),
          r && i.shade(r(n, l)),
          i.vertex(c[0], c[1], c[2], b / C, x / C, S / C, (l / o) * 1.2, n * 0.2)
        );
      }),
    );
  for (let e = 0; e + 1 < a; e++)
    for (let t = 0; t < (n ? o - 1 : o); t++) {
      let n = (t + 1) % o;
      i.quad(c[e][t], c[e][n], c[e + 1][n], c[e + 1][t]);
    }
}
function ee(e, t, n, r = {}) {
  let i = e.lod === 0,
    a = i ? (r.sides ?? 14) : 6,
    o = r.arc,
    s = i ? (r.folds ?? 0) : 0,
    c = r.deep ?? 0.08,
    l = o ? a + 1 : a,
    u = (e) => (o ? o[0] + ((o[1] - o[0]) * e) / a : (e / a) * Math.PI * 2),
    d = o ? [...t] : [[t[0][0], 0.004, 0.004, t[0][3], t[0][4]], ...t];
  w(
    e,
    d.map(([e, i, a, o = 0, d = 0], f) =>
      Array.from({ length: l }, (l, p) => {
        let m = u(p),
          h = 1 - f / t.length,
          g = s ? 1 + c * h * Math.sin(m * s + (r.twist ?? 0) * f) : 1;
        return [(o + Math.sin(m) * i * g) * n, e * n, (d + Math.cos(m) * a * g) * n];
      }),
    ),
    !!o,
    s
      ? (e, t) => {
          let n = u(t),
            i = o ? e : e - 1;
          return 0.74 + 0.26 * Math.sin(n * s + (r.twist ?? 0) * i) + 0.12 * (e / d.length);
        }
      : void 0,
  );
}
function T(e, t, n, r = 8, i = 0) {
  let a = e.lod === 0 ? r : 4,
    o = t.length - 1,
    s = e.lod === 0 ? i : 0,
    c = t.map((e, r) => {
      let i = t[Math.max(0, r - 1)],
        c = t[Math.min(o, r + 1)],
        l = c[0] - i[0],
        u = c[1] - i[1],
        d = c[2] - i[2],
        f = Math.hypot(l, u, d) || 1;
      ((l /= f), (u /= f), (d /= f));
      let p = -d,
        m = l,
        h = Math.hypot(p, m);
      h < 0.2 ? ((p = 1), (m = 0)) : ((p /= h), (m /= h));
      let g = p * l + m * d,
        _ = p - l * g,
        v = -u * g,
        y = m - d * g,
        b = Math.hypot(_, v, y);
      ((_ /= b), (v /= b), (y /= b));
      let x = u * y - d * v,
        S = d * _ - l * y,
        C = l * v - u * _;
      return Array.from({ length: a }, (t, i) => {
        let o = (i / a) * Math.PI * 2,
          c = e[3] * (s ? 1 + 0.13 * Math.sin(o * s + r * 0.5) : 1),
          l = Math.cos(o) * c,
          u = Math.sin(o) * c;
        return [(e[0] + _ * l + x * u) * n, (e[1] + v * l + S * u) * n, (e[2] + y * l + C * u) * n];
      });
    }),
    l = (e) => c[e].map(() => [t[e][0] * n, t[e][1] * n, t[e][2] * n]);
  w(
    e,
    [l(0), ...c, l(o)],
    !1,
    s ? (e, t) => 0.72 + 0.28 * Math.sin((t / a) * Math.PI * 2 * s + (e - 1) * 0.5) : void 0,
  );
}
function E(e, t, n, r, i, a, o, s = 1) {
  let c = Math.max(i, a, o) * s > 0.3,
    l = e.lod > 0 ? 3 : c ? 6 : 4;
  ee(
    e,
    Array.from({ length: l + 1 }, (e, s) => {
      let c = (s / l - 0.5) * Math.PI,
        u = Math.max(0.02, Math.cos(c));
      return [n + Math.sin(c) * a, i * u, o * u, t, r];
    }),
    s,
    { sides: c ? 10 : 7 },
  );
}
function D(e, t, n) {
  let r = (n.step ?? 0.12) / 2;
  if (n.gown)
    ee(
      e,
      [
        [0, 0.34, 0.28, 0, -0.02],
        [0.12, 0.3, 0.25],
        [0.5, 0.24, 0.19],
        [0.9, 0.2, 0.15],
        [1.08, 0.17, 0.13],
        [1.25, 0.2, 0.14],
        [1.38, 0.2, 0.13],
        [1.46, 0.14, 0.09],
        [1.5, 0.06, 0.06],
      ],
      t,
      { sides: 40, folds: 11, deep: 0.15, twist: 0.22 },
    );
  else {
    for (let n of [-1, 1]) {
      let i = n < 0 ? r : -r,
        a = n * 0.1;
      (T(
        e,
        [
          [a, 0.04, i, 0.058],
          [a, 0.16, i - 0.005, 0.052],
          [a, 0.34, i - 0.015, 0.072],
          [a, 0.5, i * 0.7, 0.062],
          [a * 0.95, 0.7, i * 0.3, 0.082],
          [a * 0.9, 0.94, 0, 0.1],
        ],
        t,
      ),
        T(
          e,
          [
            [a, 0.045, i - 0.06, 0.04],
            [a, 0.05, i, 0.052],
            [a * 1.15, 0.04, i + 0.13, 0.045],
            [a * 1.2, 0.03, i + 0.2, 0.02],
          ],
          t,
        ));
    }
    ee(
      e,
      [
        [0.9, 0.185, 0.13],
        [1, 0.18, 0.128],
        [1.12, 0.178, 0.125],
        [1.26, 0.21, 0.14, 0, 0.01],
        [1.38, 0.215, 0.13],
        [1.46, 0.17, 0.1],
        [1.5, 0.07, 0.065],
      ],
      t,
    );
  }
  if (
    (n.coat &&
      ee(
        e,
        [
          [0.46, 0.27, 0.22, 0, -0.03],
          [0.7, 0.235, 0.18, 0, -0.01],
          [0.98, 0.195, 0.145],
          [1.1, 0.192, 0.14],
          [1.28, 0.226, 0.152],
          [1.42, 0.225, 0.135],
          [1.49, 0.1, 0.08],
        ],
        t,
        { sides: 36, folds: 9, deep: 0.09 },
      ),
    n.cloak)
  ) {
    let n = [
        [0.2, 0.4, 0.3, 0, -0.1],
        [0.6, 0.36, 0.27, 0, -0.08],
        [1, 0.31, 0.23, 0, -0.05],
        [1.3, 0.28, 0.19, 0, -0.02],
        [1.45, 0.22, 0.14],
        [1.53, 0.1, 0.1, 0, -0.01],
      ],
      r = e.lod === 0 ? 34 : 5,
      i = 0.75,
      a = Math.PI * 2 - 1.5,
      o = n.map(([o, s, c, l = 0, u = 0], d) => {
        let f = (t) => (e.lod ? 1 : 1 + 0.11 * (1 - d / n.length) * Math.sin(t * 9 + d * 0.2)),
          p = (e, n) => [(l + Math.sin(e) * s * n) * t, o * t, (u + Math.cos(e) * c * n) * t];
        return [
          ...Array.from({ length: r + 1 }, (e, t) => {
            let n = i + (a * t) / r;
            return p(n, f(n));
          }),
          ...Array.from({ length: r + 1 }, (e, t) => {
            let n = i + a - (a * t) / r;
            return p(n, f(n) - 0.09);
          }),
        ];
      }),
      s = (e, t) => {
        let n = t > r ? 2 * r + 1 - t : t;
        return t > r ? 0.45 : 0.72 + 0.28 * Math.sin((i + (a * n) / r) * 9 + (e - 1) * 0.2);
      };
    w(
      e,
      [
        o[0].map((e, t) => {
          let n = o[0][2 * r + 1 - t];
          return [(e[0] + n[0]) / 2, e[1], (e[2] + n[2]) / 2];
        }),
        ...o,
      ],
      !1,
      e.lod ? void 0 : s,
    );
  }
  if (n.coat && e.lod === 0) {
    for (let n of [-1, 1])
      T(
        e,
        [
          [n * 0.05, 0.6, 0.165, 0.02],
          [n * 0.045, 0.9, 0.15, 0.022],
          [n * 0.06, 1.15, 0.152, 0.026],
          [n * 0.095, 1.36, 0.135, 0.034],
          [n * 0.07, 1.48, 0.075, 0.026],
        ],
        t,
        6,
      );
    for (let n = 0; n < 6; n++)
      E(e, 0, 0.86 + n * 0.085, 0.15 - Math.abs(n - 3) * 0.002, 0.009, 0.009, 0.008, t);
    E(e, 0, 1.46, 0.07, 0.03, 0.045, 0.022, t);
  }
  if (
    (T(
      e,
      [
        [0, 1.46, 0, 0.06],
        [0, 1.52, 0.005, 0.054],
        [0, 1.58, 0.015, 0.054],
      ],
      t,
    ),
    ee(
      e,
      [
        [1.53, 0.02, 0.03, 0, 0.03],
        [1.555, 0.048, 0.062, 0, 0.025],
        [1.6, 0.066, 0.086, 0, 0.015],
        [1.66, 0.074, 0.096, 0, 0.005],
        [1.72, 0.074, 0.098, 0, 0],
        [1.77, 0.056, 0.076, 0, -0.005],
        [1.8, 0.012, 0.016, 0, -0.01],
      ],
      t,
      { sides: 12 },
    ),
    e.lod === 0)
  ) {
    T(
      e,
      [
        [0, 1.675, 0.094, 0.008],
        [0, 1.64, 0.112, 0.014],
        [0, 1.625, 0.1, 0.01],
      ],
      t,
      5,
    );
    for (let n of [-1, 1]) E(e, n * 0.072, 1.65, -0.005, 0.016, 0.04, 0.03, t);
    E(e, 0, 1.66, -0.075, 0.06, 0.075, 0.05, t);
  }
  if (n.hat === `tricorn`) {
    ee(
      e,
      [
        [1.735, 0.085, 0.105],
        [1.8, 0.076, 0.09],
        [1.835, 0.05, 0.06],
        [1.84, 0.005, 0.005],
      ],
      t,
      { sides: 12 },
    );
    let n = (e, n, r) =>
      Array.from({ length: 15 }, (i, a) => {
        let o = (a / 15) * Math.PI * 2,
          s = 0.5 + 0.5 * Math.cos(o * 3);
        return [
          Math.sin(o) * (n + 0.07 * s) * t,
          (e + r * (1 - s)) * t,
          Math.cos(o) * (n + 0.09 * s) * t,
        ];
      });
    w(e, [n(1.728, 0.062, 0), n(1.735, 0.13, 0.05), n(1.765, 0.135, 0.075), n(1.75, 0.068, 0)]);
  }
  n.arms.forEach((n, r) => {
    let i = r ? 1 : -1,
      [a, o, s] = n;
    T(
      e,
      [
        [i * 0.17, 1.43, -0.005, 0.062],
        [i * 0.215, 1.38, 0, 0.066],
        [a[0], a[1], a[2], 0.052],
        [o[0], o[1], o[2], 0.036],
      ],
      t,
    );
    let c = s ?? [
      o[0] + (o[0] - a[0]) * 0.3,
      o[1] + (o[1] - a[1]) * 0.3,
      o[2] + (o[2] - a[2]) * 0.3,
    ];
    T(
      e,
      [
        [o[0], o[1], o[2], 0.032],
        [(o[0] + c[0]) / 2, (o[1] + c[1]) / 2, (o[2] + c[2]) / 2, 0.042],
        [c[0], c[1], c[2], 0.02],
      ],
      t,
      6,
    );
  });
}
function O(e, t, n, r, i) {
  T(
    e,
    [
      [t[0], t[1], t[2], r],
      [n[0], n[1], n[2], r * 0.7],
    ],
    i,
    5,
  );
}
function k(e, t, n, r, i) {
  if (e.lod > 0) return;
  let a = i > 0.6 ? 22 : 12,
    o = (Math.PI * i) / a;
  for (let s = 0; s < a; s++) {
    let c = (s / a) * Math.PI * 2,
      l = Math.sin(c),
      u = Math.cos(c),
      d = (e, a, o) => [t + l * (i + a) + u * e, n + u * (i + a) - l * e, r + o],
      f = i * 0.2,
      p = 0.05 + 0.05 * i;
    (e.face([d(-o, 0, 0), d(o * 0.6, -f, 0), d(o * 1.5, 0, p)]),
      e.face([d(-o, 0, 0), d(o * 1.5, 0, p), d(o * 0.6, f, 0)]));
  }
}
function te(e, t, n, r, i, a) {
  if (e.lod > 0) return;
  let o = Array.from({ length: 10 }, (e, a) => {
    let o = (a / 10) * Math.PI * 2,
      s = a % 2 ? i * 0.42 : i;
    return [t - Math.sin(o) * s, n + Math.cos(o) * s, r];
  });
  o.forEach((i, s) => e.face([i, o[(s + 1) % 10], [t, n, r + a]]));
}
function ne(e, t) {
  let n = e.at(0, 0.15, 0),
    r = n.use(xe),
    i = n.use(Se);
  if (t === 2) {
    for (let e of Oe(0.1)) r.prism(e, -0.3, 12.35);
    let e = 12.35;
    for (let [t, n] of [
      [0, 0],
      [M * 2, Math.PI],
    ])
      r.at(0, 0, t ? -2.65 : M, n).face([
        [-4.57, e, 0],
        [-2.742, 13.65, 0],
        [0, 14.32, 0],
        [j * 0.6, 13.65, 0],
        [j, e, 0],
        [A, e, 0],
        [A, ve, 0],
        [-8.6, ve, 0],
        [-8.6, e, 0],
      ]);
    for (let t of [-1, 1])
      r.at(t * A, 0, 0, (-t * Math.PI) / 2).face([
        [-2.65, e, 0],
        [M, e, 0],
        [M, ve, 0],
        [-2.65, ve, 0],
      ]);
    (r.use({ tint: [150, 146, 138] }).face([
      [-4.57, e, M],
      [-4.57, e, -2.65],
      [j, e, -2.65],
      [j, e, M],
    ]),
      r.box(0, ve, 0, 18.9, 1.0500000000000007, 7),
      r.box(0, ye, 0, A * 2 - 0.2, 4.600000000000001, M * 2 - 0.2, [`bottom`]));
    return;
  }
  for (let e of Oe(0.32)) r.prism(e, -0.3, 0.62, { top: Se });
  for (let e of Oe(0.18)) r.prism(e, 0.62, 2.68, { top: !1 });
  let a = Oe(0).map((e) => e);
  for (let e of a)
    (i.sweep(
      e,
      0.62,
      [
        [0.34, 0],
        [0.3, 0.1],
        [0.24, 0.14],
        [0.22, 0.26],
        [0.18, 0.3],
      ],
      { closed: !0 },
    ),
      i.sweep(
        e,
        2.64,
        [
          [0.18, 0],
          [0.22, 0.05],
          [0.24, 0.14],
          [0.34, 0.24],
          [0.36, 0.36],
          [0.3, 0.44],
          [0, 0.47],
        ],
        { closed: !0 },
      ),
      i.sweep(
        e,
        me,
        [
          [0.16, 0],
          [0.17, 0.12],
          [0.1, 0.18],
          [0.09, 0.28],
          [0, 0.36],
        ],
        { closed: !0 },
      ),
      i.sweep(
        e,
        9.03,
        [
          [0, 0],
          [0.05, 0.02],
          [0.06, 0.2],
          [0.12, 0.24],
          [0.13, 0.36],
          [0.26, 0.5],
          [0.34, 0.56],
          [0.34, 0.68],
          [0.28, 0.74],
          [0, 0.76],
        ],
        { closed: !0 },
      ));
  for (let e of [0, 1]) {
    let t = e ? r.at(0, 0, -2.65, Math.PI) : r.at(0, 0, M);
    (t.wall(
      -8.6,
      A,
      0,
      ge,
      [{ x: -4.57, y: 0, w: j * 2, h: 14.32, head: `arch`, fill: `none`, trim: Se }],
      { thick: 0.04 },
    ),
      ae(t, i.at(0, 0, e ? -2.65 : M, e ? Math.PI : 0), e === 1));
  }
  for (let e of [-1, 1]) {
    let t = r.at(e * A, 0, 0, (-e * Math.PI) / 2);
    (t.wall(-2.65, M, 0, ge, []), oe(t, i.at(e * A, 0, 0, (-e * Math.PI) / 2)));
    let n = r.at(e * j, 0, 0, (e * Math.PI) / 2);
    (n.wall(-2.605, 2.605, 0, 9.76, []), se(n, i.at(e * j, 0, 0, (e * Math.PI) / 2), e));
  }
  ce(r, i);
  let o = De(A, M);
  (i.sweep(
    o,
    ge,
    [
      [0, 0],
      [0.06, 0.01],
      [0.07, 0.26],
      [0.12, 0.28],
      [0.13, 0.56],
      [0.18, 0.6],
      [0.24, 0.7],
      [0.24, 0.8],
      [0.02, 0.82],
    ],
    { closed: !0 },
  ),
    r.use(Ce).prism(o, _e, ve, { top: !1 }),
    i.cornice(
      [
        [0, M],
        [A, M],
        [A, -2.65],
        [-8.6, -2.65],
        [-8.6, M],
        [0, M],
      ],
      17.43,
      `modillion`,
      1.1,
    ),
    i.prism(De(9.5, 3.55), 18.44, 18.488),
    r.prism(De(8.48, 2.53), 18.48, be, { top: { surface: `roof.tar`, tint: [220, 220, 216] } }),
    i.sweep(
      De(8.48, 2.53),
      ye,
      [
        [0.3, 0],
        [0.3, 0.24],
        [0.2, 0.3],
        [0.16, 0.42],
        [0.02, 0.5],
      ],
      { closed: !0 },
    ),
    i.sweep(
      De(8.48, 2.53),
      21.88,
      [
        [0, 0],
        [0.08, 0.04],
        [0.12, 0.2],
        [0.3, 0.36],
        [0.4, 0.42],
        [0.4, 0.62],
        [0.34, 0.7],
        [-0.5, 0.86],
      ],
      { closed: !0 },
    ),
    r.upTo(0)?.stop([...Oe(0.3)[0], Oe(0.3)[0][0]]),
    r.upTo(0)?.stop([...Oe(0.3)[1], Oe(0.3)[1][0]]));
}
function re(e, t, n, r, i, a, o = () => !0) {
  let s = e.upTo(0);
  if (!s) return;
  let c = s.use({ surface: `stone.marble`, tint: [186, 184, 176], wear: 0.6 }),
    l = Math.round((i - r) / a),
    u = (i - r) / l,
    d = 0.011,
    f = 1.5,
    p = (e, t, n, r) =>
      c.face([
        [e, n, 0.004],
        [t, n, 0.004],
        [t, r, 0.004],
        [e, r, 0.004],
      ]);
  for (let e = 0; e <= l; e++) {
    let i = r + e * u;
    if (e && e < l) {
      let e = NaN;
      for (let r = t; r <= n + 1e-6; r += (n - t) / Math.ceil((n - t) / 0.25)) {
        let t = o(r, i);
        (t && Number.isNaN(e) && (e = r),
          (!t || r > n - 0.05) &&
            !Number.isNaN(e) &&
            (r - e > 0.3 && p(e, r, i - d, i + d), (e = NaN)));
      }
    }
    if (e < l)
      for (let r = t + (e % 2 ? f / 2 : f); r < n - 0.3; r += f)
        o(r, i + u / 2) &&
          o(r, i + u * 0.1) &&
          o(r, i + u * 0.9) &&
          p(r - d, r + d, i + d, i + u - d);
  }
}
function ie(e, t, n, r, i, a = !0) {
  let o = 0.13;
  a &&
    e
      .use(Ce)
      .box((t + n) / 2, r + o, 0.006, n - t - 2 * o, i - r - 2 * o, 0.012, [
        `back`,
        `left`,
        `right`,
        `top`,
        `bottom`,
      ]);
  for (let [a, s, c, l] of [
    [t, n, r, r + o],
    [t, n, i - o, i],
    [t, t + o, r + o, i - o],
    [n - o, n, r + o, i - o],
  ])
    e.box((a + s) / 2, c, 0.04, s - a, l - c, 0.08, [`back`]);
}
function ae(e, t, n) {
  for (let [e, n, r] of [
    [0.5, 0.1, 0],
    [0.26, 0.15, 0.5],
    [0.1, 0.22, 0.76],
  ])
    t.arch(0, he, j * 2 + r * 2, j + r, { ring: e, out: n });
  let r = t.upTo(0);
  if ((t.box(0, 14.32 - 0.28, 0.2, 0.95, 1.52, 0.5), r)) {
    (r.box(0, 13.98, 0.28, 0.78, 1.2, 0.6), ue(r.at(0, 14.22, 0.62)));
    for (let e of [-1, 1]) de(r.at(0, he, 0.03), e);
    for (let e = 0; e < 13; e++) {
      let t = -8.6 + ((e + 0.5) * A * 2) / 13;
      if (e % 2) {
        te(r, t, 33.599999999999994 / 2 - 0.06, 0.01, 0.36, 0.09);
        for (let e of [-1, 1]) te(r, t + e * 0.52, 17.019999999999996, 0.01, 0.13, 0.05);
      } else
        (k(r, t, 33.599999999999994 / 2 - 0.06, 0.02, 0.4),
          le(r.at(t, 33.599999999999994 / 2 - 0.06, 0.01)));
    }
  }
  for (let e of [-1, 1]) {
    let i = (e * 13.17) / 2,
      a = 4.029999999999999 / 2 - 0.42,
      o = e * 7.3;
    if (
      (ie(t, o - 1.05, o + 1.05, 10.17, 14.93),
      r && fe(r.at(o, 10.47, 0.02), e * (n ? -1 : 1) > 0),
      !n)
    ) {
      (ie(t, i - a, i + a, 3.85, 8.65),
        re(t.at(0, 0, 0.011), i - a + 0.14, i + a - 0.14, 3.98, 8.52, 0.72),
        re(
          t.at(0, 0, 0.181),
          i - 4.029999999999999 / 2 - 0.17,
          i + 4.029999999999999 / 2 + 0.17,
          0.95,
          2.64,
          0.56,
        ));
      continue;
    }
    let s = t.at(i, 0, 0),
      c = e < 0;
    if (
      (s.box(0, -0.3, 0.85, 2.9, 0.9, 1.75, [`bottom`, `back`]),
      s.box(0, 0.6, 0.78, 2.5, 2.1, 1.5, [`bottom`, `back`]),
      s.sweep(
        [
          [-1.25, 0],
          [-1.25, 1.53],
          [1.25, 1.53],
          [1.25, 0],
        ],
        2.64,
        [
          [0, 0],
          [0.06, 0.14],
          [0.16, 0.24],
          [0.18, 0.36],
          [0.1, 0.46],
          [-0.2, 0.47],
        ],
      ),
      s.box(0, 2.68, 0.78, 2.5, 0.46, 1.5, [`bottom`, `back`]),
      s.use(Ce).box(0, 3.15, 0.09, 3, 5.7, 0.16, [`back`]),
      pe(s.at(0, 3.14, 0.78), c),
      r)
    )
      for (let e of [-1, 1]) {
        let t = s.at(e * 0.98, 3.2, 0.14);
        (D(t.at(0, 0.1, 0), 2.45, {
          gown: !0,
          arms:
            e > 0
              ? [
                  [
                    [-0.26, 1.16, 0.02],
                    [-0.2, 1, 0.1],
                  ],
                  [
                    [0.3, 1.4, 0.02],
                    [0.22, 1.7, 0.05],
                  ],
                ]
              : [
                  [
                    [-0.3, 1.4, 0.02],
                    [-0.22, 1.7, 0.05],
                  ],
                  [
                    [0.26, 1.16, 0.02],
                    [0.2, 1, 0.1],
                  ],
                ],
        }),
          E(t, 0, 3.55, -0.06, 0.55, 1.1, 0.12));
      }
  }
  re(
    t,
    -8.57,
    8.57,
    9.81,
    ge,
    0.7,
    (e, t) =>
      Math.hypot(e, Math.max(0, t - he)) > 5.5200000000000005 &&
      !(Math.abs(e) > 6.2 && Math.abs(e) < 8.4 && t > 10.1 && t < 15),
  );
  for (let e of [-1, 1])
    re(
      t,
      e < 0 ? -8.57 : 4.6000000000000005,
      e < 0 ? -4.57 - 0.03 : 8.57,
      3.5,
      9.01,
      0.72,
      (e, t) =>
        n
          ? Math.abs(Math.abs(e) - 13.17 / 2) > 1.55
          : Math.abs(Math.abs(e) - 13.17 / 2) > 1.6 || t < 3.85 || t > 8.65,
    );
  let i = t.at(0, 0, -0.12),
    a = n ? Te : Ee;
  ie(i, -5.7, 5.7, 19.12, 21.78);
  for (let e of [-1, 1])
    (i.box(e * 7.15, 19, 0.09, 2.3, 2.9, 0.18, [`back`]),
      r &&
        (k(r.at(0, 0, 0.06), e * 7.15, 41 / 2 - 0.05, 0.08, 0.82),
        T(
          r.at(e * 7.15, 41 / 2 - 0.9, 0.12),
          [
            [-0.55, -0.25, 0, 0.05],
            [0, 0.05, 0.03, 0.09],
            [0.55, -0.25, 0, 0.05],
          ],
          1,
        )));
  r &&
    a.forEach((e, t) => {
      let n = 21.28 - t * 0.6;
      i.sign(0, n, 0.016, e.length * 0.285, 0.5, {
        text: e,
        letters: `roman`,
        ink: [92, 86, 76],
        board: null,
        raised: 0,
      });
    });
}
function oe(e, t) {
  (ie(t, -2.15, 2.15, 3.85, 8.65), ie(t, -2.15, 2.15, 10.17, 14.93));
  let n = t.upTo(0);
  if (n) {
    k(n, 0, 12.4, 0.05, 1);
    for (let e of [-1.4, 0, 1.4]) te(n, e, 33.599999999999994 / 2 - 0.06, 0.01, 0.36, 0.09);
  }
}
function se(e, t, n) {
  if (n < 0) {
    ie(t, -2.15, 2.15, 3.85, 8.65);
    let e = t.upTo(0)?.at(0, 0, 0.19);
    if (e) {
      (e.use(Se).box(0, 0.62, 0.03, 1.3, 2.05, 0.07, [`back`]),
        e.use(we).box(0, 0.62, 0.055, 0.92, 1.86, 0.09, [`back`]));
      for (let t of [0.85, 1.42, 1.99]) e.use(we).box(0, t, 0.11, 0.64, 0.36, 0.03, [`back`]);
    }
  } else ie(t, -2.15, 2.15, 3.85, 8.65);
}
function ce(e, t) {
  let n = e.lod === 0 ? 32 : 10,
    r = e.pen(`solid`),
    i = 2.63,
    a = (e, t, n) => [Math.cos(e) * n, he + Math.sin(e) * n, t],
    o = e.lod === 0 ? 4.7700000000000005 : j,
    s = [];
  for (let e = 0; e <= n; e++) {
    let t = (e / n) * Math.PI;
    (r.shade(0.62 - 0.12 * Math.sin(t)),
      s.push(
        [i, 0, -2.63].map((e) => {
          let n = a(t, e, o);
          return r.vertex(n[0], n[1], n[2], -Math.cos(t), -Math.sin(t), 0, e, t * j);
        }),
      ));
  }
  for (let e = 0; e < n; e++)
    for (let t of [0, 1]) r.quad(s[e][t], s[e + 1][t], s[e + 1][t + 1], s[e][t + 1]);
  if (e.lod > 0) return;
  let c = t.pen(`solid`),
    l = 0.26,
    u = (e, t, n, r, i) => {
      for (let s = 0; s < i; s++) {
        let l = e + ((t - e) * s) / i,
          u = e + ((t - e) * (s + 1)) / i;
        c.shade(0.74 - 0.1 * Math.sin(l));
        let d = (e, t, n, r, i, o) => {
          let s = a(e, t, n);
          return c.vertex(s[0], s[1], s[2], r, i, o, t, e * j);
        };
        (c.quad(
          d(l, r, j, -Math.cos(l), -Math.sin(l), 0),
          d(u, r, j, -Math.cos(u), -Math.sin(u), 0),
          d(u, n, j, -Math.cos(u), -Math.sin(u), 0),
          d(l, n, j, -Math.cos(l), -Math.sin(l), 0),
        ),
          c.shade(0.5),
          r < 2.62 &&
            c.quad(
              d(l, r, o, 0, 0, 1),
              d(u, r, o, 0, 0, 1),
              d(u, r, j, 0, 0, 1),
              d(l, r, j, 0, 0, 1),
            ),
          n > -2.62 &&
            c.quad(
              d(l, n, j, 0, 0, -1),
              d(u, n, j, 0, 0, -1),
              d(u, n, o, 0, 0, -1),
              d(l, n, o, 0, 0, -1),
            ));
      }
    };
  for (let e = 0; e <= 4; e++) {
    let t = -2.63 + (e * i * 2) / 4,
      n = Math.max(-2.63, t - l / 2),
      r = Math.min(i, t + l / 2);
    u(0, Math.PI, n, r, 33);
  }
  let d = l / 2 / j,
    f = (i * 2) / 4;
  for (let e = 0; e <= 11; e++)
    for (let n = 0; n < 4; n++) {
      let r = (e / 11) * Math.PI,
        i = -2.63 + n * f + l / 2,
        s = i + f - l;
      if ((u(Math.max(0, r - d), Math.min(Math.PI, r + d), i + 0.003, s - 0.003, 1), e < 11)) {
        let e = a(r + Math.PI / 11 / 2, (i + s) / 2, o - 0.03);
        E(t.at(e[0], e[1], e[2]), 0, 0, 0, 0.17, 0.17, 0.2);
      }
    }
}
function le(e) {
  for (let [t, n] of [
    [-0.22, -0.11],
    [0, -0.11],
    [0, 0.11],
    [0.22, 0.11],
  ])
    e.tube(
      [
        [t, 0.192, 0.03],
        [n, -0.192, 0.03],
      ],
      0.034,
      5,
    );
}
function ue(e) {
  (T(
    e,
    [
      [0, 0.02, 0, 0.1],
      [0, 0.3, 0.06, 0.17],
      [0, 0.6, 0.07, 0.16],
      [0, 0.8, 0.09, 0.09],
      [0.01, 0.92, 0.12, 0.085],
      [0.03, 0.97, 0.16, 0.05],
    ],
    1,
    10,
  ),
    T(
      e,
      [
        [0.03, 0.94, 0.18, 0.04],
        [0.07, 0.88, 0.27, 0.008],
      ],
      1,
      5,
    ));
  for (let t of [-1, 1]) {
    T(
      e,
      [
        [t * 0.1, 0.68, 0.03, 0.08],
        [t * 0.34, 0.98, 0, 0.075],
        [t * 0.5, 1.04, -0.02, 0.05],
      ],
      1,
      6,
    );
    for (let n = 0; n < 6; n++) {
      let r = 0.2 + n * 0.075;
      T(
        e,
        [
          [t * r, 0.78 + n * 0.055, -0.01, 0.06],
          [t * (r + 0.06), 0.48 + n * 0.03, -0.02, 0.062],
          [t * (r + 0.1), 0.16 + n * 0.07, -0.05, 0.02],
        ],
        1,
        5,
      );
    }
  }
  T(
    e,
    [
      [-0.44, 0.02, 0, 0.05],
      [0, 0, 0.05, 0.08],
      [0.44, 0.02, 0, 0.05],
    ],
    1,
    6,
  );
}
function de(e, t) {
  let n = (e, n, r, i) => {
    let a = (e * Math.PI) / 180,
      o = 5.62 + n;
    return [t * Math.cos(a) * o, Math.sin(a) * o, r, i];
  };
  T(
    e,
    [
      n(30, 0.42, 0.07, 0.25),
      n(35, 0.46, 0.09, 0.25),
      n(40, 0.5, 0.1, 0.17),
      n(44, 0.54, 0.11, 0.19),
      n(47.5, 0.57, 0.12, 0.2),
      n(50, 0.59, 0.11, 0.1),
    ],
    1,
    18,
    5,
  );
  for (let [t, r, i, a] of [
    [9, 0.12, 0.12, -0.06],
    [8, 0.42, 0.13, 0],
    [11, 0.62, 0.11, 0.05],
    [16, 0.76, 0.09, 0.07],
    [22, 0.84, 0.07, 0.08],
  ])
    T(
      e,
      [
        n(33, 0.4 + (r - 0.5) * 0.2, 0.09, 0.17),
        n(26, 0.42 + (r - 0.5) * 0.6 + a, 0.08, 0.17),
        n(18, r - a * 0.4, 0.06, 0.14),
        n(t + 4, r + a * 0.5, 0.04, i),
        n(t, r - 0.04, 0.01, 0.02),
      ],
      1,
      12,
      4,
    );
  for (let [t, r] of [
    [12, 0.3],
    [13.5, 0.55],
  ])
    T(
      e,
      [n(t, r, 0.05, 0.06), n(t - 2.4, r - 0.02, 0.04, 0.05), n(t - 4, r + 0.08, 0.02, 0.015)],
      1,
      6,
    );
  let r = n(53.5, 0.66, 0.12, 0);
  (E(e, r[0], r[1], 0.12, 0.13, 0.17, 0.13),
    E(e, r[0] + t * 0.09, r[1] + 0.03, 0.1, 0.12, 0.12, 0.12),
    T(e, [n(48, 0.42, 0.12, 0.075), n(54, 0.2, 0.14, 0.055), n(59, 0.32, 0.14, 0.04)], 1, 6),
    T(e, [n(56, 0.5, 0.14, 0.02), n(66, 0.34, 0.12, 0.035), n(69.5, 0.3, 0.1, 0.12)], 1, 6));
  let i = n(44, 0.72, 0.04, 0);
  for (let n = 0; n < 8; n++) {
    let r = n / 7;
    T(
      e,
      [
        [i[0], i[1] - r * 0.3, 0.03, 0.08],
        [i[0] + t * (0.55 + r * 0.35), i[1] + 0.62 - r * 0.85, 0.05, 0.1],
        [
          Math.min(1, (t * (i[0] + t * (1.35 - r * 0.1))) / 5.95) * 5.95 * t,
          i[1] + 0.9 - r * 1.9,
          0.01,
          0.03,
        ],
      ],
      1,
      6,
    );
  }
}
function fe(e, t) {
  for (let n = -3; n <= 3; n++)
    if (n) {
      let r = n * 0.085;
      if (
        (e.tube(
          [
            [Math.sin(r) * 0.5, 0.5, 0.05],
            [Math.sin(r) * 3.6, Math.cos(r) * 3.9, 0.05],
          ],
          0.035,
          5,
        ),
        t)
      )
        E(e, Math.sin(r) * 3.2, Math.cos(r) * 3.3, 0.05, 0.13, 0.42, 0.06);
      else
        for (let t = 0; t < 4; t++)
          E(
            e,
            Math.sin(r) * (2.1 + t * 0.45),
            Math.cos(r) * (2.2 + t * 0.46),
            0.06,
            0.11,
            0.2,
            0.05,
          );
    }
  if (
    (ee(
      e.at(0, 1.15, 0.05),
      [
        [0, 0.3, 0.14],
        [0.4, 0.37, 0.2],
        [0.9, 0.46, 0.24],
        [1.25, 0.43, 0.2],
        [1.42, 0.17, 0.12],
      ],
      1,
      { sides: 14 },
    ),
    ee(
      e.at(0, 2.6, 0.08),
      [
        [0, 0.2, 0.18],
        [0.12, 0.3, 0.24],
        [0.34, 0.29, 0.25],
        [0.5, 0.16, 0.16],
        [0.62, 0.03, 0.1],
      ],
      1,
      { sides: 12 },
    ),
    t)
  )
    (e.at(0.42, 0.42, 0.16).lathe(
      0,
      -0.3,
      0,
      [
        [0.36, 0],
        [0.36, 0.56],
      ],
      14,
    ),
      E(e, -0.5, 0.7, 0.12, 0.4, 0.52, 0.12));
  else {
    T(
      e,
      [
        [-0.75, 0.25, 0.08, 0.05],
        [-0.35, 0.3, 0.12, 0.16],
        [0.1, 0.55, 0.14, 0.26],
        [0.42, 0.8, 0.16, 0.32],
      ],
      1,
      10,
    );
    for (let t = 0; t < 6; t++)
      E(e, 0.5 + (t % 3) * 0.16, 0.72 + (t >> 1) * 0.15, 0.26, 0.13, 0.13, 0.13);
  }
}
function pe(e, t) {
  let n = 2.62;
  e.box(0, 0, 0, 1.5, 0.16, 1.1, [`bottom`]);
  let r = e.at(0, 0.16, 0);
  t
    ? (D(r, n, {
        coat: !0,
        cloak: !0,
        hat: `tricorn`,
        arms: [
          [
            [-0.3, 1.1, 0.08],
            [-0.05, 1.02, 0.26],
            [0.02, 1, 0.29],
          ],
          [
            [0.3, 1.1, 0.08],
            [0.06, 1.06, 0.27],
            [-0.01, 1.05, 0.3],
          ],
        ],
      }),
      O(r, [0, 1.06, 0.3], [0, 0.02, 0.34], 0.018, n),
      O(r, [-0.09, 0.98, 0.305], [0.09, 0.98, 0.305], 0.012, n))
    : (D(r, n, {
        coat: !0,
        cloak: !0,
        hat: `none`,
        arms: [
          [
            [-0.27, 1.12, 0.02],
            [-0.25, 0.88, 0.14],
          ],
          [
            [0.28, 1.14, 0.02],
            [0.16, 1.08, 0.22],
            [0.1, 1.1, 0.25],
          ],
        ],
      }),
      r.box(0.12 * n, 1.04 * n, 0.25 * n, 0.2 * n, 0.06 * n, 0.05 * n));
}
var A, j, M, me, he, ge, _e, ve, ye, be, xe, Se, Ce, we, Te, Ee, De, Oe, ke;
function Ae() {
  return (Ae = t(() => {
    (l(),
      (A = 8.6),
      (j = 4.57),
      (M = 2.65),
      (me = 3.1),
      (he = 9.75),
      (ge = 15.35),
      (_e = 16.15),
      (ve = 17.45),
      (ye = 18.5),
      (be = 22.5),
      (xe = { surface: `stone.marble`, tint: [226, 226, 221], wear: 0.42 }),
      (Se = { surface: `stone.marble`, tint: [235, 235, 231], wear: 0.36 }),
      (Ce = { surface: `stone.marble`, tint: [206, 206, 201], wear: 0.55 }),
      (we = { surface: `copper.brown`, tint: [150, 160, 140], wear: 0.6 }),
      (Te = [
        `TO COMMEMORATE THE ONE HUNDREDTH`,
        `ANNIVERSARY OF THE INAUGURATION OF`,
        `GEORGE WASHINGTON AS FIRST PRESIDENT`,
        `OF THE UNITED STATES`,
      ]),
      (Ee = [
        `LET US RAISE A STANDARD TO WHICH THE`,
        `WISE AND THE HONEST CAN REPAIR`,
        `THE EVENT IS IN THE HAND OF GOD`,
        `WASHINGTON`,
      ]),
      (De = (e, t) => [
        [-e, t],
        [e, t],
        [e, -t],
        [-e, -t],
      ]),
      (Oe = (e) =>
        [-1, 1].map((t) => {
          let n = t * j - t * e,
            r = t * (A + e),
            i = Math.min(n, r),
            a = Math.max(n, r),
            o = M + e;
          return [
            [i, o],
            [a, o],
            [a, -o],
            [i, -o],
          ];
        })),
      (ke = {
        id: `wsq-arch`,
        name: `The Arch`,
        x: 259.98,
        z: -883.89,
        yaw: Math.atan2(10.07, 16.26),
        radius: 12,
        height: 25,
        replaces: [3590682346],
        build: (e, t) => ne(u(e), t),
        why: `Published measures of the 1892 arch (parks department and landmark texts): 77 ft high, piers 30 ft apart, opening 47 ft; footprint from the map.`,
      }));
  }))();
}
function je(e, t, n, r = {}) {
  let i = r.glass ?? {},
    a = r.sill ?? 0;
  for (let { x0: o, x1: s, y0: c, y1: l } of t) {
    if (e.lod === 2) break;
    if (
      (e.glass(
        [
          [o, c, -n],
          [s, c, -n],
          [s, l, -n],
          [o, l, -n],
        ],
        i,
      ),
      e.lod > 0)
    )
      continue;
    let t = e.pen(`solid`),
      u = (e, n, r, i, a, o) => {
        t.shade(1);
        let s = t.vertex(...e, ...a, e[2], e[1]),
          c = t.vertex(...n, ...a, n[2], n[1]);
        t.shade(o);
        let l = t.vertex(...r, ...a, r[2], r[1]),
          u = t.vertex(...i, ...a, i[2], i[1]);
        t.quad(s, c, l, u);
      };
    if (
      (u([o, l, 0], [o, c, 0], [o, c, -n], [o, l, -n], [1, 0, 0], 0.7),
      u([s, c, 0], [s, l, 0], [s, l, -n], [s, c, -n], [-1, 0, 0], 0.7),
      u([s, l, 0], [o, l, 0], [o, l, -n], [s, l, -n], [0, -1, 0], 0.5),
      u([o, c - a, 0], [s, c - a, 0], [s, c, -n], [o, c, -n], [0, 1, 0], 0.85),
      r.frame)
    ) {
      let t = e.use(r.frame).upTo(0),
        i = -n + 0.03,
        a = 0.06,
        u = r.split ?? 1,
        d = (e, n, r, a) =>
          t.face([
            [e, r, i],
            [n, r, i],
            [n, a, i],
            [e, a, i],
          ]);
      for (let e = 0; e <= u; e++) {
        let t = o + ((s - o) * e) / u;
        d(e ? t - a : t, e === u || e ? t : t + a, c, l);
      }
      (d(o + a, s - a, c, c + a),
        d(o + a, s - a, l - a, l),
        r.rail && d(o + a, s - a, c + (l - c) * r.rail, c + (l - c) * r.rail + a));
    }
  }
}
function Me(e, t, n, r, i, a) {
  e.wall(
    t,
    n,
    r,
    i,
    a.map((e) => ({ x: e.x0, y: e.y0, w: e.x1 - e.x0, h: e.y1 - e.y0, fill: `none`, sill: !1 })),
    { thick: 0.001 },
  );
}
function Ne(e, t, n, r = 2.6) {
  if (e.lod === 2) return;
  let i = e.at(t, n, 0),
    a = 2.1,
    o = 1.15;
  (i.use({ surface: `steel.painted`, tint: [214, 210, 200], wear: 0.3 }).tube(
    [
      [0, 0, 0],
      [0, o, a],
    ],
    0.032,
    6,
  ),
    i
      .upTo(0)
      ?.use(`gold`)
      .lathe(
        0,
        1.17,
        a,
        [
          [0.02, 0],
          [0.06, 0.05],
          [0.05, 0.11],
          [0, 0.14],
        ],
        8,
      ),
    i.at(0, o * 0.9, a * 0.94, Math.PI / 2).flag(0, 0, 0, 1.5, r, `cloth.navy`));
}
function Pe(e, t, n, r, i) {
  let a = Math.atan2(n[1] - t[1], n[0] - t[0]),
    o = Math.hypot(n[0] - t[0], n[1] - t[1]);
  return {
    id: `wsq-violet-` + e,
    name: `School flags`,
    x: t[0],
    z: t[1],
    yaw: a,
    radius: o + 3,
    height: i + 4,
    build(e) {
      for (let t of r) Ne(e, o * t, i);
    },
  };
}
var Fe;
function Ie() {
  return (Ie = t(() => {
    Fe = [
      Pe(`silver`, [390.11, -819.29], [367.48, -783.23], [0.2, 0.5, 0.8], 7.5),
      Pe(`silver-place`, [418.4, -801.54], [390.11, -819.29], [0.35, 0.75], 7.5),
      Pe(`pless`, [369.09, -740.06], [349.53, -752.08], [0.5], 6.5),
      Pe(`lipton`, [69.64, -907.91], [78.34, -921.75], [0.5], 6),
      Pe(`hall`, [60.57, -893.49], [69.64, -907.91], [0.5], 6),
      Pe(`wilf`, [32.31, -847.79], [36.71, -854.71], [0.5], 5.5),
    ];
  }))();
}
var Le, Re, N, P, ze, Be, Ve, He, Ue, We, Ge, Ke, qe, Je, Ye, F, Xe, Ze, Qe, $e, I, et, tt;
function nt() {
  return (nt = t(() => {
    (c(),
      Ie(),
      (Le = (e, t = 0.35) => ({ surface: `brick.face`, tint: s(`brick.face`, ...e), wear: t })),
      (Re = { surface: `steel.painted`, tint: [54, 44, 38], wear: 0.2 }),
      (N = { surface: `steel.painted`, tint: [96, 102, 106], wear: 0.15 }),
      (P = { surface: `stone.limestone`, wear: 0.35 }),
      (ze = { surface: `wood.painted`, tint: [228, 226, 218], wear: 0.25 }),
      (Be = m([
        [293.6, -694.81],
        [244.71, -725.07],
        [211.47, -671.77],
        [260.36, -641.52],
      ])),
      (Ve = { surface: `stone.sandstone`, tint: s(`stone.sandstone`, 146, 87, 71), wear: 0.4 }),
      (He = { surface: `stone.sandstone`, tint: s(`stone.sandstone`, 132, 68, 50), wear: 0.45 }),
      (Ue = {
        id: `wsq-library`,
        name: `The red library`,
        x: Be.x,
        z: Be.z,
        yaw: Be.yaw,
        radius: Be.radius + 30,
        height: 50,
        replaces: [3458855565],
        build(e, t) {
          let n = 44.4,
            r = 6.2,
            i = 1.5,
            a = e.use(Ve);
          (e.use(He),
            Be.ring.forEach((e, o) =>
              f(a, Be.ring, o, (e, a) => {
                if (t === 2) {
                  e.wall(0, a, -1, n, [{ x: 0, y: 0, w: a * 0.4, h: n }]);
                  return;
                }
                let c = Math.round(a / 5.2),
                  l = a / c,
                  u = l * 0.5,
                  d = e.at(0, 0, -1.5).use(He),
                  f = [];
                for (let e = 0; e < c; e++)
                  for (let t = 0; t < 10; t++)
                    f.push({
                      x0: l * (e + 0.5) - l * 0.2,
                      x1: l * (e + 0.5) + l * 0.2,
                      y0: 7.2 + t * 3.62 + 0.5,
                      y1: 7.2 + t * 3.62 + 3.42,
                    });
                (Me(d, i, a - i, r, 43.6, t ? [] : f),
                  je(d, f, t ? -0.03 : 0.25, {
                    frame: Re,
                    split: 2,
                    glass: { room: `office`, blinds: 0.1, lit: 0.75, tint: [150, 138, 128] },
                  }));
                for (let t = 0; t <= c; t++) {
                  let n = t === c ? a - i : Math.max(0, t * l - u / 2),
                    o = t ? Math.min(a, t * l + u / 2) : i,
                    d = t === 0 ? n : n + 0.42,
                    f = t === c ? o : o - 0.42;
                  (e.face([
                    [d, r, 0],
                    [f, r, 0],
                    [f, 43.6, 0],
                    [d, 43.6, 0],
                  ]),
                    t &&
                      e.face([
                        [n, r, -1.5],
                        [d, r, 0],
                        [d, 43.6, 0],
                        [n, 43.6, -1.5],
                      ]),
                    t < c &&
                      e.face([
                        [f, r, 0],
                        [o, r, -1.5],
                        [o, 43.6, -1.5],
                        [f, 43.6, 0],
                      ]),
                    e.use({ tint: s(`stone.sandstone`, 96, 50, 38) }).face([
                      [n, r, -1.5],
                      [o, r, -1.5],
                      [f, r, 0],
                      [d, r, 0],
                    ]));
                }
                let p = o % 2 ? 0.75 : 0;
                e.box(
                  a / 2,
                  43.6,
                  p ? -0.75 : -0.7,
                  a - (p ? 3 : 0),
                  1.9,
                  p ? 1.4 : 1.5,
                  p ? [`left`, `right`] : [],
                );
                let m = e.at(0, 0, -2.6),
                  h = o === 0 || o === 1;
                m.use(He).wall(
                  2.6,
                  a - 2.6,
                  -1,
                  r,
                  h
                    ? Array.from({ length: c - 2 }, (e, t, n = t + 1) => ({
                        x: l * n + 0.9,
                        y: 0.5,
                        w: l - 1.8,
                        h: 4.4,
                        fill: n === 5 && o === 0 ? `doors` : `shop`,
                        frame: Re,
                        glass: { room: `lobby` },
                      }))
                    : Array.from({ length: c - 2 }, (e, t, n = t + 1) => ({
                        x: l * n + 1.6,
                        y: 2.6,
                        w: l - 3.2,
                        h: 1.6,
                        fill: `fixed`,
                        frame: Re,
                        glass: { room: `dark` },
                      })),
                );
                for (let t = 0; t <= c; t++) {
                  let n = Math.max(0.8, Math.min(a - 0.8, t * l));
                  e.box(n, -1, -0.95, 1.6, 7.2, 1.9, [`top`, `bottom`]);
                }
                if (
                  (e.use({ tint: s(`stone.sandstone`, 96, 52, 40) }).face([
                    [2.6, r, -2.6],
                    [a - 2.6, r, -2.6],
                    [a - i, r, -1.5],
                    [i, r, -1.5],
                  ]),
                  e
                    .upTo(0)
                    ?.use(`stone.granite`)
                    .box(a / 2, -0.2, -1.6, a - 5.2, 0.5, 1.9, [`bottom`]),
                  o === 0)
                )
                  for (let t = 0; t < c; t++)
                    e.lamp(l * (t + 0.5), 6.140000000000001, -2, 0.14, [255, 222, 176], 0.8);
                if (o === 0) for (let t of [0.28, 0.72]) Ne(e, a * t, 8.6, 3.2);
              }),
            ),
            e.use(`roof.gravel`).face(Be.ring.map(([e, t]) => [e, 45, t])));
          let o = e.at(Be.ring[0][0] + 28, 0, -31);
          (o.use(Ve).box(0, 45, 0, 38, 3.4, 9, [`bottom`]),
            o.use(N).box(4, 48.4, 0, 9, 2, 5, [`bottom`]),
            b(
              e,
              Be.ring.map(([e, t]) => [e, t]),
            ));
        },
      }),
      (We = m([
        [222.21, -740.16],
        [197.07, -757.09],
        [195.58, -754.6],
        [192.23, -756.34],
        [186.49, -747.38],
        [187.98, -746.27],
        [180.95, -734.59],
        [178.76, -735.58],
        [174.25, -728.94],
        [180.34, -725.17],
        [165.53, -700.93],
        [190.57, -685.17],
        [213.28, -721.27],
        [223.3, -736.81],
        [221.01, -738.27],
      ])),
      (Ge = { surface: `panel.stone`, tint: [206, 186, 164], wear: 0.25 }),
      (Ke = {
        id: `wsq-centre`,
        name: `The student centre`,
        x: We.x,
        z: We.z,
        yaw: We.yaw,
        radius: We.radius,
        height: 52,
        replaces: [1611230353],
        build(e, t) {
          let n = { room: `hall`, tint: [196, 214, 210], mirror: 0.4, lit: 0.8 },
            r = We.ring.length,
            i = We.wide,
            a = e.use(Ge),
            o = 2.6;
          (a.wall(0, o, -1, 42, []),
            a.wall(i - o, i, -1, 42, []),
            a.wall(o, i - o, 39.6, 42, []),
            a
              .at(0, 0, -0.5)
              .use(N)
              .curtain(o, i - o, 5.2, 39.6, 1.85, 3.1, {
                spandrel: 0,
                mullion: 0.16,
                frame: N,
                glass: n,
              }));
          for (let [e, t] of [
            [o, 1],
            [i - o, -1],
          ])
            a.face(
              t > 0
                ? [
                    [e, 5.2, 0],
                    [e, 5.2, -0.5],
                    [e, 39.6, -0.5],
                    [e, 39.6, 0],
                  ]
                : [
                    [e, 5.2, -0.5],
                    [e, 5.2, 0],
                    [e, 39.6, 0],
                    [e, 39.6, -0.5],
                  ],
            );
          (a
            .at(0, 0, -2.2)
            .use(N)
            .wall(
              o,
              i - o,
              -1,
              5.2,
              [0, 1, 2, 3, 4, 5].map((e) => ({
                x: 3 + (e * (i - 2 * o - 0.8)) / 6,
                y: 0.05,
                w: (i - 2 * o - 0.8) / 6 - 0.25,
                h: 4.6,
                fill: e === 2 || e === 3 ? `doors` : `shop`,
                frame: N,
                glass: { room: `lobby` },
                panes: [2, 1],
              })),
            ),
            a.use({ tint: [150, 140, 126] }).face([
              [o, 5.2, -2.2],
              [i - o, 5.2, -2.2],
              [i - o, 5.2, -0.5],
              [o, 5.2, -0.5],
            ]));
          for (let [e, t] of [
            [o, 1],
            [i - o, -1],
          ])
            a.face(
              t > 0
                ? [
                    [e, -1, 0],
                    [e, -1, -2.2],
                    [e, 5.2, -2.2],
                    [e, 5.2, 0],
                  ]
                : [
                    [e, -1, -2.2],
                    [e, -1, 0],
                    [e, 5.2, 0],
                    [e, 5.2, -2.2],
                  ],
            );
          a.use({ tint: [130, 122, 110] }).face([
            [o, 39.6, -0.5],
            [i - o, 39.6, -0.5],
            [i - o, 39.6, 0],
            [o, 39.6, 0],
          ]);
          for (let e of [1.3, i - 1.3]) Ne(a, e, 8.5, 3.2);
          a.use(N).box(i / 2, 4.9, 0.9, i - 2 * o, 0.32, 2.8, [`back`]);
          for (let e = 0; e < 5; e++)
            a.lamp(4.6 + e * ((i - 2 * o - 4) / 4), 4.84, 0.9, 0.12, [255, 226, 186], 0.8);
          for (let e of [r - 2, r - 3, r - 4, r - 5, r - 6, 1, 2, 3, 5])
            f(a, We.ring, e, (e, n) => {
              if (n < 4 || t === 2) {
                e.wall(0, n, -1, 42, [{ x: 0, y: 0, w: n * 0.45, h: 42 }]);
                return;
              }
              let r = Math.max(1, Math.round(n / 4.4)),
                i = n / r,
                a = [];
              for (let e = 0; e < r; e++)
                for (let t = 7.4, n = 0; n < 8; t += 4.1, n++)
                  a.push({ x0: i * e + 0.62, x1: i * (e + 1) - 0.62, y0: t, y1: t + 2.75 });
              (Me(e, 0, n, 6, 42, t ? [] : a),
                je(e, a, t ? -0.03 : 0.35, {
                  frame: N,
                  split: 3,
                  glass: { room: `office`, tint: [206, 222, 220], lit: 0.6 },
                }),
                e.use({ surface: `stone.granite`, tint: [210, 190, 180] }).wall(
                  0,
                  n,
                  -1,
                  6,
                  Array.from({ length: r }, (e, t) => ({
                    x: i * t + 0.5,
                    y: 0.5,
                    w: i - 1,
                    h: 4.3,
                    fill: `shop`,
                    frame: N,
                    glass: { room: `hall` },
                  })),
                ),
                e.use(N).cornice(
                  [
                    [0, 0],
                    [n, 0],
                  ],
                  5.9,
                  `coping`,
                  0.16,
                ));
            });
          for (let e of [4, 6, 7, 8, 14]) f(a, We.ring, e, (e, t) => e.wall(0, t, -1, 42, []));
          e.use(`roof.gravel`).face(We.ring.map(([e, t]) => [e, 42, t]));
          let s = We.ring.map(([e, t]) => [e, t]),
            c = e.at(i / 2 + 0.5, 42, -9.5);
          for (let [e, t, r, a] of [
            [i - 5, 7.6, 0, 0],
            [16, (i - 5) / 2, 0, Math.PI / 2],
            [16, (i - 5) / 2, 0, -Math.PI / 2],
            [i - 5, 7.6, 0, Math.PI],
          ])
            c.at(0, r, 0, a)
              .at(0, 0, t)
              .use(N)
              .curtain(-e / 2, e / 2, 0, 6.6, 2, 3.3, {
                spandrel: 0.05,
                mullion: 0.12,
                frame: N,
                glass: n,
              });
          (c.use(N).box(0, 6.6, 0, i - 2, 0.6, 18),
            e
              .at(i / 2 - 2, 42, -38)
              .use(Ge)
              .box(0, 0, 0, 20, 5.2, 22, [`bottom`]),
            b(e, s));
        },
      }),
      (qe = m(
        [
          [192.23, -756.34],
          [192.99, -759.08],
          [180.36, -767.06],
          [145.77, -714.64],
          [165.81, -701.38],
          [180.34, -725.17],
          [174.25, -728.94],
          [178.76, -735.58],
          [180.95, -734.59],
          [187.98, -746.27],
          [186.49, -747.38],
        ],
        1,
      )),
      (Je = { surface: `panel.metal`, tint: [176, 150, 116], wear: 0.2 }),
      (Ye = {
        id: `wsq-spirit`,
        name: `The centre behind the stone leaves`,
        x: qe.x,
        z: qe.z,
        yaw: qe.yaw,
        radius: qe.radius,
        height: 42,
        replaces: [1551325495],
        build(e, t) {
          let n = 38.4,
            r = 5.4;
          qe.ring.length;
          let i = 0,
            a = (e, a) => {
              let o = r + 0.006 * i++,
                s = e.at(0, 0, -0.7);
              if (t === 2) {
                e.use(Je).wall(0, a, -1, n, [{ x: 0, y: 0, w: a * 0.35, h: n }]);
                return;
              }
              (s
                .use(N)
                .curtain(0, a, r, 37.8, 1.6, 4.1, {
                  spandrel: 0.5,
                  mullion: 0.06,
                  frame: N,
                  glass: { room: `hall`, tint: [190, 200, 196] },
                }),
                s
                  .at(0, 0, -1.2)
                  .use(`stone.granite`)
                  .wall(
                    0,
                    a,
                    -1,
                    r,
                    Array.from(
                      { length: Math.max(1, Math.round(a / 5)) },
                      (e, t, n = Math.max(1, Math.round(a / 5))) => ({
                        x: (a / n) * t + 0.4,
                        y: 0.2,
                        w: a / n - 0.8,
                        h: 4.4,
                        fill: t === 1 ? `doors` : `shop`,
                        frame: N,
                        glass: { room: `lobby` },
                      }),
                    ),
                  ),
                s.use({ surface: `panel.metal`, tint: [120, 112, 100] }).face([
                  [0, o, -1.2],
                  [a, o, -1.2],
                  [a, o, 0.7],
                  [0, o, 0.7],
                ]));
              let c = e.use(Je),
                l = e.random,
                u = Math.round(a / 0.8);
              for (let e = 0; e <= u; e++) {
                let i = (a * e) / u,
                  o = 0.09 + 0.2 * l(),
                  s = (l() - 0.5) * 1.5;
                if (e && e < u && t === 1 && e % 2) continue;
                let d = Math.max(0, i - o / 2),
                  f = Math.min(a, i + o / 2),
                  p = e === 0 || e === u ? 0 : s,
                  m = (e) => Math.max(0, Math.min(a, e));
                if (
                  (c.face([
                    [d, r, 0],
                    [f, r, 0],
                    [m(f + p), n, 0],
                    [m(d + p), n, 0],
                  ]),
                  t === 0 &&
                    c.face([
                      [f, r, 0],
                      [f, r, -0.2],
                      [m(f + p), n, -0.2],
                      [m(f + p), n, 0],
                    ]),
                  t === 0)
                )
                  for (let e = 0; e < 7; e++) {
                    let t = 6.9 + l() * 26,
                      n = l() < 0.5 ? -1 : 1,
                      a = 1.5 + l() * 3,
                      o = m(i + p * ((t - r) / 33)),
                      s = m(o + n * a * 0.5);
                    c.at(0, 0, 0.012 + 0.002 * e).face(
                      n > 0
                        ? [
                            [o, t, 0],
                            [o, t - 0.22, 0],
                            [s, t + a, 0],
                            [s, t + a + 0.1, 0],
                          ]
                        : [
                            [o, t - 0.22, 0],
                            [o, t, 0],
                            [s, t + a + 0.1, 0],
                            [s, t + a, 0],
                          ],
                    );
                  }
              }
              (c.box(a / 2, 37.78, -0.36, a - 0.9, 1.6, 0.8),
                c.box(a / 2, 5.15, -0.2, a, 0.35, 0.6, [`back`]));
              for (let t of [0.25, a - 0.25])
                (c.box(t, r, -0.4, 0.48, 34, 0.84, [`bottom`]),
                  e.use(`stone.granite`).box(t, -1, -1.01, 0.48, 6.300000000000001, 2, [`bottom`]));
            };
          (f(e, qe.ring, 0, a),
            f(e, qe.ring, 1, a),
            f(e, qe.ring, 2, a),
            p(e.use(Ge), qe.ring, -1, 38.8, { open: [0, 1, 2], roof: `roof.gravel` }),
            e.at(8, n, -22).use(N).box(0, 0, 0, 12, 4, 20, [`bottom`]),
            b(e, qe.ring));
        },
      }),
      (F = m([
        [100.99, -816.05],
        [89.42, -823.33],
        [88.88, -822.48],
        [62.24, -839.24],
        [62.88, -840.26],
        [51.38, -847.49],
        [17.91, -794.28],
        [67.62, -763.01],
      ])),
      (Xe = [152, 84, 64]),
      (Ze = {
        id: `wsq-law`,
        name: `The law school's court`,
        x: F.x,
        z: F.z,
        yaw: F.yaw,
        radius: F.radius,
        height: 27,
        replaces: [2016124135],
        build(e, t) {
          let n = e.use({ surface: `brick.flemish`, tint: s(`brick.flemish`, ...Xe), wear: 0.3 }),
            r = 16.4,
            i = F.ring[5][0],
            a = F.ring[1][0],
            o = i - a,
            c = ze,
            l = { trim: P, frame: c, glass: { room: `office`, lit: 0.5 } },
            u = (e, t, n, i) => {
              let a = [],
                o = t / n;
              for (let e = 0; e < n; e++) {
                let t = o * (e + 0.5);
                (a.push(
                  i && e === (n - 1) / 2
                    ? {
                        x: t - 1,
                        y: 0.6,
                        w: 2,
                        h: 3.8,
                        head: `arch`,
                        fill: `doors`,
                        trim: P,
                        frame: c,
                        glass: { room: `lobby` },
                        panes: [1, 3],
                      }
                    : { x: t - 0.85, y: 1.3, w: 1.7, h: 3.3, head: `arch`, ...l, panes: [4, 4] },
                ),
                  a.push(
                    { x: t - 0.72, y: 6.4, w: 1.44, h: 2.9, head: `keystone`, ...l, panes: [4, 3] },
                    {
                      x: t - 0.72,
                      y: 10.4,
                      w: 1.44,
                      h: 2.3,
                      head: `keystone`,
                      ...l,
                      panes: [4, 2],
                    },
                    { x: t - 0.7, y: 13.7, w: 1.4, h: 1.5, ...l, panes: [4, 1] },
                  ));
              }
              (e.use(P).wall(0, t, -1, 0.6, []),
                e.wall(0, t, 0.6, r, a),
                e.use(P).sweep(
                  [
                    [0, 0],
                    [t, 0],
                  ],
                  5.5,
                  [
                    [0, 0],
                    [0.1, 0.04],
                    [0.12, 0.26],
                    [0, 0.32],
                  ],
                ),
                e.use(ze).cornice(
                  [
                    [0, 0],
                    [t, 0],
                  ],
                  15.7,
                  `modillion`,
                  0.9,
                ));
            };
          for (let e of [0, o]) {
            let r = n.at(e, 0, e ? F.ring[5][1] : 0),
              i = a,
              o = 3.9;
            (u(r, i, 3, !0),
              r.use(ze).pediment(i / 2, 16.599999999999998, i + 0.9, o, 0.55),
              r
                .at(i / 2, 0, -26, Math.PI / 2)
                .use(`zinc`)
                .roof(`gable`, 52, i, 16.599999999999998, o, { over: 0.45 }),
              t === 0 &&
                (r.use(P).arch(i / 2, 17.7, 1.7, 0.85, { ring: 0.22, out: 0.1 }),
                r.use(`glass.dark`).box(i / 2, 17.7, 0.08, 1.5, 0.65, 0.05, [`back`])));
            for (let e of [1.5, i - 1.5]) {
              let t = r.at(e, 17.599999999999998, -8);
              (t.box(0, 0, 0, 1.1, 4.4, 1.8, [`bottom`]), t.use(P).box(0, 4.4, 0, 1.3, 0.2, 2));
            }
            r.use(ze)
              .upTo(0)
              ?.at(i / 2, 0, 0)
              .pediment(0, 5.2, 3.4, 0.9, 0.5);
            for (let e of [-1, 1]) r.use(P).pilaster(i / 2 + e * 1.4, 0.6, 5.2, 0.42, 0.3, `doric`);
            Ne(r, i / 2, 9.6);
          }
          (n
            .at(a, 0, 0, -Math.PI / 2)
            .at(0, 0, 0)
            .use({})
            .wall(
              0,
              17,
              -1,
              r,
              n.grid(0.6, 16.6, 5.6, 15.399999999999999, 5, 3, {
                w: 1.4,
                h: 2.4,
                head: `lintel`,
                ...l,
                panes: [4, 3],
              }),
            ),
            n
              .at(o, 0, -17, Math.PI / 2)
              .wall(
                0,
                17,
                -1,
                r,
                n.grid(0.4, 16.4, 5.6, 15.399999999999999, 5, 3, {
                  w: 1.4,
                  h: 2.4,
                  head: `lintel`,
                  ...l,
                  panes: [4, 3],
                }),
              ));
          let d = n.at(a, 0, -17),
            p = o - a;
          (u(d, p, 7, !0),
            d
              .at(p / 2, 0, -10)
              .use(`zinc`)
              .roof(`gable`, p + 8, 20, 16.599999999999998, 4.2, { over: 0.4 }));
          for (let e = 0; e < 6; e++) {
            let n = d.at((p * (e + 0.5)) / 6, 17, -2.6);
            t < 2 &&
              (n.use(ze).box(0, 0, 0.4, 1.5, 1.9, 2.4, [`back`, `bottom`]),
              n.use(`glass.dark`).box(0, 0.3, 1.62, 1.05, 1.3, 0.04, [`back`]),
              n.at(0, 0, 1.6).use(ze).pediment(0, 1.9, 1.9, 0.6, 0.2));
          }
          let m = p / 6,
            h = n.at(a, 0, -0.6);
          h.wall(
            0,
            p,
            -1,
            4.9,
            Array.from({ length: 6 }, (e, t) => ({
              x: m * t + 0.6,
              y: -1,
              w: m - 1.2,
              h: 5.05,
              head: `arch`,
              fill: `none`,
              trim: P,
            })),
            { thick: 0.6, back: !0 },
          );
          for (let e = 0; e < 6; e++)
            h.use(P).arch(m * (e + 0.5), 4.05 - (m - 1.2) / 2 + 0, m - 1.2, (m - 1.2) / 2, {
              ring: 0.22,
              out: 0.05,
              keystone: !0,
            });
          (h.use(P).cornice(
            [
              [0, 0],
              [p, 0],
            ],
            4.9,
            `coping`,
            0.2,
          ),
            h.use(ze).balustrade(
              [
                [0.2, -0.3],
                [p - 0.2, -0.3],
              ],
              5.1,
              0.95,
            ),
            h.use(P).box(p / 2, 4.6, -2.1, p, 0.5, 3, [`front`]),
            h.use(`ground.flags`).box(p / 2, -1, -8.2, p, 1.6, 15.7, [`bottom`]),
            h.use(P).steps(p / 2, 0.12, 0.2, m - 1.3, 3, 0.16, 0.32),
            f(n, F.ring, 7, (e, t) => u(e, t, 13, !0)),
            f(n, F.ring, 5, (e, t) => u(e, t, 13, !0)),
            f(n, F.ring, 6, (e, t) => u(e, t, 13, !0)));
          let g = F.ring[6][1];
          (n
            .at(i / 2, 0, g + 8.5)
            .use(`zinc`)
            .roof(`gable`, i, 17, 16.599999999999998, 4, { over: 0.4 }),
            e.use(`roof.gravel`).face([
              [0, r, -17],
              [i, r, -17],
              [i, r, g],
              [0, r, g],
            ]),
            b(e, [
              [0, 0],
              [a, 0],
              [a, -0.3],
              [a, -17],
              [o, -17],
              [o, 0],
              [i, 0],
              [i, g],
              [0, g],
              [0, 0],
            ]));
        },
      }),
      (Qe = m([
        [226.33, -304.7],
        [285.65, -399.16],
        [241.73, -426.52],
        [182.4, -332.08],
      ])),
      ($e = {
        id: `wsq-mercer`,
        name: `The zigzag building`,
        x: Qe.x,
        z: Qe.z,
        yaw: Qe.yaw,
        radius: Qe.radius,
        height: 66,
        replaces: [1146483193],
        build(e, t) {
          let n = Qe.wide,
            r = -Qe.ring[2][1],
            i = { room: `office`, tint: [200, 216, 222], mirror: 0.3, lit: 0.55 },
            a = (t, n, r, a, o, s, c) => {
              let l = e.at((t + n) / 2, 0, (r + a) / 2),
                u = n - t,
                d = a - r;
              for (let [e, t, n] of [
                [u, d, 0],
                [d, u, -Math.PI / 2],
                [u, d, Math.PI],
                [d, u, Math.PI / 2],
              ])
                l.at(0, 0, 0, n)
                  .at(0, 0, t / 2)
                  .use({ surface: `panel.metal`, tint: [172, 178, 182] })
                  .curtain(-e / 2, e / 2, o, s, c, 4.3, {
                    spandrel: 0.85,
                    mullion: 0.14,
                    frame: { surface: `steel.painted`, tint: [188, 194, 198], wear: 0.1 },
                    glass: i,
                  });
              (l
                .use({ surface: `panel.metal`, tint: [150, 154, 158] })
                .box(0, s - 0.3, 0, u + 0.3, 0.8, d + 0.3),
                o > 1 &&
                  l.use({ surface: `panel.metal`, tint: [160, 158, 152] }).face([
                    [-u / 2, o, -d / 2],
                    [u / 2, o, -d / 2],
                    [u / 2, o, d / 2],
                    [-u / 2, o, d / 2],
                  ]));
            },
            o = n / 6;
          (a(0.4, n - 0.4, -r + 0.4, -0.4, 0, 6.6, 3.2),
            e.use(`stone.granite`).box(n / 2, -1.2, -r / 2, n - 0.7, 1.25, r - 0.7, [`bottom`]));
          for (let e = 0; e < 6; e++) {
            let t = e % 2;
            a(
              o * e + 0.3,
              o * (e + 1) - 0.3,
              t ? -r + 0.3 : -r + 7.5,
              t ? -7.5 : -0.3,
              6.6,
              26 + [6, 0, 9, 3, 12, 2][e],
              1.5,
            );
          }
          if (
            (a(o * 1.05, o * 2.35, -r + 9, -9, 26, 60, 1.5),
            a(o * 3.4, o * 5.1, -r + 8, -8, 26, 54, 1.5),
            t < 2 &&
              e
                .at(o * 1.7, 60, -r / 2)
                .use(N)
                .box(0, 0, 0, 12, 4, 14, [`bottom`]),
            t < 2)
          )
            for (let t of [0.3, 0.72]) {
              let r = e.at(n * t, 0, 0.16);
              (r.use(N).wall(-4.2, 4.2, -0.6, 4.1, [
                {
                  x: -3.9,
                  y: 0.02,
                  w: 2.5,
                  h: 3.5,
                  fill: `doors`,
                  frame: N,
                  glass: { room: `lobby`, lit: 0.95 },
                  depth: 0.08,
                },
                {
                  x: -1.2,
                  y: 0.02,
                  w: 2.4,
                  h: 3.5,
                  fill: `revolving`,
                  frame: N,
                  glass: { room: `lobby`, lit: 0.95 },
                  depth: 0.08,
                },
                {
                  x: 1.4,
                  y: 0.02,
                  w: 2.5,
                  h: 3.5,
                  fill: `doors`,
                  frame: N,
                  glass: { room: `lobby`, lit: 0.95 },
                  depth: 0.08,
                },
              ]),
                r.use(N).box(0, 4.1, 1.3, 9.6, 0.22, 3.1));
              for (let e = 0; e < 4; e++)
                r.lamp(-3.3 + e * 2.2, 4.08, 1.4, 0.11, [255, 228, 190], 0.85);
            }
          for (let t of [0.14, 0.5, 0.88]) Ne(e, n * t, 7.6, 3.2);
          b(e, Qe.ring);
        },
      }),
      (I = m([
        [88.26, -749.58],
        [133.02, -721.42],
        [150.46, -749.14],
        [134.65, -759.09],
        [105.7, -777.3],
      ])),
      (et = {
        id: `wsq-law-annex`,
        name: `The hall with the poet's house`,
        x: I.x,
        z: I.z,
        yaw: I.yaw,
        radius: I.radius,
        height: 46,
        replaces: [1964084110],
        build(e, t) {
          let n = e.use(Le([158, 88, 64])),
            r = e.use(P),
            i = 23.6,
            a = 39.5,
            o = { room: `office`, lit: 0.55, blinds: 0.2 };
          I.ring.length;
          let c = I.wide,
            l = { x: c * 0.62, w: 7.4, h: 11.2 };
          (I.ring.forEach((e, t) =>
            f(n, I.ring, t, (e, n) => {
              if (t === 2) {
                e.wall(0, n, -1, i, []);
                return;
              }
              let r = Math.round(n / 4.4),
                a = n / r,
                s = [],
                c = [],
                u = (e) => t === 0 && e > l.x - a * 0.6 && e < l.x + l.w + a * 0.6;
              for (let e = 0; e < r; e++) {
                let n = a * e;
                u(n + a / 2) ||
                  (s.push({
                    x: n + 0.55,
                    y: 0.7,
                    w: a - 1.1,
                    h: 3.9,
                    fill: t === 0 && e === 2 ? `doors` : `shop`,
                    frame: N,
                    glass: { room: `lobby` },
                  }),
                  c.push(
                    { x0: n + 0.75, x1: n + a - 0.75, y0: 6.3, y1: 8.9 },
                    { x0: n + 0.75, x1: n + a - 0.75, y0: 10.2, y1: 12.6 },
                  ));
                for (let e of [14.2, 17.4, 20.4])
                  c.push(
                    { x0: n + 0.75, x1: n + a / 2 - 0.18, y0: e, y1: e + 2.1 },
                    { x0: n + a / 2 + 0.18, x1: n + a - 0.75, y0: e, y1: e + 2.1 },
                  );
              }
              (e.use(P).wall(0, n, -1, 5.4, s),
                Me(e, 0, n, 5.4, i, c),
                je(e, c, 0.3, { frame: N, split: 1, rail: 0.55, glass: o }),
                e.use(P).cornice(
                  [
                    [0, 0],
                    [n, 0],
                  ],
                  5.2,
                  `coping`,
                  0.26,
                ),
                e.use(P).cornice(
                  [
                    [0, 0],
                    [n, 0],
                  ],
                  13.2,
                  `simple`,
                  0.4,
                ),
                e.use(P).cornice(
                  [
                    [0, 0],
                    [n, 0],
                  ],
                  23,
                  `simple`,
                  0.8,
                ));
            }),
          ),
            e.use(`roof.gravel`).face(I.ring.map(([e, t]) => [e, i, t])));
          let u = -Math.min(...I.ring.map((e) => e[1])),
            d = n.at(c / 2, 0, -u / 2),
            p = c - 7.5,
            m = u - 7.5;
          for (let [e, t, n] of [
            [p, m, 0],
            [m, p, -Math.PI / 2],
            [p, m, Math.PI],
            [m, p, Math.PI / 2],
          ]) {
            let r = d.at(0, 0, 0, n).at(0, 0, t / 2),
              s = Math.round(e / 3.6),
              c = e / s,
              l = [];
            for (let t = 0; t < s; t++)
              for (let n = 0; n < 5; n++)
                l.push({
                  x0: -e / 2 + c * t + 0.5,
                  x1: -e / 2 + c * (t + 1) - 0.5,
                  y0: 24.5 + n * 3.1,
                  y1: 26.700000000000003 + n * 3.1,
                });
            (Me(r, -e / 2, e / 2, i, a, l), je(r, l, 0.25, { frame: N, split: 2, glass: o }));
          }
          if (
            (d.use(P).cornice(
              [
                [0, m / 2],
                [p / 2, m / 2],
                [p / 2, -m / 2],
                [-p / 2, -m / 2],
                [-p / 2, m / 2],
                [0, m / 2],
              ],
              a,
              `simple`,
              0.9,
            ),
            d.use(`roof.gravel`).face([
              [-p / 2, a, m / 2],
              [p / 2, a, m / 2],
              [p / 2, a, -m / 2],
              [-p / 2, a, -m / 2],
            ]),
            d.use({ surface: `zinc` }).box(0, a, 0, p * 0.5, 4, m * 0.5, [`bottom`]),
            t < 2)
          ) {
            let t = e.at(l.x, 0, 0.28),
              n = t.use({
                surface: `brick.flemish`,
                tint: s(`brick.flemish`, 142, 78, 60),
                wear: 0.4,
              }),
              i = l.w / 3,
              a = [],
              o = ze,
              c = { room: `home`, lit: 0.7 };
            for (let e = 0; e < 3; e++) {
              let t = i * (e + 0.5);
              a.push(
                e
                  ? {
                      x: t - 0.55,
                      y: 1.7,
                      w: 1.1,
                      h: 2.2,
                      head: `lintel`,
                      trim: P,
                      frame: o,
                      glass: c,
                      panes: [3, 2],
                    }
                  : {
                      x: t - 0.6,
                      y: 0.7,
                      w: 1.2,
                      h: 3,
                      fill: `door`,
                      frame: { surface: `paint.gloss`, tint: [28, 30, 30] },
                    },
              );
              for (let e of [5, 8])
                a.push({
                  x: t - 0.55,
                  y: e,
                  w: 1.1,
                  h: 1.9,
                  head: `lintel`,
                  trim: P,
                  frame: o,
                  glass: c,
                  panes: [3, 2],
                });
            }
            (n.wall(0, l.w, -1, l.h, a),
              t.use(ze).cornice(
                [
                  [0, -0.28],
                  [0, 0],
                  [l.w, 0],
                  [l.w, -0.28],
                ],
                l.h - 0.5,
                `dentil`,
                0.6,
              ));
            for (let [e, t] of [
              [0, -1],
              [l.w, 1],
            ])
              n.face(
                t < 0
                  ? [
                      [e, -1, -0.28],
                      [e, -1, 0],
                      [e, l.h, 0],
                      [e, l.h, -0.28],
                    ]
                  : [
                      [e, -1, 0],
                      [e, -1, -0.28],
                      [e, l.h, -0.28],
                      [e, l.h, 0],
                    ],
              );
            (t.use(P).steps(i * 0.5, 0.1, 1.1, 1.6, 4, 0.15, 0.27),
              r
                .upTo(0)
                ?.at(l.x + l.w + 0.9, 2.1, 0.02)
                .sign(0, 0, 0, 0.9, 0.6, {
                  text: `A POET LODGED HERE
IN 1845`,
                  letters: `roman`,
                  ink: [226, 210, 160],
                  board: [62, 50, 36],
                }));
          }
          b(e, I.ring);
        },
      }),
      (tt = [et, Ue, Ke, Ye, Ze, $e]));
  }))();
}
var rt, it, at, ot, st, ct, lt, ut, dt;
function ft() {
  return (ft = t(() => {
    (c(),
      Ie(),
      (rt = { surface: `steel.painted`, tint: [50, 42, 38], wear: 0.2 }),
      (it = [150, 88, 70]),
      (at = m([
        [363.3, -607.13],
        [321.62, -633.34],
        [311.73, -617.61],
        [353.42, -591.41],
      ])),
      (ot = {
        id: `wsq-red-hall`,
        name: `The red hall on the plaza`,
        x: at.x,
        z: at.z,
        yaw: at.yaw,
        radius: at.radius,
        height: 49,
        replaces: [3419558799],
        build(e, t) {
          let n = e.use({
              surface: `stone.sandstone`,
              tint: s(`stone.sandstone`, ...it),
              wear: 0.4,
            }),
            r = { surface: `stone.sandstone`, tint: s(`stone.sandstone`, 118, 62, 48), wear: 0.4 },
            i = 44.2,
            a = 5.6;
          (at.ring.forEach((e, o) =>
            f(n, at.ring, o, (e, n) => {
              if (t === 2) {
                e.wall(0, n, -1, i, [{ x: 0, y: 0, w: n * 0.4, h: i }]);
                return;
              }
              let s = o % 2 == 1,
                c = s ? 5.4 : 2.2,
                l = Math.round((n - 2 * c) / 3.35),
                u = (n - 2 * c) / l,
                d = [];
              for (let e = 0; e < l; e++)
                for (let t = 0; t < 10; t++)
                  d.push({
                    x0: c + u * (e + 0.5) - 0.82,
                    x1: c + u * (e + 0.5) + 0.82,
                    y0: 6.3999999999999995 + t * 3.72,
                    y1: 8.899999999999999 + t * 3.72,
                  });
              let f = e.at(0, 0, -0.9).use(r);
              (Me(f, c, n - c, a, 42.6, d),
                je(f, d, 0.22, {
                  frame: rt,
                  split: 1,
                  glass: { room: `office`, blinds: 0.2, lit: 0.6, tint: [158, 146, 136] },
                }),
                e.wall(0, c, -1, i, []),
                e.wall(n - c, n, -1, i, []),
                e.wall(c, n - c, 42.6, i, []),
                e.use(r).face([
                  [c, 42.6, -0.9],
                  [n - c, 42.6, -0.9],
                  [n - c, 42.6, 0],
                  [c, 42.6, 0],
                ]));
              for (let [t, r] of [
                [c, 1],
                [n - c, -1],
              ])
                e.face(
                  r > 0
                    ? [
                        [t, a, 0],
                        [t, a, -0.9],
                        [t, 42.6, -0.9],
                        [t, 42.6, 0],
                      ]
                    : [
                        [t, a, -0.9],
                        [t, a, 0],
                        [t, 42.6, 0],
                        [t, 42.6, -0.9],
                      ],
                );
              for (let t = 1; t < l; t++) {
                let n = c + u * t,
                  r = 0.62,
                  i = 0.3;
                (e.face([
                  [n - i, a, -0.02],
                  [n + i, a, -0.02],
                  [n + i, 42.6, -0.02],
                  [n - i, 42.6, -0.02],
                ]),
                  e.face([
                    [n - r, a, -0.9],
                    [n - i, a, -0.02],
                    [n - i, 42.6, -0.02],
                    [n - r, 42.6, -0.9],
                  ]),
                  e.face([
                    [n + i, a, -0.02],
                    [n + r, a, -0.9],
                    [n + r, 42.6, -0.9],
                    [n + i, 42.6, -0.02],
                  ]));
              }
              let p = e.at(0, 0, -2.4),
                m = !s;
              if (
                (p
                  .use(r)
                  .wall(
                    c,
                    n - c,
                    -1,
                    a,
                    m
                      ? Array.from({ length: Math.floor(l / 2) }, (e, t) => ({
                          x: c + u * 2 * t + 0.5,
                          y: 0.2,
                          w: u * 2 - 1,
                          h: 4.3,
                          fill: o === 0 && t === Math.floor(l / 4) ? `doors` : `shop`,
                          frame: rt,
                          glass: { room: `lobby`, lit: 0.9 },
                        }))
                      : [],
                  ),
                !s)
              )
                for (let t = 1; c + u * 2 * t + 0.6 < n - c; t++)
                  e.box(c + u * 2 * t, -1, -0.62, 1.1, 6.6, 1.1, [`top`, `bottom`]);
              e.use(r).face([
                [c, a, -2.4],
                [n - c, a, -2.4],
                [n - c, a, -0],
                [c, a, -0],
              ]);
              for (let [t, r] of [
                [c, 1],
                [n - c, -1],
              ])
                e.face(
                  r > 0
                    ? [
                        [t, -1, 0],
                        [t, -1, -2.4],
                        [t, a, -2.4],
                        [t, a, 0],
                      ]
                    : [
                        [t, -1, -2.4],
                        [t, -1, 0],
                        [t, a, 0],
                        [t, a, -2.4],
                      ],
                );
              if (!s)
                for (let t = 0; t < l / 2; t++)
                  e.lamp(c + u * (2 * t + 1), 5.55, -1.5, 0.12, [255, 222, 176], 0.8);
              if (o === 0) for (let t of [0.3, 0.7]) Ne(e, n * t, 7.199999999999999, 3);
            }),
          ),
            e.use(`roof.gravel`).face(at.ring.map(([e, t]) => [e, 43.75, t])),
            e
              .at(at.wide / 2, 43.800000000000004, at.ring[2][1] / 2)
              .use({ surface: `stone.sandstone`, tint: s(`stone.sandstone`, ...it) })
              .box(0, 0, 0, 30, 4, 9, [`bottom`]),
            b(e, at.ring));
        },
      }),
      (st = m(
        [
          [407.46, -620.07],
          [408.83, -622.23],
          [394.33, -631.28],
          [393.66, -630.2],
          [393.19, -630.5],
          [389.88, -630.66],
          [386.81, -625.72],
          [388.69, -621.04],
          [388.5, -620.73],
          [385.46, -622.62],
          [364.34, -588.66],
          [366.64, -587.23],
          [366.42, -586.9],
          [362.57, -587.08],
          [359.77, -582.58],
          [361.13, -579.42],
          [361.75, -579.04],
          [361.13, -578.06],
          [376.16, -568.74],
          [377.5, -570.94],
          [378.09, -570.84],
          [380.91, -575.38],
          [378.92, -578.6],
          [379.11, -578.92],
          [381.1, -577.68],
          [403.94, -614.41],
          [405.3, -614.4],
          [408.08, -618.87],
        ],
        24,
      )),
      (ct = {
        id: `wsq-brown-slab`,
        name: `The mathematicians' slab`,
        x: st.x,
        z: st.z,
        yaw: st.yaw,
        radius: st.radius,
        height: 54,
        replaces: [2458153848],
        build(e, t) {
          let n = [112, 76, 60],
            r = e.use({ surface: `brick.iron`, tint: s(`brick.iron`, ...n), wear: 0.35 }),
            i = 48.4,
            a = 4.9,
            o = st.ring.length,
            c = [0, (-15 + o) % o];
          (st.ring.forEach((e, n) =>
            f(r, st.ring, n, (e, r) => {
              if (!c.includes(n)) {
                let n = r > 15,
                  i =
                    n && t < 2
                      ? Array.from({ length: 12 }, (e, t) => ({
                          x0: r / 2 - 0.7,
                          x1: r / 2 + 0.7,
                          y0: 5.4 + t * 3.55,
                          y1: 8.5 + t * 3.55,
                        }))
                      : [];
                (e.wall(
                  0,
                  r,
                  -1,
                  a,
                  n && t < 2
                    ? [
                        {
                          x: r / 2 - 3.4,
                          y: 0.05,
                          w: 6.8,
                          h: 3.9,
                          fill: `shop`,
                          frame: rt,
                          depth: 0.9,
                          glass: { room: `lobby`, lit: 0.9 },
                        },
                      ]
                    : [],
                ),
                  Me(e, 0, r, a, 50.6, i),
                  je(e, i, 0.4, {
                    frame: rt,
                    split: 1,
                    glass: { room: `office`, lit: 0.9, tint: [170, 170, 164] },
                  }),
                  n &&
                    (e
                      .use({ surface: `concrete.precast`, wear: 0.3 })
                      .box(r / 2, 4.15, 0.9, 8.6, 0.3, 2.2, [`back`]),
                    e
                      .at(r / 2, 4.3, 2.02)
                      .sign(0, 0, 0, 4.6, 0.3, {
                        text: `MATHEMATICS`,
                        letters: `grotesk`,
                        ink: [232, 230, 224],
                        board: null,
                      }),
                    Ne(e, r * 0.2, 7.2, 3)));
                return;
              }
              let o = r / 20,
                s = [];
              if (t < 2)
                for (let e = 0; e < 20; e++)
                  for (let t = 0; t < 12; t++)
                    s.push({
                      x0: o * e + o * 0.29,
                      x1: o * e + o * 0.71,
                      y0: 6.25 + t * 3.55,
                      y1: 8.25 + t * 3.55,
                    });
              if (t === 2) e.wall(0, r, -1, i, [{ x: 0, y: 0, w: r * 0.35, h: i }]);
              else {
                (Me(
                  e.at(0, 0, -0.35).use({ surface: `panel.metal`, tint: [86, 66, 56], wear: 0.25 }),
                  0,
                  r,
                  a,
                  i,
                  s,
                ),
                  je(e.at(0, 0, -0.35), s, 0.12, {
                    frame: rt,
                    split: 1,
                    glass: { room: `office`, blinds: 0.35, lit: 0.5 },
                  }));
                for (let t = 0; t <= 20; t++) {
                  let n = o * t,
                    i = o * 0.42;
                  e.box(Math.max(i / 2, Math.min(r - i / 2, n)), a, -0.16, i, 43.5, 0.38, [
                    `back`,
                    `bottom`,
                    `top`,
                  ]);
                }
                e.at(0, 0, -1.4).wall(
                  0,
                  r,
                  -1,
                  a,
                  Array.from({ length: 10 }, (e, t) => ({
                    x: o * 2 * t + 0.35,
                    y: 0.4,
                    w: o * 2 - 0.7,
                    h: 3.7,
                    fill: `shop`,
                    frame: rt,
                    glass: { room: `office`, lit: 0.7 },
                  })),
                );
                for (let t = 0; t <= 10; t++)
                  e.box(Math.max(0.3, Math.min(r - 0.3, o * 2 * t)), -1, -0.35, 0.6, 5.9, 0.7, [
                    `top`,
                    `bottom`,
                  ]);
                (e
                  .use({ surface: `concrete.precast`, wear: 0.35 })
                  .box(r / 2, 4.550000000000001, -0.68, r, 0.55, 1.44, [`back`]),
                  e
                    .use({ surface: `concrete.precast`, wear: 0.35 })
                    .box(r / 2, 47.5, -0.3, r, 0.9, 0.72, [`back`, `left`, `right`]));
              }
            }),
          ),
            e.use(`roof.gravel`).face(st.ring.map(([e, t]) => [e, 48.35, t])),
            e
              .at(st.wide / 2, i, -11)
              .use({ surface: `brick.iron`, tint: s(`brick.iron`, ...n) })
              .box(0, 0, 0, 26, 4.4, 9, [`bottom`]),
            b(e, st.ring));
        },
      }),
      (lt = m([
        [412.44, -736.79],
        [429.12, -763.14],
        [415.99, -771.34],
        [415.05, -769.83],
        [410.28, -772.82],
        [409.59, -771.72],
        [402.9, -775.91],
        [400.25, -771.7],
        [398.26, -772.95],
        [393.17, -764.87],
        [393.84, -764.45],
        [386.64, -752.83],
      ])),
      (ut = {
        id: `wsq-loft-1901`,
        name: `The loft building of 1901`,
        x: lt.x,
        z: lt.z,
        yaw: lt.yaw,
        radius: lt.radius,
        height: 49,
        replaces: [866668348],
        build(e, t) {
          let n = e.use({
              surface: `brick.buff`,
              tint: s(`brick.buff`, 176, 146, 112),
              wear: 0.45,
            }),
            r = { surface: `terracotta`, tint: [206, 188, 158], wear: 0.4 },
            i = lt.ring.length,
            a = { surface: `wood.painted`, tint: [62, 72, 62], wear: 0.3 },
            o = { room: `office`, lit: 0.45, blinds: 0.2 },
            c = (e) => (e === 0 ? 0 : 5 + (e - 1) * 4.05),
            l = (e, n, i) => {
              let s = n / 5,
                l = e.use(r),
                u = [],
                d = [],
                f = [];
              for (let e = 0; e < 5; e++) {
                let t = s * e;
                u.push({
                  x: t + 0.95,
                  y: e === i ? 0.1 : 0.75,
                  w: s - 1.9,
                  h: e === i ? 3.8 : 3.15,
                  fill: e === i ? `doors` : `shop`,
                  frame: a,
                  glass: { room: `lobby` },
                  depth: 0.5,
                });
                for (let e of [0, 1])
                  u.push({
                    x: t + 0.95 + (e * (s - 1.7)) / 2,
                    y: c(1) + 0.75,
                    w: (s - 2.1) / 2,
                    h: 2.55,
                    frame: a,
                    glass: o,
                    depth: 0.4,
                    panes: [1, 1],
                  });
                for (let e = 2; e < 8; e++)
                  for (let n of [0, 1, 2])
                    d.push({
                      x: t + 0.95 + (n * (s - 1.78)) / 3,
                      y: c(e) + 0.8,
                      w: (s - 2.3) / 3,
                      h: 2.45,
                      frame: a,
                      glass: o,
                      depth: 0.3,
                      panes: [1, 1],
                      sill: !0,
                    });
                f.push({
                  x: t + 0.95,
                  y: c(8) + 0.7,
                  w: s - 1.9,
                  h: 6.4,
                  head: `arch`,
                  rise: 1.15,
                  fill: `fixed`,
                  frame: a,
                  glass: o,
                  trim: r,
                  depth: 0.45,
                  panes: [3, 3],
                });
              }
              if (
                (l.wall(0, n, -1, c(2) - 0.35, u),
                e.wall(0, n, c(2) - 0.35, c(8), d),
                e.wall(0, n, c(8), 42, f),
                l.cornice(
                  [
                    [0, 0],
                    [n, 0],
                  ],
                  c(1) - 0.3,
                  `simple`,
                  0.4,
                ),
                l.cornice(
                  [
                    [0, 0],
                    [n, 0],
                  ],
                  c(2) - 0.35,
                  `dentil`,
                  0.6,
                ),
                l.cornice(
                  [
                    [0, 0],
                    [n, 0],
                  ],
                  c(8) - 0.35,
                  `simple`,
                  0.55,
                ),
                e.use({ surface: `copper.green`, tint: [150, 150, 130], wear: 0.5 }).cornice(
                  [
                    [0, 0],
                    [n, 0],
                  ],
                  41.8,
                  `modillion`,
                  1.7,
                ),
                t !== 2)
              )
                for (let t = 0; t <= 5; t++) {
                  let r = Math.max(0.42, Math.min(n - 0.42, s * t));
                  (e.box(r, c(2) + 0.3, 0.08, 0.84, c(8) - c(2) - 0.7, 0.16, [
                    `back`,
                    `bottom`,
                    `top`,
                  ]),
                    l.box(r, c(8) + 0.25, 0.1, 0.9, 6.4, 0.2, [`back`, `bottom`]));
                }
            };
          (f(n, lt.ring, 0, (e, t) => l(e, t, -1)),
            f(n, lt.ring, i - 1, (e, t) => l(e, t, 1)),
            p(e.use({ surface: `brick.old`, wear: 0.6 }), lt.ring, -1, 42.5, {
              open: [0, i - 1],
              roof: `roof.tar`,
            }),
            f(e, lt.ring, i - 1, (e, t) => Ne(e, t * 0.34, 8.1, 2.8)),
            b(e, lt.ring));
        },
      }),
      (dt = [ot, ct, ut]));
  }))();
}
var pt;
function mt() {
  return (mt = t(() => {
    (d(),
      (pt = [
        {
          id: `nocturne`,
          title: `The grand in the park`,
          line: `He wheels nine hundred pounds of piano here from a storage room on MacDougal Street.`,
          x: S.x,
          z: S.z,
          y: void 0,
          by: `stop`,
          radius: 10,
          hint: `That is a real piano. Somebody might play if you stayed.`,
          cue: `tune+birds`,
          settings: {
            on: `piano`,
            gap: 0.3,
            level: 1.2,
            "birds.n": 24,
            "birds.dx": -9,
            "birds.dz": 5,
            "birds.after": 2,
          },
        },
        {
          id: `republic`,
          title: `Free and independent`,
          line: `In January 1917 six friends climbed the arch with balloons and lanterns and declared the Village a republic.`,
          x: 259.98,
          z: -883.89,
          y: 24,
          by: `look`,
          radius: 70,
          hint: `A little door in the west pier leads to the roof. Look who has gone up.`,
          cue: `lights+rise+tune`,
          settings: {
            "lights.dx": -8.7,
            "lights.dz": -2.3,
            "lights.dy": 23.35,
            "lights.ex": 5.9,
            "lights.ez": 6.7,
            "lights.ey": 23.35,
            "lights.n": 18,
            "lights.size": 0.22,
            "lights.colour": `#ff9a4a`,
            "lights.sag": 0.2,
            "rise.what": `balloons`,
            "rise.n": 8,
            "rise.after": 1.5,
            "rise.dy": 24,
            "tune.on": `trumpet`,
            "tune.gap": 0.22,
            "tune.after": 1,
          },
        },
        {
          id: `plunge`,
          title: `High water`,
          line: `Before it was a fountain for looking at, half the neighbourhood cooled its feet in it, and it still does.`,
          x: y.x,
          z: y.z,
          by: `bell`,
          radius: 26,
          hint: `The pump house can hear a bicycle bell.`,
          cue: `washington-square.plunge+birds`,
          settings: { "birds.n": 40, "birds.wide": 9, "birds.dx": 16, "birds.dz": -4 },
        },
        {
          id: `brook`,
          title: `Minetta Brook`,
          line: `The street bends because a trout brook did. It still runs under here, and cellars know it.`,
          x: -108,
          z: -725.6,
          by: `stop`,
          radius: 9,
          hint: `The lane has a bend that no surveyor drew. Stop on the lid and listen.`,
          cue: `washington-square.brook+animal`,
          settings: {
            "animal.who": `duck`,
            "animal.n": 4,
            "animal.dx": -4,
            "animal.dz": 1,
            "animal.ex": 15,
            "animal.ez": -7,
            "animal.speed": 0.8,
            "animal.after": 1.2,
          },
        },
        {
          id: `machine`,
          title: `Full steam since 1927`,
          line: `The first espresso machine in the Village, all brass and an angel on top, still stands inside.`,
          x: -10.4,
          z: -778.2,
          y: void 0,
          by: `bell`,
          radius: 16,
          hint: `Order like a regular: ring for it.`,
          cue: `steam+sound`,
          settings: {
            "steam.strong": 1.4,
            "steam.wide": 0.9,
            "steam.dy": 1.2,
            clip: `steam.burst`,
            times: 2,
            gap: 1.1,
            level: 1,
          },
        },
        {
          id: `check`,
          title: `Check`,
          line: `Five minutes, five dollars, and he saw your opening before you sat down.`,
          x: 96.2,
          z: -868.2,
          by: `pass`,
          radius: 29,
          hint: `The tables in the south-west corner have been in play since before you were born.`,
          cue: `sound+drop`,
          settings: {
            clip: `click`,
            times: 12,
            gap: 0.21,
            level: 1,
            "drop.what": `coin`,
            "drop.high": 0.9,
            "drop.push": 0.9,
            "drop.after": 1.8,
          },
        },
        {
          id: `studio`,
          title: `Early evening`,
          line: `A painter of quiet windows kept the top floor of number 3 for fifty years, and hauled his coal up the stairs.`,
          x: 371.6,
          z: -853.6,
          y: 17,
          by: `look`,
          radius: 48,
          hint: `One house in the Row has a painter\u2019s window under the roof.`,
          cue: `lights`,
          settings: {
            n: 5,
            dx: -1.9,
            dz: -1.6,
            dy: 17,
            ex: 2,
            ez: 0.9,
            ey: 17,
            colour: `#ffd48a`,
            size: 0.34,
            wire: !1,
            each: 0.5,
            hold: 90,
            sag: 0,
          },
        },
        {
          id: `basket`,
          title: `Pass the hat`,
          line: `The cellars on this block paid singers with whatever landed in the basket. One of them won the Nobel Prize.`,
          x: -29,
          z: -760.5,
          by: `trick`,
          radius: 18,
          hint: `Playing for the basket takes nerve. Do something worth a quarter.`,
          cue: `tune+drop`,
          settings: {
            on: `guitar`,
            gap: 0.13,
            level: 1.1,
            "drop.what": `coin`,
            "drop.n": 7,
            "drop.high": 1.4,
            "drop.wide": 1.6,
            "drop.after": 2.4,
          },
        },
        {
          id: `elm`,
          title: `The oldest neighbour`,
          line: `This English elm was a sapling when the Dutch still counted the farms. It has outlived every story about it.`,
          x: 120.2,
          z: -957.2,
          by: `stop`,
          radius: 13,
          hint: `One tree at the north-west corner is older than the country. Pay a visit.`,
          cue: `animal+bits`,
          settings: {
            "animal.who": `squirrel`,
            "animal.n": 3,
            "animal.carries": `acorn`,
            "animal.ex": 7,
            "animal.ez": 4,
            "animal.speed": 2.4,
            "bits.what": `leaves`,
            "bits.n": 90,
            "bits.high": 16,
            "bits.wide": 9,
          },
        },
        {
          id: `lastbus`,
          title: `No through traffic`,
          line: `Buses used to turn under the arch. In 1958 the mothers of the Village closed the road for good.`,
          x: 266.4,
          z: -893,
          by: `pass`,
          radius: 9,
          hint: `Fifth Avenue once ran straight on through the park. Try it.`,
          cue: `greens+horns+bits`,
          settings: { blocks: 8, n: 3, "bits.what": `leaves`, "bits.n": 90, "bits.from": `wake` },
        },
        {
          id: `curtain`,
          title: `First curtain`,
          line: `A sailor named Gene brought his trunk of plays to a stable here. Four Pulitzers later, the doors are still green.`,
          x: 21.2,
          z: -825.6,
          by: `stop`,
          radius: 11,
          hint: `Three green doors, one very small theatre. Wait for the lights.`,
          cue: `lights+tune+sound`,
          settings: {
            "lights.dx": -3.8,
            "lights.dz": 2.5,
            "lights.dy": 4.25,
            "lights.ex": -0.05,
            "lights.ez": -3.45,
            "lights.ey": 4.25,
            "lights.n": 20,
            "lights.size": 0.07,
            "lights.sag": 0.1,
            "lights.colour": `#ffd890`,
            "tune.on": `accordion`,
            "tune.gap": 0.3,
            clip: `applause`,
            "sound.after": 2.6,
            "sound.level": 0.7,
          },
        },
        {
          id: `andone`,
          title: `And one`,
          line: `The court is too short and the wire is too close, and half the best guards in the city learned here.`,
          x: -84.2,
          z: -871.8,
          by: `trick`,
          radius: 17,
          hint: `The crowd at the wire has seen every move there is. Show them another.`,
          cue: `drop+sound`,
          settings: {
            "drop.what": `basketball`,
            "drop.high": 3.2,
            "drop.push": 2.4,
            "drop.dx": 1.5,
            "drop.dz": 2,
            "drop.ex": -12,
            "drop.ez": 3,
            clip: `applause`,
            "sound.after": 0.5,
          },
        },
        {
          id: `oldwood`,
          title: `A stubborn tenant`,
          line: `A wild turkey walked into town one autumn, liked the oaks here, and has never paid rent.`,
          x: 55.4,
          z: -430.8,
          by: `stop`,
          radius: 14,
          hint: `Something is scratching in the leaves behind a fence on LaGuardia Place.`,
          cue: `animal+birds`,
          settings: {
            "animal.who": `turkey`,
            "animal.n": 3,
            "animal.dx": 0.6,
            "animal.dz": 1.2,
            "animal.ex": -3.2,
            "animal.ez": -9,
            "animal.speed": 0.9,
            "birds.who": `starling`,
            "birds.n": 26,
            "birds.dx": 12,
            "birds.dz": 3,
            "birds.dy": 9,
          },
        },
      ]));
  }))();
}
function ht(e, t) {
  let n = m(e, t);
  return {
    id: `wsq-marble-church`,
    name: `The marble church`,
    x: n.x,
    z: n.z,
    yaw: n.yaw,
    radius: n.radius,
    height: 24,
    replaces: [787061782],
    build(e, t) {
      let i = e.use(gt),
        a = n.wide,
        o = 2.9,
        s = a / 2,
        c = 12.6,
        l = 18.6,
        u = 15.2,
        d = { room: `home`, lit: 0.5 },
        f = (e, t, n, r, i = [2, 4]) => ({
          x: e - n / 2,
          y: t,
          w: n,
          h: r,
          head: `arch`,
          fill: `casement`,
          depth: 0.4,
          trim: gt,
          frame: _t,
          glass: d,
          panes: i,
        });
      if (t === 2) i.wall(0, a, -1, 15, [{ x: 0, y: 0, w: a * 0.3, h: c }]);
      else {
        (i.wall(o, a - o, -1, c, [
          {
            x: s - 1.05,
            y: 0.75,
            w: 2.1,
            h: 4.1,
            head: `arch`,
            fill: `doors`,
            depth: 0.5,
            trim: gt,
            frame: { surface: `wood.painted`, tint: [96, 32, 28] },
          },
          f(s, 6.1, 5.4, 6.3, [4, 4]),
          f(s - 4.1, 6.4, 1.2, 4.4, [1, 4]),
          f(s + 4.1, 6.4, 1.2, 4.4, [1, 4]),
        ]),
          i.at(0, 0, 0.02).arch(s, 9.7, 5.4, 2.7, { ring: 0.5, out: 0.22 }));
        let e = i.at(s, 0, 1);
        (e.wall(
          -2.3,
          2.3,
          -1,
          5.4,
          [{ x: -1.25, y: -1, w: 2.5, h: 5.9, head: `arch`, fill: `none`, trim: gt }],
          { thick: 1, back: !1 },
        ),
          e.pediment(0, 5.4, 4.9, 1.5, 0.25));
        for (let t of [-1, 1])
          e.face(
            t < 0
              ? [
                  [-2.3, -1, -1],
                  [-2.3, -1, 0],
                  [-2.3, 5.4, 0],
                  [-2.3, 5.4, -1],
                ]
              : [
                  [2.3, -1, 0],
                  [2.3, -1, -1],
                  [2.3, 5.4, -1],
                  [2.3, 5.4, 0],
                ],
          );
        e.face([
          [-2.3, 5.4, 0],
          [2.3, 5.4, 0],
          [2.3, 5.4, -1],
          [-2.3, 5.4, -1],
        ]);
        for (let e of [-1, 1]) {
          let t = e < 0 ? o / 2 : a - o / 2,
            n = i.at(0, 0, 0.35);
          (n.wall(t - o / 2, t + o / 2, -1, u, [
            f(t, 1.6, 0.95, 3, [1, 3]),
            f(t, 6.3, 0.95, 6.2, [1, 4]),
          ]),
            n.box(t, -1, -2.9 / 2 - 0.002, 2.896, 16.2, o, [`front`, `bottom`, `top`]));
        }
        for (let e of [5.3, 11.7])
          for (let [t, n, r] of [
            [0, o, 0.35],
            [o, a - o, 0],
            [a - o, a, 0.35],
          ])
            i.box((t + n) / 2, e, r + 0.07, n - t, 0.26, 0.14, [`back`]);
      }
      let m = i.at(0, 0, 0.002);
      (m.face([
        [o, c, 0],
        [a - o, c, 0],
        [s, l, 0],
      ]),
        t < 2 &&
          (m
            .use({ surface: `stone.marble`, tint: [200, 198, 192] })
            .at(s, 13.5, 0.02)
            .turn(0, -Math.PI / 2, 0)
            .lathe(
              0,
              0,
              0,
              [
                [0.95, -0.02],
                [0.95, 0.1],
                [0.72, 0.1],
                [0.72, 0.02],
              ],
              18,
            ),
          m
            .at(s, 13.5, 0.03)
            .turn(0, -Math.PI / 2, 0)
            .use(`glass.dark`)
            .lathe(
              0,
              0,
              0,
              [
                [0.72, 0],
                [0, 0.001],
              ],
              14,
            )));
      let h = i.upTo(0);
      if (h)
        for (let e of [-1, 1])
          for (let t = 0; t < 9; t++) {
            let n = (t + 0.5) / 9,
              r = s + e * (s - o) * (1 - n),
              i = c + 6.000000000000002 * n;
            h.box(r, i - 0.5, 0.1, 0.3, 0.7, 0.2, [`back`]);
          }
      for (let e of [-1, 1]) {
        let t = s + e * (s - o),
          n = [
            [t, c, 0.3],
            [s, l, 0.3],
            [s, 18.950000000000003, 0.3],
            [t, 12.95, 0.3],
          ],
          r = n.map(([e, t]) => [e, t, -0.4]);
        i.face(e < 0 ? n : [...n].reverse());
        let a = [n[3], n[2], r[2], r[3]];
        i.face(e < 0 ? a : [...a].reverse());
        let u = [r[0], r[1], n[1], n[0]];
        i.face(e < 0 ? u : [...u].reverse());
      }
      for (let e of [-1, 1]) {
        let n = e < 0 ? o / 2 : a - o / 2;
        if (
          (i.at(n, 0, 0.35 - o / 2).cornice(
            [
              [0, o / 2],
              [o / 2, o / 2],
              [o / 2, -2.9 / 2],
              [-2.9 / 2, -2.9 / 2],
              [-2.9 / 2, o / 2],
              [0, o / 2],
            ],
            u,
            `simple`,
            0.5,
          ),
          i.box(n, u, 0.35 - o / 2, 3.1999999999999997, 0.9, 3.1999999999999997, [`bottom`]),
          i.spire(n, 16.099999999999998, 0.35 - o / 2, 2.2, 2.2, 5, 8),
          t === 0)
        )
          for (let e of [-1, 1])
            for (let t of [-1, 1])
              r(i, n + e * o * 0.45, 16.099999999999998, 0.35 - o / 2 + t * o * 0.45, 0.34, 1.6);
      }
      let g = e.use({ surface: `brick.red`, tint: [230, 214, 206], wear: 0.5 }),
        _ = -Math.min(...n.ring.map((e) => e[1]));
      if (
        (p(g, n.ring, -1, c, { roof: `roof.slate` }),
        g
          .at(s, 0, -_ / 2, Math.PI / 2)
          .use(`roof.slate`)
          .roof(`gable`, _ - 0.4, a * 0.98, c, 5.700000000000002, {
            over: 0,
            ends: { surface: `brick.red`, tint: [230, 214, 206] },
          }),
        i.use({ tint: [196, 194, 188] }).steps(s, 0.1, 2.4, 3.4, 4, 0.16, 0.34),
        i.box(s, 0, 0.52, 2.48, 0.74, 1.04, [`back`, `bottom`]),
        t === 0)
      )
        for (let [t, n] of [
          [0.1, s - 1.9],
          [s + 1.9, a - 0.1],
        ])
          e.use(_t).railing(
            [
              [t, 0.15, 1.5],
              [n, 0.15, 1.5],
            ],
            1.2,
          );
      b(e, n.ring);
    },
  };
}
var gt, _t, L, vt, yt;
function bt() {
  return (bt = t(() => {
    (i(),
      (gt = { surface: `stone.marble`, tint: [222, 220, 214], wear: 0.5 }),
      (_t = { surface: `iron.painted`, tint: [24, 26, 26], wear: 0.3 }),
      (L = m([
        [390.11, -819.29],
        [359.46, -769.76],
        [386.64, -752.83],
        [393.84, -764.45],
        [393.17, -764.87],
        [398.26, -772.95],
        [394.33, -775.41],
        [400.36, -785.03],
        [404.81, -782.24],
        [416.14, -800.27],
        [417.19, -799.62],
        [418.4, -801.54],
      ])),
      (vt = {
        id: `wsq-main-building`,
        name: `The old main building`,
        x: L.x,
        z: L.z,
        yaw: L.yaw,
        radius: L.radius,
        height: 53,
        replaces: [170461145],
        build(e, t) {
          let n = { surface: `stone.limestone`, tint: [248, 244, 236], wear: 0.4 },
            r = { surface: `brick.white`, tint: [244, 236, 220], wear: 0.5 },
            i = L.ring.length,
            a = 48.2,
            o = 35.6,
            s = (e, i, s) => {
              let c = Math.round(i / 4.15),
                l = i / c,
                u = (e) => l * (e + 0.5),
                d = e.use(n),
                f = e.use(r),
                p = { room: `office`, lit: 0.5, blinds: 0.25 },
                m = { surface: `wood.painted`, tint: [74, 74, 70], wear: 0.3 },
                h = [],
                g = [],
                _ = [];
              for (let e = 0; e < c; e++) {
                let t = u(e),
                  r = s && Math.abs(e - (c - 1) / 2) < 1.1;
                (h.push(
                  r
                    ? {
                        x: t - 1.25,
                        y: 0.5,
                        w: 2.5,
                        h: 5,
                        head: `arch`,
                        fill: `doors`,
                        frame: { surface: `wood.varnished` },
                        trim: n,
                        depth: 0.5,
                      }
                    : {
                        x: t - 1.35,
                        y: 1.5,
                        w: 2.7,
                        h: 3.8,
                        head: `keystone`,
                        fill: `fixed`,
                        frame: m,
                        trim: n,
                        glass: p,
                        panes: [3, 2],
                        depth: 0.4,
                      },
                ),
                  h.push({
                    x: t - 1.3,
                    y: 7.3,
                    w: 2.6,
                    h: 2.9,
                    fill: `fixed`,
                    frame: m,
                    glass: p,
                    panes: [3, 2],
                    depth: 0.35,
                  }));
                for (let e = 0; e < 6; e++)
                  for (let r of [-0.82, 0.82])
                    g.push({
                      x: t + r - 0.62,
                      y: 12.1 + e * 3.85,
                      w: 1.24,
                      h: 2.5,
                      head: e === 5 ? `arch` : `flat`,
                      frame: m,
                      trim: n,
                      glass: p,
                      panes: [1, 1],
                    });
                for (let e = 0; e < 3; e++)
                  _.push({
                    x: t - 1.3,
                    y: 36.5 + e * 3.85,
                    w: 2.6,
                    h: 2.8,
                    fill: `fixed`,
                    frame: m,
                    glass: p,
                    panes: [3, 1],
                    depth: 0.35,
                  });
              }
              if (
                (d.wall(0, i, -1, 11.2, h),
                f.wall(0, i, 11.2, o, g),
                d.wall(0, i, o, a, _),
                d.cornice(
                  [
                    [0, 0],
                    [i, 0],
                  ],
                  10.9,
                  `simple`,
                  0.6,
                ),
                d.cornice(
                  [
                    [0, 0],
                    [i, 0],
                  ],
                  34.9,
                  `dentil`,
                  0.75,
                ),
                t === 2)
              )
                return;
              let v = d.upTo(0);
              if (v)
                for (let e = 0.5; e < 6.4; e += 0.72)
                  for (let t = 0; t <= c; t++) {
                    let n = l * t,
                      r = Math.min(0.68, l * 0.16),
                      a = t === 0 || t === c;
                    v.box(a ? (t ? i - r / 2 : r / 2) : n, e, 0.03, a ? r : r * 2, 0.6, 0.06, [
                      `back`,
                    ]);
                  }
              d.box(i / 2, 6.45, 0.06, i, 0.34, 0.12, [`back`]);
              for (let e = 0; e <= c; e++) {
                let t = Math.max(0.5, Math.min(i - 0.5, l * e));
                (s && e && e < c
                  ? d.column(t, 35.7, 0.32, 11.900000000000002, 0.42, `ionic`, !1)
                  : d.pilaster(t, o, 47.7, 0.9, 0.2, `ionic`),
                  f.box(t, 11.6, 0.07, 0.85, 23.200000000000003, 0.14, [`back`, `top`, `bottom`]));
              }
              if (s) {
                d.box(i / 2, 35.58, 0.4, i, 0.12, 0.9, [`back`]);
                let e = d.at(i / 2, 0, 0);
                for (let t of [-4.16, 0, 4.16]) e.column(t, 0.5, 0.75, 5.2, 0.4, `doric`, !0);
                (e.box(0, 5.7, 0.6, 9.6, 0.85, 1.3, [`back`]),
                  e.steps(0, 0.12, 2.5, 9.4, 3, 0.14, 0.36),
                  e.box(0, 0, 0.7, 9.4, 0.54, 1.44, [`back`, `bottom`]));
              }
            };
          (f(e, L.ring, 0, (e, t) => s(e, t, !0)),
            f(e, L.ring, 1, (e, t) => s(e, t, !1)),
            f(e, L.ring, i - 1, (e, t) => s(e, t, !1)),
            p(e.use({ surface: `brick.buff`, wear: 0.6 }), L.ring, -1, 48, {
              open: [0, 1, i - 1],
              roof: `roof.tar`,
            }));
          let c = L.ring[2],
            l = L.ring[1],
            u = L.ring[0],
            d = L.ring[i - 1];
          (e.use(n).cornice([d, u, l, c], a, `modillion`, 1.5),
            e
              .use(n)
              .at(L.wide / 2, 0, -9)
              .box(0, a, 0, L.wide * 0.5, 3, 10, [`bottom`]),
            b(e, L.ring));
        },
      }),
      (yt = [
        vt,
        ht(
          [
            [2.39, -901.41],
            [17.41, -891.95],
            [31.58, -914.49],
            [28.61, -916.36],
            [29.5, -917.77],
            [20.52, -923.42],
            [19.63, -922.01],
            [16.56, -923.94],
          ],
          0,
        ),
      ]));
  }))();
}
function R(e, t, n, r, i, a = {}) {
  let o = typeof a.awning == `object` ? a.awning : void 0;
  return {
    building: e,
    trade: t,
    name: n,
    edge: a.edge ?? 0,
    from: a.from,
    to: a.to,
    lettering: a.letters,
    awning: a.awning === void 0 ? void 0 : !!a.awning,
    colours: { frame: a.frame ?? z, sign: r, letters: i, ...(o ? { awning: o } : {}) },
  };
}
var z, B, V, H, U, xt, St, W, G, K, Ct, wt, Tt, Et, Dt, Ot;
function kt() {
  return (kt = t(() => {
    ((z = [20, 20, 21]),
      (B = [238, 228, 204]),
      (V = [240, 238, 232]),
      (H = [164, 32, 30]),
      (U = [26, 66, 46]),
      (xt = [18, 44, 34]),
      (St = [24, 36, 66]),
      (W = [214, 176, 92]),
      (G = [240, 196, 52]),
      (K = [92, 58, 36]),
      (Ct = [94, 24, 28]),
      (wt = [22, 92, 96]),
      (Tt = [216, 104, 36]),
      (Et = [70, 130, 176]),
      (Dt = (e, t, n, r = 0) => ({ building: e, trade: `stoop`, edge: r, from: t, to: n })),
      (Ot = [
        ...[1749570948, 2103306457, 4284729554, 4171631845, 3733835283, 3141864898, 3617804683].map(
          (e) => ({ building: e, trade: `none` }),
        ),
        ...[1, 2, 3, 4].map((e) => ({
          building: 3617804683,
          trade: e === 2 ? `lobby` : `none`,
          edge: e,
        })),
        R(1913143054, `bistro`, `South Circle`, [44, 59, 77], [221, 210, 182], {
          edge: 0,
          from: 0,
          to: 6.7,
          letters: `serif.book`,
        }),
        { building: 1913143054, trade: `none`, edge: 0, from: 6.7, to: 31.9 },
        R(356398154, `cafe`, `Caff\u00e8 Durante`, [30, 60, 44], B, {
          letters: `script`,
          awning: [34, 78, 56],
          frame: xt,
        }),
        R(772907003, `trattoria`, `Villa Gandolfi`, Ct, B, {
          from: 0,
          to: 7,
          letters: `serif.slant`,
          awning: Ct,
          frame: K,
        }),
        R(772907003, `hair`, `Tony & Sal`, V, z, { from: 7, to: 12 }),
        R(886079004, `bistro`, `Le Bouffon Caf\u00e9`, [58, 40, 28], W, {
          from: 17,
          to: 30.2,
          letters: `roman`,
          awning: [120, 30, 30],
          frame: K,
        }),
        R(886079004, `tattoo`, `Village Ink Parlor`, z, H, {
          from: 0,
          to: 5.5,
          letters: `slab.caps`,
        }),
        R(886079004, `halal`, `Mizrak Kebab House`, H, G, { from: 5.5, to: 11 }),
        Dt(886079004, 11, 13),
        R(886079004, `smoke`, `Cloud Nine Smoke`, [44, 28, 74], [150, 230, 120], {
          from: 13,
          to: 17,
        }),
        R(886079004, `bistro`, `Le Bouffon Caf\u00e9`, [58, 40, 28], W, {
          edge: 1,
          letters: `roman`,
          awning: [120, 30, 30],
          frame: K,
        }),
        R(3473836681, `bar`, `The Wicked Wren`, z, W, {
          from: 0,
          to: 8,
          letters: `serif.old`,
          frame: z,
        }),
        R(3473836681, `pizza`, `Cecil's Pizza`, H, V, { from: 8, to: 14 }),
        R(3473836681, `icecream`, `Gelateria Bianca`, V, [206, 84, 120], { from: 14, to: 19.7 }),
        R(2796288793, `souvenirs`, `MacDougal Threads & Tees`, G, H, { from: 0, to: 5.6 }),
        R(2437226124, `indian`, `Kathi & Roti`, Tt, V, { letters: `rounded` }),
        R(4166341427, `indian`, `The Anda Roll Company`, [150, 40, 30], [250, 214, 120], {
          from: 0,
          to: 5.7,
          letters: `slab`,
        }),
        R(3006015451, `bar`, `Thirsty Sparrow`, U, W, { from: 0, to: 5.4, letters: `slab.caps` }),
        R(2329479386, `vintage`, `Second Set Vintage`, z, B, { edge: 1, from: 0, to: 5.6 }),
        R(4225632820, `takeout`, `Dragon Noodle Bar`, H, G, { from: 0, to: 5.6 }),
        R(2629238682, `icecream`, `Pudding & Rye`, V, Tt, { from: 0, to: 5.5, letters: `rounded` }),
        R(2847567217, `pub`, `Off the Cart`, [38, 26, 18], [232, 200, 120], {
          letters: `slab.caps`,
          frame: K,
        }),
        R(558028826, `cafe`, `Caff\u00e8 Borghese`, [96, 28, 26], B, {
          from: 0,
          to: 7,
          letters: `script`,
          awning: [110, 30, 28],
        }),
        R(558028826, `psychic`, `Reader & Advisor`, [70, 30, 96], [240, 220, 140], {
          from: 7,
          to: 10,
        }),
        R(558028826, `smoke`, `Smoke Signal`, z, [120, 220, 120], { from: 10, to: 14 }),
        R(558028826, `pizza`, `Village Corner Pizza`, U, V, { from: 14, to: 20.4, awning: U }),
        R(3238415159, `halal`, `Falafel Saad`, U, V, { from: 0, to: 5.4 }),
        R(3723113682, `club`, `The Mummers Basement`, z, H, { letters: `marquee` }),
        R(2442573253, `thai`, `Thai Lotus`, [70, 36, 90], W, { from: 0, to: 5.8 }),
        R(2646156484, `vietnamese`, `Hanoi Hut`, [236, 226, 200], [60, 44, 34], {
          from: 0,
          to: 5.6,
          letters: `grotesk.condensed`,
          frame: K,
        }),
        R(3470541956, `taqueria`, `Ma\u00edz y Mar`, wt, [250, 226, 150], { from: 0, to: 6 }),
        R(2207129773, `pizza`, `Thistle Pizza`, [40, 62, 36], B, {
          from: 0,
          to: 5.8,
          letters: `serif.warm`,
          frame: U,
        }),
        R(1067703150, `cocktails`, `The Lamplight`, z, [250, 210, 120], {
          from: 0,
          to: 5.7,
          letters: `neon`,
        }),
        R(1226215288, `bar`, `Grey Dawn Ale House`, St, B, { from: 0, to: 6 }),
        R(3587657991, `ramen`, `Kettle & Noodle`, H, B, { from: 0, to: 5.4 }),
        R(1910158864, `instruments`, `Strings of Macdougal`, K, W, {
          from: 0,
          to: 5.8,
          letters: `serif.old`,
        }),
        R(3885041013, `bar`, `The Sidelong Goose`, [52, 70, 62], B, { from: 0, to: 6 }),
        R(3011119214, `greek`, `Olive & Oregano`, [30, 84, 140], V, { from: 0, to: 5.6 }),
        R(1970662925, `boutique`, `La Petite Rue`, [222, 206, 190], z, { from: 0, to: 5.6 }),
        R(2216205565, `steakhouse`, `Bleecker Corner Tavern`, z, [226, 40, 34], {
          edge: 1,
          letters: `neon`,
          frame: z,
        }),
        R(2216205565, `steakhouse`, `Bleecker Corner Tavern`, z, [226, 40, 34], {
          from: 12,
          to: 20.2,
          letters: `neon`,
          frame: z,
        }),
        R(3698469210, `club`, `Cafe Huh?`, [24, 22, 26], G, {
          edge: 1,
          letters: `comic`,
          frame: [120, 30, 34],
        }),
        R(567196328, `halal`, `Olive Branch Caf\u00e9`, [32, 70, 44], [244, 222, 150], {
          from: 0,
          to: 5.2,
          letters: `serif.warm`,
          awning: [32, 70, 44],
        }),
        {
          building: 567196328,
          trade: `club`,
          name: `Comedy Larder`,
          edge: 0,
          from: 5.2,
          to: 8.4,
          lettering: `comic`,
          colours: { frame: z, sign: H, letters: V },
        },
        R(567196328, `halal`, `Fadoul\u2019s Falafel`, [46, 92, 52], V, {
          from: 8.4,
          to: 12.2,
          letters: `slab`,
          awning: [46, 92, 52],
          frame: K,
        }),
        R(567196328, `cafe`, `Caff\u00e8 Ruggero`, xt, W, {
          from: 12.2,
          to: 19,
          letters: `script`,
          awning: [28, 78, 58],
          frame: xt,
        }),
        Dt(567196328, 19, 21),
        R(567196328, `pizza`, `Lenny\u2019s of MacDougal`, H, V, {
          from: 21,
          to: 28.9,
          letters: `grotesk.heavy`,
          awning: H,
        }),
        R(567196328, `pizza`, `Lenny\u2019s of MacDougal`, H, V, {
          edge: 1,
          letters: `grotesk.heavy`,
          awning: H,
        }),
        R(1488278439, `club`, `The Shuffle Room`, [46, 20, 60], [250, 180, 60], {
          edge: 1,
          letters: `poster`,
        }),
        R(1488278439, `club`, `The Shuffle Room`, [46, 20, 60], [250, 180, 60], {
          from: 0,
          to: 12.6,
          letters: `poster`,
        }),
        R(756750213, `trattoria`, `La Campana di Gregorio`, [38, 28, 24], [240, 190, 90], {
          letters: `serif.slant`,
          frame: K,
        }),
        R(2313560635, `books`, `Minor Key Music Books`, z, B, { edge: 1 }),
        R(3732120249, `gym`, `Village Strength`, z, V, { edge: 1 }),
        R(912758728, `pub`, `The Curious Pub`, [60, 26, 22], W, {
          from: 0,
          to: 9,
          letters: `serif.old`,
          frame: K,
        }),
        R(1361021141, `club`, `The Sullen Hour`, [30, 58, 110], V, {
          letters: `slab.caps`,
          awning: [30, 58, 118],
          frame: [40, 30, 26],
        }),
        R(1674656717, `club`, `Umbra Blues`, St, [110, 180, 240], { letters: `neon`, frame: z }),
        R(3780085773, `pub`, `The Dun Stag`, [150, 28, 26], W, {
          from: 0,
          to: 9,
          letters: `serif.old`,
          frame: Ct,
        }),
        R(3780085773, `deli`, `Bleecker Gourmet Corner`, U, G, { from: 9, to: 17.5, awning: U }),
        R(1748795373, `pharmacy`, `Hutchins Chemists`, V, [30, 92, 60], { edge: 1, frame: U }),
        R(1679940855, `pub`, `Whelan Place`, [24, 40, 34], B, { letters: `serif.old`, frame: xt }),
        R(3400982440, `bank`, `Hudson & Houston Bank`, Et, V, { from: 0, to: 9 }),
        R(3126634653, `sushi`, `Shizue Sushi`, z, V, {}),
        R(3606853786, `greek`, `Greek Islander`, [30, 84, 150], V, { from: 0, to: 5.8 }),
        R(2007373119, `taqueria`, `Ramoncito\u2019s`, H, G, { from: 0, to: 5.6, awning: H }),
        R(2780926285, `coffee`, `Third String Coffee`, V, z, { edge: 1 }),
        R(305225043, `bagels`, `Bleecker Bagelry`, G, z, { edge: 1 }),
        R(2780194251, `tattoo`, `Sharpmark Tattoo`, z, V, { from: 0, to: 5.8 }),
        R(883887599, `jeweller`, `Silver of the Village`, [40, 40, 48], [224, 224, 230], {
          from: 0,
          to: 5.7,
        }),
        R(715014684, `thai`, `Wild Basil`, [36, 84, 56], B, { from: 0, to: 5.5 }),
        R(335459326, `pizza`, `Pizza Box & Garden`, H, B, { awning: H }),
        R(914539574, `burgers`, `The Sixty-Six Grill`, H, V, { letters: `grotesk.heavy` }),
        R(558028826, `bar`, `Bleecker Corner Bar`, U, W, {
          edge: 1,
          from: 0,
          to: 9,
          letters: `slab.caps`,
        }),
        R(3473836681, `bar`, `The Wicked Wren`, z, W, { edge: 1, letters: `serif.old` }),
        R(444430376, `trattoria`, `Trattoria Pesce Blu`, Et, V, { from: 0, to: 8.5 }),
        R(1190635839, `antiques`, `Village Standard Lamps`, xt, W, {}),
        R(4284246059, `supermarket`, `Bleecker Market`, U, V, { from: 0, to: 7 }),
        R(3778503882, `coffee`, `Punta Cana Importing Co.`, [120, 26, 24], W, {
          letters: `serif.old`,
          awning: [120, 26, 24],
          frame: [96, 22, 20],
        }),
        R(1139237566, `gourmet`, `Faicella\u2019s Pantry`, V, H, {}),
        R(728893119, `wine`, `Minetta Brook Wines`, [44, 64, 80], B, { edge: 1, from: 0, to: 8 }),
        R(728893119, `barber`, `Astorino Barbers`, V, H, { edge: 1, from: 8, to: 13 }),
        R(728893119, `florist`, `Bedford Bloom`, [52, 76, 52], V, { edge: 1, from: 13, to: 20.7 }),
        R(1458017467, `bank`, `Merchants\u2019 & Makers\u2019`, St, V, {}),
        R(4062757837, `theatre`, `The Bleecker Playhouse`, [130, 26, 30], W, {
          from: 0,
          to: 10,
          letters: `marquee`,
        }),
        R(4062757837, `tea`, `Basket of Eels`, wt, B, { from: 10, to: 15.6 }),
        R(653232243, `pharmacy`, `Barrow Apothecary & Drugs`, V, H, { from: 2, to: 18 }),
        { building: 653232243, trade: `lobby`, edge: 0, from: 18, to: 26 },
        R(653232243, `club`, `Le Poulpe Bleu`, z, [90, 190, 250], {
          from: 26,
          to: 37,
          letters: `neon`,
        }),
        R(653232243, `theatre`, `The Borough Arch`, [120, 28, 30], B, {
          from: 37,
          to: 47,
          letters: `marquee`,
        }),
        R(653232243, `gym`, `Atrium Athletic`, z, G, { from: 47, to: 60 }),
        R(187042422, `diner`, `Sullivan Coffee Shop`, H, V, { edge: 1, letters: `script` }),
        R(1139791325, `cobbler`, `Bleecker Shoe Repair`, G, z, { from: 0, to: 4.8 }),
        R(1186881484, `records`, `Bleecker Street Vinyl`, z, Tt, {
          from: 0,
          to: 4.9,
          letters: `poster`,
        }),
        R(1652539841, `nails`, `Rose Nails`, V, [214, 90, 130], { from: 0, to: 5 }),
        R(1391799075, `pizza`, `Two Cousins Slice`, U, V, {}),
        R(39865401, `hats`, `Brim & Band`, [70, 52, 40], B, { edge: 1, from: 0, to: 5 }),
        R(7721342, `cleaners`, `Bleecker Cleaners`, Et, V, { edge: 1, from: 0, to: 4.8 }),
        R(3521540361, `bistro`, `Le Medoro Caf\u00e9`, Ct, W, { letters: `roman` }),
        R(3147293692, `bakery`, `Pasticceria Fosco`, [226, 214, 190], [110, 40, 30], {
          edge: 1,
          letters: `script`,
        }),
        R(741850882, `laundromat`, `Village Wash`, Et, V, { from: 0, to: 5.6 }),
        R(396937941, `instruments`, `Zenith Strings`, z, W, {}),
        R(3977745996, `ramen`, `Bowl of Three`, H, V, {}),
        R(798345465, `pub`, `The Half Quart`, [28, 50, 40], W, {
          edge: 1,
          letters: `slab.caps`,
          frame: xt,
        }),
        R(176540004, `chocolate`, `Quatre-Vents P\u00e2tisserie`, [232, 220, 200], K, { edge: 1 }),
        R(760652251, `barber`, `Garret Cuts`, V, H, {}),
        R(1225879004, `cocktails`, `Tin Bar`, z, [120, 200, 240], { letters: `neon` }),
        R(3441192366, `club`, `Long Thursday\u2019s Cellar`, [70, 30, 20], G, {
          letters: `poster`,
        }),
        R(70451932, `comics`, `Bravo Comics`, [214, 44, 40], G, { letters: `comic` }),
        R(3511217901, `korean`, `Little Seoul Kitchen`, z, V, { from: 0, to: 5.6 }),
        R(3421301929, `sandwiches`, `Sub Terrain`, G, U, { edge: 1 }),
        R(1649633161, `halal`, `Village Shawarma`, U, G, { from: 0, to: 5.8 }),
        R(4099875961, `bar`, `Under the Spigot`, Ct, W, { from: 0, to: 5.8 }),
        R(3454751918, `bubbletea`, `Pearl & Straw`, [240, 214, 224], [120, 60, 90], {}),
        R(2403167597, `tattoo`, `Anyhow Tattoo`, z, [230, 60, 60], { letters: `slab.caps` }),
        R(2484000745, `vintage`, `Moon Drift Boots`, [120, 60, 30], B, { from: 0, to: 8 }),
        R(2484000745, `burgers`, `Burger Cellar`, z, Tt, { from: 8, to: 15 }),
        R(2484000745, `gifts`, `Amulet & Ash`, wt, B, { from: 15, to: 21.4 }),
        R(1522941198, `spa`, `Quiet Feet Spa`, [222, 214, 200], wt, { from: 0, to: 7 }),
        R(1522941198, `bar`, `Fat Otter`, z, V, { from: 7, to: 13 }),
        R(2730838602, `club`, `Grey Farthing`, [14, 26, 70], [120, 180, 255], {
          letters: `neon`,
          frame: z,
          awning: !1,
        }),
        R(2903388685, `pub`, `Six Rudders Saloon`, [40, 28, 20], W, { letters: `wood`, frame: K }),
        R(4176803262, `pizza`, `Sixth & Third Slice`, H, V, { edge: 1 }),
        R(151564441, `newsagent`, `Waverly Smoke & News`, G, z, { edge: 1 }),
        R(151564441, `chicken`, `Cluck Village`, H, V, { from: 0, to: 7.5 }),
        R(151564441, `phones`, `Signal Phones`, [40, 40, 44], V, { from: 7.5, to: 14.4 }),
        R(2765772022, `diner`, `The Stoop Diner`, [30, 30, 32], [240, 60, 50], {
          letters: `neon`,
          frame: [150, 152, 156],
        }),
        R(1824970630, `bar`, `Bal de Pluie`, [20, 24, 46], W, {}),
        R(1684261888, `records`, `West Fourth Wax`, z, B, {}),
        R(2983985282, `smoke`, `Village Vapors`, [40, 30, 70], [140, 240, 160], {
          from: 0,
          to: 4.5,
        }),
        R(2983985282, `instruments`, `Corky\u2019s Guitars`, K, B, {
          from: 4.5,
          to: 9.9,
          letters: `wood`,
        }),
        R(2000161499, `tattoo`, `West Fourth Tattoo`, H, z, { from: 0, to: 5 }),
        R(3034180356, `vintage`, `Washington Square Vintage`, [200, 180, 150], z, {}),
        R(1786422423, `coffee`, `Joey the Barista`, V, z, {}),
        R(1100183771, `pharmacy`, `Avenue Drug & Photo`, V, H, { edge: 1 }),
        R(1961590843, `toys`, `Passage Chess Shop`, [20, 20, 22], V, {
          from: 0,
          to: 6,
          letters: `serif.old`,
        }),
        R(1961590843, `thai`, `Orchid Thai`, [90, 40, 90], W, { from: 8.2, to: 17.4 }),
        Dt(1961590843, 6, 8.2),
        R(3432049194, `toys`, `Chess Agora`, [70, 20, 24], B, {
          from: 0,
          to: 6.5,
          letters: `roman`,
        }),
        R(3432049194, `indian`, `Surya\u2019s Table`, Tt, V, { from: 8.6, to: 15.4 }),
        R(2868001517, `vintage`, `Verna Tulsa`, [50, 50, 56], B, {}),
        R(2649879095, `records`, `Commutation Records`, z, [230, 50, 44], {
          from: 0,
          to: 7.4,
          letters: `poster`,
        }),
        R(2649879095, `toys`, `Aphrodite\u2019s Toys`, [222, 90, 140], V, { from: 7.4, to: 13 }),
        R(1696962043, `bistro`, `Caf\u00e9 Extreme\u00f1o`, [140, 32, 28], G, { from: 0, to: 8 }),
        R(3687487099, `tea`, `Uji & Oat`, [210, 220, 190], U, {}),
        R(2797247290, `ramen`, `Stone Bowl Thompson`, z, H, {}),
        R(2919709114, `books`, `Booksellers of Thompson`, U, B, {}),
        R(2477922910, `taqueria`, `El Hojalatero`, wt, G, { from: 0, to: 7 }),
        R(1377871281, `trattoria`, `Barsanti`, Ct, [250, 80, 60], {
          letters: `neon`,
          frame: [24, 32, 56],
        }),
        R(1705444174, `trattoria`, `La Lupina`, [150, 50, 34], B, {
          letters: `serif.slant`,
          awning: [150, 50, 34],
        }),
        R(4012017663, `pizza`, `Artemio\u2019s Coal Oven`, H, V, {
          from: 0,
          to: 16.4,
          letters: `neon`,
          frame: U,
        }),
        R(4012017663, `pizza`, `Artemio\u2019s Coal Oven`, H, V, {
          edge: 1,
          letters: `neon`,
          frame: U,
        }),
        R(2604073657, `tailor`, `Thompson Alterations`, V, St, { from: 0, to: 5.6 }),
        R(3404530501, `florist`, `Grass & Stem`, xt, V, { from: 0, to: 6 }),
        R(2818570612, `cafe`, `Sullivan Street Spoon`, [222, 210, 190], K, {}),
        R(1569493987, `spices`, `Corrigan Street Tea & Spice`, [120, 70, 30], B, {}),
        R(3150893248, `winebar`, `Bar Sullivano`, z, B, { from: 0, to: 5.6 }),
        R(3528514074, `boutique`, `Annika Rudov`, V, z, {}),
        R(798259706, `gourmet`, `Raffaello\u2019s Ravioli`, [30, 88, 56], V, {
          letters: `serif.old`,
          awning: [30, 88, 56],
          frame: xt,
        }),
        R(865123996, `barber`, `Houston Barbers`, V, H, {}),
        R(2071273771, `greek`, `Anatolia Kitchen`, [30, 80, 140], V, { edge: 1 }),
        R(2002284501, `caribbean`, `Miss Zinnie\u2019s`, [240, 190, 50], [30, 110, 60], {
          letters: `poster`,
        }),
        R(2007643523, `wine`, `Houston Cellars`, Ct, W, {}),
        R(3368341300, `pets`, `Downtown Dogs`, Et, V, {}),
        R(2086769141, `gallery`, `House of Architects`, [236, 236, 234], [200, 40, 36], {
          letters: `grotesk`,
        }),
        R(2169603643, `salads`, `crispfield`, V, U, {}),
        R(408837145, `frames`, `LaGuardia Frame Works`, z, V, {}),
        R(1931202867, `dumplings`, `Ming\u2019s Dumplings`, H, G, {}),
        R(1913057500, `optician`, `Clear Sight`, V, St, {}),
        R(4018070691, `sandwiches`, `Pane e Panini`, U, B, {}),
        R(2349442238, `pub`, `The Tipsy Kangaroo`, [60, 40, 24], G, {}),
        R(682593357, `gym`, `LaGuardia Fitness`, z, H, { from: 0, to: 14 }),
        R(770442359, `supermarket`, `Weldon Phipps`, [30, 92, 54], V, { letters: `serif.old` }),
        R(770442359, `supermarket`, `Weldon Phipps`, [30, 92, 54], V, {
          edge: 2,
          letters: `serif.old`,
        }),
        R(678105916, `supermarket`, `Village Provisions`, H, V, { from: 0, to: 16 }),
        R(678105916, `cleaners`, `Square Cleaners`, Et, V, { from: 16, to: 24 }),
        R(678105916, `post`, `Ship & Post`, St, V, { from: 24, to: 32 }),
        R(678105916, `hair`, `Salon LaGuardia`, z, V, { from: 32, to: 41.5 }),
        R(3835109564, `trattoria`, `Nonno`, [214, 186, 140], [90, 40, 30], {
          letters: `serif.old`,
          frame: K,
        }),
        R(3139533460, `diner`, `Sixth Avenue Luncheonette`, H, V, { from: 0, to: 12 }),
        R(3139533460, `shoes`, `Village Sole`, z, V, { from: 12, to: 22 }),
        R(3139533460, `bank`, `Jefferson Savings`, St, V, { from: 22, to: 33 }),
        R(3139533460, `juice`, `Citrus Works`, Tt, V, { from: 33, to: 44.4 }),
      ]));
  }))();
}
var q, At, J, jt;
function Mt() {
  return (Mt = t(() => {
    ((q = `Designation report of the district`),
      (At = `Seen from the street`),
      (J = `Designation report of the district; colours seen from the street`),
      (jt = {
        952752676: {
          style: `Tenement`,
          surface: `brick.red`,
          floors: 6,
          year: 1902,
          fireEscape: !0,
          why: q,
        },
        1695334085: {
          style: `Tenement`,
          surface: `brick.red`,
          floors: 6,
          year: 1902,
          fireEscape: !0,
          why: q,
        },
        3934068701: {
          style: `Modern`,
          surface: `brick.face`,
          floors: 4,
          year: 1997,
          fireEscape: !1,
          why: q,
        },
        421027219: {
          style: `PrewarFlats`,
          surface: `brick.face`,
          floors: 6,
          year: 1940,
          fireEscape: !0,
          why: q,
        },
        1100183771: {
          style: `Modern`,
          surface: `stone.ashlar`,
          tint: [184, 156, 135],
          trim: [181, 179, 168],
          floors: 2,
          year: 1954,
          fireEscape: !1,
          why: J,
        },
        3308043559: {
          surface: `brick.red`,
          tint: [188, 132, 99],
          trim: [226, 222, 212],
          fireEscape: !1,
          why: At,
        },
        770442359: { surface: `brick.painted`, tint: [222, 222, 216], fireEscape: !1, why: At },
        682593357: {
          style: `Loft`,
          surface: `brick.old`,
          tint: [145, 81, 62],
          trim: [125, 70, 54],
          floors: 5,
          year: 1871,
          fireEscape: !0,
          why: J,
        },
        3732120249: {
          style: `Loft`,
          surface: `brick.buff`,
          tint: [155, 122, 95],
          trim: [181, 170, 137],
          floors: 7,
          year: 1890,
          fireEscape: !0,
          why: J,
        },
        4062757837: {
          style: `Rowhouse`,
          surface: `brick.flemish`,
          tint: [141, 88, 72],
          trim: [179, 166, 152],
          floors: 4,
          year: 1830,
          fireEscape: !1,
          why: J,
        },
        912758728: {
          style: `Rowhouse`,
          surface: `brick.flemish`,
          tint: [141, 71, 58],
          trim: [110, 58, 52],
          floors: 4,
          year: 1831,
          fireEscape: !0,
          why: J,
        },
        1361021141: {
          style: `Rowhouse`,
          surface: `brick.flemish`,
          floors: 6,
          year: 1831,
          fireEscape: !0,
          why: J,
        },
        1458017467: {
          style: `PostwarFlats`,
          surface: `brick.face`,
          tint: [140, 83, 68],
          trim: [185, 187, 184],
          floors: 7,
          year: 1977,
          fireEscape: !1,
          why: J,
        },
        1674656717: {
          style: `Rowhouse`,
          surface: `brick.flemish`,
          floors: 4,
          year: 1831,
          fireEscape: !0,
          why: J,
        },
        3780085773: {
          style: `Tenement`,
          surface: `brick.red`,
          tint: [145, 80, 63],
          trim: [181, 165, 151],
          floors: 6,
          year: 1902,
          fireEscape: !0,
          why: J,
        },
        1748795373: {
          style: `Rowhouse`,
          surface: `brick.painted`,
          tint: [156, 95, 120],
          trim: [188, 178, 160],
          floors: 4,
          year: 1835,
          fireEscape: !0,
          why: J,
        },
        653232243: {
          style: `PrewarFlats`,
          surface: `brick.white`,
          tint: [204, 194, 174],
          trim: [207, 207, 198],
          floors: 11,
          year: 1896,
          fireEscape: !1,
          why: J,
        },
        1679940855: {
          style: `Rowhouse`,
          surface: `brick.flemish`,
          tint: [140, 82, 65],
          trim: [196, 188, 174],
          floors: 3,
          year: 1835,
          fireEscape: !0,
          why: J,
        },
        3400982440: {
          style: `Modern`,
          surface: `brick.buff`,
          tint: [161, 133, 112],
          floors: 8,
          year: 2006,
          fireEscape: !1,
          why: J,
        },
        3126634653: {
          style: `Infill`,
          surface: `brick.red`,
          floors: 2,
          year: 1892,
          fireEscape: !1,
          why: q,
        },
        3606853786: {
          style: `Tenement`,
          surface: `brick.flemish`,
          floors: 6,
          year: 1838,
          fireEscape: !0,
          why: q,
        },
        2007373119: {
          style: `Tenement`,
          surface: `brick.painted`,
          tint: [152, 96, 79],
          floors: 5,
          year: 1886,
          fireEscape: !0,
          why: J,
        },
        2780926285: {
          style: `Tenement`,
          surface: `stucco`,
          tint: [217, 169, 148],
          trim: [207, 165, 148],
          floors: 5,
          year: 1835,
          fireEscape: !0,
          why: J,
        },
        187042422: {
          style: `Tenement`,
          surface: `brick.flemish`,
          tint: [145, 80, 63],
          trim: [110, 74, 64],
          floors: 6,
          year: 1835,
          fireEscape: !0,
          why: J,
        },
        305225043: {
          style: `Tenement`,
          surface: `brick.red`,
          tint: [138, 73, 60],
          floors: 5,
          year: 1887,
          fireEscape: !0,
          why: J,
        },
        1139791325: {
          style: `Rowhouse`,
          surface: `brick.old`,
          floors: 5,
          year: 1861,
          fireEscape: !1,
          why: q,
        },
        2780194251: {
          style: `Tenement`,
          surface: `brick.painted`,
          floors: 5,
          year: 1887,
          fireEscape: !0,
          why: q,
        },
        1186881484: {
          style: `Rowhouse`,
          surface: `brick.old`,
          floors: 5,
          year: 1861,
          fireEscape: !1,
          why: q,
        },
        883887599: {
          style: `Tenement`,
          surface: `brick.painted`,
          floors: 5,
          year: 1887,
          fireEscape: !0,
          why: q,
        },
        1652539841: {
          style: `Rowhouse`,
          surface: `brick.painted`,
          floors: 5,
          year: 1861,
          fireEscape: !1,
          why: q,
        },
        715014684: {
          style: `Tenement`,
          surface: `brick.painted`,
          floors: 5,
          year: 1887,
          fireEscape: !0,
          why: q,
        },
        39865401: {
          style: `Rowhouse`,
          surface: `brick.painted`,
          floors: 4,
          year: 1861,
          fireEscape: !0,
          why: q,
        },
        335459326: {
          style: `Rowhouse`,
          surface: `brick.flemish`,
          floors: 3,
          year: 1829,
          fireEscape: !1,
          why: q,
        },
        7721342: {
          style: `Rowhouse`,
          surface: `brick.painted`,
          floors: 5,
          year: 1861,
          fireEscape: !0,
          why: q,
        },
        914539574: {
          style: `Rowhouse`,
          surface: `brick.painted`,
          floors: 3,
          year: 1829,
          fireEscape: !0,
          why: q,
        },
        3521540361: {
          style: `Rowhouse`,
          surface: `brick.old`,
          floors: 5,
          year: 1861,
          fireEscape: !0,
          why: q,
        },
        558028826: {
          style: `Tenement`,
          surface: `brick.red`,
          tint: [121, 72, 62],
          trim: [201, 194, 181],
          floors: 6,
          year: 1904,
          fireEscape: !0,
          why: J,
        },
        3147293692: {
          style: `Rowhouse`,
          surface: `brick.old`,
          tint: [148, 86, 73],
          trim: [216, 207, 194],
          floors: 5,
          year: 1861,
          fireEscape: !0,
          why: J,
        },
        886079004: {
          style: `Tenement`,
          surface: `brick.painted`,
          tint: [142, 116, 102],
          trim: [168, 154, 140],
          floors: 6,
          year: 1928,
          fireEscape: !0,
          why: J,
        },
        3473836681: {
          style: `Tenement`,
          surface: `brick.buff`,
          tint: [156, 127, 112],
          trim: [181, 173, 162],
          floors: 6,
          year: 1907,
          fireEscape: !0,
          why: J,
        },
        741850882: {
          style: `Tenement`,
          surface: `brick.buff`,
          tint: [182, 154, 114],
          trim: [185, 173, 152],
          floors: 7,
          year: 1900,
          fireEscape: !0,
          why: q,
        },
        923086189: {
          style: `Tenement`,
          surface: `brick.buff`,
          floors: 6,
          year: 1901,
          fireEscape: !0,
          why: q,
        },
        444430376: {
          style: `Tenement`,
          surface: `brick.red`,
          floors: 6,
          year: 1907,
          fireEscape: !0,
          why: q,
        },
        3162242318: {
          style: `Tenement`,
          surface: `brick.red`,
          floors: 6,
          year: 1901,
          fireEscape: !0,
          why: q,
        },
        1190635839: {
          style: `Rowhouse`,
          surface: `brick.face`,
          floors: 3,
          year: 1924,
          fireEscape: !1,
          why: q,
        },
        1707922323: {
          style: `Civic`,
          surface: `stucco`,
          floors: 4,
          year: 1920,
          fireEscape: !1,
          why: q,
        },
        4284246059: {
          style: `Tenement`,
          surface: `brick.painted`,
          floors: 6,
          year: 1924,
          fireEscape: !0,
          why: q,
        },
        3778503882: {
          style: `Rowhouse`,
          surface: `brick.painted`,
          floors: 4,
          year: 1848,
          fireEscape: !0,
          why: q,
        },
        1139237566: {
          style: `Tenement`,
          surface: `brick.buff`,
          tint: [185, 157, 117],
          trim: [176, 138, 104],
          floors: 5,
          year: 1889,
          fireEscape: !0,
          why: q,
        },
        728893119: {
          style: `Tenement`,
          surface: `brick.brown`,
          floors: 6,
          year: 1925,
          fireEscape: !0,
          why: q,
        },
        1751426318: {
          style: `Tenement`,
          surface: `brick.old`,
          floors: 4,
          year: 1870,
          fireEscape: !0,
          why: q,
        },
        1137232188: {
          style: `Tenement`,
          surface: `brick.old`,
          floors: 4,
          year: 1870,
          fireEscape: !0,
          why: q,
        },
        3027241632: {
          style: `Tenement`,
          surface: `brick.old`,
          floors: 5,
          year: 1870,
          fireEscape: !0,
          why: q,
        },
        2440357106: {
          style: `Tenement`,
          surface: `brick.old`,
          floors: 5,
          year: 1870,
          fireEscape: !0,
          why: q,
        },
        2033563923: {
          style: `Loft`,
          surface: `brick.red`,
          floors: 5,
          year: 1901,
          fireEscape: !1,
          why: q,
        },
        1869718711: {
          style: `Loft`,
          surface: `brick.red`,
          floors: 5,
          year: 1889,
          fireEscape: !1,
          why: q,
        },
        3564707427: {
          style: `Tenement`,
          surface: `brick.old`,
          floors: 5,
          year: 1870,
          fireEscape: !0,
          why: q,
        },
        3460687826: {
          style: `Loft`,
          surface: `brick.buff`,
          floors: 5,
          year: 1891,
          fireEscape: !1,
          why: q,
        },
        4052018669: {
          style: `Loft`,
          surface: `brick.painted`,
          floors: 4,
          year: 1873,
          fireEscape: !1,
          why: q,
        },
        725971820: {
          style: `Loft`,
          surface: `brick.red`,
          floors: 5,
          year: 1884,
          fireEscape: !0,
          why: q,
        },
        408837145: {
          style: `Tenement`,
          surface: `brick.old`,
          floors: 5,
          year: 1878,
          fireEscape: !1,
          why: q,
        },
        2086769141: {
          style: `Loft`,
          surface: `brick.red`,
          floors: 8,
          year: 1911,
          fireEscape: !1,
          why: q,
        },
        1931202867: {
          style: `Tenement`,
          surface: `brick.old`,
          floors: 5,
          year: 1870,
          fireEscape: !0,
          why: q,
        },
        2169603643: {
          style: `Loft`,
          surface: `brick.red`,
          floors: 6,
          year: 1897,
          fireEscape: !1,
          why: q,
        },
        1913057500: {
          style: `Tenement`,
          surface: `brick.old`,
          floors: 4,
          year: 1870,
          fireEscape: !1,
          why: q,
        },
        4018070691: {
          style: `Tenement`,
          surface: `brick.old`,
          floors: 4,
          year: 1870,
          fireEscape: !0,
          why: q,
        },
        2349442238: {
          style: `Tenement`,
          surface: `brick.old`,
          floors: 4,
          year: 1870,
          fireEscape: !0,
          why: q,
        },
        3006015451: {
          style: `Tenement`,
          surface: `stucco`,
          floors: 5,
          year: 1883,
          fireEscape: !0,
          why: q,
        },
        2329479386: {
          style: `Tenement`,
          surface: `brick.buff`,
          tint: [165, 138, 102],
          trim: [185, 161, 126],
          floors: 7,
          year: 1901,
          fireEscape: !0,
          why: q,
        },
        3238415159: {
          style: `Tenement`,
          surface: `brick.red`,
          tint: [155, 90, 67],
          trim: [188, 178, 160],
          floors: 6,
          year: 1901,
          fireEscape: !0,
          why: J,
        },
        4225632820: {
          style: `Tenement`,
          surface: `brick.buff`,
          tint: [161, 134, 106],
          trim: [181, 157, 124],
          floors: 7,
          year: 1901,
          fireEscape: !0,
          why: q,
        },
        3723113682: {
          style: `Tenement`,
          surface: `brick.buff`,
          floors: 6,
          year: 1900,
          fireEscape: !0,
          why: J,
        },
        2629238682: {
          style: `Rowhouse`,
          surface: `brick.old`,
          floors: 4,
          year: 1858,
          fireEscape: !0,
          why: q,
        },
        2442573253: {
          style: `Tenement`,
          surface: `brick.painted`,
          floors: 5,
          year: 1889,
          fireEscape: !0,
          why: J,
        },
        2847567217: {
          style: `Rowhouse`,
          surface: `brick.flemish`,
          floors: 4,
          year: 1841,
          fireEscape: !1,
          why: q,
        },
        2646156484: { style: `Tenement`, floors: 6, year: 1889, fireEscape: !0, why: q },
        2216205565: {
          style: `Tenement`,
          surface: `brick.red`,
          tint: [140, 77, 67],
          trim: [185, 181, 170],
          floors: 6,
          year: 1905,
          fireEscape: !0,
          why: J,
        },
        3470541956: {
          style: `Rowhouse`,
          surface: `brick.painted`,
          floors: 5,
          year: 1824,
          fireEscape: !0,
          why: J,
        },
        2207129773: {
          style: `Tenement`,
          surface: `brick.buff`,
          tint: [180, 170, 152],
          trim: [194, 173, 140],
          floors: 6,
          year: 1900,
          fireEscape: !0,
          why: J,
        },
        3698469210: {
          style: `Warehouse`,
          surface: `brick.painted`,
          floors: 3,
          year: 1908,
          fireEscape: !1,
          why: q,
        },
        1067703150: {
          style: `Tenement`,
          surface: `brick.painted`,
          tint: [154, 86, 80],
          trim: [122, 74, 69],
          floors: 5,
          year: 1883,
          fireEscape: !0,
          why: J,
        },
        567196328: {
          style: `Tenement`,
          surface: `brick.buff`,
          tint: [185, 166, 139],
          trim: [201, 192, 174],
          floors: 7,
          year: 1901,
          fireEscape: !0,
          why: J,
        },
        1226215288: {
          style: `Tenement`,
          surface: `brick.painted`,
          floors: 5,
          year: 1893,
          fireEscape: !0,
          why: q,
        },
        3587657991: {
          style: `Tenement`,
          surface: `brick.painted`,
          floors: 7,
          year: 1901,
          fireEscape: !0,
          why: q,
        },
        1910158864: {
          style: `Tenement`,
          surface: `brick.red`,
          tint: [136, 80, 63],
          trim: [111, 82, 67],
          floors: 5,
          year: 1889,
          fireEscape: !0,
          why: J,
        },
        3885041013: {
          style: `Tenement`,
          surface: `brick.painted`,
          floors: 5,
          year: 1889,
          fireEscape: !0,
          why: J,
        },
        1488278439: {
          style: `Rowhouse`,
          surface: `brick.painted`,
          tint: [95, 98, 94],
          trim: [201, 194, 179],
          floors: 2,
          year: 1829,
          fireEscape: !0,
          why: J,
        },
        3011119214: {
          style: `Tenement`,
          surface: `brick.painted`,
          tint: [205, 187, 133],
          trim: [205, 187, 133],
          floors: 5,
          year: 1894,
          fireEscape: !0,
          why: J,
        },
        1970662925: {
          style: `Tenement`,
          surface: `brick.painted`,
          tint: [154, 106, 85],
          trim: [196, 180, 158],
          floors: 5,
          year: 1893,
          fireEscape: !0,
          why: J,
        },
        756750213: {
          style: `Rowhouse`,
          surface: `brick.painted`,
          year: 1829,
          fireEscape: !1,
          why: q,
        },
        891104065: {
          style: `Rowhouse`,
          surface: `brick.old`,
          tint: [152, 78, 61],
          trim: [216, 205, 188],
          floors: 3,
          year: 1852,
          fireEscape: !1,
          why: J,
        },
        2313560635: {
          style: `Rowhouse`,
          surface: `brick.painted`,
          floors: 3,
          year: 1829,
          fireEscape: !1,
          why: q,
        },
        123842981: {
          style: `Modern`,
          surface: `brick.face`,
          tint: [145, 88, 71],
          trim: [138, 90, 75],
          floors: 6,
          year: 2010,
          fireEscape: !1,
          why: J,
        },
        173463787: {
          style: `Rowhouse`,
          surface: `brick.old`,
          floors: 4,
          year: 1850,
          fireEscape: !1,
          why: q,
        },
        843960899: {
          style: `Rowhouse`,
          surface: `brick.old`,
          floors: 4,
          year: 1850,
          fireEscape: !0,
          why: q,
        },
        2623375806: {
          style: `Rowhouse`,
          surface: `brick.old`,
          floors: 4,
          year: 1850,
          fireEscape: !1,
          why: q,
        },
        364784355: {
          style: `Rowhouse`,
          surface: `brick.old`,
          floors: 4,
          year: 1850,
          fireEscape: !1,
          why: q,
        },
        1179453347: {
          style: `Rowhouse`,
          surface: `brick.old`,
          floors: 4,
          year: 1850,
          fireEscape: !1,
          why: q,
        },
        356398154: {
          style: `Tenement`,
          surface: `brick.red`,
          floors: 7,
          year: 1910,
          fireEscape: !0,
          why: q,
        },
        772907003: {
          style: `Tenement`,
          surface: `brick.red`,
          floors: 7,
          year: 1910,
          fireEscape: !0,
          why: q,
        },
        2796288793: {
          style: `Tenement`,
          surface: `brick.buff`,
          tint: [195, 178, 147],
          trim: [169, 156, 136],
          floors: 5,
          year: 1888,
          fireEscape: !1,
          why: J,
        },
        2437226124: {
          style: `Rowhouse`,
          surface: `stucco`,
          tint: [158, 69, 72],
          floors: 4,
          year: 1835,
          fireEscape: !1,
          why: J,
        },
        2922100802: {
          style: `Infill`,
          surface: `stucco`,
          floors: 1,
          year: 1907,
          fireEscape: !1,
          why: q,
        },
        4166341427: {
          style: `Tenement`,
          surface: `brick.painted`,
          floors: 5,
          year: 1888,
          fireEscape: !0,
          why: q,
        },
        498817103: {
          style: `Rowhouse`,
          surface: `brick.flemish`,
          floors: 3,
          year: 1840,
          fireEscape: !1,
          why: q,
        },
        2226032666: {
          style: `Infill`,
          surface: `stucco`,
          floors: 3,
          year: 1928,
          fireEscape: !1,
          why: q,
        },
        1288078856: {
          style: `Modern`,
          surface: `stucco`,
          tint: [179, 166, 155],
          floors: 3,
          year: 1982,
          fireEscape: !1,
          why: J,
        },
        4173337607: {
          style: `Tenement`,
          surface: `brick.painted`,
          tint: [203, 185, 171],
          trim: [168, 157, 142],
          floors: 5,
          year: 1881,
          fireEscape: !0,
          why: J,
        },
        1253185771: {
          style: `PrewarFlats`,
          surface: `brick.face`,
          floors: 6,
          year: 1939,
          fireEscape: !0,
          why: q,
        },
        4195129462: {
          style: `Rowhouse`,
          surface: `brick.painted`,
          floors: 3,
          year: 1839,
          fireEscape: !1,
          why: q,
        },
        4041697310: {
          style: `Rowhouse`,
          surface: `brick.painted`,
          floors: 3,
          year: 1839,
          fireEscape: !1,
          why: q,
        },
        327411887: {
          style: `Rowhouse`,
          surface: `brick.painted`,
          floors: 3,
          year: 1847,
          fireEscape: !1,
          why: q,
        },
        1068227444: {
          style: `Rowhouse`,
          surface: `brick.painted`,
          floors: 3,
          year: 1848,
          fireEscape: !1,
          why: q,
        },
        3134306633: {
          style: `Rowhouse`,
          surface: `brick.painted`,
          floors: 3,
          year: 1851,
          fireEscape: !0,
          why: q,
        },
        344867020: {
          style: `Rowhouse`,
          surface: `brick.painted`,
          floors: 3,
          year: 1839,
          fireEscape: !1,
          why: q,
        },
        1191021626: {
          style: `Rowhouse`,
          surface: `brick.painted`,
          floors: 3,
          year: 1834,
          fireEscape: !0,
          why: q,
        },
        661553110: {
          style: `Rowhouse`,
          surface: `brick.painted`,
          floors: 3,
          year: 1836,
          fireEscape: !0,
          why: q,
        },
        973838795: {
          style: `Tenement`,
          surface: `brick.red`,
          floors: 5,
          year: 1883,
          fireEscape: !0,
          why: q,
        },
        3528514074: {
          style: `Tenement`,
          surface: `brick.red`,
          floors: 6,
          year: 1904,
          fireEscape: !0,
          why: q,
        },
        3037453103: {
          style: `Tenement`,
          surface: `brick.red`,
          floors: 5,
          year: 1891,
          fireEscape: !0,
          why: q,
        },
        967687205: {
          style: `Tenement`,
          surface: `brick.painted`,
          floors: 5,
          year: 1875,
          fireEscape: !0,
          why: q,
        },
        4162380369: {
          style: `Modern`,
          surface: `brick.face`,
          floors: 7,
          year: 2001,
          fireEscape: !1,
          why: q,
        },
        1949353677: {
          style: `Rowhouse`,
          surface: `brick.painted`,
          floors: 4,
          year: 1834,
          fireEscape: !1,
          why: q,
        },
        3831654381: {
          style: `Modern`,
          surface: `panel.metal`,
          floors: 5,
          year: 2005,
          fireEscape: !1,
          why: q,
        },
        1998796781: {
          style: `Tenement`,
          surface: `brick.buff`,
          floors: 6,
          year: 1897,
          fireEscape: !0,
          why: q,
        },
        2687385249: { style: `Tenement`, surface: `brick.painted`, floors: 5, year: 1887, why: q },
        1691392354: {
          style: `Tenement`,
          surface: `brick.red`,
          tint: [139, 78, 59],
          trim: [185, 174, 156],
          floors: 6,
          year: 1907,
          fireEscape: !0,
          why: q,
        },
        1245175881: {
          style: `Rowhouse`,
          surface: `brick.painted`,
          floors: 5,
          year: 1853,
          fireEscape: !1,
          why: q,
        },
        227512951: {
          style: `Rowhouse`,
          surface: `brick.painted`,
          floors: 4,
          year: 1832,
          fireEscape: !1,
          why: q,
        },
        1595910323: {
          style: `Loft`,
          surface: `brick.buff`,
          tint: [180, 151, 111],
          trim: [191, 174, 146],
          floors: 6,
          year: 1900,
          fireEscape: !1,
          why: q,
        },
        3235788268: {
          style: `Civic`,
          surface: `brick.red`,
          tint: [141, 84, 66],
          trim: [112, 83, 63],
          floors: 5,
          year: 1891,
          fireEscape: !1,
          why: q,
        },
        3917213266: {
          style: `Tenement`,
          surface: `brick.red`,
          floors: 5,
          year: 1896,
          fireEscape: !0,
          why: q,
        },
        3429295930: {
          style: `Tenement`,
          surface: `stone.brownstone`,
          floors: 5,
          year: 1886,
          fireEscape: !0,
          why: q,
        },
        3262641889: {
          style: `Rowhouse`,
          surface: `brick.old`,
          floors: 5,
          year: 1852,
          fireEscape: !0,
          why: q,
        },
        1911152537: {
          style: `Tenement`,
          surface: `stone.brownstone`,
          floors: 5,
          year: 1886,
          fireEscape: !0,
          why: q,
        },
        307661395: {
          style: `Rowhouse`,
          surface: `brick.old`,
          floors: 5,
          year: 1852,
          fireEscape: !0,
          why: q,
        },
        3150893248: {
          style: `Tenement`,
          surface: `stone.brownstone`,
          floors: 5,
          year: 1886,
          fireEscape: !0,
          why: q,
        },
        834492800: {
          style: `Rowhouse`,
          surface: `brick.old`,
          floors: 5,
          year: 1852,
          fireEscape: !0,
          why: q,
        },
        303339754: {
          style: `Tenement`,
          surface: `stone.brownstone`,
          floors: 5,
          year: 1886,
          fireEscape: !0,
          why: q,
        },
        2005771048: {
          style: `Rowhouse`,
          surface: `brick.painted`,
          floors: 5,
          year: 1850,
          fireEscape: !0,
          why: q,
        },
        1569493987: {
          style: `Tenement`,
          surface: `stone.brownstone`,
          floors: 5,
          year: 1886,
          fireEscape: !0,
          why: q,
        },
        2818570612: {
          style: `Tenement`,
          surface: `brick.painted`,
          floors: 5,
          year: 1886,
          fireEscape: !0,
          why: q,
        },
        1657034400: {
          style: `Tenement`,
          surface: `brick.old`,
          floors: 4,
          year: 1879,
          fireEscape: !1,
          why: q,
        },
        3421301929: {
          style: `Tenement`,
          surface: `brick.red`,
          floors: 7,
          year: 1901,
          fireEscape: !0,
          why: q,
        },
        4012017663: {
          style: `Tenement`,
          surface: `brick.painted`,
          floors: 5,
          year: 1881,
          fireEscape: !0,
          why: q,
        },
        831498129: {
          style: `Rowhouse`,
          surface: `brick.flemish`,
          floors: 5,
          year: 1833,
          fireEscape: !0,
          why: q,
        },
        2572506983: {
          style: `Rowhouse`,
          surface: `brick.painted`,
          floors: 3,
          year: 1908,
          fireEscape: !0,
          why: q,
        },
        2088483783: {
          style: `Modern`,
          surface: `panel.metal`,
          floors: 3,
          year: 2010,
          fireEscape: !1,
          why: q,
        },
        1991211028: {
          style: `Tenement`,
          surface: `brick.old`,
          floors: 6,
          year: 1859,
          fireEscape: !0,
          why: q,
        },
        1705444174: {
          style: `Tenement`,
          surface: `brick.red`,
          floors: 6,
          year: 1899,
          fireEscape: !0,
          why: q,
        },
        3491803981: {
          style: `Tenement`,
          surface: `brick.red`,
          floors: 6,
          year: 1902,
          fireEscape: !0,
          why: q,
        },
        2604073657: {
          style: `Tenement`,
          surface: `brick.red`,
          floors: 6,
          year: 1899,
          fireEscape: !0,
          why: q,
        },
        3194015496: {
          style: `Tenement`,
          surface: `brick.red`,
          floors: 6,
          year: 1899,
          fireEscape: !0,
          why: q,
        },
        2776004073: {
          style: `Tenement`,
          surface: `brick.red`,
          floors: 6,
          year: 1902,
          fireEscape: !0,
          why: q,
        },
        3500422895: {
          style: `Tenement`,
          surface: `brick.red`,
          floors: 6,
          year: 1899,
          fireEscape: !0,
          why: q,
        },
        3404530501: {
          style: `Tenement`,
          surface: `brick.red`,
          floors: 6,
          year: 1903,
          fireEscape: !0,
          why: q,
        },
        2517543077: {
          style: `Tenement`,
          surface: `brick.red`,
          floors: 6,
          year: 1900,
          fireEscape: !0,
          why: q,
        },
        3575284060: {
          style: `PostwarFlats`,
          surface: `brick.face`,
          tint: [145, 88, 74],
          floors: 6,
          year: 1960,
          fireEscape: !1,
          why: q,
        },
        1377871281: {
          style: `Tenement`,
          surface: `brick.red`,
          floors: 6,
          year: 1903,
          fireEscape: !0,
          why: q,
        },
        994562170: {
          style: `Tenement`,
          surface: `brick.red`,
          floors: 7,
          year: 1907,
          fireEscape: !1,
          why: q,
        },
        2477922910: {
          style: `Tenement`,
          surface: `brick.red`,
          floors: 6,
          year: 1902,
          fireEscape: !0,
          why: q,
        },
        1330267020: {
          style: `PostwarFlats`,
          surface: `brick.brown`,
          floors: 6,
          year: 1974,
          fireEscape: !1,
          why: q,
        },
        2758826352: {
          style: `Tenement`,
          surface: `brick.red`,
          floors: 6,
          year: 1903,
          fireEscape: !0,
          why: q,
        },
        1086463377: { style: `Tenement`, surface: `brick.red`, floors: 7, year: 1909, why: q },
        2868001517: {
          style: `Tenement`,
          surface: `brick.painted`,
          floors: 6,
          year: 1900,
          fireEscape: !0,
          why: q,
        },
        2627886069: {
          style: `Rowhouse`,
          surface: `stucco`,
          floors: 5,
          year: 1921,
          fireEscape: !0,
          why: q,
        },
        3432049194: {
          style: `Tenement`,
          surface: `brick.red`,
          tint: [139, 80, 63],
          trim: [207, 200, 184],
          floors: 7,
          year: 1909,
          fireEscape: !0,
          why: q,
        },
        2649879095: {
          style: `Tenement`,
          surface: `brick.red`,
          floors: 6,
          year: 1904,
          fireEscape: !0,
          why: q,
        },
        2948673310: {
          style: `Warehouse`,
          surface: `brick.brown`,
          tint: [117, 86, 70],
          trim: [169, 161, 145],
          year: 1919,
          fireEscape: !1,
          why: q,
        },
        1696962043: {
          style: `Tenement`,
          surface: `brick.red`,
          floors: 6,
          year: 1904,
          fireEscape: !0,
          why: q,
        },
        3687487099: {
          style: `Tenement`,
          surface: `brick.red`,
          floors: 6,
          year: 1904,
          fireEscape: !0,
          why: q,
        },
        2797247290: {
          style: `Rowhouse`,
          surface: `brick.flemish`,
          floors: 4,
          year: 1834,
          fireEscape: !0,
          why: q,
        },
        1961590843: {
          style: `Tenement`,
          surface: `brick.red`,
          floors: 6,
          year: 1903,
          fireEscape: !0,
          why: q,
        },
        2919709114: {
          style: `Tenement`,
          surface: `brick.painted`,
          floors: 6,
          year: 1901,
          fireEscape: !0,
          why: q,
        },
        176540004: {
          style: `Rowhouse`,
          surface: `brick.painted`,
          floors: 3,
          year: 1832,
          fireEscape: !1,
          why: q,
        },
        798345465: {
          style: `Tenement`,
          surface: `brick.red`,
          floors: 6,
          year: 1903,
          fireEscape: !0,
          why: q,
        },
        170461145: {
          surface: `stone.ashlar`,
          tint: [204, 191, 170],
          trim: [214, 208, 195],
          fireEscape: !1,
          why: At,
        },
        410404480: {
          surface: `stone.ashlar`,
          tint: [195, 179, 154],
          trim: [196, 187, 169],
          fireEscape: !1,
          why: At,
        },
        1494981413: {
          style: `Modern`,
          surface: `stone.granite`,
          tint: [146, 138, 133],
          trim: [207, 195, 178],
          floors: 4,
          year: 1969,
          fireEscape: !1,
          why: J,
        },
        240280475: {
          surface: `brick.red`,
          tint: [147, 71, 64],
          trim: [119, 113, 107],
          fireEscape: !1,
          why: At,
        },
        2103306457: {
          style: `PrewarFlats`,
          surface: `brick.brown`,
          tint: [143, 120, 98],
          trim: [184, 176, 163],
          floors: 16,
          year: 1927,
          fireEscape: !1,
          why: J,
        },
        426521431: {
          style: `Rowhouse`,
          surface: `brick.flemish`,
          floors: 6,
          year: 1845,
          fireEscape: !1,
          why: q,
        },
        4284729554: {
          style: `PrewarFlats`,
          surface: `brick.brown`,
          tint: [113, 78, 67],
          trim: [216, 210, 196],
          floors: 15,
          year: 1925,
          fireEscape: !1,
          why: J,
        },
        3733835283: {
          style: `PrewarFlats`,
          surface: `brick.face`,
          tint: [153, 93, 73],
          trim: [207, 200, 184],
          floors: 16,
          year: 1929,
          fireEscape: !1,
          why: J,
        },
        3141864898: {
          style: `PrewarFlats`,
          surface: `brick.red`,
          tint: [138, 97, 80],
          trim: [207, 200, 184],
          floors: 9,
          fireEscape: !1,
          why: J,
        },
        4171631845: {
          style: `PrewarFlats`,
          surface: `brick.brown`,
          tint: [140, 95, 77],
          trim: [194, 181, 164],
          floors: 16,
          fireEscape: !1,
          why: J,
        },
        597676469: {
          style: `Tenement`,
          surface: `brick.red`,
          tint: [155, 100, 80],
          trim: [176, 58, 60],
          floors: 5,
          year: 1890,
          fireEscape: !1,
          why: J,
        },
        2622515969: {
          style: `Rowhouse`,
          surface: `stone.granite`,
          floors: 4,
          year: 1906,
          fireEscape: !1,
          why: q,
        },
        3835109564: {
          style: `Rowhouse`,
          surface: `brick.flemish`,
          floors: 4,
          year: 1826,
          fireEscape: !1,
          why: q,
        },
        895691783: {
          style: `Rowhouse`,
          surface: `brick.flemish`,
          floors: 4,
          year: 1826,
          fireEscape: !1,
          why: q,
        },
        3279778974: {
          style: `Rowhouse`,
          surface: `stucco`,
          floors: 4,
          year: 1920,
          fireEscape: !1,
          why: q,
        },
        1481804318: {
          style: `Tenement`,
          surface: `brick.red`,
          floors: 5,
          year: 1891,
          fireEscape: !1,
          why: q,
        },
        1277271281: {
          style: `Rowhouse`,
          surface: `brick.flemish`,
          floors: 4,
          year: 1842,
          fireEscape: !1,
          why: q,
        },
        2818922346: {
          style: `Rowhouse`,
          surface: `brick.flemish`,
          floors: 4,
          year: 1842,
          fireEscape: !1,
          why: q,
        },
        401728487: {
          style: `Rowhouse`,
          surface: `brick.flemish`,
          floors: 5,
          year: 1835,
          fireEscape: !1,
          why: q,
        },
        3171635822: {
          style: `Rowhouse`,
          surface: `stucco`,
          floors: 4,
          year: 1839,
          fireEscape: !1,
          why: q,
        },
        1155525950: {
          style: `Modern`,
          surface: `brick.face`,
          tint: [130, 81, 64],
          trim: [163, 157, 148],
          floors: 14,
          year: 1983,
          fireEscape: !1,
          why: J,
        },
        1649633161: {
          style: `Tenement`,
          surface: `stone.brownstone`,
          floors: 5,
          year: 1885,
          fireEscape: !0,
          why: q,
        },
        4099875961: {
          style: `Tenement`,
          surface: `brick.painted`,
          floors: 5,
          year: 1884,
          fireEscape: !0,
          why: q,
        },
        3454751918: {
          style: `Tenement`,
          surface: `brick.old`,
          floors: 5,
          year: 1879,
          fireEscape: !0,
          why: q,
        },
        2743437326: {
          style: `Warehouse`,
          surface: `brick.red`,
          floors: 4,
          year: 1889,
          fireEscape: !0,
          why: q,
        },
        2403167597: {
          style: `CastIron`,
          surface: `iron.painted`,
          floors: 5,
          year: 1871,
          fireEscape: !0,
          why: q,
        },
        2484000745: {
          style: `Warehouse`,
          surface: `brick.buff`,
          tint: [180, 154, 114],
          trim: [203, 191, 168],
          floors: 3,
          year: 1919,
          fireEscape: !1,
          why: q,
        },
        1522941198: {
          style: `Loft`,
          surface: `brick.old`,
          floors: 5,
          year: 1874,
          fireEscape: !0,
          why: q,
        },
        2730838602: {
          style: `Modern`,
          surface: `stone.granite`,
          floors: 5,
          year: 2007,
          fireEscape: !1,
          why: q,
        },
        2755523498: {
          style: `Rowhouse`,
          surface: `brick.flemish`,
          floors: 4,
          year: 1836,
          fireEscape: !1,
          why: q,
        },
        4176803262: {
          style: `Loft`,
          surface: `brick.painted`,
          floors: 7,
          year: 1907,
          fireEscape: !1,
          why: q,
        },
        396937941: {
          style: `Tenement`,
          surface: `brick.red`,
          floors: 5,
          year: 1891,
          fireEscape: !0,
          why: q,
        },
        3977745996: {
          style: `Warehouse`,
          surface: `brick.face`,
          floors: 4,
          year: 1923,
          fireEscape: !1,
          why: q,
        },
        760652251: {
          style: `Rowhouse`,
          surface: `brick.painted`,
          floors: 4,
          year: 1842,
          fireEscape: !1,
          why: q,
        },
        1225879004: {
          style: `Rowhouse`,
          surface: `brick.painted`,
          floors: 4,
          year: 1842,
          fireEscape: !0,
          why: q,
        },
        3441192366: {
          style: `Civic`,
          surface: `brick.red`,
          tint: [142, 78, 58],
          trim: [194, 181, 160],
          floors: 4,
          year: 1907,
          fireEscape: !1,
          why: q,
        },
        70451932: {
          style: `Rowhouse`,
          surface: `brick.old`,
          floors: 4,
          year: 1852,
          fireEscape: !0,
          why: q,
        },
        3511217901: {
          style: `Tenement`,
          surface: `brick.buff`,
          tint: [179, 150, 112],
          trim: [111, 82, 67],
          floors: 5,
          year: 1894,
          why: q,
        },
        4158092128: {
          style: `Tenement`,
          surface: `brick.red`,
          tint: [144, 80, 63],
          trim: [194, 180, 164],
          floors: 5,
          year: 1889,
          fireEscape: !0,
          why: J,
        },
        1660499666: {
          style: `Rowhouse`,
          surface: `brick.flemish`,
          tint: [145, 74, 59],
          trim: [107, 72, 64],
          floors: 4,
          year: 1839,
          fireEscape: !1,
          why: J,
        },
        1611749726: {
          style: `Rowhouse`,
          surface: `brick.old`,
          tint: [139, 74, 62],
          trim: [201, 181, 168],
          floors: 4,
          year: 1879,
          fireEscape: !1,
          why: J,
        },
        1974914383: {
          style: `Rowhouse`,
          surface: `brick.flemish`,
          tint: [155, 82, 62],
          trim: [201, 184, 168],
          floors: 4,
          year: 1839,
          fireEscape: !1,
          why: J,
        },
        787061782: {
          style: `Church`,
          surface: `stone.marble`,
          tint: [215, 213, 204],
          trim: [214, 211, 200],
          year: 1860,
          fireEscape: !1,
          why: J,
        },
        744226836: {
          style: `Tenement`,
          surface: `brick.face`,
          tint: [124, 87, 70],
          floors: 6,
          year: 1927,
          fireEscape: !0,
          why: J,
        },
        2000161499: {
          style: `Tenement`,
          surface: `brick.red`,
          tint: [136, 74, 60],
          trim: [188, 174, 152],
          floors: 6,
          year: 1901,
          fireEscape: !0,
          why: J,
        },
        3034180356: {
          style: `Rowhouse`,
          surface: `brick.flemish`,
          floors: 3,
          year: 1834,
          fireEscape: !1,
          why: q,
        },
        2983985282: {
          style: `Tenement`,
          surface: `brick.red`,
          tint: [140, 77, 61],
          trim: [181, 164, 146],
          floors: 6,
          year: 1901,
          fireEscape: !0,
          why: J,
        },
        1531640482: {
          style: `Tenement`,
          surface: `brick.red`,
          floors: 5,
          year: 1890,
          fireEscape: !0,
          why: J,
        },
        2553164805: {
          style: `Tenement`,
          surface: `brick.red`,
          floors: 5,
          year: 1890,
          fireEscape: !1,
          why: q,
        },
        1117108511: {
          style: `Rowhouse`,
          surface: `brick.painted`,
          floors: 4,
          year: 1828,
          fireEscape: !0,
          why: q,
        },
        1786422423: {
          style: `Rowhouse`,
          surface: `brick.old`,
          floors: 4,
          year: 1850,
          fireEscape: !0,
          why: J,
        },
        1824970630: {
          style: `Infill`,
          surface: `panel.stone`,
          floors: 2,
          year: 1896,
          fireEscape: !1,
          why: q,
        },
        1684261888: {
          style: `Tenement`,
          surface: `brick.old`,
          floors: 5,
          year: 1855,
          fireEscape: !0,
          why: J,
        },
        2765772022: {
          style: `Rowhouse`,
          surface: `stucco`,
          floors: 2,
          year: 1840,
          fireEscape: !1,
          why: q,
        },
        1744024689: {
          surface: `stone.ashlar`,
          tint: [177, 163, 142],
          trim: [179, 170, 156],
          fireEscape: !1,
          why: At,
        },
        3996340048: {
          surface: `brick.buff`,
          tint: [161, 133, 114],
          trim: [171, 164, 154],
          fireEscape: !1,
          why: At,
        },
        3617804683: {
          style: `GlassTower`,
          settings: { skin: `stoneGrid`, frame: `bronze`, lobby: `cut`, glass: `bronze` },
          surface: `stone.granite`,
          tint: [172, 132, 116],
          trim: [150, 112, 98],
          floors: 11,
          year: 1992,
          fireEscape: !1,
        },
        1035110478: {
          style: `Rowhouse`,
          surface: `brick.flemish`,
          tint: [138, 76, 62],
          trim: [226, 222, 210],
          floors: 4,
          year: 1844,
          fireEscape: !1,
          stoop: !1,
        },
        540642235: {
          style: `Rowhouse`,
          surface: `brick.painted`,
          tint: [196, 190, 176],
          trim: [226, 222, 210],
          floors: 4,
          year: 1844,
          fireEscape: !1,
          stoop: !1,
        },
        386264198: {
          style: `Rowhouse`,
          surface: `brick.painted`,
          tint: [206, 186, 140],
          trim: [226, 222, 210],
          floors: 4,
          year: 1844,
          fireEscape: !1,
          stoop: !1,
        },
        817558493: {
          style: `Rowhouse`,
          surface: `brick.flemish`,
          tint: [150, 86, 68],
          trim: [226, 222, 210],
          floors: 4,
          year: 1844,
          fireEscape: !1,
          stoop: !1,
        },
        2452659979: {
          style: `Rowhouse`,
          surface: `brick.painted`,
          tint: [150, 160, 156],
          trim: [226, 222, 210],
          floors: 4,
          year: 1844,
          fireEscape: !1,
          stoop: !1,
        },
        3962951502: {
          style: `Rowhouse`,
          surface: `brick.painted`,
          tint: [214, 208, 194],
          trim: [226, 222, 210],
          floors: 4,
          year: 1844,
          fireEscape: !1,
          stoop: !1,
        },
        2989531894: {
          style: `Rowhouse`,
          surface: `brick.flemish`,
          tint: [138, 76, 62],
          trim: [226, 222, 210],
          floors: 4,
          year: 1844,
          fireEscape: !1,
          stoop: !1,
        },
        3661276981: {
          style: `Rowhouse`,
          surface: `brick.painted`,
          tint: [176, 150, 132],
          trim: [226, 222, 210],
          floors: 4,
          year: 1844,
          fireEscape: !1,
          stoop: !1,
        },
        2196108399: {
          style: `Rowhouse`,
          surface: `brick.painted`,
          tint: [120, 128, 118],
          trim: [226, 222, 210],
          floors: 4,
          year: 1844,
          fireEscape: !1,
          stoop: !1,
        },
        1211993935: {
          style: `Rowhouse`,
          surface: `brick.painted`,
          tint: [204, 196, 178],
          trim: [226, 222, 210],
          floors: 4,
          year: 1844,
          fireEscape: !1,
          stoop: !1,
        },
        1903060492: {
          style: `Rowhouse`,
          surface: `brick.flemish`,
          tint: [138, 76, 62],
          trim: [226, 222, 210],
          floors: 4,
          year: 1844,
          fireEscape: !1,
          stoop: !1,
        },
        903508311: {
          style: `Rowhouse`,
          surface: `brick.painted`,
          tint: [202, 192, 170],
          trim: [226, 222, 210],
          floors: 4,
          year: 1850,
          fireEscape: !1,
          stoop: !1,
        },
        3602819383: {
          style: `Rowhouse`,
          surface: `brick.painted`,
          tint: [150, 92, 80],
          trim: [226, 222, 210],
          floors: 4,
          year: 1850,
          fireEscape: !1,
          stoop: !1,
        },
        3127207734: {
          style: `Rowhouse`,
          surface: `brick.flemish`,
          tint: [138, 76, 62],
          trim: [226, 222, 210],
          floors: 4,
          year: 1850,
          fireEscape: !1,
          stoop: !1,
        },
        3053948380: {
          style: `Rowhouse`,
          surface: `brick.painted`,
          tint: [190, 184, 172],
          trim: [226, 222, 210],
          floors: 4,
          year: 1850,
          fireEscape: !1,
          stoop: !1,
        },
        4231197318: {
          style: `Rowhouse`,
          surface: `brick.flemish`,
          tint: [138, 76, 62],
          trim: [226, 222, 210],
          floors: 4,
          year: 1850,
          fireEscape: !1,
          stoop: !1,
        },
        373777243: {
          style: `Rowhouse`,
          surface: `brick.painted`,
          tint: [206, 180, 128],
          trim: [226, 222, 210],
          floors: 4,
          year: 1850,
          fireEscape: !1,
          stoop: !1,
        },
        2571423142: {
          style: `Rowhouse`,
          surface: `brick.painted`,
          tint: [146, 154, 150],
          trim: [226, 222, 210],
          floors: 4,
          year: 1850,
          fireEscape: !1,
          stoop: !1,
        },
        3360802129: {
          style: `Rowhouse`,
          surface: `brick.flemish`,
          tint: [150, 86, 68],
          trim: [226, 222, 210],
          floors: 4,
          year: 1850,
          fireEscape: !1,
          stoop: !1,
        },
        1839261795: {
          style: `Rowhouse`,
          surface: `brick.painted`,
          tint: [210, 204, 190],
          trim: [226, 222, 210],
          floors: 4,
          year: 1850,
          fireEscape: !1,
          stoop: !1,
        },
        83866168: {
          style: `Rowhouse`,
          surface: `brick.flemish`,
          tint: [138, 76, 62],
          trim: [226, 222, 210],
          floors: 4,
          year: 1850,
          fireEscape: !1,
          stoop: !1,
        },
        1325193912: {
          style: `Tenement`,
          surface: `brick.face`,
          tint: [150, 92, 72],
          trim: [186, 172, 150],
          fireEscape: !1,
        },
      }));
  }))();
}
var Nt, Pt, Ft, It, Lt;
function Rt() {
  return (Rt = t(() => {
    ((Nt = { surface: `paint.gloss`, tint: [18, 18, 20], wear: 0.15, gloss: 0.4 }),
      (Pt = {
        id: `wsq-piano-canopy`,
        name: `The piano over the door`,
        x: -45.68,
        z: -833.95,
        yaw: 0.564,
        radius: 6,
        height: 6,
        build(e, t) {
          if (t === 2) return;
          let n = [
              [-2.4, 0.05],
              [-2.4, 1],
              [-2.2, 2.2],
              [-1.6, 2.7],
              [-0.9, 2.75],
              [-0.3, 2.45],
              [0.15, 1.95],
              [0.8, 1.7],
              [1.7, 1.62],
              [2.2, 1.4],
              [2.4, 1],
              [2.4, 0.05],
            ],
            r = e.at(0, 3.3, 0).use(Nt);
          if (
            (r.prism(n, 0, 0.42, { bottom: !0 }),
            r.sweep(n, 0.42, [
              [0, 0],
              [0.07, 0.02],
              [0.07, 0.09],
              [0, 0.11],
            ]),
            t > 0)
          )
            return;
          let i = n.slice(1, 11);
          for (let e = 0; e + 1 < i.length; e++) {
            let t = i[e],
              n = i[e + 1],
              a = Math.hypot(n[0] - t[0], n[1] - t[1]),
              o = r.at(t[0], 0, t[1], Math.atan2(n[1] - t[1], n[0] - t[0])),
              s = Math.max(1, Math.round(a / 0.17));
            o.use({ surface: `plastic`, tint: [240, 238, 230] }).box(
              a / 2,
              0.06,
              0.012,
              a,
              0.26,
              0.024,
              [`back`],
            );
            for (let t = 0; t < s; t++) {
              let n = ((t + 1) * a) / s;
              (o
                .use({ surface: `plastic`, tint: [20, 20, 22] })
                .box(n, 0.06, 0.014, 0.012, 0.26, 0.026, [`back`]),
                (e * 5 + t) % 7 != 2 &&
                  (e * 5 + t) % 7 != 6 &&
                  o
                    .use({ surface: `plastic`, tint: [14, 14, 16] })
                    .box(n, 0.15, 0.02, 0.085, 0.17, 0.04, [`back`]));
            }
          }
          r.use({ surface: `paint.gloss`, tint: [30, 60, 150] }).box(
            0,
            -0.02,
            1.1,
            3.4,
            0.03,
            0.12,
          );
          for (let e = 0; e < 6; e++)
            r.lamp(-1.9 + e * 0.76, -0.03, 0.9, 0.07, [120, 170, 255], 0.9);
          (r
            .at(0, 0.45, 0.12)
            .turn(0, 0.16)
            .prism(
              [
                [-2.3, 0.06],
                [2.3, 0.06],
                [2.3, 0],
                [-2.3, 0],
              ],
              0,
              1.6,
            ),
            e
              .at(0, 4.6, 0.3)
              .sign(0, 0, 0, 3.6, 0.75, {
                text: `GREY FARTHING`,
                letters: `deco`,
                ink: [110, 170, 255],
                board: null,
                lit: `neon`,
              }));
          for (let e of [-1.9, 1.9])
            r.tube(
              [
                [e, 0.45, 1.1],
                [e, 2.4, 0.04],
              ],
              0.018,
              5,
            );
        },
      }),
      (Ft = {
        id: `wsq-tavern-sign`,
        name: `The tavern at the Lane`,
        x: -33.94,
        z: -742.61,
        yaw: -1.01,
        radius: 8,
        height: 9,
        build(e, t) {
          if (t === 2) return;
          let n = e.at(-0.45, 0, 0),
            r = n.at(0, 3.7, 1.3);
          r.use({ surface: `steel.painted`, tint: [28, 26, 28], wear: 0.4 }).box(
            0,
            0,
            0,
            0.3,
            2.9,
            1.7,
          );
          for (let e of [-1, 1]) {
            let t = r.at(e * 0.152, 1.35, 0, e > 0 ? -Math.PI / 2 : Math.PI / 2);
            ([`MINELLO`, `TAVERN`, `BAR`].forEach((e, n) =>
              t.sign(0, 0.92 - n * 0.8, 0, 1.5, n === 2 ? 0.62 : 0.5, {
                text: e,
                letters: n === 2 ? `slab.caps` : `tall`,
                ink: n === 2 ? [255, 196, 90] : [255, 52, 40],
                board: null,
                lit: `neon`,
              }),
            ),
              t
                .upTo(0)
                ?.use({ surface: `plastic`, tint: [255, 120, 100] })
                .tube(
                  [
                    [-0.78, -1.36, 0.02],
                    [0.78, -1.36, 0.02],
                    [0.78, 1.36, 0.02],
                    [-0.78, 1.36, 0.02],
                    [-0.78, -1.36, 0.02],
                  ],
                  0.014,
                  5,
                ));
          }
          for (let e of [3.95, 6.3])
            n.use({ surface: `iron.painted`, tint: [24, 24, 24] }).box(0, e, 0.25, 0.06, 0.06, 0.6);
        },
      }),
      (It = {
        id: `wsq-playhouse`,
        name: `The sailors' playhouse`,
        x: 16.52,
        z: -822.92,
        yaw: Math.atan2(-24.87, 15.79),
        radius: 12,
        height: 12,
        build(e, t) {
          if (t === 2) return;
          let n = 7.4,
            r = 8.4,
            i = e.at(0.25, 0, 0.34),
            a = i.use({ surface: `stucco`, tint: [222, 212, 190], wear: 0.45 }),
            o = { surface: `paint.gloss`, tint: [30, 66, 50], wear: 0.3 },
            s = { surface: `wood.painted`, tint: [236, 230, 212], wear: 0.3 },
            c = { surface: `stucco`, tint: [236, 228, 210], wear: 0.3 },
            l = { room: `lobby`, lit: 0.9 },
            u = [0, 1, 2].flatMap((e) => [
              {
                x: 0.75 + e * 2.1,
                y: 0.1,
                w: 1.7,
                h: 3.1,
                head: `arch`,
                fill: `doors`,
                frame: o,
                trim: c,
                glass: l,
                depth: 0.2,
              },
              {
                x: 0.85 + e * 2.1,
                y: 4.55,
                w: 1.5,
                h: 2.5,
                head: `arch`,
                fill: `casement`,
                frame: s,
                trim: c,
                glass: l,
                panes: [3, 4],
                depth: 0.2,
              },
            ]);
          a.wall(0, n, -0.6, r, u);
          for (let [e, t] of [
            [0, -1],
            [n, 1],
          ])
            a.face(
              t < 0
                ? [
                    [e, -0.6, -0.34],
                    [e, -0.6, 0],
                    [e, r, 0],
                    [e, r, -0.34],
                  ]
                : [
                    [e, -0.6, 0],
                    [e, -0.6, -0.34],
                    [e, r, -0.34],
                    [e, r, 0],
                  ],
            );
          (a.face([
            [0, r, 0],
            [n, r, 0],
            [n, r, -0.34],
            [0, r, -0.34],
          ]),
            i.use(c).cornice(
              [
                [0, -0.34],
                [0, 0],
                [n, 0],
                [n, -0.34],
              ],
              8.05,
              `simple`,
              0.5,
            ),
            i.sign(n / 2, 3.88, 0.03, 5.6, 0.42, {
              text: `TRURO PLAYHOUSE`,
              letters: `roman`,
              ink: [34, 62, 48],
              board: null,
              raised: 0.03,
            }));
          for (let e of [0.38, 7.0200000000000005])
            (i
              .use({ surface: `wood.painted`, tint: [34, 62, 48] })
              .box(e, 1.25, 0.04, 0.56, 1.1, 0.08, [`back`]),
              i.sign(e, 1.8, 0.085, 0.46, 0.96, { art: `poster` }));
          if (!(t > 0))
            for (let e of [2.55, 4.65])
              (i.use(Nt).box(e, 3.3, 0.12, 0.04, 0.04, 0.24, [`back`]),
                i.use(Nt).lathe(
                  e,
                  2.94,
                  0.26,
                  [
                    [0.02, 0],
                    [0.09, 0.06],
                    [0.11, 0.3],
                    [0.04, 0.4],
                    [0, 0.42],
                  ],
                  8,
                ),
                i.lamp(e, 3.1, 0.26, 0.075, [255, 214, 150], 0.9));
        },
      }),
      (Lt = [Pt, Ft, It]));
  }))();
}
function zt(e, t, n, r) {
  return {
    x: e - n / 2,
    y: t,
    w: n,
    h: r,
    head: `arch`,
    fill: `fixed`,
    depth: 0.5,
    sill: !0,
    frame: Y,
    trim: Y,
    glass: { room: `dark`, tint: [126, 118, 84], lit: 0.7 },
    panes: [2, 5],
  };
}
function Bt(e, t, n, r, i) {
  let a = e.use(Y).upTo(0),
    o = n + i - r / 2,
    s = r / 4;
  if ((e.use(Y).arch(t, o, r + 0.5, r / 2 + 0.25, { ring: 0.34, out: 0.14, keystone: !0 }), !a))
    return;
  for (let e of [-1, 1])
    (a.box(t + e * (r / 2 + 0.36), n - 0.2, 0.05, 0.42, i - r / 2 + 0.2, 0.12, [`back`]),
      a.box(t + e * (r / 2 + 0.4), o - 0.14, 0.09, 0.6, 0.22, 0.22, [`back`]));
  let c = a.at(0, 0, -0.4);
  c.box(t, n, 0, 0.16, i - r / 2 - s * 0.2, 0.2, [`bottom`]);
  for (let e of [-1, 1])
    c.arch(t + e * s, o - s * 0.5, r / 2 - 0.18, s - 0.09, { ring: 0.1, out: 0.12 });
  let l = r * 0.17,
    u = o + r * 0.2;
  c.tube(
    Array.from({ length: 17 }, (e, n) => [
      t + Math.sin((n / 8) * Math.PI) * l,
      u + Math.cos((n / 8) * Math.PI) * l,
      0.02,
    ]),
    0.07,
    5,
  );
}
function Vt(e, t, n, r) {
  let i = e.use(Y).upTo(0);
  i &&
    i
      .at(t, n, 0.02)
      .turn(0, -Math.PI / 2, 0)
      .lathe(
        0,
        0,
        0,
        [
          [r, -0.02],
          [r * 0.95, 0.1],
          [r * 0.8, 0.04],
          [0, 0.1],
        ],
        r > 0.3 ? 14 : 9,
      );
}
function Ht(e, t, n, r) {
  let i = e.use(Jt),
    a = e.use(Xt),
    o = e.use(Y),
    s = (t - 1.6) / n,
    c = (e) => 0.8 + s * (e + 0.5),
    l = Math.min(3.5, s * 0.62),
    u = Array.from({ length: n }, (e, t) => ({
      x: c(t) - 0.75,
      y: 3,
      w: 1.5,
      h: 3.1,
      head: `arch`,
      trim: Y,
      frame: Qt,
      fill: `casement`,
      glass: { room: `hall`, lit: 0.6 },
    }));
  (r &&
    (u[1] = {
      x: c(1) - 0.95,
      y: en,
      w: 1.9,
      h: 4.6,
      head: `arch`,
      fill: `doors`,
      trim: Y,
      frame: $t,
      depth: 0.4,
    }),
    a.wall(0, t, -1, en, []),
    a.box(t / 2, 1.1600000000000001, 0.05, t, 0.22, 0.1, [`back`]),
    i.wall(0, t, en, tn, u));
  let d = i.upTo(0);
  if (d)
    for (let e = 1.75; e < 7.199999999999999; e += 0.52) {
      let n = 0;
      for (let r of [...u, { x: t, y: 0, w: 0, h: 0 }]) {
        if (!((e > r.y - 0.35 && e < r.y + r.h + 0.25) || r.w === 0)) continue;
        let t = r.x - (r.w ? 0.34 : 0);
        (t - n > 0.2 && d.box((n + t) / 2, e, 0.02, t - n, 0.4, 0.04, [`back`]),
          (n = r.x + r.w + 0.34));
      }
    }
  (o.cornice(
    [
      [0, 0],
      [t, 0],
    ],
    7.499999999999999,
    `simple`,
    0.7,
  ),
    i.wall(
      0,
      t,
      tn,
      nn,
      Array.from({ length: n }, (e, t) => zt(c(t), 9.2, l, 7.3)),
    ));
  for (let t = 0; t < n; t++) Bt(e, c(t), 9.2, l, 7.3);
  for (let e = 0; e <= n; e++) {
    let n = 0.8 + s * e;
    o.pilaster(Math.max(0.45, Math.min(t - 0.45, n)), tn, nn, 0.62, 0.16, `corinthian`);
  }
  for (let t = 0; t < n; t++) for (let n of [-1, 1]) Vt(e, c(t) + n * (l / 2 + 0.42), 15.75, 0.36);
  if ((o.box(t / 2, nn, 0.05, t, 0.9, 0.1, [`back`]), o.upTo(0)))
    for (let n = 0.55; n < t - 0.3; n += 0.82) Vt(e.at(0, 0, 0.09), n, 18.05, 0.24);
}
function Ut(e, t, n, r, i) {
  let a = e.pen(`glow`, { shadow: `none` }).tint(255, 226, 170).data(0.4, 0.95, 0, 0.5),
    o = r / 2,
    s = 0.11;
  for (let [e, r, c, l] of [
    [0, 1, o, s],
    [1, 0, s, o],
    [0, -1, o, s],
    [-1, 0, s, o],
  ]) {
    let o = (i, o) => a.vertex(t + e * l + r * i * c, n + o, r * l - e * i * c, e, 0, r, 0, 0);
    a.quad(o(-1, 0), o(1, 0), o(1, i), o(-1, i));
  }
}
function Wt(e, t) {
  let r = 33.4,
    i = 40.2,
    a = t / 2;
  (n(e, t, t, (e, t, n) => {
    let o = e.use(Jt),
      s = e.use(Y),
      c = -t / 2,
      l = [];
    e.use(Xt).wall(c, -c, -1, en, []);
    for (let e = 2.9000000000000004, t = 0; e < 30.4; e += 3.62, t++)
      if (n !== `right` || e > 11)
        for (let t of [-0.72, 0.72])
          l.push({
            x: t - 0.42,
            y: e,
            w: 0.84,
            h: 2.15,
            head: `arch`,
            trim: Y,
            fill: `casement`,
            frame: Qt,
            glass: { room: `home`, lit: 0.5 },
            panes: [1, 2],
          });
    o.wall(c, -c, en, r, l);
    let u = (t - 1.7) / 3,
      d = [0, 1, 2].map((e) => ({
        x: c + 0.85 + u * e + 0.16,
        y: 34.449999999999996,
        w: u - 0.32,
        h: 4.900000000000004,
        head: `arch`,
        fill: `none`,
      }));
    (o.wall(c, -c, r, i, d, { thick: 0.7 }),
      e.lod === 0 && o.at(0, 0, -0.7, Math.PI).wall(c + 0.7, -c - 0.7, r, i, d, { thick: 0.01 }),
      e.lod === 1 &&
        e.use({ surface: `glass.dark` }).face([
          [c + 0.8, 34.4, -0.7],
          [-c - 0.8, 34.4, -0.7],
          [-c - 0.8, 39.6, -0.7],
          [c + 0.8, 39.6, -0.7],
        ]));
    let f = e.upTo(0);
    if (f) {
      for (let e = 5.5, t = 0; e < r; e += 3.62, t++)
        f.use(Y).sweep(
          [
            [c, 0],
            [-c, 0],
          ],
          e + 0.35,
          [
            [0, 0],
            [0.1, 0.03],
            [0.14, 0.14],
            [0, 0.18],
          ],
        );
      for (let e of l) e.x > 0 && f.use(Y).column(0, e.y, 0.06, 1.75, 0.09, `plain`);
      for (let e of d)
        s.arch(e.x + e.w / 2, e.y + e.h - e.w / 2, e.w, e.w / 2, {
          ring: 0.18,
          out: 0.08,
          keystone: !0,
        });
      for (let e of [1, 2])
        f.use(Y).column(
          c + 0.85 + u * e,
          34.449999999999996,
          0.12,
          4.400000000000004 - u / 2 + 0.4,
          0.17,
          `corinthian`,
        );
      f.use(Y).balustrade(
        [
          [c + 0.86, -0.3],
          [-c - 0.86, -0.3],
        ],
        34.449999999999996,
        0.85,
      );
      for (let e of [-1, 1]) f.use(Y).pilaster(e * (a - 0.42), r, i, 0.6, 0.1, `corinthian`);
    }
    (s.box(0, 33.15, 0.08, t, 0.35, 0.16, [`back`]), s.box(0, 34.1, 0.05, t, 0.3, 0.1, [`back`]));
  }),
    e.use({ tint: [90, 82, 70] }).face([
      [-a + 0.7, 34.3, a - 0.7],
      [a - 0.7, 34.3, a - 0.7],
      [a - 0.7, 34.3, -a + 0.7],
      [-a + 0.7, 34.3, -a + 0.7],
    ]),
    e.use(Y).cornice(
      [
        [0, a],
        [a, a],
        [a, -a],
        [-a, -a],
        [-a, a],
        [0, a],
      ],
      i,
      `modillion`,
      1.15,
    ),
    e.use(Zt).roof(`hip`, t + 1.2, t + 1.2, 41.35, 1.9, { over: 0.25 }),
    e.use(`gold`).box(0, 43.1, 0, 0.2, 0.5, 0.2));
  for (let [t, n, r, a] of [
    [0, 3.4, 0.22, 1.2],
    [0, 4.6, 1.5, 0.22],
    [0, 4.82, 0.22, 1],
  ])
    Ut(e, t, i + n, r, a);
  for (let t of [-1, 1]) e.upTo(1)?.lamp(t * 1.6, 34.9, 0, 0.3, [255, 196, 120], 0.8);
}
function Gt(e, t) {
  let n = e.at(0, 0.1, 0);
  (Ht(n, rn, 3, !1),
    f(n, X.ring, X.ring.length - 1, (e, t) => Ht(e, t, 5, !0)),
    p(n.use(Jt), X.ring, -1, 19, { open: [0, X.ring.length - 1], roof: `roof.tar` }),
    n
      .use(Y)
      .cornice(
        [[0, X.ring[X.ring.length - 1][1] + 0.01], [0, 0], [rn, 0], X.ring[2]],
        18.5,
        `modillion`,
        0.95,
      ));
  let r = Math.abs(X.ring[X.ring.length - 1][1]);
  n.at(rn / 2, 0, -r / 2, Math.PI / 2)
    .use(Zt)
    .roof(`hip`, r, rn, 19.669999999999998, 3.1, { over: 0.7 });
  let i = n.at(rn + an / 2, 0, 0),
    a = i.use(Y),
    o = 1.62;
  (i
    .use(Jt)
    .wall(
      -4.22 / 2,
      an / 2,
      -1,
      9.9,
      [{ x: -1.62, y: -1, w: o * 2, h: 8.2, head: `arch`, fill: `none`, trim: Y }],
      { thick: 1.9 },
    ),
    a.arch(0, 5.58, o * 2, o, { ring: 0.5, out: 0.2, keystone: !0 }),
    a.arch(0, 5.58, 4.24, 2.12, { ring: 0.2, out: 0.3 }));
  for (let e of [-1, 1]) a.pilaster(e * 1.86, 0, 5.6, 0.44, 0.2, `corinthian`);
  (a.cornice(
    [
      [-4.22 / 2, 0],
      [an / 2, 0],
    ],
    9.2,
    `dentil`,
    0.75,
  ),
    a.balustrade(
      [
        [-1.91, -0.05],
        [an / 2 - 0.2, -0.05],
      ],
      9.95,
      0.95,
    ),
    Vt(i, 0, 8.35, 0.55),
    i.use(Xt).steps(0, 0.05, -0.3, o * 2, 9, 0.17, 0.31),
    i
      .at(0, 0, -3.1)
      .use(Jt)
      .wall(-1.62, o, 1.5, 8.4, [
        {
          x: -1.2,
          y: 1.58,
          w: 2.4,
          h: 4.6,
          head: `arch`,
          fill: `doors`,
          frame: $t,
          trim: Y,
          depth: 0.3,
        },
      ]));
  for (let e of [-1, 1])
    i.use(Jt).face(
      e < 0
        ? [
            [-1.62, -1, -1.88],
            [-1.62, -1, -3.1],
            [-1.62, 8.4, -3.1],
            [-1.62, 8.4, -1.88],
          ]
        : [
            [o, -1, -3.1],
            [o, -1, -1.88],
            [o, 8.4, -1.88],
            [o, 8.4, -3.1],
          ],
    );
  (i.use({ surface: `stucco`, tint: [150, 134, 108] }).face([
    [-1.62, 7.3, -3.1],
    [o, 7.3, -3.1],
    [o, 7.3, -1.88],
    [-1.62, 7.3, -1.88],
  ]),
    i.use(`roof.tar`).face([
      [-4.22 / 2, 9.9, 0],
      [an / 2, 9.9, 0],
      [an / 2, 9.9, -9],
      [-4.22 / 2, 9.9, -9],
    ]),
    i.upTo(0)?.lamp(0, 6.5, -2.3, 0.16, [255, 206, 140], 0.9),
    Wt(n.at(rn + an + on / 2, 0, -7.45 / 2), on));
  let s = rn + an + on,
    c = 15.6,
    l = n.at(s + c / 2, 0, -1.75),
    u = l.use(Yt),
    d = l.grid(-7.3, c / 2 - 0.5, 5.6, 23.1, 6, 5, {
      w: 1.2,
      h: 2.1,
      head: `arch`,
      trim: Y,
      frame: Qt,
      glass: { room: `office`, lit: 0.5 },
      panes: [1, 1],
    }),
    m = l.grid(-7.3, c / 2 - 0.5, 1, 5, 6, 1, {
      w: 1.5,
      h: 3,
      head: `arch`,
      trim: Y,
      frame: Qt,
      glass: { room: `hall` },
    });
  ((m[4] = { ...m[4], y: 0.15, h: 4.1, fill: `doors`, frame: $t }),
    l.use(Xt).wall(-15.6 / 2, c / 2, -1, 0.15, []),
    u.wall(-15.6 / 2, c / 2, 0.15, 5.6, m),
    l.use(Y).cornice(
      [
        [-15.6 / 2, 0],
        [c / 2, 0],
      ],
      5.2,
      `simple`,
      0.4,
    ),
    u.wall(-15.6 / 2, c / 2, 5.6, 23.8, d),
    l.use(Y).cornice(
      [
        [-15.6 / 2, -1],
        [-15.6 / 2, 0],
        [c / 2, 0],
        [c / 2, -1],
      ],
      23.8,
      `bracketed`,
      1,
    ),
    u.box(0, -1, -9.2, c, 25.400000000000002, 17.4, [`front`, `bottom`, `top`]),
    l.use(`roof.tar`).face([
      [-15.6 / 2, 24.35, -0.2],
      [c / 2, 24.35, -0.2],
      [c / 2, 24.35, -17.9],
      [-15.6 / 2, 24.35, -17.9],
    ]),
    b(n, [
      [0, 0],
      [rn + 0.6, 0],
      [rn + 0.6, -2.9],
      [rn + an - 0.6, -2.9],
      [rn + an - 0.6, 0],
      [s, 0],
      [s, -1.75],
      [s + c, -1.75],
      [s + c, -19],
      [0, -r],
    ]));
}
var Kt, qt, Jt, Yt, Y, Xt, Zt, Qt, $t, en, tn, nn, X, rn, an, on, sn;
function cn() {
  return (cn = t(() => {
    (i(),
      c(),
      (Kt = [202, 164, 120]),
      (qt = [186, 146, 104]),
      (Jt = { surface: `brick.buff`, tint: s(`brick.buff`, ...Kt), wear: 0.45 }),
      (Yt = { surface: `brick.buff`, tint: s(`brick.buff`, ...qt), wear: 0.5 }),
      (Y = { surface: `terracotta`, tint: [220, 200, 164], wear: 0.4 }),
      (Xt = { surface: `stone.limestone`, tint: [250, 246, 236], wear: 0.4 }),
      (Zt = { surface: `roof.tile`, tint: [236, 214, 200], wear: 0.4 }),
      (Qt = { surface: `iron.painted`, tint: [58, 54, 48], wear: 0.4 }),
      ($t = { surface: `wood.varnished`, tint: [150, 128, 116], wear: 0.4 }),
      (en = 1.3),
      (tn = 8.2),
      (nn = 17.6),
      (X = m([
        [167.7, -774.7],
        [151.04, -785.18],
        [146.22, -777.51],
        [143.62, -773.39],
        [137.69, -763.95],
        [134.64, -759.1],
        [151.29, -748.62],
      ])),
      (rn = X.wide),
      (an = 4.22),
      (on = 7.45),
      (sn = {
        id: `wsq-judson`,
        name: `The church with the campanile`,
        x: X.x,
        z: X.z,
        yaw: X.yaw,
        radius: 52,
        height: 47,
        replaces: [2933671063, 3437683956, 464675071, 708173883, 1904488756],
        build: Gt,
      }));
  }))();
}
function ln(e, t, n, r) {
  let i = n.bond ?? `brick.flemish`,
    a = e.use({ surface: i, tint: s(i, ...n.brick), wear: 0.3 }),
    o = e.use(Q),
    c = e.upTo(0),
    l = n.floor ?? 2.1,
    u = n.top,
    d = n.bays ?? 3,
    f = (t - 0.5) / d,
    p = (e) => 0.25 + f * (e + 0.5),
    m = n.door ?? d - 1,
    h = { surface: `wood.painted`, tint: n.sash ?? [226, 224, 216], wear: 0.25 },
    g = { surface: `paint.gloss`, tint: n.leaf ?? [24, 30, 27], wear: 0.15 },
    _ = { room: `home`, blinds: 0.25, lit: 0.5 };
  if (e.lod === 2) {
    (a.wall(0, t, -1, u, [{ x: 0, y: 0, w: t * 0.5, h: u * 0.42 }]),
      o.box(t / 2, u - 1.5, 0.02, t, 1.5, 0.5, [`back`, `bottom`]));
    return;
  }
  let v = [];
  for (let e = 0; e < d; e++)
    e !== m &&
      v.push({
        x: p(e) - 0.5,
        y: 0.55 + r,
        w: 1,
        h: Math.max(0.8, l - r - 0.95),
        head: `keystone`,
        trim: Q,
        frame: h,
        glass: { room: `dark` },
        panes: [2, 2],
      });
  (o.use({ tint: [214, 208, 196], wear: 0.5 }).wall(0, t, -1, l - 0.12, v),
    o.box(t / 2, l - 0.16, 0.04, t, 0.2, 0.08, [`back`]));
  for (let e of c ? v : [])
    for (let t = 1; t < 6; t++)
      c.use(_n).box(e.x + (e.w * t) / 6, e.y, -0.02, 0.022, e.h, 0.022, [`top`, `bottom`]);
  let y = u - (n.attic === !1 ? 0.95 : 1.65),
    b = (y - l) / 10,
    x = [],
    S = Q;
  for (let e = 0; e < d; e++) {
    let t = p(e),
      r = Math.min(1.24, f * 0.47);
    (e === m
      ? n.porch === `arched`
        ? x.push({
            x: t - 0.8,
            y: l,
            w: 1.6,
            h: 3.35,
            head: `arch`,
            fill: `door`,
            frame: g,
            trim: S,
            depth: 0.35,
            glass: { room: `lobby` },
            panes: [1, 1],
          })
        : x.push({ x: t - 0.82, y: l, w: 1.64, h: 3.1, fill: `door`, frame: g, depth: 0.3 })
      : n.studio
        ? x.push({
            x: t - 0.72,
            y: l + 0.5,
            w: 1.44,
            h: 2.5,
            head: `arch`,
            rise: 0.3,
            frame: h,
            trim: S,
            glass: _,
            panes: [2, 3],
          })
        : x.push({
            x: t - r / 2,
            y: l + 0.16,
            w: r,
            h: b * 3.35,
            head: n.porch === `arched` ? `arch` : `lintel`,
            rise: n.porch === `arched` ? 0.2 : void 0,
            trim: S,
            frame: h,
            glass: _,
            panes: [3, 3],
            sill: !n.balcony,
          }),
      x.push(
        {
          x: t - r / 2,
          y: l + b * 4.55,
          w: r,
          h: b * 2.25,
          head: `lintel`,
          trim: S,
          frame: h,
          glass: _,
          panes: [3, 2],
        },
        {
          x: t - r / 2,
          y: l + b * 7.6,
          w: r,
          h: b * 1.85,
          head: `lintel`,
          trim: S,
          frame: h,
          glass: _,
          panes: [3, 2],
        },
      ));
  }
  if (n.studio) {
    let n = x.filter((e) => e.y < y - 0.5);
    (a.wall(0, t, l - 0.12, y, n),
      o.box(t / 2, y - 0.1, 0.06, t, 0.3, 0.12, [`back`]),
      a.wall(0, t, y, u, [
        {
          x: 0.9,
          y: y + 0.35,
          w: t - 1.8,
          h: u - y - 0.75,
          fill: `casement`,
          frame: { surface: `wood.painted`, tint: [70, 52, 40] },
          trim: { surface: `terracotta`, tint: [164, 92, 66] },
          glass: { room: `loft`, lit: 0.6 },
          panes: [1, 2],
        },
      ]),
      e.use({ surface: `terracotta`, tint: [160, 90, 64], wear: 0.4 }).cornice(
        [
          [0, 0],
          [t, 0],
        ],
        u - 0.2,
        `bracketed`,
        0.7,
      ));
  } else {
    a.wall(0, t, l - 0.12, y, x);
    let e =
      n.attic === !1
        ? []
        : Array.from({ length: d }, (e, t) => ({
            x: p(t) - 0.5,
            y: y + 0.34,
            w: 1,
            h: 0.62,
            fill: `casement`,
            sill: !1,
            frame: h,
            glass: _,
            panes: [2, 1],
            depth: 0.1,
          }));
    (o.at(0, 0, 0.06).wall(0, t, y, u - 0.45, e),
      o.sweep(
        [
          [0, 0.06],
          [t, 0.06],
        ],
        y,
        [
          [0, 0],
          [0.07, 0.02],
          [0.07, 0.14],
          [0, 0.18],
        ],
      ),
      o.cornice(
        [
          [0, 0.06],
          [t, 0.06],
        ],
        u - 0.5,
        `dentil`,
        0.55,
      ));
  }
  if (n.balcony && c) {
    let e = m === 0 ? p(1) - f / 2 : 0.15,
      n = m === 0 ? t - 0.15 : p(m) - f / 2 - 0.25,
      r = c.use(_n);
    (r.box((e + n) / 2, l + 0.02, 0.42, n - e, 0.07, 0.84, [`back`]),
      r.railing(
        [
          [e, l + 0.09, 0],
          [e, l + 0.09, 0.8],
          [n, l + 0.09, 0.8],
          [n, l + 0.09, 0],
        ],
        0.95,
      ));
    for (let t = e + 0.35; t < n; t += 0.62) un(r, t, l + 0.62, 0.82, 0.2);
  }
  if (n.shutters && c) {
    for (let e of x)
      if (e.fill !== `door`)
        for (let t of [-1, 1])
          c.use({ surface: `wood.painted`, tint: [30, 38, 33] }).box(
            e.x + e.w / 2 + t * (e.w / 2 + 0.26),
            e.y,
            0.03,
            0.48,
            e.h,
            0.05,
            [`back`],
          );
  }
  let C = p(m),
    w = 1.5,
    ee = Math.max(2, Math.round((l - r) / 0.172)),
    T = (l - r) / ee,
    E = 0.3,
    D = w + ee * E,
    O = 1.42;
  if (
    (o.box(C, r - 0.6, w / 2, O * 2, l - r + 0.6, w, [`bottom`, `back`]),
    e.deck([
      [C - O, l, w],
      [C + O, l, w],
      [C + O, l, 0],
      [C - O, l, 0],
    ]),
    o.steps(C, r, D, O * 2 - 0.56, ee, T, E),
    n.porch !== `none` && n.porch !== `arched`)
  ) {
    let e = 3.3,
      t = n.porch === `ionic` ? `ionic` : `doric`,
      r = n.porch !== `doricPlain`,
      i = l + e;
    for (let n of [-1, 1])
      (o.column(C + n * 1.12, l, 1.18, e, 0.235, t, r),
        o.pilaster(C + n * 1.12, l, i, 0.46, 0.1, `doric`));
    (o.box(C, i, 0.73, 2.78, 0.5, 1.46, [`back`]),
      o.cornice(
        [
          [C - 1.39, 0],
          [C - 1.39, 1.46],
          [C + 1.39, 1.46],
          [C + 1.39, 0],
        ],
        i + 0.5,
        `simple`,
        0.34,
      ),
      o.box(C, i + 0.5, 0.72, 2.7, 0.33, 1.4, [`back`, `bottom`]),
      c
        ?.use({ surface: `stone.marble`, tint: [232, 230, 224] })
        .box(C, l + 3.1, 0.05, 2, 0.2, 0.1, [`back`]),
      c?.lamp(C, i - 0.28, 0.75, 0.12, [255, 214, 160], 0.7));
  } else if (n.porch === `arched` && c) {
    for (let e of [-1, 1])
      for (let t = 0; t < 6; t++)
        o.box(C + e * (t % 2 ? 1.02 : 0.96), l + t * 0.43, 0.05, t % 2 ? 0.36 : 0.24, 0.4, 0.12, [
          `back`,
        ]);
    o.arch(C, l + 2.55, 1.6, 0.8, { ring: 0.34, out: 0.12, keystone: !0 });
  }
  if (c) {
    if (n.rails !== `iron`)
      for (let e of [-1, 1]) {
        let t = C + e * 1.2799999999999998;
        (pn(o, t, D + 0.05, r, w, l, ee),
          o.box(t, r, D + 0.22, 0.44, 1.28, 0.44, [`bottom`]),
          o.box(t, r + 1.28, D + 0.22, 0.54, 0.12, 0.54),
          o.box(t, l, 1.32, 0.3, 1.1, 0.3));
      }
    else
      for (let e of [-1, 1]) {
        let t = C + e * 1.22,
          n = c.use(_n);
        (mn(n, [t, r, D], [t, l, w], 0.95),
          mn(n, [t, l, w], [t, l, 0.1], 0.95),
          n.lathe(
            t,
            r,
            D + 0.08,
            [
              [0.09, 0],
              [0.09, 0.1],
              [0.05, 0.16],
              [0.05, 1.1],
              [0.1, 1.2],
              [0.06, 1.34],
              [0, 1.4],
            ],
            8,
          ));
      }
  }
  if (e.lod === 1 && n.rails !== `iron`)
    for (let e of [-1, 1]) {
      let t = C + e * 1.2799999999999998;
      o.face(
        e > 0
          ? [
              [t + 0.15, r, D],
              [t + 0.15, r, w],
              [t + 0.15, l + 0.9, w],
              [t + 0.15, r + 0.9, D],
            ]
          : [
              [t - 0.15, r, w],
              [t - 0.15, r, D],
              [t - 0.15, r + 0.9, D],
              [t - 0.15, l + 0.9, w],
            ],
      );
    }
  (e.stop(
    [
      [C - O, 0.2],
      [C - O, D],
    ],
    l - r + 0.9,
  ),
    e.stop(
      [
        [C + O, D],
        [C + O, 0.2],
      ],
      l - r + 0.9,
    ));
  let k = 4.75,
    te = e.use(_n);
  for (let [n, i] of [
    [0.02, C - O - 0.05],
    [C + O + 0.05, t - 0.02],
  ])
    if (i - n > 0.3) {
      if (
        (o
          .use({ tint: [190, 184, 172] })
          .box((n + i) / 2, r - 0.5, k, i - n, 0.72, 0.26, [`bottom`]),
        te.railing(
          [
            [n, r + 0.22, k],
            [i, r + 0.22, k],
          ],
          1.15,
        ),
        e.stop(
          [
            [n, k],
            [i, k],
          ],
          1.4,
        ),
        c)
      ) {
        te.railing(
          [
            [C < n ? i : n, r + 0.1, k],
            [C < n ? i : n, r + 0.1, 0.1],
          ],
          1.2,
        );
        for (let e = n + 0.3; e < i; e += 0.9) dn(te, e, r + 1.38, k);
      }
      fn(e, n + 0.25, i - 0.25, r, 4);
    }
  e.use({ surface: `ground.bluestone` }).face([
    [0, r + 0.03, k],
    [t, r + 0.03, k],
    [t, r + 0.03, 0],
    [0, r + 0.03, 0],
  ]);
}
function un(e, t, n, r, i) {
  e.tube(
    Array.from({ length: 13 }, (e, a) => [
      t + Math.sin((a / 6) * Math.PI) * i,
      n + Math.cos((a / 6) * Math.PI) * i,
      r,
    ]),
    0.012,
    4,
  );
}
function dn(e, t, n, r) {
  for (let i of [-0.9, -0.45, 0, 0.45, 0.9])
    e.face([
      [t, n, r + 0.012],
      [t + Math.sin(i + 0.16) * 0.13, n + Math.cos(i + 0.16) * 0.13, r + 0.012],
      [t + Math.sin(i) * 0.19, n + Math.cos(i) * 0.19, r + 0.012],
      [t + Math.sin(i - 0.16) * 0.13, n + Math.cos(i - 0.16) * 0.13, r + 0.012],
    ]);
}
function fn(e, t, n, r, i) {
  if (e.lod === 2) return;
  let a = Math.max(1, Math.round((n - t) / 0.52)),
    o = (e) => {
      let n = Math.sin(e * 12.9898 + t * 7.3) * 43758.5453;
      return n - Math.floor(n);
    };
  for (let s = 0; s < a; s++) {
    let c = e.where(t + ((s + 0.5) * (n - t)) / a, r + 0.02, i + (o(s) - 0.5) * 0.1);
    e.sheet.stand(
      `shrub.box`,
      c[0],
      c[1],
      c[2],
      o(s + 50) * 6.28,
      1.28 + o(s + 99) * 0.22,
      13028788,
    );
  }
}
function pn(e, t, n, r, i, a, o) {
  let s = 0.15,
    c = (o, c) => {
      let l = [
          [t + s, r + o, n],
          [t + s, a + o, i],
          [t + s, a + c, i],
          [t + s, r + c, n],
        ],
        u = l.map(([, e, n]) => [t - s, e, n]);
      (e.face(l),
        e.face([...u].reverse()),
        e.face([u[3], l[3], l[2], u[2]]),
        e.face([l[0], u[0], u[1], l[1]]));
    };
  (c(-0.25, 0.2), c(0.82, 0.98));
  for (let s = 0; s < o * 1.5; s++) {
    let c = (s + 0.5) / (o * 1.5);
    e.lathe(
      t,
      r + (a - r) * c + 0.18,
      n + (i - n) * c,
      [
        [0.05, 0],
        [0.05, 0.08],
        [0.078, 0.24],
        [0.035, 0.48],
        [0.055, 0.6],
        [0.055, 0.66],
      ],
      6,
    );
  }
}
function mn(e, t, n, r) {
  let i = Math.max(2, Math.round(Math.hypot(n[2] - t[2], n[0] - t[0]) / 0.15)),
    a = (e, r) => [
      t[0] + (n[0] - t[0]) * e,
      t[1] + (n[1] - t[1]) * e + r,
      t[2] + (n[2] - t[2]) * e,
    ];
  (e.tube([a(0, r), a(1, r)], 0.022, 5), e.tube([a(0, 0.12), a(1, 0.12)], 0.014, 4));
  for (let t = 1; t < i; t++)
    e.box(a(t / i, 0)[0], a(t / i, 0.12)[1], a(t / i, 0)[2], 0.015, r - 0.12, 0.015, [
      `top`,
      `bottom`,
    ]);
}
function hn(e, t, n, r, i) {
  let a = e.use({ surface: `brick.flemish`, tint: s(`brick.flemish`, ...n.brick), wear: 0.32 }),
    o = e.use(Q),
    c = Math.max(2, Math.round(t / 2.9)),
    l = t / c,
    u = 2.1,
    d = n.top - 1.65,
    f = (d - u) / 10,
    p = { surface: `wood.painted`, tint: [226, 224, 216], wear: 0.25 },
    m = { room: `home`, blinds: 0.3, lit: 0.5 },
    h = [],
    g = [],
    _ = Math.floor(c / 2);
  for (let e = 0; e < c; e++) {
    let t = l * (e + 0.5),
      n = i && e === _;
    (n ||
      h.push({
        x: t - 0.5,
        y: 0.75,
        w: 1,
        h: 0.95,
        frame: p,
        glass: { room: `dark` },
        panes: [2, 1],
      }),
      g.push(
        n
          ? {
              x: t - 0.85,
              y: u,
              w: 1.7,
              h: 3.1,
              fill: `doors`,
              frame: { surface: `paint.gloss`, tint: [24, 30, 27] },
              depth: 0.3,
            }
          : {
              x: t - 0.58,
              y: 2.6,
              w: 1.16,
              h: f * 3,
              head: `lintel`,
              trim: Q,
              frame: p,
              glass: m,
              panes: [3, 3],
            },
      ),
      g.push(
        {
          x: t - 0.58,
          y: u + f * 4.55,
          w: 1.16,
          h: f * 2.25,
          head: `lintel`,
          trim: Q,
          frame: p,
          glass: m,
          panes: [3, 2],
        },
        {
          x: t - 0.58,
          y: u + f * 7.6,
          w: 1.16,
          h: f * 1.85,
          head: `lintel`,
          trim: Q,
          frame: p,
          glass: m,
          panes: [3, 2],
        },
      ));
  }
  if (
    (o.use({ tint: [214, 208, 196], wear: 0.5 }).wall(0, t, -1, 1.98, h),
    o.box(t / 2, 1.9400000000000002, 0.04, t, 0.2, 0.08, [`back`]),
    a.wall(0, t, 1.98, d, g),
    o.box(t / 2, d, 0, t, r - d + 0.1, 0.12, [`back`]),
    o.cornice(
      [
        [0, 0.06],
        [t, 0.06],
      ],
      n.top - 0.5,
      `dentil`,
      0.55,
    ),
    !i)
  )
    return;
  let v = l * (_ + 0.5);
  (o.box(v, -0.4, 0.7, 2.8, 2.5, 1.4, [`bottom`, `back`]),
    o.steps(v, 0.25, 4.59, 2.3, 11, 1.85 / 11, 0.29));
  for (let t of [-1, 1])
    (o.column(v + t * 1.12, u, 1.12, 3.3, 0.23, `doric`, !0),
      o.pilaster(v + t * 1.12, u, 5.4, 0.46, 0.1, `doric`),
      e.lod === 0 && mn(e.use(_n), [v + t * 1.2, 0.25, 4.55], [v + t * 1.2, u, 1.4], 0.95));
  if (
    (o.box(v, 5.4, 0.7, 2.78, 0.55, 1.4, [`back`]),
    o.cornice(
      [
        [v - 1.39, 0],
        [v - 1.39, 1.4],
        [v + 1.39, 1.4],
        [v + 1.39, 0],
      ],
      5.95,
      `simple`,
      0.3,
    ),
    e.lod === 0)
  )
    for (let [n, r] of [
      [0.1, v - 1.45],
      [v + 1.45, t - 0.1],
    ])
      e.use(_n).railing(
        [
          [n, 0.2, 1.9],
          [r, 0.2, 1.9],
        ],
        1.2,
      );
}
function gn(e, t, n, r, i) {
  if (e.lod === 2) return;
  (e.box(t, n, r, 0.7, i, 1.7, [`bottom`]),
    e.use(`stone.brownstone`).box(t, n + i, r, 0.8, 0.1, 1.8));
  let a = e.upTo(0);
  for (let e of [-0.5, 0, 0.5])
    a?.use({ surface: `terracotta`, tint: [166, 98, 70] }).lathe(
      t,
      n + i + 0.1,
      r + e,
      [
        [0.13, 0],
        [0.11, 0.5],
        [0.09, 0.5],
      ],
      8,
    );
}
function Z(e, t, n, r, i, a, o = a.top - 0.4, c = []) {
  let l = m(r, i);
  return {
    id: `wsq-north-` + e,
    name: t + ` Washington Square North`,
    x: l.x,
    z: l.z,
    yaw: l.yaw,
    radius: l.radius,
    height: a.top + 4,
    replaces: [n],
    build(e, t) {
      let n = e.use({ surface: `brick.old`, tint: s(`brick.old`, ...a.brick), wear: 0.5 }),
        r = l.wide;
      (ln(e, r, a, 0.15 + (yn * r) / 2),
        n.wall(0, r, a.top, a.top + 0.001, []),
        p(n, l.ring, -1, o, { roof: `roof.tar`, open: [0, ...c] }));
      for (let t of c) f(e, l.ring, t, (e, n) => hn(e, n, a, o, t === c[0]));
      (e.use(`roof.tar`).face([
        [0, a.top + 0.055, 0.1],
        [r, a.top + 0.055, 0.1],
        [r, o, -2.2],
        [0, o, -2.2],
      ]),
        gn(n, 0.5, o, -3.4, 1.9),
        t < 2 && gn(n, 0.5, o, -8.6, 1.9),
        b(e, l.ring));
    },
  };
}
var Q, _n, vn, yn, bn, xn, Sn, $, Cn, wn;
function Tn() {
  return (Tn = t(() => {
    (c(),
      (Q = { surface: `stone.marble`, tint: [240, 238, 232], wear: 0.3 }),
      (_n = { surface: `iron.painted`, tint: [22, 23, 24], wear: 0.35 }),
      (vn = { surface: `wood.painted`, tint: [232, 228, 218], wear: 0.25 }),
      (yn = 0.0122),
      (bn = [24, 30, 27]),
      (xn = [18, 18, 19]),
      (Sn = [
        Z(
          `26`,
          `26`,
          3607275091,
          [
            [158.12, -989.1],
            [165.08, -984.75],
            [172.96, -999.46],
            [168.56, -1001.82],
            [169.95, -1004.45],
            [167.15, -1005.95],
            [161.36, -995.14],
          ],
          0,
          {
            brick: [146, 78, 65],
            top: 15.7,
            porch: `doricPlain`,
            door: 0,
            rails: `iron`,
            leaf: xn,
          },
        ),
        Z(
          `25`,
          `25`,
          3929763143,
          [
            [165.08, -984.75],
            [171.82, -980.53],
            [179.96, -995.72],
            [172.96, -999.46],
          ],
          0,
          {
            brick: [145, 75, 63],
            top: 15.7,
            porch: `doricPlain`,
            door: 0,
            rails: `iron`,
            leaf: [90, 26, 24],
          },
        ),
        Z(
          `24`,
          `24`,
          966084619,
          [
            [171.82, -980.53],
            [179.1, -975.96],
            [187.09, -990.88],
            [179.53, -994.92],
          ],
          0,
          {
            brick: [139, 81, 64],
            top: 15.8,
            porch: `doricPlain`,
            door: 0,
            rails: `stone`,
            leaf: xn,
          },
        ),
        Z(
          `23`,
          `23`,
          1674031323,
          [
            [179.1, -975.96],
            [186.33, -971.45],
            [194.73, -987.12],
            [193.92, -989.68],
            [191.73, -990.85],
            [195.06, -997.08],
            [191.45, -999.02],
            [187.08, -990.87],
          ],
          0,
          {
            brick: [140, 80, 62],
            top: 17.2,
            porch: `ionic`,
            door: 2,
            rails: `stone`,
            balcony: !0,
            leaf: bn,
          },
        ),
        Z(
          `22`,
          `22`,
          778236742,
          [
            [186.33, -971.45],
            [193.45, -966.99],
            [201.21, -981.49],
            [196.03, -984.73],
            [194.09, -985.94],
          ],
          0,
          {
            brick: [143, 82, 66],
            top: 17.2,
            porch: `ionic`,
            door: 2,
            rails: `stone`,
            balcony: !0,
            leaf: xn,
          },
        ),
        Z(
          `21`,
          `21`,
          3767914532,
          [
            [193.45, -966.99],
            [199.93, -962.93],
            [204.78, -972.01],
            [207.68, -977.43],
            [201.21, -981.49],
          ],
          0,
          {
            brick: [150, 86, 68],
            top: 17.2,
            porch: `ionic`,
            door: 2,
            rails: `iron`,
            balcony: !0,
            leaf: xn,
          },
        ),
        Z(
          `20`,
          `20`,
          2723982515,
          [
            [199.93, -962.93],
            [212.72, -954.92],
            [221.2, -970.75],
            [216.22, -973.41],
            [221.23, -982.77],
            [226.69, -981],
            [231.41, -989.81],
            [218.13, -996.91],
            [211.46, -984.46],
            [207.35, -976.8],
            [207.9, -970.35],
            [204.79, -972.02],
          ],
          0,
          {
            brick: [150, 84, 68],
            top: 15.9,
            bays: 5,
            door: 2,
            porch: `arched`,
            rails: `iron`,
            attic: !1,
            leaf: xn,
            floor: 1.7,
          },
        ),
        Z(
          `19`,
          `19`,
          169915922,
          [
            [212.72, -954.92],
            [219.51, -950.09],
            [227.95, -965.47],
            [220.51, -969.46],
          ],
          0,
          {
            brick: [141, 78, 62],
            top: 16.1,
            porch: `none`,
            door: 2,
            rails: `iron`,
            leaf: [70, 44, 30],
            sash: [60, 46, 38],
          },
        ),
        Z(
          `6`,
          `6`,
          1427638651,
          [
            [346.61, -870.44],
            [354.17, -865.61],
            [363.05, -880.72],
            [361, -881.92],
            [368.45, -894.61],
            [363.78, -897.35],
            [357.86, -888.06],
          ],
          0,
          { brick: [134, 74, 60], top: 16.3, porch: `doric`, door: 2, leaf: bn },
        ),
        Z(
          `5`,
          `5`,
          3444819871,
          [
            [354.17, -865.61],
            [361.33, -861.04],
            [376.4, -886.71],
            [369.09, -891],
            [363.05, -880.73],
          ],
          0,
          { brick: [137, 76, 62], top: 16, porch: `doric`, door: 2, leaf: xn },
        ),
        Z(
          `4`,
          `4`,
          1834481294,
          [
            [361.33, -861.04],
            [368.49, -856.47],
            [377.54, -871.87],
            [375.54, -873.04],
            [382.55, -884.96],
            [377.22, -888.1],
          ],
          0,
          { brick: [140, 78, 63], top: 16, porch: `doric`, door: 2, leaf: bn },
        ),
        Z(
          `3`,
          `3`,
          1736651877,
          [
            [368.49, -856.47],
            [375.72, -851.85],
            [386.69, -870.52],
            [393.01, -883],
            [394.67, -883.02],
            [399.94, -891.98],
            [392.45, -895.99],
            [387.86, -888.18],
            [385.7, -885.77],
            [377.53, -871.86],
          ],
          0,
          {
            brick: [146, 82, 62],
            bond: `brick.face`,
            top: 18.4,
            porch: `none`,
            door: 2,
            rails: `iron`,
            studio: !0,
            leaf: [58, 36, 26],
            sash: [72, 54, 42],
          },
        ),
        Z(
          `2`,
          `2`,
          88171616,
          [
            [375.72, -851.85],
            [382.84, -847.31],
            [391.89, -862.72],
            [389.15, -864.33],
            [391.21, -867.84],
            [386.68, -870.51],
          ],
          0,
          { brick: [138, 74, 57], top: 15.7, porch: `doric`, door: 2, leaf: xn },
        ),
      ]),
      ($ = m([
        [290.17, -906.48],
        [346.61, -870.44],
        [357.85, -888.06],
        [349.2, -893.59],
        [344.66, -886.48],
        [340.97, -888.84],
        [344.72, -894.71],
        [331.72, -903.01],
        [326.44, -894.75],
        [320.56, -898.51],
        [325.83, -906.77],
        [312.91, -915.02],
        [316.5, -920.63],
        [302.96, -929.28],
        [301.03, -926.26],
        [310.38, -920.3],
        [308.66, -917.58],
        [300.56, -922.76],
      ])),
      (Cn = {
        id: `wsq-north-7-13`,
        name: `7 to 13 Washington Square North`,
        x: $.x,
        z: $.z,
        yaw: $.yaw,
        radius: $.radius,
        height: 21,
        replaces: [2601407080],
        build(e, t) {
          let n = 11.2,
            r = ($.wide - n) / 6,
            i = [
              [136, 74, 60],
              [142, 80, 64],
              [132, 72, 60],
              [140, 76, 60],
              [146, 84, 68],
              [134, 74, 58],
              [141, 79, 63],
            ];
          for (let t = 0; t < 7; t++) {
            let a = t ? n + (t - 1) * r : 0,
              o = t ? r : n;
            ln(
              e.at(a, 0, 0),
              o,
              {
                brick: i[t],
                top: 17,
                bays: t ? 3 : 4,
                porch: `ionic`,
                door: t ? 2 : 3,
                leaf: t % 3 == 1 ? [92, 24, 24] : t % 2 ? xn : bn,
              },
              0.15 + yn * (a + o / 2),
            );
          }
          let a = e.use({ surface: `brick.old`, tint: s(`brick.old`, 130, 74, 60), wear: 0.45 }),
            o = $.ring.length - 1,
            c = [11, 12, 13, 14, 16];
          p(a, $.ring, -1, 16.6, { open: [0, o, ...c] });
          for (let e of c)
            f(a, $.ring, e, (t, n) => {
              let r = Math.max(1, Math.round(n / 3)),
                i =
                  n < 2.4
                    ? []
                    : t.grid(0.3, n - 0.3, 4.6, 15.6, r, 3, {
                        w: 1.15,
                        h: 1.95,
                        head: `lintel`,
                        trim: Q,
                        frame: { surface: `wood.painted`, tint: [226, 224, 216] },
                        glass: { room: `home`, blinds: 0.35, lit: 0.45 },
                        panes: [3, 2],
                      });
              if (
                (e === 12 &&
                  i.push({
                    x: n / 2 - 0.9,
                    y: 0.2,
                    w: 1.8,
                    h: 2.9,
                    fill: `doors`,
                    frame: { surface: `paint.gloss`, tint: bn },
                    glass: { room: `lobby` },
                  }),
                e === 14)
              )
                for (let e of [0, 1, 2, 3])
                  (t.use(Q).column((n * (e + 0.5)) / 4, 0.1, 1.6, 3.5, 0.2, `doric`, !0),
                    e ||
                      (t.use(Q).box(n / 2, 3.6, 0.95, n, 0.55, 1.9, [`back`]),
                      t.use(Q).box(n / 2, -0.2, 1, n, 0.35, 2, [`back`, `bottom`])));
              (t.wall(0, n, -1, 16.6, i),
                t.use(Q).cornice(
                  [
                    [0, 0],
                    [n, 0],
                  ],
                  16,
                  `simple`,
                  0.6,
                ),
                t.use(Q).box(n / 2, 4.1, 0.03, n, 0.22, 0.06, [`back`]));
            });
          (e.use(`roof.tar`).face([
            [0, 17.055, 0.1],
            [$.wide, 17.055, 0.1],
            [$.wide, 16.6, -2.2],
            [0, 16.6, -2.2],
          ]),
            f(
              e.use({ surface: `brick.flemish`, tint: s(`brick.flemish`, ...i[0]), wear: 0.3 }),
              $.ring,
              o,
              (e, n) => {
                let r = e
                  .grid(1, n - 1, 2.1, 15.3, 5, 3, {
                    w: 1.2,
                    h: 2.5,
                    head: `lintel`,
                    trim: Q,
                    frame: { surface: `wood.painted`, tint: [226, 224, 216] },
                    glass: { room: `home`, blinds: 0.3, lit: 0.4 },
                    panes: [3, 2],
                  })
                  .map((e, t) => (t % 5 == 2 ? { ...e, fill: `brick` } : e));
                (e.wall(0, n, -1, 16.6, r),
                  e.use(Q).cornice(
                    [
                      [0, 0],
                      [n, 0],
                    ],
                    16.4,
                    `dentil`,
                    0.6,
                  ),
                  t === 0 &&
                    e.use(_n).railing(
                      [
                        [0.4, 0.2, 2.4],
                        [n, 0.2, 2.4],
                      ],
                      1.2,
                    ),
                  fn(e, 0.6, n - 0.4, 0.1, 1.7));
              },
            ));
          for (let e = 0; e < 7; e++) {
            let i = e ? n + (e - 1) * r : 0.6;
            (gn(a, i + 0.4, 16.6, -3.6, 1.8), t < 2 && e && gn(a, i + 0.4, 16.6, -8, 1.8));
          }
          (e.use(vn), b(e, $.ring));
        },
      }),
      (wn = [
        ...Sn,
        Cn,
        {
          ...Z(
            `1`,
            `1`,
            1909018012,
            [
              [382.84, -847.31],
              [389.49, -843.05],
              [398.31, -858.05],
              [405.02, -867.11],
              [405.86, -869.57],
              [398.46, -873.91],
              [391.88, -862.71],
            ],
            0,
            { brick: [140, 76, 60], top: 15.6, porch: `none`, door: 2, rails: `iron`, leaf: xn },
            15.2,
            [1, 2],
          ),
        },
      ]));
  }))();
}
function En(e, t, n) {
  let r = Math.hypot(t[0] - e[0], t[1] - e[1]),
    i = (t[0] - e[0]) / r,
    a = (t[1] - e[1]) / r,
    o = Math.atan2(-a, -i);
  return n.map(([t, n, r, s = 0]) => ({
    prop: r,
    x: e[0] + i * t - a * n,
    z: e[1] + a * t + i * n,
    yaw: o + s,
  }));
}
var Dn;
function On() {
  return (On = t(() => {
    Dn = [
      ...[
        [-1.9, 0.5],
        [-1.2, -0.4],
        [-0.5, 0.4],
        [0.2, -0.45],
        [0.9, 0.45],
        [1.6, -0.35],
        [2.2, 0.5],
        [-2.4, -0.4],
      ].map(([e, t], n) => ({
        prop: [`shrub.laurel`, `shrub.autumn`, `shrub.grass`, `shrub.mumsRed`][n % 4],
        x: 183.78 + e * 0.8465 - t * 0.5324,
        z: -870.74 + e * 0.5324 + t * 0.8465,
        yaw: n * 1.7,
        scale: 0.9 + (n % 4) * 0.08,
      })),
      ...En(
        [-19.92, -764.76],
        [-4.28, -789.07],
        [
          [13.2, 0.75, `clutter.cafeCane`],
          [15.1, 0.75, `clutter.cafeCane`],
          [17.4, 0.75, `clutter.cafeCane`],
          [8.9, 0.7, `clutter.chalkboard`],
          [22.5, 0.7, `clutter.chalkboardDark`],
        ],
      ),
      { prop: `tree.elm.big`, x: 120.2, z: -957.2, yaw: 1.1, scale: 1.52 },
      { prop: `tree.locust.small`, x: 26.3, z: -833.9, yaw: 2, scale: 0.95 },
      { prop: `lamp.cobra`, x: 148, z: -791.4, yaw: 0.555 },
      { prop: `lamp.cobra`, x: 299.5, z: -891.2, yaw: 3.697 },
      { prop: `clutter.cartHalal`, x: 118.4, z: -826.9, yaw: 2.58 },
      { prop: `clutter.cartDogs`, x: 286.4, z: -886.2, yaw: 2.58 },
      { prop: `clutter.cartCoffee`, x: 350.2, z: -777, yaw: 2.1 },
      { prop: `clutter.cartNuts`, x: 236.5, z: -908.6, yaw: 5.72 },
    ];
  }))();
}
function kn(e, t, n, r, i) {
  let a = m(r);
  return {
    id: e,
    name: t,
    x: a.x,
    z: a.z,
    yaw: a.yaw,
    radius: a.radius + 6,
    height: 96,
    replaces: [n],
    build(e, t) {
      let n = e.use(jn),
        r = 5.2,
        o = 78.6 / 29;
      (a.ring.forEach((e, s) =>
        f(n, a.ring, s, (e, n) => {
          if (i.includes(s) || n < 3) {
            if ((e.wall(0, n, -1, 85, []), t === 0))
              for (let t = r; t < 84; t += o * 2)
                e.use({ tint: [206, 196, 178] }).box(n / 2, t, 0.004, n, 0.05, 0.01, [
                  `back`,
                  `left`,
                  `right`,
                ]);
            return;
          }
          let c = Math.max(1, Math.round(n / 3.4)),
            l = n / c,
            u = [];
          for (let e = 0; e < c; e++)
            for (let t = 0; t < 29; t++)
              u.push({
                x0: l * e + 0.24,
                x1: l * (e + 1) - 0.24,
                y0: r + t * o + 0.62,
                y1: r + (t + 1) * o - 0.2,
              });
          if (t === 2) {
            (e.wall(0, n, r, 85, [{ x: 0, y: r, w: n * 0.62, h: 79.8 }]),
              e.use({ tint: [120, 112, 100] }).wall(0, n, -1, r, []));
            return;
          }
          (Me(e, 0, n, r, 85, u),
            je(e, u, 0.75, {
              frame: Mn,
              split: 2,
              sill: 0.28,
              glass: { room: `home`, blinds: 0.35, lit: 0.45 },
            }));
          let d = e.at(0, 0, -2.1),
            [f, p] = h(a.ring, s, 2.1),
            m = (p - f) / c;
          d.use(Mn).wall(
            f,
            p,
            -1,
            r,
            Array.from({ length: c }, (e, t) => ({
              x: f + m * t + 0.1,
              y: 0.1,
              w: m - 0.2,
              h: 4.6000000000000005,
              fill: `fixed`,
              sill: !1,
              frame: Mn,
              glass: { room: `lobby` },
            })),
          );
          for (let t = 0; t <= c; t++) {
            let r = Math.max(0.38, Math.min(n - 0.38, l * t));
            e.box(r, -1, -0.45, 0.6, 6.2, 0.9, [`top`, `bottom`]);
          }
          e.use({ tint: [190, 182, 166] }).face([
            [f, r, -2.1],
            [p, r, -2.1],
            [n, r, 0],
            [0, r, 0],
          ]);
        }),
      ),
        e.use(`roof.gravel`).face(a.ring.map(([e, t]) => [e, 84.4, t])));
      let s = a.ring.map((e) => e[0]),
        c = a.ring.map((e) => e[1]),
        l = (Math.min(...s) + Math.max(...s)) / 2,
        u = (Math.min(...c) + Math.max(...c)) / 2;
      (n.box(l, 84.4, u, 18, 6.2, 7.6, [`bottom`]), b(e, a.ring));
    },
  };
}
function An(e, t, n, r, i, a, o) {
  let s = r.findIndex((e, t) => {
      let n = r[(t + 1) % r.length];
      return Math.hypot(n[0] - e[0], n[1] - e[1]) > 15;
    }),
    c = m(r, s),
    l = (a - s + r.length) % r.length;
  return {
    id: e,
    name: t,
    x: c.x,
    z: c.z,
    yaw: c.yaw,
    radius: c.radius,
    height: i + 8,
    replaces: [n],
    build(e, t) {
      let n = e.use({ surface: `brick.glazed`, tint: Pn, wear: 0.2 }),
        r = 4.3,
        a = (i - 0.9 - r) / 16,
        s = 0;
      (c.ring.forEach((e, u) => {
        u !== l &&
          f(n, c.ring, u, (e, n) => {
            if (n < 6) {
              e.wall(0, n, -1, i, []);
              return;
            }
            let l = c.ring[u],
              d = c.ring[(u + 1) % c.ring.length],
              f = Math.abs(d[1] - l[1]) > Math.abs(d[0] - l[0]),
              p = Math.max(1, Math.round(n / 10.5)),
              m = n / p,
              g = [],
              _ = [],
              v = m < 8.6;
            for (let e = 0; e < p && !f; e++)
              for (let t = 0; t < 16; t++) {
                let n = m * e,
                  i = r + t * a;
                (g.push({ x0: n + 0.5, x1: n + 2.6, y0: i + 0.85, y1: i + 2.35 }),
                  v || g.push({ x0: n + 3.1, x1: n + 4.5, y0: i + 0.85, y1: i + 2.35 }),
                  _.push({
                    x0: n + m * (v ? 0.56 : 0.58),
                    x1: n + m - 0.35,
                    y0: i + 0.14,
                    y1: i + a - 0.06,
                  }));
              }
            if (f)
              for (let e = 0; e < 16; e++)
                g.push({
                  x0: n / 2 - 0.6,
                  x1: n / 2 + 0.6,
                  y0: r + e * a + 0.9,
                  y1: r + e * a + 2.3,
                });
            if (t === 2) {
              (e.wall(0, n, r, i, [{ x: 0, y: r, w: n * (f ? 0.05 : 0.45), h: i - r }]),
                e.use({ tint: [110, 108, 104] }).wall(0, n, -1, r, []));
              for (let t = 0; t < p && !f; t++)
                e.use({ tint: o[(s + t) % o.length] }).box(
                  m * t + m * 0.52,
                  r,
                  0.05,
                  1.3,
                  i - r,
                  0.1,
                  [`back`, `bottom`],
                );
              s++;
              return;
            }
            (Me(e, 0, n, r, i, t ? _ : [...g, ..._]),
              je(e, g, t ? -0.03 : 0.16, {
                frame: { surface: `steel.painted`, tint: [200, 200, 196], wear: 0.3 },
                split: 2,
                glass: { room: `home`, blinds: 0.45, lit: 0.5 },
              }),
              je(e, _, 1.35, {
                frame: { surface: `steel.painted`, tint: [196, 196, 190], wear: 0.3 },
                split: 3,
                glass: { room: `home`, blinds: 0.35, lit: 0.5 },
              }));
            let y = e.use({ surface: `panel.metal`, tint: [232, 230, 222], wear: 0.35 });
            for (let e of _)
              t === 0
                ? y.box((e.x0 + e.x1) / 2, e.y0 - 0.06, 0.02, e.x1 - e.x0 + 0.1, 1.02, 0.07)
                : y.face([
                    [e.x0, e.y0, 0.02],
                    [e.x1, e.y0, 0.02],
                    [e.x1, e.y0 + 0.96, 0.02],
                    [e.x0, e.y0 + 0.96, 0.02],
                  ]);
            for (let t = 0; t < p && !f; t++)
              e.use({ surface: `brick.glazed`, tint: o[(s + t) % o.length], wear: 0.3 }).box(
                m * t + m * (v ? 0.47 : 0.52),
                4.319999999999999,
                0.03,
                v ? 0.9 : 1.15,
                i - r - 0.02,
                0.06,
                [`back`],
              );
            s++;
            let [b, x] = h(c.ring, u, 2.6),
              S = (x - b) / p;
            (e
              .at(0, 0, -2.6)
              .use({ surface: `brick.glazed`, tint: [92, 96, 98] })
              .wall(
                b,
                x,
                -1,
                r,
                Array.from({ length: p }, (e, t) => ({
                  x: b + S * t + 0.9,
                  y: 0.3,
                  w: S - 1.8,
                  h: 3.1,
                  fill: t % 3 == 1 ? `doors` : `fixed`,
                  sill: !1,
                  frame: Mn,
                  glass: { room: `lobby`, lit: 0.9 },
                })),
              ),
              e.use({ surface: `concrete`, tint: [244, 238, 226] }).face([
                [b, r, -2.6],
                [x, r, -2.6],
                [n, r, 0],
                [0, r, 0],
              ]));
            for (let t = 0; t <= p * 2; t++) {
              let r = Math.max(0.42, Math.min(n - 0.42, (m * t) / 2));
              e.use({ surface: `concrete`, tint: [250, 246, 236] }).box(
                r,
                -1,
                -0.45,
                0.7,
                5.3,
                0.9,
                [`top`, `bottom`],
              );
            }
          });
      }),
        e.use(`roof.gravel`).face(c.ring.map(([e, t]) => [e, i - 0.5, t])));
      let u = Math.max(...c.ring.map((e) => e[0])),
        d = Math.min(...c.ring.map((e) => e[0])),
        p = c.ring.map((e) => e[1]),
        m = (Math.min(...p) + Math.max(...p)) / 2,
        g = e.use({ surface: `stucco`, tint: [236, 232, 222], wear: 0.4 });
      for (let e of [0.28, 0.72]) {
        let n = g.at(d + (u - d) * e, i - 0.5, m);
        if (
          (n.box(0, 0, 0, 9, 3.4, 5.4, [`bottom`]),
          n.at(0, 3.4, 0).roof(`barrel`, 17, 8.6, 0.5, 2.6, {}),
          t === 0)
        )
          for (let e of [-7.6, 7.6])
            for (let t of [-3.6, 3.6]) n.box(e, 0, t, 0.4, 4, 0.4, [`top`, `bottom`]);
        n.box(0, 3.4, 0, 17, 0.5, 8.6);
      }
      b(e, c.ring);
    },
  };
}
var jn, Mn, Nn, Pn, Fn, In, Ln, Rn;
function zn() {
  return (zn = t(() => {
    ((jn = { surface: `concrete`, tint: [255, 246, 226], wear: 0.45 }),
      (Mn = { surface: `steel.painted`, tint: [48, 46, 44], wear: 0.2 }),
      (Nn = [
        kn(
          `wsq-tower-3`,
          `The south-west tower`,
          1354549919,
          [
            [118.37, -434.15],
            [119.36, -435.72],
            [99.43, -448.28],
            [95.37, -441.88],
            [94.04, -442.72],
            [87.82, -432.94],
            [94.28, -428.86],
            [93.39, -427.45],
            [113.18, -414.97],
            [117.08, -421.09],
            [118.43, -420.24],
            [124.72, -430.14],
          ],
          [2, 5, 8, 11],
        ),
        kn(
          `wsq-tower-1`,
          `The east tower`,
          3035670092,
          [
            [210.75, -413.44],
            [204.15, -417.61],
            [205.16, -419.19],
            [195.31, -425.44],
            [191.19, -419],
            [189.88, -419.84],
            [176.94, -399.59],
            [183.17, -395.65],
            [182.31, -394.32],
            [192.35, -387.95],
            [196.37, -394.23],
            [197.87, -393.27],
          ],
          [0, 3, 6, 9],
        ),
        kn(
          `wsq-tower-2`,
          `The south tower`,
          2817780944,
          [
            [151.77, -382.68],
            [152.83, -384.34],
            [132.61, -397.18],
            [128.44, -390.67],
            [127.14, -391.5],
            [120.7, -381.41],
            [127.14, -377.33],
            [126.25, -375.93],
            [146, -363.39],
            [150.1, -369.8],
            [151.84, -368.7],
            [158.18, -378.61],
          ],
          [2, 5, 8, 11],
        ),
      ]),
      (Pn = [226, 224, 214]),
      (Fn = [46, 92, 148]),
      (In = [222, 176, 62]),
      (Ln = [186, 78, 46]),
      (Rn = [
        An(
          `wsq-slab-1`,
          `The north slab, west half`,
          149895038,
          [
            [259.17, -581.01],
            [273.15, -572.2],
            [285.06, -590.97],
            [275.34, -597.1],
            [274.54, -595.85],
            [258.49, -605.97],
            [257.57, -604.51],
            [244.64, -612.65],
            [245.51, -614.03],
            [234.41, -621.03],
            [235.3, -622.43],
            [221.41, -631.18],
            [220.52, -629.77],
            [209.56, -636.68],
            [206.8, -632.31],
            [205.35, -633.23],
            [200.67, -625.85],
            [202.1, -624.93],
            [199.47, -620.79],
            [210.31, -613.97],
            [209.33, -612.41],
            [223.64, -603.4],
            [224.63, -604.95],
            [260.16, -582.56],
          ],
          48,
          1,
          [Fn, In, Ln],
        ),
        An(
          `wsq-slab-2`,
          `The north slab, east half`,
          1120955099,
          [
            [287.31, -563.21],
            [288.3, -564.77],
            [306.41, -553.19],
            [323.8, -542.37],
            [322.86, -540.88],
            [336.86, -532.04],
            [337.8, -533.52],
            [348.7, -526.64],
            [351.36, -530.87],
            [352.77, -529.99],
            [357.67, -537.75],
            [356.26, -538.63],
            [358.8, -542.66],
            [347.95, -549.51],
            [348.78, -550.81],
            [334.54, -559.81],
            [333.72, -558.49],
            [323, -565.26],
            [322.07, -563.8],
            [309.02, -572.03],
            [309.89, -573.42],
            [293.82, -583.56],
            [294.66, -584.89],
            [285.06, -590.97],
            [273.15, -572.2],
          ],
          47.4,
          23,
          [Ln, Fn, In],
        ),
        An(
          `wsq-slab-3`,
          `The south slab, west half`,
          2037950554,
          [
            [212.44, -507.31],
            [211.56, -505.91],
            [176.2, -528.25],
            [177.19, -529.83],
            [163.12, -538.71],
            [162.13, -537.13],
            [151.06, -544.12],
            [148.31, -539.75],
            [146.88, -540.67],
            [142.06, -533.03],
            [143.49, -532.13],
            [140.75, -527.78],
            [152.09, -520.62],
            [151.08, -519.02],
            [164.44, -510.6],
            [165.44, -512.19],
            [176.77, -505.04],
            [177.51, -506.2],
            [190.55, -497.97],
            [189.77, -496.74],
            [206.04, -486.47],
            [205.15, -485.05],
            [213.14, -480],
            [225.28, -499.22],
          ],
          48,
          22,
          [In, Fn, Ln],
        ),
        An(
          `wsq-slab-4`,
          `The south slab, east half`,
          680470919,
          [
            [276.42, -467.31],
            [275.37, -465.64],
            [258.3, -476.23],
            [239.82, -488.09],
            [240.69, -489.48],
            [225.28, -499.22],
            [213.14, -480],
            [223.85, -473.24],
            [224.75, -474.66],
            [241.1, -464.34],
            [242.03, -465.82],
            [255.22, -457.49],
            [254.32, -456.07],
            [265.29, -449.14],
            [264.43, -447.78],
            [277.95, -439.24],
            [278.81, -440.6],
            [290.02, -433.53],
            [292.91, -438.1],
            [294.46, -437.12],
            [299.11, -444.5],
            [297.53, -445.49],
            [300.35, -449.96],
            [289.57, -456.77],
            [290.58, -458.37],
          ],
          47.8,
          5,
          [Fn, Ln, In],
        ),
      ]));
  }))();
}
var Bn = e({ place: () => Vn }),
  Vn;
function Hn() {
  return (Hn = t(() => {
    (o(),
      Ae(),
      nt(),
      ft(),
      mt(),
      bt(),
      kt(),
      g(),
      Mt(),
      Rt(),
      cn(),
      d(),
      Tn(),
      On(),
      Ie(),
      zn(),
      (Vn = {
        id: `washington-square`,
        name: `Washington Square`,
        outline: a[`washington-square`],
        buildings: {
          ...jt,
          1748795373: { ...jt[1748795373], tint: [146, 106, 108] },
          2103306457: { ...jt[2103306457], surface: `brick.buff`, tint: [158, 132, 106] },
          4284729554: { ...jt[4284729554], surface: `brick.face`, tint: [122, 84, 70] },
          3733835283: { ...jt[3733835283], surface: `brick.face`, tint: [156, 96, 76] },
          3141864898: { ...jt[3141864898], surface: `brick.face`, tint: [142, 98, 80] },
          4171631845: { ...jt[4171631845], surface: `brick.buff`, tint: [164, 124, 98] },
          421027219: { ...jt[421027219], tint: [146, 92, 72] },
        },
        fronts: Ot,
        landmarks: [ke, ..._, sn, ...tt, ...dt, ...x, ...Nn, ...Rn, ...wn, ...Lt, ...Fe, ...yt],
        things: Dn,
        without: C,
        eggs: pt,
        stays: v,
        spots: [
          {
            id: `fountain`,
            x: 217.5,
            z: -814.5,
            yaw: 34,
            pitch: 6,
            what: `The fountain with the arch behind it and Fifth Avenue through the arch`,
          },
          {
            id: `through`,
            x: 221.4,
            z: -808,
            yaw: 26.6,
            pitch: 6,
            fov: 22,
            what: `Through the arch from behind the fountain, with the tall towers of the avenue in the opening`,
          },
          {
            id: `start`,
            x: 152,
            z: -975.5,
            yaw: 121,
            pitch: 4,
            what: `From the dock at MacDougal Street along the north side, the Row on the left, the park on the right`,
            start: !0,
          },
          {
            id: `south-dock`,
            x: 97,
            z: -829.2,
            yaw: 122,
            pitch: 6,
            what: `From the dock at Sullivan Street along the south side to the campanile and the red library`,
            start: !0,
          },
          {
            id: `row`,
            x: 303,
            z: -888,
            yaw: 62,
            pitch: 5,
            what: `The Row with its marble porches, east of the avenue`,
          },
          {
            id: `avenue`,
            x: 283.5,
            z: -931,
            yaw: 212,
            pitch: 7,
            what: `Down the end of Fifth Avenue to the two Washingtons on the arch`,
          },
          {
            id: `tower`,
            x: 203,
            z: -764.5,
            yaw: 288,
            pitch: 17,
            what: `The church and its campanile from the south side of the square`,
          },
          {
            id: `library`,
            x: 226,
            z: -752,
            yaw: 158,
            pitch: 14,
            what: `The red library from the corner of LaGuardia Place`,
          },
          {
            id: `macdougal`,
            x: -20,
            z: -748,
            yaw: 33,
            pitch: 3,
            what: `MacDougal Street from the Lane: caf\u00e9s, cellars and late counters`,
          },
          {
            id: `bleecker`,
            x: 70,
            z: -553.5,
            yaw: 302,
            pitch: 4,
            what: `Bleecker Street west from Thompson Street, clubs on the right, the old lodging house on the left`,
          },
          {
            id: `brook`,
            x: -73,
            z: -763.5,
            yaw: 216,
            pitch: 3,
            what: `The bend of Minetta Street`,
          },
          {
            id: `slabs`,
            x: 122,
            z: -560,
            yaw: 75,
            pitch: 16,
            what: `The coloured slabs from LaGuardia Place`,
          },
          {
            id: `towers`,
            x: 50,
            z: -416,
            yaw: 96,
            pitch: 24,
            fov: 72,
            what: `The three concrete towers`,
          },
          { id: `chess`, x: 89, z: -860.5, yaw: 46, pitch: -7, what: `The chess corner` },
          {
            id: `air`,
            x: 150,
            z: -700,
            yaw: 24,
            pitch: -22,
            eye: 95,
            what: `The whole square from over 3rd Street`,
          },
        ],
        mood: {
          crowd: 1.6,
          traffic: 0.65,
          trees: 1.3,
          trash: 1.1,
          awnings: 1.3,
          neon: 1.4,
          graffiti: 1.2,
          steam: 1.1,
          vendors: 1.3,
          sounds: { square: 0.8, people: 0.7, sparrows: 0.6, tables: 0.4 },
        },
      }));
  }))();
}
export { Bn as n, Hn as t };
