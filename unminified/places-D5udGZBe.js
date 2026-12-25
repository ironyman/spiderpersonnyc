import { n as e, t } from "./rolldown-runtime-7wO0g93q.js";
import { P as n, mr as r, or as i, vt as a, zt as o } from "./three-DMRKJa9L.js";
import { a as s, i as c } from "./places-CYItEywJ.js";
import { d as l, l as u, n as d, t as f } from "./places-sF67dHNn.js";
import { i as p, n as m, r as h, t as g } from "./places-DqX5A0xB.js";
var _ = e({ live: () => I });
function v(e) {
  e.use({ surface: `paint.matt`, tint: [250, 252, 255], wear: 0 }).lathe(
    0,
    -0.5,
    0,
    [
      [0, 0],
      [0.5, 0.4],
      [0.42, 0.62],
      [0, 1],
    ],
    4,
  );
}
function y(e, t, n) {
  if (!A) return;
  N += e;
  let r = 0;
  for (let i of O)
    for (let a = 0; a < i.jets; a++) {
      let o = (a / i.jets) * Math.PI * 2 + 0.07,
        s = Math.sin(o),
        c = Math.cos(o);
      for (let o = 0; o < i.drops; o++, r++) {
        let l = N / i.secs + o / i.drops + a * 0.137,
          u = l - Math.floor(l),
          d = i.r0 + (i.r1 - i.r0) * u,
          f = i.y0 + (i.y1 - i.y0) * u + i.rise * 4 * u * (1 - u),
          p = (i.y1 - i.y0 + i.rise * 4 * (1 - 2 * u)) / i.secs,
          m = (i.r1 - i.r0) / i.secs;
        D.set(s * m, p, c * m);
        let h = D.length() || 1;
        S.setFromUnitVectors(E, D.divideScalar(h));
        let g = 0.035 + 0.03 * u;
        (A.set(
          r,
          x.compose(
            w.set(t.x + s * d, P + f, t.z + c * d),
            S,
            T.set(g, Math.min(0.5, 0.09 + h * 0.05), g),
          ),
        ),
          (n || u < e / i.secs) && A.jump(r));
      }
    }
  ((A.count = k), A.commit());
}
function b(e, t) {
  let n = e.use({ surface: `wood.painted`, tint: [236, 232, 220], wear: 0.2 }),
    r = e.use({ surface: `paint.gloss`, tint: [30, 30, 32] }),
    i = e.use({ surface: `wood.painted`, tint: [150, 36, 30], wear: 0.2 }),
    a = e.use(`bronze`),
    o = [
      [-0.14, 0.5],
      [0, 0.72],
      [0.14, 0.5],
      [0.16, -0.4],
      [0.1, -0.6],
      [-0.1, -0.6],
      [-0.16, -0.4],
    ];
  (i.prism(o, -0.06, 0.05, { top: !1 }),
    n.prism(o, 0.05, 0.16, {}),
    n.box(0, 0.16, -0.12, 0.2, 0.15, 0.5, [`bottom`]),
    i.box(0, 0.31, -0.12, 0.25, 0.025, 0.58),
    r.lathe(
      0,
      0.3,
      0.1,
      [
        [0.035, 0],
        [0.032, 0.42],
        [0.05, 0.45],
        [0.05, 0.48],
        [0.03, 0.48],
      ],
      t ? 6 : 12,
    ));
  for (let n of [-1, 1])
    e.at(n * 0.2, 0.1, -0.05)
      .turn(0, 0, Math.PI / 2)
      .use({ surface: `wood.painted`, tint: [150, 36, 30] })
      .lathe(
        0,
        -0.035,
        0,
        [
          [0.15, 0],
          [0.15, 0.07],
        ],
        t ? 8 : 14,
      );
  t ||
    (a.lathe(
      0,
      0.16,
      0.36,
      [
        [0.05, 0],
        [0.05, 0.06],
        [0, 0.1],
      ],
      8,
    ),
    a.tube(
      [
        [0, 0.16, 0.6],
        [0, 0.4, 0.6],
      ],
      0.008,
      5,
    ),
    r.tube(
      [
        [-0.09, 0.32, -0.36],
        [-0.09, 0.46, -0.36],
      ],
      0.008,
      4,
    ));
}
var x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I;
function L() {
  return (L = t(() => {
    (r(),
      c(),
      d(),
      u(),
      p(),
      (x = new a()),
      (S = new o()),
      (C = new n()),
      (w = new i()),
      (T = new i()),
      (E = new i(0, 1, 0)),
      (D = new i()),
      (O = [
        { r0: 0.03, y0: 0.55, r1: 0.32, y1: 0.45, rise: 2.9, secs: 1.54, jets: 9, drops: 14 },
        { r0: 0.05, y0: 0.55, r1: 0.85, y1: 0.45, rise: 2.3, secs: 1.37, jets: 16, drops: 10 },
      ]),
      (k = O.reduce((e, t) => e + t.jets * t.drops, 0)),
      (N = 0),
      (P = 0),
      f(`civic-center.steamboat`, ({ stage: e }) => {
        let t = -1,
          n = 0,
          r = [],
          i = e.ctx;
        return {
          play() {
            ((t = 0), e.sound(`whoosh`, h.x, i.world.groundY(h.x, h.z) + 0.6, h.z, 0.7));
          },
          update(a) {
            if (t < 0) return !0;
            t += a;
            let o = i.world.groundY(h.x, h.z) + 0.45,
              s = t * 0.24,
              c = Math.min(1, t / 1.5, Math.max(0, 52 - t) / 1.5),
              l = Math.cos(h.yaw),
              u = Math.sin(h.yaw),
              d = Math.sin(s) * 6.35,
              f = Math.cos(s) * 4.6,
              p = Math.cos(s) * 6.35,
              m = -Math.sin(s) * 4.6,
              g = h.x + d * l - f * u,
              _ = h.z + d * u + f * l,
              v = p * l - m * u,
              y = p * u + m * l,
              b = Math.atan2(v, -y);
            (j &&
              (S.setFromEuler(C.set(Math.sin(t * 2.1) * 0.02, -b, Math.sin(t * 1.6) * 0.03, `YXZ`)),
              (j.count = 1),
              j.set(
                0,
                x.compose(
                  w.set(g, o + Math.sin(t * 1.9) * 0.008, _),
                  S,
                  T.setScalar(Math.max(0.001, c * 1.7)),
                ),
              ),
              t < a * 2 && j.jump(0),
              j.commit()),
              (n -= a) < 0 &&
                c > 0.9 &&
                ((n = 0.32),
                r.push({
                  body: e.extra(`puff`),
                  x: g + Math.sin(b) * 0.1,
                  y: o + 1.35,
                  z: _ - Math.cos(b) * 0.1,
                  age: 0,
                })));
            for (let e = r.length - 1; e >= 0; e--) {
              let t = r[e];
              ((t.age += a),
                (t.y += a * (0.5 - t.age * 0.08)),
                (t.x += i.sky.wind.x * a * 0.25),
                (t.z += i.sky.wind.z * a * 0.25),
                t.age > 2.6
                  ? (t.body?.free(), r.splice(e, 1))
                  : t.body?.face(
                      t.x,
                      t.y,
                      t.z,
                      i.camera.quaternion,
                      0.16 + t.age * 0.24,
                      15263458,
                      0.5 * (1 - t.age / 2.6),
                      (e * 0.37) % 1,
                    ));
            }
            return t < 52 || r.length > 0;
          },
          drop() {
            for (let e of r) e.body?.free();
            j && ((j.count = 0), j.commit());
          },
        };
      }),
      f(`civic-center.loop`, ({ stage: e }) => {
        let t = [],
          n = l(`#ffcf8a`),
          r = -1;
        return {
          play() {
            r = 0;
            for (let n = 0; n < m.length * 4; n++) t.push(e.extra(`lamp`));
          },
          update(i) {
            return (
              r < 0 ||
              ((r += i),
              m.forEach(([i, a], o) => {
                let s = e.ctx.world.groundY(i, a) + 0.08,
                  c = Math.min(1, r / 2) * Math.min(1, Math.max(0, 20 - r) / 3);
                for (let e = 0; e < 4; e++) {
                  let l = r * 7 - o * 7 - 8 - e * 0.5,
                    u = l > 0 && l < 44 ? (Math.sin(l * 2.3) > -0.2 ? 1 : 0.15) : 0;
                  t[o * 4 + e]?.put(
                    i + (e % 2 ? 0.5 : -0.5),
                    s,
                    a + (e > 1 ? 0.32 : -0.32),
                    0,
                    0,
                    0,
                    0.13,
                    16777215,
                    n,
                    0.25 * c + 0.9 * u,
                  );
                }
              }),
              r < 20)
            );
          },
          drop() {
            for (let e of t) e?.free();
          },
        };
      }),
      (I = {
        enter(e) {
          (M !== e &&
            ((A = e.props.moving(`civic-center.drop`, s(e, `civic-center.drop`, v, [130]), k)),
            (j = e.props.moving(
              `civic-center.boat`,
              s(e, `civic-center.boat`, b, [14, 120], [0, 1]),
              1,
            )),
            (M = e)),
            (F = void 0));
        },
        update(e, t) {
          let n = t.camera.position,
            r = (e) => (n.x - e.x) ** 2 + (n.z - e.z) ** 2,
            i = r(h) < r(g) ? h : g,
            a = i !== F;
          (a && ((F = i), (P = t.world.groundY(i.x, i.z))),
            r(i) < 22500
              ? y(Math.min(e, 0.1), i, a || !A?.count)
              : A && A.count && ((A.count = 0), A.commit()));
        },
        leave() {
          A && ((A.count = 0), A.commit());
        },
      }));
  }))();
}
export { _ as n, L as t };
