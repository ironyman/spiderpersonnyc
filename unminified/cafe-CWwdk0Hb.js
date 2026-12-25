import { t as e } from "./rolldown-runtime-7wO0g93q.js";
function t(e, t, n, r, i, a, o = {}) {
  let s = o.side ? e.at(t, n, r).turn(0, Math.PI / 2) : e.at(t, n, r).turn(0, 0, Math.PI / 2);
  s.use({ surface: `rubber`, wear: 0.6 }).lathe(
    0,
    -a / 2,
    0,
    [
      [i * 0.62, 0.004],
      [i * 0.94, 0],
      [i, a * 0.25],
      [i, a * 0.75],
      [i * 0.94, a],
      [i * 0.62, a - 0.004],
    ],
    14,
  );
  let c = s.use({ surface: `steel.painted`, tint: o.rim ?? [170, 172, 174], wear: 0.5 });
  (c.lathe(
    0,
    -a / 2,
    0,
    [
      [0, 0.02],
      [i * 0.3, 0.02],
      [i * 0.62, 0.004],
    ],
    14,
  ),
    c.turn(0, Math.PI).lathe(
      0,
      -a / 2,
      0,
      [
        [0, 0.02],
        [i * 0.3, 0.02],
        [i * 0.62, 0.004],
      ],
      14,
    ));
}
function n(e, t, n, r, i, a, o = {}) {
  let { drop: s = r * 0.34, valance: c = 0.14, sides: l = 8, wear: u = 0.35 } = o,
    d = l;
  o.pole !== !1 &&
    e.use({ surface: `steel.painted`, tint: [196, 196, 192], wear: 0.4 }).tube(
      [
        [t, 0, n],
        [t, i - 0.04, n],
      ],
      0.02,
      7,
    );
  let f = (e, r, i) => {
      let a = (-e / d) * Math.PI * 2 + Math.PI / d;
      return [t + Math.sin(a) * r, i, n + Math.cos(a) * r];
    },
    p = i - s,
    m = r * 0.55,
    h = i - s * 0.42;
  for (let o = 0; o < d; o++) {
    let s = e.use({ surface: `canvas`, tint: a[o % a.length], wear: u }),
      l = f(o, r, p),
      d = f(o + 1, r, p),
      g = f(o, m, h),
      _ = f(o + 1, m, h),
      v = [t, i, n];
    (s.face([d, l, g, _]), s.face([_, g, v]));
    let y = s.pen(`solid`, { shadow: `none` }).shade(0.5),
      b = (e) => y.vertex(e[0], e[1] - 0.006, e[2], 0, -1, 0, e[0], e[2]);
    y.surface(`canvas`, u).tint(...a[o % a.length]);
    let x = [b(l), b(d), b(_), b(g)],
      S = b(v);
    if ((y.quad(x[0], x[1], x[2], x[3]), y.triangle(x[3], x[2], S), c && e.lod < 2)) {
      let e = (e) => [e[0], e[1] - c, e[2]],
        r = (e) => [t + (e[0] - t) * 0.995, e[1], n + (e[2] - n) * 0.995];
      (s.face([e(d), e(l), l, d]), s.face([r(e(l)), r(e(d)), r(d), r(l)]));
    }
  }
  let g = e.upTo(0);
  if (g)
    for (let e = 0; e < d; e++)
      g.use({ surface: `steel.brushed` }).tube(
        [f(e, r * 0.98, p - 0.012), f(e, m, h - 0.014), [t, i - 0.02, n]],
        0.005,
        3,
      );
}
function r(e, t, n, r, i, a, o, s, c = `plastic`) {
  let l = Math.max(1, Math.round((n - t) / o)),
    u = Math.max(1, Math.round((i - r) / o)),
    d = (n - t) / l,
    f = (i - r) / u;
  if (e.lod > 0) {
    let l = s[0];
    e.use({ surface: c, tint: l, wear: 0.2 }).face([
      [t, a(t, i) + o * 0.4, i],
      [n, a(n, i) + o * 0.4, i],
      [n, a(n, r) + o * 0.4, r],
      [t, a(t, r) + o * 0.4, r],
    ]);
    return;
  }
  let p = o * 0.56,
    m = e.pen(`solid`, { shadow: `none` }).surface(c ?? `plastic`, 0.15);
  for (let n = 0; n < l; n++)
    for (let i = 0; i < u; i++) {
      let c = t + (n + 0.5) * d + (e.random() - 0.5) * o * 0.2,
        l = r + (i + 0.5) * f + (e.random() - 0.5) * o * 0.2,
        u = a(c, l) + e.random() * o * 0.25,
        h = s[Math.floor(e.random() * s.length)],
        g = 0.85 + 0.25 * e.random();
      m.tint(h[0] * g, h[1] * g, h[2] * g).shade(0.4);
      let _ = Array.from({ length: 6 }, (e, t) => {
        let n = (t / 6) * Math.PI * 2;
        return m.vertex(
          c + Math.sin(n) * p,
          u,
          l + Math.cos(n) * p,
          Math.sin(n),
          0.15,
          Math.cos(n),
          t * 0.05,
          0,
        );
      });
      m.shade(0.95);
      let v = Array.from({ length: 6 }, (e, t) => {
        let n = (t / 6) * Math.PI * 2;
        return m.vertex(
          c + Math.sin(n) * p * 0.72,
          u + p * 0.7,
          l + Math.cos(n) * p * 0.72,
          Math.sin(n) * 0.7,
          0.7,
          Math.cos(n) * 0.7,
          t * 0.05,
          0.05,
        );
      });
      m.shade(1);
      let y = m.vertex(c, u + p * 0.98, l, 0, 1, 0, 0, 0.1);
      for (let e = 0; e < 6; e++) {
        let t = (e + 1) % 6;
        (m.quad(_[e], _[t], v[t], v[e]), m.triangle(v[e], v[t], y));
      }
    }
}
var i, a;
function o() {
  return (o = e(() => {
    ((i = (e, t, n, r = 0, i = 0) => {
      let a = [];
      for (let [o, s, c] of [
        [-1, 1, Math.PI * 1.5],
        [1, 1, 0],
        [1, -1, Math.PI * 0.5],
        [-1, -1, Math.PI],
      ])
        for (let l = 0; l <= 2; l++) {
          let u = c + (l / 2) * (Math.PI / 2);
          a.push([r + o * (e / 2 - n) + Math.sin(u) * n, i + s * (t / 2 - n) + Math.cos(u) * n]);
        }
      return a;
    }),
      (a = (e) => [e, e, e]));
  }))();
}
function s(e, t, n, r, a, o) {
  let s = e.at(t, 0, n, r),
    c = s.use({ surface: `steel.painted`, tint: a === `cane` ? [150, 112, 70] : o, wear: 0.4 });
  if (e.lod === 2) {
    (s.use({ surface: `cloth`, tint: o }).box(0, 0.42, 0, 0.42, 0.05, 0.42),
      s.use({ surface: `cloth`, tint: o }).box(0, 0.47, -0.2, 0.42, 0.4, 0.04));
    return;
  }
  let l = 0.012,
    u = e.lod ? 4 : 5;
  for (let e of [-1, 1])
    (c.tube(
      [
        [e * 0.2, 0, 0.21],
        [e * 0.18, 0.45, 0.17],
      ],
      l,
      u,
    ),
      c.tube(
        [
          [e * 0.2, 0, -0.24],
          [e * 0.18, 0.45, -0.18],
          [e * 0.19, 0.86, -0.26],
        ],
        l,
        u,
      ));
  if (
    (e.lod === 0 &&
      (c.tube(
        [
          [-0.19, 0.2, 0.19],
          [0.19, 0.2, 0.19],
        ],
        0.008,
        4,
      ),
      c.tube(
        [
          [-0.19, 0.2, -0.21],
          [0.19, 0.2, -0.21],
        ],
        0.008,
        4,
      )),
    a === `cane`)
  ) {
    let e = s.use({ surface: `cloth`, tint: o, wear: 0.3 });
    (e.prism(i(0.42, 0.4, 0.08), 0.44, 0.465, { bottom: !0 }),
      e.at(0, 0.6, -0.215).turn(0, 0.19).box(0, 0, 0, 0.4, 0.27, 0.016));
    let t = s
      .upTo(0)
      ?.at(0, 0.6, -0.215)
      .turn(0, 0.19)
      .use({ surface: `cloth`, tint: [236, 230, 214] });
    for (let e = 0; t && e < 4; e++)
      t.box(0, 0.03 + e * 0.06, 0, 0.4, 0.022, 0.0185, [`left`, `right`, `top`, `bottom`]);
    c.tube(
      [
        [-0.19, 0.86, -0.26],
        [-0.1, 0.9, -0.265],
        [0.1, 0.9, -0.265],
        [0.19, 0.86, -0.26],
      ],
      l,
      u,
    );
  } else {
    for (let t = 0; t < (e.lod ? 1 : 5); t++)
      c.box(0, 0.445, e.lod ? 0 : -0.15 + t * 0.078, 0.4, 0.014, e.lod ? 0.38 : 0.055);
    for (let e = 0; e < 3; e++)
      c.at(0, 0.58 + e * 0.1, -0.205 - e * 0.018)
        .turn(0, 0.19)
        .box(0, 0, 0, 0.38, 0.055, 0.012);
  }
}
function c(e, t, n, r, i = !0) {
  let o = e.at(t, 0, n),
    s = o.use({ surface: `iron.painted`, tint: a(34), wear: 0.4 });
  (s.tube(
    [
      [0, 0.03, 0],
      [0, 0.72, 0],
    ],
    0.028,
    7,
  ),
    s.box(0, 0, 0, 0.46, 0.03, 0.05),
    s.box(0, 0, 0, 0.05, 0.03, 0.46));
  let c = o.use({ surface: `stone.marble`, tint: r, wear: 0.2 });
  i
    ? c.lathe(
        0,
        0.72,
        0,
        [
          [0, 0],
          [0.31, 0],
          [0.32, 0.012],
          [0.31, 0.025],
          [0, 0.026],
        ],
        18,
      )
    : c.box(0, 0.72, 0, 0.62, 0.025, 0.62);
  let l = o.upTo(0);
  if (!l) return;
  let u = l.use({ surface: `paint.gloss`, tint: [238, 238, 232], wear: 0.05 });
  for (let [e, t] of [
    [0.12, 0.1],
    [-0.13, -0.08],
  ])
    (u.lathe(
      e,
      0.746,
      t,
      [
        [0, 0.002],
        [0.062, 0.004],
        [0.075, 0.014],
        [0.06, 0.008],
        [0, 0.006],
      ],
      10,
    ),
      u.lathe(
        e,
        0.752,
        t,
        [
          [0.02, 0],
          [0.036, 0.05],
          [0.033, 0.05],
          [0, 0.04],
        ],
        9,
      ));
  (l.use(`chrome`).box(0, 0.746, -0.14, 0.1, 0.07, 0.05),
    l
      .use({ surface: `paint.matt`, tint: [60, 34, 30], wear: 0.2 })
      .at(-0.1, 0.748, 0.15, 0.4)
      .box(0, 0, 0, 0.14, 0.006, 0.2));
}
function l(e, t, r, i) {
  (c(e, 0, 0, t === `cane` ? [255, 255, 255] : [150, 150, 150], t === `cane`),
    s(e, -0.62, 0.02, Math.PI / 2 - 0.1 + Math.PI, t, r),
    s(e, 0.64, -0.03, -Math.PI / 2 + 0.16 + Math.PI, t, r),
    i && n(e, 0, 0, 1.2, 2.45, i, { valance: 0.16 }));
}
function u(e, t) {
  for (let n of [1, -1]) {
    let r = e.at(0, 0, n * 0.24, n > 0 ? 0 : Math.PI).turn(0, 0.24);
    r.use({ surface: `wood.painted`, tint: t, wear: 0.5 }).box(0, 0, 0, 0.6, 0.98, 0.025);
    let i = r.upTo(1);
    if (!i) continue;
    i.use({ surface: `paint.matt`, tint: [36, 38, 40], wear: 0.4 }).box(
      0,
      0.16,
      0.0125,
      0.5,
      0.76,
      0.004,
      [`back`],
    );
    let a = i.upTo(0);
    a && a.sign(0, 0.54, 0.0168, 0.47, 0.71, { art: `menu.chalk`, board: null });
  }
}
function d(e, t, n, r = 5.2) {
  let i = 2.1,
    o = e.use({ surface: `wood.painted`, tint: t, wear: 0.62 });
  e.use({ surface: `wood.weathered`, wear: 0.5 }).box(0, 0, 0, r, 0.15, i, [`bottom`]);
  let l = (t, n, r, i) => {
    (o.box(t, 0.15, n, r, 0.82, i, [`bottom`]),
      e.use({ surface: `wood.planks`, wear: 0.3 }).box(t, 0.97, n, r + 0.04, 0.035, i + 0.04));
  };
  (l(0, -0.93, r, 0.24),
    l(-r / 2 + 0.1, 0.1, 0.2, 1.7000000000000002),
    l(r / 2 - 0.1, 0.1, 0.2, 1.7000000000000002));
  let u = e.upTo(1),
    d = e
      .upTo(0)
      ?.use({ surface: `wood.painted`, tint: [t[0] * 0.82, t[1] * 0.82, t[2] * 0.82], wear: 0.7 });
  if (d) {
    for (let e = -r / 2 + 0.12; e < r / 2; e += 0.24)
      d.box(e, 0.17, -2.1 / 2 - 0.004, 0.012, 0.78, 0.012, [`front`, `bottom`, `top`]);
    for (let e of [-1, 1])
      for (let t = -2.1 / 2 + 0.2; t < i / 2 - 0.35; t += 0.24)
        d.box(e * (r / 2 + 0.004), 0.17, t, 0.012, 0.78, 0.012, [`bottom`, `top`]);
    for (let t of [-1, 1])
      e.at(t * (r / 2 + 0.012), 0, -0.89, (-t * Math.PI) / 2)
        .use({ surface: `plastic`, tint: [236, 196, 40], gloss: 0.3 })
        .box(0, 0.3, 0, 0.1, 0.6, 0.006, [`back`]);
  }
  if (n) {
    for (let e of [-r / 2 + 0.08, 0, r / 2 - 0.08])
      for (let t of [-2.1 / 2 + 0.08, i / 2 - 0.08])
        o.box(e, 0.15, t, 0.09, 2.35, 0.09, [`bottom`, `top`]);
    for (let e of [-2.1 / 2 + 0.08, i / 2 - 0.08]) o.box(0, 2.36, e, r, 0.14, 0.05);
    e.at(0, 2.5, 0)
      .turn(0, -0.07)
      .use({ surface: `roof.tar`, wear: 0.5 })
      .box(0, 0.04, 0, r + 0.3, 0.05, 2.4);
    for (let e = -r / 2 + 0.4; u && e < r / 2; e += 0.6)
      u.use({ surface: `wood.planks` }).box(e, 2.42, 0, 0.045, 0.09, i);
    let t = e.upTo(0);
    for (let e = 0; t && e < 12; e++)
      t.lamp(
        -r / 2 + 0.3 + (e * (r - 0.6)) / 11,
        2.28 - 0.06 * Math.sin((e % 4) * 1.05),
        i / 2 - 0.14,
        0.028,
        [255, 206, 130],
        0.8,
      );
  }
  for (let t of [-1.6, 0, 1.6])
    (c(e.at(t, 0.15, -0.1), 0, 0, [220, 200, 170], !1),
      s(e.at(t, 0.15, -0.1), -0.55, 0, -Math.PI / 2, `metal`, a(44)),
      s(e.at(t, 0.15, -0.1), 0.55, 0, Math.PI / 2, `metal`, a(44)));
  for (let t of [-r / 2 + 0.05, r / 2 - 0.05])
    e.upTo(1)
      ?.use({ surface: `plastic`, tint: [240, 180, 30], gloss: 0.3 })
      .box(t, 0.25, -2.1 / 2 - 0.005, 0.08, 0.6, 0.012);
}
function f(e, t, n) {
  let r = e.use({ surface: n ? `zinc` : `terracotta`, tint: t, wear: 0.4 });
  (n
    ? (r.prism(i(0.4, 0.4, 0.02), 0, 0.49, { top: !1 }),
      r.prism(i(0.44, 0.44, 0.02), 0.44, 0.49, { holes: [i(0.36, 0.36, 0.02)] }))
    : r.lathe(
        0,
        0,
        0,
        [
          [0.15, 0],
          [0.225, 0.39],
          [0.25, 0.39],
          [0.255, 0.48000000000000004],
          [0.215, 0.48000000000000004],
          [0.21, 0.43000000000000005],
        ],
        18,
      ),
    e.use(`ground.mulch`).box(0, 0.44, 0, 0.34, 0.012, 0.34, [`bottom`]));
}
function p(e, t) {
  let n = t.fat ? 0.3 : 0.335,
    r = t.fat ? 0.034 : 0.017,
    i = [-0.5, n + r, 0],
    o = [0.54, n + r, 0],
    s = [-0.06, 0.29, 0],
    c = [-0.23, 0.74, 0],
    l = [0.37, 0.8, 0],
    u = [0.405, 0.66, 0],
    d = e.use({ surface: `steel.painted`, tint: t.frame, wear: 0.5 }),
    f = e.use({ surface: `plastic`, tint: a(30), wear: 0.5 }),
    p = e.lod > 0,
    m = p ? 14 : 22,
    g = p ? 3 : 6;
  for (let t of [i, o]) {
    e.use({ surface: `rubber`, wear: 0.6 }).tube(h(t[0], t[1], n, m), r, p ? 4 : 6);
    let i = e.upTo(0);
    if (i) {
      i.use(`steel.brushed`).tube(h(t[0], t[1], n - r - 0.008, 22), 0.008, 4);
      for (let e = 0; e < 10; e++) {
        let a = (e / 10) * Math.PI * 2;
        i.use(`steel.brushed`).tube(
          [
            [t[0], t[1], (e % 2 ? 1 : -1) * 0.025],
            [t[0] + Math.sin(a) * (n - r), t[1] + Math.cos(a) * (n - r), 0],
          ],
          0.0024,
          3,
        );
      }
      i.use(`steel.brushed`)
        .turn(0, Math.PI / 2)
        .lathe(
          t[0],
          -0.045,
          -t[1],
          [
            [0.02, 0],
            [0.02, 0.09],
          ],
          6,
        );
    }
  }
  let _ = t.fat ? 0.026 : 0.016;
  (d.tube([s, c, [-0.25, 0.8, 0]], _, g),
    d.tube([s, u], _ * 1.15, g),
    d.tube([t.fat ? [-0.16, 0.55, 0] : c, t.fat ? u : l], _, g),
    d.tube([l, u], _ * 1.2, g));
  for (let e of [-1, 1])
    (d.tube(
      [
        [s[0], s[1], e * 0.02],
        [i[0], i[1], e * 0.05],
      ],
      0.01,
      g > 3 ? 4 : 3,
    ),
      d.tube(
        [
          [c[0], c[1], e * 0.012],
          [i[0], i[1], e * 0.05],
        ],
        0.009,
        g > 3 ? 4 : 3,
      ),
      d.tube(
        [
          [u[0], u[1], e * 0.03],
          [0.46, 0.5, e * 0.045],
          [o[0], o[1], e * 0.045],
        ],
        0.011,
        g > 3 ? 4 : 3,
      ));
  (e.use(`steel.brushed`).tube(
    [
      [-0.25, 0.8, 0],
      [-0.275, 0.9, 0],
    ],
    0.013,
    4,
  ),
    f.at(-0.29, 0.9, 0).prism(
      [
        [-0.14, 0.07],
        [0.02, 0.035],
        [0.14, 0.015],
        [0.14, -0.015],
        [0.02, -0.035],
        [-0.14, -0.07],
      ],
      0,
      0.05,
      { bottom: !0 },
    ),
    f.tube([l, [0.355, 0.92, 0]], 0.016, 4),
    t.drop
      ? f.tube(
          [
            [0.44, 0.8, -0.2],
            [0.5, 0.84, -0.2],
            [0.46, 0.92, -0.2],
            [0.37, 0.92, -0.18],
            [0.37, 0.92, 0.18],
            [0.46, 0.92, 0.2],
            [0.5, 0.84, 0.2],
            [0.44, 0.8, 0.2],
          ],
          0.014,
          5,
        )
      : f.tube(
          [
            [0.27, 0.97, -0.31],
            [0.34, 0.97, -0.2],
            [0.355, 0.93, 0],
            [0.34, 0.97, 0.2],
            [0.27, 0.97, 0.31],
          ],
          0.014,
          5,
        ));
  let v = e.upTo(0);
  if (v) {
    v.use(`steel.brushed`)
      .turn(0, Math.PI / 2)
      .lathe(
        s[0],
        0.03,
        -s[1],
        [
          [0.02, 0],
          [0.09, 0.002],
          [0.09, 0.008],
          [0.02, 0.01],
        ],
        14,
      );
    for (let e of [-1, 1])
      (v.use(`steel.brushed`).tube(
        [
          [s[0], s[1], e * 0.06],
          [s[0] + e * 0.13, s[1] - e * 0.1, e * 0.08],
        ],
        0.009,
        4,
      ),
        f.box(s[0] + e * 0.13, s[1] - e * 0.1 - 0.01, e * 0.13, 0.09, 0.02, 0.08));
    (f.tube(
      [
        [s[0], s[1] + 0.085, 0.038],
        [i[0], i[1] + 0.04, 0.05],
      ],
      0.004,
      3,
    ),
      f.tube(
        [
          [s[0], s[1] - 0.085, 0.038],
          [i[0], i[1] - 0.04, 0.05],
        ],
        0.004,
        3,
      ),
      v.use({ surface: `plastic`, tint: [60, 60, 66], wear: 0.3 }).tube(
        [
          [-0.2, 0.36, 0.03],
          [-0.3, 0.3, 0.09],
          [-0.42, 0.42, 0.08],
          [-0.4, 0.6, 0.03],
        ],
        0.014,
        5,
      ));
  }
  if (t.fat) {
    (f.at(0.17, 0.42, 0).turn(0, 0, 0.79).box(0, -0.16, 0, 0.1, 0.34, 0.085),
      f.box(-0.5, 0.74, 0, 0.4, 0.02, 0.14));
    for (let e of [-1, 1])
      f.tube(
        [
          [-0.42, 0.74, e * 0.06],
          [i[0], i[1], e * 0.07],
        ],
        0.008,
        3,
      );
  }
  if (t.fat)
    for (let t of [-1, 1])
      e.use({ surface: `cloth`, tint: a(26) })
        .at(0.3, 0.97, t * 0.24)
        .turn(0, Math.PI / 2)
        .lathe(
          0,
          -0.1,
          0,
          [
            [0.03, 0],
            [0.075, 0.05],
            [0.07, 0.16],
            [0.03, 0.2],
          ],
          7,
        );
  if (t.box) {
    e.use({ surface: `canvas`, tint: t.box, wear: 0.5 }).box(-0.55, 0.77, 0, 0.44, 0.44, 0.46);
    let n = e.upTo(0);
    n &&
      (n
        .use({ surface: `canvas`, tint: [t.box[0] * 0.6, t.box[1] * 0.6, t.box[2] * 0.6] })
        .box(-0.55, 1.12, 0, 0.446, 0.02, 0.466),
      n
        .use({ surface: `plastic`, tint: [206, 210, 206], gloss: 0.3 })
        .box(-0.55, 0.92, 0, 0.444, 0.025, 0.464, [`top`, `bottom`]));
  }
  if (t.basket) {
    let t = e.use({ surface: `steel.painted`, tint: a(40) });
    if (e.lod) t.box(0.6, 0.74, 0, 0.28, 0.22, 0.36);
    else {
      for (let e of [0.74, 0.81, 0.88, 0.95])
        t.tube(
          [
            [0.48, e, -0.18],
            [0.74, e, -0.18],
            [0.74, e, 0.18],
            [0.48, e, 0.18],
            [0.48, e, -0.18],
          ],
          0.004,
          3,
        );
      for (let e = 0; e < 12; e++) {
        let n = e / 12,
          r =
            n < 0.25
              ? [0.48 + n * 1.04, 0, -0.18]
              : n < 0.5
                ? [0.74, 0, -0.18 + (n - 0.25) * 1.44]
                : n < 0.75
                  ? [0.74 - (n - 0.5) * 1.04, 0, 0.18]
                  : [0.48, 0, 0.18 - (n - 0.75) * 1.44];
        t.tube(
          [
            [r[0], 0.74, r[2]],
            [r[0], 0.95, r[2]],
          ],
          0.003,
          3,
        );
      }
      t.box(0.61, 0.735, 0, 0.26, 0.006, 0.36);
    }
  }
}
var m, h, g, _, v;
function y() {
  return (y = e(() => {
    (o(),
      (m = 0.46),
      (h = (e, t, n, r) =>
        Array.from({ length: r + 1 }, (i, a) => {
          let o = (a / r) * Math.PI * 2;
          return [e + Math.sin(o) * n, t + Math.cos(o) * n, 0];
        })),
      (g = [14, 40, 120]),
      (_ = [11, 32, 130]),
      (v = {
        cafeCane: { to: g, build: (e) => l(e, `cane`, [150, 44, 40]) },
        cafeGreen: { to: g, build: (e) => l(e, `cane`, [44, 92, 70]) },
        cafeMetal: { to: g, build: (e) => l(e, `metal`, [62, 66, 70]) },
        cafeShade: {
          to: [16, 45, 180],
          build: (e) => l(e, `metal`, [206, 206, 200], [[226, 216, 194]]),
        },
        cafeShadeRed: {
          to: [16, 45, 180],
          build: (e) => l(e, `cane`, [160, 50, 44], [[160, 40, 38]]),
        },
        chalkboard: { to: g, build: (e) => u(e, [120, 84, 52]) },
        chalkboardDark: { to: g, build: (e) => u(e, [34, 36, 38]) },
        potClay: { to: [16, 45, 150], build: (e) => f(e, [176, 104, 74], !1) },
        potZinc: { to: [16, 45, 150], build: (e) => f(e, [255, 255, 255], !0) },
        diningRed: { to: [18, 60, 300], build: (e) => d(e, [112, 46, 40], !0) },
        diningGreen: { to: [18, 60, 300], build: (e) => d(e, [42, 74, 60], !0) },
        diningOpen: { to: [18, 60, 260], build: (e) => d(e, [156, 120, 84], !1) },
        bikeBlack: { to: _, lods: [0, 1, 1], build: (e) => p(e, { frame: [34, 36, 40] }) },
        bikeRed: { to: _, lods: [0, 1, 1], build: (e) => p(e, { frame: [150, 34, 34], drop: !0 }) },
        bikeBlue: {
          to: _,
          lods: [0, 1, 1],
          build: (e) => p(e, { frame: [52, 96, 130], basket: !0 }),
        },
        bikeGreen: {
          to: _,
          lods: [0, 1, 1],
          build: (e) => p(e, { frame: [90, 120, 92], drop: !0 }),
        },
        courierOrange: {
          to: _,
          lods: [0, 1, 1],
          build: (e) => p(e, { frame: [38, 40, 44], fat: !0, box: [206, 88, 32], basket: !0 }),
        },
        courierTeal: {
          to: _,
          lods: [0, 1, 1],
          build: (e) => p(e, { frame: [52, 54, 58], fat: !0, box: [28, 120, 116] }),
        },
        courierBlack: {
          to: _,
          lods: [0, 1, 1],
          build: (e) => p(e, { frame: [60, 34, 34], fat: !0, box: [36, 38, 42], basket: !0 }),
        },
      }));
  }))();
}
export { r as a, n as c, a as i, t as l, m as n, o, y as r, i as s, v as t };
