import { t as e } from "./rolldown-runtime-7wO0g93q.js";
import { t } from "./places-BCaZKFKK.js";
import { i as n, r } from "./places--Wg9bXu5.js";
import { i, l as a } from "./places-BfUSwbiC.js";
import { a as o, c as s, i as c, l, n as u, r as d, s as f } from "./places-B1sHQGiQ.js";
import { c as p, n as m, r as h, s as g } from "./places-DFtOcAy1.js";
import { a as _, i as v, n as y, o as b, r as x, t as S } from "./places-B1--vsMu.js";
function C(e) {
  let t = e.use({ surface: `paint.gloss`, tint: [255, 255, 255] }).pen(`solid`),
    n = [[], []];
  for (let e = 0; e <= 7; e++) {
    let t = e / 7,
      r = -0.55 + t * 1.15,
      i = 0.15 * Math.sin(Math.PI * Math.min(1, 0.12 + t * 0.9)) ** 0.7;
    (n[0].push([-i, 0.13 + 0.03 * t, r]), n[1].push([i, 0.13 + 0.03 * t, r]));
  }
  for (let e = 0; e < 7; e++) {
    let r = (e) => [0, -0.05, e[2] * 0.86];
    (a(t, n[0][e], r(n[0][e]), r(n[0][e + 1]), n[0][e + 1]),
      a(t, r(n[1][e]), n[1][e], n[1][e + 1], r(n[1][e + 1])));
  }
  let r = e.use({ surface: `wood.varnished`, tint: [255, 240, 220] }).pen(`solid`);
  for (let e = 0; e < 7; e++) a(r, n[0][e], n[0][e + 1], n[1][e + 1], n[1][e]);
  (e.use({ surface: `wood.varnished` }).tube(
    [
      [0, 0.12, 0.08],
      [0, 1.62, 0.04],
    ],
    0.011,
    4,
  ),
    e.use({ surface: `wood.varnished` }).tube(
      [
        [0, 0.26, 0.06],
        [0.06, 0.25, -0.52],
      ],
      0.008,
      4,
    ));
  let i = e.use({ surface: `cloth`, tint: [246, 244, 236], wear: 0.05 }).pen(`solid`),
    o = (e, t, n, r) => {
      let o = (i, a) => {
        let o = Math.sin(Math.PI * i) * Math.sin(Math.PI * Math.min(1, a * 0.9 + 0.1)) * r;
        return [
          e[0] + (t[0] - e[0]) * i * (1 - a) + (n[0] - e[0]) * a + o,
          e[1] + (t[1] - e[1]) * i * (1 - a) + (n[1] - e[1]) * a,
          e[2] + (t[2] - e[2]) * i * (1 - a) + (n[2] - e[2]) * a,
        ];
      };
      for (let e = 0; e < 5; e++)
        for (let t = 0; t < 4; t++) {
          let n = [
            o(t / 4, e / 5),
            o((t + 1) / 4, e / 5),
            o((t + 1) / 4, (e + 1) / 5),
            o(t / 4, (e + 1) / 5),
          ];
          (a(i, n[0], n[1], n[2], n[3]), a(i, n[1], n[0], n[3], n[2]));
        }
    };
  (o([0, 0.29, 0.05], [0.07, 0.28, -0.5], [0, 1.56, 0.03], 0.07),
    o([0, 0.2, 0.58], [0.05, 0.24, 0.1], [0, 1.32, 0.07], 0.06));
}
function w() {
  return (w = e(() => {
    i();
  }))();
}
var T;
function E() {
  return (E = e(() => {
    (m(),
      g(),
      o(),
      b(),
      y(),
      w(),
      (T = {
        "park-south.rowboat": s,
        "park-south.rower": (e) =>
          l(e.at(0, 0.2, 0), `rower`, [70, 96, 128], [206, 164, 136], [60, 44, 34], 0.3),
        "park-south.rowguest": (e) =>
          l(e.at(0, 0.2, 0), `rowguest`, [168, 70, 58], [222, 184, 156], [104, 70, 42], 0.16, !0),
        "park-south.oar.right": (e) => f(e, -1),
        "park-south.oar.left": (e) => f(e, 1),
        "park-south.carriage": (e) => u(e, [104, 26, 32], [226, 216, 196]),
        "park-south.horse": (e) => d(e, [112, 76, 52], [190, 40, 60]),
        "park-south.horse.fore": (e) => c(e, `fore`, [84, 58, 42]),
        "park-south.horse.hind": (e) => c(e, `hind`, [100, 68, 48]),
        "park-south.machine": p,
        "park-south.sealion": h,
        "park-south.yacht": (e) => C(e),
        ...Object.fromEntries(v.map((e, t) => [`park-south.horse` + t, (e) => _(e, t)])),
        ...Object.fromEntries(S.map((e, t) => [`park-south.skater` + t, (t) => x(t, e)])),
      }));
  }))();
}
function D() {
  return (D = e(() => {
    (t(),
      r(),
      E(),
      n(T),
      typeof WorkerGlobalScope < `u` && self.name.startsWith(`~`) && self.postMessage(`\0here`));
  }))();
}
export { D as t };
