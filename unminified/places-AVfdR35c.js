import { t as e } from "./rolldown-runtime-7wO0g93q.js";
import { D as t, v as n, y as r } from "./places-DOSoHGu0.js";
import { A as i, D as a, N as o, k as s } from "./places-DvkThrSN.js";
import {
  C as c,
  S as l,
  _ as u,
  c as d,
  d as f,
  f as p,
  g as m,
  m as h,
  o as g,
  p as _,
  s as v,
  u as y,
  w as b,
  x,
} from "./places-BI8bo-bs.js";
function S(e) {
  let n = { surface: `brick.red`, tint: [236, 226, 214], wear: 0.3 },
    r = { surface: `stucco`, tint: [214, 190, 146] },
    i = { surface: `wood.painted`, tint: [60, 84, 72] },
    a = { surface: `roof.slate`, tint: [186, 196, 200] },
    s = (e, s, l, u) => {
      (t(e, s, l, (e, t, a) => {
        let o = a === `front` || a === `back`,
          s = Math.max(2, Math.round(t / 2.6)),
          l = c(-t / 2 + 0.4, t / 2 - 0.4, s, o ? 0.05 : 0.9, 1.6, o ? 3 : 2.1, {
            head: `arch`,
            fill: o ? `doors` : `casement`,
            panes: [2, 3],
            trim: r,
            frame: i,
            glass: { room: `hall`, lit: 0.8 },
          });
        if (
          (e.use(n).wall(-t / 2, t / 2, -1.2, 4.1, l),
          e
            .use(r)
            .wall(
              -t / 2,
              t / 2,
              4.1,
              7.4,
              c(-t / 2 + 0.4, t / 2 - 0.4, s, 4.9, 1.15, 1.7, {
                panes: [2, 2],
                trim: i,
                frame: i,
                glass: { room: `office`, lit: 0.6 },
              }),
            ),
          e.lod < 2 &&
            (e.use(i).box(0, 3.98, 0.08, t + 0.2, 0.28, 0.18, [`back`]),
            e.use(i).box(0, 7.1, 0.06, t + 0.1, 0.3, 0.14, [`back`])),
          e.lod === 0)
        ) {
          for (let n = 0; n <= s; n++)
            e.use(i).box(-t / 2 + (n * t) / s, 4.25, 0.03, 0.16, 2.9, 0.07, [`back`]);
          for (let n = 0, r = Math.round(t / 0.7); n < r; n++)
            e.use(i).box(-t / 2 + ((n + 0.5) * t) / r, 7.38, 0.35, 0.1, 0.24, 0.75, [
              `back`,
              `top`,
            ]);
        }
        if (
          o &&
          (e.use(r).face([
            [-t / 2, 7.4, 0],
            [t / 2, 7.4, 0],
            [0, 7.4 + t * 0.52, 0],
          ]),
          e.lod < 2)
        ) {
          for (let n of [-1, 1])
            e.use(i).tube(
              [
                [n * (t / 2 + 0.5), 7.25, 0.5],
                [0, 7.85 + t * 0.52, 0.5],
              ],
              0.12,
              5,
            );
          (e.use(i).box(0, 8.9, 0.03, t * 0.62, 0.16, 0.07, [`back`]),
            e.use(i).box(0, 7.5, 0.03, 0.16, t * 0.44, 0.07, [`back`]),
            e.use(`glass.dark`).lathe(0, 9.1, 0.06, [[0, 0]], 3));
        }
      }),
        e
          .turn(Math.PI / 2)
          .use(a)
          .roof(`gable`, l, s, 7.4, s * 0.52, { over: 0.6, ends: !1 }),
        e.stop([...o(s, l), [-s / 2, l / 2]], 6, 0.2));
    };
  (s(e, 11.2, 23.5, `both`), s(e.at(0, 0, 0, Math.PI / 2), 8.6, 18.6, `both`));
  let l = e.at(0, 12.2, 0);
  l.use(i).prism(o(3, 3), -1.4, 0.5, {});
  for (let e = 0; e < 4; e++)
    l.at(0, 0, 0, (e * Math.PI) / 2)
      .at(0, 0, 1.2)
      .use(r)
      .wall(-1.2, 1.2, 0.5, 2.5, [
        { x: -0.8, y: 0.8, w: 1.6, h: 1.4, fill: `louvre`, head: `arch` },
      ]);
  (l.use(a).spire(0, 2.5, 0, 3.3, 3.3, 2.6, 4),
    l.use(`copper.green`).lathe(
      0,
      4.9,
      0,
      [
        [0.08, 0],
        [0.16, 0.25],
        [0.03, 0.4],
        [0.02, 1.2],
        [0, 1.22],
      ],
      6,
    ));
  let u = e.at(0, 0, 15.6);
  (u
    .use({ surface: `stone.schist`, wear: 0.4 })
    .prism(o(24, 8.4), -2.4, 0.04, { top: { surface: `ground.bluestone` } }),
    u.use(_).sweep([...o(24, 8.4), o(24, 8.4)[0]], -0.12, [
      [0, 0],
      [0.1, 0],
      [0.1, 0.165],
      [0, 0.165],
    ]),
    u.use(h).railing(
      [
        [-12, 0.04, -4.2],
        [-12, 0.04, 4.2],
        [12, 0.04, 4.2],
        [12, 0.04, -4.2],
      ],
      1.1,
      `picket`,
    ),
    u.deck([
      [-12, 0.04, 4.2],
      [12, 0.04, 4.2],
      [12, 0.04, -4.2],
      [-12, 0.04, -4.2],
    ]),
    u.stop(
      [
        [-12, -4.2],
        [-12, 4.2],
        [12, 4.2],
        [12, -4.2],
      ],
      1.1,
      0.08,
    ));
}
function C(e) {
  let t = p(e, 5.35),
    r = t + 5,
    i = { surface: `stone.schist`, tint: [236, 228, 214], wear: 0.2 },
    a = { surface: `panel.metal`, tint: [88, 76, 62] },
    o = [...k, ...O].reverse(),
    c = (() => {
      let e = 0;
      for (let t = 0; t < o.length; t++) {
        let n = o[t],
          r = o[(t + 1) % o.length];
        e += n[1] * r[0] - n[0] * r[1];
      }
      return e > 0 ? o : [...o].reverse();
    })();
  (e
    .use({ surface: `roof.green`, tint: [214, 206, 150] })
    .prism(s(c, 0.5), r, r + 0.75, { bottom: !0 }),
    e.use(`concrete.precast`).sweep(
      s(c, 0.5),
      r - 0.05,
      [
        [0, 0],
        [0.25, 0],
        [0.25, 0.95],
        [0, 0.95],
      ],
      { closed: !0 },
    ),
    n(e.at(0, t, 0), c, (e, t, n) => {
      let r = c[n],
        o = c[(n + 1) % c.length];
      O.includes(r) && O.includes(o) && t > 3
        ? (e.use(i).box(0.4, -0.6, 0, 0.8, 5.6, 0.9, [`top`, `bottom`]),
          e
            .use(a)
            .curtain(0.8, t, 0, 5, (t - 0.8) / Math.max(1, Math.round((t - 0.8) / 2.4)), 5, {
              spandrel: 0,
              mullion: 0.1,
              glass: { room: `hall`, lit: 0.9 },
            }))
        : e.use(i).wall(0, t, -1.5, 5, []);
    }));
  for (let t = 0; t < c.length; t++) e.stop([c[t], c[(t + 1) % c.length]], 5.5, 0.2);
  if (e.lod < 2) {
    let t = e.pen(`solid`, { shadow: `near` }),
      n = e.lod === 0 ? 900 : 260;
    for (let i = 0; i < n; i++) {
      let n = (d(i, 1) * 10) | 0,
        a = O[2 + n],
        o = k[12 - n],
        s = 0.14 + 0.66 * d(i, 2),
        c = a[0] + (o[0] - a[0]) * s + (d(i, 3) - 0.5) * 7,
        l = a[1] + (o[1] - a[1]) * s + (d(i, 4) - 0.5) * 4,
        u = e.lod === 0 ? 6 : 3;
      t.surface(`cloth`, 0.2).tint(186 + 40 * d(i, 7), 168 + 30 * d(i, 8), 104 + 20 * d(i, 9));
      for (let e = 0; e < u; e++) {
        let n = d(i, e, 10) * 6.283,
          a = 0.35 + 0.5 * d(i, e, 11),
          o = Math.cos(n) * 0.035,
          s = Math.sin(n) * 0.035,
          u = c + (d(i, e, 12) - 0.5) * 0.4,
          f = l + (d(i, e, 13) - 0.5) * 0.4,
          p = 0.12 + 0.2 * d(i, e, 14),
          m = [
            [u - o, 0, f - s],
            [u + o, 0, f + s],
            [u - s * 4 * p * 8, a, f + o * 4 * p * 8],
          ].map(
            (e, n) => (
              t.shade(n === 2 ? 1 : 0.5),
              t.vertex(e[0], r + 0.72 + e[1], e[2], 0, 1, 0, e[0], e[1])
            ),
          );
        (t.triangle(m[0], m[1], m[2]), t.triangle(m[2], m[1], m[0]));
      }
    }
  }
  let f = [],
    h = A.middle,
    g = A.turn,
    _ = e.lod === 0 ? 44 : e.lod === 1 ? 24 : 12;
  for (let e = 0; e < _; e++) {
    let t = (e / _) * Math.PI * 2,
      n = Math.sin(t) * A.long,
      r = Math.cos(t) * (A.wide + 3 * Math.sin(t) ** 2);
    f.push([h[0] + n * Math.cos(g) - r * Math.sin(g), h[1] + n * Math.sin(g) + r * Math.cos(g)]);
  }
  let y = s(f, 5);
  e.use(`concrete.precast`).prism(y, t - 1.2, t, { holes: [[...f].reverse()] });
  let b = [
      ...y
        .filter((e, t) => Math.cos((t / _) * Math.PI * 2) > 0.02)
        .sort((e, t) => (e[0] - t[0]) * Math.cos(g) + (e[1] - t[1]) * Math.sin(g)),
      ...O.slice(0, 14).reverse(),
    ],
    x =
      b.reduce((e, t, n) => {
        let r = b[(n + 1) % b.length];
        return e + t[1] * r[0] - t[0] * r[1];
      }, 0) > 0
        ? b
        : [...b].reverse();
  (e.use(`concrete.precast`).prism(x, t - 1.2, t - 0.012, { top: { surface: `ground.flags` } }),
    e
      .use({ surface: `paint.matt`, tint: [212, 224, 230], gloss: 0.25 })
      .face(f.map((e) => [e[0], t - 0.06, e[1]])),
    e.deck(l([y[0], y[_ >> 2], y[_ >> 1], y[(_ * 3) >> 2]], t)));
  for (let n = 0; n < _; n++) {
    let r = m(e, f[n], f[(n + 1) % _], t),
      i = u(f[n], f[(n + 1) % _]);
    (r
      .use({ surface: `plastic`, tint: [238, 240, 240] })
      .box(i / 2, -0.1, 0, i + 0.04, 1.12, 0.1, [`bottom`]),
      e.lod < 2 &&
        (r
          .use({ surface: `plastic`, tint: [236, 196, 60] })
          .box(i / 2, 0, 0.055, i, 0.16, 0.02, [`back`]),
        r
          .use({ surface: `plastic`, tint: [60, 92, 150] })
          .box(i / 2, 1.02, 0, i + 0.04, 0.06, 0.13)));
  }
  if ((e.stop([...f, f[0]], 1.05, 0.1), e.lod < 2))
    for (let n = 0; n < 8; n++) {
      let r = y[Math.floor((n / 8) * _)],
        i = e.at(r[0], t, r[1], Math.atan2(r[0] - h[0], -(r[1] - h[1])));
      (i.use({ surface: `steel.painted`, tint: [52, 52, 50] }).lathe(
        0,
        0,
        0,
        [
          [0.12, 0],
          [0.07, 7.4],
          [0, 7.42],
        ],
        8,
      ),
        i.use({ surface: `steel.painted`, tint: [52, 52, 50] }).box(0, 7.2, 0.5, 0.5, 0.12, 1.2),
        i.lamp(0, 7.12, 0.8, 0.16, [255, 236, 206], 1));
    }
  if (e.lod < 2)
    for (let t = 0; t < 26; t++) {
      let n = t / 25,
        r = -72 + 62 * n + (d(t, 1) - 0.5) * 3,
        i = 46 - 98 * n - 16 * Math.sin(n * 3.1),
        a = (r - h[0]) * Math.cos(g) + (i - h[1]) * Math.sin(g),
        o = (i - h[1]) * Math.cos(g) - (r - h[0]) * Math.sin(g);
      (a / 43) ** 2 + (o / 25) ** 2 < 1 ||
        v(e, r, p(e, 6.2 - 2.4 * n) - 0.3, i, 0.9 + 0.6 * d(t, 2), 0.8, 0.8 + 0.4 * d(t, 3), t);
    }
}
function w(e) {
  let t = y(3940, -8220),
    n = p(e, 4.45),
    r = a(
      t([
        [3908.6, -8217.4],
        [3922, -8219.6],
        [3935, -8221.8],
        [3947, -8221.2],
        [3958, -8217.4],
        [3964, -8212],
        [3968.4, -8206.6],
      ]).map(([e, t]) => [e, n, t]),
      e.lod === 0 ? 5 : 2,
    );
  for (let t = 0; t + 1 < r.length; t++) {
    let i = [r[t][0], r[t][2]],
      a = [r[t + 1][0], r[t + 1][2]],
      o = m(e, i, a, n + (t % 2) * 0.006),
      s = u(i, a);
    if (
      (o.use(`ground.timber`).box(s / 2, -0.16, 0, s + 0.14, 0.16, 3.6, [`left`, `right`]),
      o.deck([
        [-0.1, 0, 1.8],
        [s + 0.1, 0, 1.8],
        [s + 0.1, 0, -1.8],
        [-0.1, 0, -1.8],
      ]),
      e.lod !== 2)
    ) {
      for (let t of [-1.72, 1.72]) {
        if (
          (o.use({ surface: `wood.weathered` }).box(s / 2, 0.98, t, s + 0.08, 0.09, 0.16),
          o.use(h).box(0, 0, t, 0.07, 0.98, 0.07, [`top`, `bottom`]),
          e.lod === 0)
        )
          for (let e of [0.25, 0.5, 0.74])
            o.use(`steel.galvanised`).box(s / 2, e, t, s, 0.014, 0.014, [`left`, `right`]);
        o.stop(
          [
            [0, t],
            [s, t],
          ],
          1,
          0.06,
        );
      }
      if (t % 3 == 0)
        for (let e of [-1.3, 1.3])
          o.use({ surface: `wood.weathered`, tint: [170, 160, 150] }).box(
            0,
            -2.2,
            e,
            0.28,
            2.1,
            0.28,
            [`top`, `bottom`],
          );
    }
  }
}
var T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    (r(),
      i(),
      x(),
      f(),
      (T = 3768),
      (E = -8152),
      (D = y(T, E)),
      (O = D([
        [3713.9, -8093],
        [3720.9, -8093.2],
        [3727, -8094.6],
        [3734.2, -8096.9],
        [3740.5, -8100.4],
        [3745.6, -8103.9],
        [3750.7, -8107.9],
        [3759.8, -8116.4],
        [3766.1, -8121.2],
        [3773.6, -8126],
        [3781.2, -8130.4],
        [3788.6, -8133.9],
        [3795.6, -8136.6],
        [3801, -8148],
        [3804.5, -8154.1],
        [3812.6, -8151.3],
      ])),
      (k = D([
        [3814.2, -8136.1],
        [3820.4, -8136.4],
        [3820.1, -8129.3],
        [3820.7, -8120.6],
        [3806.8, -8119.5],
        [3792.9, -8116],
        [3778.8, -8109.2],
        [3765.1, -8099.7],
        [3748.3, -8083.4],
        [3739, -8075.6],
        [3731.4, -8071.5],
        [3724.4, -8069.5],
        [3710.8, -8068.8],
        [3704.9, -8069.8],
        [3707, -8093.2],
      ])),
      (A = { x: T, z: E, middle: [-2.5, -11], turn: 0.63, long: 34, wide: 14.5, level: 5.31 }),
      (j = [
        {
          id: `dana-center`,
          name: `The brick house on the Meer`,
          x: 4027,
          z: -8237.4,
          yaw: 0.205,
          radius: 24,
          height: 20,
          replaces: [1430939388],
          build: S,
        },
        {
          id: `davis-center`,
          name: `The rink at the Meer`,
          x: T,
          z: E,
          radius: 75,
          height: 16,
          replaces: [2195493420],
          build: C,
        },
        {
          id: `meer-boardwalk`,
          name: `The boardwalk on the Meer`,
          x: 3940,
          z: -8220,
          radius: 36,
          height: 4,
          build: w,
        },
      ]));
  }))();
}
function N(e, t) {
  let n = [];
  for (let r = 0; r + 1 < e.length; r++)
    for (let i = 0; i < t; i++) {
      let a = e[Math.max(0, r - 1)],
        o = e[r],
        s = e[r + 1],
        c = e[Math.min(e.length - 1, r + 2)],
        l = i / t;
      n.push(
        [0, 1, 2, 3, 4].map((e) => {
          let t =
            0.5 *
            (2 * o[e] +
              (s[e] - a[e]) * l +
              (2 * a[e] - 5 * o[e] + 4 * s[e] - c[e]) * l * l +
              (3 * o[e] - a[e] - 3 * s[e] + c[e]) * l * l * l);
          return e > 2 ? Math.max(0.01, t) : t;
        }),
      );
    }
  return (n.push(e[e.length - 1]), n);
}
function P(e, t, n, r = 12) {
  let i = e.lod === 0 ? N(n, 3) : n,
    a = e.lod === 0 ? Math.round(r * 1.35) : Math.max(5, r >> 1),
    o = e.use(t).pen(`solid`),
    s = t.surface ?? `bronze`,
    c = t.tint ?? [255, 255, 255];
  o.surface(s, t.wear ?? 0.4, t.gloss ?? 0).tint(c[0], c[1], c[2]);
  let l = 1,
    u = 0,
    d = i.map((e, t) => {
      let n = i[Math.max(0, t - 1)],
        r = i[Math.min(i.length - 1, t + 1)],
        s = r[0] - n[0],
        c = r[1] - n[1],
        d = r[2] - n[2],
        f = Math.hypot(s, c, d) || 1;
      ((s /= f), (c /= f), (d /= f));
      let p = d,
        m = -s,
        h = Math.hypot(p, m);
      (h < 0.45 ? ((p = l), (m = u)) : ((p /= h), (m /= h)),
        p * l + m * u < 0 && ((p = -p), (m = -m)),
        (l = p),
        (u = m));
      let g = c * m,
        _ = d * p - s * m,
        v = -c * p;
      return Array.from({ length: a }, (n, r) => {
        let i = (r / a) * Math.PI * 2,
          s = Math.cos(i),
          c = Math.sin(i),
          l = (p * s) / (e[3] || 0.01) + (g * c) / (e[4] || 0.01),
          u = (_ * c) / (e[4] || 0.01),
          d = (m * s) / (e[3] || 0.01) + (v * c) / (e[4] || 0.01),
          f = Math.hypot(l, u, d) || 1;
        return o.vertex(
          e[0] + p * s * e[3] + g * c * e[4],
          e[1] + _ * c * e[4],
          e[2] + m * s * e[3] + v * c * e[4],
          l / f,
          u / f,
          d / f,
          (r / a) * 1.2,
          t * 0.2,
        );
      });
    });
  for (let e = 0; e + 1 < d.length; e++)
    for (let t = 0; t < a; t++) {
      let n = (t + 1) % a;
      o.quad(d[e][t], d[e][n], d[e + 1][n], d[e + 1][t]);
    }
}
function F() {
  return (F = e(() => {}))();
}
function I(e, t, n, r, i) {
  if (e.lod === 2) return;
  let o = K.slice(t, n + 1).map(([t, n, a]) => [t - r, p(e, n), a - i]),
    s = a(o, e.lod === 0 ? 5 : 2),
    c = e.pen(`water`),
    l = e.pen(`solid`),
    f = null,
    h = null,
    g = 0;
  (l.surface(`ground.gravel`, 0.3, 0.6),
    s.forEach((n, a) => {
      let o = s[Math.max(0, a - 1)],
        u = s[Math.min(s.length - 1, a + 1)],
        p = u[0] - o[0],
        m = u[2] - o[2],
        _ = Math.hypot(p, m) || 1,
        y = 0.85 + 0.65 * d(t, a) + 0.25 * Math.sin(a * 0.9 + t) + (t === 0 && a < 4 ? 0.9 : 0),
        b = (o[1] - u[1]) / _;
      ((g += a ? Math.hypot(n[0] - s[a - 1][0], n[2] - s[a - 1][2]) : 0),
        c
          .surface(`glass.dark`)
          .tint(190, 200, 170)
          .data(0.15, 0.12, (Math.atan2(p, -m) / 6.283 + 1) % 1, b > 0.12 ? 0.95 : 0.04));
      let x = [
        c.vertex(n[0] + (m / _) * y, n[1], n[2] - (p / _) * y, 0, 1, 0, 0, g),
        c.vertex(n[0] - (m / _) * y, n[1], n[2] + (p / _) * y, 0, 1, 0, y * 2, g),
      ];
      (f && c.quad(f[1], x[1], x[0], f[0]), (f = x));
      let S = [-1.5, -0.75, 0, 0.75, 1.5].map((e) => {
        let t = Math.abs(e) > 1,
          o = 0.62 + 0.3 * d(a, e * 4);
        return (
          l.tint(190 * o, 176 * o, 150 * o).shade(t ? 1 : 0.8),
          l.vertex(
            n[0] - (m / _) * y * e,
            n[1] - (t ? -0.03 : 0.2 + 0.1 * d(a, e)),
            n[2] + (p / _) * y * e,
            0,
            1,
            0,
            n[0] + r,
            n[2] + i,
          )
        );
      });
      if (h) for (let e = 0; e < 4; e++) l.quad(h[e], h[e + 1], S[e + 1], S[e]);
      h = S;
      let C = e.lod === 0 ? 3 : 1;
      for (let t of [-1, 1])
        for (let o = 0; o < C; o++) {
          if (d(a, t, o) < 0.22 && b < 0.1) continue;
          let s = n[0] + r + (m / _) * 2 * t,
            c = n[2] + i - (p / _) * 2 * t;
          if (s > 3366 && s < 3414 && c > -7962.2) continue;
          let l = (b > 0.1 ? 0.85 : 0.34) * (0.55 + 0.9 * d(a, o, t + 5)),
            u = y + l * 0.35 + o * 0.42;
          v(
            e,
            n[0] + (m / _) * u * t + (d(a, o) - 0.5),
            n[1] - 0.1,
            n[2] - (p / _) * u * t + (d(o, a) - 0.5),
            l * 1.15,
            l,
            l * 0.95,
            a * 3 + o + t,
          );
        }
    }));
  for (let [n, r] of Object.entries(q)) {
    let r = Number(n) - t;
    if (r < 0 || r + 1 >= o.length) continue;
    let i = o[r],
      a = o[r + 1],
      s = m(e, [i[0], i[2]], [a[0], a[2]], a[1]),
      c = u([i[0], i[2]], [a[0], a[2]]) * 0.62,
      l = i[1] - a[1];
    for (let e = -3; e <= 3; e++)
      v(
        s,
        c - 0.5 + 0.3 * d(e, r),
        -0.35,
        e * 0.95,
        0.95,
        0.72,
        (l + 0.3) * (Math.abs(e) > 1 ? 1.25 : 0.92),
        e + r,
      );
    let f = s.pen(`water`, { shadow: `none` }),
      p = e.lod === 0 ? 7 : 3;
    f.surface(`glass.dark`).tint(255, 255, 255).data(0.05, 0.4, 0, 1);
    for (let e = 0; e < p; e++) {
      let t = -1.45 + (2.9 * e) / p,
        n = t + (2.9 / p) * (0.86 + 0.3 * d(e, r)),
        i = 0.15 + 0.25 * d(e, 2),
        a = l + 0.05,
        o = [
          [c - 0.5, a, t],
          [c + 0.15 + i, a - 0.1, t],
          [c + 0.45 + i, a - l * 0.5, t],
          [c + 0.55 + i, -0.05, t],
        ].map((e, r) => [
          f.vertex(e[0], e[1], n, 0.8, 0.6, 0, n, r),
          f.vertex(e[0], e[1], t, 0.8, 0.6, 0, t, r),
        ]);
      for (let e = 0; e < 3; e++) f.quad(o[e][0], o[e + 1][0], o[e + 1][1], o[e][1]);
    }
  }
}
function L(e, t, n, r = 0.25) {
  let i = e.lod === 0 ? Math.round(t / 0.24) : 4,
    a = (e) => r * (1 - ((e / t) * 2 - 1) ** 2);
  for (let r = 0; r < i; r++) {
    let o = (t * (r + 0.5)) / i;
    e.use({ surface: `wood.weathered` })
      .at(o, a(o) - 0.07, 0)
      .box(0, 0, 0, t / i - (e.lod ? 0 : 0.025), 0.08, n, [`bottom`]);
  }
  (e.deck([
    [0, 0.02, n / 2],
    [t / 2, r, n / 2],
    [t / 2, r, -n / 2],
    [0, 0.02, -n / 2],
  ]),
    e.deck([
      [t / 2, r, n / 2],
      [t, 0.02, n / 2],
      [t, 0.02, -n / 2],
      [t / 2, r, -n / 2],
    ]));
  let o = Math.max(2, Math.round(t / 1.7) + 1);
  for (let i of [-n / 2 + 0.08, n / 2 - 0.08]) {
    let n = e.use(J),
      s = (e) =>
        Array.from({ length: 5 }, (n, r) => {
          let o = -0.1 + ((t + 0.2) * r) / 4;
          return [o, a(Math.max(0, Math.min(t, o))) + e + 0.03 * Math.sin(r * 2.3), i];
        });
    (n.tube(
      [
        [-0.4, -0.22, i],
        [t / 2, r - 0.2, i],
        [t + 0.4, -0.22, i],
      ],
      0.15,
      7,
    ),
      n.tube(s(1.04), 0.07, e.lod ? 4 : 7),
      e.lod < 2 && n.tube(s(0.3), 0.05, 5));
    for (let r = 0; r < o; r++) {
      let s = (t * r) / (o - 1),
        c = a(s);
      if (
        (n.tube(
          [
            [s, c - 0.3, i],
            [s, c + 1.16, i],
          ],
          0.075,
          6,
        ),
        r + 1 < o && e.lod === 0)
      ) {
        let e = (t * (r + 1)) / (o - 1),
          l = a(e);
        (n.tube(
          [
            [s, c + 0.3, i],
            [e, l + 1, i],
          ],
          0.045,
          5,
        ),
          n.tube(
            [
              [s, c + 1, i],
              [e, l + 0.3, i],
            ],
            0.045,
            5,
          ),
          n.tube(
            [
              [(s + e) / 2, (c + l) / 2 + 0.3, i],
              [(s + e) / 2, (c + l) / 2 + 1.02, i],
            ],
            0.035,
            5,
          ));
      }
    }
    e.stop(
      [
        [0, i],
        [t, i],
      ],
      1.1,
      0.08,
    );
  }
}
function R(e) {
  let t = { surface: `iron.worn`, wear: 0.6 };
  (e.use(_).box(0, -0.3, 0.1, 1.3, 0.75, 2.6, [`bottom`]),
    e
      .at(0, 1, 0)
      .turn(0, Math.PI / 2 - 0.06)
      .use(t)
      .lathe(
        0,
        -1.15,
        0,
        [
          [0, -0.16],
          [0.09, -0.1],
          [0.08, 0],
          [0.24, 0.04],
          [0.25, 0.14],
          [0.2, 0.3],
          [0.19, 0.9],
          [0.22, 0.94],
          [0.17, 1.05],
          [0.14, 2],
          [0.18, 2.12],
          [0.17, 2.2],
          [0.08, 2.2],
          [0.08, 1.9],
          [0, 1.9],
        ],
        14,
      ));
  for (let n of [-0.42, 0.42]) {
    e.use({ surface: `wood.weathered` }).box(n, 0.45, -0.2, 0.12, 0.5, 1.9, [`bottom`]);
    for (let r of [-0.75, 0.45])
      e.at(n * 1.25, 0.62, r)
        .turn(0, 0, Math.PI / 2)
        .use(t)
        .lathe(
          0,
          -0.05,
          0,
          [
            [0.2, 0],
            [0.2, 0.1],
            [0, 0.1],
          ],
          12,
        );
  }
  e.stop(
    [
      [0, -1.2],
      [0, 1.3],
    ],
    1.5,
    0.5,
  );
}
function z(e) {
  (e.use(`ground.hex`).prism(
    [
      [-7, 6],
      [7, 6],
      [7, -6],
      [-7, -6],
    ],
    -0.5,
    0.04,
    {},
  ),
    b(
      e.use({ surface: `stone.schist`, wear: 0.4 }),
      [
        [-7, 6],
        [-7, -3],
        [-3.5, -6.4],
        [3.5, -6.4],
        [7, -3],
        [7, 6],
      ],
      0,
      0.95,
      0.55,
      _,
      { foot: 1.2 },
    ),
    R(e.at(-2.6, 0.04, -3.4, Math.PI)));
  let t = e.at(2.6, 0.04, -3.4, Math.PI);
  (t.use(_).box(0, -0.3, 0, 1.1, 0.75, 1.6, [`bottom`]),
    t
      .at(0, 0.8, 0)
      .turn(0, 1)
      .use({ surface: `iron.worn` })
      .lathe(
        0,
        -0.5,
        0,
        [
          [0, -0.1],
          [0.2, -0.04],
          [0.24, 0.1],
          [0.24, 0.8],
          [0.28, 0.86],
          [0.26, 0.96],
          [0.16, 0.96],
          [0.15, 0.6],
          [0, 0.6],
        ],
        14,
      ),
    e.use(`bronze`).at(0, 0.95, -6.35).turn(0, -0.5).box(0, 0, 0, 0.9, 0.6, 0.03));
}
function B(e) {
  (e.use(`ground.hex`).prism(
    Array.from({ length: 12 }, (e, t) => [
      Math.sin((t / 12) * 6.283) * 5.4,
      Math.cos((t / 12) * 6.283) * 5.4,
    ]),
    -0.5,
    0.04,
    {},
  ),
    b(
      e.use({ surface: `stone.schist`, wear: 0.4 }),
      Array.from({ length: 10 }, (e, t) => {
        let n = 0.6 + (t / 9) * 5.1;
        return [Math.sin(n) * 5.4, Math.cos(n) * 5.4];
      }),
      0,
      0.8,
      0.5,
      _,
      { foot: 1.2 },
    ));
}
function V(e) {
  let t = [0, 0],
    n = [86, -7299.6 + 6584.3],
    r = u(t, n),
    i = m(e, t, n, p(e, 36.62)),
    a = e.lod === 0 ? 120 : e.lod === 1 ? 40 : 1;
  if (a === 1) i.use(g).box(r / 2, -0.5, 0, r, 0.72, 2.2, [`bottom`]);
  else {
    for (let e = 0; e < a; e++)
      i.use({ ...g, tint: [205 + 45 * d(e, 1), 204 + 36 * d(e, 2), 205] }).box(
        (r * (e + 0.5)) / a,
        -0.5,
        0,
        r / a,
        0.62 + 0.12 * d(e, 3),
        2.2 + 0.3 * d(e, 4),
        [`bottom`],
      );
    if (e.lod === 0)
      for (let e = 0; e < 26; e++)
        H(
          i.at(30 + e * 9.3 + 6 * d(e, 6), 0.16, (d(e, 7) - 0.5) * 1.2, d(e, 8) * 6.28),
          e % 3 == 0,
        );
  }
}
function H(e, t) {
  let n = { surface: `cloth`, tint: [38, 38, 36], wear: 0 };
  if (
    (P(
      e,
      n,
      [
        [0, 0.12, -0.22, 0.03, 0.02],
        [0, 0.18, -0.12, 0.07, 0.06],
        [0, 0.3, 0, 0.1, 0.1],
        [0, 0.46, 0.06, 0.07, 0.08],
        [0, 0.6, 0.06, 0.035, 0.04],
        [0, 0.7, 0.08, 0.035, 0.04],
        [0, 0.72, 0.17, 0.012, 0.012],
      ],
      7,
    ),
    t)
  )
    for (let t of [-1, 1])
      (e.use(n).face([
        [t * 0.06, 0.44, 0],
        [t * 0.42, 0.5, -0.04],
        [t * 0.36, 0.24, -0.05],
        [t * 0.08, 0.2, -0.02],
      ]),
        e.use(n).face([
          [t * 0.08, 0.2, -0.03],
          [t * 0.36, 0.24, -0.06],
          [t * 0.42, 0.5, -0.05],
          [t * 0.06, 0.44, -0.01],
        ]));
}
function U(e, t) {
  let n = e.use({ surface: `bark.rough`, tint: [214, 200, 184] }),
    r = e.lod === 0 ? 12 : 7;
  if (
    (n.tube(
      [
        [0, -0.3, 0],
        [0.02, 0.5, 0.01],
        [0.08, t * 0.55, 0.03],
        [0.02, t, 0],
      ],
      0.27,
      r,
    ),
    n.lathe(
      0,
      -0.25,
      0,
      [
        [0.62, 0],
        [0.42, 0.22],
        [0.3, 0.6],
        [0.26, 0.9],
      ],
      r,
    ),
    n.tube(
      [
        [0.05, t * 0.6, 0],
        [0.5, t * 0.74, 0.16],
        [0.82, t * 0.98, 0.2],
      ],
      0.09,
      7,
    ),
    n.tube(
      [
        [0.04, t * 0.42, 0],
        [-0.4, t * 0.5, -0.22],
        [-0.56, t * 0.46, -0.4],
      ],
      0.07,
      6,
    ),
    e.lod === 0)
  )
    for (let n = 0; n < 7; n++) {
      let r = n * 0.9 + 0.5;
      e.use({ surface: `wood.weathered`, tint: [246, 214, 170] })
        .at(Math.sin(r) * 0.17, t - 0.06, Math.cos(r) * 0.17)
        .spire(0, 0, 0, 0.1, 0.07, 0.1 + 0.3 * d(n, t), 4);
    }
  e.stop(
    [
      [-0.2, 0],
      [0.2, 0],
    ],
    t,
    0.5,
  );
}
function W(e) {
  let t = p(e, 30.3),
    n = e.use({ surface: `bark.rough`, tint: [190, 180, 164] });
  (n.tube(
    [
      [-3.4, t - 0.5, 0.3],
      [-1.6, t + 0.08, 0.05],
      [0.6, t + 0.1, 0],
      [2.3, t + 0.06, -0.1],
      [4.2, t - 0.2, -0.5],
    ],
    0.17,
    e.lod ? 5 : 9,
  ),
    e.lod === 0 &&
      (n.tube(
        [
          [1.2, t + 0.1, 0],
          [1.9, t + 0.5, 0.6],
          [2.2, t + 0.95, 0.8],
        ],
        0.06,
        6,
      ),
      n.tube(
        [
          [-1, t + 0.1, 0],
          [-1.6, t + 0.35, -0.7],
          [-1.7, t + 0.2, -1.3],
        ],
        0.055,
        6,
      ),
      n.tube(
        [
          [2.3, t, -0.1],
          [2.9, t + 0.4, 0.5],
        ],
        0.05,
        5,
      )));
}
function G(e) {
  let t = p(e, 31.72);
  (e.use(`ground.timber`).box(0, t - 0.14, 1.2, 7, 0.14, 6.4, [`bottom`]),
    e.deck([
      [-3.5, t, 4.4],
      [3.5, t, 4.4],
      [3.5, t, -2],
      [-3.5, t, -2],
    ]));
  for (let n of [-3.2, 0, 3.2])
    for (let r of [0.8, 4.1])
      e.use({ surface: `wood.weathered`, tint: [170, 160, 150] }).box(
        n,
        t - 2.4,
        r,
        0.26,
        2.3,
        0.26,
        [`top`, `bottom`],
      );
  let n = [
    [-3.42, t, -1.2],
    [-3.42, t, 4.32],
    [3.42, t, 4.32],
    [3.42, t, -1.2],
  ];
  for (let r = 0; r < 3; r++) {
    let i = n[r],
      a = n[r + 1],
      o = m(e, [i[0], i[2]], [a[0], a[2]], t),
      s = u([i[0], i[2]], [a[0], a[2]]),
      c = Math.round(s / 1.7);
    for (let e = 0; e <= c; e++)
      o.use({ surface: `wood.weathered` }).box((s * e) / c, 0, 0, 0.11, 1.06, 0.11, [`bottom`]);
    if (
      (o
        .use({ surface: `wood.weathered`, tint: [226, 216, 204] })
        .box(s / 2, 1.06, 0, s + 0.16, 0.06, 0.2),
      e.lod === 0)
    )
      for (let e = 0, t = Math.round(s / 0.16); e < t; e++)
        o.use({ surface: `wood.weathered` }).box(((e + 0.5) * s) / t, 0.12, 0, 0.03, 0.84, 0.03, [
          `top`,
          `bottom`,
        ]);
    for (let e of [0.12, 0.94])
      o.use({ surface: `wood.weathered` }).box(s / 2, e, 0, s, 0.06, 0.05, [`left`, `right`]);
    o.stop(
      [
        [0, 0],
        [s, 0],
      ],
      1.1,
      0.08,
    );
  }
  let r = e.at(1.6, t + 0.86, 4.05).turn(0, -0.7);
  (r.use({ surface: `steel.painted`, tint: [58, 70, 60] }).box(0, 0, 0, 0.95, 0.62, 0.04),
    r
      .use({ surface: `panel.metal`, tint: [214, 206, 178] })
      .box(0, 0.05, 0.024, 0.85, 0.52, 0.01, [`back`]));
}
var K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (i(),
      x(),
      f(),
      (K = [
        [3340, 17.3, -7976],
        [3348, 17.2, -7976.4],
        [3353, 16.2, -7974],
        [3360, 14.95, -7968.5],
        [3369, 14.75, -7965],
        [3387, 14.5, -7963.4],
        [3398, 14.35, -7963],
        [3413, 14.15, -7957],
        [3428, 13.95, -7955],
        [3437, 13.75, -7958],
        [3456, 13.55, -7960],
        [3464, 13.35, -7962],
        [3480, 13.15, -7952],
        [3487, 12.95, -7952],
        [3501, 12.75, -7952],
        [3530, 12.05, -7972],
        [3562, 11.35, -7995],
        [3583, 10.85, -8005],
        [3594, 10.35, -8019],
        [3602, 9.85, -8036],
        [3616, 9.55, -8043],
        [3627, 9.35, -8044],
        [3639, 9.05, -8052],
        [3645, 8.75, -8063],
        [3650, 8.45, -8076],
        [3659, 8.25, -8085.4],
        [3667, 8.2, -8090.6],
        [3681, 7.9, -8097.5],
      ]),
      (q = { 1: 1, 2: 1.2, 18: 0.5, 24: 0.4 }),
      (J = { surface: `bark.rough`, tint: [196, 170, 146] }),
      (Y = (e, t, n, r, i) => ({
        id: e,
        name: `A log bridge`,
        x: t[0],
        z: t[1],
        yaw: Math.atan2(n[1] - t[1], n[0] - t[0]),
        radius: u(t, n) + 2,
        height: 3,
        build: (e) => L(e, u(t, n), r, i),
      })),
      (X = [
        [3596.6, -8170.6, 3.3],
        [3584.6, -8189.6, 4],
      ]),
      (Z = (e, t, n) => {
        let r = K[(t + n) >> 1];
        return {
          id: e,
          name: `The Loch`,
          x: r[0],
          z: r[2],
          radius: 95,
          height: 4,
          build: (e) => I(e, t, n, r[0], r[2]),
        };
      }),
      (Q = [
        Z(`loch-west`, 0, 8),
        Z(`loch-middle`, 8, 17),
        Z(`loch-east`, 17, 27),
        Y(`log-bridge-ravine`, [3456, -7958], [3455.1, -7963.6], 2.2),
        Y(`log-bridge-glen`, [3486.9, -7901], [3478.5, -7901.1], 2.4),
        Y(`log-bridge-run`, [3497.4, -7918.2], [3492.7, -7920.2], 2),
        Y(`log-bridge-pool`, [3338.8, -7979.9], [3341.9, -7973.8], 2.3, 0.3),
        Y(`log-bridge-hill`, [3210.4, -7905.5], [3201.9, -7898.6], 2.2, 0.3),
        {
          id: `fort-clinton`,
          name: `Fort Clinton`,
          x: 3972,
          z: -8038,
          yaw: 0.5,
          radius: 11,
          height: 3,
          build: z,
        },
        {
          id: `nutters-battery`,
          name: `Nutter's Battery`,
          x: 3911,
          z: -8177,
          yaw: 0.3,
          radius: 8,
          height: 3,
          build: B,
        },
        {
          id: `pond-jetty`,
          name: `The jetty on Turtle Pond`,
          x: 2681.9,
          z: -6307.4,
          yaw: 0.9,
          radius: 9,
          height: 3,
          build: G,
        },
        ...X.map(([e, t, n], r) => ({
          id: `storm-oak-` + (r + 1),
          name: `An oak the storm broke`,
          x: e,
          z: t,
          radius: 2,
          height: 5,
          build: (e) => U(e, n),
        })),
        {
          id: `turtle-log`,
          name: `The turtles' log`,
          x: 2683.5,
          z: -6231,
          yaw: 0.5,
          radius: 6,
          height: 2,
          build: W,
        },
        {
          id: `reservoir-weir`,
          name: `The dividing weir`,
          x: 3119.6,
          z: -6584.3,
          radius: 730,
          height: 3,
          build: V,
        },
      ]));
  }))();
}
export { P as a, j as c, F as i, $ as n, A as o, Q as r, M as s, X as t };
