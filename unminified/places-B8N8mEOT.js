import { n as e, t } from "./rolldown-runtime-7wO0g93q.js";
import { P as n, mr as r, or as i, vt as a, zt as o } from "./three-DMRKJa9L.js";
import { a as s, i as c } from "./places-CYItEywJ.js";
import { s as l, t as u } from "./places-VykF6MSH.js";
var d = e({ live: () => H });
function f(e) {
  let t = e.use({ surface: `paint.matt`, tint: [222, 216, 200], wear: 0.6 });
  for (let e of [1, -1])
    for (let n of [-1, 1]) {
      let r = [
        [0, -0.2, 0],
        [n * 0.15, -0.2, 0.05],
        [n * 0.15, 0.2, 0.03],
        [0, 0.2, 0],
      ];
      t.face(e * n > 0 ? r : [...r].reverse());
    }
}
function p(e) {
  let t = e.use({ surface: `cloth`, tint: [44, 38, 34] });
  (t.lathe(
    0,
    0,
    0,
    [
      [0.11, 0.012],
      [0.17, 0.018],
      [0.175, 0.03],
      [0.17, 0.034],
      [0.105, 0.022],
      [0.1, 0.09],
      [0.08, 0.135],
      [0, 0.145],
    ],
    12,
  ),
    e.use({ surface: `cloth`, tint: [96, 34, 30] }).lathe(
      0,
      0,
      0,
      [
        [0.107, 0.024],
        [0.106, 0.055],
      ],
      12,
    ),
    t.lathe(
      0,
      0,
      0,
      [
        [0, 0.011],
        [0.17, 0.017],
      ],
      10,
    ));
}
function m(e) {
  let t = e.pen(`clear`, { shadow: `none` }).tint(232, 240, 244).data(0.5, 0, 0, 0);
  for (let e of [0, Math.PI / 2]) {
    let n = Math.cos(e) * 0.022,
      r = Math.sin(e) * 0.022;
    t.quad(
      t.vertex(-n, -0.13, -r, r, 0, n, 0, 0),
      t.vertex(n, -0.13, r, r, 0, n, 1, 0),
      t.vertex(n, 0.13, r, r, 0, n, 1, 1),
      t.vertex(-n, 0.13, -r, r, 0, n, 0, 1),
    );
  }
  e.use({ surface: `plastic`, tint: [226, 234, 238], gloss: 0.6 }).box(
    0,
    -0.1,
    0,
    0.018,
    0.2,
    0.018,
    [`bottom`, `top`],
  );
}
function h(e) {
  e.lamp(0, 0, 0, 1.5, [255, 255, 255], 1);
}
function g(e, t, n, r) {
  let i = 9 + A(e, 1) * 8,
    a = z / i + A(e, 2),
    o = Math.floor(a),
    s = a - o,
    c = A(e, 3) * 6.28 + s * (5 + A(e, 4) * 4),
    l = 2.5 + A(e, 5) * 7 + s * 5,
    u = Math.sin(Math.PI * Math.min(1, s * 1.15)),
    d = 0.12 + Math.max(0, u) * r * (0.3 + A(e, 6)),
    f = Math.min(1, s * 12, (1 - s) * 12);
  (E.set(S.x + Math.cos(c) * l, I + d, S.z + Math.sin(c) * l * 0.8),
    k.set(z * (1.1 + A(e, 7) * 2.2), z * (0.7 + A(e, 8)), z * 0.9 + e),
    O.setFromEuler(k),
    D.setScalar(Math.max(0.001, f)),
    T.compose(E, O, D),
    t.set(n, T),
    B[e] !== o && ((B[e] = o), t.jump(n)));
}
function _() {
  if (P) {
    for (let e = 0; e < x; e++) {
      let t = e % 12,
        n = (t / 12) * Math.PI * 2,
        r = 2.6 * (1 - (t % 3) * 0.07),
        i = 2 * Math.sqrt((2 * r) / 9.8),
        a = z / i + A(e, 9),
        o = Math.floor(a),
        s = a - o,
        c = 1.3 * s;
      (E.set(
        C.x + Math.sin(n) * c,
        L + 0.75 - 0.25 * s + 4 * r * s * (1 - s),
        C.z + Math.cos(n) * c,
      ),
        k.set(0, n, 0),
        O.setFromEuler(k),
        D.set(1, 0.35 + Math.abs(1 - 2 * s) * 0.8, 1),
        T.compose(E, O, D),
        P.set(e, T),
        V[e] !== o && ((V[e] = o), P.jump(e)));
    }
    ((P.count = x), P.commit());
  }
}
function v(e) {
  if (!F) return;
  let t = Math.floor((e.sky.hour % 1) * 4),
    n = Math.floor(e.sky.hour) % 12 || 12,
    r = (z % 40) / 0.9,
    i = Math.floor(r),
    a = i < t,
    o = !a && i >= t + 1 && i < t + 1 + n,
    s = e.sky.night > 0.4 && (a || o) && r - i < 0.55;
  (s && (T.makeTranslation(w.x, R + w.y, w.z), F.set(0, T, a ? 16726560 : 16773840), F.jump(0)),
    (F.count = +!!s),
    F.commit());
}
var y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H;
function U() {
  return (U = t(() => {
    (r(),
      c(),
      l(),
      (y = 14),
      (b = 3),
      (x = 96),
      (S = { x: 888, z: -2017 }),
      (C = { x: 990.4, z: -2057.3 }),
      (w = {
        x: 1073 + -10.8 * Math.cos(u) + 13.4 * Math.sin(u),
        z: -1990 - 10.8 * Math.sin(u) - 13.4 * Math.cos(u),
        y: 207.7,
      }),
      (T = new a()),
      (E = new i()),
      (D = new i()),
      (O = new o()),
      (k = new n()),
      (A = (e, t) => {
        let n = Math.sin(e * 91.7 + t * 47.3) * 24634.6345;
        return n - Math.floor(n);
      }),
      (j = null),
      (M = null),
      (N = null),
      (P = null),
      (F = null),
      (I = 0),
      (L = 0),
      (R = 0),
      (z = 0),
      (B = new Int32Array(17).fill(-1)),
      (V = new Int32Array(x).fill(-1)),
      (H = {
        enter(e) {
          (j !== e &&
            ((j = e),
            (M = e.props.moving(`flatiron.sheet`, s(e, `flatiron.sheet`, f, [70], [0]), y)),
            (N = e.props.moving(`flatiron.hat`, s(e, `flatiron.hat`, p, [60], [0]), b)),
            (P = e.props.moving(`flatiron.drop`, s(e, `flatiron.drop`, m, [60], [0]), x)),
            (F = e.props.moving(`flatiron.light`, s(e, `flatiron.light`, h, [4e3], [1]), 1))),
            (I = e.world.groundY(S.x, S.z)),
            (L = e.world.groundY(C.x, C.z)),
            (R = e.world.groundY(1073, -1990)),
            B.fill(-1),
            V.fill(-1));
        },
        update(e, t) {
          z += e;
          let n = t.camera.position;
          if (M && N) {
            let e = Math.hypot(n.x - S.x, n.z - S.z) < 90;
            if (e) {
              for (let e = 0; e < y; e++) g(e, M, e, 9);
              for (let e = 0; e < b; e++) g(y + e, N, e, 5);
            }
            ((M.count = e ? y : 0), (N.count = e ? b : 0), M.commit(), N.commit());
          }
          (P && (Math.hypot(n.x - C.x, n.z - C.z) < 75 ? _() : ((P.count = 0), P.commit())), v(t));
        },
        leave() {
          for (let e of [M, N, P, F]) e && ((e.count = 0), e.commit());
        },
      }));
  }))();
}
export { d as n, U as t };
