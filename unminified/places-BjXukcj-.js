import { n as e, t } from "./rolldown-runtime-7wO0g93q.js";
import { mr as n, vt as r } from "./three-DMRKJa9L.js";
import { a as i, i as a } from "./places-CYItEywJ.js";
import { r as o, t as s } from "./places-CHz7ZDSd.js";
var c = e({ live: () => S });
function l(e) {
  let t = e.use({ surface: `paint.gloss`, tint: [255, 255, 255], wear: 0.1 });
  (t
    .at(0, 0.66, 0)
    .turn(0, Math.PI / 2)
    .lathe(
      0,
      -0.82,
      0,
      [
        [0, 0],
        [0.15, 0.03],
        [0.25, 0.18],
        [0.27, 0.4],
        [0.23, 0.8],
        [0.27, 1.25],
        [0.24, 1.5],
        [0.12, 1.64],
        [0, 1.66],
      ],
      12,
    ),
    t.tube(
      [
        [0, 0.72, 0.58],
        [0, 1.05, 0.8],
        [0, 1.36, 0.96],
      ],
      0.14,
      8,
    ),
    t
      .at(0, 1.38, 0.86)
      .turn(0, -Math.PI / 2 - 0.5)
      .lathe(
        0,
        -0.06,
        0,
        [
          [0, 0],
          [0.12, 0.04],
          [0.13, 0.16],
          [0.08, 0.4],
          [0.075, 0.5],
          [0, 0.54],
        ],
        9,
      ));
  for (let e of [-0.05, 0.05]) t.spire(e, 1.44, 0.92, 0.05, 0.05, 0.13);
  let n = e.use({ surface: `paint.gloss`, tint: [222, 196, 120], wear: 0.1 });
  (n.tube(
    [
      [0, 1.5, 0.82],
      [0, 1.2, 0.68],
      [0, 0.95, 0.5],
    ],
    0.05,
    6,
  ),
    n.tube(
      [
        [0, 0.78, -0.78],
        [0, 0.66, -1.02],
        [0, 0.3, -1.08],
      ],
      0.055,
      6,
    ));
  for (let e of [-0.13, 0.13])
    (t.tube(
      [
        [e, 0.5, 0.6],
        [e, 0.15, 0.95],
        [e, -0.05, 0.75],
      ],
      0.06,
      6,
    ),
      t.tube(
        [
          [e, 0.45, -0.6],
          [e, 0.1, -0.5],
          [e, -0.1, -0.9],
        ],
        0.065,
        6,
      ));
  (e.use(`bronze`).tube(
    [
      [0, -0.5, 0.05],
      [0, 2.85, 0.05],
    ],
    0.025,
    6,
  ),
    e.use({ surface: `canvas`, tint: [150, 40, 52] }).box(0, 0.9, -0.05, 0.42, 0.07, 0.5));
}
function u() {
  if (g) {
    for (let e = 0; e < d; e++) {
      let t = y + (e / d) * Math.PI * 2;
      (x.makeRotationY(-t - Math.PI / 2),
        b
          .makeTranslation(
            s.x + Math.sin(t) * f,
            v + 0.35 + 0.22 * Math.sin(y * 5 + e * 2.4),
            s.z - Math.cos(t) * f,
          )
          .multiply(x),
        g.set(e, b, m[e % m.length]));
    }
    g.commit();
  }
}
var d, f, p, m, h, g, _, v, y, b, x, S;
function C() {
  return (C = t(() => {
    (n(),
      a(),
      o(),
      (d = 10),
      (f = 5.4),
      (p = 0.42),
      (m = [15122e3, 5936830, 13525078, 15789280, 7907950]),
      (h = [
        { x: 4509, z: -12127, up: 34, every: 190, last: -120 },
        { x: 4310, z: -11018, up: 18, every: 260, last: -60 },
      ]),
      (v = 0),
      (y = 0),
      (b = new r()),
      (x = new r()),
      (S = {
        enter(e) {
          (_ !== e &&
            ((g = e.props.moving(`heights.horse`, i(e, `heights.horse`, l, [30, 160], [0, 1]), d)),
            (_ = e)),
            (v = s.floor),
            (g.count = d),
            u());
        },
        update(e, t) {
          ((y = (y + e * p) % (Math.PI * 2)), u());
          let n = t.clock.now,
            r = t.rider.at;
          for (let e of h)
            n - e.last > e.every &&
              Math.hypot(r.x - e.x, r.z - e.z) < 220 &&
              ((e.last = n),
              t.bus.send(`sound`, {
                clip: `church`,
                x: e.x,
                y: t.world.groundY(e.x, e.z) + e.up,
                z: e.z,
                level: 0.8,
              }));
        },
        leave() {
          g && ((g.count = 0), g.commit());
        },
      }));
  }))();
}
export { c as n, C as t };
