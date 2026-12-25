import { n as e, t } from "./rolldown-runtime-7wO0g93q.js";
import { a as n, c as r, i, n as a, o, s, t as c } from "./places-DWYJKrXt.js";
var l = e({ easel: () => d, greenLady: () => f, herBox: () => p, pedicab: () => u });
function u(e, t) {
  return (n, r) => {
    let i = n.use({ surface: `paint.gloss`, tint: e, wear: 0.3 }),
      a = n.use({ surface: `steel.painted`, tint: [24, 24, 28], wear: 0.3 }),
      o = n.use({ surface: `paint.gloss`, tint: [60, 22, 26], wear: 0.3, gloss: -0.2 });
    (i.box(0, 0.42, -0.62, 1.02, 0.12, 0.95, r ? [`bottom`] : []),
      o.box(0, 0.54, -0.72, 0.94, 0.16, 0.5, [`bottom`]),
      o.at(0, 0.62, -0.96).turn(0, -0.22).box(0, 0, 0, 0.94, 0.56, 0.1));
    for (let e of [-1, 1]) i.at(e * 0.5, 0, 0).box(0, 0.5, -0.68, 0.05, 0.36, 0.72);
    let s = n.use({ surface: `cloth`, tint: e, wear: 0.3 }),
      c = r ? 3 : 8;
    for (let e = 0; e < c; e++) {
      let t = (e) => 0.02 - e * 1.25,
        n = (e) => 1.86 + Math.sin(e * Math.PI) * 0.16,
        r = e / c,
        i = (e + 1) / c;
      (s.face([
        [-0.62, n(r), t(r)],
        [0.62, n(r), t(r)],
        [0.62, n(i), t(i)],
        [-0.62, n(i), t(i)],
      ]),
        s.face([
          [0.62, n(r) - 0.02, t(r)],
          [-0.62, n(r) - 0.02, t(r)],
          [-0.62, n(i) - 0.02, t(i)],
          [0.62, n(i) - 0.02, t(i)],
        ]));
    }
    for (let e of [-1, 1])
      (s.at(e * 0.62, 0, 0).face(
        e > 0
          ? [
              [0, 1.72, 0.02],
              [0, 1.72, -1.23],
              [0, 1.86, -1.23],
              [0, 1.86, 0.02],
            ]
          : [
              [0, 1.72, -1.23],
              [0, 1.72, 0.02],
              [0, 1.86, 0.02],
              [0, 1.86, -1.23],
            ],
      ),
        a.tube(
          [
            [e * 0.5, 0.5, -1.02],
            [e * 0.58, 1.87, -1.2],
          ],
          0.014,
          4,
        ),
        a.tube(
          [
            [e * 0.5, 0.84, -0.34],
            [e * 0.58, 1.86, 0],
          ],
          0.014,
          4,
        ));
    if (
      r !== 2 &&
      (m(n, -0.62, -0.66, 0.33),
      m(n, 0.62, -0.66, 0.33),
      m(n, 0, 1.28, 0.33),
      a.tube(
        [
          [0, 0.45, -0.2],
          [0, 0.42, 0.35],
          [0, 0.74, 0.98],
          [0, 0.98, 1.02],
        ],
        0.024,
        5,
      ),
      a.tube(
        [
          [0, 0.34, 1.28],
          [0, 0.8, 1.06],
          [0, 1.06, 0.98],
        ],
        0.02,
        5,
      ),
      a.tube(
        [
          [0, 0.42, 0.35],
          [0, 0.88, 0.22],
        ],
        0.022,
        5,
      ),
      a.tube(
        [
          [-0.29, 1.08, 0.78],
          [-0.24, 1.09, 0.96],
          [0.24, 1.09, 0.96],
          [0.29, 1.08, 0.78],
        ],
        0.013,
        5,
      ),
      o.box(0, 0.88, 0.2, 0.2, 0.07, 0.26),
      a.box(0, 0.26, 0.35, 0.36, 0.03, 0.1),
      !(r > 0))
    ) {
      for (let [e, t] of [
        [-1, [255, 240, 214]],
        [1, [255, 240, 214]],
      ])
        n.lamp(e * 0.4, 0.72, -0.2, 0.05, t, 0.4);
      for (let e = 0; e <= 9; e++) n.lamp(-0.6 + (e * 1.2) / 9, 1.84, 0.035, 0.022, t, 0.5);
      n.at(0, 0.62, -1.05, Math.PI).sign(0, 0, 0.01, 0.72, 0.26, {
        text: `RIDES $`,
        letters: `grotesk.heavy`,
        ink: [255, 240, 120],
        board: [20, 20, 24],
      });
    }
  };
}
function d(e, t) {
  let n = e.use({ surface: `wood.varnished`, wear: 0.4 }),
    r = e.use({ surface: `cloth`, tint: [40, 60, 110], wear: 0.4 });
  for (let e of [-1, 1])
    n.tube(
      [
        [e * 0.38, 0, 0.22],
        [e * 0.08, 1.75, -0.06],
      ],
      0.016,
      4,
    );
  (n.tube(
    [
      [0, 0, -0.5],
      [0, 1.65, -0.08],
    ],
    0.016,
    4,
  ),
    n.box(0, 0.72, 0.13, 0.8, 0.035, 0.08));
  let i = e.at(0, 0.76, 0.12).turn(0, -0.16);
  (i.use({ surface: `wood.varnished`, tint: [200, 180, 150] }).box(0, 0, -0.012, 0.78, 0.92, 0.014),
    t < 2 &&
      (i.sign(-0.185, 0.5, 0.003, 0.33, 0.46, { art: `poster.museum` }),
      i.sign(0.185, 0.5, 0.003, 0.33, 0.46, { art: `poster.jazz` }),
      i.sign(0, 0.14, 0.003, 0.7, 0.17, {
        text: `YOUR FACE, 5 MIN`,
        letters: `marker`,
        ink: [180, 20, 30],
        board: [250, 248, 240],
      })));
  for (let [n, i] of [
    [0.75, 0.5],
    [-0.6, 0.95],
  ])
    if ((r.box(n, 0.42, i, 0.34, 0.03, 0.3), t === 0))
      for (let t of [-1, 1])
        for (let r of [-0.12, 0.12])
          e.use(`steel.brushed`).tube(
            [
              [n + t * 0.15, 0, i + r],
              [n - t * 0.13, 0.42, i + r],
            ],
            0.009,
            4,
          );
}
function f(e, t) {
  (r(
    e,
    `times-square.lady`,
    g,
    0.02,
    { surface: `stucco`, tint: h, wear: 0.15 },
    { most: t ? 1500 : 7e3 },
  ),
    t === 0 &&
      e.use({ surface: `gold`, wear: 0.1 }).lathe(
        -0.262,
        2.33,
        0.06,
        [
          [0.035, 0],
          [0.06, 0.05],
          [0.035, 0.13],
          [0, 0.2],
        ],
        10,
      ));
}
function p(e, t) {
  (e
    .use({ surface: `paint.matt`, tint: [214, 220, 214], wear: 0.5 })
    .box(0, 0, 0, 0.62, 0.42, 0.62, [`bottom`]),
    t === 0 &&
      (e.at(0, 0.2, 0.312).sign(0, 0, 0, 0.5, 0.24, {
        text: `PHOTO
$5 OR A SMILE`,
        letters: `marker`,
        ink: [20, 70, 60],
        board: null,
      }),
      e.use({ surface: `panel.metal`, tint: [200, 60, 40], wear: 0.5 }).lathe(
        0.5,
        0,
        0.36,
        [
          [0.1, 0],
          [0.13, 0.24],
          [0.12, 0.24],
          [0.09, 0.02],
          [0, 0.02],
        ],
        14,
      )));
}
var m, h, g;
function _() {
  return (_ = t(() => {
    (i(),
      (m = (e, t, n, r) => {
        let i = (e, i) => [t, r + Math.sin(e) * i, n + Math.cos(e) * i],
          a = (e) => Array.from({ length: 25 }, (t, n) => i((n / 24) * Math.PI * 2, e));
        (e.use({ surface: `rubber` }).tube(a(r - 0.02), 0.022, 5),
          e.use(`steel.brushed`).tube(a(r - 0.055), 0.012, 4));
        for (let t = 0; t < 9; t++) {
          let n = (t / 9) * Math.PI;
          e.use(`steel.brushed`).tube([i(n, r - 0.06), i(n + Math.PI, r - 0.06)], 0.003, 3);
        }
        e.use(`steel.brushed`)
          .at(t, r, n)
          .turn(0, 0, Math.PI / 2)
          .lathe(
            0,
            -0.05,
            0,
            [
              [0.03, 0],
              [0.035, 0.05],
              [0.03, 0.1],
            ],
            8,
          );
      }),
      (h = [126, 190, 168]),
      (g = () => {
        let e = [];
        for (let t = 0; t < 7; t++) {
          let r = (t / 6 - 0.5) * 2.3;
          e.push(
            n(
              [Math.sin(r) * 0.09, 1.73 + Math.cos(r) * 0.06, 0.03],
              [Math.sin(r) * 0.24, 1.75 + Math.cos(r) * 0.22, 0.03],
              0.012,
              0.004,
              0.004,
            ),
          );
        }
        return [
          ...o({
            h: 1.72,
            wear: `gown`,
            hair: `bun`,
            right: [
              [-0.16, 0.93, 0.02],
              [-0.15, 1.16, 0.03],
            ],
            left: [
              [0.17, 0.67, 0.05],
              [0.1, 0.7, 0.15],
            ],
          }),
          ...e,
          a([0, 1.71, 0.01], [0.095, 0.03, 0.105], 0.01),
          c([0.1, 1.46, 0.02], [0.12, 0.1, 0.04], 0.12, 0.2, 7, 0.03, 0.05, 0.8, 0.9),
          s([0.14, 1.24, 0.19], [0.1, 0.14, 0.02], 0.012, 0.01, 0.5, -0.3),
          n([-0.26, 1.98, 0.06], [-0.262, 2.28, 0.06], 0.026, 0.05, 0.008),
          a([-0.262, 2.32, 0.06], [0.075, 0.025, 0.075], 0.01),
        ];
      }));
  }))();
}
export { u as a, _ as i, f as n, l as o, p as r, d as t };
