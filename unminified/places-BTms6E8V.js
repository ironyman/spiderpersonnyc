import { n as e, t } from "./rolldown-runtime-7wO0g93q.js";
import { P as n, mr as r, or as i, vt as a, zt as o } from "./three-DMRKJa9L.js";
import { a as s, i as c } from "./places-CYItEywJ.js";
import { n as l, t as u } from "./places-sF67dHNn.js";
function d(e) {
  let t = [0, 0.95, 0],
    n = [0, -1.5, 0],
    r = [-1.05, 0.2, -0.12],
    i = [1.05, 0.2, -0.12],
    a = [0, 0.2, 0.1];
  [
    [a, i, t],
    [a, t, r],
    [a, r, n],
    [a, n, i],
  ].forEach(([t, n, r], i) => {
    let a = e.use({ surface: `cloth`, tint: m[i], wear: 0.1 });
    (a.face([t, n, r]),
      a.face([
        [t[0], t[1], t[2] - 0.01],
        [r[0], r[1], r[2] - 0.01],
        [n[0], n[1], n[2] - 0.01],
      ]));
  });
  let o = e.use(`wood.varnished`);
  (o.tube(
    [
      [0, 0.95, -0.02],
      [0, 0.2, 0.07],
      [0, -1.5, -0.02],
    ],
    0.012,
    4,
  ),
    o.tube([r, [0, 0.2, 0.06], i], 0.012, 4));
}
function f(e) {
  for (let t of [1, -1]) {
    let n = e.use({ surface: `cloth`, tint: t > 0 ? [224, 62, 48] : [250, 206, 70] });
    (n.face([
      [0, 0, 0],
      [t * 0.26, -0.1 * t, 0.02],
      [t * 0.26, 0.1 * t, 0.02],
    ]),
      n.face([
        [0, 0, -0.01],
        [t * 0.26, 0.1 * t, 0.01],
        [t * 0.26, -0.1 * t, 0.01],
      ]));
  }
}
var p, m, h;
function g() {
  return (g = t(() => {
    ((p = { x: -1322, z: 316, rail: 1.05, line: 36 }),
      (m = [
        [224, 62, 48],
        [250, 206, 70],
        [40, 96, 160],
        [250, 206, 70],
      ]),
      (h = (e) =>
        e.use({ surface: `cloth`, tint: [232, 232, 226] }).tube(
          [
            [0, 0, 0],
            [0, 1, 0],
          ],
          0.008,
          3,
        )));
  }))();
}
var _ = e({ live: () => P });
function v(e, t) {
  let n = Math.sin(e * 0.37) * 0.16 + Math.sin(e * 0.83 + 1) * 0.06,
    r = 0.6 + Math.sin(e * 0.29 + 2) * 0.07,
    i = w > 0 ? (1 - w) * Math.PI * 4 : 0,
    a = Math.sin(Math.min(1, 1 - w) * Math.PI) * 5,
    o = Math.cos(r) * p.line,
    s = 1.42 + n;
  (k.set(p.x, C + p.rail, p.z),
    O.set(
      p.x + Math.sin(s) * o + (w > 0 ? Math.sin(i) * a * 0.2 : 0),
      k.y + Math.sin(r) * p.line + (w > 0 ? (Math.cos(i) - 1) * a * 0.5 : 0),
      p.z - Math.cos(s) * o + (w > 0 ? Math.sin(i) * a : 0),
    ));
  let c = Math.cos(e * 0.37) * 0.2 + i;
  b.set(0, T.compose(O, D.setFromEuler(E.set(-0.75, -s + Math.PI, c, `YXZ`)), M.set(1, 1, 1)));
  let l = Math.min(1, t * 5);
  ((N[0] = O.x), (N[1] = O.y - 1.4), (N[2] = O.z));
  for (let t = 1; t <= 7; t++) {
    let n = t * 3,
      r = n - 3;
    ((N[n] += (N[r] + Math.sin(s) * 0.35 + Math.sin(e * 2.3 - t * 0.8) * 0.12 - N[n]) * l),
      (N[n + 1] += (N[r + 1] - 0.5 - N[n + 1]) * l),
      (N[n + 2] +=
        (N[r + 2] - Math.cos(s) * 0.35 + Math.cos(e * 1.9 - t * 0.7) * 0.12 - N[n + 2]) * l),
      A.set(N[n], N[n + 1], N[n + 2]),
      x.set(
        t - 1,
        T.compose(
          A,
          D.setFromEuler(E.set(0, e * 1.3 + t, Math.sin(e * 3 + t) * 0.5, `YXZ`)),
          M.set(1, 1, 1),
        ),
      ));
  }
  A.copy(O).sub(k);
  let u = A.length();
  (A.divideScalar(u),
    S.set(0, T.compose(k, D.setFromUnitVectors(j, A), M.set(1, u, 1))),
    b.commit(),
    x.commit(),
    S.commit());
}
var y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P;
function F() {
  return (F = t(() => {
    (r(),
      c(),
      l(),
      g(),
      (C = 0),
      (w = 0),
      (T = new a()),
      (E = new n()),
      (D = new o()),
      (O = new i()),
      (k = new i()),
      (A = new i()),
      (j = new i(0, 1, 0)),
      (M = new i(1, 1, 1)),
      (N = new Float32Array(24)),
      u(`tribeca.kite`, () => ({
        play() {
          w = 1;
        },
        update: () => !1,
        drop() {},
      })),
      (P = {
        enter(e) {
          (y !== e &&
            ((b = e.props.moving(`tribeca.kite`, s(e, `tribeca.kite`, d, [90, 600], [0, 1]), 1)),
            (x = e.props.moving(`tribeca.bow`, s(e, `tribeca.bow`, f, [160], [0]), 7)),
            (S = e.props.moving(`tribeca.line`, s(e, `tribeca.line`, h, [120], [0]), 1)),
            (y = e)),
            (C = e.world.groundY(p.x, p.z)),
            (b.count = 1),
            (x.count = 7),
            (S.count = 1),
            (w = 0),
            v(e.clock.now, 0));
          for (let e = 1; e <= 7; e++)
            ((N[e * 3] = N[0] + e * 0.35), (N[e * 3 + 1] = N[1] - e * 0.5), (N[e * 3 + 2] = N[2]));
          v(e.clock.now, 0);
        },
        update(e, t) {
          ((w = Math.max(0, w - e * 0.3)), v(t.clock.now, e));
        },
        leave() {
          for (let e of [b, x, S]) e && ((e.count = 0), e.commit());
        },
      }));
  }))();
}
export { _ as n, F as t };
