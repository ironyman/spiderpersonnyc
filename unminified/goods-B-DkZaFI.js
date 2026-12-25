import { t as e } from "./rolldown-runtime-7wO0g93q.js";
import { r as t, t as n } from "./places-BS6SNCXl.js";
import { o as r, s as i } from "./make-BKKGQcjP.js";
import { i as a, n as o, r as s, t as c } from "./fronts-D6XHnBmO.js";
function l(e, t, r, i, a) {
  let l = n.find((e) => e.id === t),
    d = c[t],
    f = l.width,
    p = [l.door[0], l.door[1], 0, d.doorHigh],
    m = [...d.panes, p],
    h = -o,
    g = [...new Set([0, f, ...m.flatMap((e) => [e[0], e[1]])])].sort((e, t) => e - t),
    _ = [...new Set([0, r, ...m.flatMap((e) => [e[2], e[3]])])].sort((e, t) => e - t),
    v = (e, t) => m.some((n) => e > n[0] && e < n[1] && t > n[2] && t < n[3]);
  for (let t = 0; t + 1 < g.length; t++)
    for (let n = 0; n + 1 < _.length;) {
      let r = (g[t] + g[t + 1]) / 2,
        i = n;
      if (v(r, (_[n] + _[n + 1]) / 2)) n++;
      else {
        for (; n + 1 < _.length && !v(r, (_[n] + _[n + 1]) / 2);) n++;
        a(e, [g[t + 1], h], [g[t], h], _[i], _[n]);
      }
    }
  (a(e, [0, h], [0, -i], 0, r), a(e, [0, -i], [f, -i], 0, r), a(e, [f, -i], [f, h], 0, r));
  let y = e.use(`paint`, d.paint, 0.5),
    b = -s + 0.03;
  for (let [t, n, r, i] of m) {
    (y.quad([t, r, h], [t, r, b], [t, i, b], [t, i, h]),
      y.quad([n, r, b], [n, r, h], [n, i, h], [n, i, b]),
      y.quad([t, i, b], [n, i, b], [n, i, h], [t, i, h]),
      r > 0 && y.quad([t, r, h], [n, r, h], [n, r, b], [t, r, b]));
    let a = 0.06;
    (y.slab(t - a, t, r, i + a, h - 0.018, h, { skip: [`front`] }),
      y.slab(n, n + a, r, i + a, h - 0.018, h, { skip: [`front`] }),
      y.slab(t, n, i, i + a, h - 0.018, h, { skip: [`front`] }),
      r > 0.1 && y.slab(t - a, n + a, r - 0.035, r, h - 0.06, h, { skip: [`front`] }),
      e.opening(t, n, r, i));
  }
  u(e, t, i);
}
function u(e, t, r) {
  let i = n.find((e) => e.id === t),
    a = c[t],
    s = i.width,
    l = i.door,
    u = -o;
  e.use(`steel`, [150, 146, 138], 0.35).quad(
    [l[0], 0.004, 0],
    [l[1], 0.004, 0],
    [l[1], 0.004, u],
    [l[0], 0.004, u],
  );
  let f = a.hinge === `left`,
    p = f ? l[0] + 0.012 : l[1] - 0.012,
    m = l[1] - l[0] - 0.03;
  if (a.leaves)
    for (let t of [1, -1]) {
      d(
        e.at(t > 0 ? l[0] + 0.012 : l[1] - 0.012, 0, u - 0.01, t * -1.5),
        t,
        m / 2,
        a.doorHigh - 0.02,
        a.paint,
      );
      let n = l[t > 0 ? 0 : 1];
      e.solid(n - 0.08, u - m / 2, n + 0.08, u, 2.2);
    }
  else d(e.at(p, 0, u - 0.01, f ? -1.5 : 1.5), f ? 1 : -1, m, a.doorHigh - 0.02, a.paint);
  for (let [t, n] of [
    [0, l[0]],
    [l[1], s],
  ])
    n - t > 0.06 && e.solid(t, u - 0.05, n, 0.02, 3);
  if (
    (e.solid(-0.3, -r, 0.02, 0, 3),
    e.solid(s - 0.02, -r, s + 0.3, 0, 3),
    e.solid(0, -r - 0.3, s, -r + 0.02, 3),
    a.leaves)
  )
    return;
  let h = f ? l[0] : l[1];
  e.solid(h - 0.08, u - m, h + 0.08, u, 2.2);
}
function d(e, t, n, r, i) {
  let a = e.use(`paint`, i, 0.5),
    o = (e, n) => [Math.min(e * t, n * t), Math.max(e * t, n * t)],
    s = 0.022;
  for (let [e, t, i, c] of [
    [0, 0.1, 0.01, r],
    [n - 0.1, n, 0.01, r],
    [0.1, n - 0.1, 0.01, 0.3],
    [0.1, n - 0.1, r - 0.11, r],
  ]) {
    let [n, r] = o(e, t);
    a.slab(n, r, i, c, -0.022, s);
  }
  let [c, l] = o(0.1, n - 0.1);
  e.glass().quad([c, 0.3, 0], [l, 0.3, 0], [l, r - 0.11, 0], [c, r - 0.11, 0]);
  let u = e.use(`chrome`),
    d = (n - 0.06) * t;
  for (let e of [-1, 1]) {
    u.tube(
      [
        [d, 0.92, e * 0.06],
        [d, 1.34, e * 0.06],
      ],
      0.011,
    );
    for (let t of [0.97, 1.29])
      u.tube(
        [
          [d, t, e * 0.02],
          [d, t, e * 0.06],
        ],
        0.008,
      );
  }
  let [f, p] = o(0.02, n - 0.02);
  e.use(`steel`, [190, 190, 188]).slab(f, p, 0.03, 0.2, s, 0.024999999999999998, {
    bevel: 0,
    skip: [`back`],
  });
}
function f(e, t, n) {
  e.quad([0, 0, -o], [t, 0, -o], [t, 0, -n], [0, 0, -n]);
}
function p(e, t, n, r) {
  e.quad([0, r, -n], [t, r, -n], [t, r, -o], [0, r, -o]);
}
function m(e, t, n, r, i, a) {
  (e.slab(0, a, r, i, -n, -o, { skip: [`left`, `back`, `front`, `bottom`] }),
    e.slab(t - a, t, r, i, -n, -o, { skip: [`right`, `back`, `front`, `bottom`] }),
    e.slab(a, t - a, r, i, -n, -n + a, { skip: [`left`, `right`, `back`, `bottom`] }));
}
function h(e, t, n, r, i, a, o = 26, s = [255, 246, 230]) {
  let c = e.at(t, n, r, a === `x` ? 0 : Math.PI / 2);
  c.use(`enamel`, [236, 236, 232]).slab(-i / 2, i / 2, -0.05, 0, -0.085, 0.085, { skip: [`top`] });
  for (let e of [-0.04, 0.04])
    c.lamp(s).tube(
      [
        [-i / 2 + 0.04, -0.066, e],
        [i / 2 - 0.04, -0.066, e],
      ],
      0.014,
      8,
    );
  for (let e of [-1, 1])
    c.use(`enamel`, [226, 226, 222]).slab(
      e * (i / 2 - 0.02) - 0.015,
      e * (i / 2 - 0.02) + 0.015,
      -0.09,
      -0.05,
      -0.075,
      0.075,
    );
  c.light(0, -0.095, 0, i * 0.92, 0.13, s, o);
}
function g(e, t, n, r, i, a, o, s = 12, c = [255, 214, 160]) {
  let l = n - i,
    u = e.use(`brass`, [200, 190, 170]);
  if (
    (e.use(`black`).tube(
      [
        [t, l + 0.2, r],
        [t, n, r],
      ],
      0.004,
      5,
    ),
    u.lathe(
      t,
      n - 0.03,
      r,
      [
        [0.05, 0],
        [0.045, 0.03],
      ],
      14,
    ),
    a === `globe`)
  ) {
    (u.lathe(
      t,
      l,
      r,
      [
        [0.045, 0.15],
        [0.05, 0.2],
        [0.012, 0.24],
      ],
      14,
    ),
      e.lamp(c).lathe(
        t,
        l,
        r,
        [
          [0, -0.13],
          [0.06, -0.12],
          [0.11, -0.07],
          [0.13, 0],
          [0.115, 0.07],
          [0.07, 0.13],
          [0.045, 0.155],
        ],
        18,
      ),
      e.light(t, l - 0.15, r, 0.2, 0.2, c, s),
      e.light(t, l + 0.2, r, 0.12, 0.12, c, s * 0.4, [0, 1, 0]));
    return;
  }
  let d =
    a === `bowl`
      ? [
          [0.19, 0],
          [0.185, 0.04],
          [0.15, 0.1],
          [0.09, 0.15],
          [0.035, 0.175],
          [0.03, 0.22],
        ]
      : [
          [0.17, 0],
          [0.05, 0.17],
          [0.04, 0.22],
        ];
  (e.use(`enamel`, o).lathe(t, l, r, d, 22),
    e
      .use(`enamel`, [244, 240, 230], 0.3)
      .lathe(t, l, r, d.map(([e, t]) => [e - 0.004, t]).slice(0, -1), 22),
    e.lamp(c).lathe(
      t,
      l + 0.03,
      r,
      [
        [0, -0.02],
        [0.03, -0.005],
        [0.034, 0.02],
        [0.02, 0.06],
      ],
      12,
    ),
    e.light(t, l - 0.02, r, 0.24, 0.24, c, s));
}
function _(e, t, n, r, i, a = 8, o = [255, 226, 184]) {
  let s = e.at(t, n - 0.12, r, i, -0.6);
  (e.use(`black`).tube(
    [
      [t, n, r],
      [t, n - 0.1, r],
    ],
    0.008,
    6,
  ),
    s.use(`black`).lathe(
      0,
      0,
      0,
      [
        [0.038, -0.02],
        [0.04, 0],
        [0.04, 0.04],
      ],
      12,
    ),
    s.use(`black`).slab(-0.04, 0.04, -0.035, 0.035, -0.08, 0.06, { bevel: 0.012, skip: [`front`] }),
    s
      .lamp(o)
      .quad(
        [-0.033, -0.03, 0.058],
        [0.033, -0.03, 0.058],
        [0.033, 0.03, 0.058],
        [-0.033, 0.03, 0.058],
      ));
  let c = s.turned([0, 0, 1]),
    l = s.point(0, 0, 0.07);
  e.light(l[0], l[1], l[2], 0.08, 0.08, o, a, c);
}
function v(e, t, n, r, i) {
  let a = e.use(`chrome`, [226, 226, 226]);
  (a.lathe(
    t,
    0,
    n,
    [
      [0.215, 0],
      [0.215, 0.012],
      [0.19, 0.026],
      [0.05, 0.05],
      [0.032, 0.07],
      [0.03, r - 0.09],
      [0.06, r - 0.06],
      [0.17, r - 0.055],
    ],
    20,
  ),
    a.tube(L(t, 0.27, n, 0.17, 16), 0.009, 6));
  for (let e = 0; e < 3; e++) {
    let r = (e / 3) * Math.PI * 2;
    a.tube(
      [
        [t + Math.sin(r) * 0.03, 0.27, n + Math.cos(r) * 0.03],
        [t + Math.sin(r) * 0.17, 0.27, n + Math.cos(r) * 0.17],
      ],
      0.007,
      5,
    );
  }
  (a.lathe(
    t,
    0,
    n,
    [
      [0.186, r - 0.06],
      [0.19, r - 0.05],
      [0.19, r - 0.03],
      [0.186, r - 0.022],
    ],
    22,
  ),
    e.use(`vinyl`, i).lathe(
      t,
      0,
      n,
      [
        [0.183, r - 0.03],
        [0.188, r - 0.012],
        [0.175, r + 0.012],
        [0.13, r + 0.026],
        [0.06, r + 0.032],
        [0, r + 0.033],
      ],
      22,
    ),
    e.solid(t - 0.16, n - 0.16, t + 0.16, n + 0.16, r));
}
function y(e, t, n, r, i = [120, 78, 52]) {
  let a = e.at(t, 0, n, r).use(`walnut`, i);
  a.lathe(
    0,
    0.42,
    0,
    [
      [0.19, 0],
      [0.205, 0.012],
      [0.205, 0.03],
      [0.19, 0.04],
      [0.14, 0.034],
      [0, 0.03],
    ],
    20,
  );
  for (let [e, t, n] of [
    [-0.14, 0.13, 0.03],
    [0.14, 0.13, 0.03],
    [-0.13, -0.14, -0.05],
    [0.13, -0.14, -0.05],
  ])
    a.tube(
      [
        [e, 0.43, t],
        [e * 1.06, 0.2, t + n * 0.4],
        [e * 1.18, 0, t + n],
      ],
      0.014,
      8,
    );
  a.tube(L(0, 0.2, 0, 0.15, 18), 0.008, 6);
  let o = Array.from({ length: 15 }, (e, t) => {
    let n = (t / 14) * Math.PI;
    return [Math.cos(n) * 0.185, 0.43 + Math.sin(n) ** 0.7 * 0.46, -0.15 - Math.sin(n) * 0.07];
  });
  (a.tube(o, 0.013, 8),
    a.tube(
      o.map(([e, t, n]) => [e * 0.6, 0.43 + (t - 0.43) * 0.72, n]),
      0.01,
      7,
    ),
    e.solid(t - 0.2, n - 0.2, t + 0.2, n + 0.2, 0.9));
}
function b(e, t, n, r, i, a, o, s, c = [34, 28, 24], l = 0.03) {
  let u = e.use(`paint`, c, 0.45),
    d = 0.022,
    f = i / 2 + d,
    p = a / 2 + d;
  (u.slab(t - f, t + f, n + a / 2, n + p, r, r + 0.024, { skip: [`back`] }),
    u.slab(t - f, t + f, n - p, n - a / 2, r, r + 0.024, { skip: [`back`] }),
    u.slab(t - f, t - i / 2, n - a / 2, n + a / 2, r, r + 0.024, {
      skip: [`back`, `top`, `bottom`],
    }),
    u.slab(t + i / 2, t + f, n - a / 2, n + a / 2, r, r + 0.024, {
      skip: [`back`, `top`, `bottom`],
    }),
    l &&
      e
        .use(`paper`, [240, 236, 226], 0.5)
        .quad(
          [t - i / 2, n - a / 2, r + 0.006],
          [t + i / 2, n - a / 2, r + 0.006],
          [t + i / 2, n + a / 2, r + 0.006],
          [t - i / 2, n + a / 2, r + 0.006],
        ),
    e.use(`plain`, [255, 255, 255], 0.6).card(t, n, r + 0.009, i - l * 2, a - l * 2, o, s));
}
function x(e, t, n, r, i, a, o, s) {
  e.at(t, n, r, 0, 0, P(e, -0.03, 0.03))
    .use(`paper`, [255, 255, 255], 0.1)
    .card(0, 0, 0.004, i, a, o, s);
}
function S(e, t, n, r, i, a, o, s, c, l, u = 12) {
  (e.use(`enamel`, o, 0.8).lathe(
    t,
    n,
    r,
    [
      [a * 0.86, 0],
      [a, 0.008],
      [a, i * 0.6],
      [a * 0.82, i * 0.7],
      [a * 0.42, i * 0.82],
      [a * 0.38, i * 0.95],
    ],
    u,
  ),
    e.use(`enamel`, s, 0.5).lathe(
      t,
      n,
      r,
      [
        [a * 0.44, i * 0.93],
        [a * 0.44, i],
        [0, i],
      ],
      Math.max(6, u - 4),
    ),
    e.use(`paper`, [255, 255, 255], 0.35).lathe(
      t,
      n,
      r,
      [
        [a + 8e-4, i * 0.16],
        [a + 8e-4, i * 0.54],
      ],
      u,
      { print: c, rect: l },
    ));
}
function C(e, t, n, i, a, o, s, c = 16, l = [0.2, 0.23, 0.26]) {
  for (let u = t + 0.035; u < n - 0.03;) {
    let t = F(e, z),
      d = F(e, [
        [236, 234, 228],
        [30, 30, 32],
        [176, 40, 34],
        [40, 74, 140],
        [196, 164, 62],
      ]),
      f = F(e, l),
      p = f * P(e, 0.14, 0.16),
      m = Math.floor(e.random() * c),
      h = 1 + Math.floor(e.random() * 4);
    if (u + p >= n) break;
    for (let l = 0; l < h && u + p < n; l++, u += p * 2 + 0.006)
      for (let n = 0; n < o; n++)
        e.random() < (n ? 0.03 : 0.07) ||
          S(
            e,
            u + P(e, -0.002, 0.002),
            i,
            a - n * 0.085 + P(e, -0.006, 0.006),
            f,
            p,
            t,
            d,
            s,
            r(m, 4, c / 4),
            n ? 7 : 12,
          );
  }
}
function w(e, t, n, i, a, o, s, c = 0.122, l = 0.033, u = 1) {
  for (let d = t + l + 0.002; d < n - l;) {
    let t = Math.floor(e.random() * 16),
      f = 2 + Math.floor(e.random() * 4);
    for (let p = 0; p < f && d < n - l; p++, d += l * 2 + 0.004)
      for (let n = 0; n < o; n++)
        for (let o = 0; o < u; o++) {
          if (e.random() < 0.04 && o === u - 1) continue;
          let f = i + o * c,
            p = a - n * (l * 2 + 0.006),
            m = n ? 7 : 12;
          (e.use(`paper`, [255, 255, 255], 0.6).lathe(
            d,
            f,
            p,
            [
              [l, 0.004],
              [l, c - 0.005],
            ],
            m,
            { print: s, rect: r(t, 4) },
          ),
            e.use(`steel`, [220, 220, 220], 0.7).lathe(
              d,
              f,
              p,
              [
                [l + 6e-4, c - 0.006],
                [l + 6e-4, c],
                [l * 0.9, c],
                [l * 0.88, c - 0.004],
                [0, c - 0.004],
              ],
              m,
            ));
        }
  }
}
function T(e, t, n, i, a, o, s, c, l = 16) {
  for (let u = t; u < n - 0.05;) {
    let t = Math.floor(e.random() * l),
      d = P(e, o[0], o[1]),
      f = d * P(e, 0.55, 0.85),
      p = 1 + Math.floor(e.random() * 4);
    if (u + f >= n) break;
    for (let o = 0; o < p && u + f < n; o++, u += f + 0.003) {
      if (e.random() < 0.04) continue;
      let n = e.at(u + f / 2, i, a + P(e, -0.012, 0.006), P(e, -0.03, 0.03));
      (n
        .use(
          `paper`,
          F(e, [
            [232, 228, 218],
            [198, 60, 50],
            [66, 96, 140],
            [222, 180, 74],
          ]),
          0.3,
        )
        .slab(-f / 2, f / 2, 0, d, -s, 0, { bevel: 0, skip: [`front`, `bottom`, `back`] }),
        n
          .use(`paper`, [255, 255, 255], 0.35)
          .quad([-f / 2, 0, 0], [f / 2, 0, 0], [f / 2, d, 0], [-f / 2, d, 0], {
            print: c,
            rect: r(t, 4, l / 4),
          }));
    }
  }
}
function E(e, t, n, r, i, a, o, s, c = 0) {
  let l = e.at(t, n, r, P(e, -0.08, 0.08), c).use(`paper`, [255, 255, 255], 0.7),
    u = i * 0.17,
    d = (e, t) => [
      (e - 0.5) * i * (1 - 0.07 * Math.sin(t * Math.PI)),
      t * a,
      u *
        Math.sin(Math.min(1, Math.max(0, (t - 0.06) / 0.88)) * Math.PI) ** 0.6 *
        Math.sin(e * Math.PI) ** 0.7,
    ],
    f = (e, t) => d(e / 4, t / 5),
    [p, m, h, g] = s;
  for (let e = 0; e < 5; e++)
    for (let t = 0; t < 4; t++)
      l.quad(f(t, e), f(t + 1, e), f(t + 1, e + 1), f(t, e + 1), {
        print: o,
        rect: [
          p + ((h - p) * t) / 4,
          g + ((m - g) * (e + 1)) / 5,
          p + ((h - p) * (t + 1)) / 4,
          g + ((m - g) * e) / 5,
        ],
      });
}
function D(e, t, n, i, a, o, s, c = 0.16, l = 0.23) {
  for (let u = t + c / 2; u < n - c / 2 + 0.01;) {
    let t = Math.floor(e.random() * 16),
      d = 1 + Math.floor(e.random() * 3);
    for (let f = 0; f < d && u < n - c / 2 + 0.01; f++, u += c * 0.97)
      for (let n = 0; n < o; n++)
        e.random() > 0.05 &&
          E(e, u, i, a - n * 0.07, c, l * P(e, 0.95, 1.03), s, r(t, 4), P(e, 0.02, 0.12));
  }
}
function O(e, t, n, r, i = 0) {
  let a = e.at(t, n, r, i),
    o = a.use(`plastic`, [34, 35, 37], 0.4);
  (o.slab(-0.2, 0.2, 0, 0.1, -0.2, 0.2, { bevel: 0.008 }),
    o.slab(-0.03, 0.03, 0.1, 0.24, -0.06, -0.02),
    a
      .at(0, 0.34, -0.02, 0, 0.18)
      .use(`plastic`, [28, 29, 31], 0.5)
      .slab(-0.17, 0.17, -0.12, 0.12, -0.02, 0.012, { bevel: 0.006 }));
  let s = a.at(0.24, 0, 0.1, -0.2);
  s.use(`plastic`, [40, 41, 44], 0.5).slab(-0.045, 0.045, 0, 0.035, -0.08, 0.08, { bevel: 0.01 });
  for (let e = 0; e < 12; e++)
    s.use(`plastic`, e === 9 ? [170, 50, 40] : e === 11 ? [50, 140, 70] : [196, 196, 192]).slab(
      -0.032 + (e % 3) * 0.023,
      -0.014 + (e % 3) * 0.023,
      0.034,
      0.039,
      -0.01 + Math.floor(e / 3) * 0.019,
      0.004 + Math.floor(e / 3) * 0.019,
      { bevel: 0, skip: [`bottom`] },
    );
}
function k(e, t, n, r, i = 0) {
  let a = e.at(t, n, r, i);
  (a.use(`chrome`).slab(-0.05, 0.05, 0, 0.13, -0.06, 0.06, { bevel: 0.01 }),
    a.use(`paper`, [246, 246, 242]).slab(-0.035, 0.035, 0.02, 0.11, 0.058, 0.0625, { bevel: 0 }));
}
function A(e, t, n, r, i) {
  (e.use(`enamel`, i, 0.5).lathe(
    t,
    n,
    r,
    [
      [0.026, 0],
      [0.028, 0.01],
      [0.024, 0.08],
    ],
    12,
  ),
    e.use(`chrome`).lathe(
      t,
      n,
      r,
      [
        [0.026, 0.078],
        [0.027, 0.095],
        [0.02, 0.112],
        [0, 0.118],
      ],
      12,
    ));
}
function j(e, t, n, r, i = [240, 238, 232]) {
  e.use(`paper`, i, 0.2).lathe(
    t,
    n,
    r,
    [
      [0.028, 0],
      [0.04, 0.1],
      [0.042, 0.104],
      [0.038, 0.104],
      [0.028, 0.02],
      [0, 0.02],
    ],
    14,
  );
}
function M(e, t, n, r, i, a, o, s, c, l = 1) {
  let u = e.at(t, 0, n),
    d = u.use(`paint`, o, 0.4),
    f = r / 2,
    p = 0.04,
    m = 0.2,
    h = 0.14;
  (d.slab(-f, f, 0, h, -a, 0, { skip: [`bottom`, `back`] }),
    d.slab(-f, -f + p, h, i, -a, 0, { skip: [`bottom`, `back`] }),
    d.slab(f - p, f, h, i, -a, 0, { skip: [`bottom`, `back`] }),
    d.slab(-f + p, f - p, i - m, i, -a, 0, { skip: [`left`, `right`, `back`] }));
  for (let e = 0; e < 7; e++)
    u.use(`black`).slab(-f + 0.06, f - 0.06, 0.03 + e * 0.014, 0.037 + e * 0.014, 0, 0.003, {
      bevel: 0,
      skip: [`back`],
    });
  u.use(`enamel`, [238, 242, 240]).quad(
    [-f + p, h, -a + 0.02],
    [f - p, h, -a + 0.02],
    [f - p, i - m, -a + 0.02],
    [-f + p, i - m, -a + 0.02],
  );
  for (let e of [-1, 1]) {
    let t = e * (f - p),
      n = [t, h, -a],
      r = [t, h, 0],
      o = [t, i - m, 0],
      s = [t, i - m, -a];
    e < 0
      ? u.use(`enamel`, [232, 236, 234]).quad(n, r, o, s)
      : u.use(`enamel`, [232, 236, 234]).quad(r, n, s, o);
  }
  let g = (i - m - h) / s;
  for (let e = 0; e < s; e++) {
    let t = h + e * g + 0.012;
    (u
      .use(`steel`, [226, 226, 226], 0.4)
      .slab(-f + p, f - p, t - 0.012, t, -a + 0.03, -0.07, { bevel: 0 }),
      u
        .use(`paper`, [244, 240, 220])
        .slab(-f + p, f - p, t - 0.028, t + 0.006, -0.07, -0.066, { bevel: 0, skip: [`back`] }),
      c(u, -f + p + 0.01, f - p - 0.01, t, -0.12));
  }
  for (let e of [-1, 1])
    u.lamp([236, 246, 255]).slab(
      e * (f - p - 0.02) - 0.01,
      e * (f - p - 0.02) + 0.01,
      0.18000000000000002,
      i - m - 0.04,
      -0.06,
      -0.045,
      { bevel: 0 },
    );
  for (let e of [-1, 1])
    u.light(
      e * (f - p - 0.035),
      (h + i - m) / 2,
      -0.07,
      0.04,
      (i - m - h) * 0.9,
      [236, 246, 255],
      5,
      [-e * 0.7, 0, -0.7],
    );
  let _ = (r - 0.02) / l;
  for (let e = 0; e < l; e++) {
    let t = -f + 0.01 + e * _,
      n = t + _ - 0.006,
      r = u.use(`plastic`, I(o, 0.7), 0.5);
    (r.slab(t, t + 0.05, h, i - m, 0.004, 0.04),
      r.slab(n - 0.05, n, h, i - m, 0.004, 0.04),
      r.slab(t + 0.05, n - 0.05, h, 0.2, 0.004, 0.04),
      r.slab(t + 0.05, n - 0.05, i - m - 0.06, i - m, 0.004, 0.04),
      u
        .glass([214, 230, 226])
        .quad(
          [t + 0.05, 0.2, 0.02],
          [n - 0.05, 0.2, 0.02],
          [n - 0.05, i - m - 0.06, 0.02],
          [t + 0.05, i - m - 0.06, 0.02],
        ),
      u.use(`chrome`).tube(
        [
          [n - 0.025, 0.9, 0.045],
          [n - 0.025, 0.92, 0.08],
          [n - 0.025, 1.28, 0.08],
          [n - 0.025, 1.3, 0.045],
        ],
        0.009,
        7,
      ));
  }
  e.solid(t - f, n - a, t + f, n + 0.06, i);
}
function N(e, t, n, r) {
  for (let i = 0; i < r; i++) {
    let r = e.random() < 0.6 ? F(e, [P(e, 0.05, 0.5), t - P(e, 0.05, 0.5)]) : P(e, 0.2, t - 0.2),
      i = -P(e, o + 0.1, n - 0.2);
    if (e.random() < 0.55) {
      e.use(`plain`, [46, 42, 40], 0.1).disc(r, 0.0025, i, P(e, 0.006, 0.014), 7);
      continue;
    }
    let a = e.at(r, 0.003, i, P(e, 0, 6)),
      s = P(e, 0.015, 0.04),
      c = P(e, 0.03, 0.07);
    a.use(
      `paper`,
      F(e, [
        [226, 222, 212],
        [196, 176, 146],
        [182, 74, 58],
      ]),
    ).flat([
      [-s, 0, c],
      [s, 0.004, c],
      [s, 0.001, -c],
      [-s, 0.006, -c],
    ]);
  }
}
var P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (a(),
      t(),
      i(),
      (P = (e, t, n) => t + (n - t) * e.random()),
      (F = (e, t) => t[Math.floor(e.random() * t.length)]),
      (I = (e, t) => [Math.min(255, e[0] * t), Math.min(255, e[1] * t), Math.min(255, e[2] * t)]),
      (L = (e, t, n, r, i) =>
        Array.from({ length: i + 1 }, (a, o) => [
          e + Math.sin((o / i) * Math.PI * 2) * r,
          t,
          n + Math.cos((o / i) * Math.PI * 2) * r,
        ])),
      (R = (e) =>
        e % 4 == 3
          ? [`posters`, r(e % 16, 4)]
          : [(e - (e >> 2)) % 8 < 4 ? `photos.A` : `photos.B`, r(((e - (e >> 2)) % 8) % 4, 2)]),
      (z = [
        [74, 112, 58],
        [110, 62, 28],
        [186, 196, 196],
        [206, 212, 210],
        [150, 84, 30],
        [52, 36, 26],
        [198, 140, 60],
        [196, 60, 48],
      ]));
  }))();
}
export {
  l as C,
  w as D,
  O as E,
  h as O,
  A as S,
  v as T,
  N as _,
  S as a,
  g as b,
  p as c,
  j as d,
  u as f,
  B as g,
  R as h,
  P as i,
  y as l,
  b as m,
  D as n,
  C as o,
  f as p,
  m as r,
  T as s,
  E as t,
  M as u,
  k as v,
  _ as w,
  F as x,
  x as y,
};
