import { t as e } from "./rolldown-runtime-7wO0g93q.js";
function t(e) {
  let t = new DataView(e.buffer, e.byteOffset).getUint32(0, !0);
  return {
    heads: JSON.parse(new TextDecoder().decode(e.subarray(4, 4 + t))),
    body: new DataView(e.buffer, e.byteOffset + 4 + t),
  };
}
function n(e, t, n, r) {
  (r.fill(0, 0, t), (r[0] = r[t - 1] = 1));
  let i = [[0, t - 1]];
  for (; i.length;) {
    let [t, a] = i.pop(),
      o = t * 5,
      s = a * 5,
      c = e[s] - e[o],
      l = e[s + 1] - e[o + 1],
      u = e[s + 2] - e[o + 2],
      d = c * c + l * l + u * u || 1e-9,
      f = n,
      p = -1;
    for (let n = t + 1; n < a; n++) {
      let t = n * 5,
        r = Math.min(
          1,
          Math.max(
            0,
            ((e[t] - e[o]) * c + (e[t + 1] - e[o + 1]) * l + (e[t + 2] - e[o + 2]) * u) / d,
          ),
        ),
        i =
          Math.hypot(
            e[t] - e[o] - r * c,
            e[t + 1] - e[o + 1] - r * l,
            e[t + 2] - e[o + 2] - r * u,
          ) +
          Math.abs(e[t + 3] - e[o + 3] - r * (e[s + 3] - e[o + 3])) * 2;
      i > f && ((f = i), (p = n));
    }
    p > 0 && ((r[p] = 1), i.push([t, p], [p, a]));
  }
}
function r(e, t, r) {
  let i = o[r],
    { body: c } = e,
    l = [],
    u = [],
    d = [],
    f = [],
    p = [],
    m = [],
    h = 0,
    g = (e, t, n, r, i, a, o, s, c, m, g, _, v = 0, y = 0, b = 0, x = 0) => (
      l.push(e, t, n),
      u.push(r * 127, i * 127, a * 127, 0),
      d.push(o, s),
      f.push(c, m * 255, g * 255, _ * 255),
      p.push(v, y, b, x),
      h++
    ),
    _ = new Float64Array(2e3),
    v = new Uint8Array(400),
    y = t.woodAt;
  for (let e = 0; e < t.chains; e++) {
    let o = c.getUint16(t.lengthsAt + e * 2, !0),
      l = o;
    for (let e = 0; e < o; e++, y += 10) {
      for (let t = 0; t < 3; t++) _[e * 5 + t] = c.getInt16(y + t * 2, !0) / 1200;
      ((_[e * 5 + 3] = c.getUint16(y + 6, !0) / 1e5),
        (_[e * 5 + 4] = c.getUint16(y + 8, !0) / 255));
    }
    for (; o > 1 && _[(o - 1) * 5 + 3] < i.cut;) o--;
    if (o < 2) continue;
    let u = _[8],
      d = i.sides(e || t.low ? u : 1),
      f = Math.max(1, Math.round((2 * Math.PI * u) / a)),
      p = e === 0 && !t.low;
    n(_, o, i.slack * (u > 0.03 ? 1 : 3), v);
    let b = 1,
      x = 0,
      S = 0,
      C = s(e, 3) * 7,
      w = -1,
      T = 0,
      E = 0,
      D = 0,
      O = !0,
      k = (n, r, o, c, l, u, _, v) => {
        (O || (C += Math.hypot(n - T, r - E, o - D) / a), (T = n), (E = r), (D = o), (O = !1));
        let y = b * u + x * _ + S * v;
        (Math.abs(y) > 0.95 && ((b = 0), (x = 1), (S = 0), (y = _)),
          (b -= u * y),
          (x -= _ * y),
          (S -= v * y));
        let k = Math.hypot(b, x, S);
        ((b /= k), (x /= k), (S /= k));
        let A = _ * S - v * x,
          j = v * b - u * S,
          M = u * x - _ * b,
          N = p ? Math.exp(-Math.max(0, r + 0.02) / 0.16) : 0,
          P = h,
          F = Math.max(c, i.least),
          I = c > 0.05 ? 0 : Math.min(0.85, (0.05 - c) * 19);
        for (let i = 0; i <= d; i++) {
          let a = (i / d) * Math.PI * 2,
            u = Math.cos(a),
            p = Math.sin(a),
            m = b * u + A * p,
            h = x * u + j * p,
            _ = S * u + M * p,
            v =
              F *
              (1 +
                N * (0.38 + 0.26 * Math.sin(a * 3 + t.high) + 0.14 * Math.sin(a * 5 + 1.3)) +
                (c > 0.045
                  ? 0.035 * Math.sin(a * 2 + r * 1.7 + e) +
                    0.03 * Math.sin(a * 3 - r * 2.9 + t.wide) +
                    0.025 * Math.sin(r * 4.3 + e)
                  : 0));
          g(
            n + m * v,
            r + h * v,
            o + _ * v,
            m,
            h + N * 0.35,
            _,
            (i / d) * f,
            C,
            t.bark + 1,
            (0.25 + 0.75 * l) * (1 - 0.45 * N),
            I,
            s(e, 7),
          );
        }
        if (w >= 0)
          for (let e = 0; e < d; e++) {
            let t = w + e,
              n = P + e;
            m.push(t, n + 1, n, t, t + 1, n + 1);
          }
        w = P;
      };
    if (p) {
      let e = 0;
      for (; _[e * 5 + 1] < 1.1;) e++;
      let t = _[0],
        n = _[2],
        i = _[e * 5 + 1],
        a = e * 5;
      for (let e of r ? [-0.2, 0.02, 0.3] : [-0.2, 0, 0.06, 0.15, 0.3, 0.55]) {
        let r = (e + 0.25) / (i + 0.25);
        k(
          t + (_[a] - t) * r,
          e,
          n + (_[a + 2] - n) * r,
          _[a + 3] * (1.1 - 0.1 * r),
          _[a + 4] * (0.8 + 0.2 * r),
          0,
          1,
          0,
        );
      }
      for (let t = 0; t < e; t++) v[t] = 0;
      if (((v[e] = 1), !r))
        for (let t = e; t < o && _[t * 5 + 3] > 0.05; t += _[t * 5 + 3] > 0.1 ? 1 : 2) v[t] = 1;
    }
    let A = 0;
    for (let e = 0; e < o; e++) {
      if (!v[e]) continue;
      let t = e + 1;
      for (; t < o && !v[t];) t++;
      let n = (e ? A : 0) * 5,
        r = (t < o ? t : e) * 5,
        a = Math.hypot(_[r] - _[n], _[r + 1] - _[n + 1], _[r + 2] - _[n + 2]) || 1,
        s = e * 5;
      (k(
        _[s],
        _[s + 1],
        _[s + 2],
        o < l && e === o - 1 ? i.least * 0.7 : _[s + 3],
        _[s + 4],
        (_[r] - _[n]) / a,
        (_[r + 1] - _[n + 1]) / a,
        (_[r + 2] - _[n + 2]) / a,
      ),
        (A = e));
    }
  }
  for (let e = 0; e < t.sprays; e++) {
    if (e % i.nth) continue;
    let n = t.spraysAt + e * 22,
      r = (e) => c.getInt8(n + e) / 127,
      a = (e) => c.getUint8(n + e),
      o = c.getInt16(n, !0) / 1200,
      l = c.getInt16(n + 2, !0) / 1200,
      u = c.getInt16(n + 4, !0) / 1200,
      d = r(6),
      f = r(7),
      p = r(8),
      _ = r(9),
      v = r(10),
      y = r(11),
      b = f * y - p * v,
      x = p * _ - d * y,
      S = d * v - f * _,
      C = (a(15) / 150) * i.grown,
      w = a(19) / 255,
      T = a(20) / 255,
      E = Math.floor(s(e, 11) * 255),
      D = s(e, 5),
      O = s(e, 9) < 0.5 ? -1 : 1,
      k = i.folded ? 2 : 1,
      A = i.folded ? (s(e, 13) - 0.5) * 0.7 : 0,
      j = i.folded ? (s(e, 17) - 0.5) * 0.3 : 0,
      M = h;
    for (let e = 0; e < 2; e++)
      for (let t = 0; t <= k; t++) {
        let n = t / k,
          i = (n - 0.5) * C,
          s = (Math.abs(n - 0.5) * A + e * j) * C,
          c = e * C;
        g(
          o + b * i + _ * s + d * c,
          l + x * i + v * s + f * c,
          u + S * i + y * s + p * c,
          r(12),
          r(13),
          r(14),
          O < 0 ? 1 - n : n,
          e,
          0,
          w,
          e ? T : T * 0.55,
          D,
          a(16),
          a(17),
          a(18),
          E,
        );
      }
    for (let e = 0; e < k; e++) {
      let t = M + e,
        n = M + k + 1 + e;
      m.push(t, t + 1, n + 1, t, n + 1, n);
    }
  }
  return {
    position: new Float32Array(l),
    normal: Int8Array.from(u, (e) => Math.round(Math.max(-127, Math.min(127, e)))),
    uv: new Float32Array(d),
    look: Uint8Array.from(f, (e) => Math.round(Math.min(255, Math.max(0, e)))),
    more: new Uint8Array(p),
    index: new Uint32Array(m),
  };
}
var i, a, o, s;
function c() {
  return (c = e(() => {
    ((i = [`plane`, `deep`, `ridged`, `cracked`, `plated`, `smooth`]),
      (a = 0.9),
      (o = [
        {
          cut: 0.0042,
          least: 0.005,
          slack: 0.02,
          sides: (e) => (e > 0.1 ? 14 : e > 0.045 ? 8 : e > 0.024 ? 5 : e > 0.014 ? 4 : 3),
          nth: 1,
          grown: 1,
          folded: !0,
        },
        {
          cut: 0.0066,
          least: 0.0085,
          slack: 0.035,
          sides: (e) => (e > 0.1 ? 9 : e > 0.045 ? 5 : 3),
          nth: 1,
          grown: 1,
          folded: !1,
        },
        {
          cut: 0.015,
          least: 0.024,
          slack: 0.08,
          sides: (e) => (e > 0.1 ? 6 : e > 0.045 ? 4 : 3),
          nth: 1,
          grown: 1,
          folded: !1,
        },
        {
          cut: 0.012,
          least: 0.013,
          slack: 0.06,
          sides: (e) => (e > 0.1 ? 7 : e > 0.045 ? 4 : 3),
          nth: 2,
          grown: 1.36,
          folded: !1,
        },
      ]),
      (s = (e, t) => {
        let n = Math.imul(e + 1013904242, 1540483477) ^ Math.imul(t + 1, 461845907);
        return ((n = Math.imul(n ^ (n >>> 15), 739982445)), ((n ^ (n >>> 12)) >>> 0) / 4294967296);
      }));
  }))();
}
export { r as i, c as n, t as r, i as t };
