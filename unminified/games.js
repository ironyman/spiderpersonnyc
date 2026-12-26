// Minigames added to the expanded build. Not part of the original game.
//
// Broom hoops: a ball game played on the flying broom of swing.js, on pitches
// that hang in the air over the park and the rivers. Two sides of four: three
// runners and a keeper. A runner carries the ball and throws it through one of
// the three rings the other side keeps: ten points. Two knockers fly about on
// their own and bowl over whoever they reach, and now and then a glint is let
// out, small and quick, worth thirty to the player who catches it.
//
// main-CGLIIyFK.js creates one of these after the on-foot code and calls
//   step(dt, input)   every physics tick while the rider is on foot outdoors
//   frame(dt, view)   every drawn frame, from the on-foot camera
//
// Everything in a match is worked out in the pitch's own frame: `u` along the
// pitch from the player's rings to the other side's, `h` up from its middle,
// `v` across. Only drawing turns that back into the world.

import { createCourier } from "./courier.js";

const A = 62; // half the length of the air that is in play
const B = 34; // half its width
const H = 20; // half its height
const GOAL = 50; // how far the rings are from the middle
const RING = 2.4; // ring radius
const RINGS = [
  { v: -9, h: 0 },
  { v: 0, h: 5 },
  { v: 9, h: 1 },
];
const MATCH = 240; // seconds
const BALL_G = 5; // the ball falls slowly
const THROW = 34;
const AI_THROW = 28;

const BLUE = [0.1, 0.3, 0.85];
const RED = [0.85, 0.15, 0.12];
const CREAM = [0.92, 0.86, 0.7];
const WOOD = [0.3, 0.2, 0.12];
const GOLD = [1, 0.74, 0.2];
const SKIN = [0.82, 0.62, 0.48];
const STRAW = [0.78, 0.62, 0.3];

const PITCHES = [
  { name: "Central Park, Sheep Meadow", ll: [40.7718, -73.9745], along: [40.7728, -73.9738] },
  { name: "Central Park, the Reservoir", ll: [40.7857, -73.9623], along: [40.787, -73.9613] },
  { name: "Hudson River", ll: [40.7665, -74.001], along: [40.769, -73.9992] },
  { name: "East River", ll: [40.7068, -73.994], along: [40.708, -73.9915] },
];

const RULES = [
  "Blues against Reds, four a side, four minutes. You fly for the Blues and attack the far rings.",
  "Fly into the loose ball to pick it up, or into a Red who is carrying it to knock it away. Left click or X throws it where you look.",
  "A ball thrown through any of the three rings scores 10. The keeper in front of them will try to stop it.",
  "Two dark knockers roam the pitch and bowl over anyone they hit, who then drops the ball. Keep clear of them.",
  "The glint is let out from time to time. Catching it is worth 30.",
  "Getting off the broom, or End match here, ends the match.",
];

const ease = (tau, dt) => 1 - Math.exp(-dt / tau);
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const rnd = (r) => (Math.random() * 2 - 1) * r;
const gap = (a, b) => Math.hypot(a.u - b.u, a.h - b.h, a.v - b.v);

// ---- shapes: positions and colours, shaded once as they are made -----------

const LIGHT = { x: 0.37, y: 0.84, z: 0.4 };
const shape = () => ({ p: [], c: [], i: [] });
function vert(s, x, y, z, nx, ny, nz, col) {
  const k = 0.6 + 0.4 * Math.max(-0.5, nx * LIGHT.x + ny * LIGHT.y + nz * LIGHT.z);
  s.p.push(x, y, z);
  s.c.push(col[0] * k, col[1] * k, col[2] * k);
  return s.p.length / 3 - 1;
}
function blob(s, cx, cy, cz, rx, ry, rz, col, n = 10) {
  const base = s.p.length / 3;
  const rows = Math.max(3, n >> 1);
  for (let j = 0; j <= rows; j++) {
    const phi = (Math.PI * j) / rows;
    for (let i = 0; i <= n; i++) {
      const th = (2 * Math.PI * i) / n;
      const nx = Math.sin(phi) * Math.cos(th);
      const ny = Math.cos(phi);
      const nz = Math.sin(phi) * Math.sin(th);
      vert(s, cx + rx * nx, cy + ry * ny, cz + rz * nz, nx, ny, nz, col);
    }
  }
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < n; i++) {
      const a = base + j * (n + 1) + i;
      const b = a + n + 1;
      s.i.push(a, b, a + 1, a + 1, b, b + 1);
    }
}
// two unit vectors square to a direction
function square(dx, dy, dz) {
  let ex = Math.abs(dy) < 0.9 ? -dz : 0;
  let ey = Math.abs(dy) < 0.9 ? 0 : dz;
  let ez = Math.abs(dy) < 0.9 ? dx : -dy;
  const n = Math.hypot(ex, ey, ez) || 1;
  ex /= n;
  ey /= n;
  ez /= n;
  return [ex, ey, ez, dy * ez - dz * ey, dz * ex - dx * ez, dx * ey - dy * ex];
}
function tube(s, ax, ay, az, bx, by, bz, ra, rb, col, n = 8) {
  let dx = bx - ax;
  let dy = by - ay;
  let dz = bz - az;
  const len = Math.hypot(dx, dy, dz) || 1;
  dx /= len;
  dy /= len;
  dz /= len;
  const [ex, ey, ez, fx, fy, fz] = square(dx, dy, dz);
  const base = s.p.length / 3;
  for (let i = 0; i <= n; i++) {
    const th = (2 * Math.PI * i) / n;
    const c = Math.cos(th);
    const q = Math.sin(th);
    const nx = ex * c + fx * q;
    const ny = ey * c + fy * q;
    const nz = ez * c + fz * q;
    vert(s, ax + nx * ra, ay + ny * ra, az + nz * ra, nx, ny, nz, col);
    vert(s, bx + nx * rb, by + ny * rb, bz + nz * rb, nx, ny, nz, col);
  }
  for (let i = 0; i < n; i++) {
    const a = base + i * 2;
    s.i.push(a, a + 1, a + 2, a + 2, a + 1, a + 3);
  }
}
function torus(s, cx, cy, cz, ux, uy, uz, R, r, col, n = 28, m = 8) {
  const [ex, ey, ez, fx, fy, fz] = square(ux, uy, uz);
  const base = s.p.length / 3;
  for (let i = 0; i <= n; i++) {
    const th = (2 * Math.PI * i) / n;
    const rx = ex * Math.cos(th) + fx * Math.sin(th);
    const ry = ey * Math.cos(th) + fy * Math.sin(th);
    const rz = ez * Math.cos(th) + fz * Math.sin(th);
    for (let j = 0; j <= m; j++) {
      const ph = (2 * Math.PI * j) / m;
      const nx = rx * Math.cos(ph) + ux * Math.sin(ph);
      const ny = ry * Math.cos(ph) + uy * Math.sin(ph);
      const nz = rz * Math.cos(ph) + uz * Math.sin(ph);
      vert(s, cx + rx * R + nx * r, cy + ry * R + ny * r, cz + rz * R + nz * r, nx, ny, nz, col);
    }
  }
  for (let i = 0; i < n; i++)
    for (let j = 0; j < m; j++) {
      const a = base + i * (m + 1) + j;
      const b = a + m + 1;
      s.i.push(a, b, a + 1, a + 1, b, b + 1);
    }
}
function quad(s, a, b, c, d, col) {
  const ux = b[0] - a[0];
  const uy = b[1] - a[1];
  const uz = b[2] - a[2];
  const vx = d[0] - a[0];
  const vy = d[1] - a[1];
  const vz = d[2] - a[2];
  let nx = uy * vz - uz * vy;
  let ny = uz * vx - ux * vz;
  let nz = ux * vy - uy * vx;
  const n = Math.hypot(nx, ny, nz) || 1;
  const flip = ny < 0 ? -1 : 1; // drawn both sides: shade the side that faces up
  nx = (nx / n) * flip;
  ny = (ny / n) * flip;
  nz = (nz / n) * flip;
  const i = vert(s, a[0], a[1], a[2], nx, ny, nz, col);
  vert(s, b[0], b[1], b[2], nx, ny, nz, col);
  vert(s, c[0], c[1], c[2], nx, ny, nz, col);
  vert(s, d[0], d[1], d[2], nx, ny, nz, col);
  s.i.push(i, i + 1, i + 2, i, i + 2, i + 3);
}

