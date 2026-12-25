import { t as e } from "./rolldown-runtime-7wO0g93q.js";
function t(e, t) {
  let a = e.pen(`glow`, { shadow: `none` }),
    o = -0.8700000000000001 / 2;
  a.tint(255, 74, 54).data(0.85, 1, 0, 0.3);
  let l = (e, [t, o, s, c]) => {
    let l = e + t * n,
      u = (o - 0.5) * r,
      d = e + s * n,
      f = (c - 0.5) * r,
      p = Math.hypot(d - l, f - u),
      m = ((d - l) / p) * i,
      h = ((f - u) / p) * i,
      g = (e, t) => a.vertex(e, t, 0.02, 0, 0, 1, 0, 0);
    a.quad(
      g(l - m + h, u - h - m),
      g(d + m + h, f + h - m),
      g(d + m - h, f + h + m),
      g(l - m - h, u - h + m),
    );
  };
  if (t === `dark`) for (let e of c) l(o, e);
  else
    s.forEach((e, t) => {
      for (let n of e) l(o + t * 0.23500000000000001, n);
    });
}
var n, r, i, a, o, s, c;
function l() {
  return (l = e(() => {
    ((n = 0.165),
      (r = 0.4),
      (i = 0.011),
      (a = [
        [0, 0, 0, 1],
        [0, 1, 1, 1],
        [0, 0.52, 1, 0.52],
        [1, 0.52, 1, 1],
      ]),
      (o = [
        [0, 0, 0, 1],
        [0, 1, 1, 1],
        [0, 0.52, 0.85, 0.52],
        [0, 0, 1, 0],
      ]),
      (s = [a, o, o, [...a, [0.35, 0.52, 1, 0]]]),
      (c = [
        [0, 0, 1, 0],
        [1, 0, 1, 0.52],
      ]));
  }))();
}
export { t as n, l as t };
