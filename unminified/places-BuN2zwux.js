import { n as e, t } from "./rolldown-runtime-7wO0g93q.js";
import { P as n, mr as r, or as i, vt as a, zt as o } from "./three-DMRKJa9L.js";
import { a as s, i as c } from "./places-CYItEywJ.js";
import { n as l, t as u } from "./places-sF67dHNn.js";
import { i as d, n as f } from "./places---4yZvbO.js";
var p;
function m() {
  return (m = t(() => {
    (f(), (p = d(156, 487)));
  }))();
}
var h = e({ live: () => L });
function g(e, t) {
  let n = e.use(v),
    r = t ? 7 : 12;
  (n
    .at(0, 0.4, -0.27)
    .turn(0, -1.25)
    .lathe(
      0,
      0,
      0,
      [
        [0, 0],
        [0.07, 0.04],
        [0.13, 0.16],
        [0.165, 0.32],
        [0.15, 0.46],
        [0.09, 0.56],
        [0, 0.6],
      ],
      r,
    ),
    n.tube(
      [
        [0, 0.56, 0.16],
        [0, 0.74, 0.26],
        [0, 0.92, 0.27],
        [0, 1, 0.3],
      ],
      0.045,
      r,
    ),
    n.lathe(
      0,
      0.98,
      0.31,
      [
        [0.03, 0],
        [0.055, 0.04],
        [0.05, 0.09],
        [0, 0.12],
      ],
      r,
    ),
    e.use(b).tube(
      [
        [0, 1.03, 0.36],
        [0, 1.015, 0.42],
      ],
      0.014,
      5,
    ));
  for (let t of [-1, 1])
    (e.use(b).tube(
      [
        [t * 0.06, 0.4, 0.02],
        [t * 0.06, 0.2, -0.03],
        [t * 0.06, 0.02, 0.02],
        [t * 0.06, 0.015, 0.1],
      ],
      0.012,
      5,
    ),
      e
        .use(y)
        .at(t * 0.085, 0.42, -0.34)
        .turn(t * 0.08, -1.36)
        .lathe(
          0,
          0,
          0,
          [
            [0, 0],
            [0.045, 0.1],
            [0.092, 0.32],
            [0.075, 0.48],
            [0, 0.56],
          ],
          r,
        ));
  if (!t)
    for (let e = 0; e < 5; e++)
      n.tube(
        [
          [0, 1.08, 0.29],
          [0, 1.2, 0.24 + e * 0.035],
        ],
        0.006,
        4,
      );
}
function _(e, t) {
  let n = t ? 11 : 25;
  for (let r = 0; r < n; r++) {
    let i = (r / (n - 1) - 0.5) * Math.PI * 1.12,
      a = Math.sin(i),
      o = Math.cos(i),
      s = 1.28 + (r % 2) * 0.12,
      c = (2.4 / n) * 1.5,
      l = (r % 2) * 0.012,
      u = (e, t) => [a * e + o * t, o * e - a * t, l + e * 0.05],
      d = e.use(r % 2 ? v : y),
      f = [u(0.08, -0.02), u(0.08, 0.02), u(s * 0.9, c / 2), u(s, 0), u(s * 0.9, -c / 2)];
    if ((d.face(f), d.face([...f].reverse()), !t)) {
      let t = e.use({ surface: `cloth`, tint: [206, 210, 190] }),
        n = (e, t) => {
          let n = u(e, t);
          return [n[0], n[1], n[2] + 0.014];
        };
      t.face([n(s * 0.8, 0), n(s * 0.86, c * 0.22), n(s * 0.93, 0), n(s * 0.86, -c * 0.22)]);
    }
  }
}
var v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L;
function R() {
  return (R = t(() => {
    (r(),
      c(),
      l(),
      m(),
      (v = { surface: `cloth`, tint: [244, 242, 234], wear: 0.1 }),
      (y = { surface: `cloth`, tint: [222, 222, 210], wear: 0.1 }),
      (b = { surface: `plastic`, tint: [186, 160, 128] }),
      (T = 0),
      (E = 0),
      (D = 0),
      (O = 0),
      (k = !1),
      (A = new a()),
      (j = new a()),
      (M = new o()),
      (N = new n(0, 0, 0, `YXZ`)),
      (P = new i()),
      (F = new i(1, 1, 1)),
      (I = () => {
        ((D = 1), (O = 9));
      }),
      u(`morningside.fan`, () => ({ play: I, update: () => !1, drop() {} })),
      (L = {
        enter(e) {
          (C !== e &&
            ((x = e.props.moving(
              `morningside.peacock`,
              s(e, `morningside.peacock`, g, [26, 90], [0, 1]),
              1,
            )),
            (S = e.props.moving(
              `morningside.train`,
              s(e, `morningside.train`, _, [26, 90], [0, 1]),
              1,
            )),
            (C = e)),
            (w = e.bus.on(`bell`, () => {
              let { at: t } = e.rider;
              Math.hypot(t.x - p.x, t.z - p.z) < 15 && I();
            })));
        },
        update(e, t) {
          if (!x || !S) return;
          let n = t.rider.at;
          if (!(Math.hypot(n.x - p.x, n.z - p.z) < 110)) {
            k &&= ((x.count = S.count = 0), x.commit(), S.commit(), !1);
            return;
          }
          (O > 0 && (O -= e) <= 0 && (D = 0), (E += (D - E) * Math.min(1, e * 1.8)));
          let r = Math.max(0, 1 - E * 3);
          T += e * 0.16 * r;
          let i = 2.6 + Math.sin(T * 2.3) * 0.7,
            a = p.x + Math.cos(T) * i,
            o = p.z + Math.sin(T) * i,
            s = t.world.groundY(a, o) + 0.16 + Math.abs(Math.sin(T * 26)) * 0.012 * r,
            c = Math.PI - T,
            l = Math.atan2(a - n.x, o - n.z),
            u = c + Math.atan2(Math.sin(l - c), Math.cos(l - c)) * E,
            d = E > 0.9 ? Math.sin(t.clock.now * 46) * 0.02 : 0;
          (N.set(0, u, 0),
            M.setFromEuler(N),
            F.set(1, 1, 1),
            P.set(a, s, o),
            A.compose(P, M, F),
            (x.count = 1),
            x.set(0, A),
            x.commit(),
            N.set(1.72 - E * 1.5, u, d),
            M.setFromEuler(N),
            F.set(0.09 + E * 0.91, 1 + (1 - E) * 0.15, 1),
            P.set(a + Math.sin(u) * 0.2, s + 0.44, o + Math.cos(u) * 0.2),
            j.compose(P, M, F),
            (S.count = 1),
            S.set(0, j),
            S.commit(),
            (k ||= (x.jump(0), S.jump(0), !0)));
        },
        leave() {
          (w?.(),
            (w = void 0),
            x && S && ((x.count = S.count = 0), x.commit(), S.commit()),
            (k = !1));
        },
      }));
  }))();
}
export { h as n, R as t };