export function createGames({ ctx, swing, walker, toWorld, go, Vector3, Mesh, Geometry, Attribute, Material }) {
  const { world } = ctx;
  const material = new Material({ vertexColors: true, side: 2, fog: false });

  function mesh(s, name) {
    const g = new Geometry();
    g.setAttribute("position", new Attribute(new Float32Array(s.p), 3));
    g.setAttribute("color", new Attribute(new Float32Array(s.c), 3));
    const count = s.p.length / 3;
    g.setIndex(new Attribute(count > 65535 ? new Uint32Array(s.i) : new Uint16Array(s.i), 1));
    const m = new Mesh(g, material);
    m.name = name;
    m.frustumCulled = false;
    m.visible = false;
    ctx.scene.add(m);
    return m;
  }

  // ---- the pitches --------------------------------------------------------

  const pitches = PITCHES.map((p) => {
    const [x, z] = toWorld(p.ll[0], p.ll[1]);
    const [x1, z1] = toWorld(p.along[0], p.along[1]);
    const n = Math.hypot(x1 - x, z1 - z) || 1;
    return { name: p.name, x, z, y: NaN, c: (x1 - x) / n, s: (z1 - z) / n, mesh: null };
  });
  const out = { x: 0, y: 0, z: 0 };
  function place(P, u, h, v, o = out) {
    o.x = P.x + u * P.c - v * P.s;
    o.y = P.y + h;
    o.z = P.z + u * P.s + v * P.c;
    return o;
  }
  function local(P, x, y, z, o) {
    const dx = x - P.x;
    const dz = z - P.z;
    o.u = dx * P.c + dz * P.s;
    o.h = y - P.y;
    o.v = -dx * P.s + dz * P.c;
    return o;
  }

  function raise(P) {
    if (P.mesh) return;
    const g = world.groundY(P.x, P.z);
    P.y = (Number.isFinite(g) ? Math.max(g, 0) : 0) + 62;
    const s = shape();
    const at = (u, h, v) => {
      const o = place(P, u, h, v);
      return [o.x, o.y, o.z];
    };
    // the stands: a sloping band of seats all the way round, and a wall behind
    const N = 56;
    for (let i = 0; i < N; i++) {
      const a0 = (2 * Math.PI * i) / N;
      const a1 = (2 * Math.PI * (i + 1)) / N;
      const side = Math.cos((a0 + a1) / 2) < 0 ? BLUE : RED;
      for (let j = 0; j < 3; j++) {
        const r0 = 6 + j * 4.6;
        const r1 = r0 + 4.6;
        const h0 = -10 + j * 5;
        const h1 = h0 + 5;
        quad(
          s,
          at(Math.cos(a0) * (A + r0), h0, Math.sin(a0) * (B + r0)),
          at(Math.cos(a1) * (A + r0), h0, Math.sin(a1) * (B + r0)),
          at(Math.cos(a1) * (A + r1), h1, Math.sin(a1) * (B + r1)),
          at(Math.cos(a0) * (A + r1), h1, Math.sin(a0) * (B + r1)),
          (i + j) % 2 ? CREAM : side,
        );
      }
      const r = 19.8;
      quad(
        s,
        at(Math.cos(a0) * (A + r), 5, Math.sin(a0) * (B + r)),
        at(Math.cos(a1) * (A + r), 5, Math.sin(a1) * (B + r)),
        at(Math.cos(a1) * (A + r), -12, Math.sin(a1) * (B + r)),
        at(Math.cos(a0) * (A + r), -12, Math.sin(a0) * (B + r)),
        WOOD,
      );
      // the edge of the air in play, low down
      const e0 = at(Math.cos(a0) * A, -H, Math.sin(a0) * B);
      const e1 = at(Math.cos(a1) * A, -H, Math.sin(a1) * B);
      tube(s, e0[0], e0[1], e0[2], e1[0], e1[1], e1[2], 0.14, 0.14, CREAM, 5);
    }
    // towers round the outside
    for (let i = 0; i < 10; i++) {
      const a = (2 * Math.PI * (i + 0.5)) / 10;
      const side = Math.cos(a) < 0 ? BLUE : RED;
      const u = Math.cos(a) * (A + 24);
      const v = Math.sin(a) * (B + 24);
      for (let j = 0; j < 5; j++) {
        const b = at(u, -16 + j * 6, v);
        tube(s, b[0], b[1], b[2], b[0], b[1] + 6, b[2], 2.7 - j * 0.1, 2.6 - j * 0.1, j % 2 ? CREAM : side, 8);
      }
      const t = at(u, 14, v);
      tube(s, t[0], t[1], t[2], t[0], t[1] + 7, t[2], 3.3, 0.05, side, 8);
    }
    // three rings at each end
    for (const end of [-1, 1])
      for (const r of RINGS) {
        const c = at(end * GOAL, r.h, r.v);
        torus(s, c[0], c[1], c[2], P.c, 0, P.s, RING, 0.17, GOLD);
        torus(s, c[0], c[1], c[2], P.c, 0, P.s, RING + 0.34, 0.1, end < 0 ? BLUE : RED, 28, 5);
      }
    P.mesh = mesh(s, "games.pitch");
  }

  // ---- who and what is on the pitch --------------------------------------

  function figure(col, keeper) {
    // faces -Z, sitting on a broom
    const s = shape();
    const dark = [col[0] * 0.55, col[1] * 0.55, col[2] * 0.55];
    tube(s, 0, 0, 0.95, 0, 0.06, -1.05, 0.035, 0.03, WOOD, 6);
    tube(s, 0, 0, 0.9, 0, 0, 1.55, 0.06, 0.17, STRAW, 7);
    blob(s, 0, 0.42, 0.02, 0.25, 0.42, 0.3, keeper ? CREAM : col, 9);
    blob(s, 0, 0.28, 0.5, 0.27, 0.26, 0.6, dark, 9); // robe, trailing
    blob(s, 0, 0.98, -0.14, 0.17, 0.18, 0.17, SKIN, 8);
    blob(s, 0, 1.08, -0.1, 0.18, 0.12, 0.19, col, 8); // cap
    tube(s, 0.22, 0.62, -0.05, 0.1, 0.08, -0.55, 0.07, 0.05, col, 5);
    tube(s, -0.22, 0.62, -0.05, -0.1, 0.08, -0.55, 0.07, 0.05, col, 5);
    tube(s, 0.14, 0.12, 0.05, 0.2, -0.38, 0.3, 0.09, 0.06, dark, 5);
    tube(s, -0.14, 0.12, 0.05, -0.2, -0.38, 0.3, 0.09, 0.06, dark, 5);
    const m = mesh(s, "games.flyer");
    m.rotation.order = "YXZ";
    m.scale.setScalar(1.35); // a little over life size, to read across the pitch
    return m;
  }
  function sphere(r, col, n, name) {
    const s = shape();
    blob(s, 0, 0, 0, r, r, r, col, n);
    return mesh(s, name);
  }

  const vec = () => ({ u: 0, h: 0, v: 0 });
  const flyer = (team, keeper, slot, me = false) => ({
    team,
    keeper,
    slot,
    me,
    p: vec(),
    v: vec(),
    face: { u: team ? -1 : 1, h: 0, v: 0 },
    stun: 0,
    safe: 0,
    hold: 0,
    ring: 1,
    mesh: null,
  });
  const me = flyer(0, false, 0, true);
  const flyers = [
    me,
    flyer(0, false, -1),
    flyer(0, false, 1),
    flyer(0, true, 0),
    flyer(1, false, 0),
    flyer(1, false, -1),
    flyer(1, false, 1),
    flyer(1, true, 0),
  ];
  const ball = { p: vec(), v: vec(), holder: null, from: null, cool: 0, mesh: null };
  const knockers = [0, 1].map(() => ({ p: vec(), v: vec(), target: null, timer: 0, spent: 0, mesh: null }));
  const glint = { on: false, p: vec(), v: vec(), want: vec(), timer: 0, turn: 0, mesh: null };
  const game = { on: false, pitch: null, state: "idle", clock: 0, wait: 0, score: [0, 0], shown: 0 };
  let made = false;

  function make() {
    if (made) return;
    made = true;
    for (const f of flyers) if (!f.me) f.mesh = figure(f.team ? RED : BLUE, f.keeper);
    ball.mesh = sphere(0.3, [0.62, 0.2, 0.12], 12, "games.ball");
    for (const k of knockers) k.mesh = sphere(0.24, [0.1, 0.1, 0.12], 10, "games.knocker");
    const s = shape();
    blob(s, 0, 0, 0, 0.2, 0.28, 0.2, [1.6, 1.35, 0.5], 4);
    glint.mesh = mesh(s, "games.glint");
  }

  const dirOf = (team) => (team === 0 ? 1 : -1); // the Blues attack towards +u

  function keepIn(p, v, e) {
    const q = (p.u / A) ** 2 + (p.v / B) ** 2;
    if (q > 1) {
      const k = 1 / Math.sqrt(q);
      p.u *= k;
      p.v *= k;
      let nu = p.u / (A * A);
      let nv = p.v / (B * B);
      const n = Math.hypot(nu, nv) || 1;
      nu /= n;
      nv /= n;
      const o = v.u * nu + v.v * nv;
      if (o > 0) {
        v.u -= (1 + e) * o * nu;
        v.v -= (1 + e) * o * nv;
      }
    }
    if (p.h > H) {
      p.h = H;
      if (v.h > 0) v.h *= -e;
    } else if (p.h < -H) {
      p.h = -H;
      if (v.h < 0) v.h *= -e;
    }
  }

  function steer(f, tu, th, tv, speed, dt) {
    const du = tu - f.p.u;
    const dh = th - f.p.h;
    const dv = tv - f.p.v;
    const d = Math.hypot(du, dh, dv) || 1e-6;
    const s = Math.min(speed, d * 2);
    const k = ease(0.45, dt);
    f.v.u += ((du / d) * s - f.v.u) * k;
    f.v.h += ((dh / d) * s - f.v.h) * k;
    f.v.v += ((dv / d) * s - f.v.v) * k;
  }

  // the nearest runner of a side to a point, the player left out
  function nearest(team, p) {
    let best = null;
    let d = Infinity;
    for (const f of flyers) {
      if (f.team !== team || f.keeper || f.me || f.stun > 0) continue;
      const g = gap(f.p, p);
      if (g < d) {
        d = g;
        best = f;
      }
    }
    return best;
  }

  function give(f) {
    ball.holder = f;
    ball.v.u = ball.v.h = ball.v.v = 0;
    f.hold = 0;
    f.safe = 1.4;
    f.ring = (Math.random() * 3) | 0;
    if (f.me) swing.say("You have the ball \u00b7 left click or X throws it", 2.5);
  }

  function loose(f, du, dh, dv, speed, carry) {
    ball.holder = null;
    ball.from = f;
    ball.cool = 0.7;
    ball.p.u = f.p.u + du * 1.1;
    ball.p.h = f.p.h + dh * 1.1;
    ball.p.v = f.p.v + dv * 1.1;
    ball.v.u = du * speed + f.v.u * carry;
    ball.v.h = dh * speed + f.v.h * carry;
    ball.v.v = dv * speed + f.v.v * carry;
  }

  // throw at a point, aiming above it for the drop on the way
  function throwAt(f, u, h, v, speed) {
    const t = Math.hypot(u - f.p.u, h - f.p.h, v - f.p.v) / speed;
    const du = u - f.p.u;
    const dh = h + 0.5 * BALL_G * t * t - f.p.h;
    const dv = v - f.p.v;
    const d = Math.hypot(du, dh, dv) || 1;
    loose(f, du / d, dh / d, dv / d, speed, 0);
  }
  function passTo(f, m, speed) {
    const t = gap(f.p, m.p) / speed;
    throwAt(f, m.p.u + m.v.u * t, m.p.h + m.v.h * t, m.p.v + m.v.v * t, speed);
  }

  function runner(f, dt) {
    const dir = dirOf(f.team);
    const h = ball.holder;
    if (h === f) {
      f.hold += dt;
      const r = RINGS[f.ring];
      const gu = dir * GOAL;
      const d = Math.hypot(gu - f.p.u, r.h - f.p.h, r.v - f.p.v);
      if (d < 24 && (gu - f.p.u) * dir > 4) return throwAt(f, gu, r.h + rnd(1.7), r.v + rnd(1.7), AI_THROW);
      if (f.hold > 1) {
        // pressed: look for someone on the same side further up the pitch
        let pressed = false;
        for (const o of flyers) if (o.team !== f.team && !o.keeper && gap(o.p, f.p) < 6) pressed = true;
        if (pressed && Math.random() < 1.2 * dt)
          for (const m of flyers)
            if (m !== f && m.team === f.team && !m.keeper && m.stun <= 0 && (m.p.u - f.p.u) * dir > 6)
              return passTo(f, m, AI_THROW);
      }
      steer(f, gu - dir * 16, r.h, r.v * 0.8, 20, dt);
    } else if (h && h.team === f.team) {
      steer(f, clamp(h.p.u + dir * 16, -GOAL + 8, GOAL - 8), h.p.h + f.slot * 3, f.slot * 14, 19, dt);
    } else if (h) {
      if (nearest(f.team, h.p) === f) steer(f, h.p.u + h.v.u * 0.35, h.p.h + h.v.h * 0.35, h.p.v + h.v.v * 0.35, 27, dt);
      else steer(f, (h.p.u - dir * GOAL) / 2, h.p.h, h.p.v * 0.5 + f.slot * 6, 19, dt);
    } else if (nearest(f.team, ball.p) === f) {
      steer(f, ball.p.u + ball.v.u * 0.3, ball.p.h + ball.v.h * 0.3, ball.p.v + ball.v.v * 0.3, 24, dt);
    } else steer(f, ball.p.u - dir * 12, ball.p.h + 2, f.slot * 14, 17, dt);
  }

  function keeper(f, dt) {
    const gu = -dirOf(f.team) * GOAL;
    const home = gu * 0.92;
    if (ball.holder === f) {
      f.hold += dt;
      if (f.hold > 1.3) {
        const mates = flyers.filter((m) => m.team === f.team && !m.keeper && m.stun <= 0);
        if (mates.length) return passTo(f, mates[(Math.random() * mates.length) | 0], 24);
      }
      return steer(f, home, 2, 0, 10, dt);
    }
    let th = ball.p.h;
    let tv = ball.p.v;
    if (!ball.holder && ball.v.u) {
      const t = (gu - ball.p.u) / ball.v.u;
      if (t > 0 && t < 3) {
        th = ball.p.h + ball.v.h * t - 0.5 * BALL_G * t * t;
        tv = ball.p.v + ball.v.v * t;
      }
    }
    steer(f, home, clamp(th, -1.5, 6.5), clamp(tv, -10.5, 10.5), 13, dt);
  }

  function goal(team) {
    game.score[team] += 10;
    swing.say(team === 0 ? "Goal for the Blues! +10" : "The Reds score. +10", 2.5);
    const k = flyers.find((f) => f.keeper && f.team !== team);
    ball.p.u = k.p.u;
    ball.p.h = k.p.h;
    ball.p.v = k.p.v;
    give(k);
  }

  function knock(f, k) {
    const s = Math.hypot(k.v.u, k.v.h, k.v.v) || 1;
    const du = k.v.u / s;
    const dh = k.v.h / s;
    const dv = k.v.v / s;
    if (ball.holder === f) loose(f, du * 0.2, 0.6, dv * 0.2, 5, 0.4);
    if (f.me) {
      const P = game.pitch;
      const w = swing.velocity;
      w.x += (du * P.c - dv * P.s) * 14;
      w.y += dh * 14 + 3;
      w.z += (du * P.s + dv * P.c) * 14;
      swing.say("Knocked!", 1.5);
      flash();
    } else {
      f.stun = 1.2;
      f.v.u += du * 9;
      f.v.h += dh * 9;
      f.v.v += dv * 9;
    }
    k.spent = 2.5;
    k.target = null;
  }

  function begin(P) {
    make();
    game.on = true;
    game.pitch = P;
    game.state = "ready";
    game.wait = 3.5;
    game.clock = MATCH;
    game.score[0] = game.score[1] = 0;
    for (const f of flyers) {
      const d = dirOf(f.team);
      f.p.u = -d * (f.keeper ? GOAL * 0.92 : f.slot ? 18 : 22);
      f.p.h = f.keeper || f.slot ? 2 : 0;
      f.p.v = f.slot * 14;
      f.v.u = f.v.h = f.v.v = 0;
      f.face.u = d;
      f.face.h = f.face.v = 0;
      f.stun = f.safe = f.hold = 0;
    }
    ball.holder = ball.from = null;
    ball.p.u = ball.p.h = ball.p.v = 0;
    ball.v.u = ball.v.h = ball.v.v = 0;
    knockers.forEach((k, i) => {
      k.p.u = 0;
      k.p.h = i ? 15 : -15;
      k.p.v = i ? 22 : -22;
      k.v.u = i ? 8 : -8;
      k.v.h = k.v.v = 0;
      k.target = null;
      k.spent = 4;
    });
    glint.on = false;
    glint.timer = 40;
    leftWas = liftWas = true;
    count = "";
  }

  function end(text) {
    if (!game.on) return;
    game.on = false;
    game.state = "over";
    game.shown = 10;
    for (const f of flyers) if (f.mesh) f.mesh.visible = false;
    for (const k of knockers) if (k.mesh) k.mesh.visible = false;
    if (ball.mesh) ball.mesh.visible = false;
    if (glint.mesh) glint.mesh.visible = false;
    for (const m of marks) m?.classList.remove("on", "away");
    const [a, b] = game.score;
    const result = a > b ? "The Blues win" : a < b ? "The Reds win" : "A draw";
    swing.say(text ?? `Full time \u00b7 ${result}, ${a} to ${b}`, 6);
    hintAt = performance.now() + 9000; // let the result be read
  }

  let leftWas = true;
  let liftWas = true;
  let count = "";
  let hintAt = 0;
  let near = -1;
  const spot = vec();

  function step(dt, input) {
    courier.step(dt);
    if (!game.on) return idle();
    const P = game.pitch;
    if (swing.mode !== "broom") return end("Off the broom \u00b7 match abandoned");

    // the player, in the pitch's frame, and kept inside it
    const at = walker.at;
    const w = swing.velocity;
    local(P, at.x, at.y + 1, at.z, me.p);
    me.v.u = w.x * P.c + w.z * P.s;
    me.v.h = w.y;
    me.v.v = -w.x * P.s + w.z * P.c;
    const pu = me.p.u;
    const ph = me.p.h;
    const pv = me.p.v;
    keepIn(me.p, me.v, 0);
    if (me.p.u !== pu || me.p.h !== ph || me.p.v !== pv) {
      place(P, me.p.u, me.p.h - 1, me.p.v, at);
      w.x = me.v.u * P.c - me.v.v * P.s;
      w.y = me.v.h;
      w.z = me.v.u * P.s + me.v.v * P.c;
    }
    const f = swing.forward;
    me.face.u = f.x * P.c + f.z * P.s;
    me.face.h = f.y;
    me.face.v = -f.x * P.s + f.z * P.c;

    const throwNow = (swing.mouse.left && !leftWas) || (input.lift && !liftWas);
    leftWas = swing.mouse.left;
    liftWas = input.lift;

    if (game.state === "ready") {
      game.wait -= dt;
      const c = game.wait > 3 ? "Blues attack the far rings" : game.wait > 0 ? String(Math.ceil(game.wait)) : "";
      if (c !== count) {
        count = c;
        if (c) swing.say(c, 1.2);
      }
      if (game.wait <= 0) {
        game.state = "play";
        ball.v.h = 7;
        swing.say("Play!", 1.2);
      }
    } else if ((game.clock -= dt) <= 0) return end();
    const playing = game.state === "play";

    if (playing && throwNow && ball.holder === me) loose(me, me.face.u, me.face.h, me.face.v, THROW, 0.5);

    // the others
    for (const f of flyers) {
      if (f.me) continue;
      f.safe -= dt;
      if (f.stun > 0) {
        f.stun -= dt;
        const k = Math.exp(-1.5 * dt);
        f.v.u *= k;
        f.v.v *= k;
        f.v.h = f.v.h * k - 4 * dt;
      } else if (!playing) steer(f, f.p.u, f.p.h, f.p.v, 0, dt);
      else if (f.keeper) keeper(f, dt);
      else runner(f, dt);
      f.p.u += f.v.u * dt;
      f.p.h += f.v.h * dt;
      f.p.v += f.v.v * dt;
      keepIn(f.p, f.v, 0);
      // turns to the way it is going, or to the ball when hanging still
      const s = Math.hypot(f.v.u, f.v.h, f.v.v);
      let du = f.v.u;
      let dh = f.v.h;
      let dv = f.v.v;
      let n = s;
      if (s < 2) {
        du = ball.p.u - f.p.u;
        dh = 0;
        dv = ball.p.v - f.p.v;
        n = Math.hypot(du, dv) || 1;
      }
      const k = ease(0.2, dt);
      f.face.u += (du / n - f.face.u) * k;
      f.face.h += (dh / n - f.face.h) * k;
      f.face.v += (dv / n - f.face.v) * k;
    }
    me.safe -= dt;
    if (!playing) return;

    // the ball
    ball.cool -= dt;
    const h = ball.holder;
    if (h) {
      ball.p.u = h.p.u + h.face.u * 0.5;
      ball.p.h = h.p.h + 0.2;
      ball.p.v = h.p.v + h.face.v * 0.5;
      if (h.safe <= 0 && !h.keeper)
        for (const f of flyers) {
          if (f.team === h.team || f.keeper || f.stun > 0) continue;
          if (gap(f.p, h.p) > (f.me || h.me ? 2 : 1.6)) continue;
          if (!f.me && Math.random() > 2.2 * dt) continue;
          if (!h.me) h.stun = 0.5;
          else swing.say("Tackled \u00b7 the Reds have the ball", 2);
          give(f);
          break;
        }
    } else {
      const was = ball.p.u;
      const wasH = ball.p.h;
      const wasV = ball.p.v;
      ball.v.h -= BALL_G * dt;
      const k = Math.exp(-0.25 * dt);
      ball.v.u *= k;
      ball.v.h *= k;
      ball.v.v *= k;
      ball.p.u += ball.v.u * dt;
      ball.p.h += ball.v.h * dt;
      ball.p.v += ball.v.v * dt;
      let scored = false;
      for (const side of [-1, 1]) {
        const plane = side * GOAL;
        if ((was - plane) * (ball.p.u - plane) >= 0) continue;
        const t = (plane - was) / (ball.p.u - was);
        const ch = wasH + (ball.p.h - wasH) * t;
        const cv = wasV + (ball.p.v - wasV) * t;
        for (const r of RINGS)
          if (Math.hypot(ch - r.h, cv - r.v) < RING - 0.2) {
            goal(side > 0 ? 0 : 1);
            scored = true;
            break;
          }
      }
      if (!scored) {
        keepIn(ball.p, ball.v, 0.6);
        let best = null;
        let d = Infinity;
        for (const f of flyers) {
          if (f.stun > 0 || (ball.from === f && ball.cool > 0)) continue;
          const g = gap(f.p, ball.p) - (f.me || f.keeper ? 2 : 1.5);
          if (g < 0 && g < d) {
            d = g;
            best = f;
          }
        }
        if (best) give(best);
      }
    }

    // the knockers
    for (const k of knockers) {
      k.spent -= dt;
      k.timer -= dt;
      if (!k.target || k.timer <= 0 || k.target.stun > 0) {
        const runners = flyers.filter((f) => !f.keeper && f.stun <= 0);
        k.target = runners[(Math.random() * runners.length) | 0];
        k.timer = 5 + Math.random() * 4;
      }
      const t = k.target.p;
      let du = t.u - k.p.u;
      let dh = t.h - k.p.h;
      let dv = t.v - k.p.v;
      const d = Math.hypot(du, dh, dv) || 1;
      const s = Math.hypot(k.v.u, k.v.h, k.v.v) || 1;
      // turns only so fast, so it can be dodged
      const turn = k.spent > 0 ? 0 : clamp(1.5 * dt, 0, 1);
      du = k.v.u / s + (du / d - k.v.u / s) * turn;
      dh = k.v.h / s + (dh / d - k.v.h / s) * turn;
      dv = k.v.v / s + (dv / d - k.v.v / s) * turn;
      const n = Math.hypot(du, dh, dv) || 1;
      k.v.u = (du / n) * 16;
      k.v.h = (dh / n) * 16;
      k.v.v = (dv / n) * 16;
      k.p.u += k.v.u * dt;
      k.p.h += k.v.h * dt;
      k.p.v += k.v.v * dt;
      keepIn(k.p, k.v, 1);
      if (k.spent <= 0)
        for (const f of flyers)
          if (!f.keeper && f.stun <= 0 && gap(f.p, k.p) < 1.4) {
            knock(f, k);
            break;
          }
    }

    // the glint
    glint.timer -= dt;
    if (!glint.on) {
      if (glint.timer <= 0) {
        glint.on = true;
        glint.timer = 45;
        glint.turn = 0;
        glint.p.u = rnd(A * 0.6);
        glint.p.h = rnd(H * 0.7);
        glint.p.v = rnd(B * 0.6);
        swing.say("The glint is out \u00b7 catch it for 30", 3);
      }
    } else {
      const far = gap(glint.p, me.p);
      if (far < 1.9) {
        game.score[0] += 30;
        glint.on = false;
        glint.timer = 50;
        swing.say("You caught the glint! +30", 3);
      } else if (glint.timer <= 0) {
        glint.on = false;
        glint.timer = 40;
        swing.say("The glint is gone", 2);
      } else {
        glint.turn -= dt;
        const flee = far < 18;
        if (glint.turn <= 0 || flee) {
          if (glint.turn <= 0) {
            glint.turn = 0.4 + Math.random() * 0.8;
            spot.u = rnd(1);
            spot.h = rnd(0.5);
            spot.v = rnd(1);
          }
          let du = spot.u;
          let dh = spot.h;
          let dv = spot.v;
          if (flee) {
            du += ((glint.p.u - me.p.u) / far) * 1.6;
            dh += ((glint.p.h - me.p.h) / far) * 1.6;
            dv += ((glint.p.v - me.p.v) / far) * 1.6;
          }
          const n = Math.hypot(du, dh, dv) || 1;
          const s = flee ? 27 : 20;
          glint.want.u = (du / n) * s;
          glint.want.h = (dh / n) * s;
          glint.want.v = (dv / n) * s;
        }
        const k = ease(0.3, dt);
        glint.v.u += (glint.want.u - glint.v.u) * k;
        glint.v.h += (glint.want.h - glint.v.h) * k;
        glint.v.v += (glint.want.v - glint.v.v) * k;
        glint.p.u += glint.v.u * dt;
        glint.p.h += glint.v.h * dt;
        glint.p.v += glint.v.v * dt;
        keepIn(glint.p, glint.want, 1);
      }
    }
  }

  // No match on: say so when the player flies a broom into a pitch.
  function idle() {
    near = -1;
    if (!shown || swing.mode !== "broom") return;
    const at = walker.at;
    for (let i = 0; i < pitches.length; i++) {
      const P = pitches[i];
      if (!P.mesh) continue;
      local(P, at.x, at.y + 1, at.z, spot);
      if ((spot.u / A) ** 2 + (spot.v / B) ** 2 < 1 && Math.abs(spot.h) < H) near = i;
    }
    if (near >= 0 && !courier.shift && performance.now() > hintAt) {
      hintAt = performance.now() + 3000;
      swing.say("Y starts a match of broom hoops here", 2.8);
    }
  }

  // ---- what is seen ------------------------------------------------------

  let board = null;
  let fog = null;
  const marks = [null, null, null];
  let boardText = "";
  function build() {
    if (board || typeof document === "undefined") return;
    const css = document.createElement("style");
    css.textContent = `
#games-score { position: fixed; z-index: 9; left: 50%; top: 14px; transform: translateX(-50%); display: none;
  padding: 7px 18px; border-radius: 14px; background: #0d0f12c8; color: #f2efe8; pointer-events: none;
  font: 700 17px/1.3 Figtree, system-ui, sans-serif; font-variant-numeric: tabular-nums; white-space: nowrap; }
#games-score.on { display: block; }
#games-score i { font-style: normal; font-weight: 500; color: #ffffffb0; margin: 0 14px; }
#games-score .b { color: #7fb0ff; } #games-score .r { color: #ff8d80; }
#games-flash { position: fixed; z-index: 7; inset: 0; pointer-events: none; opacity: 0;
  background: radial-gradient(ellipse at center, #0000 40%, #b0201899 100%); transition: opacity .6s ease-out; }
#games-flash.on { opacity: 1; transition: none; }
.games-mark { position: fixed; z-index: 8; left: 0; top: 0; pointer-events: none; display: none;
  font: 700 11px/1 Figtree, system-ui, sans-serif; color: #fff; text-shadow: 0 0 3px #000, 0 0 2px #000; }
.games-mark.on { display: block; }
.games-mark i { position: absolute; box-sizing: border-box; width: 26px; height: 26px; left: -13px; top: -13px;
  border: 2px solid currentColor; border-radius: 50%; box-shadow: 0 0 0 1px #0007, inset 0 0 0 1px #0007; }
.games-mark span { position: absolute; left: 18px; top: -5px; white-space: nowrap; }
.games-mark em { position: absolute; display: none; left: -8px; top: -20px; width: 0; height: 0;
  border-left: 8px solid transparent; border-right: 8px solid transparent; border-bottom: 16px solid currentColor;
  transform-origin: 8px 20px; filter: drop-shadow(0 0 2px #000); }
.games-mark.away em { display: block; } .games-mark.away i { display: none; }
.games-mark.away span { left: 14px; }
#games-glint { color: #ffd65a; } #games-knock { color: #ff6a5a; }`;
    document.head.append(css);
    board = document.createElement("div");
    board.id = "games-score";
    fog = document.createElement("div");
    fog.id = "games-flash";
    ["games-ball", "games-glint", "games-knock"].forEach((id, i) => {
      const m = document.createElement("div");
      m.id = id;
      m.className = "games-mark";
      m.append(document.createElement("i"), document.createElement("em"), document.createElement("span"));
      marks[i] = m;
    });
    document.body.append(board, fog, ...marks);
  }
  function flash() {
    build();
    if (!fog) return;
    fog.classList.add("on");
    requestAnimationFrame(() => requestAnimationFrame(() => fog.classList.remove("on")));
  }

  const canvas = ctx.renderer?.domElement;
  const ahead = new Vector3();
  const dot = new Vector3();
  let unturn = null;
  // a marker over a point in the world, or an arrow at the edge of the screen towards it
  function mark(m, on, w, cam, text, arrow) {
    if (!m) return;
    let away = false;
    if (on) {
      ahead.set(0, 0, -1).applyQuaternion(cam.turn);
      dot.set(w.x - cam.at.x, w.y - cam.at.y, w.z - cam.at.z);
      away = dot.dot(ahead) <= 0.5;
      if (!away) {
        dot.set(w.x, w.y, w.z).project(ctx.camera);
        away = Math.abs(dot.x) > 0.96 || Math.abs(dot.y) > 0.94;
      }
      if (away && !arrow) on = false;
    }
    m.classList.toggle("on", on);
    m.classList.toggle("away", on && away);
    if (!on) return;
    const box = canvas.getBoundingClientRect();
    let x;
    let y;
    if (away) {
      unturn = (unturn ?? cam.turn.clone()).copy(cam.turn).invert();
      dot.set(w.x - cam.at.x, w.y - cam.at.y, w.z - cam.at.z).applyQuaternion(unturn);
      const n = Math.hypot(dot.x, dot.y) || 1;
      const dx = dot.x / n;
      const dy = -dot.y / n;
      const reach = Math.min(
        (box.width / 2 - 46) / Math.max(Math.abs(dx), 1e-6),
        (box.height / 2 - 46) / Math.max(Math.abs(dy), 1e-6),
      );
      x = box.left + box.width / 2 + dx * reach;
      y = box.top + box.height / 2 + dy * reach;
      m.children[1].style.transform = `rotate(${Math.atan2(dx, -dy)}rad)`;
    } else {
      x = box.left + ((dot.x + 1) / 2) * box.width;
      y = box.top + ((1 - dot.y) / 2) * box.height;
    }
    m.style.transform = `translate(${x}px, ${y}px)`;
    if (m.lastChild.textContent !== text) m.lastChild.textContent = text;
  }

  const courier = createCourier({ ctx, swing, walker, mark, Mesh, Geometry, Attribute, Material });

  const w0 = { x: 0, y: 0, z: 0 };
  function put(m, P, p) {
    place(P, p.u, p.h, p.v, w0);
    m.position.set(w0.x, w0.y, w0.z);
    m.visible = true;
  }

  function frame(dt, cam) {
    courier.frame(dt, cam);
    const at = walker.at;
    material.color.setScalar(1 - 0.6 * clamp(ctx.sky?.night ?? 0, 0, 1));
    for (const P of pitches)
      if (P.mesh) P.mesh.visible = shown && Math.hypot(P.x - at.x, P.z - at.z) < 5000;
    if (game.shown > 0 && !game.on) game.shown -= dt;
    const showBoard = game.on || game.shown > 0;
    if (showBoard || board) {
      build();
      board?.classList.toggle("on", showBoard);
    }
    if (showBoard && board) {
      const t = Math.max(0, Math.ceil(game.clock));
      const clock = game.on ? `${(t / 60) | 0}:${String(t % 60).padStart(2, "0")}` : "Full time";
      const text = `${game.score[0]}|${clock}|${game.score[1]}`;
      if (text !== boardText) {
        boardText = text;
        board.innerHTML = `<span class="b">Blues ${game.score[0]}</span><i>${clock}</i><span class="r">${game.score[1]} Reds</span>`;
      }
    }
    if (!game.on) return;
    const P = game.pitch;
    for (const f of flyers) {
      if (!f.mesh) continue;
      put(f.mesh, P, f.p);
      f.mesh.position.y -= 0.45;
      const wx = f.face.u * P.c - f.face.v * P.s;
      const wz = f.face.u * P.s + f.face.v * P.c;
      f.mesh.rotation.y = Math.atan2(-wx, -wz);
      f.mesh.rotation.x = Math.asin(clamp(f.face.h, -0.9, 0.9)) * 0.6;
      f.mesh.rotation.z = f.stun > 0 ? Math.sin(f.stun * 9) * 0.6 : 0;
    }
    if (ball.holder === me) {
      // carried under the arm, low in the view
      ahead.set(0.38, -0.42, -0.95).applyQuaternion(cam.turn).add(cam.at);
      ball.mesh.position.copy(ahead);
      ball.mesh.visible = true;
    } else put(ball.mesh, P, ball.p);
    for (const k of knockers) put(k.mesh, P, k.p);
    glint.mesh.visible = glint.on;
    if (glint.on) {
      put(glint.mesh, P, glint.p);
      glint.mesh.rotation.y += dt * 9;
    }
    // markers: the ball always, the glint when it is out, a knocker that is coming
    const h = ball.holder;
    place(P, ball.p.u, ball.p.h + (h ? 0.9 : 0), ball.p.v, w0);
    marks[0].style.color = !h ? "#fff" : h.team ? "#ff8d80" : "#7fb0ff";
    mark(marks[0], h !== me, w0, cam, !h ? "ball" : h.team ? "Reds" : "Blues", true);
    place(P, glint.p.u, glint.p.h, glint.p.v, w0);
    mark(marks[1], glint.on, w0, cam, "glint", true);
    let danger = null;
    for (const k of knockers)
      if (k.spent <= 0 && k.target === me && gap(k.p, me.p) < 30 && (!danger || gap(k.p, me.p) < gap(danger.p, me.p)))
        danger = k;
    if (danger) place(P, danger.p.u, danger.p.h, danger.p.v, w0);
    mark(marks[2], !!danger, w0, cam, "knocker", true);
  }

  // ---- turning it on -----------------------------------------------------

  let shown = false;
  try {
    shown = localStorage.getItem("games.hoops") === "1";
  } catch {}
  function show(on) {
    shown = on;
    try {
      localStorage.setItem("games.hoops", on ? "1" : "0");
    } catch {}
    if (on) for (const P of pitches) raise(P);
    else {
      end("Match ended");
      for (const P of pitches) if (P.mesh) P.mesh.visible = false;
    }
  }
  if (shown) for (const P of pitches) raise(P);

  // fly to a pitch and start a match there; `here` starts it where the player is
  function play(i, here = false) {
    const P = pitches[i];
    if (!P) return false;
    if (game.on) end("Match ended");
    show(true);
    if (!here) {
      place(P, -22, -1, 0);
      if (!go(out.x, out.y, out.z, Math.atan2(P.c, -P.s))) {
        swing.say("Can't get to the pitch from here \u00b7 step outside and stand still first", 3);
        return false;
      }
    }
    begin(P);
    return true;
  }

  if (typeof window !== "undefined")
    window.addEventListener("keydown", (e) => {
      if (e.code !== "KeyY" || e.repeat || game.on || near < 0 || courier.shift) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLButtonElement) return;
      play(near, true);
    });

  return {
    step,
    frame,
    courier,
    show,
    play,
    end: () => end("Match ended"),
    rest: () => end("Match abandoned"),
    rules: RULES,
    about:
      "Broom hoops is played on the flying broom, on pitches hung in the air over the park and the rivers. Turn the pitches on to see them, fly into one and press Y, or go straight to one from here.",
    get shown() {
      return shown;
    },
    get playing() {
      return game.on;
    },
    get pitches() {
      return pitches;
    },
    get state() {
      return { game, flyers, ball, knockers, glint, me };
    },
  };
}
