import { t as e } from "./rolldown-runtime-7wO0g93q.js";
function t(e, t, n, r = n, i = 0.03) {
  let a = t[0] - e[0],
    o = t[1] - e[1],
    s = t[2] - e[2],
    c = a * a + o * o + s * s || 1e-9;
  return {
    k: i,
    ...d(Math.max(n, r), e, t),
    d(t, i, l) {
      let u = t - e[0],
        d = i - e[1],
        f = l - e[2],
        p = Math.min(1, Math.max(0, (u * a + d * o + f * s) / c));
      return Math.hypot(u - a * p, d - o * p, f - s * p) - (n + (r - n) * p);
    },
  };
}
function n(e, t, n = 0.03, r = 0, i = 0, a = 0) {
  let o = Math.cos(r),
    s = Math.sin(r),
    c = Math.cos(i),
    l = Math.sin(i),
    u = Math.cos(a),
    f = Math.sin(a),
    p = Math.max(...t);
  return {
    k: n,
    ...d(p, e),
    d(n, r, i) {
      let a = n - e[0],
        d = r - e[1],
        p = i - e[2],
        m = a * o + p * s,
        h = -a * s + p * o,
        g = d * c + h * l,
        _ = -d * l + h * c,
        v = m * u + g * f,
        y = -m * f + g * u,
        b = Math.hypot(v / t[0], y / t[1], _ / t[2]),
        x = Math.hypot(v / (t[0] * t[0]), y / (t[1] * t[1]), _ / (t[2] * t[2]));
      return x < 1e-9 ? -Math.min(...t) : (b * (b - 1)) / x;
    },
  };
}
function r(e, t, n = 0.02, r = 0.02, i = 0, a = 0, o = 0) {
  let s = Math.cos(i),
    c = Math.sin(i),
    l = Math.cos(a),
    u = Math.sin(a),
    f = Math.cos(o),
    p = Math.sin(o);
  return {
    k: r,
    ...d(Math.hypot(...t), e),
    d(r, i, a) {
      let o = r - e[0],
        d = i - e[1],
        m = a - e[2],
        h = o * s + m * c,
        g = -o * c + m * s,
        _ = d * l + g * u,
        v = -d * u + g * l,
        y = h * f + _ * p,
        b = -h * p + _ * f,
        x = Math.abs(y) - t[0] + n,
        S = Math.abs(b) - t[1] + n,
        C = Math.abs(v) - t[2] + n;
      return (
        Math.hypot(Math.max(x, 0), Math.max(S, 0), Math.max(C, 0)) +
        Math.min(Math.max(x, S, C), 0) -
        n
      );
    },
  };
}
function i(e, t, n, r, i, a, o = 0.04, s = 1, c = 0.6) {
  let l = e[1] - t[1];
  return {
    k: o,
    ...d(Math.max(n, r) * Math.max(1, 1 / s) + a, e, t),
    d(o, u, d) {
      let f = Math.min(1, Math.max(0, (e[1] - u) / l)),
        p = o - (e[0] + (t[0] - e[0]) * f),
        m = (d - (e[2] + (t[2] - e[2]) * f)) / s,
        h = Math.atan2(m, p),
        g =
          n +
          (r - n) * f ** 0.8 +
          a * f * (Math.sin(h * i + c * f * 3) + 0.5 * Math.sin(h * (i * 2 + 1) + 2 + f * 4)),
        _ = (Math.hypot(p, m) - g) * 0.85 * Math.min(1, s),
        v = Math.abs(u - (e[1] + t[1]) / 2) - l / 2;
      return Math.min(Math.max(_, v), 0) + Math.hypot(Math.max(_, 0), Math.max(v, 0));
    },
  };
}
function a(e, t) {
  let n = e.filter((e) => !e.cut),
    r = t * 2.5,
    i = [0, 1, 2].map((e) => Math.min(...n.map((t) => t.lo[e])) - r),
    a = [0, 1, 2].map((e) => Math.max(...n.map((t) => t.hi[e])) + r),
    o = Math.ceil((a[0] - i[0]) / t) + 1,
    s = Math.ceil((a[1] - i[1]) / t) + 1,
    c = Math.ceil((a[2] - i[2]) / t) + 1,
    l = new Float32Array(o * s * c).fill(9);
  for (let n of e) {
    let e = n.k + t * 2,
      r = [0, 1, 2].map((r) => Math.max(0, Math.floor((n.lo[r] - e - i[r]) / t))),
      a = [0, 1, 2].map((r) => Math.min([o, s, c][r] - 1, Math.ceil((n.hi[r] + e - i[r]) / t))),
      u = t * 3.5 * 1.5 + n.k;
    for (let e = r[2]; e <= a[2]; e += 4)
      for (let c = r[1]; c <= a[1]; c += 4)
        for (let d = r[0]; d <= a[0]; d += 4) {
          let r = n.d(i[0] + (d + 1.5) * t, i[1] + (c + 1.5) * t, i[2] + (e + 1.5) * t);
          if (r > u) continue;
          let f = r < -u && !n.cut,
            p = Math.min(a[2], e + 4 - 1),
            m = Math.min(a[1], c + 4 - 1),
            h = Math.min(a[0], d + 4 - 1);
          for (let a = e; a <= p; a++)
            for (let e = c; e <= m; e++)
              for (let c = d, u = (a * s + e) * o + c; c <= h; c++, u++) {
                let o = l[u];
                if (f) {
                  r < o && (l[u] = r);
                  continue;
                }
                let s = n.d(i[0] + c * t, i[1] + e * t, i[2] + a * t);
                if (n.cut) {
                  let e = Math.max(n.k - Math.abs(o + s), 0) / (n.k || 1);
                  l[u] = Math.max(o, -s) + (e * e * n.k) / 4;
                } else {
                  let e = Math.max(n.k - Math.abs(o - s), 0) / (n.k || 1);
                  l[u] = Math.min(o, s) - (e * e * n.k) / 4;
                }
              }
        }
  }
  let u = new Int32Array(o * s * c).fill(-1),
    d = [],
    f = [],
    p = [],
    m = [1, o, o * s];
  for (let e = 0; e < c - 1; e++)
    for (let n = 0; n < s - 1; n++)
      for (let r = 0, a = (e * s + n) * o; r < o - 1; r++, a++) {
        let s = l[a] < 0,
          c = m[2];
        if (
          s === l[a + 1] < 0 &&
          s === l[a + o] < 0 &&
          s === l[a + o + 1] < 0 &&
          s === l[a + c] < 0 &&
          s === l[a + c + 1] < 0 &&
          s === l[a + c + o] < 0 &&
          s === l[a + c + o + 1] < 0
        )
          continue;
        let p = [
            l[a],
            l[a + 1],
            l[a + o],
            l[a + o + 1],
            l[a + m[2]],
            l[a + m[2] + 1],
            l[a + m[2] + o],
            l[a + m[2] + o + 1],
          ],
          h = 0;
        for (let e of p) e < 0 && h++;
        if (!h || h === 8) continue;
        let g = 0,
          _ = 0,
          v = 0,
          y = 0;
        for (let e = 0; e < 8; e++)
          for (let t of [1, 2, 4]) {
            if (e & t) continue;
            let n = e | t;
            if (p[e] < 0 == p[n] < 0) continue;
            let r = p[e] / (p[e] - p[n]);
            ((g += (e & 1) + (t === 1 ? r : 0)),
              (_ += ((e >> 1) & 1) + (t === 2 ? r : 0)),
              (v += ((e >> 2) & 1) + (t === 4 ? r : 0)),
              y++);
          }
        ((g /= y), (_ /= y), (v /= y));
        let b = (e, t) => t(0) * (1 - e) + t(1) * e,
          x = b(v, (e) => b(_, (t) => p[e * 4 + t * 2 + 1] - p[e * 4 + t * 2])),
          S = b(v, (e) => b(g, (t) => p[e * 4 + 2 + t] - p[e * 4 + t])),
          C = b(_, (e) => b(g, (t) => p[4 + e * 2 + t] - p[e * 2 + t])),
          w = Math.hypot(x, S, C) || 1;
        ((u[a] = d.length / 3),
          d.push(i[0] + (r + g) * t, i[1] + (n + _) * t, i[2] + (e + v) * t),
          f.push(x / w, S / w, C / w));
      }
  for (let e = 1; e < c - 1; e++)
    for (let t = 1; t < s - 1; t++)
      for (let n = 1, r = (e * s + t) * o + 1; n < o - 1; n++, r++)
        for (let e = 0; e < 3; e++) {
          let t = l[r] < 0;
          if (t === l[r + m[e]] < 0) continue;
          let n = m[(e + 1) % 3],
            i = m[(e + 2) % 3],
            a = [u[r - n - i], u[r - i], u[r], u[r - n]];
          t || a.reverse();
          let o = (e, t) =>
            Math.hypot(
              d[3 * e] - d[3 * t],
              d[3 * e + 1] - d[3 * t + 1],
              d[3 * e + 2] - d[3 * t + 2],
            );
          o(a[0], a[2]) <= o(a[1], a[3])
            ? p.push(a[0], a[1], a[2], a[0], a[2], a[3])
            : p.push(a[1], a[2], a[3], a[1], a[3], a[0]);
        }
  return { p: Float32Array.from(d), n: Float32Array.from(f), i: Uint32Array.from(p) };
}
function o(e, t) {
  let { p: n, n: r } = e,
    i = Int32Array.from(e.i),
    a = n.length / 3,
    o = new Float64Array(a * 10),
    s = Array.from({ length: a }, () => []),
    c = new Uint8Array(i.length / 3),
    l = new Int32Array(a).fill(-1),
    u = i.length / 3;
  if (u <= t) return e;
  let d = (e, t, r) => {
    let i = n[3 * t] - n[3 * e],
      a = n[3 * t + 1] - n[3 * e + 1],
      o = n[3 * t + 2] - n[3 * e + 2],
      s = n[3 * r] - n[3 * e],
      c = n[3 * r + 1] - n[3 * e + 1],
      l = n[3 * r + 2] - n[3 * e + 2];
    return [a * l - o * c, o * s - i * l, i * c - a * s];
  };
  for (let e = 0; e < i.length; e += 3) {
    let [t, r, a] = [i[e], i[e + 1], i[e + 2]],
      c = d(t, r, a),
      l = Math.hypot(c[0], c[1], c[2]) || 1e-12,
      u = c[0] / l,
      f = c[1] / l,
      p = c[2] / l,
      m = -(u * n[3 * t] + f * n[3 * t + 1] + p * n[3 * t + 2]),
      h = [u * u, u * f, u * p, u * m, f * f, f * p, f * m, p * p, p * m, m * m];
    for (let n of [t, r, a]) {
      s[n].push(e / 3);
      for (let e = 0; e < 10; e++) o[n * 10 + e] += h[e] * l * 0.5;
    }
  }
  let f = (e, t) => {
      let i = e * 10,
        a = t * 10,
        s = n[3 * t],
        c = n[3 * t + 1],
        l = n[3 * t + 2],
        u = 1 - (r[3 * e] * r[3 * t] + r[3 * e + 1] * r[3 * t + 1] + r[3 * e + 2] * r[3 * t + 2]),
        d = Math.hypot(n[3 * e] - s, n[3 * e + 1] - c, n[3 * e + 2] - l);
      return (
        (o[i + 0] + o[a + 0]) * s * s +
        2 * (o[i + 1] + o[a + 1]) * s * c +
        2 * (o[i + 2] + o[a + 2]) * s * l +
        2 * (o[i + 3] + o[a + 3]) * s +
        (o[i + 4] + o[a + 4]) * c * c +
        2 * (o[i + 5] + o[a + 5]) * c * l +
        2 * (o[i + 6] + o[a + 6]) * c +
        (o[i + 7] + o[a + 7]) * l * l +
        2 * (o[i + 8] + o[a + 8]) * l +
        (o[i + 9] + o[a + 9]) +
        u * d ** 4 * 0.4 +
        0.001 * d ** 4
      );
    },
    p = (e, t) => {
      let r = s[e],
        a = n[3 * e],
        o = n[3 * e + 1],
        l = n[3 * e + 2],
        u = n[3 * t],
        d = n[3 * t + 1],
        f = n[3 * t + 2];
      for (let s = 0; s < r.length; s++) {
        let p = r[s];
        if (c[p]) continue;
        let m = i[3 * p],
          h = i[3 * p + 1],
          g = i[3 * p + 2];
        if (m === t || h === t || g === t) continue;
        let _ = m === e ? h : h === e ? g : m,
          v = m === e ? g : h === e ? m : h,
          y = n[3 * _],
          b = n[3 * _ + 1],
          x = n[3 * _ + 2],
          S = n[3 * v] - y,
          C = n[3 * v + 1] - b,
          w = n[3 * v + 2] - x,
          T = C * (l - x) - w * (o - b),
          E = w * (a - y) - S * (l - x),
          D = S * (o - b) - C * (a - y),
          O = C * (f - x) - w * (d - b),
          k = w * (u - y) - S * (f - x),
          A = S * (d - b) - C * (u - y),
          j = O * O + k * k + A * A,
          M = T * O + E * k + D * A;
        if (M <= 0 || j < 1e-18 || M * M < 0.1225 * j * (T * T + E * E + D * D)) return !0;
      }
      return !1;
    },
    m = 0;
  {
    let e = [];
    for (let t = 0; t < i.length; t += 33) e.push(f(i[t], i[t + 1]));
    (e.sort((e, t) => e - t), (m = Math.max(1e-12, e[(e.length * 0.3) | 0])));
  }
  for (let e = 0; e < 40 && u > t; e++, m *= 1.9)
    for (let e = 0; e < c.length && u > t; e++)
      if (!c[e])
        for (let t = 0; t < 3; t++) {
          let n = i[3 * e + t],
            r = i[3 * e + ((t + 1) % 3)],
            a = f(n, r),
            l = f(r, n);
          if ((l < a && (([n, r] = [r, n]), (a = l)), !(a > m || p(n, r)))) {
            for (let e of s[n]) {
              if (c[e]) continue;
              let t = [i[3 * e], i[3 * e + 1], i[3 * e + 2]];
              if (t.includes(r)) ((c[e] = 1), u--);
              else {
                for (let a = 0; a < 3; a++) t[a] === n && (i[3 * e + a] = r);
                s[r].push(e);
              }
            }
            for (let e = 0; e < 10; e++) o[r * 10 + e] += o[n * 10 + e];
            ((s[n] = []), (s[r] = s[r].filter((e) => !c[e])));
            break;
          }
        }
  let h = [],
    g = [],
    _ = [];
  for (let e = 0; e < c.length; e++)
    if (!c[e])
      for (let t = 0; t < 3; t++) {
        let a = i[3 * e + t];
        (l[a] < 0 &&
          ((l[a] = h.length / 3),
          h.push(n[3 * a], n[3 * a + 1], n[3 * a + 2]),
          g.push(r[3 * a], r[3 * a + 1], r[3 * a + 2])),
          _.push(l[a]));
      }
  return { p: Float32Array.from(h), n: Float32Array.from(g), i: Uint32Array.from(_) };
}
function s(e, t, n, r) {
  let i = new Map();
  for (let t of e) {
    let e = n ? (t.fine ?? 0) : 0,
      r = i.get(e);
    r ? r.push(t) : i.set(e, [t]);
  }
  let s = [];
  for (let [e, c] of i) {
    let i = a(c, e ? t * 0.42 : t),
      l = i.i.length / 3;
    s.push(o(i, e ? Math.min(1500, l * 0.45) : n ? (r ?? l * 0.36) : l * 0.18));
  }
  if (s.length === 1) return s[0];
  let c = {
      p: new Float32Array(s.reduce((e, t) => e + t.p.length, 0)),
      n: new Float32Array(s.reduce((e, t) => e + t.n.length, 0)),
      i: new Uint32Array(s.reduce((e, t) => e + t.i.length, 0)),
    },
    l = 0,
    u = 0;
  for (let e of s) {
    (c.p.set(e.p, l), c.n.set(e.n, l));
    for (let t = 0; t < e.i.length; t++) c.i[u + t] = e.i[t] + l / 3;
    ((l += e.p.length), (u += e.i.length));
  }
  return c;
}
function c(e, t, n, r, i, a = {}) {
  let o = e.lod === 0 ? r : e.lod === 1 ? r * 1.8 : r * 5,
    c = t + `@` + o,
    l = p.get(c);
  l || p.set(c, (l = s(n(), o, e.lod === 0, a.most)));
  let u = e.pen(`solid`, a),
    d = i.tint ?? [255, 255, 255],
    f = u.count;
  u.surface(i.surface ?? `bronze`, i.wear ?? 0.35, i.gloss ?? 0)
    .tint(d[0], d[1], d[2])
    .data(0.25, 0, 0, 0.5);
  let m = 1 / 0;
  for (let e = 1; e < l.p.length; e += 3) m = Math.min(m, l.p[e]);
  for (let e = 0; e < l.p.length; e += 3)
    (u.shade(Math.min(1, 0.82 + 0.18 * l.n[e + 1] + 0.12)),
      u.vertex(
        l.p[e],
        l.p[e + 1],
        l.p[e + 2],
        l.n[e],
        l.n[e + 1],
        l.n[e + 2],
        l.p[e] + l.p[e + 2],
        l.p[e + 1] - m,
      ));
  for (let e = 0; e < l.i.length; e += 3) u.triangle(f + l.i[e], f + l.i[e + 1], f + l.i[e + 2]);
}
function l(e = {}) {
  let r = e.h ?? 2,
    a = (e) => [e[0] * r, e[1] * r, e[2] * r],
    o = e.hips ?? [0, 0.52, 0],
    s = e.chest ?? [o[0], o[1] + 0.2, o[2]],
    c = e.head ?? [s[0], s[1] + 0.214, s[2] + 0.014],
    l = e.look ?? 0,
    u = Math.cos(l),
    d = Math.sin(l),
    p = [],
    h = (t, n, r, i = e.headed ?? 1.1) =>
      a([c[0] + (t * u + r * d) * i, c[1] + n * i, c[2] + (-t * d + r * u) * i]),
    g = e.wear === `coat` || e.wear === `suit` ? 1.1 : 1;
  (p.push(
    n(a([s[0], s[1] - 0.005, s[2]]), [0.1 * r * g, 0.115 * r, 0.068 * r * g], 0),
    n(a([o[0], o[1] + 0.03, o[2]]), [0.083 * r * g, 0.085 * r, 0.064 * r * g], 0.07 * r),
  ),
    p.push(
      t(
        a([s[0] - 0.085, s[1] + 0.082, s[2]]),
        a([s[0] + 0.085, s[1] + 0.082, s[2]]),
        0.037 * r * g,
        0.037 * r * g,
        0.05 * r,
      ),
    ),
    p.push(
      t(
        a([s[0], s[1] + 0.1, s[2]]),
        a([c[0], c[1] - 0.03, c[2] - 0.01]),
        0.034 * r,
        0.03 * r,
        0.02 * r,
      ),
    ));
  for (let e of [-1, 1])
    p.push(
      t(
        a([s[0] + e * 0.062, s[1] + 0.09, s[2] - 0.008]),
        a([s[0], s[1] + 0.128, s[2] - 0.004]),
        0.032 * r,
        0.026 * r,
        0.03 * r,
      ),
    );
  let _ = r * (e.headed ?? 1.1),
    v = p.length,
    y = a([s[0], s[1] + 0.1, s[2]]);
  (p.push(t(y, h(0, -0.03, -0.012), 0.036 * r, 0.031 * _, 0.02 * r)),
    p.push(
      n(h(0, 0.008, 0), [0.046 * _, 0.06 * _, 0.056 * _], 0.012 * _, -l),
      n(h(0, -0.026, 0.014), [0.034 * _, 0.037 * _, 0.037 * _], 0.015 * _, -l),
      n(h(0, -0.052, 0.041), [0.014 * _, 0.011 * _, 0.012 * _], 0.012 * _),
    ));
  for (let e of [-1, 1])
    p.push(
      n(h(e * 0.026, -0.004, 0.037), [0.014 * _, 0.012 * _, 0.013 * _], 0.012 * _),
      n(h(e * 0.047, 0, -0.002), [0.006 * _, 0.015 * _, 0.01 * _], 0.004 * _, -l),
    );
  p.push(t(h(-0.023, 0.0165, 0.046), h(0.023, 0.0165, 0.046), 0.0075 * _, 0.0075 * _, 0.01 * _));
  for (let e of [-1, 1])
    p.push(f(n(h(e * 0.0185, 0.005, 0.06), [0.0105 * _, 0.007 * _, 0.011 * _], 0.004 * _)));
  for (let e of [-1, 1])
    p.push(n(h(e * 0.018, 0.0035, 0.0465), [0.0085 * _, 0.0075 * _, 0.008 * _], 0.002 * _));
  (p.push(
    t(h(0, 0.014, 0.053), h(0, -0.009, 0.067), 0.0055 * _, 0.0085 * _, 0.007 * _),
    t(h(-0.008, -0.012, 0.058), h(0.008, -0.012, 0.058), 0.0055 * _, 0.0055 * _, 0.004 * _),
  ),
    p.push(
      t(h(-0.011, -0.0275, 0.051), h(0.011, -0.0275, 0.051), 0.0042 * _, 0.0042 * _, 0.004 * _),
      t(h(-0.009, -0.0345, 0.0505), h(0.009, -0.0345, 0.0505), 0.0045 * _, 0.0045 * _, 0.004 * _),
    ),
    e.beard && p.push(n(h(0, -0.05, 0.034), [0.027 * _, 0.027 * _, 0.02 * _], 0.012 * _, -l)));
  let b = e.hair ?? `short`;
  {
    let e = n(h(0, 0.024, -0.012), [0.0535 * _, 0.0575 * _, 0.059 * _], 0.003 * _, -l),
      t = 1 / (0.0085 * _);
    p.push({
      ...e,
      d: (n, r, i) =>
        e.d(n, r, i) -
        0.003 *
          _ *
          (Math.sin(n * t + 2 * Math.sin(r * t * 0.5)) + Math.sin(i * t * 0.9 + r * t * 0.6)),
    });
  }
  if (
    (b === `long` &&
      p.push(t(h(0, 0.005, -0.03), h(0, -0.085, -0.045), 0.046 * _, 0.036 * _, 0.014 * _)),
    b === `bun` && p.push(n(h(0, 0.012, -0.075), [0.028 * _, 0.028 * _, 0.026 * _], 0.012 * _)),
    b === `curls`)
  )
    for (let e = 0; e < 9; e++) {
      let t = (e / 8) * Math.PI + Math.PI,
        r = 0.052;
      p.push(
        n(
          h(
            Math.cos(t) * r,
            -0.012 + 0.024 * Math.abs(Math.cos(t * 2)),
            Math.sin(t) * r * 1.05 + 0.006,
          ),
          [0.018 * _, 0.028 * _, 0.018 * _],
          0.006 * _,
        ),
      );
    }
  (e.hat === `top` &&
    p.push(
      t(h(0, 0.06, 0), h(0, 0.135, 0), 0.048 * _, 0.05 * _, 0.004 * _),
      n(h(0, 0.054, 0), [0.085 * _, 0.009 * _, 0.085 * _], 0.004 * _),
    ),
    e.hat === `wide` &&
      p.push(
        n(h(0, 0.05, 0), [0.11 * _, 0.012 * _, 0.11 * _], 0.006 * _),
        n(h(0, 0.075, 0), [0.055 * _, 0.04 * _, 0.055 * _], 0.01 * _),
      ),
    e.hat === `cap` &&
      p.push(
        n(h(0, 0.05, 0), [0.06 * _, 0.03 * _, 0.06 * _], 0.005 * _),
        n(h(0, 0.035, 0.055), [0.04 * _, 0.008 * _, 0.03 * _], 0.004 * _),
      ),
    e.hat === `helmet` &&
      p.push(
        n(h(0, 0.04, 0), [0.066 * _, 0.045 * _, 0.072 * _], 0.004 * _),
        n(h(0, 0.022, 0), [0.085 * _, 0.01 * _, 0.09 * _], 0.006 * _),
      ),
    e.hat === `cocked` &&
      p.push(
        n(h(0, 0.062, 0), [0.12 * _, 0.03 * _, 0.035 * _], 0.006 * _),
        n(h(0, 0.08, 0), [0.05 * _, 0.035 * _, 0.03 * _], 0.01 * _),
      ));
  {
    let e = ++m;
    for (let t = v; t < p.length; t++) p[t] = { ...p[t], fine: e };
  }
  for (let [n, i] of [
    [-1, e.right],
    [1, e.left],
  ]) {
    let o = [s[0] + n * 0.098 * g, s[1] + 0.08, s[2]],
      [c, l] = i ?? [
        [s[0] + n * 0.135, s[1] - 0.085, s[2] - 0.01],
        [s[0] + n * 0.13, s[1] - 0.235, s[2] + 0.03],
      ],
      u = e.wear === `gown` || e.wear === `coat` ? 0.036 : 0.03;
    p.push(
      t(a(o), a(c), u * r, (u - 0.003) * r, 0.025 * r),
      t(a(c), a(l), (u - 0.003) * r, (u - 0.01) * r, 0.012 * r),
    );
    let d = [0, 1, 2].map((e) => l[e] + (l[e] - c[e]) * 0.28);
    p.push(t(a(l), a(d), 0.019 * r, 0.013 * r, 0.008 * r));
  }
  let x = e.wear === `gown`;
  for (let [n, i] of [
    [-1, e.rightLeg],
    [1, e.leftLeg],
  ]) {
    let [e, s] = i ?? [
      [o[0] + n * 0.05, o[1] - 0.235, o[2] + 0.012 * n],
      [o[0] + n * 0.056, o[1] - 0.475, o[2]],
    ];
    (p.push(
      t(a([o[0] + n * 0.046, o[1] - 0.01, o[2]]), a(e), 0.05 * r, 0.036 * r, 0.03 * r),
      t(a(e), a(s), 0.036 * r, 0.024 * r, 0.012 * r),
    ),
      p.push(
        t(
          a([s[0], s[1] - 0.022, s[2] - 0.012]),
          a([s[0] + n * 0.014, s[1] - 0.028, s[2] + 0.075]),
          0.024 * r,
          0.018 * r,
          0.012 * r,
        ),
      ));
  }
  if (x || e.wear === `coat` || e.wear === `tunic`) {
    let t = e.hem ?? (x ? 0.02 : e.wear === `coat` ? 0.24 : 0.3),
      n = x ? 0.155 : 0.115;
    p.push(
      i(
        a([o[0], o[1] + 0.07, o[2]]),
        a([o[0], t, o[2] - 0.012]),
        0.075 * r * g,
        n * r,
        x ? 9 : 6,
        (x ? 0.014 : 0.007) * r,
        0.04 * r,
        0.82,
      ),
    );
  }
  return (
    (e.wear === `suit` || e.wear === `coat`) &&
      p.push(
        t(
          a([s[0] - 0.03, s[1] + 0.09, s[2] + 0.052]),
          a([s[0] - 0.008, s[1] - 0.06, s[2] + 0.078]),
          0.012 * r,
          0.006 * r,
          0.006 * r,
        ),
        t(
          a([s[0] + 0.03, s[1] + 0.09, s[2] + 0.052]),
          a([s[0] + 0.008, s[1] - 0.06, s[2] + 0.078]),
          0.012 * r,
          0.006 * r,
          0.006 * r,
        ),
      ),
    e.cape &&
      p.push(
        i(
          a([s[0], s[1] + 0.1, s[2] - 0.05]),
          a([s[0], 0.08, s[2] - 0.11]),
          0.08 * r,
          0.17 * r,
          8,
          0.016 * r,
          0.03 * r,
          0.5,
        ),
      ),
    p
  );
}
function u(e = 1, r = 0.25, i = 0, a = !1) {
  let o = e,
    s = +!!a,
    c = (e, t, n) => [e * o, t * o, n * o],
    l = [];
  (l.push(
    n(c(0, 1.2, 0.42), [0.3 * o, 0.36 * o, 0.42 * o], 0),
    n(c(0, 1.18, -0.1), [0.3 * o, 0.31 * o, 0.6 * o], 0.15 * o),
    n(c(0, 1.26, -0.6), [0.31 * o, 0.34 * o, 0.36 * o], 0.12 * o),
  ),
    l.push(
      t(c(0, 1.36, 0.62), c(i * 0.1, 1.92 - s * 0.14, 1 + s * 0.14), 0.24 * o, 0.13 * o, 0.12 * o),
      t(
        c(i * 0.1, 2 - s * 0.14, 1.02 + s * 0.15),
        c(i * 0.25, 1.62 - s * 0.28, 1.38 + s * 0.04),
        0.125 * o,
        0.07 * o,
        0.05 * o,
      ),
      n(c(i * 0.27, 1.6 - s * 0.28, 1.4 + s * 0.04), [0.07 * o, 0.075 * o, 0.08 * o], 0.04 * o),
    ));
  for (let e of [-1, 1])
    l.push(
      t(
        c(i * 0.1 + e * 0.06, 2.08 - s * 0.14, 0.98 + s * 0.16),
        c(i * 0.1 + e * 0.075, 2.2 - s * 0.13, 1 + s * 0.18),
        0.035 * o,
        0.012 * o,
        0.02 * o,
      ),
    );
  for (let e = 0; e < 6; e++)
    l.push(
      t(
        c(0, 2.06 - e * 0.12 - s * 0.1, 0.92 - e * 0.07 + s * 0.08),
        c(0.09, 1.94 - e * 0.12 - s * 0.1, 0.88 - e * 0.07 + s * 0.08),
        0.055 * o,
        0.03 * o,
        0.02 * o,
      ),
    );
  let u = [
    [
      -1,
      1,
      c(-0.17, 0.98, 0.5),
      a ? c(-0.17, 0.86, 0.96) : c(-0.17, 0.62, 0.56),
      a ? c(-0.17, 0.44, 0.78) : c(-0.17, 0.1, 0.52),
    ],
    [
      1,
      1,
      c(0.17, 0.98, 0.52),
      a ? c(0.17, 1, 1.02) : c(0.17, 0.7 + r * 0.5, 0.78 + r * 0.2),
      a ? c(0.17, 0.56, 0.98) : c(0.17, 0.1 + r * 1.6, 0.62),
    ],
    [-1, -1, c(-0.18, 1.02, -0.66), c(-0.18, 0.62, -0.5), c(-0.18, 0.1, -0.52)],
    [1, -1, c(0.18, 1.02, -0.7), c(0.18, 0.6, -0.78), c(0.18, 0.1, -0.92)],
  ];
  for (let [, e, n, r, i] of u)
    (l.push(
      t(n, r, 0.15 * o, 0.075 * o, 0.08 * o),
      t(
        r,
        [r[0], (r[1] + i[1]) / 2, (r[2] + i[2]) / 2 - (e < 0 ? 0.06 * o : 0)],
        0.075 * o,
        0.05 * o,
        0.02 * o,
      ),
    ),
      l.push(
        t(
          [r[0], (r[1] + i[1]) / 2, (r[2] + i[2]) / 2 - (e < 0 ? 0.06 * o : 0)],
          i,
          0.05 * o,
          0.05 * o,
          0.02 * o,
        ),
        t(
          [i[0], i[1], i[2]],
          [i[0], i[1] - 0.07 * o, i[2] + 0.04 * o],
          0.06 * o,
          0.08 * o,
          0.015 * o,
        ),
      ));
  return (
    l.push(
      t(c(0, 1.42, -0.9), c(0, 1.2, -1.12), 0.07 * o, 0.09 * o, 0.04 * o),
      t(c(0, 1.2, -1.12), c(0, 0.6, -1.14), 0.1 * o, 0.05 * o, 0.05 * o),
    ),
    l
  );
}
var d, f, p, m;
function h() {
  return (h = e(() => {
    ((d = (e, ...t) => ({
      lo: [
        Math.min(...t.map((e) => e[0])) - e,
        Math.min(...t.map((e) => e[1])) - e,
        Math.min(...t.map((e) => e[2])) - e,
      ],
      hi: [
        Math.max(...t.map((e) => e[0])) + e,
        Math.max(...t.map((e) => e[1])) + e,
        Math.max(...t.map((e) => e[2])) + e,
      ],
    })),
      (f = (e) => ({ ...e, cut: !0 })),
      (p = new Map()),
      (m = 0));
  }))();
}
export { t as a, c, h as i, n, l as o, u as r, r as s, i as t };
