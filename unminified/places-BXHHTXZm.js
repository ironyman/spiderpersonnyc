import { t as e } from "./rolldown-runtime-7wO0g93q.js";
var t;
function n() {
  return (n = e(() => {
    t = class e {
      lumps = [];
      lump(e, t, n, r, i, a, o = 1, s) {
        return (
          this.lumps.push({ a: e, b: t, ra: n, rb: r, wide: o, paint: i, limb: s, soft: a }),
          this
        );
      }
      static from(e, t, n, r) {
        let i = e.wide,
          a = (t - e.a[0]) / i,
          o = n - e.a[1],
          s = r - e.a[2],
          c = (e.b[0] - e.a[0]) / i,
          l = e.b[1] - e.a[1],
          u = e.b[2] - e.a[2],
          d = Math.min(1, Math.max(0, (a * c + o * l + s * u) / (c * c + l * l + u * u || 1)));
        return (
          (Math.hypot(a - c * d, o - l * d, s - u * d) - (e.ra + (e.rb - e.ra) * d)) *
          Math.min(1, i)
        );
      }
      field(t, n, r) {
        let i = 1e9;
        for (let a of this.lumps) {
          let o = e.from(a, t, n, r),
            s = Math.max(0, a.soft - Math.abs(i - o)) / a.soft;
          i = Math.min(i, o) - (s * s * s * a.soft) / 6;
        }
        return i;
      }
      cast(e) {
        let t = 1e9,
          n = 1e9,
          r = 1e9,
          i = -1e9,
          a = -1e9,
          o = -1e9;
        for (let e of this.lumps)
          for (let [s, c] of [
            [e.a, e.ra],
            [e.b, e.rb],
          ]) {
            let l = c * Math.max(1, e.wide);
            ((t = Math.min(t, s[0] - l)),
              (i = Math.max(i, s[0] + l)),
              (n = Math.min(n, s[1] - c)),
              (a = Math.max(a, s[1] + c)),
              (r = Math.min(r, s[2] - c)),
              (o = Math.max(o, s[2] + c)));
          }
        ((t -= 2 * e), (n -= 2 * e), (r -= 2 * e));
        let s = Math.ceil((i - t) / e) + 3,
          c = Math.ceil((a - n) / e) + 3,
          l = Math.ceil((o - r) / e) + 3,
          u = new Float32Array(s * c * l),
          d = new Int32Array(s * c * l).fill(-1),
          f = (e, t, n) => e + s * (t + c * n);
        for (let i = 0; i < l; i++)
          for (let a = 0; a < c; a++)
            for (let o = 0; o < s; o++) u[f(o, a, i)] = this.field(t + o * e, n + a * e, r + i * e);
        let p = { at: [], normal: [], paint: [], limb: [], faces: [] },
          m = [0, 1, s, s + 1, s * c, s * c + 1, s * c + s, s * c + s + 1];
        for (let i = 0; i < l - 1; i++)
          for (let a = 0; a < c - 1; a++)
            for (let o = 0; o < s - 1; o++) {
              let s = f(o, a, i),
                c = 0;
              for (let e of m) u[s + e] < 0 && c++;
              if (c === 0 || c === 8) continue;
              let l = 0,
                h = 0,
                g = 0,
                _ = 0;
              for (let e = 0; e < 8; e++)
                for (let t of [1, 2, 4]) {
                  if (e & t) continue;
                  let n = u[s + m[e]],
                    r = u[s + m[e | t]];
                  if (n < 0 == r < 0) continue;
                  let i = n / (n - r);
                  ((l += (e & 1) + (t === 1 ? i : 0)),
                    (h += ((e >> 1) & 1) + (t === 2 ? i : 0)),
                    (g += ((e >> 2) & 1) + (t === 4 ? i : 0)),
                    _++);
                }
              ((d[s] = p.at.length / 3),
                this.vertex(
                  p,
                  t + (o + l / _) * e,
                  n + (a + h / _) * e,
                  r + (i + g / _) * e,
                  e * 0.4,
                ));
            }
        let h = (e, t, n, r, i) => {
          i ? p.faces.push(e, n, t, t, n, r) : p.faces.push(e, t, n, t, r, n);
        };
        for (let e = 1; e < l - 1; e++)
          for (let t = 1; t < c - 1; t++)
            for (let n = 1; n < s - 1; n++) {
              let r = f(n, t, e),
                i = u[r] < 0;
              (i !== u[r + 1] < 0 && h(d[r - s - s * c], d[r - s * c], d[r - s], d[r], !i),
                i !== u[r + s] < 0 && h(d[r - 1 - s * c], d[r - 1], d[r - s * c], d[r], !i),
                i !== u[r + s * c] < 0 && h(d[r - 1 - s], d[r - s], d[r - 1], d[r], !i));
            }
        return p;
      }
      vertex(t, n, r, i, a) {
        let o = this.field(n + a, r, i) - this.field(n - a, r, i),
          s = this.field(n, r + a, i) - this.field(n, r - a, i),
          c = this.field(n, r, i + a) - this.field(n, r, i - a),
          l = Math.hypot(o, s, c) || 1,
          u = this.field(n, r, i),
          d = s / l;
        ((n -= (o / l) * u),
          (r -= d * u),
          (i -= (c / l) * u),
          t.at.push(n, r, i),
          t.normal.push(o / l, d, c / l));
        let f = 0,
          p = 0,
          m = 0,
          h = 0,
          g = this.lumps[0],
          _ = 1e9,
          v = new Map();
        for (let t of this.lumps) {
          let a = e.from(t, n, r, i),
            o = Math.exp(-Math.max(0, a) / (t.soft * 0.22 + 1e-4)),
            s = typeof t.paint == `function` ? t.paint(n, r, i, -d) : t.paint;
          ((f += s[0] * o),
            (p += s[1] * o),
            (m += s[2] * o),
            (h += o),
            v.set(t.limb, (v.get(t.limb) ?? 0) + o),
            a < _ && ((_ = a), (g = t)));
        }
        let y = (0.66 + 0.34 * Math.min(1, (d + 1) * 0.75)) / h;
        (t.paint.push([f * y, p * y, m * y]),
          t.limb.push({ limb: g.limb ?? {}, share: g.limb ? (v.get(g.limb) ?? 0) / h : 0 }));
      }
    };
  }))();
}
function r(e, t = 0.12) {
  return (n, r, i) => {
    let a = Math.sin(n * 913.7 + r * 517.3 + i * 711.9) * 43758.5453,
      o = 1 + (a - Math.floor(a) - 0.5) * 2 * t;
    return [e[0] * o, e[1] * o, e[2] * o];
  };
}
var i, a, o;
function s() {
  return (s = e(() => {
    ((i = [0, 0, 0, 0]),
      (a = (e) => {
        let t = e / 255;
        return t <= 0.04045 ? t / 12.92 : ((t + 0.055) / 1.055) ** 2.4;
      }),
      (o = class {
        at = [];
        paint = [];
        near = [];
        far = [];
        wing = [];
        index = [];
        smooth = new Map();
        tube(e, t, n, r = {}) {
          let i = this.at.length / 3,
            a = e.length;
          e.forEach((i, o) => {
            let s = e[Math.max(0, o - 1)],
              c = e[Math.min(a - 1, o + 1)],
              l = c[1] - s[1],
              u = c[2] - s[2],
              d = Math.hypot(l, u) || 1,
              f = -u / d,
              p = l / d;
            for (let e = 0; e < t; e++) {
              let a = (e / t) * Math.PI * 2,
                o = Math.sin(a),
                s = Math.cos(a);
              this.point(i[0] + o * i[3], i[1] + f * s * i[4], i[2] + p * s * i[4], n, r, -f * s);
            }
          });
          for (let e = 0; e + 1 < a; e++)
            for (let n = 0; n < t; n++) {
              let r = i + e * t + n,
                a = i + e * t + ((n + 1) % t),
                o = r + t,
                s = a + t;
              this.index.push(r, o, a, a, o, s);
            }
          for (let o of [0, a - 1]) {
            let a = e[o],
              s = i + o * t,
              c = this.at.length / 3;
            this.point(a[0], a[1], a[2], n, r, 0);
            for (let e = 0; e < t; e++) {
              let n = s + e,
                r = s + ((e + 1) % t);
              this.index.push(...(o ? [n, c, r] : [r, c, n]));
            }
          }
          return this;
        }
        ball(e, t, n, r, i, a, o, s, c) {
          let l = [];
          for (let o = 0; o <= 4; o++) {
            let s = (o / 4) * Math.PI,
              c = Math.max(0.15, Math.sin(s));
            l.push([e, t, n + Math.cos(s) * a, r * c, i * c]);
          }
          return this.tube(l, o, s, c);
        }
        sheet(e, t, n = {}) {
          let r = this.at.length / 3,
            i = e[0].length;
          e.forEach((e, r) => {
            for (let i of e) this.point(i[0], i[1], i[2], t, typeof n == `function` ? n(r) : n, 0);
          });
          for (let t = 0; t + 1 < e.length; t++)
            for (let e = 0; e + 1 < i; e++) {
              let n = r + t * i + e,
                a = n + 1,
                o = n + i,
                s = o + 1;
              this.index.push(n, o, a, a, o, s);
            }
          return this;
        }
        leaf(e, t, n) {
          let r = this.at.length / 3,
            i = e.length,
            a = { thin: !0 };
          (this.point(0, 0, 0, n, a, 0),
            e.forEach(([e, r]) => this.point(e, t * (e * e + r * r * 0.4) * 40, r, n, a, 0)));
          for (let e = 0; e < i; e++) this.index.push(r, r + 1 + ((e + 1) % i), r + 1 + e);
          return this;
        }
        clay(e, t) {
          let n = e.cast(t),
            r = this.at.length / 3;
          for (let e = 0; e < n.paint.length; e++) {
            let { limb: t, share: a } = n.limb[e],
              o = (e) => (e ? [e[0], e[1], e[2] * a, e[3]] : i),
              s = o(t.near),
              c = o(t.far);
            (this.point(
              n.at[e * 3],
              n.at[e * 3 + 1],
              n.at[e * 3 + 2],
              n.paint[e],
              t.wing ? { near: s, far: c, wing: !0 } : { near: s, far: c },
              0,
            ),
              this.smooth.set(r + e, [n.normal[e * 3], n.normal[e * 3 + 1], n.normal[e * 3 + 2]]));
          }
          for (let e of n.faces) this.index.push(r + e);
          return this;
        }
        point(e, t, n, r, o, s) {
          this.at.push(e, t, n);
          let c = typeof r == `function` ? r(e, t, n, s) : r;
          (this.paint.push(a(c[0]), a(c[1]), a(c[2])),
            this.near.push(...(o.near ?? i)),
            this.far.push(...(o.far ?? i)),
            this.wing.push(o.thin ? 2 : +!!o.wing));
        }
        shape() {
          let { at: e, index: t } = this,
            n = e.length / 3,
            r = new Float32Array(e.length);
          for (let n = 0; n < t.length; n += 3) {
            let i = t[n] * 3,
              a = t[n + 1] * 3,
              o = t[n + 2] * 3,
              s = e[a] - e[i],
              c = e[a + 1] - e[i + 1],
              l = e[a + 2] - e[i + 2],
              u = e[o] - e[i],
              d = e[o + 1] - e[i + 1],
              f = e[o + 2] - e[i + 2],
              p = c * f - l * d,
              m = l * u - s * f,
              h = s * d - c * u;
            for (let e of [i, a, o]) ((r[e] += p), (r[e + 1] += m), (r[e + 2] += h));
          }
          for (let e = 0; e < n; e++) {
            let t = this.smooth.get(e),
              n = e * 3,
              i = Math.hypot(r[n], r[n + 1], r[n + 2]) || 1;
            for (let e = 0; e < 3; e++) r[n + e] = t ? t[e] : r[n + e] / i;
          }
          return {
            position: new Float32Array(e),
            normal: r,
            color: new Float32Array(this.paint),
            jointNear: new Float32Array(this.near),
            jointFar: new Float32Array(this.far),
            wing: new Float32Array(this.wing),
            index: new Uint32Array(t),
          };
        }
      }));
  }))();
}
function c(e, n) {
  let r = new o(),
    i = new t(),
    { h: a, long: s, fat: c } = e,
    l = (e.belly ?? 0) * c * 0.5,
    u = a - c,
    d = s / 2,
    m = c * 0.55,
    h = e.coat;
  (i.lump(
    [0, u - c * 0.02, d * 0.85],
    [0, u - l * 0.4, d * 0.1],
    c * 0.9,
    c * 0.9 + l * 0.3,
    h,
    m,
    0.92,
  ),
    i.lump(
      [0, u - l * 0.4, d * 0.1],
      [0, u - c * 0.06, -d * 0.75],
      c * 0.9 + l * 0.3,
      c * 1.02,
      h,
      m,
      0.86,
    ),
    i.lump(
      [0, u + c * 0.08, d * 0.95],
      [0, u + c * 0.02, d * 1.1],
      c * 0.74,
      c * 0.62,
      h,
      m,
      0.95,
    ));
  let g = a + e.neck[0],
    _ = -d - e.neck[1],
    v = e.head,
    y = e.narrow ?? 0.95,
    b = e.face ?? h,
    x = e.muzzle;
  (i.lump(
    [0, u + c * 0.15, -d * 0.8],
    [0, g - v * 0.1, _ + v * 0.45],
    c * 0.72,
    v * 0.78,
    h,
    m,
    0.85,
  ),
    i.lump([0, g + v * 0.1, _ + v * 0.25], [0, g, _ - v * 0.35], v * 0.92, v * 0.8, b, v * 0.5, y),
    i.lump(
      [0, g - v * 0.16, _ - v * 0.5],
      [0, g - v * 0.3, _ - v * 0.75 - x],
      v * 0.5,
      v * 0.27,
      b,
      v * 0.45,
      y,
    ));
  for (let e of [-1, 1])
    i.lump(
      [e * v * 0.45 * y, g - v * 0.12, _ - v * 0.3],
      [e * v * 0.3 * y, g - v * 0.25, _ - v * 0.6],
      v * 0.34,
      v * 0.24,
      b,
      v * 0.4,
    );
  let S = e.legCoat ?? h,
    C = e.leg,
    w = e.swing ?? 0.5;
  for (let e of [!1, !0])
    for (let t of [-1, 1]) {
      let n = e ? d * 0.85 : -d * 0.78,
        r = u,
        a = r * (e ? 0.52 : 0.5),
        o = e ? 1 : -1,
        s = p(t, e),
        l = t * c * 0.55,
        f = n + o * C * 0.8,
        g = [r, n, w, s],
        _ = [a, f, w * 0.75, s + (e ? 0.2 : 0.25)],
        v = { near: g },
        y = { near: g, far: _ },
        b = e ? n + C * 1.1 : n;
      (i.lump(
        [l, r + c * (e ? 0.05 : 0.15), n - o * c * 0.05],
        [l, (r + a) / 2, n - o * C * 0.3],
        c * (e ? 0.6 : 0.46),
        C * (e ? 1.7 : 1.25),
        h,
        m * 0.8,
        0.7,
        v,
      ),
        i.lump(
          [l, (r + a) / 2, n - o * C * 0.3],
          [l, a, f],
          C * (e ? 1.6 : 1.2),
          C * 1.02,
          S,
          C * 1.2,
          0.85,
          v,
        ),
        i.lump([l, a, f], [l, a * 0.36, b], C * 0.95, C * 0.72, S, C * 0.8, 0.9, y),
        i.lump(
          [l, a * 0.36, b],
          [l, C * 0.75, n + C * 0.1],
          C * 0.72,
          C * 0.72,
          S,
          C * 0.6,
          0.95,
          y,
        ),
        i.lump(
          [l, C * 0.72, n],
          [l, C * 0.6, n - C * 1.1],
          C * 0.8,
          C * 0.58,
          S,
          C * 0.6,
          1.15,
          y,
        ));
    }
  let T = u + c * 0.35,
    E = d + c * 0.45,
    D = { near: [T, E, 0.09, 0.1] };
  for (let t = 1; t < e.tail.length; t++) {
    let [n, r, a] = e.tail[t - 1],
      [o, s, c] = e.tail[t];
    i.lump(
      [0, T + n, E + r],
      [0, T + o, E + s],
      a,
      c,
      e.tailCoat ?? h,
      Math.min(a, c) + 0.002,
      1,
      D,
    );
  }
  (r.clay(i, Math.max(C * (n ? 0.52 : 1.15), a * (n ? 0.027 : 0.05))),
    r.ball(0, g - v * 0.2, _ - v * 0.78 - x, v * 0.13, v * 0.1, v * 0.12, n ? 7 : 4, [38, 28, 28]));
  for (let t of [-1, 1]) {
    n && r.ball(t * y * v * 0.56, g + v * 0.2, _ - v * 0.62, v * 0.14, v * 0.15, v * 0.13, 8, f);
    let i = e.ear,
      a = t * y * v * 0.6,
      o = g + v * 0.78,
      s = _ + v * 0.22,
      c = n ? 8 : 3;
    (e.ears === `point` &&
      r.tube(
        [
          [a, o - v * 0.2, s, i * 0.4, i * 0.16],
          [a + t * i * 0.1, o + i * 0.4, s, i * 0.3, i * 0.1],
          [a + t * i * 0.18, o + i * 0.9, s, i * 0.05, i * 0.03],
        ],
        c,
        h,
      ),
      e.ears === `tuft` &&
        r.tube(
          [
            [a, o - v * 0.15, s, i * 0.3, i * 0.18],
            [a, o + i * 0.55, s, i * 0.22, i * 0.1],
            [a, o + i, s, i * 0.04, i * 0.03],
          ],
          c,
          h,
        ),
      e.ears === `round` &&
        r.tube(
          [
            [a * 1.1, o - v * 0.15, s, i * 0.3, i * 0.12],
            [a * 1.35, o + i * 0.4, s, i * 0.5, i * 0.09],
            [a * 1.45, o + i * 0.8, s, i * 0.34, i * 0.06],
            [a * 1.45, o + i * 0.97, s, i * 0.1, i * 0.03],
          ],
          c,
          h,
        ),
      e.ears === `flop` &&
        r.tube(
          [
            [a * 0.95, o + i * 0.02, s, i * 0.1, i * 0.2],
            [a * 1.35, o - i * 0.12, s, i * 0.1, i * 0.36],
            [a * 1.6, o - i * 0.55, s - i * 0.04, i * 0.07, i * 0.34],
            [a * 1.6, o - i * 1, s - i * 0.08, i * 0.04, i * 0.14],
          ],
          c,
          b,
        ));
  }
  return r;
}
function l(e, n) {
  let r = new o(),
    i = new t();
  (i
    .lump([0, 0.085, 0.05], [0, 0.15, 0.012], 0.076, 0.064, e, 0.04, 0.95)
    .lump([0, 0.15, 0.012], [0, 0.235, -0.026], 0.062, 0.044, e, 0.04, 0.9)
    .lump([0, 0.235, -0.026], [0, 0.295, -0.036], 0.042, 0.036, e, 0.03),
    i
      .lump([0, 0.322, -0.038], [0, 0.318, -0.064], 0.042, 0.037, e, 0.02)
      .lump([0, 0.308, -0.077], [0, 0.305, -0.092], 0.022, 0.014, e, 0.02));
  for (let t of [-1, 1])
    (i.lump([t * 0.012, 0.306, -0.078], [t * 0.01, 0.304, -0.088], 0.015, 0.011, e, 0.012),
      i
        .lump([t * 0.024, 0.18, -0.022], [t * 0.024, 0.075, -0.058], 0.024, 0.014, e, 0.03)
        .lump([t * 0.024, 0.075, -0.058], [t * 0.024, 0.016, -0.062], 0.014, 0.0125, e, 0.012)
        .lump([t * 0.024, 0.013, -0.064], [t * 0.025, 0.011, -0.084], 0.014, 0.011, e, 0.01, 1.1),
      i
        .lump([t * 0.048, 0.075, 0.055], [t * 0.056, 0.055, 0], 0.048, 0.033, e, 0.03)
        .lump([t * 0.056, 0.018, 0.01], [t * 0.056, 0.013, -0.055], 0.019, 0.0135, e, 0.016),
      r.tube(
        [
          [t * 0.025, 0.34600000000000003, -0.039999999999999994, 0.019, 0.009],
          [t * 0.03, 0.368, -0.041999999999999996, 0.013, 0.006],
          [t * 0.034, 0.392, -0.041999999999999996, 0.002, 0.002],
        ],
        n ? 8 : 3,
        e,
      ),
      n &&
        r
          .ball(t * 0.0185, 0.324, -0.094, 0.0085, 0.0085, 0.006, 8, [96, 112, 30])
          .ball(t * 0.0188, 0.324, -0.0985, 0.003, 0.0068, 0.0035, 6, f));
  let a = [
    [0.03, 0.02, 0.115],
    [0.08, 0.018, 0.07],
    [0.094, 0.017, 0],
    [0.074, 0.016, -0.07],
    [0.03, 0.014, -0.108],
  ];
  for (let t = 1; t < a.length; t++)
    i.lump(a[t - 1], a[t], 0.0155 - t * 0.001, 0.0145 - t * 0.001, e, 0.01);
  return (
    n && r.ball(0, 0.312, -0.107, 0.0045, 0.0035, 0.004, 6, [150, 92, 88]),
    r.clay(i, n ? 0.0075 : 0.016)
  );
}
function u(e, n) {
  let r = new o(),
    { long: i, fat: a, leg: s } = e,
    c = s + a * 0.95,
    l = i / 2,
    u = e.high,
    d = (t, n, r, i) => {
      if (i > 0.35) return e.breast;
      if (e.bars && Math.abs(t) > a * 0.55 && r > l * 0.1) {
        let t = (r - l * 0.1) / l;
        return (t > 0.25 && t < 0.45) || (t > 0.75 && t < 0.95) ? e.bars : e.wing;
      }
      return typeof e.back == `function` ? e.back(t, n, r, i) : e.back;
    },
    p = new t(),
    m = a * 0.5;
  p.lump([0, c + a * 0.12, l * 0.8], [0, c + a * 0.04, l * 0.2], a * 0.5, a * 0.88, d, m).lump(
    [0, c + a * 0.04, l * 0.2],
    [0, c + a * 0.06, -l * 0.5],
    a * 0.9,
    a * 0.96,
    d,
    m,
  );
  let h = e.tail,
    g = e.fan;
  r.tube(
    [
      [0, c + a * 0.3, l * 0.7, a * 0.5, a * 0.16],
      [0, c + a * 0.05, l + h * 0.4, g * 0.62, a * 0.14],
      [0, c - a * 0.12, l + h, g * 0.75, a * 0.06],
    ],
    n ? 6 : 4,
    (t, n, r) => (r > l + h * 0.7 ? e.tip : e.wing),
  );
  let _ = [c + a * 0.5, -l * 0.7, 0.16, 0.12],
    v = c + a * 0.6 + u,
    y = -l - a * 0.5,
    b = a * 0.42 + 0.003;
  (p
    .lump(
      [0, c + a * 0.3, -l * 0.6],
      [0, c + a * 0.5 + u * 0.5, -l - a * 0.3],
      a * 0.74,
      b * 1.12,
      e.neck,
      m,
      0.95,
      { near: _ },
    )
    .lump(
      [0, c + a * 0.5 + u * 0.5, -l - a * 0.3],
      [0, v, y],
      b * 1.1,
      b * 0.86,
      e.neck,
      b * 0.6,
      0.95,
      { near: _ },
    ),
    p
      .lump(
        [0, v + b * 0.25, y + b * 0.1],
        [0, v + b * 0.16, y - b * 0.35],
        b * 0.92,
        b * 0.74,
        e.head,
        b * 0.5,
        0.9,
        { near: _ },
      )
      .lump(
        [0, v + b * 0.12, y - b * 0.5],
        [0, v + b * 0.05, y - b * 0.95],
        b * 0.5,
        b * 0.2,
        e.head,
        b * 0.4,
        0.9,
        { near: _ },
      ),
    r.clay(p, Math.max(i + u, a * 4) * (n ? 0.03 : 0.075)),
    r.tube(
      [
        [0, v + b * 0.05, y - b * 0.9, b * 0.32, b * 0.26],
        [0, v - (e.hook ? b * 0.3 : b * 0.1), y - b * 1 - e.bill, b * 0.08, b * 0.08],
      ],
      4,
      e.beak,
      { near: _ },
    ));
  for (let t of [-1, 1]) {
    n &&
      r.ball(
        t * b * 0.72,
        v + b * 0.35,
        y - b * 0.3,
        b * 0.17,
        b * 0.17,
        b * 0.17,
        5,
        e.bars ? [190, 92, 34] : f,
        { near: _ },
      );
    let i = t * a * 0.42,
      o = Math.max(0.0022, s * 0.05),
      l = [c - a * 0.3, 0, 0.5, t > 0 ? 0 : 0.5];
    r.tube(
      [
        [i, c - a * 0.3, 0, o * 2.4, o * 2.8],
        [i, s * 0.55, o, o, o],
        [i, o, 0, o, o],
      ],
      n ? 5 : 3,
      e.foot,
      { near: l },
    );
    for (let t of n ? [-0.5, 0, 0.5] : [0])
      r.tube(
        [
          [i, o, 0, o, o],
          [i + t * s * 0.4, o * 0.6, -s * 0.42, o * 0.6, o * 0.5],
        ],
        3,
        e.foot,
        { near: l },
      );
  }
  return r;
}
function d(e, t) {
  let n = new o(),
    r = t ? 8 : 5,
    { long: i, fat: a } = e,
    s = i / 2;
  n.tube(
    [
      [0, 0, s + a * 0.6, a * 0.3, a * 0.2],
      [0, 0, s * 0.7, a * 0.7, a * 0.6],
      [0, 0, -s * 0.1, a * 0.95, a * 0.9],
      [0, a * 0.08, -s * 0.75, a * 0.75, a * 0.78],
      [0, a * 0.2, -s - a * 0.4, a * 0.46, a * 0.46],
    ],
    r,
    (t, n, r, i) =>
      i > 0.1 ? e.breast : typeof e.back == `function` ? e.back(t, n, r, i) : e.back,
  );
  let c = a * 0.42 + 0.003,
    l = -s - a * 0.85;
  n.tube(
    [
      [0, a * 0.2, l + c * 1.1, c, c],
      [0, a * 0.25, l, c * 0.98, c * 0.98],
      [0, a * 0.2, l - c * 0.9, c * 0.4, c * 0.4],
      [0, a * 0.14, l - c - e.bill, c * 0.08, c * 0.08],
    ],
    r,
    (t, n, r) => (r < l - c * 0.85 ? e.beak : e.head),
  );
  let u = e.tail,
    d = e.fan,
    f = [0, 0.5, 1].map((e) =>
      [-1, -0.5, 0, 0.5, 1].map((t) => [
        t * (a * 0.5 + (d * 1.5 - a * 0.5) * e),
        0.004 - Math.abs(t) * 0.008,
        s * 0.8 + u * e * 1.15 * (1 - Math.abs(t) * 0.12),
      ]),
    );
  n.sheet(f, (t, n, r) => (r > s * 0.8 + u * 0.85 ? e.tip : e.wing));
  let p = e.span / 2,
    m = e.pointed ?? 0,
    h = e.chord,
    g = [
      [0.05, 0.35, 1],
      [0.25, 0.5, 1.02],
      [0.46, 0.62, 0.98],
      [0.66, 0.45 - m * 0.4, 0.86 - m * 0.25],
      [0.85, 0.08 - m * 0.9, 0.66 - m * 0.5],
      [1, -0.42 - m * 1.5, 0.24],
    ];
  for (let t of [-1, 1]) {
    let r = p * 0.46,
      i = [t * p * 0.06, a * 0.45, t * 0.78, 0],
      o = [t * r, a * 0.45, t * 0.62, -0.17],
      c = g.map(([e, n, r]) =>
        [0, 0.35, 0.7, 1].map((i) => [
          t * e * p,
          a * 0.45 + Math.sin(i * Math.PI) * h * 0.05 - i * h * 0.03 + e * p * 0.04,
          -s * 0.15 - n * h + i * r * h,
        ]),
      );
    n.sheet(
      c,
      (t, n, r) =>
        Math.abs(t) > p * 0.8
          ? e.tip
          : e.bars && r > h * 0.25
            ? e.bars
            : r > -s * 0.15 + h * 0.28
              ? v(e.wing, e.tip)
              : e.wing,
      (e) => (e > 2 ? { near: i, far: o, wing: !0 } : { near: i, wing: !0 }),
    );
  }
  return n;
}
var f, p, m, h, g, _, v, y, b, x, S;
function C() {
  return (C = e(() => {
    (n(),
      s(),
      (f = [5, 5, 6]),
      (p = (e, t) => (e > 0 === t ? 0 : 0.5)),
      (m = (e, t, n, r) => {
        let i =
          (Math.sin(n * 150 + Math.sin(t * 60) * 1.2 + Math.abs(e) * 30) > 0.35 ? 0.58 : 1) *
          (r > 0.55 ? 1.35 : 1);
        return [128 * i, 112 * i, 92 * i];
      }),
      (h = (e, t, n, r) => ((r > 0.2 && n < 0.05) || t < 0.045 ? [226, 222, 214] : [26, 25, 27])),
      (g = {
        rat: {
          h: 0.084,
          long: 0.125,
          fat: 0.04,
          belly: 0.5,
          neck: [-0.014, 0.052],
          head: 0.0245,
          muzzle: 0.021,
          ears: `round`,
          ear: 0.019,
          leg: 0.007,
          swing: 0.6,
          tail: [
            [-0.02, 0, 0.0075],
            [-0.04, 0.05, 0.0055],
            [-0.05, 0.12, 0.0042],
            [-0.05, 0.2, 0.002],
          ],
          coat: r([94, 82, 70], 0.2),
          tailCoat: [150, 116, 106],
          legCoat: [126, 100, 90],
        },
        cat: {
          h: 0.25,
          long: 0.24,
          fat: 0.062,
          belly: 0.15,
          neck: [0.015, 0.07],
          head: 0.046,
          muzzle: 0.016,
          ears: `point`,
          ear: 0.045,
          leg: 0.017,
          swing: 0.42,
          tail: [
            [0, 0, 0.016],
            [0.06, 0.06, 0.014],
            [0.16, 0.09, 0.013],
            [0.25, 0.06, 0.01],
          ],
          coat: m,
        },
        tuxedo: {
          h: 0.25,
          long: 0.24,
          fat: 0.064,
          belly: 0.2,
          neck: [0.015, 0.07],
          head: 0.047,
          muzzle: 0.016,
          ears: `point`,
          ear: 0.045,
          leg: 0.017,
          swing: 0.42,
          tail: [
            [0, 0, 0.016],
            [0.06, 0.06, 0.014],
            [0.16, 0.09, 0.013],
            [0.25, 0.06, 0.01],
          ],
          coat: h,
        },
        squirrel: {
          h: 0.1,
          long: 0.1,
          fat: 0.036,
          neck: [0.012, 0.035],
          head: 0.024,
          muzzle: 0.012,
          ears: `tuft`,
          ear: 0.018,
          leg: 0.009,
          swing: 0.7,
          tail: [
            [0, 0, 0.014],
            [0.03, 0.03, 0.026],
            [0.09, 0.045, 0.036],
            [0.15, 0.05, 0.034],
            [0.19, 0.085, 0.02],
            [0.185, 0.105, 0.006],
          ],
          coat: [124, 108, 92],
        },
        dog: {
          h: 0.36,
          long: 0.34,
          fat: 0.088,
          neck: [0.1, 0.12],
          head: 0.072,
          muzzle: 0.06,
          ears: `flop`,
          ear: 0.085,
          leg: 0.024,
          swing: 0.45,
          tail: [
            [0, 0, 0.022],
            [0.07, 0.05, 0.02],
            [0.15, 0.06, 0.016],
            [0.2, 0.04, 0.006],
          ],
          coat: r([150, 128, 102], 0.14),
          face: r([142, 120, 96], 0.1),
        },
        raccoon: {
          h: 0.24,
          long: 0.26,
          fat: 0.1,
          belly: 0.4,
          neck: [-0.01, 0.11],
          head: 0.062,
          muzzle: 0.032,
          ears: `round`,
          ear: 0.04,
          leg: 0.02,
          swing: 0.4,
          tail: [
            [-0.03, 0, 0.034],
            [-0.06, 0.07, 0.046],
            [-0.085, 0.16, 0.044],
            [-0.1, 0.23, 0.02],
          ],
          coat: r([112, 106, 98], 0.25),
          tailCoat: (e, t, n) => (Math.sin(n * 150) > 0 ? [38, 34, 32] : [150, 140, 124]),
          legCoat: [62, 56, 52],
          face: (e, t, n) => (n < -0.26 && t < 0.25 && t > 0.21 ? [26, 24, 24] : [168, 162, 150]),
        },
        goat: {
          h: 0.66,
          long: 0.56,
          fat: 0.17,
          belly: 0.45,
          neck: [0.17, 0.2],
          head: 0.085,
          muzzle: 0.1,
          narrow: 0.75,
          ears: `flop`,
          ear: 0.11,
          leg: 0.032,
          swing: 0.35,
          tail: [
            [0.02, 0, 0.03],
            [0.07, 0.05, 0.03],
            [0.1, 0.08, 0.012],
          ],
          coat: r([206, 196, 178], 0.1),
          legCoat: [120, 100, 80],
        },
      }));
    {
      let e = r([124, 108, 92], 0.2);
      g.squirrel.coat = (t, n, r, i) => (i > 0.45 ? [214, 206, 194] : e(t, n, r, i));
    }
    ((_ = {
      pigeon: {
        long: 0.17,
        fat: 0.05,
        leg: 0.055,
        span: 0.66,
        chord: 0.13,
        tail: 0.11,
        fan: 0.055,
        back: [142, 148, 156],
        breast: [122, 122, 136],
        neck: [74, 100, 92],
        head: [88, 96, 110],
        beak: [60, 56, 56],
        foot: [176, 84, 76],
        wing: [170, 175, 180],
        tip: [84, 88, 96],
        bars: [48, 48, 54],
        bill: 0.02,
        high: 0.07,
      },
      sparrow: {
        long: 0.075,
        fat: 0.024,
        leg: 0.02,
        span: 0.23,
        chord: 0.055,
        tail: 0.055,
        fan: 0.02,
        back: r([122, 88, 58], 0.3),
        breast: [176, 164, 148],
        neck: [120, 78, 52],
        head: [118, 112, 104],
        beak: [52, 46, 42],
        foot: [150, 110, 96],
        wing: [126, 94, 66],
        tip: [92, 72, 56],
        bill: 0.01,
        high: 0.028,
      },
      starling: {
        long: 0.11,
        fat: 0.031,
        leg: 0.03,
        span: 0.38,
        chord: 0.07,
        tail: 0.06,
        fan: 0.025,
        back: r([40, 42, 46], 0.5),
        breast: [44, 46, 50],
        neck: [40, 52, 50],
        head: [40, 40, 50],
        beak: [196, 170, 70],
        foot: [150, 90, 70],
        wing: [58, 52, 48],
        tip: [44, 42, 42],
        bill: 0.024,
        high: 0.035,
        pointed: 0.35,
      },
      dove: {
        long: 0.15,
        fat: 0.042,
        leg: 0.035,
        span: 0.45,
        chord: 0.1,
        tail: 0.15,
        fan: 0.035,
        back: [168, 150, 134],
        breast: [196, 168, 154],
        neck: [178, 156, 142],
        head: [178, 158, 144],
        beak: [40, 36, 36],
        foot: [170, 90, 84],
        wing: [160, 146, 134],
        tip: [100, 92, 88],
        bill: 0.016,
        high: 0.05,
        pointed: 0.2,
      },
      gull: {
        long: 0.25,
        fat: 0.068,
        leg: 0.08,
        span: 1.18,
        chord: 0.16,
        tail: 0.12,
        fan: 0.06,
        back: [186, 190, 194],
        breast: [240, 240, 238],
        neck: [240, 240, 238],
        head: [238, 238, 236],
        beak: [220, 178, 60],
        foot: [214, 176, 80],
        wing: [186, 190, 194],
        tip: [36, 36, 40],
        bill: 0.045,
        high: 0.06,
        pointed: 0.3,
      },
      crow: {
        long: 0.23,
        fat: 0.058,
        leg: 0.07,
        span: 0.92,
        chord: 0.19,
        tail: 0.16,
        fan: 0.06,
        back: [28, 28, 32],
        breast: [26, 26, 30],
        neck: [26, 26, 30],
        head: [24, 24, 28],
        beak: [20, 20, 22],
        foot: [22, 22, 22],
        wing: [30, 30, 35],
        tip: [22, 22, 26],
        bill: 0.05,
        high: 0.06,
      },
      hawk: {
        long: 0.29,
        fat: 0.075,
        leg: 0.06,
        span: 1.22,
        chord: 0.25,
        tail: 0.2,
        fan: 0.12,
        back: r([104, 78, 56], 0.25),
        breast: [224, 210, 188],
        neck: [130, 96, 68],
        head: [116, 84, 60],
        beak: [52, 50, 50],
        foot: [210, 180, 70],
        wing: [150, 122, 94],
        tip: [66, 52, 42],
        bill: 0.02,
        hook: !0,
        high: 0.05,
      },
      falcon: {
        long: 0.25,
        fat: 0.064,
        leg: 0.05,
        span: 1.02,
        chord: 0.16,
        tail: 0.16,
        fan: 0.05,
        back: [92, 100, 112],
        breast: [224, 216, 204],
        neck: [90, 96, 108],
        head: [54, 58, 66],
        beak: [52, 52, 56],
        foot: [214, 184, 60],
        wing: [98, 106, 118],
        tip: [50, 52, 58],
        bill: 0.018,
        hook: !0,
        high: 0.045,
        pointed: 0.45,
      },
      parakeet: {
        long: 0.13,
        fat: 0.036,
        leg: 0.025,
        span: 0.5,
        chord: 0.085,
        tail: 0.15,
        fan: 0.025,
        back: [88, 164, 60],
        breast: [178, 186, 160],
        neck: [150, 166, 140],
        head: [92, 166, 66],
        beak: [206, 160, 124],
        foot: [130, 120, 110],
        wing: [76, 150, 62],
        tip: [40, 74, 110],
        bill: 0.014,
        hook: !0,
        high: 0.035,
        pointed: 0.3,
      },
      duck: {
        long: 0.3,
        fat: 0.088,
        leg: 0.055,
        span: 0.88,
        chord: 0.13,
        tail: 0.09,
        fan: 0.045,
        back: r([132, 120, 106], 0.25),
        breast: [98, 62, 46],
        neck: [34, 84, 56],
        head: [30, 82, 54],
        beak: [206, 178, 66],
        foot: [218, 120, 46],
        wing: [126, 118, 110],
        tip: [80, 76, 74],
        bill: 0.05,
        high: 0.11,
      },
      hen: {
        long: 0.26,
        fat: 0.1,
        leg: 0.12,
        span: 0.6,
        chord: 0.17,
        tail: 0.13,
        fan: 0.06,
        back: r([116, 76, 54], 0.3),
        breast: [134, 94, 68],
        neck: [146, 104, 70],
        head: [150, 62, 52],
        beak: [206, 170, 90],
        foot: [206, 170, 80],
        wing: [110, 70, 48],
        tip: [66, 46, 38],
        bill: 0.022,
        high: 0.14,
      },
      turkey: {
        long: 0.52,
        fat: 0.19,
        leg: 0.3,
        span: 1.3,
        chord: 0.36,
        tail: 0.36,
        fan: 0.12,
        back: r([66, 48, 38], 0.4),
        breast: [74, 52, 40],
        neck: [150, 104, 104],
        head: [158, 116, 122],
        beak: [186, 164, 130],
        foot: [160, 110, 96],
        wing: [96, 80, 66],
        tip: [120, 110, 96],
        bill: 0.035,
        high: 0.36,
      },
    }),
      (v = (e, t) => [(e[0] + t[0]) / 2, (e[1] + t[1]) / 2, (e[2] + t[2]) / 2]),
      (y = (e, t) => ({
        make: (e) => t(e).shape(),
        to: [Math.max(8, e * 60), Math.max(60, e * 420)],
      })),
      (b = { "cat.sits": y(0.38, (e) => l(m, e)), "tuxedo.sits": y(0.38, (e) => l(h, e)) }));
    for (let [e, t] of Object.entries(g)) b[e] = y(t.h * 1.2, (e) => c(t, e));
    for (let [e, t] of Object.entries(_))
      ((b[e] = y(t.leg + t.fat * 2 + t.high, (e) => u(t, e))),
        (b[e + `.flies`] = y(t.span * 0.9, (e) => d(t, e))));
    x = {};
    for (let [e, t] of Object.entries(g))
      x[e] = [t.h + t.neck[0] - t.head * 0.32, t.long / 2 + t.neck[1] + t.head * 0.8 + t.muzzle];
    S = {
      pigeon: [8, 11],
      sparrow: [15, 8],
      starling: [11, 12],
      dove: [9, 11],
      gull: [3, 9],
      crow: [4, 9],
      hawk: [3, 9],
      falcon: [5, 14],
      parakeet: [11, 12],
      duck: [8, 14],
      hen: [7, 4],
      turkey: [5, 7],
    };
  }))();
}
export { o as a, C as i, b as n, s as o, x as r, S as t };
