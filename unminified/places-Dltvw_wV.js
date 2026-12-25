import { t as e } from "./rolldown-runtime-7wO0g93q.js";
import { v as t, y as n } from "./places-DOSoHGu0.js";
import { a as r, r as i, t as a } from "./places-CVef_9yH.js";
import { c as o, o as s, r as c } from "./places-FlY3865O.js";
function l(e, n) {
  let r = -59.2,
    i = 59.6,
    a = -27.4,
    o = 27.6,
    s = (e, t) => S(e, t) + 0.1;
  if (
    (e.use({ surface: `ground.gravel`, tint: [214, 204, 190], wear: 0.6 }).face([
      [r, s(r, o), o],
      [i, s(i, o), o],
      [i, s(i, a), a],
      [r, s(r, a), a],
    ]),
    n === 0)
  )
    for (let [t, n, c] of [
      [-38, 8, 13],
      [-8, -9, 15],
      [26, 10, 14],
      [44, -12, 10],
      [6, 17, 8],
      [-50, -12, 7],
    ])
      e.use({ surface: `ground.dirt`, tint: [196, 186, 172], wear: 0.5 }).face(
        Array.from({ length: 16 }, (e, l) => {
          let u = -(l / 16) * Math.PI * 2,
            d = c * (0.8 + 0.2 * Math.sin(u * 3 + t) + 0.12 * Math.sin(u * 7 + n)),
            f = Math.min(i, Math.max(r, t + Math.cos(u) * d)),
            p = Math.min(o, Math.max(a, n + Math.sin(u) * d * 0.7));
          return [f, s(f, p) + 0.012, p];
        }),
      );
  if (n === 2) t(e, _, (e, t) => e.use(v).wall(0, t, -0.5, 2.6, [], { back: !0 }));
  else {
    (t(e, _, (e, t, r) => u(e, t, r, n)),
      d(e, n),
      n === 0 && (p(e.at(14, S(14, 6) + 0.1, 6, 2.3)), p(e.at(-33, S(-33, -12) + 0.1, -12, -0.7))));
    for (let [t, n, r, i, a] of [
      [24, 10, 6.5, 3, `ground.dirt`],
      [33, 4, 5, 2.2, `ground.gravel`],
      [-14, -16, 5.5, 2.4, `ground.rock`],
      [-44, 12, 4.2, 1.7, `ground.dirt`],
    ])
      f(e, t, n, r, i, a);
    if (!n) {
      {
        let [t, n] = g(-462.6, 62);
        m(e.at(t, S(t, n), n, Math.PI / 2));
      }
      for (let t = 0; t < 9; t++)
        e.use(x).tube(
          [
            [-6 + t * 0.62 - Math.floor(t / 5) * 2.8, 0.45 + Math.floor(t / 5) * 0.55, 14],
            [-6 + t * 0.62 - Math.floor(t / 5) * 2.8, 0.45 + Math.floor(t / 5) * 0.55, 23],
          ],
          0.3,
          8,
        );
      for (let [t, n] of [
        [-52, -20],
        [48, -20],
        [2, 20],
      ]) {
        let r = e.at(t, S(t, n) + 0.1, n);
        (r.use(b).box(0, 0.35, 0, 1.5, 1, 2.2),
          r.use(x).tube(
            [
              [0, 1.3, 0],
              [0, 7.6, 0],
            ],
            0.07,
            6,
          ));
        for (let e of [-0.7, 0.7])
          (r.use(x).box(e, 7.2, 0, 0.55, 0.5, 0.3),
            r.lamp(e, 7.4, 0.2, 0.18, [255, 246, 226], 1.4));
      }
    }
  }
}
function u(e, t, n, i) {
  let o = 2.5,
    s = Math.round(t / 4.88),
    c = t / s,
    l = n === 0 ? Math.round(s * 0.7) : n === 2 ? Math.round(s * 0.35) : -1,
    u = (e) => {
      let [r, i] = _[n],
        [a, o] = _[(n + 1) % 4],
        s = e / t;
      return S(r + (a - r) * s, i + (o - i) * s);
    };
  for (let t = 0; t < s; t++) {
    let s = t * c,
      d = s + c,
      f = u(s + c / 2);
    if (t === l) {
      let t = e.use({ surface: `steel.galvanised`, wear: 0.4 });
      for (let e of [s + 0.06, s + c / 2, d - 0.06])
        t.tube(
          [
            [e, f, -0.05],
            [e, f + 2.7, -0.05],
          ],
          0.045,
          6,
        );
      (t.railing(
        [
          [s, f + 0.1, -0.05],
          [d, f + 0.1, -0.05],
        ],
        2.4,
        `mesh`,
      ),
        e.sign(s + c * 0.3, f + 1.5, 0.02, 0.9, 0.62, {
          text: `DANGER
CONSTRUCTION AREA
KEEP OUT`,
          letters: `grotesk.bold`,
          ink: [240, 240, 236],
          board: [186, 30, 32],
        }));
      continue;
    }
    let p = i === 0 && t % 3 == 1;
    if (
      (e
        .use(v)
        .wall(
          s,
          d,
          f - 0.4,
          f + o,
          p
            ? [
                {
                  x: s + c / 2 - 0.3,
                  y: f + 1.35,
                  w: 0.6,
                  h: 0.6,
                  depth: 0.04,
                  fill: `none`,
                  sill: !1,
                },
              ]
            : [],
          { back: !0, thick: 0.04 },
        ),
      p &&
        e.use({ surface: `paint.matt`, tint: [226, 222, 210], wear: 0.4 }).sweep(
          [
            [s + c / 2 - 0.36, 0],
            [s + c / 2 + 0.36, 0],
          ],
          f + 1.26,
          [
            [0, 0],
            [0.03, 0],
            [0.03, 0.07],
            [0, 0.07],
          ],
        ),
      i === 0 &&
        (e.use(y).box(s, f, -0.12, 0.09, 2.6, 0.09),
        e.use(y).tube(
          [
            [s, f + 1.9, -0.12],
            [s, f, -1.5],
          ],
          0.045,
          4,
        ),
        !p))
    ) {
      let i = (t * 7 + n * 3) % 5;
      i < 3
        ? a(e, s + 0.15, f + 0.3, c - 0.3, 2.05, 0.002)
        : i === 3
          ? r(e, s + 0.1, f + 0.2, c - 0.2, 2, 0.002, 0.5)
          : e.sign(s + c / 2, f + 1.5, 0.012, 3.6, 1, {
              text: `THE AVENUE WILL BE BACK`,
              letters: `grotesk.bold`,
              ink: [236, 234, 224],
              board: [28, 62, 46],
            });
    }
  }
  (e.use({ surface: `wood.painted`, tint: [44, 92, 68], wear: 0.5 }).sweep(
    [
      [0, 0],
      [t, 0],
    ],
    u(t / 2) + o - 0.02,
    [
      [-0.07, -0.1],
      [0.05, -0.1],
      [0.05, 0.05],
      [-0.07, 0.05],
    ],
  ),
    e.stop([
      [0, 0],
      [t, 0],
    ]));
}
function d(e, t) {
  let n = e.at(-46, S(-46, -22) + 0.1, -22);
  for (let [e, r, i] of [
    [0, 0.3, [206, 208, 204]],
    [6.4, 0.3, [52, 88, 130]],
    [0, 2.95, [52, 88, 130]],
    [6.4, 2.95, [206, 208, 204]],
  ])
    (n
      .use({ surface: `panel.metal`, tint: i, wear: 0.45 })
      .box(e, r, 0, 6.2, 2.6, 2.5, t ? [] : [`front`]),
      t === 0 &&
        n
          .at(e, r, 1.25)
          .use({ surface: `panel.metal`, tint: i, wear: 0.45 })
          .wall(-3.1, 3.1, 0, 2.6, [
            { x: -2.3, y: 0.1, w: 0.95, h: 2.05, depth: 0.05, fill: `door` },
            {
              x: 0.1,
              y: 1,
              w: 1.9,
              h: 1.05,
              depth: 0.06,
              fill: `fixed`,
              panes: [2, 1],
              glass: { room: `office`, lit: 0.8 },
            },
          ]));
  t === 0 &&
    (n.use(x).box(3.2, 2.85, 1.9, 12.6, 0.08, 1.2),
    n.use(x).railing(
      [
        [-3, 2.93, 2.48],
        [9.4, 2.93, 2.48],
      ],
      1,
      `pipe`,
    ),
    n
      .at(10.6, 0, 1.9, -Math.PI / 2)
      .use(x)
      .steps(0, 0, 0, 1, 14, 0.21, 0.24));
}
function f(e, t, n, r, i, a) {
  let o = e.use({ surface: a, wear: 0.5 }),
    s = e.lod ? 7 : 14,
    c = S(t, n) - 0.05,
    l = (e, a) => {
      let o = (a / s) * Math.PI * 2,
        l = r * e * (1 + 0.22 * Math.sin(o * 3 + t) + 0.1 * Math.cos(o * 5));
      return [
        t + Math.cos(o) * l,
        c + i * (1 - e) ** 0.8 * (1 + 0.12 * Math.sin(o * 2 + n)),
        n + Math.sin(o) * l * 0.75,
      ];
    };
  for (let e = 0; e < s; e++) {
    for (let [t, n] of [
      [1, 0.62],
      [0.62, 0.28],
    ])
      o.face([l(t, e + 1), l(t, e), l(n, e), l(n, e + 1)]);
    o.face([l(0.28, e + 1), l(0.28, e), [t, c + i, n]]);
  }
}
function p(e) {
  let t = e.use({ surface: `rubber`, tint: [60, 60, 60], wear: 0.6 }),
    n = e.use(b);
  for (let n of [-1.15, 1.15]) {
    (t.box(n, 0.12, 0, 0.6, 0.66, 3.7), t.box(n, 0, 0, 0.56, 0.9, 3));
    for (let t of [-1.2, -0.4, 0.4, 1.2])
      e.use(x)
        .at(n + Math.sign(n) * 0.3, 0.42, t)
        .turn(0, 0, Math.PI / 2)
        .lathe(
          0,
          -0.03,
          0,
          [
            [0.22, 0],
            [0.22, 0.06],
            [0, 0.06],
          ],
          10,
        );
  }
  (t.box(0, 0.8, 0, 1.4, 0.35, 1.5),
    n.box(0.25, 1.15, -0.75, 2.2, 1.25, 2.5),
    n.box(0, 2.4, -1.4, 1.9, 0.2, 0.9),
    t.box(0.3, 1.3, -2.02, 2, 0.8, 0.06));
  let r = e.at(-0.75, 1.15, 0.45);
  (r
    .use({ surface: `paint.gloss`, tint: [50, 50, 50], wear: 0.3 })
    .box(0, 1.72, 0, 1.08, 0.12, 1.65),
    n.box(-0.75, 1.15, 0.45, 1.05, 0.5, 1.6));
  for (let [e, t, n, i] of [
    [0, 0.8, 0, 1],
    [-0.52, 0, Math.PI / 2, 1.6],
    [0, -0.8, Math.PI, 1],
    [0.52, 0, -Math.PI / 2, 1.6],
  ])
    r.at(e, 0.5, t, n).glass(
      [
        [-i / 2, 0, 0],
        [i / 2, 0, 0],
        [i / 2, 1.22, 0],
        [-i / 2, 1.22, 0],
      ],
      { room: `dark` },
    );
  let i = (e, t, r) => n.tube([e, t], r, 4);
  (i([0.35, 1.9, 0.5], [0.35, 4.4, 2.6], 0.24),
    i([0.35, 4.4, 2.6], [0.35, 3.6, 4.6], 0.22),
    i([0.35, 3.85, 4.4], [0.35, 1.1, 5.5], 0.18),
    e.use({ surface: `chrome`, wear: 0.2 }).tube(
      [
        [0.35, 1.7, 1.2],
        [0.35, 3.5, 2.35],
      ],
      0.07,
      6,
    ),
    e
      .use(x)
      .at(0.35, 0.15, 5.3)
      .prism(
        [
          [-0.55, 0.1],
          [-0.35, 0.7],
          [0.35, 0.7],
          [0.55, 0.1],
          [0.45, -0.5],
          [-0.45, -0.5],
        ],
        0,
        1.05,
        { taper: -0.05 },
      ));
}
function m(e) {
  let t = e.use({ surface: `steel.brushed`, tint: [196, 198, 200], wear: 0.5 }),
    n = e.use({ surface: `paint.gloss`, tint: [30, 32, 36], wear: 0.45 });
  (t.box(0, 0, -0.12, 0.24, 1.05, 0.16), t.box(0, 1.05, -0.02, 0.78, 1.15, 0.07));
  for (let e of [-0.39, 0.39]) t.box(e, 1.05, 0.2, 0.03, 1.15, 0.46);
  (t.box(0, 2.2, 0.2, 0.84, 0.3, 0.52),
    n.box(0, 1.22, 0.1, 0.3, 0.55, 0.16),
    t.box(0.04, 1.5, 0.19, 0.13, 0.16, 0.02),
    n.tube(
      [
        [-0.19, 1.24, 0.2],
        [-0.21, 1.4, 0.22],
        [-0.19, 1.56, 0.2],
      ],
      0.035,
      6,
    ),
    n.tube(
      [
        [-0.19, 1.24, 0.2],
        [-0.15, 1, 0.24],
        [0.02, 0.96, 0.22],
        [0.1, 1.2, 0.16],
      ],
      0.011,
      5,
    ),
    e
      .at(0, 2.35, 0.47)
      .sign(0, 0, 0, 0.78, 0.24, {
        text: `TELEPHONE`,
        letters: `grotesk.caps`,
        ink: [240, 240, 236],
        board: [24, 66, 140],
        lit: `box`,
      }),
    e.sign(0, 2, 0.06, 0.62, 0.14, {
      text: `PENNSYLVANIA 9`,
      letters: `grotesk`,
      ink: [230, 230, 226],
      board: [30, 32, 36],
    }),
    e.stop(
      [
        [-0.4, 0.2],
        [0.4, 0.2],
      ],
      2.4,
      0.3,
    ));
}
var h, g, _, v, y, b, x, S, C, w;
function T() {
  return (T = e(() => {
    (n(),
      i(),
      o(),
      (h = { u: -401, v: 75.4 }),
      (g = (e, t) => [e - h.u, t - h.v]),
      (_ = [g(-460.6, 103.6), g(-341, 103.2), g(-341, 47.6), g(-460.8, 47.6)]),
      (v = { surface: `paint.matt`, tint: [38, 84, 62], wear: 0.5 }),
      (y = { surface: `wood.weathered`, tint: [170, 156, 134], wear: 0.5 }),
      (b = { surface: `paint.gloss`, tint: [226, 168, 32], wear: 0.45 }),
      (x = { surface: `iron.worn`, tint: [110, 104, 98], wear: 0.6 }),
      (S = (e, t) => 0.19 + e * 0.0064 - t * 0.0053),
      (C = s(h.u, h.v)),
      (w = {
        id: `empty-block`,
        name: `The empty block by the station`,
        x: C.x,
        z: C.z,
        yaw: c,
        radius: 68,
        height: 9,
        build: l,
      }));
  }))();
}
export { T as n, w as r, p as t };
