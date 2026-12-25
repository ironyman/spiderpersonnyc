import { n as e, t } from "./rolldown-runtime-7wO0g93q.js";
import { P as n, mr as r, or as i, vt as a, zt as o } from "./three-DMRKJa9L.js";
import { a as s, i as c } from "./places-CYItEywJ.js";
import { n as l, t as u } from "./places-sF67dHNn.js";
import {
  a as d,
  d as f,
  l as p,
  n as m,
  o as h,
  r as g,
  t as _,
  u as v,
} from "./places-BZXyWLPY.js";
var y = e({ live: () => Y });
function b(e) {
  let t = e.lod === 0,
    n = t ? 7 : 3,
    r = t ? 9 : 5;
  for (let i = 0; i < n; i++) {
    let a = (i + 0.5) / n,
      o = 0.44 - a * 0.94,
      s = 0.3 * Math.sin(0.35 + a * 2.5) ** 0.45;
    for (let n = 0; n < r; n++) {
      let a = ((n + (i % 2) / 2) / r) * Math.PI * 2,
        c = (t ? 0.17 : 0.26) * (0.85 + 0.3 * e.random());
      e.use({
        ...T,
        tint: [214 + e.random() * 18, 204 + e.random() * 16, 182 + e.random() * 16],
      }).lathe(
        Math.sin(a) * s * 0.86,
        0.66 + Math.cos(a) * s * 0.8 - c * 0.6,
        o,
        t
          ? [
              [0, 0],
              [c * 0.5, c * 0.08],
              [c * 0.76, c * 0.34],
              [c * 0.8, c * 0.62],
              [c * 0.64, c * 0.98],
              [c * 0.34, c * 1.2],
              [0, c * 1.27],
            ]
          : [
              [0, 0],
              [c * 0.78, c * 0.4],
              [0, c * 1.25],
            ],
        t ? 13 : 5,
      );
    }
  }
  e.use(T)
    .at(0, 0.66, 0.42)
    .turn(0, -Math.PI / 2)
    .lathe(
      0,
      -0.86,
      0,
      [
        [0, 0],
        [0.2, 0.05],
        [0.28, 0.25],
        [0.28, 0.62],
        [0.2, 0.82],
        [0, 0.88],
      ],
      t ? 12 : 6,
    );
  for (let n of [-0.13, 0.13])
    for (let r of [-0.3, 0.3])
      e.use(E).tube(
        [
          [n, 0, r],
          [n, 0.22, r + 0.015],
          [n * 1.05, 0.46, r],
        ],
        0.032,
        t ? 6 : 4,
      );
  e.use(T).tube(
    [
      [0, 0.72, -0.44],
      [0, 0.62, -0.54],
      [0, 0.44, -0.54],
    ],
    0.045,
    5,
  );
}
function x(e) {
  let t = e.lod === 0 ? 16 : 5;
  (e.use(T).tube(
    [
      [0, -0.08, -0.1],
      [0, 0.08, 0.1],
      [0, 0.14, 0.2],
    ],
    0.12,
    t,
  ),
    e
      .use(E)
      .at(0, 0.16, 0.16)
      .turn(0, -Math.PI / 2 - 0.35)
      .lathe(
        0,
        0,
        0,
        [
          [0, 0],
          [0.07, 0.01],
          [0.098, 0.05],
          [0.1, 0.11],
          [0.084, 0.18],
          [0.066, 0.24],
          [0.06, 0.28],
          [0.04, 0.315],
          [0, 0.325],
        ],
        t,
      ),
    e.use(T).lathe(
      0,
      0.17,
      0.19,
      [
        [0, 0],
        [0.08, 0.01],
        [0.11, 0.05],
        [0.1, 0.1],
        [0.06, 0.145],
        [0, 0.16],
      ],
      t,
    ));
  for (let t of [-1, 1])
    (e.use(E).tube(
      [
        [t * 0.08, 0.23, 0.2],
        [t * 0.2, 0.18, 0.18],
      ],
      0.026,
      5,
    ),
      e
        .use({ surface: `chrome`, tint: [30, 26, 20] })
        .upTo(0)
        ?.lathe(
          t * 0.078,
          0.165,
          0.3,
          [
            [0, 0],
            [0.014, 0.012],
            [0, 0.026],
          ],
          6,
        ));
}
function S(e, t) {
  if (!A || !j) return;
  let n = t.clock.now;
  k = Math.max(0, k - e);
  for (let r = 0; r < D.length; r++) {
    let i = D[r],
      a = O[r],
      o = k > 0 && r < 3,
      s = o ? i.gx : i.x,
      c = o ? i.gz : i.z,
      l = s - a.x,
      u = c - a.z,
      d = Math.hypot(l, u),
      f = d > 0.12 && (!o || k < 40 - r * 0.7),
      p = f ? Math.atan2(l, -u) : o ? 1.9 : i.yaw,
      m = Math.atan2(Math.sin(p - a.yaw), Math.cos(p - a.yaw));
    if (((a.yaw += m * Math.min(1, e * 4)), f)) {
      let t = Math.min(d, e * (o ? 1.7 : 0.5)) * Math.max(0, Math.cos(m));
      ((a.x += Math.sin(a.yaw) * t), (a.z -= Math.cos(a.yaw) * t), (a.way += t));
    }
    let h = o || f || Math.sin(n * 0.23 + i.off) > 0.72 ? 1 : 0;
    a.up += (h - a.up) * Math.min(1, e * 2.6);
    let g = t.world.groundY(a.x, a.z) + 0.12 + Math.abs(Math.sin(a.way * 5)) * (f ? 0.035 : 0),
      _ = a.up < 0.5 ? Math.sin(n * 5.2 + i.off) * 0.05 : 0;
    A.set(
      r,
      N.compose(
        I.set(a.x, g, a.z),
        F.setFromEuler(P.set(f ? Math.sin(a.way * 5) * 0.03 : 0, -a.yaw, 0)),
        L,
      ),
    );
    let v = 0.5 + a.up * 0.34,
      y = 0.5;
    j.set(
      r,
      N.compose(
        I.set(a.x + Math.sin(a.yaw) * y, g + v, a.z - Math.cos(a.yaw) * y),
        F.setFromEuler(
          P.set(-0.95 * (1 - a.up) + _, -a.yaw + a.up * Math.sin(n * 0.4 + i.off) * 0.4, 0),
        ),
        L,
      ),
    );
  }
  (A.commit(), j.commit());
}
function C(e) {
  if (!M || V < 0) return;
  V += e;
  let t = p.length * z;
  for (let e = 0, t = 0; e < p.length; e++) {
    let n = p[e],
      r = Math.cos(n.yaw),
      i = Math.sin(n.yaw);
    for (let e = 0; e < z; e++, t++) {
      let a = (e + 0.5) / z,
        o = Math.sin(V * 7 - Math.abs(n.n * 1.1 - 7) * 1.4 - (n.n % 2 ? a : 1 - a) * 3),
        s = V < B ? Math.max(0, o) * Math.min(1, V * 2, (B - V) * 2) : 0,
        c = (a - 0.5) * 2 * h;
      s < 0.04
        ? M.set(t, R)
        : M.set(
            t,
            N.compose(I.set(n.x + r * c, n.y + f(a) - 0.1, n.z + i * c), F.identity(), L).scale(
              H.setScalar(0.35 + s * 0.9),
            ),
            e % 3 == 0 ? 16738896 : e % 3 == 1 ? 16767120 : 8188044,
          );
    }
  }
  ((M.count = t), M.commit(), V > B && ((V = -1), (M.count = 0), M.commit()));
}
function w(e, t) {
  if (!G) return;
  K >= 0 && (K += e) > 10 && (K = -1);
  let n = t.world.groundY(m.ground[0], m.ground[1]),
    r = Math.cos(m.yaw),
    i = Math.sin(m.yaw);
  for (let e = 0; e < U.length; e++) {
    let t = U[e],
      a = ((t.open * Math.PI) / 180) * q(t.n),
      o = t.x + t.w / 2;
    G.set(
      e,
      N.compose(
        I.set(m.x + r * o, n + t.y + t.h / 2, m.z + i * o),
        F.setFromEuler(P.set(t.up ? 0 : a, -(m.yaw + Math.PI + (t.up ? a : 0)), 0)),
        W.set(t.w, t.h, 1),
      ),
    );
  }
  G.commit();
}
var T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y;
function X() {
  return (X = t(() => {
    (r(),
      c(),
      l(),
      g(),
      v(),
      (T = { surface: `cloth`, tint: [222, 212, 190], wear: 0.45 }),
      (E = { surface: `paint.matt`, tint: [58, 50, 46], wear: 0.3 }),
      (D = [
        { x: 455.5, z: -14.5, yaw: 2.4, off: 0.1, gx: 461.9, gz: -24 },
        { x: 457.6, z: -36, yaw: 0.7, off: 3.7, gx: 460.4, gz: -25.6 },
        { x: 447, z: 1.5, yaw: -1.9, off: 7.9, gx: 459.6, gz: -23.2 },
        { x: 431, z: -9.5, yaw: 1.1, off: 12.3, gx: 431, gz: -9.5 },
      ]),
      (O = D.map((e) => ({ x: e.x, z: e.z, yaw: e.yaw, up: 0, way: 0 }))),
      (k = 0),
      (A = null),
      (j = null),
      (M = null),
      (N = new a()),
      (P = new n(0, 0, 0, `YXZ`)),
      (F = new o()),
      (I = new i()),
      (L = new i(1, 1, 1)),
      (R = new a().makeScale(0, 0, 0)),
      u(`nolita.sheep`, ({ stage: e, at: t }) => {
        let n = -1;
        return {
          play() {
            ((n = 0), (k = 40), e.sound(`cowbell`, t.x - 6, t.y + 0.7, t.z, 0.5, 1.5));
          },
          update(r) {
            let i = n;
            return (
              n >= 0 && (n += r),
              n >= 0 &&
                n < 9 &&
                Math.floor(n / 1.3) !== Math.floor(i / 1.3) &&
                e.sound(
                  `cowbell`,
                  t.x - 5 + e.between(-2, 2),
                  t.y + 0.7,
                  t.z + e.between(-3, 3),
                  0.35,
                  e.between(1.4, 1.8),
                ),
              n < 40
            );
          },
          drop() {
            k = 0;
          },
        };
      }),
      (z = 12),
      (B = 14),
      (V = -1),
      (H = new i()),
      u(`nolita.festa`, () => {
        let e = -1;
        return {
          play() {
            ((e = 0), (V = 0));
          },
          update(t) {
            return (e >= 0 && (e += t), e < 15);
          },
          drop() {
            V >= 0 && (V = B);
          },
        };
      }),
      (U = _.map((e, t) => ({ ...e, n: t })).filter((e) => e.live)),
      (W = new i()),
      (G = null),
      (K = -1),
      (q = (e) => {
        let t = K - e * 0.28;
        return K < 0 || t < 0 || t > 5
          ? 1
          : t < 1.4
            ? 1 - J(t / 1.4)
            : t < 2.8
              ? 0
              : J((t - 2.8) / 2.2);
      }),
      (J = (e) => e * e * (3 - 2 * e)),
      u(`nolita.panels`, ({ stage: e, at: t }) => {
        let n = -1;
        return {
          play() {
            ((n = 0), (K = 0), e.sound(`gate`, t.x, t.y + 1, t.z, 0.5, 0.9));
          },
          update(e) {
            return (n >= 0 && (n += e), n < 10);
          },
          drop() {
            K = -1;
          },
        };
      }),
      (Y = {
        enter(e) {
          A ||
            ((A = e.props.moving(`nolita.sheep`, s(e, `nolita.sheep`, b, [11, 90]), D.length)),
            (j = e.props.moving(
              `nolita.sheep.head`,
              s(e, `nolita.sheep.head`, x, [14, 90]),
              D.length,
            )),
            (A.count = j.count = D.length),
            (M = e.props.moving(
              `nolita.lamp`,
              s(e, `nolita.lamp`, (e) => e.lamp(0, 0, 0, 0.1, [255, 255, 255], 0.45), [200]),
              p.length * z,
            )),
            (M.count = 0),
            (G = e.props.moving(
              `nolita.flap`,
              s(e, `nolita.flap`, (e) => d(e, 1, 1), [30, 160]),
              U.length,
            )),
            (G.count = U.length));
        },
        update(e, t) {
          (S(e, t), w(e, t), C(e));
        },
      }));
  }))();
}
export { y as n, X as t };
