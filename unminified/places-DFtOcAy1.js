import { t as e } from "./rolldown-runtime-7wO0g93q.js";
import { A as t, P as n, k as r, w as i } from "./places-DvkThrSN.js";
import { a, c as o, i as s, n as c } from "./places-DWYJKrXt.js";
import { d as l, i as u, l as d } from "./places-BfUSwbiC.js";
function f(e, t, n) {
  let r = i(t) > 0 ? t : [...t].reverse();
  for (let t = 0; t < r.length; t++) {
    let i = r[t],
      a = r[(t + 1) % r.length];
    n(
      e.at(i[0], 0, i[1], Math.atan2(a[1] - i[1], a[0] - i[0])),
      Math.hypot(a[0] - i[0], a[1] - i[1]),
      t,
    );
  }
}
function p(e, t, n, r = 0.8, i = 0.75, a = 0.4) {
  if (e.lod !== 2)
    for (let o = 0; o + 1 < t.length; o++) {
      let [s, c] = [t[o], t[o + 1]],
        l = Math.hypot(c[0] - s[0], c[1] - s[1]),
        u = Math.max(1, Math.round(l / (r * 2))),
        d = e.at(s[0], 0, s[1], Math.atan2(c[1] - s[1], c[0] - s[0]));
      if (e.lod === 1) d.box(l / 2, n, -a / 2, l, i * 0.6, a, [`bottom`]);
      else {
        d.box(l / 2, n, -a / 2, l, i * 0.35, a, [`bottom`]);
        for (let e = 0; e < u; e++)
          d.box(((e + 0.5) * l) / u, n + i * 0.35, -a / 2, (l / u) * 0.55, i * 0.65, a, [`bottom`]);
      }
    }
}
function m(e, t, n) {
  let a = e.use(n.wall),
    o = e.use(n.trim ?? `stone.limestone`),
    s = n.bay ?? 3.4,
    c = n.base ?? 0.5,
    l = i(t) > 0 ? t : [...t].reverse();
  (f(e, l, (t, r, i) => {
    let a = n.blank?.includes(i) || r < 2.4 ? 0 : Math.max(1, Math.floor(r / s)),
      o = n.opening?.w ?? 1.3,
      l = n.opening?.h ?? 2,
      u = [];
    for (let t = 0; t < a; t++) {
      let s = ((t + 0.5) * r) / a,
        c = n.doors?.includes(i) && t === a >> 1;
      u.push(
        c
          ? { x: s - 0.95, y: 0, w: 1.9, h: 2.5, fill: `doors`, depth: 0.3, head: `arch` }
          : {
              panes: [2, 2],
              fill: `fixed`,
              depth: 0.22,
              ...n.opening,
              head: e.lod ? `flat` : (n.opening?.head ?? `arch`),
              x: s - o / 2,
              y: n.opening?.y ?? 0.9,
              w: o,
              h: l,
            },
      );
    }
    (t.use(n.wall).wall(0, r, 0, n.h, u),
      e.lod === 0 &&
        r > 1 &&
        (t
          .use(n.trim ?? `stone.limestone`)
          .box(r / 2, 0, 0.03, r, Math.min(c, 0.5), 0.06, [`back`, `bottom`]),
        n.band !== !1 &&
          t
            .use(n.trim ?? `stone.limestone`)
            .box(r / 2, n.h - 0.75, 0.02, r, 0.22, 0.04, [`back`])));
  }),
    e.lod < 2 && a.prism(l, -1.3, 0, { top: !1 }),
    e.lod === 0
      ? o.cornice([...l, l[0]], n.h - 0.04, `simple`, 0.4)
      : e.lod === 1 && o.prism(r(l, 0.14), n.h - 0.04, n.h + 0.36, { holes: [r(l, -0.1)] }));
  let u = n.h + (e.lod < 2 ? 0.3 : 0);
  n.roof === `hip`
    ? e.use(n.cover ?? `roof.slate`).prism(r(l, 0.35), u, u + (n.rise ?? 2), { taper: 0.55 })
    : (e.use(n.cover ?? `roof.gravel`).prism(r(l, -0.28), u - 0.5, u - 0.12),
      a.upTo(0)?.prism(r(l, -0.02), n.h, u + 0.1, { holes: [r(l, -0.3)] }));
}
function h() {
  return (h = e(() => {
    t();
  }))();
}
function g(e) {
  let t = e.lod === 0 ? 36 : e.lod === 1 ? 18 : 10,
    r = (t) => e.use({ surface: `paint.gloss`, tint: t, wear: 0.2 });
  if (
    (e
      .use({ surface: `wood.varnished`, tint: [255, 240, 220] })
      .prism(n(7.7, t), 0.16, 0.36, { holes: [n(2.6, t)] }),
    r([196, 40, 44]).lathe(
      0,
      0,
      0,
      [
        [7.72, 0.1],
        [7.78, 0.2],
        [7.72, 0.38],
      ],
      t,
    ),
    e.lod === 2)
  ) {
    r([222, 200, 150]).lathe(
      0,
      2.9,
      0,
      [
        [7.7, 0],
        [7.7, 0.75],
        [2, 1.4],
        [0, 1.4],
      ],
      t,
    );
    return;
  }
  (r([232, 222, 196]).lathe(
    0,
    0,
    0,
    [
      [2.5, 0],
      [2.5, 3.4],
    ],
    18,
  ),
    r([236, 224, 190]).lathe(
      0,
      3,
      0,
      [
        [7.4, 0],
        [7.72, 0.02],
        [7.78, 0.16],
        [7.62, 0.2],
        [7.66, 0.8],
        [7.82, 0.86],
        [7.82, 1],
        [7.5, 1.04],
      ],
      t,
    ));
  let i = e.use({ surface: `paint.matt`, tint: [188, 60, 50] }).pen(`solid`);
  for (let n = 0; n < t; n++) {
    let r = (n / t) * 2 * Math.PI,
      a = ((n + 1) / t) * 2 * Math.PI,
      o = (e, t, n) => [Math.sin(t) * e, n, Math.cos(t) * e];
    if (
      (i.tint(n % 2 ? 228 : 190, n % 2 ? 214 : 62, n % 2 ? 178 : 54).shade(0.75),
      d(i, o(7.5, r, 3.7), o(2.3, r, 3.95), o(2.3, a, 3.95), o(7.5, a, 3.7)),
      i.shade(1),
      n % 2 || e.lod)
    )
      continue;
    let s = e.at(Math.sin(r) * 7.7, 3.5, Math.cos(r) * 7.7, -r);
    (s
      .use({
        surface: `paint.gloss`,
        tint: [
          [44, 88, 142],
          [42, 112, 84],
          [150, 40, 48],
        ][(n / 2) % 3],
      })
      .box(0, -0.22, 0, 0.95, 0.44, 0.05, [`back`]),
      s.use(`gold`).box(0, -0.3, -0.01, 1.08, 0.6, 0.05, [`back`]),
      s.lamp(0, 0.44, 0.08, 0.05, [255, 224, 160], 0.5));
    let c = e.at(Math.sin(r) * 2.5, 0, Math.cos(r) * 2.5, -r);
    (c.use({ surface: `chrome` }).box(0, 1, 0, 0.5, 1.5, 0.04, [`back`]),
      c.use(`gold`).box(0, 0.92, -0.01, 0.62, 1.66, 0.04, [`back`]));
  }
}
var _, v, y, b, x, S, C, w, T, E;
function D() {
  return (D = e(() => {
    (t(),
      h(),
      u(),
      (_ = 0.22),
      (v = { x: 2055.3, z: -5202.1, yaw: -0.05 }),
      (y = 11.87),
      (b = 5.1),
      2 * y * Math.sin(Math.PI / 8),
      (x = 5.4),
      (S = { surface: `brick.red`, wear: 0.3 }),
      (C = { surface: `brick.buff`, tint: [255, 255, 255], wear: 0.3 }),
      (w = { surface: `stone.limestone` }),
      (T = {
        id: `park-south.carousel`,
        name: `The Carousel`,
        ...v,
        radius: 16,
        height: 11,
        replaces: [4126501902],
        build(e, t) {
          let r = n(y, 8, 0, 0, !0);
          (e
            .use({ surface: `ground.concrete`, tint: [236, 226, 210] })
            .prism(n(14.07, 8, 0, 0, !0), -0.8, _),
            e.deck(n(14.07, 8, 0, 0, !0).map((e) => [e[0], _, e[1]])),
            f(e, r, (e, n, r) => {
              let i = r !== 4,
                a = {
                  x: n / 2 - x / 2,
                  y: 0.12,
                  w: x,
                  h: 4.1,
                  rise: 1.5,
                  head: `segment`,
                  fill: i ? `none` : `brick`,
                  depth: 0.3,
                  sill: !1,
                };
              if (t < 2) {
                let r = [0.12, 0.9, 1.2, 1.98, 2.28, 2.7];
                for (let t = 0; t + 1 < r.length; t++)
                  for (let [i, a] of [
                    [0, n / 2 - x / 2],
                    [n / 2 + x / 2, n],
                  ]) {
                    let n = e.use(t % 2 ? C : S);
                    (n.wall(i, a, r[t], r[t + 1], [], { thick: 0.5 }),
                      i === 0
                        ? n.at(a, 0, 0, -Math.PI / 2).wall(0, 0.5, r[t], r[t + 1], [])
                        : n.at(i, 0, 0, Math.PI / 2).wall(-0.5, 0, r[t], r[t + 1], []));
                  }
                (e.use(S).wall(0, n, 2.7, b, [{ ...a, y: 2.7, h: 1.52 }], { thick: 0.5, back: !0 }),
                  i || e.use(S).at(0, 0, -0.35).wall(0, n, 0.12, 2.72, []),
                  e
                    .at(0, 0, -0.5)
                    .use(C)
                    .at(0, 0, 0, Math.PI)
                    .wall(-n, -(n / 2 + x / 2), 0.12, 2.7, []),
                  e
                    .at(0, 0, -0.5)
                    .use(C)
                    .at(0, 0, 0, Math.PI)
                    .wall(-(n / 2 - x / 2), 0, 0.12, 2.7, []),
                  l(
                    e.use(w),
                    n / 2 - x / 2,
                    n / 2 + x / 2,
                    2.72,
                    1.5,
                    0.36,
                    0.004,
                    0.05,
                    t ? 7 : 17,
                  ),
                  e.use(C).box(n / 2, 4.68, 0.015, n, 0.24, 0.03, [`back`]),
                  i &&
                    t === 0 &&
                    e
                      .use({ surface: `steel.painted`, tint: [66, 76, 72] })
                      .box(n / 2, 3.98, -0.3, 5.300000000000001, 0.22, 0.34));
              } else e.use({ ...S, tint: [255, 236, 226] }).wall(0, n, 0, b, [a]);
              for (let [t, r] of [
                [0, n / 2 - x / 2],
                [n / 2 + x / 2, n],
              ])
                e.stop(
                  [
                    [t, -0.25],
                    [r, -0.25],
                  ],
                  60,
                  0.3,
                );
              i ||
                e.stop(
                  [
                    [0, -0.25],
                    [n, -0.25],
                  ],
                  60,
                  0.3,
                );
            }),
            t < 2 && e.use(w).cornice([...r, r[0]], b, `simple`, 0.42));
          let i = e.use({ surface: `roof.slate`, tint: [226, 238, 228], wear: 0.4 }),
            a = b + (t < 2 ? 0.4 : 0);
          if (
            (i.prism(n(12.62, 8, 0, 0, !0), a, a + 2.4, { taper: 0.72 }),
            e
              .use({ surface: `wood.painted`, tint: [214, 206, 186] })
              .prism(n(3.3, 8, 0, 0, !0), a + 2.2, a + 3.3),
            i.prism(n(3.8, 8, 0, 0, !0), a + 3.3, a + 4.4, { taper: 0.94 }),
            e.use(`gold`).lathe(
              0,
              a + 4.35,
              0,
              [
                [0.22, 0],
                [0.3, 0.25],
                [0.08, 0.5],
                [0.03, 1],
                [0, 1.05],
              ],
              t ? 6 : 10,
            ),
            t === 0)
          ) {
            e.use({ surface: `paint.matt`, tint: [216, 204, 178] }).face(
              [...n(11.37, 8, 0, 0, !0)].reverse().map((e) => [e[0], 5.05, e[1]]),
            );
            for (let t = 0; t < 8; t++) {
              let n = (t / 8) * 2 * Math.PI;
              e.lamp(Math.sin(n) * 9.4, 4.6, Math.cos(n) * 9.4, 0.16, [255, 222, 164], 0.9);
            }
            e.use({ surface: `iron.painted`, tint: [46, 50, 48] }).railing(
              Array.from({ length: 25 }, (e, t) => {
                let n = (t / 24) * 2 * Math.PI * 0.9 + 0.3;
                return [Math.sin(n) * 8.8, _, Math.cos(n) * 8.8];
              }),
              0.95,
              `picket`,
            );
          }
          e.stop(n(8.8, 16).concat([n(8.8, 16)[0]]), 60, 0.15);
        },
      }),
      (E = {
        without: [{ x: v.x, z: v.z, radius: 15 }],
        landmarks: [T],
        eggs: [
          {
            id: `mule-power`,
            title: `Two-mule power`,
            line: `The first carousel here, in 1871, was turned by a mule and a horse under the floor. One stamp: go. Two: stop.`,
            x: 2068,
            z: -5190,
            by: `stop`,
            radius: 13,
            hint: `Listen for what used to turn it.`,
            cue: `tune`,
            settings: { on: `accordion`, gap: 0.2, dx: -12, dz: -12 },
          },
        ],
        spots: [
          {
            id: `carousel`,
            x: 2070,
            z: -5181,
            yaw: 325,
            pitch: 4,
            what: `The carousel turning inside its striped brick house`,
          },
        ],
      }));
  }))();
}
var O, k, A;
function j() {
  return (j = e(() => {
    (s(),
      (O = { surface: `plastic`, tint: [70, 58, 50], wear: 0.1, gloss: 0.3 }),
      (k = (e) =>
        o(
          e,
          `zoo.sealion`,
          () => [
            c([0, -0.1, 0], [0.27, 0.25, 0.72], 0),
            a([0, -0.02, 0.5], [0, 0.34, 0.92], 0.22, 0.12, 0.14),
            c([0, 0.42, 1.02], [0.1, 0.095, 0.15], 0.05),
            c([0, 0.39, 1.17], [0.055, 0.05, 0.07], 0.04),
            a([0, -0.12, -0.55], [0, -0.1, -1.05], 0.19, 0.09, 0.1),
            c([-0.12, -0.1, -1.2], [0.07, 0.025, 0.2], 0.04, 0.25),
            c([0.12, -0.1, -1.2], [0.07, 0.025, 0.2], 0.04, -0.25),
            c([-0.42, -0.2, 0.22], [0.34, 0.035, 0.12], 0.06, 0.5, 0, 0.25),
            c([0.42, -0.2, 0.22], [0.34, 0.035, 0.12], 0.06, -0.5, 0, -0.25),
            c([-0.09, 0.42, 0.95], [0.015, 0.03, 0.02], 0.01),
            c([0.09, 0.42, 0.95], [0.015, 0.03, 0.02], 0.01),
          ],
          e.lod ? 0.05 : 0.055,
          O,
        )),
      (A = (e) =>
        o(
          e,
          `zoo.basking`,
          () => [
            c([0, 0.26, -0.2], [0.3, 0.25, 0.62], 0),
            a([0, 0.35, 0.2], [0, 0.95, 0.48], 0.27, 0.15, 0.15),
            c([0, 1.12, 0.6], [0.11, 0.12, 0.15], 0.06),
            c([0, 1.2, 0.72], [0.06, 0.06, 0.08], 0.05),
            a([-0.2, 0.42, 0.25], [-0.42, 0.05, 0.5], 0.1, 0.05, 0.05),
            a([0.2, 0.42, 0.25], [0.42, 0.05, 0.5], 0.1, 0.05, 0.05),
            c([-0.5, 0.04, 0.58], [0.16, 0.03, 0.1], 0.04),
            c([0.5, 0.04, 0.58], [0.16, 0.03, 0.1], 0.04),
            a([0, 0.2, -0.7], [0, 0.08, -1.1], 0.16, 0.08, 0.08),
            c([0.1, 0.06, -1.25], [0.1, 0.03, 0.18], 0.04, -0.4),
            c([-0.1, 0.06, -1.25], [0.1, 0.03, 0.18], 0.04, 0.4),
          ],
          0.055,
          O,
        )));
  }))();
}
export {
  v as a,
  g as c,
  h as d,
  m as f,
  E as i,
  f as l,
  j as n,
  _ as o,
  k as r,
  D as s,
  A as t,
  p as u,
};
