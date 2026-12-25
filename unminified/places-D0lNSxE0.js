import { n as e, t } from "./rolldown-runtime-7wO0g93q.js";
import { P as n, mr as r, or as i, vt as a, zt as o } from "./three-DMRKJa9L.js";
import { a as s, i as c } from "./places-CYItEywJ.js";
import { $ as l, X as u } from "./places-Daiy7iih.js";
import { n as d, t as f } from "./places-sF67dHNn.js";
import { c as p, d as m } from "./places-BI8bo-bs.js";
import { a as h, n as g, o as _, s as v, t as y } from "./places-AVfdR35c.js";
var b = e({ LOG: () => P, live: () => te });
function x(e) {
  let t = { surface: `stone.granite`, tint: [96, 98, 66], gloss: 0.5, wear: 0.2 },
    n = { surface: `rubber`, tint: [196, 208, 120] },
    r = { surface: `paint.matt`, tint: [176, 62, 42] };
  (e.use(t).dome(0, 0.04, 0, 0.125, 0.1, { sides: e.lod ? 7 : 14 }),
    e.use({ surface: `paint.matt`, tint: [196, 172, 90] }).lathe(
      0,
      0.02,
      0,
      [
        [0, 0],
        [0.13, 0.01],
        [0.135, 0.03],
        [0.12, 0.035],
      ],
      e.lod ? 7 : 14,
    ),
    h(
      e,
      n,
      [
        [0, 0.05, 0.1, 0.03, 0.028],
        [0, 0.09, 0.17, 0.025, 0.024],
        [0, 0.12, 0.21, 0.03, 0.026],
        [0, 0.115, 0.25, 0.01, 0.01],
      ],
      8,
    ));
  for (let t of [-1, 1]) {
    e.use(r).box(t * 0.026, 0.11, 0.205, 0.008, 0.014, 0.03);
    for (let r of [-0.09, 0.08])
      e.use(n).tube(
        [
          [t * 0.09, 0.04, r],
          [t * 0.16, 0.015, r + 0.03],
        ],
        0.02,
        5,
      );
  }
}
function S() {
  if (!I) return;
  let e = Math.cos(P.yaw),
    t = Math.sin(P.yaw);
  for (let n = 0; n < F.length; n++) {
    let [r, i, a] = F[n],
      o = L < 0 ? 0 : L - n * 0.42,
      s = N(0, 0.8, o),
      c = L < 0 ? 0 : N(46 + n * 3, 50 + n * 3, L),
      l = s * (1 - c),
      u = N(0.55, 1, o) * (1 - c),
      d = l * 0.75;
    (k.set(
      P.x + e * r - t * d,
      P.y + 0.27 - l * 0.2 - u * 0.35 - 0.12 * l * l,
      P.z + t * r + e * d,
    ),
      M.set(l * 0.7, -(P.yaw + Math.PI + i * (1 - l)), 0),
      j.setScalar(a),
      I.set(n, O.compose(k, A.setFromEuler(M), j)));
  }
  ((I.count = F.length), I.commit(), j.setScalar(1));
}
function C(e) {
  h(e, K, Y, 12);
  let t = e.pen(`solid`, { shadow: `none` }),
    n = e.lod === 0 ? 19 : 7,
    r = e.lod === 0 ? 22 : 10,
    i = e.lod === 0 ? 0.034 : 0.08;
  t.surface(`cloth`, 0.2);
  for (let e = 0; e < n; e++)
    for (let a = 0; a < r; a++) {
      let o = 0.71 - (e / n) * 0.62,
        s = Y.findIndex((e) => e[1] > o),
        c = Y[Math.max(0, s - 1)],
        l = Y[s],
        u = (o - c[1]) / (l[1] - c[1]),
        d = (e) => c[e] + (l[e] - c[e]) * u,
        f = ((a + (e % 2) * 0.5) / r) * 6.283,
        m = Math.sin(f),
        h = Math.cos(f),
        g = 1.03,
        _ = m * d(3) * g,
        v = d(2) + h * d(4) * g,
        y = h > 0.45 && o < 0.53,
        b = i * (0.8 + 0.5 * p(a, e)),
        x = 0.72 + 0.5 * p(e, a);
      if (h > 0.55 && o > 0.55) continue;
      let S = y ? [188, 160, 122] : [122, 96, 70],
        C = (e, n, r, i) => (
          t.tint(S[0] * x * i, S[1] * x * i, S[2] * x * i),
          t.vertex(_ + h * e + m * r, o + n, v - m * e + h * r, m, 0.25, h, e, n)
        ),
        w = [C(-b * 0.55, 0, 0, 0.8), C(b * 0.55, 0, 0, 0.8)],
        T = [C(-b * 0.4, -b, 0.008, 1.1), C(b * 0.4, -b, 0.008, 1.1)],
        E = C(0, -b * 1.5, 0.006, 0.55);
      (t.quad(T[0], T[1], w[1], w[0]), t.triangle(T[0], E, T[1]));
      let D = C(-b * 0.08, -b * 0.2, 0.007, 0.3),
        O = C(b * 0.08, -b * 0.2, 0.007, 0.3),
        k = C(0, -b * 1.35, 0.013, 0.3);
      t.triangle(D, k, O);
    }
  for (let t of [-1, 1]) {
    (h(
      e,
      q,
      [
        [t * 0.1, 0.02, -0.16, 0.02, 0.03],
        [t * 0.14, 0.14, -0.08, 0.035, 0.1],
        [t * 0.158, 0.3, -0.01, 0.035, 0.12],
        [t * 0.14, 0.44, 0.01, 0.03, 0.08],
        [t * 0.11, 0.5, 0.01, 0.02, 0.03],
      ],
      9,
    ),
      e
        .use(q)
        .at(t * 0.075, 0.71, 0.06)
        .turn(0, 0, -t * 0.35)
        .spire(0, 0, 0, 0.045, 0.035, 0.13, 4));
    let n = e.at(t * 0.062, 0.612, 0.146, t * 0.28).turn(0, -Math.PI / 2);
    (n.use(J).lathe(
      0,
      0,
      0,
      [
        [0.072, -0.03],
        [0.07, 0.008],
        [0.048, 0.018],
        [0, 0.019],
      ],
      16,
    ),
      n.use(q).lathe(
        0,
        0,
        0,
        [
          [0.078, -0.03],
          [0.078, 0.002],
          [0.07, 0.006],
        ],
        16,
      ),
      n.use({ surface: `paint.gloss`, tint: [232, 128, 28] }).lathe(
        0,
        0.012,
        0,
        [
          [0.036, 0],
          [0.03, 0.014],
          [0, 0.02],
        ],
        12,
      ),
      n.use({ surface: `paint.gloss`, tint: [12, 11, 11] }).lathe(
        0,
        0.028,
        0,
        [
          [0.018, 0],
          [0.014, 0.006],
          [0, 0.007],
        ],
        10,
      ));
    for (let n of [-0.02, 0.012, 0.044])
      e.use({ surface: `cloth`, tint: [150, 120, 84] }).tube(
        [
          [t * 0.07 + n * 0.6, 0.05, 0.08],
          [t * 0.07 + n, 0, 0.15],
          [t * 0.07 + n, -0.07, 0.17],
        ],
        0.013,
        5,
      );
  }
  e.use(q).at(0, 0.605, 0.168).turn(0, -2.5).spire(0, 0, 0, 0.034, 0.04, 0.075, 4);
}
function w(e) {
  for (let t of [1, -1]) {
    let n = (n, r, i) => {
      let a = n.map(([e, t]) => [e, i + 0.03 * Math.sin(e * 3), t]);
      e.use(r).face(t > 0 ? a : [...a].reverse());
    };
    (n(
      [
        [0, 0.16],
        [0, -0.2],
        [0.42, -0.26],
        [0.46, 0.2],
      ],
      K,
      0.002 * t,
    ),
      n(
        [
          [0.46, 0.2],
          [0.42, -0.26],
          [0.72, -0.22],
          [0.74, 0.16],
        ],
        K,
        0.004 * t,
      ));
    for (let e = 0; e < 5; e++)
      n(
        [
          [0.72, 0.15 - e * 0.07],
          [0.7, 0.08 - e * 0.07],
          [0.94 - e * 0.05, 0.02 - e * 0.08],
          [0.97 - e * 0.05, 0.08 - e * 0.08],
        ],
        q,
        (0.006 + e * 0.002) * t,
      );
    for (let e = 0; e < 4; e++)
      n(
        [
          [0.1 + e * 0.15, -0.05],
          [0.1 + e * 0.15, -0.09],
          [0.2 + e * 0.15, -0.09],
          [0.2 + e * 0.15, -0.05],
        ],
        q,
        0.008 * t,
      );
  }
}
function T() {
  if (!V || !H) return;
  let e = W ? z : R,
    t = W ? R : z,
    n = U < 0 ? 0 : N(0.5, 7.5, U);
  Math.hypot(t.x - e.x, t.z - e.z);
  let r = Math.sin(n * Math.PI) * -2.6,
    i = U < 0 ? 0 : N(0, 0.5, U) * (1 - N(7.3, 7.9, U)),
    a = Math.atan2(t.x - e.x, -(t.z - e.z));
  k.set(e.x + (t.x - e.x) * n, G + e.y + (t.y - e.y) * n + r + i * 0.25, e.z + (t.z - e.z) * n);
  let o = i * Math.sin(U * 9) * (0.25 + 0.55 * (1 - N(1.5, 3, U) * (1 - N(6.2, 7.2, U)))),
    s = Math.atan2(B.x - k.x, -(B.z - k.z)),
    c = Math.atan2(Math.sin(a - s), Math.cos(a - s));
  (M.set(-i * 1.15, -(s + c * i), 0),
    j.setScalar(1.25),
    V.set(0, O.compose(k, A.setFromEuler(M), j)),
    (V.count = 1),
    V.commit(),
    (H.count = i > 0.02 ? 2 : 0));
  for (let e of [0, 1])
    (M.set(0, -a + Math.PI * e + (1 - i) * 0, 1 * (o - (1 - i) * 1.5)),
      j.set(1.25 * (0.35 + 0.65 * i), 1.25, 1.25 * (e ? -1 : 1)),
      (k.y += e ? 0 : 0.42),
      H.set(e, O.compose(k, A.setFromEuler(M), j)));
  (H.commit(), j.setScalar(1));
}
function E(e) {
  Q = e;
  for (let t = 0; t < X; t++) {
    let n = e.actor(),
      r = t % 5 == 1,
      i = r ? t - 1 : t,
      a = p(i, 3);
    ((n.member = Math.floor(p(t, 1) * e.cast.members.length)),
      (n.look = Math.floor(p(t, 2) * 32)),
      $.push({
        actor: n,
        angle: p(i, 5) * 6.283 + (r ? 0.012 : 0),
        speed: 1.3 + 3.4 * a,
        lane: 0.93 - 0.42 * a - (r ? 0.06 : 0),
        beat: p(i, 6),
        behind: p(t, 7) < 0.35,
      }));
  }
}
function D(e, t) {
  if (!Q) return;
  let n = t.eye ?? t.camera.position,
    r = Math.hypot(n.x - _.x, n.z - _.z) > Z,
    i = Math.cos(_.turn),
    a = Math.sin(_.turn);
  for (let n of $) {
    let o = n.actor;
    if (r || t.sky.hour < 8 || t.sky.hour > 22) {
      o.here = !1;
      continue;
    }
    let s = _.long * n.lane - 1,
      c = _.wide * n.lane - 0.6,
      l = Math.sin(n.angle),
      u = Math.cos(n.angle),
      d = s * u,
      f = -c * l,
      p = Math.hypot(d, f);
    ((n.angle += (n.speed * e) / p), n.angle > 6.2832 && (n.angle -= 6.2832));
    let m = n.beat + e * (0.34 + n.speed * 0.07),
      h = Math.sin(m * 6.283) * (0.1 + 0.05 * n.speed);
    n.beat = m - Math.floor(m);
    let g = s * l - (f / p) * h,
      v = c * u + (d / p) * h,
      y = (d * i - f * a) / p,
      b = (d * a + f * i) / p;
    ((o.x = _.x + _.middle[0] + g * i - v * a),
      (o.z = _.z + _.middle[1] + g * a + v * i),
      (o.y = _.level),
      (o.yaw = Math.atan2(y, -b) + Math.cos(n.beat * 6.283) * 0.16),
      (o.pitch = -0.05 - 0.03 * n.speed),
      (o.lean =
        -Math.min(0.24, (n.speed * n.speed * s * c) / (p * p * p) / 9.8) +
        Math.cos(n.beat * 6.283) * 0.05));
    let x = o.row,
      S = Q.row(n.speed > 2.6 ? `walk.rushed` : `walk.neutral`, n.beat);
    ((o.rate = Math.min(1, Math.abs(S - x))),
      (o.row = S),
      (o.other = Q.row(n.behind ? `stand.armsbehindback` : `stand.neutral`, n.beat * 0.2)),
      (o.arms = n.behind ? 0.92 : 0.35),
      (o.legs = 0.18),
      o.here || ((o.here = !0), (o.jumped = !0)));
  }
}
var O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q, ee, $, te;
function ne() {
  return (ne = t(() => {
    (r(),
      c(),
      d(),
      u(),
      v(),
      g(),
      m(),
      (O = new a()),
      (k = new i()),
      (A = new o()),
      (j = new i(1, 1, 1)),
      (M = new n(0, 0, 0, `YXZ`)),
      (N = (e, t, n) => {
        let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
        return r * r * (3 - 2 * r);
      }),
      (P = { x: 2683.5, z: -6231, yaw: 0.5, y: 30.3 }),
      (F = [
        [-1.6, 0.3, 1],
        [-1.05, -0.25, 0.8],
        [-0.45, 0.5, 1.15],
        [0.2, 0.1, 0.9],
        [0.75, -0.5, 1.05],
        [1.35, 0.25, 0.75],
        [1.8, 0.6, 0.95],
      ]),
      (I = null),
      (L = -1),
      (R = new i(y[0][0], y[0][2] + 0.12, y[0][1])),
      (z = new i(y[1][0], y[1][2] + 0.12, y[1][1])),
      (B = { x: 3591, z: -8179 }),
      (V = null),
      (H = null),
      (U = -1),
      (W = 0),
      (G = 0),
      (K = { surface: `cloth`, tint: [128, 104, 78], wear: 0.4 }),
      (q = { surface: `cloth`, tint: [58, 46, 36], wear: 0.4 }),
      (J = { surface: `cloth`, tint: [170, 142, 106], wear: 0.3 }),
      (Y = [
        [0, 0.02, -0.2, 0.07, 0.02],
        [0, 0.06, -0.1, 0.1, 0.07],
        [0, 0.2, 0, 0.16, 0.15],
        [0, 0.38, 0.03, 0.17, 0.15],
        [0, 0.5, 0.03, 0.145, 0.125],
        [0, 0.6, 0.035, 0.145, 0.13],
        [0, 0.7, 0.03, 0.11, 0.1],
        [0, 0.755, 0.03, 0.02, 0.02],
      ]),
      (X = 22),
      (Z = 190),
      (Q = null),
      (ee = 0),
      ($ = []),
      (te = {
        enter(e) {
          ((I ??= e.props.moving(
            `park-north.turtle`,
            s(e, `park-north.turtle`, x, [12, 60]),
            F.length,
          )),
            (V ??= e.props.moving(`park-north.owl`, s(e, `park-north.owl`, C, [30, 170]), 1)),
            (H ??= e.props.moving(
              `park-north.wing`,
              s(e, `park-north.wing`, w, [40, 170], [0, 0]),
              2,
            )),
            (G = e.world.groundY(R.x, R.z)),
            (L = -1),
            (U = -1),
            S(),
            T(),
            Q ||
              l((e) => {
                Q || E(e);
              }),
            f(`park-north.turtles`, () => ({
              play() {
                L < 0 && (L = 0);
              },
              update(t) {
                if (L < 0) return !1;
                let n = L;
                L += t;
                for (let t = 0; t < F.length; t++) {
                  let r = t * 0.42 + 0.62;
                  n < r &&
                    L >= r &&
                    e.bus.send(`sound`, {
                      clip: `splash`,
                      x: P.x,
                      y: P.y,
                      z: P.z,
                      level: 0.35,
                      rate: 1.5 + 0.1 * t,
                    });
                }
                return (L > 72 && (L = -1), S(), L >= 0);
              },
              drop() {
                ((L = -1), S());
              },
            })),
            f(`park-north.owl`, () => ({
              play() {
                U < 0 && (U = 0);
              },
              update(e) {
                return U < 0 ? !1 : ((U += e), U > 8 && ((U = -1), (W = 1 - W)), T(), U >= 0);
              },
              drop() {
                ((U = -1), T());
              },
            })));
        },
        update(e, t) {
          if ((D(e, t), U < 0 && ++ee % 12 == 0)) {
            let e = t.world.groundY(R.x, R.z);
            Math.abs(e - G) > 0.01 && ((G = e), T());
          }
        },
        leave() {
          for (let e of $) e.actor.here = !1;
        },
      }));
  }))();
}
export { b as n, ne as t };
