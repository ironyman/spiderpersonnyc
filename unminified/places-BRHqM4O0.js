import { t as e } from "./rolldown-runtime-7wO0g93q.js";
import { E as t, v as n, y as r } from "./places-DOSoHGu0.js";
import { A as i, F as a } from "./places-DvkThrSN.js";
function o(e, t, n, r, i, a, o = t, s = r) {
  n - t < 0.001 ||
    i - r < 0.001 ||
    e.quad(
      e.vertex(t, r, a, 0, 0, 1, o, s),
      e.vertex(n, r, a, 0, 0, 1, o + n - t, s),
      e.vertex(n, i, a, 0, 0, 1, o + n - t, s + i - r),
      e.vertex(t, i, a, 0, 0, 1, o, s + i - r),
    );
}
function s(e, t, n, r, i, a, o) {
  let s = o ? 1 : -1,
    c = (n, r) => e.vertex(t, n, r, s, 0, 0, -r * s, n);
  o ? e.quad(c(n, a), c(n, i), c(r, i), c(r, a)) : e.quad(c(n, i), c(n, a), c(r, a), c(r, i));
}
function c(e, t, n, r, i, a, o) {
  let s = o ? 1 : -1,
    c = (t, n) => e.vertex(t, r, n, 0, s, 0, t, -n);
  o ? e.quad(c(t, a), c(n, a), c(n, i), c(t, i)) : e.quad(c(t, i), c(n, i), c(n, a), c(t, a));
}
function l(e, t, n, r, i, a) {
  let l = n - t,
    u = i - r;
  if (l < 0.05 || u < 0.05) return;
  let d = a.corner ?? a.pier * 0.9,
    f = l - d * 2 + a.pier,
    p = Math.max(1, Math.round(f / a.bay)),
    m = Math.max(1, Math.round(u / a.floor));
  if (l < d * 2 + 0.9 || u < 1.6) {
    e.face([
      [t, r, 0],
      [n, r, 0],
      [n, i, 0],
      [t, i, 0],
    ]);
    return;
  }
  let h = f / p,
    g = u / m,
    _ = h - a.pier,
    v = Math.min(g * 0.6, a.sill ?? g * 0.42),
    y = a.head ?? Math.min(0.5, v * 0.4);
  if (e.lod === 2) {
    let a = { x: t + d, y: r, w: (l - d * 2) * (_ / h), h: u * (1 - v / g), fill: `fixed` };
    e.wall(t, n, r, i, [a]);
    return;
  }
  let S = a.back ?? 0.12,
    C = a.deep ?? 0.22,
    w = -S - C,
    T = e.lod === 0,
    E = e.pen(`solid`),
    D = (a.spandrel ? e.use(a.spandrel) : e).pen(`solid`),
    O = t + d - a.pier;
  for (let e = 0; e <= p; e++) {
    let c = e === 0 ? t : O + e * h,
      l = e === p ? n : O + e * h + a.pier,
      u = a.strong && e > 0 && e < p && e % a.strong.every === 0 ? a.strong : void 0,
      d = u ? u.out : 0;
    (u && ((c -= u.wide / 2), (l += u.wide / 2)),
      o(E, c, l, r, i, d),
      (T || u) &&
        (E.shade(0.8),
        (e > 0 || d) && s(E, c, r, i, T ? w : 0, d, !1),
        (e < p || d) && s(E, l, r, i, T ? w : 0, d, !0),
        E.shade(1)));
  }
  let k = O + a.pier,
    A = O + p * h,
    j = e.pen(`glass`, { shadow: `none` }),
    M = a.glass ?? {},
    N = M.tint ?? [255, 255, 255];
  j.tint(N[0], N[1], N[2]).shade(1);
  let P = T ? e.use(a.frame ?? b).pen(`solid`, { shadow: `none` }) : void 0,
    F = Math.max(1, Math.round((T ? 4 : 12) / h));
  for (let t = 0; t < m; t++) {
    let n = r + t * g,
      s = n + v,
      l = t === m - 1 ? i - y : n + g;
    o(D, k, A, n, s, -S);
    for (let t = 0; t < p; t += F) {
      let n = k + t * h,
        r = Math.min(A, n + F * h - a.pier),
        i = e.random();
      (j.data(
        i,
        x * (M.room === `home` ? 0 : 1),
        Math.min(1, (M.blinds ?? 0.3) * 2 * ((i * 37.71) % 1)),
        M.lit ?? 0.3,
      ),
        o(j, n, r, s, l, T ? w : -S - 0.03, 0, 0));
    }
    if ((t === m - 1 && o(D, k, A, l, i, -S), !T || !P)) continue;
    (D.shade(0.95), c(D, k, A, s, w, -S, !0), D.shade(0.5), c(D, k, A, l, w, -S, !1), D.shade(1));
    let u = (s + l) / 2;
    (o(P, k, A, u - 0.035, u + 0.035, w + 0.03),
      o(P, k, A, s, s + 0.06, w + 0.03),
      o(P, k, A, l - 0.07, l, w + 0.03));
  }
  if (!P) return;
  let I = a.split ?? 1,
    L = a.post ?? 0.12;
  for (let e = 0; e < p; e++) {
    let t = k + e * h,
      n = t + _;
    (o(P, t, t + 0.06, r, i, w + 0.035), o(P, n - 0.06, n, r, i, w + 0.035));
    for (let e = 1; e < I; e++) {
      let n = t + (_ * e) / I;
      o(P, n - L / 2, n + L / 2, r, i, w + 0.04);
    }
  }
}
function u(e, t, r, i, o, s = {}) {
  let c = a(t);
  if (
    (n(e, c, (e, t, n) => {
      s.blind?.includes(n) || t < (s.least ?? 2.2)
        ? e.face([
            [0, r, 0],
            [t, r, 0],
            [t, i, 0],
            [0, i, 0],
          ])
        : l(e, 0, t, r, i, o);
    }),
    s.open)
  )
    return;
  let u = s.parapet ?? 0.9;
  (e.use(s.roof ?? { surface: `roof.gravel` }).face(c.map(([e, t]) => [e, i - 0.02, t])),
    u > 0 &&
      e.lod < 2 &&
      e.sweep(
        c,
        i,
        [
          [0, 0],
          [0.07, 0.001],
          [0.07, u],
          [-0.32, u],
          [-0.32, -0.02],
        ],
        { closed: !0 },
      ));
}
function d(e, t, n, r, i = { surface: `roof.gravel` }) {
  e.prism(t, n, r, { top: i });
}
function f(e, t, n, r, i, a, o = 0) {
  if (e.lod === 2) return;
  let s = e.lod === 0 && o > 0 ? 12 : 1,
    c = a / 13,
    l = i * 0.4,
    u = (e) => r + (o ? Math.sin(e * 2.6) * o * (e / i) : 0),
    d = e
      .use({ surface: `cloth`, tint: [178, 34, 48], wear: 0.1 })
      .pen(`solid`, { shadow: `near` }),
    f = (e, r, i, a, o) => {
      for (let s of [1, -1]) {
        let c = (e, r) => d.vertex(t + e, n - r, u(e) + o * s, 0, 0, s, e, r);
        s > 0
          ? d.quad(c(e, a), c(r, a), c(r, i), c(e, i))
          : d.quad(c(r, a), c(e, a), c(e, i), c(r, i));
      }
    };
  for (let e = 0; e < 13; e++) {
    e % 2 ? d.tint(236, 234, 228) : d.tint(178, 34, 48);
    let t = e < 7 ? l : 0;
    for (let n = 0; n < s; n++)
      f(t + ((i - t) * n) / s, t + ((i - t) * (n + 1)) / s, e * c, (e + 1) * c, 0.004);
  }
  d.tint(42, 48, 92);
  for (let e = 0; e < Math.max(1, s / 3); e++) {
    let t = Math.max(1, s / 3);
    f((l * e) / t, (l * (e + 1)) / t, 0, c * 7, 0.004);
  }
  if (e.lod > 0) return;
  d.tint(240, 240, 236);
  let p = a * 0.026;
  for (let e = 0; e < 9; e++)
    for (let t = 0; t < (e % 2 ? 5 : 6); t++) {
      let n = l * ((t + (e % 2 ? 1 : 0.5)) / 6),
        r = c * 7 * ((e + 0.7) / 9.4);
      (f(n - p * 0.5, n + p * 0.5, r - p, r + p, 0.009),
        f(n - p, n + p, r - p * 0.45, r + p * 0.45, 0.011));
    }
}
function p(e, t, n, r, i, a = {}) {
  let o = e.at(t, n, r, a.turn ?? 0),
    s = a.kneel ?? 0,
    c = i * 0.5 * (1 - s * 0.6),
    l = a.arms ?? 0.2;
  if (a.robe ?? !0)
    o.lathe(
      0,
      0,
      0,
      [
        [i * 0.15, 0],
        [i * 0.135, c * 0.3],
        [i * 0.105, c],
        [i * 0.125, c + i * 0.16],
        [i * 0.12, c + i * 0.27],
        [i * 0.05, c + i * 0.33],
      ],
      10,
    );
  else {
    for (let e of [-1, 1])
      o.tube(
        [
          [e * i * 0.055, 0, e * i * 0.03],
          [e * i * 0.055, c * 0.5, e * i * 0.02 + i * 0.01],
          [e * i * 0.05, c, 0],
        ],
        i * 0.042,
        7,
      );
    for (let e of [-1, 1])
      o.box(e * i * 0.055, 0, e * i * 0.03 + i * 0.03, i * 0.07, i * 0.04, i * 0.15);
    o.lathe(
      0,
      c * 0.62,
      0,
      [
        [i * 0.12, 0],
        [i * 0.1, c * 0.38],
        [i * 0.12, c * 0.38 + i * 0.18],
        [i * 0.115, c * 0.38 + i * 0.27],
        [i * 0.05, c * 0.38 + i * 0.33],
      ],
      10,
    );
  }
  let u = c + i * 0.34;
  o.lathe(
    0,
    u - i * 0.02,
    0,
    [
      [i * 0.035, 0],
      [i * 0.035, i * 0.04],
      [i * 0.056, i * 0.07],
      [i * 0.062, i * 0.11],
      [i * 0.048, i * 0.15],
      [0, i * 0.165],
    ],
    9,
  );
  for (let e of [-1, 1])
    o.tube(
      [
        [e * i * 0.11, c + i * 0.27, 0],
        [e * i * (0.14 + l * 0.14), c + i * (0.13 + l * 0.12), i * 0.02],
        [e * i * (0.11 + l * 0.3), c + i * (0.02 + l * 0.26), i * 0.09],
      ],
      i * 0.033,
      6,
    );
  a.cloak &&
    o.lathe(
      0,
      i * 0.06,
      -i * 0.02,
      [
        [i * 0.19, 0],
        [i * 0.165, c * 0.8],
        [i * 0.15, c + i * 0.2],
      ],
      10,
      [Math.PI * 0.62, Math.PI * 1.38],
    );
}
function m(e, t, n, r, i = 0.45, a = 0.14) {
  if (e.lod !== 2) {
    if (e.lod === 1)
      e.sweep(t, n, [
        [0.06, 0],
        [0.06, r],
        [-0.12, r],
        [-0.12, 0],
      ]);
    else {
      e.sweep(t, n + r - 0.16, [
        [-0.12, 0],
        [0.08, 0],
        [0.08, 0.16],
        [-0.12, 0.16],
        [-0.12, 0],
      ]);
      for (let o = 0; o + 1 < t.length; o++) {
        let s = t[o],
          c = t[o + 1],
          l = Math.hypot(c[0] - s[0], c[1] - s[1]),
          u = Math.max(1, Math.round(l / i)),
          d = e.at(s[0], 0, s[1], Math.atan2(c[1] - s[1], c[0] - s[0]));
        for (let e = 0; e < u; e++)
          d.box(((e + 0.5) * l) / u, n, -0.02, e % 8 == 0 ? a * 2.6 : a, r - 0.16, 0.14, [
            `top`,
            `bottom`,
          ]);
      }
    }
  }
}
function h(e, t, n, r, i = 5, a = 9) {
  if (e.lod === 2) return;
  let o = e.where(0, 0, 0),
    s = e.where(0, 0, 1),
    c = Math.atan2(o[0] - s[0], s[2] - o[2]),
    l = Math.max(1, Math.round((n - t) / a));
  e.sheet.keep({
    windows: r.flatMap((r) =>
      Array.from({ length: l }, (a, o) => [
        ...e.where(t + ((o + 0.5) * (n - t)) / l, r, i),
        c,
      ]).flat(),
    ),
  });
}
function g(e, t, n, r, i, a) {
  if (e.lod === 2) {
    e.use(`glass.dark`).box(t, n, r - 0.04, i, a, 0.08, [`back`]);
    return;
  }
  let o = e.at(t, n, r + 0.05).use(C),
    s = i / 2,
    c = Math.min(2.7, a - 0.25),
    l = {
      depth: 0.05,
      sill: !1,
      frame: C,
      glass: { room: `lobby`, lit: 1, tint: [206, 196, 176] },
    },
    u = [];
  if (i < 2.8) u.push({ ...l, x: -s + 0.1, y: 0.06, w: i - 0.2, h: c, fill: `doors` });
  else {
    u.push({ ...l, x: -0.95, y: 0.06, w: 1.9, h: c, fill: `doors` });
    let e = s - 1.15;
    if (e > 0.4)
      for (let t of [-s + 0.1, 1.05])
        u.push({
          ...l,
          x: t,
          y: 0.3,
          w: e,
          h: c - 0.24,
          fill: `fixed`,
          panes: [Math.max(1, Math.round(e / 1.1)), 1],
        });
  }
  let d = c + 0.26,
    f = a - d - 0.12,
    p = Math.ceil(f / 3.2);
  if (f > 0.4)
    for (let e = 0; e < p; e++)
      u.push({
        ...l,
        x: -s + 0.1,
        y: d + (e * f) / p,
        w: i - 0.2,
        h: f / p - (e < p - 1 ? 0.2 : 0),
        fill: `fixed`,
        panes: [Math.max(2, Math.round(i / 1.05)), 2],
      });
  o.wall(-s, s, 0, a, u);
}
function _(e, t, n, r = 1, i = 0) {
  let a = e.upTo(0)?.use({ surface: `bronze`, tint: [96, 92, 80], wear: 0.45 });
  a &&
    (a.box(t, n + 0.1 * r, i + 0.24 * r, 0.08 * r, 0.08 * r, 0.48 * r, [`back`]),
    a.box(t, n - 0.1 * r, i + 0.03, 0.2 * r, 0.5 * r, 0.06, [`back`]),
    a.lathe(
      t,
      n + 0.1 * r,
      i + 0.46 * r,
      [
        [0, 0],
        [0.12 * r, 0.08 * r],
        [0.19 * r, 0.12 * r],
      ],
      6,
    ),
    a.lathe(
      t,
      n + 0.78 * r,
      i + 0.46 * r,
      [
        [0.24 * r, 0],
        [0.2 * r, 0.1 * r],
        [0.06 * r, 0.26 * r],
        [0, 0.4 * r],
      ],
      6,
    ),
    e.lamp(t, n + 0.5 * r, i + 0.46 * r, 0.16 * r, [255, 222, 168], 0.6));
}
function v(e, r, i, o) {
  let s = a(r),
    c = o.below ?? 2.5,
    l = o.crown ?? 0.9;
  if (
    (n(e, s, (e, n, r) => {
      if (o.skip?.includes(r)) return;
      if (o.blind?.includes(r) || n < o.gap * 0.72) {
        e.face([
          [0, -c, 0],
          [n, -c, 0],
          [n, i, 0],
          [0, i, 0],
        ]);
        return;
      }
      let a = Math.max(1, Math.round(n / o.gap)),
        s = n / a,
        u = Math.min(s - 0.7, o.wide),
        d = o.sill ?? 0.6,
        f = [],
        p = [],
        m = d + o.high;
      for (let e = 0; e < a; e++) {
        let t = (e + 0.5) * s,
          n = o.doors?.some(([t, n]) => t === r && n === e),
          i = n ? 0.15 : d;
        n && p.push(e);
        let a =
          o.panes ??
          (n
            ? [2, 3]
            : [Math.max(2, Math.round(u / 0.85)), Math.max(3, Math.round(o.high / 1.15))]);
        (f.push({
          x: t - u / 2,
          y: i,
          w: u,
          h: m - i,
          head: o.head,
          fill: n ? `doors` : (o.fill ?? `fixed`),
          panes: a,
          depth: o.depth ?? 0.45,
          frame: o.frame ?? C,
          sill: !1,
          glass: o.glass ?? (n ? { ...T, room: `lobby` } : T),
        }),
          o.upper &&
            f.push({
              x: t - u / 2,
              y: o.upper.y,
              w: u,
              h: o.upper.high,
              head: o.upper.head,
              fill: `fixed`,
              panes: [Math.max(2, Math.round(u / 0.9)), 2],
              depth: o.depth ?? 0.45,
              frame: o.frame ?? C,
              sill: !0,
              glass: o.glass ?? T,
            }));
      }
      if ((e.wall(0, n, -c, i, f, { thick: 0.6 }), o.order && e.lod < 2))
        for (let t = 0; t <= a; t++)
          e.use(o.trim ?? {}).pilaster(
            Math.min(n - 0.45, Math.max(0.45, t * s)),
            0.5,
            i - l,
            Math.min(1.1, s - u - 0.15),
            o.out ?? 0.25,
            o.order,
          );
      if (o.head === `arch`)
        for (let t of f)
          t.head === `arch` &&
            e
              .upTo(0)
              ?.use(o.trim ?? {})
              .arch(t.x + t.w / 2, t.y + t.h - t.w / 2, t.w, t.w / 2, {
                ring: 0.4,
                out: 0.1,
                keystone: !0,
              });
      let h = Math.max(0.3, Math.min(1.15, d - 0.08)),
        g = 0.14;
      if (o.base !== !1 && e.lod < 2) {
        let t = e.use(o.base ?? w),
          r = 0;
        for (let e of [...p, a]) {
          let i = e === a ? n : (e + 0.5) * s - u / 2 - 0.42;
          (i - r > 0.1 && t.box((r + i) / 2, -c, g / 2, i - r, c + h, g, [`bottom`, `back`]),
            (r = (e + 0.5) * s + u / 2 + 0.42));
        }
      }
      let v = e.upTo(0);
      if (!v) return;
      let y = v.use(o.trim ?? {}),
        b = o.surround ?? 0,
        x = f.map((e) => ({
          ...e,
          x: e.x - b - 0.02,
          w: e.w + b * 2 + 0.04,
          y: e.y - 0.3,
          h: e.h + 0.3 + (b ? b + 0.24 : 0.04),
        }));
      if (o.courses) {
        let e = o.courses.high ?? 0.6,
          r = o.courses.to ?? (o.upper ? o.upper.y - 0.6 : i - l - 0.2);
        t(v, 0, n, h + 0.02, h + 0.02 + Math.max(1, Math.round((r - h) / e)) * e, x, {
          high: e,
          out: o.courses.out ?? 0.055,
        });
      }
      if (b > 0)
        for (let e of f) {
          let t = e.head === `arch`,
            n = e.y + e.h - (t ? e.w / 2 : 0),
            r = 0.1;
          for (let i of [-1, 1])
            y.box(e.x + e.w / 2 + i * (e.w / 2 + b / 2), e.y, r / 2, b, n - e.y + (t ? 0 : b), r, [
              `back`,
              `bottom`,
            ]);
          t ||
            (y.box(e.x + e.w / 2, n, r / 2, e.w, b, r, [`back`, `left`, `right`]),
            y.box(e.x + e.w / 2, n + b, 0.13, e.w + b * 2 + 0.2, 0.14, 0.26, [`back`]));
        }
      if (o.panel && o.upper && o.upper.y - m > 1)
        for (let e = 0; e < a; e++) {
          let t = (e + 0.5) * s,
            n = m + (b ? b + 0.26 : 0.16),
            r = o.upper.y - n - 0.22;
          if (r < 0.5) continue;
          let i = v.use(o.panel);
          (i.box(t, n, 0.03, u, r, 0.06, [`back`]),
            i.box(t, n + 0.14, 0.07, u - 0.3, r - 0.28, 0.05, [`back`]),
            i
              .at(t, n + r / 2, 0.095)
              .turn(0, -Math.PI / 2)
              .lathe(
                0,
                0,
                0,
                [
                  [Math.min(0.42, r * 0.36), 0],
                  [Math.min(0.36, r * 0.3), 0.05],
                  [0.1, 0.03],
                  [0, 0.07],
                ],
                12,
              ));
          for (let e of [-1, 1])
            i.box(t + u * 0.33 * e, n + r * 0.3, 0.12, u * 0.12, r * 0.4, 0.05, [`back`]);
        }
      for (let e of p) {
        let t = (e + 0.5) * s;
        for (let e of [-1, 1])
          (y.box(t + e * (u / 2 + 0.24), -c, 0.16, 0.46, c + m + 0.1, 0.32, [`back`, `bottom`]),
            (o.lanterns ?? !0) && _(v, t + e * (u / 2 + 0.24), 2.5, 1.15, 0.32));
        (y.box(t, m + 0.1, 0.18, u + 0.96, 0.55, 0.36, [`back`]),
          y.cornice(
            [
              [t - u / 2 - 0.5, 0],
              [t - u / 2 - 0.5, 0.36],
              [t + u / 2 + 0.5, 0.36],
              [t + u / 2 + 0.5, 0],
            ],
            m + 0.65,
            `simple`,
            0.32,
          ),
          o.number &&
            v.sign(t, m + 0.38, 0.37, Math.min(u, 0.34 * o.number.length + 0.2), 0.4, {
              text: o.number,
              letters: `roman`,
              board: null,
              ink: [74, 60, 40],
              raised: 0.02,
            }));
      }
    }),
    !o.cornice)
  )
    return;
  let u = l,
    d = s.length,
    f = (e) => !o.blind?.includes((e + d) % d),
    p = o.cornice === `dentil` && i > 12 ? `modillion` : o.cornice,
    m = e.use(o.trim ?? {});
  if (s.every((e, t) => f(t))) m.cornice([...s, s[0]], i - u, p, u);
  else
    for (let e = 0; e < d; e++)
      if (f(e) && !f(e - 1)) {
        let t = [s[e]];
        for (let n = e; f(n) && t.length <= d; n++) t.push(s[(n + 1) % d]);
        m.cornice(t, i - u, p, u);
      }
}
function y(e, t, n, r, i = 1) {
  if (e.lod === 2) return;
  let a = 3.3 * i,
    o = n + 2.5 * i,
    s = e.at(t, o - 0.12, a - 0.12, -Math.PI / 2),
    c = 2.3 * i,
    l = 1.45 * i;
  if (
    (e.use(`steel.brushed`).tube(
      [
        [t, n, 0],
        [t, o, a],
      ],
      0.04,
      6,
    ),
    e
      .upTo(0)
      ?.use(`gold`)
      .lathe(
        t,
        o - 0.02,
        a,
        [
          [0, 0],
          [0.08, 0.06],
          [0.08, 0.12],
          [0, 0.18],
        ],
        8,
      ),
    !r)
  ) {
    f(s, 0, 0, 0, c, l, 0.13);
    return;
  }
  let u = s.use({ surface: `cloth`, tint: r, wear: 0.1 }).pen(`solid`, { shadow: `near` }),
    d = e.lod === 0 ? 10 : 2,
    p = (e) => Math.sin(e * 2.6 + 1) * 0.13 * (e / c);
  for (let e of [1, -1])
    for (let t = 0; t < d; t++) {
      let n = (c * t) / d,
        r = (c * (t + 1)) / d,
        i = (t, n) => u.vertex(t, -n, p(t) + 0.004 * e, 0, 0, e, t, n);
      e > 0
        ? u.quad(i(n, l), i(r, l), i(r, 0), i(n, 0))
        : u.quad(i(r, l), i(n, l), i(n, 0), i(r, 0));
    }
}
var b, x, S, C, w, T;
function E() {
  return (E = e(() => {
    (r(),
      i(),
      (b = { surface: `paint.gloss`, tint: [58, 56, 50], wear: 0.4 }),
      (x = 1 / 255),
      (S = (e, t, n, r) => [
        [e, r],
        [t, r],
        [t, n],
        [e, n],
      ]),
      (C = { surface: `bronze`, tint: [132, 124, 106], wear: 0.4 }),
      (w = { surface: `stone.granite`, tint: [206, 202, 198], wear: 0.5 }),
      (T = { room: `office`, lit: 0.5, tint: [92, 94, 94], mirror: -0.1, blinds: 0.25 }));
  }))();
}
export {
  h as a,
  E as c,
  d,
  g as f,
  p as i,
  m as l,
  f as n,
  v as o,
  y as p,
  S as r,
  l as s,
  T as t,
  u,
};
