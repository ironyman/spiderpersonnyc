import { n as e, t } from "./rolldown-runtime-7wO0g93q.js";
import { mr as n, vt as r } from "./three-DMRKJa9L.js";
import { a as i, i as a } from "./places-CYItEywJ.js";
import { n as o, t as s } from "./places-sF67dHNn.js";
import { c, d as l, r as u, t as d } from "./places-BufdQkf8.js";
var f = e({ live: () => N });
function p(e, t) {
  let n = e.use({ surface: `paint.gloss`, tint: [196, 28, 26], wear: 0.08 });
  if (
    (n.box(0, 0, -3.2, v, 0.25, 6),
    n.box(0, 3.75, -3.2, v, 0.25, 6),
    n.box(-2.85, 0.25, -3.2, 0.2, 3.5, 6),
    n.box(v / 2 - 0.1, 0.25, -3.2, 0.2, 3.5, 6),
    n.box(0, 0.25, -6.1, v, 3.5, 0.2),
    t)
  )
    n.box(0, 0.25, -0.3, v, 3.5, 0.1);
  else {
    (e.use({ surface: `paint.matt`, tint: [240, 238, 232] }).box(0, 0.9, -5.9, 3.4, 2.2, 0.08),
      e.use({ surface: `paint.matt`, tint: [30, 60, 150] }).box(-0.5, 1.3, -5.84, 1.2, 1.3, 0.02),
      e.use({ surface: `paint.matt`, tint: [246, 190, 40] }).box(0.7, 1.1, -5.84, 0.7, 0.9, 0.02),
      e.use(`wood.varnished`).box(0, 0.5, -3.6, 1.8, 0.1, 0.5));
    for (let t of [-0.7, 0.7]) e.use(`steel.brushed`).box(t, 0.25, -3.6, 0.08, 0.25, 0.4);
    for (let t of [-1.6, 0, 1.6])
      for (let n of [-1.6, -4.2]) e.lamp(t, 3.66, n, 0.09, [255, 236, 206], 1);
  }
}
function m(e, t) {
  let n = [
      [-0.135, 0.205],
      [-0.045, 0.215],
      [-0.03, 0.15],
      [0.02, 0.1],
      [0.09, 0.075],
      [0.135, 0.05],
      [0.145, 0],
      [-0.14, 0],
      [-0.15, 0.07],
    ],
    r = [
      [-0.152, 0.014],
      [0.16, 0.014],
      [0.165, -0.01],
      [0.15, -0.03],
      [-0.145, -0.03],
    ],
    i = [
      [0.075, 0.086],
      [0.11, 0.07],
      [0.15, 0.045],
      [0.158, 0.012],
      [0.075, 0.012],
    ],
    a = { surface: `plastic`, tint: [226, 222, 210], wear: 0.45 },
    o = { surface: `cloth`, tint: [150, 34, 36], wear: 0.4 };
  for (let s of [-1, 1]) {
    e.use({ surface: `cloth`, tint: [232, 228, 216] }).tube(
      [
        [0, 0, s * 0.012],
        [s * 0.03, -0.28, s * 0.05],
        [s * 0.045, -0.46, s * 0.08],
      ],
      0.005,
      4,
    );
    let c = e
      .at(s * 0.045, -0.62, s * 0.085, s * 0.7)
      .turn(0, 0, -0.75)
      .turn(0, Math.PI / 2);
    if (
      (c.use(a).prism(r, -0.052, 0.052, { bottom: !0 }),
      c.use(o).prism(n, -0.041, 0.041, { bottom: !0 }),
      c.use(a).prism(i, -0.045, 0.045, { bottom: !0 }),
      !t)
    ) {
      for (let e = 0; e < 4; e++)
        c.use(a).box(-0.02 + e * 0.026, -0.025, 0.145 - e * 0.019, 0.008, 0.05, 0.008);
      c.use({ surface: `cloth`, tint: [40, 36, 38] }).box(
        -0.09,
        -0.032,
        0.207,
        0.075,
        0.064,
        0.006,
      );
    }
  }
}
function h(e) {
  if (b) {
    let t = e.world.groundY(l.x, l.z) + 0.15 + S,
      n = M;
    (k.makeRotationY(Math.PI - n.yaw).setPosition(n.x, t, n.z),
      (b.count = 1),
      b.set(0, k),
      b.commit());
  }
  if (x) {
    let t = (d.a[0] + d.b[0]) / 2 + 0.6,
      n = (d.a[1] + d.b[1]) / 2 + 0.24,
      r = Math.atan2(d.b[1] - d.a[1], d.b[0] - d.a[0]);
    (k
      .makeRotationY(-r)
      .multiply(A.makeRotationX(D))
      .setPosition(t, e.world.groundY(t, n) + d.high - 0.14, n),
      (x.count = 1),
      x.set(0, k),
      x.commit());
  }
}
var g, _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N;
function P() {
  return (P = t(() => {
    (n(),
      a(),
      o(),
      c(),
      u(),
      (g = [8.4, 12.6, 16.9, 21.2, 25.4, 28.6]),
      (_ = l.yaw ?? 0),
      (v = 5.9),
      (S = g[2]),
      (C = 2),
      (w = 3),
      (T = 0),
      (E = 0),
      (D = 0),
      (O = 0),
      (k = new r()),
      (A = new r()),
      (j = (e) => () => ({ play: e, update: () => !1, drop() {} })),
      s(
        `lower-east-side.room`,
        j(() => {
          E = 1;
        }),
      ),
      s(
        `lower-east-side.sneakers`,
        j(() => {
          O += 2.6;
        }),
      ),
      (M = { x: l.x, z: l.z, yaw: Math.atan2(7.16, 638.56 - 640.52) + _ }),
      (N = {
        enter(e) {
          (y !== e &&
            ((b = e.props.moving(`les.room`, i(e, `les.room`, p, [90, 520], [0, 1]), 1)),
            (x = e.props.moving(`les.shoes`, i(e, `les.shoes`, m, [40, 110], [0, 1]), 1)),
            (y = e)),
            h(e));
        },
        update(e, t) {
          E &&= ((C = 0), (w = 0), 0);
          let n = g[C] - S;
          if (Math.abs(n) < 0.01 && Math.abs(T) < 0.02)
            ((S = g[C]),
              (T = 0),
              (w -= e),
              w <= 0 &&
                ((C = (C + 1 + (Math.floor(t.clock.now * 7.3) % (g.length - 1))) % g.length),
                (w = 6)));
          else {
            let t = Math.sign(n) * Math.min(0.9, Math.sqrt(0.7 * Math.abs(n)));
            ((T += Math.max(-0.4 * e, Math.min(0.4 * e, t - T))), (S += T * e));
          }
          ((O += (-D * 14 - O * 0.35 + Math.sin(t.clock.now * 1.1) * 0.12) * e),
            (D += O * e),
            h(t));
        },
        leave() {
          for (let e of [b, x]) e && ((e.count = 0), e.commit());
        },
      }));
  }))();
}
export { f as n, P as t };
