import { t as e } from "./rolldown-runtime-7wO0g93q.js";
import { v as t, y as n } from "./places-DOSoHGu0.js";
import { R as r, V as i, k as a, n as o } from "./places-DvkThrSN.js";
function s(e, t, n, r, i, a = 0, o = !0) {
  let s = n,
    u = (t - a * 2) / i;
  for (let n of r) {
    let r = n.rows ?? 1,
      f = s + n.h * r,
      p = n.finish ? e.use(n.finish) : e,
      m = [],
      h = n.hole;
    if (h)
      for (let e = 0; e < r; e++)
        for (let t = 0; t < i; t++) {
          let r = h.n ?? 1,
            i = h.gap ?? h.w + 0.35;
          for (let o = 0; o < r; o++)
            m.push({
              ...h,
              x: a + (t + 0.5) * u + (o - (r - 1) / 2) * i - h.w / 2,
              y: s + e * n.h + h.up,
            });
        }
    if (n.fill && h && e.lod < 2)
      for (let e = 0; e < i; e++)
        n.fill(p, m[e], e, t) && (m[e] = { ...m[e], fill: `none`, depth: 0.7 });
    let v =
        e.lod === 2 || !h || h.head === `arch`
          ? r
          : n.plain
            ? 0
            : Math.min(r, Math.max(0, Math.ceil((g - s) / n.h))),
      y = s + v * n.h,
      b = m.length / r;
    if ((v && p.wall(0, t, s, y, m.slice(0, v * b)), v < r)) {
      let i = e.lod ? 0 : Math.min(r - v, Math.max(0, Math.ceil((_ - y) / n.h))),
        a = y + i * n.h;
      (i && l(p, t, y, a, i, m.slice(v * b, (v + i) * b)),
        v + i < r && c(p, t, a, f, r - v - i, m.slice((v + i) * b)));
    }
    if (e.lod < 2 && n.piers)
      for (let e = 0; e <= i; e++) {
        let r = Math.min(t - n.piers[0] / 2, Math.max(n.piers[0] / 2, a + e * u));
        p.box(r, s, n.piers[1] / 2, n.piers[0], f - s, n.piers[1], [`back`, `bottom`]);
      }
    (e.lod === 0 && n.courses && d(p, t, s, f, m, n.courses),
      n.over &&
        o &&
        p.cornice(
          [
            [0, 0],
            [t, 0],
          ],
          f - n.over[1],
          n.over[0],
          n.over[1],
        ),
      (s = f));
  }
  return s;
}
function c(e, t, n, r, a, o) {
  e.wall(0, t, n, r, []);
  let s = e.pen(`glass`, { shadow: `none` });
  for (let t of o) {
    let n = t.glass?.tint ?? [255, 255, 255],
      r = t.x + t.w,
      a = t.y + t.h;
    (s.tint(n[0], n[1], n[2]),
      i(s, t.glass, e.random()),
      s.quad(
        s.vertex(t.x, t.y, 0.04, 0, 0, 1, 0, 0),
        s.vertex(r, t.y, 0.04, 0, 0, 1, t.w, 0),
        s.vertex(r, a, 0.04, 0, 0, 1, t.w, t.h),
        s.vertex(t.x, a, 0.04, 0, 0, 1, 0, t.h),
      ));
  }
}
function l(e, t, n, r, a, o) {
  let s = e.pen(`solid`),
    c = e.pen(`glass`, { shadow: `none` }),
    l = (r - n) / a,
    u = o.length / a,
    d = (e, t, n, r, i) =>
      s.quad(
        s.vertex(e, n, i, 0, 0, 1, e, n),
        s.vertex(t, n, i, 0, 0, 1, t, n),
        s.vertex(t, r, i, 0, 0, 1, t, r),
        s.vertex(e, r, i, 0, 0, 1, e, r),
      );
  for (let r = 0; r < a; r++) {
    let a = o.slice(r * u, (r + 1) * u),
      f = a[0].y,
      p = f + a[0].h,
      m = n + r * l;
    (d(0, t, m, f, 0), d(0, t, p, m + l, 0));
    let h = 0;
    for (let e of a) (d(h, e.x, f, p, 0), (h = e.x + e.w));
    d(h, t, f, p, 0);
    for (let t of a) {
      let n = t.x,
        r = t.x + t.w,
        a = -(t.depth ?? 0.25),
        o = f + t.h / 2;
      (s.shade(0.72),
        s.quad(
          s.vertex(n, f, 0, 1, 0, 0, 0, f),
          s.vertex(n, f, a, 1, 0, 0, a, f),
          s.vertex(n, p, a, 1, 0, 0, a, p),
          s.vertex(n, p, 0, 1, 0, 0, 0, p),
        ),
        s.quad(
          s.vertex(r, f, a, -1, 0, 0, a, f),
          s.vertex(r, f, 0, -1, 0, 0, 0, f),
          s.vertex(r, p, 0, -1, 0, 0, 0, p),
          s.vertex(r, p, a, -1, 0, 0, a, p),
        ),
        s
          .shade(0.5)
          .quad(
            s.vertex(n, p, a, 0, -1, 0, n, a),
            s.vertex(r, p, a, 0, -1, 0, r, a),
            s.vertex(r, p, 0, 0, -1, 0, r, 0),
            s.vertex(n, p, 0, 0, -1, 0, n, 0),
          ),
        s
          .shade(1)
          .quad(
            s.vertex(n - 0.06, f, 0.07, 0, 1, 0, n, 0.07),
            s.vertex(r + 0.06, f, 0.07, 0, 1, 0, r, 0.07),
            s.vertex(r + 0.06, f + 0.03, a, 0, 1, 0, r, a),
            s.vertex(n - 0.06, f + 0.03, a, 0, 1, 0, n, a),
          ),
        s.shade(0.9),
        d(n - 0.06, r + 0.06, f - 0.12, f, 0.07),
        s.shade(1));
      let l = t.glass?.tint ?? [255, 255, 255];
      (c.tint(l[0], l[1], l[2]),
        i(c, t.glass, e.random()),
        c.quad(
          c.vertex(n, f, a, 0, 0, 1, 0, 0),
          c.vertex(r, f, a, 0, 0, 1, t.w, 0),
          c.vertex(r, p, a, 0, 0, 1, t.w, t.h),
          c.vertex(n, p, a, 0, 0, 1, 0, t.h),
        ));
      let u = t.frame ?? {},
        h = e.use(u).pen(`solid`, { shadow: `none` }),
        g = (e, t, n, r) =>
          h.quad(
            h.vertex(e, n, a + 0.03, 0, 0, 1, e, n),
            h.vertex(t, n, a + 0.03, 0, 0, 1, t, n),
            h.vertex(t, r, a + 0.03, 0, 0, 1, t, r),
            h.vertex(e, r, a + 0.03, 0, 0, 1, e, r),
          );
      m < 60 && (g(n, r, o - 0.04, o + 0.04), g(n, n + 0.07, f, p), g(r - 0.07, r, f, p));
    }
  }
}
function u(e, n, r, i, a = y) {
  let o = r;
  for (let r of i)
    ((o += r.h * (r.rows ?? 1)),
      r.over &&
        (r.finish ? e.use(r.finish) : e).cornice(
          [...n, n[0]],
          o - r.over[1],
          o > a ? `simple` : r.over[0],
          r.over[1],
        ),
      r.over &&
        o > a &&
        r.over[0] !== `simple` &&
        e.lod === 0 &&
        t(r.finish ? e.use(r.finish) : e, n, (e, t) => {
          let n = r.over[1],
            i = Math.round(t / (o > 30 ? 2.6 : 1.5));
          for (let r = 0; r < i; r++)
            e.box(((r + 0.5) * t) / i, o - n * 0.62, n * 0.27, 0.34, n * 0.26, n * 0.34, [
              `back`,
              `top`,
            ]);
        }));
  return o;
}
function d(e, t, n, r, i, a) {
  let o = Math.round((r - n) / a),
    s = (r - n) / o;
  for (let r = 0; r < o; r++) {
    let a = n + r * s + 0.02,
      o = a + s - 0.04,
      c = 0,
      l = e.pen(`solid`, { shadow: `none` }),
      u = (t, n) => {
        n - t < 0.06 ||
          (a < b
            ? e.box((t + n) / 2, a, 0.025, n - t, o - a, 0.05, [`back`])
            : l
                .shade(0.42)
                .quad(
                  l.vertex(t, o, 0.006, 0, 0, 1, t, o),
                  l.vertex(n, o, 0.006, 0, 0, 1, n, o),
                  l.vertex(n, o + 0.04, 0.006, 0, 0, 1, n, o + 0.04),
                  l.vertex(t, o + 0.04, 0.006, 0, 0, 1, t, o + 0.04),
                ));
      };
    for (let e of i.filter((e) => e.y < o - 0.02 && e.y + e.h > a + 0.02).sort((e, t) => e.x - t.x))
      (u(c, e.x - 0.02), (c = Math.max(c, e.x + e.w + 0.02)));
    u(c, t);
  }
}
function f(e, n, r, i) {
  (t(e, n, (t, n) => {
    (t.wall(0, n, r, i, []), e.lod === 0 && n > 2 && d(t, n, r, i, [], 0.62));
  }),
    e.lod < 2 &&
      e.sweep([...n, n[0]], i - 0.22, [
        [0.05, 0],
        [0.12, 0.04],
        [0.12, 0.18],
        [0, 0.22],
      ]));
}
function p(e, t) {
  if (e.lod > 1) return;
  let n = e.where(0, 0, 0),
    r = e.where(0, 0, 1),
    i = Math.atan2(r[0] - n[0], -(r[2] - n[2])),
    a = [];
  for (let n of t) a.push(...e.where(n[0], n[1], n[2]), i);
  e.sheet.keep({ windows: a });
}
function m(e, t, n, r = { surface: `roof.gravel` }) {
  e.use(r).prism(t, n - 0.01, n, { top: r });
}
function h(e, t, n = 30) {
  e.stop([...t, t[0]], n);
}
var g, _, v, y, b;
function x() {
  return (x = e(() => {
    (n(),
      r(),
      (g = 13),
      (_ = 52),
      (v = (e, t, n) => n.map((n) => [n[0] - e, n[1] - t])),
      (y = 12),
      (b = 4.2));
  }))();
}
function S(e, t, n, r, i = 0, a = 1) {
  let o = Math.cos(i),
    s = Math.sin(i),
    c = (e) => [t + (e[0] * o - e[2] * s) * a, n + e[1] * a, r + (e[0] * s + e[2] * o) * a];
  return e.map((e) => ({
    ...e,
    a: c(e.a),
    b: e.b && c(e.b),
    ra: e.ra && e.ra * a,
    rb: e.rb && e.rb * a,
    r: e.r && [e.r[0] * a, e.r[1] * a, e.r[2] * a],
    yaw: (e.yaw ?? 0) + i,
    melt: (e.melt ?? 0.06) * a,
    folds: e.folds && [e.folds[0] * a, e.folds[1]],
  }));
}
function C(e) {
  let [t, n, r] = e.a,
    i;
  if (e.b) {
    let a = e.b[0] - t,
      o = e.b[1] - n,
      s = e.b[2] - r,
      c = 1 / (a * a + o * o + s * s || 1),
      l = e.ra ?? 0.1,
      u = (e.rb ?? l) - l;
    i = (e, i, d) => {
      let f = e - t,
        p = i - n,
        m = d - r,
        h = Math.min(1, Math.max(0, (f * a + p * o + m * s) * c));
      return Math.hypot(f - a * h, p - o * h, m - s * h) - l - u * h;
    };
  } else {
    let [a, o, s] = e.r ?? [0.1, 0.1, 0.1],
      c = Math.cos(e.yaw ?? 0),
      l = Math.sin(e.yaw ?? 0),
      u = Math.cos(e.tip ?? 0),
      d = Math.sin(e.tip ?? 0),
      f = Math.min(a, o, s);
    i = (e, i, p) => {
      let m = e - t,
        h = i - n,
        g = p - r,
        _ = m * c + g * l,
        v = -m * l + g * c,
        y = h * u + v * d,
        b = -h * d + v * u,
        x = Math.hypot(_ / a, y / o, b / s),
        S = Math.hypot(_ / (a * a), y / (o * o), b / (s * s));
      return S < 1e-6 ? -f : (x * (x - 1)) / S;
    };
  }
  if (!e.folds) return i;
  let [a, o] = e.folds,
    s = i;
  return (e, n, i) =>
    s(e, n, i) + a * Math.sin(Math.atan2(e - t, i - r) * o + n * 2.1 + Math.sin(n * 3.7) * 0.8);
}
function w(e, t, n) {
  let r = n * (e.lod === 0 ? 1 : e.lod === 1 ? 2.6 : 6),
    i = 1 / 0,
    a = 1 / 0,
    o = 1 / 0,
    s = -1 / 0,
    c = -1 / 0,
    l = -1 / 0,
    u = t.map((e) => {
      let t = (e.melt ?? 0.06) + r * 2 + (e.folds?.[0] ?? 0),
        n = e.b ? Math.max(e.ra ?? 0.1, e.rb ?? e.ra ?? 0.1) : Math.max(...(e.r ?? [0.1])),
        u = e.b ?? e.a,
        d = [
          Math.min(e.a[0], u[0]) - n - t,
          Math.min(e.a[1], u[1]) - n - t,
          Math.min(e.a[2], u[2]) - n - t,
          Math.max(e.a[0], u[0]) + n + t,
          Math.max(e.a[1], u[1]) + n + t,
          Math.max(e.a[2], u[2]) + n + t,
        ];
      return (
        e.cut ||
          ((i = Math.min(i, d[0])),
          (a = Math.min(a, d[1])),
          (o = Math.min(o, d[2])),
          (s = Math.max(s, d[3])),
          (c = Math.max(c, d[4])),
          (l = Math.max(l, d[5]))),
        d
      );
    }),
    d = Math.ceil((s - i) / r) + 1,
    f = Math.ceil((c - a) / r) + 1,
    p = Math.ceil((l - o) / r) + 1,
    m = new Float32Array(d * f * p).fill(r * 3),
    h = (e, t, n) => e + d * (t + f * n);
  t.forEach((e, t) => {
    let n = u[t],
      s = C(e),
      c = Math.max(1e-4, e.melt ?? 0.06),
      l = (e, t) => Math.max(0, Math.floor((e - t) / r)),
      g = (e, t, n) => Math.min(n - 1, Math.ceil((e - t) / r));
    for (let t = l(n[2], o); t <= g(n[5], o, p); t++)
      for (let u = l(n[1], a); u <= g(n[4], a, f); u++)
        for (let f = l(n[0], i); f <= g(n[3], i, d); f++) {
          let n = h(f, u, t),
            l = m[n],
            d = s(i + f * r, a + u * r, o + t * r);
          if (e.cut) {
            d = -d;
            let e = Math.max(0, c - Math.abs(l - d)) / c;
            m[n] = Math.max(l, d) + e * e * c * 0.25;
          } else {
            let e = Math.max(0, c - Math.abs(l - d)) / c;
            m[n] = Math.min(l, d) - e * e * c * 0.25;
          }
        }
  });
  let g = e.pen(`solid`, { shadow: `all` }),
    _ = new Int32Array(d * f * p).fill(-1),
    v = (e, t, n) => {
      let r = (e, t) => [Math.max(0, e - 1), Math.min(t - 1, e + 1)],
        [i, a] = r(e, d),
        [o, s] = r(t, f),
        [c, l] = r(n, p);
      return [
        m[h(a, t, n)] - m[h(i, t, n)],
        m[h(e, s, n)] - m[h(e, o, n)],
        m[h(e, t, l)] - m[h(e, t, c)],
      ];
    };
  for (let e = 0; e + 1 < p; e++)
    for (let t = 0; t + 1 < f; t++)
      for (let n = 0; n + 1 < d; n++) {
        let s = 0,
          c = 0,
          l = 0,
          u = 0,
          d = 0,
          f = 0,
          p = 0,
          y = (r) => m[h(n + (r & 1), t + ((r >> 1) & 1), e + (r >> 2))],
          b = y(0) < 0,
          x = !0;
        for (let e = 1; e < 8 && x; e++) x = y(e) < 0 === b;
        if (x) continue;
        for (let e = 0; e < 8; e++)
          for (let t of [1, 2, 4]) {
            if (e & t) continue;
            let n = y(e),
              r = y(e | t);
            if (n < 0 == r < 0) continue;
            let i = n / (n - r);
            ((c += (e & 1) + (t === 1 ? i : 0)),
              (l += ((e >> 1) & 1) + (t === 2 ? i : 0)),
              (u += (e >> 2) + (t === 4 ? i : 0)),
              s++);
          }
        ((c /= s), (l /= s), (u /= s));
        for (let r = 0; r < 8; r++) {
          let i = v(n + (r & 1), t + ((r >> 1) & 1), e + (r >> 2)),
            a = (r & 1 ? c : 1 - c) * (r & 2 ? l : 1 - l) * (r & 4 ? u : 1 - u);
          ((d += i[0] * a), (f += i[1] * a), (p += i[2] * a));
        }
        let S = Math.hypot(d, f, p) || 1,
          C = i + (n + c) * r,
          w = a + (t + l) * r,
          T = o + (e + u) * r;
        (g.shade(f / S < -0.3 ? 0.72 : 1),
          (_[h(n, t, e)] = g.vertex(C, w, T, d / S, f / S, p / S, C * 0.8 + T * 0.6, w)));
      }
  g.shade(1);
  let y = (e, t, n, r, i) => {
    let a = [_[e], _[t], _[n], _[r]];
    a.some((e) => e < 0) || (i ? g.quad(a[3], a[2], a[1], a[0]) : g.quad(a[0], a[1], a[2], a[3]));
  };
  for (let e = 1; e + 1 < p; e++)
    for (let t = 1; t + 1 < f; t++)
      for (let n = 1; n + 1 < d; n++) {
        let r = m[h(n, t, e)] < 0;
        (r !== m[h(n + 1, t, e)] < 0 &&
          y(h(n, t - 1, e - 1), h(n, t, e - 1), h(n, t, e), h(n, t - 1, e), !r),
          r !== m[h(n, t + 1, e)] < 0 &&
            y(h(n - 1, t, e - 1), h(n - 1, t, e), h(n, t, e), h(n, t, e - 1), !r),
          r !== m[h(n, t, e + 1)] < 0 &&
            y(h(n - 1, t - 1, e), h(n, t - 1, e), h(n, t, e), h(n - 1, t, e), !r));
      }
}
function T(e = `side`, t = 11) {
  let [n, r] = {
    side: [
      [-0.17, 0.62, 0.03],
      [-0.16, 0.47, 0.08],
    ],
    out: [
      [-0.19, 0.64, 0.08],
      [-0.21, 0.6, 0.24],
    ],
    up: [
      [-0.2, 0.74, 0.08],
      [-0.24, 0.93, 0.12],
    ],
    chest: [
      [-0.17, 0.62, 0.07],
      [-0.03, 0.7, 0.14],
    ],
  }[e];
  return [
    { a: [0, 0.06, 0], b: [0, 0.52, 0], ra: 0.15, rb: 0.105, melt: 0.03, folds: [0.012, t] },
    D([0, 0.5, 0], [0, 0.74, -0.01], 0.1, 0.115, 0.05),
    D([-0.1, 0.79, 0], [0.1, 0.79, 0], 0.052, 0.052, 0.05),
    D([0, 0.8, 0], [0, 0.87, 0.01], 0.036, 0.034, 0.02),
    O([0, 0.925, 0.012], [0.052, 0.068, 0.06], 0.012),
    O([0, 0.945, -0.012], [0.06, 0.058, 0.062], 0.01),
    D([-0.13, 0.785, 0], n, 0.044, 0.037, 0.02),
    D(n, r, 0.036, 0.026, 0.015),
    D([0.13, 0.785, 0], [0.175, 0.63, 0.03], 0.044, 0.037, 0.02),
    D([0.175, 0.63, 0.03], [0.11, 0.55, 0.14], 0.036, 0.026, 0.015),
    {
      a: [0.09, 0.78, -0.07],
      b: [0.1, 0.1, -0.1],
      ra: 0.07,
      rb: 0.09,
      melt: 0.05,
      folds: [0.01, 9],
    },
  ];
}
function E(e = `bound`, t = 0) {
  let n = t * 0.14,
    r = -Math.abs(t) * 0.03,
    i = [
      D([0, 0, 0], [0, 0.14, 0.02 + n * 0.4], 0.07, 0.06, 0.03),
      O([0, 0.28 + r, 0.04 + n], [0.095, 0.13, 0.115], 0.02),
      O([0, 0.2 + r, 0.095 + n], [0.055, 0.045, 0.045], 0.03),
      D([0, 0.32 + r, 0.15 + n], [0, 0.255 + r, 0.178 + n], 0.013, 0.02, 0.015),
      D([-0.055, 0.322 + r, 0.137 + n], [0.055, 0.322 + r, 0.137 + n], 0.014, 0.014, 0.015),
      O([0, 0.215 + r, 0.15 + n], [0.028, 0.011, 0.012], 0.01),
    ];
  return e === `short`
    ? [...i, O([0, 0.32 + r, 0.01 + n], [0.108, 0.115, 0.12], 0.02)]
    : e === `cloth`
      ? [
          ...i,
          O([0, 0.33 + r, 0 + n], [0.125, 0.125, 0.135], 0.02),
          ...k((e) => D([e * 0.1, 0.3 + r, 0.02 + n], [e * 0.13, 0.02, 0.03], 0.045, 0.06, 0.03)),
          D([0, 0.28, -0.07 + n], [0, -0.12, -0.1], 0.1, 0.12, 0.04),
        ]
      : [
          ...i,
          O([0, 0.33 + r, -0.005 + n], [0.118, 0.115, 0.13], 0.02),
          O([0, 0.3 + r, -0.15 + n], [0.07, 0.07, 0.07], 0.03),
          ...k((e) =>
            D([e * 0.07, 0.385 + r, 0.08 + n], [e * 0.11, 0.27 + r, 0 + n], 0.022, 0.03, 0.015),
          ),
        ];
}
var D, O, k;
function A() {
  return (A = e(() => {
    ((D = (e, t, n, r = n, i = 0.06) => ({ a: e, b: t, ra: n, rb: r, melt: i })),
      (O = (e, t, n = 0.08, r = 0, i = 0) => ({ a: e, r: t, melt: n, yaw: r, tip: i })),
      (k = (e) => [e(-1), e(1)]));
  }))();
}
function j(e, t, n = !1) {
  let r = e.use({ surface: `paint.gloss`, tint: t, wear: 0.1, gloss: 0.2 }),
    i = e.use({ surface: `steel.painted`, tint: [60, 62, 64], wear: 0.3 });
  (w(
    r,
    [
      O([0, 1.75, 0.2], [0.86, 0.92, 1.75], 0.1),
      O([0, 2.35, -0.7], [0.5, 0.5, 1.2], 0.3),
      D([0, 2.2, -1.2], [0, 2.35, -6.2], 0.42, 0.14, 0.3),
      O([0, 2.95, -6.3], [0.07, 0.95, 0.42], 0.1, 0, -0.35),
      O([0, 2.35, -5.6], [1, 0.06, 0.26], 0.06),
    ],
    e.lod ? 0.1 : 0.13,
  ),
    w(
      e.use({ surface: `glass.dark`, gloss: 0.4 }),
      [
        O([0, 1.85, 0.42], [0.875, 0.75, 1.6], 0.02),
        { ...O([0, 0.9, 0.3], [2, 0.62, 3], 0.05), cut: !0 },
        { ...O([0, 2, -2.4], [2, 2, 1.9], 0.05), cut: !0 },
      ],
      e.lod ? 0.1 : 0.13,
    ));
  for (let e of [-1, 1]) {
    i.tube(
      [
        [e * 1.02, 0.2, 1.9],
        [e * 1.02, 0.08, 1.6],
        [e * 1.02, 0.08, -1.5],
      ],
      0.055,
      7,
    );
    for (let t of [-0.8, 1])
      i.tube(
        [
          [e * 0.5, 1, t],
          [e * 1.02, 0.1, t],
        ],
        0.045,
        6,
      );
  }
  if (
    (i.tube(
      [
        [0, 2.7, -0.5],
        [0, 3.35, -0.5],
      ],
      0.08,
      8,
    ),
    i.lathe(
      0,
      3.28,
      -0.5,
      [
        [0, 0],
        [0.22, 0.02],
        [0.2, 0.14],
        [0, 0.18],
      ],
      12,
    ),
    !n)
  )
    for (let e = 0; e < 3; e++)
      i.at(0, 3.36, -0.5, (e * Math.PI * 2) / 3 + 0.3).box(0, 0, 2.7, 0.24, 0.03, 5.2);
  i.at(0.16, 2.75, -6.35, Math.PI / 2).box(0, -0.85, 0, 0.12, 1.7, 0.03);
}
function M(e) {
  let n = e.use({ surface: `panel.metal`, tint: [214, 218, 220], wear: 0.3 }),
    r = { surface: `panel.metal`, tint: [48, 84, 128], wear: 0.25 };
  if (
    (t(n, I, (e, t) => {
      let n = Math.max(0, Math.round(t / 3.2));
      (e.wall(
        0,
        t,
        -0.5,
        4.2,
        n
          ? e.grid(0, t, 0.3, 4, n, 1, {
              w: 2.5,
              h: 2.6,
              fill: `fixed`,
              panes: [2, 1],
              frame: r,
              glass: { room: `hall`, lit: 0.6 },
              sill: !1,
            })
          : [],
      ),
        e.wall(
          0,
          t,
          4.2,
          8.4,
          n
            ? e.grid(0, t, 5, 7.6, n, 1, {
                w: 2.6,
                h: 1.7,
                fill: `fixed`,
                panes: [2, 1],
                frame: r,
                glass: { room: `office` },
                sill: !1,
              })
            : [],
        ));
    }),
    e.use(r).cornice([...I, I[0]], 3.9, `coping`, 0.4),
    e.use(r).cornice([...I, I[0]], 8, `coping`, 0.5),
    e.use(`roof.silver`).prism(a(I, -0.2), 7.800000000000001, 8.200000000000001),
    e.use({ surface: `glass.dark` }).box(1, 8.200000000000001, 2, 5, 2.4, 5, [`bottom`]),
    e.use(r).box(1, 10.600000000000001, 2, 5.8, 0.3, 5.8),
    h(e, I, 9),
    e.lod === 2)
  )
    return;
  let i = e.use({ surface: `paint.matt`, tint: [226, 224, 214], wear: 0.5 }),
    o = e.use({ surface: `paint.matt`, tint: [222, 176, 44], wear: 0.5 }),
    s = e.lod ? 20 : 44;
  L.forEach(([t, n], r) => {
    let a = (e, r, i) => [t - P + Math.sin(r) * i, 0.03, n - F + Math.cos(r) * i];
    for (let t = 0; t < s; t++) {
      let n = (t / s) * Math.PI * 2,
        r = ((t + 1) / s) * Math.PI * 2;
      o.face([a(e, n, 6.2), a(e, r, 6.2), a(e, r, 5.8), a(e, n, 5.8)]);
    }
    let c = i.at(t - P, 0.034, n - F, R),
      l = (e, t, n, r) =>
        c.face([
          [e, 0, r],
          [n, 0, r],
          [n, 0, t],
          [e, 0, t],
        ]);
    (l(-1.5, -2.2, -0.9, 2.2),
      l(0.9, -2.2, 1.5, 2.2),
      l(-0.9, -0.3, 0.9, 0.3),
      (r === 1 || r === 3) &&
        (j(
          e.at(t - P, 0, n - F, R + (r === 1 ? 0.1 : -0.06)),
          r === 1 ? [196, 30, 34] : [232, 232, 228],
        ),
        e.stop(
          [
            [t - P - 1, n - F],
            [t - P + 1, n - F],
          ],
          2.6,
          1.3,
        )));
  });
}
function N(e) {
  let t = e.at(0, 0, 0, Math.atan2(-14, -12.5)),
    n = t.use({ surface: `glass.block`, tint: [176, 214, 196], wear: 0.15 }),
    r = t.use({ surface: `stone.graniteDark`, wear: 0.2 });
  for (let [e, i] of [
    [-9.4, -5],
    [-2.7, 2.7],
    [5, 9.4],
  ])
    (n.box((e + i) / 2, -0.2, 0, i - e, 3.2, 1.1, [`top`]),
      r.box((e + i) / 2, 0.95, 0, i - e, 0.08, 1.7),
      t.stop(
        [
          [e, 0],
          [i, 0],
        ],
        5,
        0.6,
      ));
  if ((n.box(0, 3, 0, 18.8, 2, 1.1), !e.lod))
    for (let e of [0, Math.PI])
      for (let n = 0; n < 9; n++)
        for (let r = 0; r < 7; r++) {
          let i = 0.8 + ((n * 5 + r * 3) % 5) * 0.16,
            a = -8.8 + n * 2;
          t.at(0, 0, 0, e)
            .use({ surface: `glass.block`, tint: [120, 160, 146] })
            .face([
              [a, 3.25 + r * 0.22, 0.555],
              [a + i, 3.25 + r * 0.22, 0.555],
              [a + i, 3.31 + r * 0.22, 0.555],
              [a, 3.31 + r * 0.22, 0.555],
            ]);
        }
}
var P, F, I, L, R, z, B, V;
function H() {
  return (H = e(() => {
    (o(),
      A(),
      x(),
      (P = -723),
      (F = 2428),
      (I = v(P, F, [
        [-729.9, 2417.6],
        [-735.8, 2417.4],
        [-735.4, 2423.8],
        [-725.3, 2441.2],
        [-720.8, 2442.4],
        [-713.2, 2437.2],
        [-708.5, 2431],
        [-718.3, 2414.1],
        [-725.9, 2415.3],
      ])),
      (L = [
        [-680, 2498],
        [-656, 2468.5],
        [-634, 2456],
        [-612, 2443.5],
        [-699, 2470],
      ]),
      (R = 1.04),
      (z = -775.5),
      (B = 2298.5),
      (V = [
        {
          id: `heliport`,
          name: `The heliport`,
          x: P,
          z: F,
          radius: 130,
          height: 12,
          replaces: [3066785453],
          build: M,
        },
        {
          id: `letter-wall`,
          name: `The wall of letters`,
          x: z,
          z: B,
          radius: 11,
          height: 6,
          replaces: [916323738],
          build: N,
        },
      ]));
  }))();
}
export {
  m as _,
  H as a,
  p as b,
  A as c,
  S as d,
  T as f,
  x as g,
  s as h,
  j as i,
  D as l,
  d as m,
  R as n,
  w as o,
  u as p,
  V as r,
  E as s,
  L as t,
  O as u,
  v,
  h as x,
  f as y,
};
