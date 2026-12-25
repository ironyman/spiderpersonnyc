// On-foot movement added to the expanded build: running, jumping, wall climbing,
// web swinging and web-zipping. Not part of the original game.
//
// main-CGLIIyFK.js creates one of these next to the game's own walker and calls
//   step(dt, input)   every physics tick while the rider is on foot outdoors
//   frame(dt, view)   every drawn frame, from the on-foot camera
// The walker object (position `at`, `yaw`, `speed`, `under`) stays the single
// source of truth, so the rest of the game sees an ordinary pedestrian.
//
// How the swing works (the usual approach in swinging games):
//   * the web must hit a real building: rays are cast ahead, up and to the side
//   * the rope is a fixed-length pendulum: gravity acts, then the body is put
//     back on the sphere around the anchor and the outward speed is removed
//   * the pivot is moved most of the way over the line of travel, so the swing
//     carries down the street rather than into the facade it is attached to
//   * the rope is shortened so the lowest point of the arc clears the ground
//   * letting go adds a little speed and lift, so chained swings keep their flow
//
// Mouse look: clicking the view captures the mouse (Esc frees it). The mouse then
// turns the body and tips the view, A and D step sideways, the left button throws
// a web at the point under the crosshair and the right button zips to it.

const G = 12.5; // gravity, a little over real for a snappier arc
const RADIUS = 0.24; // body radius against walls
const WALK = 2.2;
const RUN = 8;
const BACK = 1.4;
const TURN = 1.9;
const JUMP = 6.5;
const HIGH_JUMP = 11;
const AIR_PUSH = 7;
const CLIMB = 4.5;
const CLIMB_FAST = 8;
const CLIMB_SIDE = 3;
const WEB_REACH = 85;
const ZIP_REACH = 220;
const ZIP_SPEED = 36; // a long zip goes faster, up to ZIP_FAST
const ZIP_FAST = 70;
const TOP_SPEED = 40;
const EYE = 1.6;
const MOUSE = 0.0022; // radians of turn for each pixel the mouse moves
const PITCH_MAX = 1.45;

const ease = (tau, dt) => 1 - Math.exp(-dt / tau);
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const wrap = (a) => {
  a %= 2 * Math.PI;
  return a > Math.PI ? a - 2 * Math.PI : a < -Math.PI ? a + 2 * Math.PI : a;
};

export function createSwing({ ctx, walker, posts, look, Vector3, Mesh, Geometry, Attribute, Material }) {
  const { world } = ctx;
  const at = walker.at;
  const vel = { x: 0, y: 0, z: 0 };
  const reach = { reach: 0.25, except: walker.reach.except };
  const anchor = { x: 0, y: 0, z: 0 }; // where the web is stuck, for drawing
  const pivot = { x: 0, y: 0, z: 0 }; // the point the pendulum turns about
  const wall = { nx: 0, nz: 0 };
  const safe = { x: 0, y: 0, z: 0, yaw: 0, set: false };
  const last = { x: NaN, y: 0, z: 0 };
  // `mouse`, `heading` and `aim` are read by the camera: with the mouse captured the
  // view points along `heading` and is tipped by `aim`, straight from the mouse.
  const view = { pitch: 0, roll: 0, fov: 0, x: 0, z: 0, air: false, mouse: false, heading: 0, aim: 0 };
  const mouse = { on: false, left: false, right: false, zip: false, pitch: 0 };
  const want = { pitch: 0, roll: 0, fov: 0, x: 0, z: 0 };
  const a = { x: 0, y: 0, z: 0 };
  const b = { x: 0, y: 0, z: 0 };

  let mode = "ground"; // ground | air | swing | climb | zip | wing | broom
  let keyPitch = -0.15; // where the wingsuit points when it is steered by keys
  let headingWas = 0;
  let bank = 0; // how hard the flight is turning, for the roll of the view
  let rope = 0;
  let ropeWant = 0;
  let side = 1; // which side the next web goes to; alternates
  let hopWas = false;
  let zipWas = false;
  let webWas = false;
  let strafe = 0; // sideways walking speed, used with mouse look
  let active = false; // on foot outdoors right now
  let pressing = 0; // time spent walking into a wall
  let spin = 0; // turn still owed after a wall jump
  let zipTime = 0;
  let zipSpeed = ZIP_SPEED;
  let zipDeck = false;
  let zipDown = false;
  let zipHeld = false;
  let zipFar = 0;
  // web targeting: markers on what the left and right buttons would hit
  let targeting = true;
  try {
    targeting = localStorage.getItem("swing.targets") !== "off";
  } catch {}
  const webAim = { x: 0, y: 0, z: 0, on: false };
  const zipAim = { x: 0, y: 0, z: 0, on: false, far: 0 };
  let aimAge = 1;
  let coyote = 0;
  let note = "";
  let noteTime = 0;

  // ---- what stands where -------------------------------------------------

  // Buildings are stored as wall segments [x0, z0, x1, z1, radius, bottom, top, kind]
  // with an owner each. A point is inside a building when a line from it crosses
  // that building's outline an odd number of times.
  const seen = new Set();
  const tally = new Map();
  let roofY = -Infinity;
  let blocked = false;
  function probe(x, z, feet, head) {
    roofY = -Infinity;
    blocked = false;
    const sets = world.solidsAt(x, z);
    if (!sets) return;
    for (const set of sets) {
      const { grid, wall: w, owner } = set;
      const row = Math.floor((z - grid.z0) / grid.cell);
      const col = Math.floor((x - grid.x0) / grid.cell);
      if (row < 0 || row >= grid.rows || col >= grid.cols) continue;
      seen.clear();
      tally.clear();
      for (let c = Math.max(0, col); c < grid.cols; c++) {
        const cell = row * grid.cols + c;
        for (let i = grid.start[cell]; i < grid.start[cell + 1]; i++) {
          const n = grid.items[i];
          if (seen.has(n)) continue;
          seen.add(n);
          const k = n * 8;
          if (!w[k + 7]) continue;
          const z0 = w[k + 1];
          const z1 = w[k + 3];
          if (z0 > z === z1 > z) continue;
          if (x >= w[k] + ((w[k + 2] - w[k]) * (z - z0)) / (z1 - z0)) continue;
          const key = owner[n] * 4096 + Math.round(w[k + 6] * 4);
          const t = tally.get(key);
          if (t) t.n++;
          else
            tally.set(key, {
              n: 1,
              bottom: w[k + 5],
              top: w[k + 6],
              upper: world.skipped.has(owner[n]),
            });
        }
      }
      for (const t of tally.values()) {
        if (!(t.n & 1)) continue;
        if (t.top <= feet && t.top > roofY) roofY = t.top;
        // an "upper" building is solid only above its street-level model (see `high`)
        if (t.bottom < head && t.top > feet && (!t.upper || high(x, z, feet))) blocked = true;
      }
    }
  }

  // Some buildings have a detailed street-level model with its own walls, and the
  // game then leaves their full-height walls out of its collision. On foot those
  // walls are needed (to aim at, climb and bump into), so above the street-level
  // floors this file brings them back in.
  const UPPER = 4.75;
  const high = (x, z, y) => y > world.groundY(x, z) + UPPER;

  // Bridge piers and the columns under viaducts have a collision base only about
  // two metres tall, enough to stop a bike. For each map tile this makes walls that
  // carry those bases on up to the deck above them.
  const PIER_RADIUS = 0.25; // thinner things are fences and railings, left as they are
  const POLE_TOP = 9;
  const poleRows = [];
  let onDeck = false; // the last aimed ray ended on a deck
  const piers = new Map();
  const deck = { y: 0, kind: "" };
  const rows = [];
  function deckOver(x, z, top) {
    // the lowest deck above `top`
    let found = NaN;
    let y = 1e4;
    for (let i = 0; i < 6; i++) {
      world.footing(x, z, y, deck);
      if (!(deck.y > top + 3) || deck.kind === "walk" || deck.kind === "water") break;
      found = deck.y;
      y = deck.y - 1;
    }
    return found;
  }
  function piersAt(x, z) {
    const tx = Math.floor(x / 128);
    const tz = Math.floor(z / 128);
    const key = tx * 65536 + tz;
    let tile = piers.get(key);
    const now = performance.now() / 1000;
    if (tile && now - tile.made < 6) return tile.set;
    piers.set(key, (tile = { made: now, set: null, poles: null }));
    const sets = world.solidsAt(x, z);
    if (!sets) return null;
    rows.length = poleRows.length = 0;
    for (const set of sets) {
      if (set.span) continue;
      const { grid, wall: w } = set;
      const c0 = Math.max(0, Math.floor((tx * 128 - grid.x0) / grid.cell));
      const c1 = Math.min(grid.cols - 1, Math.floor((tx * 128 + 128 - grid.x0) / grid.cell));
      const r0 = Math.max(0, Math.floor((tz * 128 - grid.z0) / grid.cell));
      const r1 = Math.min(grid.rows - 1, Math.floor((tz * 128 + 128 - grid.z0) / grid.cell));
      seen.clear();
      for (let r = r0; r <= r1; r++)
        for (let c = c0; c <= c1; c++) {
          const cell = r * grid.cols + c;
          for (let i = grid.start[cell]; i < grid.start[cell + 1]; i++) {
            const n = grid.items[i];
            if (seen.has(n)) continue;
            seen.add(n);
            const k = n * 8;
            if (w[k + 7] || w[k + 6] - w[k + 5] > 9) continue;
            const mx = (w[k] + w[k + 2]) / 2;
            const mz = (w[k + 1] + w[k + 3]) / 2;
            if (Math.floor(mx / 128) !== tx || Math.floor(mz / 128) !== tz) continue;
            // a lamp post, signal or tree trunk: a point about four metres tall in the game's
            // collision. Its real height is not in the data, so it is taken as POLE_TOP, and
            // made a little fatter so that it can be aimed at.
            const tall = w[k + 6] - w[k + 5];
            if (tall > 4.4 && tall < 6 && w[k + 4] <= 0.7 && Math.abs(w[k] - w[k + 2]) + Math.abs(w[k + 1] - w[k + 3]) < 0.05) {
              poleRows.push(w[k], w[k + 1], w[k], w[k + 1], w[k + 4] + 0.3, w[k + 5] + 1, POLE_TOP);
              continue;
            }
            if (w[k + 4] < PIER_RADIUS) continue;
            const over = deckOver(mx, mz, w[k + 6]);
            if (over !== over) continue;
            // the set builder takes a base (and puts the bottom a metre under it) and a height
            rows.push(w[k], w[k + 1], w[k + 2], w[k + 3], w[k + 4], w[k + 6] + 1, over - w[k + 6] - 1);
          }
        }
    }
    if (rows.length) tile.set = world.makeSet(new Float32Array(rows));
    if (poleRows.length) tile.poles = world.makeSet(new Float32Array(poleRows));
    return tile.set;
  }

  // Where a ray first meets a deck: the underside of a bridge from below, or its roadway
  // from above. The decks are triangles in a grid; the ray is walked two metres at a time
  // and the triangles of each cell it passes are tried. `f` is the nearest hit so far.
  const triSeen = new Set();
  const setIds = new WeakMap();
  let setCount = 0;
  function deckRay(a, b, f) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const dz = b.z - a.z;
    const steps = Math.max(1, Math.ceil((Math.hypot(dx, dz) * f) / 2));
    const reach = f;
    let tile = NaN;
    let sets = null;
    triSeen.clear();
    for (let i = 0; i <= steps; i++) {
      const t = (reach * i) / steps;
      const x = a.x + dx * t;
      const z = a.z + dz * t;
      const key = Math.floor(x / 128) * 65536 + Math.floor(z / 128);
      if (key !== tile) {
        tile = key;
        sets = world.decksAt(x, z);
      }
      if (!sets) continue;
      for (const set of sets) {
        const g = set.grid;
        const col = Math.floor((x - g.x0) / g.cell);
        const row = Math.floor((z - g.z0) / g.cell);
        if (col < 0 || row < 0 || col >= g.cols || row >= g.rows) continue;
        let id = setIds.get(set);
        if (!id) setIds.set(set, (id = ++setCount));
        const p = set.tri;
        const cell = row * g.cols + col;
        for (let j = g.start[cell]; j < g.start[cell + 1]; j++) {
          const n = g.items[j];
          const mark = id * 1e7 + n;
          if (triSeen.has(mark)) continue;
          triSeen.add(mark);
          const k = n * 9;
          // ray against triangle, either face
          const e1x = p[k + 3] - p[k];
          const e1y = p[k + 4] - p[k + 1];
          const e1z = p[k + 5] - p[k + 2];
          const e2x = p[k + 6] - p[k];
          const e2y = p[k + 7] - p[k + 1];
          const e2z = p[k + 8] - p[k + 2];
          const hx = dy * e2z - dz * e2y;
          const hy = dz * e2x - dx * e2z;
          const hz = dx * e2y - dy * e2x;
          const det = e1x * hx + e1y * hy + e1z * hz;
          if (det > -1e-9 && det < 1e-9) continue;
          const sx = a.x - p[k];
          const sy = a.y - p[k + 1];
          const sz = a.z - p[k + 2];
          const u = (sx * hx + sy * hy + sz * hz) / det;
          if (u < 0 || u > 1) continue;
          const qx = sy * e1z - sz * e1y;
          const qy = sz * e1x - sx * e1z;
          const qz = sx * e1y - sy * e1x;
          const v = (dx * qx + dy * qy + dz * qz) / det;
          if (v < 0 || u + v > 1) continue;
          const at = (e2x * qx + e2y * qy + e2z * qz) / det;
          if (at > 0.01 && at < f) {
            f = at;
            onDeck = true;
          }
        }
      }
    }
    return f;
  }

  // A ray against every wall there is on foot: all buildings at full height, and the piers.
  // With `aim` it also meets the things a web can be thrown at but that do not get in
  // the way of the body: lamp posts and tree trunks, and the decks of bridges.
  function ray(a, b, tall, aim) {
    let f = world.ray(a, b, tall);
    onDeck = false;
    const t0 = Math.floor(Math.min(a.x, b.x) / 128);
    const t1 = Math.floor(Math.max(a.x, b.x) / 128);
    const u0 = Math.floor(Math.min(a.z, b.z) / 128);
    const u1 = Math.floor(Math.max(a.z, b.z) / 128);
    for (let t = t0; t <= t1; t++)
      for (let u = u0; u <= u1; u++) {
        const set = piersAt(t * 128 + 64, u * 128 + 64);
        if (set) f = world.rayIn(set, a, b, f);
        if (aim) {
          const poles = piers.get(t * 65536 + u)?.poles;
          if (poles) f = world.rayIn(poles, a, b, f);
        }
      }
    for (const set of world.footSets()) f = world.rayIn(set, a, b, f);
    if (aim) f = deckRay(a, b, f);
    return f;
  }

  // Keeps the body out of the upper walls. `px, pz` is where it was before it
  // moved, which says which side of a wall it belongs on.
  const held = { nx: 0, nz: 0, depth: 0, mover: null };
  function hold(px, pz, y0, y1) {
    let hit = false;
    const pier = piersAt(at.x, at.z);
    if (pier && holdIn(pier, true, px, pz, y0, y1)) hit = true;
    for (const set of world.footSets()) if (holdIn(set, true, px, pz, y0, y1)) hit = true;
    if (world.skipped.size && high(at.x, at.z, y0)) {
      const sets = world.solidsAt(at.x, at.z);
      if (sets) for (const set of sets) if (holdIn(set, false, px, pz, y0, y1)) hit = true;
    }
    return hit ? held : null;
  }
  function holdIn(set, all, px, pz, y0, y1) {
    let hit = false;
    {
      const { grid, wall: w, owner } = set;
      const c0 = Math.max(0, Math.floor((at.x - 1 - grid.x0) / grid.cell));
      const c1 = Math.min(grid.cols - 1, Math.floor((at.x + 1 - grid.x0) / grid.cell));
      const r0 = Math.max(0, Math.floor((at.z - 1 - grid.z0) / grid.cell));
      const r1 = Math.min(grid.rows - 1, Math.floor((at.z + 1 - grid.z0) / grid.cell));
      for (let r = r0; r <= r1; r++)
        for (let c = c0; c <= c1; c++) {
          const cell = r * grid.cols + c;
          for (let i = grid.start[cell]; i < grid.start[cell + 1]; i++) {
            const n = grid.items[i];
            const k = n * 8;
            if (w[k + 5] >= y1 || w[k + 6] <= y0) continue;
            if (!all && !world.skipped.has(owner[n])) continue;
            const x0 = w[k];
            const z0 = w[k + 1];
            const ex = w[k + 2] - x0;
            const ez = w[k + 3] - z0;
            const len = Math.hypot(ex, ez) || 1e-6;
            const keep = RADIUS + w[k + 4];
            const t = ((at.x - x0) * ex + (at.z - z0) * ez) / (len * len);
            if (t >= 0 && t <= 1) {
              const lx = -ez / len;
              const lz = ex / len;
              const side = (px - x0) * lx + (pz - z0) * lz >= 0 ? 1 : -1;
              const off = ((at.x - x0) * lx + (at.z - z0) * lz) * side;
              if (off >= keep || off < -0.6) continue;
              at.x += lx * side * (keep - off);
              at.z += lz * side * (keep - off);
              held.nx = lx * side;
              held.nz = lz * side;
              hit = true;
            } else {
              const cx = t < 0 ? x0 : x0 + ex;
              const cz = t < 0 ? z0 : z0 + ez;
              const dx = at.x - cx;
              const dz = at.z - cz;
              const d = Math.hypot(dx, dz);
              if (d >= keep || d < 1e-6) continue;
              at.x = cx + (dx / d) * keep;
              at.z = cz + (dz / d) * keep;
              held.nx = dx / d;
              held.nz = dz / d;
              hit = true;
            }
          }
        }
    }
    return hit;
  }

  // The game's own push against walls and people, then the upper walls.
  function push(px, pz) {
    const hit = world.push(at, RADIUS, reach);
    const y = at.y + reach.reach;
    return hold(px, pz, y, y + 1.75) ?? hit;
  }

  // The highest thing to stand on at or below `y`: street, deck or roof.
  function groundAt(x, z, y) {
    world.footing(x, z, y, walker.under);
    probe(x, z, y + 0.6, y + 1);
    // the top of a pier or other piece of a bridge
    roofY = Math.max(roofY, world.footTop(x, z, y + 0.5));
    if (roofY > walker.under.y) {
      const u = walker.under;
      u.y = roofY;
      u.kind = "plaza";
      u.surface = "ground.concrete";
      u.nx = u.nz = 0;
      u.ny = 1;
    }
    return walker.under.y;
  }

  // Moves by the current velocity and stops at walls. Returns what was hit.
  let hitMover = null;
  function move(dt) {
    const px = at.x;
    const pz = at.z;
    let dx = vel.x * dt;
    let dz = vel.z * dt;
    const far = Math.hypot(dx, dz);
    if (far > 0.05) {
      const ahead = far + RADIUS;
      a.x = px;
      a.z = pz;
      b.x = px + (dx / far) * ahead;
      b.z = pz + (dz / far) * ahead;
      a.y = b.y = at.y + 1;
      let f;
      if (high(px, pz, at.y)) f = ray(a, b, false);
      else {
        f = world.sweep(a.x, a.z, b.x, b.z, a.y);
        const pier = piersAt(px, pz);
        if (pier) f = world.rayIn(pier, a, b, f);
        for (const set of world.footSets()) f = world.rayIn(set, a, b, f);
      }
      if (f < 1) {
        const ok = Math.max(0, f * ahead - RADIUS) / far;
        dx *= ok;
        dz *= ok;
      }
    }
    at.x += dx;
    at.z += dz;
    at.y += vel.y * dt;
    const hit = push(px, pz);
    hitMover = null;
    if (!hit) {
      probe(at.x, at.z, at.y + 0.3, at.y + 1.2);
      if (blocked) {
        at.x = px;
        at.z = pz;
        vel.x = vel.z = 0;
      }
      return false;
    }
    hitMover = hit.mover;
    const into = vel.x * hit.nx + vel.z * hit.nz;
    if (into < 0) {
      vel.x -= into * hit.nx;
      vel.z -= into * hit.nz;
    }
    wall.nx = hit.nx;
    wall.nz = hit.nz;
    return true;
  }

  // ---- webs --------------------------------------------------------------

  const aimYaw = () => (mouse.on ? view.heading : walker.yaw) + (look()?.yaw ?? 0);
  const aimPitch = () => clamp(mouse.pitch + (look()?.pitch ?? 0), -PITCH_MAX, PITCH_MAX);

  // Casts along the line of sight. Leaves the end points in `a` and `b`.
  function sight(far) {
    const yaw = aimYaw();
    const pitch = aimPitch();
    const flat = Math.cos(pitch);
    a.x = at.x;
    a.y = at.y + EYE;
    a.z = at.z;
    b.x = a.x + Math.sin(yaw) * flat * far;
    b.y = a.y + Math.sin(pitch) * far;
    b.z = a.z - Math.cos(yaw) * flat * far;
    return ray(a, b, true, true);
  }

  // With the mouse captured the web goes to the point under the crosshair,
  // if that is on a building and high enough to hang from.
  function aimAnchor() {
    const f = sight(WEB_REACH);
    if (f >= 1) return false;
    const up = (b.y - a.y) * f;
    if (up < 6 || f * WEB_REACH < 8) return false;
    anchor.x = a.x + (b.x - a.x) * f;
    anchor.y = a.y + up;
    anchor.z = a.z + (b.z - a.z) * f;
    return true;
  }

  const AZIMUTHS = [0.35, -0.35, 0.7, -0.7, 0.14, -0.14, 1.05, -1.05, 1.4, -1.4];
  const RISES = [0.87, 0.61, 1.13, 0.38];
  function findAnchor(yaw) {
    a.x = at.x;
    a.y = at.y + EYE;
    a.z = at.z;
    let best = -Infinity;
    for (const az of AZIMUTHS)
      for (const rise of RISES) {
        const dir = yaw + az * side;
        const flat = Math.cos(rise);
        b.x = a.x + Math.sin(dir) * flat * WEB_REACH;
        b.y = a.y + Math.sin(rise) * WEB_REACH;
        b.z = a.z - Math.cos(dir) * flat * WEB_REACH;
        const f = ray(a, b, true, true);
        if (f >= 1) continue;
        const far = f * WEB_REACH;
        const up = (b.y - a.y) * f;
        if (up < 7 || far < 9) continue;
        const score =
          Math.min(up, 45) * 0.5 - Math.abs(far - 34) * 0.4 - Math.abs(az) * 6 + (az > 0 ? 5 : 0);
        if (score > best) {
          best = score;
          anchor.x = a.x + (b.x - a.x) * f;
          anchor.y = a.y + up;
          anchor.z = a.z + (b.z - a.z) * f;
        }
      }
    return best > -Infinity;
  }

  function attach() {
    const yaw = aimYaw();
    const aimed = mouse.on && aimAnchor();
    if (!aimed && !findAnchor(yaw)) {
      say("No building in reach");
      return false;
    }
    // the line of travel: with mouse look the eye may be turned well away from it
    let fx = Math.sin(yaw);
    let fz = -Math.cos(yaw);
    const hs = Math.hypot(vel.x, vel.z);
    if (mouse.on && hs > 4) {
      fx = vel.x / hs;
      fz = vel.z / hs;
    }
    const rx = -fz;
    const rz = fx;
    // an aimed web is moved over less, so aiming to one side still bends the path
    const shift = aimed ? 0.4 : 0.65;
    const off = (anchor.x - at.x) * rx + (anchor.z - at.z) * rz;
    pivot.x = anchor.x - rx * off * shift;
    pivot.y = anchor.y;
    pivot.z = anchor.z - rz * off * shift;
    rope = Math.hypot(pivot.x - at.x, pivot.y - at.y, pivot.z - at.z);
    world.footing(at.x, at.z, at.y, walker.under);
    ropeWant = Math.min(rope, pivot.y - walker.under.y - 3);
    if (ropeWant < 5) {
      say("Too low to swing here");
      return false;
    }
    const along = vel.x * fx + vel.z * fz;
    if (along < 9) {
      vel.x += fx * (9 - along);
      vel.z += fz * (9 - along);
    }
    side = -side;
    mode = "swing";
    return true;
  }

  function release() {
    mode = "air";
    vel.x *= 1.1;
    vel.z *= 1.1;
    if (vel.y > -2) vel.y = vel.y * 1.1 + 3;
    cap();
  }

  // Where a zip would go from here, left in `anchor`. False if there is nowhere.
  function zipTarget() {
    const l = look();
    const yaw = aimYaw();
    if (mouse.on) {
      // straight to the point under the crosshair
      const f = sight(ZIP_REACH);
      if (f >= 1 || f * ZIP_REACH < 2.5) return false;
      zipFar = f * ZIP_REACH;
    } else {
      a.x = at.x;
      a.y = at.y + EYE;
      a.z = at.z;
      let f = 1;
      for (const rise of [0.5, 0.78, 0.28, 1.05, 0.1]) {
        const up = clamp(rise + (l?.pitch ?? 0), -0.2, 1.3);
        const flat = Math.cos(up);
        b.x = a.x + Math.sin(yaw) * flat * ZIP_REACH;
        b.y = a.y + Math.sin(up) * ZIP_REACH;
        b.z = a.z - Math.cos(yaw) * flat * ZIP_REACH;
        f = ray(a, b, true, true);
        if (f < 1 && f * ZIP_REACH >= 2.5) break;
        f = 1;
      }
      if (f >= 1) return false;
      zipFar = f * ZIP_REACH;
    }
    const f = zipFar / ZIP_REACH;
    anchor.x = a.x + (b.x - a.x) * f;
    anchor.y = a.y + (b.y - a.y) * f;
    anchor.z = a.z + (b.z - a.z) * f;
    // a deck is not a wall to cling to: from above the zip lands on it, from below it lets go
    zipDeck = onDeck;
    zipDown = b.y < a.y;
    // walls run on down under the street, so a low aim can meet one below ground:
    // the zip then goes to the foot of that wall instead
    if (!zipDeck) {
      const floor = world.groundY(anchor.x, anchor.z) + 1;
      if (anchor.y < floor) anchor.y = floor;
    }
    return true;
  }

  function zip() {
    if (!zipTarget()) {
      say("Nothing to zip to");
      return false;
    }
    if (zipDeck && zipDown) anchor.y += 1.2;
    mode = "zip";
    zipTime = 0;
    zipSpeed = clamp(ZIP_SPEED + (zipFar - 60) * 0.25, ZIP_SPEED, ZIP_FAST);
    return true;
  }

  function cap() {
    const s = Math.hypot(vel.x, vel.y, vel.z);
    if (s > TOP_SPEED) {
      // anything faster (a long zip let go) is bled off rather than cut short
      const k = Math.max(TOP_SPEED / s, 0.995);
      vel.x *= k;
      vel.y *= k;
      vel.z *= k;
    }
  }

  // ---- the ways of moving ------------------------------------------------

  function land(g) {
    at.y = g;
    const fx = Math.sin(walker.yaw);
    const fz = -Math.cos(walker.yaw);
    walker.speed = clamp(vel.x * fx + vel.z * fz, -BACK, RUN * 1.4);
    strafe = mouse.on ? clamp(vel.x * -fz + vel.z * fx, -RUN, RUN) : 0;
    vel.x = vel.y = vel.z = 0;
    mode = "ground";
    if (walker.under.kind === "water") recover();
  }

  function startClimb() {
    mode = "climb";
    vel.x = vel.y = vel.z = 0;
    walker.speed = strafe = 0;
    pressing = 0;
    // settle onto the face, square to it
    for (let i = 0; i < 4; i++) cling(1);
  }

  // How far in from the body the wall face is, `off` metres along the wall; NaN if none.
  function face(off) {
    const tx = wall.nz * off;
    const tz = -wall.nx * off;
    a.x = at.x + wall.nx * 1.5 + tx;
    a.z = at.z + wall.nz * 1.5 + tz;
    b.x = at.x - wall.nx * 1.2 + tx;
    b.z = at.z - wall.nz * 1.2 + tz;
    a.y = b.y = at.y + 1.3;
    const f = ray(a, b, false, true);
    return f < 1 ? f * 2.7 - 1.5 : NaN;
  }

  // Finds the wall face in front of the body by ray, whichever building it belongs
  // to, puts the body against it and turns `wall` square to it. False if there is none.
  function cling(blend) {
    const l = face(-0.3);
    const r = face(0.3);
    let d = (l + r) / 2;
    if (d === d) {
      const lean = r - l;
      if (Math.abs(lean) < 1.5) {
        // the face runs from one hit to the other; the normal is square to that
        const nx = wall.nx * 0.6 + wall.nz * lean;
        const nz = wall.nz * 0.6 - wall.nx * lean;
        const n = Math.hypot(nx, nz) || 1;
        wall.nx += (nx / n - wall.nx) * blend;
        wall.nz += (nz / n - wall.nz) * blend;
        const m = Math.hypot(wall.nx, wall.nz) || 1;
        wall.nx /= m;
        wall.nz /= m;
      }
    } else d = l === l ? l : r === r ? r : face(0);
    if (d !== d) return false;
    at.x -= wall.nx * (d - RADIUS);
    at.z -= wall.nz * (d - RADIUS);
    return true;
  }

  function onGround(dt, input) {
    const fx = Math.sin(walker.yaw);
    const fz = -Math.cos(walker.yaw);
    const goal =
      input.brake > 0.1 ? -BACK * input.brake : input.go * (input.stand ? RUN : WALK);
    walker.speed += (goal - walker.speed) * ease(walker.speed > goal ? 0.1 : 0.22, dt);
    // with mouse look A and D step sideways
    const across = mouse.on ? input.steer * (input.stand ? RUN * 0.8 : WALK) : 0;
    strafe += (across - strafe) * ease(0.12, dt);
    const px = at.x;
    const pz = at.z;
    at.x += (fx * walker.speed - fz * strafe) * dt;
    at.z += (fz * walker.speed + fx * strafe) * dt;
    const hit = push(px, pz);
    const facing = hit && !hit.mover && input.go > 0 && hit.nx * fx + hit.nz * fz < -0.55;
    pressing = facing ? pressing + dt : 0;
    if (facing) {
      wall.nx = hit.nx;
      wall.nz = hit.nz;
    }
    posts(at, RADIUS);
    const g = groundAt(at.x, at.z, at.y);
    if (walker.under.kind === "water") {
      at.x = px;
      at.z = pz;
      groundAt(px, pz, at.y);
      walker.speed = strafe = 0;
      return;
    }
    if (pressing > (input.stand ? 0.06 : 0.22)) return startClimb();
    if (g < at.y - 0.7) {
      // walked off an edge
      vel.x = fx * walker.speed - fz * strafe;
      vel.z = fz * walker.speed + fx * strafe;
      vel.y = 0;
      mode = "air";
      coyote = 0.12;
      return;
    }
    at.y = Math.abs(g - at.y) > 0.6 ? g : at.y + (g - at.y) * ease(0.05, dt);
    safe.x = at.x;
    safe.y = at.y;
    safe.z = at.z;
    safe.yaw = walker.yaw;
    safe.set = true;
    if (input.hopNow || input.webNow) {
      vel.x = fx * walker.speed - fz * strafe;
      vel.z = fz * walker.speed + fx * strafe;
      vel.y = input.stand ? HIGH_JUMP : JUMP;
      mode = "air";
      coyote = 0;
      // a web thrown from the street: hop, and it takes the weight
      if (input.webNow) {
        at.y += 0.3;
        attach();
      }
    }
  }

  function inAir(dt, input) {
    const fx = Math.sin(walker.yaw);
    const fz = -Math.cos(walker.yaw);
    if (coyote > 0) {
      coyote -= dt;
      if (input.hopNow) {
        vel.y = input.stand ? HIGH_JUMP : JUMP;
        coyote = 0;
        input.hopNow = false;
      }
    }
    if ((input.hopNow || input.webNow) && attach()) return;
    if (mouse.on && input.steer) {
      const across = vel.x * -fz + vel.z * fx;
      if (input.steer > 0 ? across < RUN * 0.6 : across > -RUN * 0.6) {
        vel.x += -fz * input.steer * AIR_PUSH * dt;
        vel.z += fx * input.steer * AIR_PUSH * dt;
      }
    }
    const along = vel.x * fx + vel.z * fz;
    const push = input.brake > 0.1 ? -input.brake : input.go;
    if (push > 0 ? along < RUN : along > -BACK) {
      vel.x += fx * push * AIR_PUSH * dt;
      vel.z += fz * push * AIR_PUSH * dt;
    }
    vel.y -= G * dt;
    cap();
    const before = at.y;
    const hit = move(dt);
    if (hit && !hitMover && input.go > 0 && wall.nx * fx + wall.nz * fz < -0.4)
      return startClimb();
    if (vel.y <= 0) {
      const g = groundAt(at.x, at.z, before + 0.1);
      if (at.y <= g) land(g);
    }
  }

  function swinging(dt, input) {
    if (!input.hold) return release();
    const hs = Math.hypot(vel.x, vel.z) || 1e-6;
    if (input.go > 0) {
      vel.x += (vel.x / hs) * 5 * dt;
      vel.z += (vel.z / hs) * 5 * dt;
    }
    if (input.steer) {
      // lean sideways: turns the swing with the view
      const rx = Math.cos(walker.yaw);
      const rz = Math.sin(walker.yaw);
      vel.x += rx * input.steer * 6 * dt;
      vel.z += rz * input.steer * 6 * dt;
    }
    vel.y -= G * dt;
    rope += Math.max(ropeWant - rope, -30 * dt);
    const before = at.y;
    if (move(dt) && !hitMover && input.go > 0) {
      // swung into a facade while pressing on: take hold of it
      const fx = Math.sin(walker.yaw);
      const fz = -Math.cos(walker.yaw);
      if (wall.nx * fx + wall.nz * fz < -0.4) return startClimb();
    }
    let dx = at.x - pivot.x;
    let dy = at.y - pivot.y;
    let dz = at.z - pivot.z;
    const d = Math.hypot(dx, dy, dz);
    if (d > rope) {
      dx /= d;
      dy /= d;
      dz /= d;
      at.x = pivot.x + dx * rope;
      at.y = pivot.y + dy * rope;
      at.z = pivot.z + dz * rope;
      const out = vel.x * dx + vel.y * dy + vel.z * dz;
      if (out > 0) {
        vel.x -= out * dx;
        vel.y -= out * dy;
        vel.z -= out * dz;
      }
    }
    cap();
    // let go by itself at the top of the far side of the arc
    const away = (at.x - pivot.x) * vel.x + (at.z - pivot.z) * vel.z > 0;
    if (at.y > pivot.y - 2 || (away && vel.y > 0 && at.y - pivot.y > -0.35 * rope)) return release();
    const g = groundAt(at.x, at.z, Math.max(before, at.y) + 0.1);
    if (at.y <= g) land(g);
  }

  function climbing(dt, input) {
    // face the wall
    const facing = Math.atan2(-wall.nx, wall.nz);
    walker.yaw = wrap(walker.yaw + wrap(facing - walker.yaw) * ease(0.1, dt));
    if (input.hopNow || input.webNow) {
      // off the wall and round to face the street
      vel.x = wall.nx * 7;
      vel.z = wall.nz * 7;
      vel.y = 8.5;
      if (mouse.on) {
        // with mouse look: off the wall the way the eye is turned, if that is away from it
        const lx = Math.sin(view.heading);
        const lz = -Math.cos(view.heading);
        if (lx * wall.nx + lz * wall.nz > 0.25) {
          vel.x = lx * 8 + wall.nx * 2;
          vel.z = lz * 8 + wall.nz * 2;
        }
      } else spin = wrap(facing + Math.PI - walker.yaw);
      mode = "air";
      if (input.webNow) attach();
      return;
    }
    const up = input.brake > 0.1 ? -CLIMB * input.brake : input.go * (input.stand ? CLIMB_FAST : CLIMB);
    const along = input.steer * CLIMB_SIDE;
    at.y += up * dt;
    at.x += wall.nz * along * dt;
    at.z += -wall.nx * along * dt;
    if (cling(0.3)) {
      const g = groundAt(at.x, at.z, at.y + 0.3);
      if (at.y <= g) {
        at.y = g;
        if (up <= 0) mode = "ground";
      }
      return;
    }
    if (up > 0) {
      // over the top: step onto the roof if there is one, else vault the wall
      const x = at.x - wall.nx * 0.7;
      const z = at.z - wall.nz * 0.7;
      // a roof, or the deck of a bridge at the head of a pier
      for (const far of [0.75, 0.45]) {
        const x = at.x - wall.nx * far;
        const z = at.z - wall.nz * far;
        const top = groundAt(x, z, at.y + 2.6);
        if (top > at.y - 0.5) {
          at.x = x;
          at.z = z;
          at.y = top;
          mode = "ground";
          return;
        }
      }
      // no roof found: only vault if there really is open air behind the wall top
      probe(x, z, at.y - 1, at.y + 1.5);
      if (blocked) {
        at.y -= up * dt;
        return;
      }
      vel.x = -wall.nx * 3;
      vel.z = -wall.nz * 3;
      vel.y = 5;
    }
    mode = "air";
  }

  function zipping(dt) {
    zipTime += dt;
    if (zipHeld && !mouse.right) {
      // button let go: the web drops and the body flies on as it was going
      mode = "air";
      return;
    }
    let dx = anchor.x - at.x;
    let dy = anchor.y - EYE * 0.5 - at.y;
    let dz = anchor.z - at.z;
    const d = Math.hypot(dx, dy, dz) || 1e-6;
    const k = ease(0.12, dt);
    vel.x += ((dx / d) * zipSpeed - vel.x) * k;
    vel.y += ((dy / d) * zipSpeed - vel.y) * k;
    vel.z += ((dz / d) * zipSpeed - vel.z) * k;
    const before = at.y;
    const hit = move(dt);
    // never under the street, a roof or a deck that the zip started above
    const g = groundAt(at.x, at.z, Math.max(before, at.y) + 0.1);
    if (at.y < g) {
      at.y = g;
      if (vel.y < 0) vel.y = 0;
    }
    if (hit && !hitMover) {
      walker.yaw = Math.atan2(-wall.nx, wall.nz);
      return startClimb();
    }
    const flat = Math.hypot(dx, dz);
    if (d < 1.4 && zipDeck) {
      mode = "air";
      vel.x *= 0.2;
      vel.z *= 0.2;
      vel.y = 0;
      return;
    }
    if (d < 1.4 && flat > 0.05) {
      // arrived: take hold of the wall the web is on
      wall.nx = -dx / flat;
      wall.nz = -dz / flat;
      at.x = anchor.x + wall.nx * 0.2;
      at.z = anchor.z + wall.nz * 0.2;
      walker.yaw = Math.atan2(-wall.nx, wall.nz);
      return startClimb();
    }
    if (d < 1.4 || zipTime > 9) {
      mode = "air";
      vel.x *= 0.3;
      vel.z *= 0.3;
      vel.y = Math.max(vel.y * 0.3, 2);
    }
  }

  // ---- flying -------------------------------------------------------------

  // The way the eye points, as a unit vector left in `fwd`.
  const fwd = { x: 0, y: 0, z: -1 };
  function facing(pitch) {
    const yaw = aimYaw();
    const flat = Math.cos(pitch);
    fwd.x = Math.sin(yaw) * flat;
    fwd.y = Math.sin(pitch);
    fwd.z = -Math.cos(yaw) * flat;
  }

  // Wingsuit. The suit turns the fall towards where it is pointed, the faster the
  // better, without adding any speed of its own: height is traded for speed in a
  // dive and speed for height in a pull-up, and drag takes a little all the time.
  // Too slow and it stops flying until the fall has built the speed up again.
  function gliding(dt, input) {
    if (input.hopNow || input.webNow) {
      mode = "air";
      if (attach()) return;
      mode = "wing";
    }
    if (!mouse.on) {
      // W noses down, S pulls up
      const push = input.brake > 0.1 ? input.brake : -input.go;
      keyPitch = clamp(keyPitch + push * 0.9 * dt, -1.2, 0.8);
    }
    facing(mouse.on ? aimPitch() : keyPitch);
    vel.y -= G * dt;
    let s = Math.hypot(vel.x, vel.y, vel.z) || 1e-6;
    const grip = clamp((s - 5) / 13, 0, 1) * 3.2 * dt;
    let dx = vel.x / s + (fwd.x - vel.x / s) * grip;
    let dy = vel.y / s + (fwd.y - vel.y / s) * grip;
    let dz = vel.z / s + (fwd.z - vel.z / s) * grip;
    const n = Math.hypot(dx, dy, dz) || 1;
    s -= 0.0038 * s * s * dt;
    vel.x = (dx / n) * s;
    vel.y = (dy / n) * s;
    vel.z = (dz / n) * s;
    const before = at.y;
    const hit = move(dt);
    if (hit && !hitMover) {
      const fx = Math.sin(walker.yaw);
      const fz = -Math.cos(walker.yaw);
      if (wall.nx * fx + wall.nz * fz < -0.4) return startClimb();
    }
    const g = groundAt(at.x, at.z, Math.max(before, at.y) + 0.1);
    if (at.y <= g) land(g);
  }

  function wing() {
    if (mode === "wing") {
      mode = "air";
      say("Wingsuit closed", 1.5);
    } else if (mode === "air" || mode === "swing" || mode === "zip") {
      mode = "wing";
      keyPitch = clamp(Math.atan2(vel.y, Math.hypot(vel.x, vel.z) || 1), -0.6, 0.2);
      say(
        mouse.on
          ? "Wingsuit \u00b7 look where to fly \u00b7 dive for speed, pull up to climb \u00b7 G closes"
          : "Wingsuit \u00b7 A D turn \u00b7 W dive, S pull up \u00b7 G closes",
        4,
      );
    } else say("Jump or fall first, then G opens the wingsuit", 2.5);
  }

  // Flying broom. No weight: it goes where the eye points while W is held, hangs
  // in the air when nothing is, and Space and C lift and lower it.
  const BROOM = 22;
  const BROOM_FAST = 48;
  function riding(dt, input) {
    facing(mouse.on ? aimPitch() : (look()?.pitch ?? 0));
    const rx = -fwd.z;
    const rz = fwd.x;
    const flat = Math.hypot(rx, rz) || 1;
    const go = input.brake > 0.1 ? -6 * input.brake : input.go * (input.stand ? BROOM_FAST : BROOM);
    const side = mouse.on ? input.steer * 9 : 0;
    const lift = (input.hop ? 9 : 0) - (input.skid ? 9 : 0);
    const k = ease(go || side || lift ? 0.55 : 0.8, dt);
    vel.x += (fwd.x * go + (rx / flat) * side - vel.x) * k;
    vel.y += (fwd.y * go + lift - vel.y) * k;
    vel.z += (fwd.z * go + (rz / flat) * side - vel.z) * k;
    const before = at.y;
    move(dt);
    // skims the street, a roof or a deck rather than landing
    const g = groundAt(at.x, at.z, Math.max(before, at.y) + 0.1) + 0.35;
    if (at.y < g) {
      at.y = g;
      if (vel.y < 0) vel.y = 0;
    }
  }

  function broom() {
    if (mode === "broom") {
      mode = "air";
      say("Off the broom", 1.5);
      return;
    }
    if (mode === "ground") at.y += 0.4;
    else if (mode === "climb") {
      at.x += wall.nx * 0.6;
      at.z += wall.nz * 0.6;
    }
    if (mode !== "air" && mode !== "wing") vel.x = vel.y = vel.z = 0;
    walker.speed = strafe = 0;
    mode = "broom";
    say(
      mouse.on
        ? "Broom \u00b7 W flies where you look \u00b7 Shift faster \u00b7 Space up, C down \u00b7 N gets off"
        : "Broom \u00b7 W forward, A D turn \u00b7 Shift faster \u00b7 Space up, C down \u00b7 N gets off",
      4,
    );
  }

  function recover() {
    if (!safe.set) return;
    at.set(safe.x, safe.y, safe.z);
    walker.yaw = safe.yaw;
    reset();
  }

  function reset() {
    mode = "ground";
    vel.x = vel.y = vel.z = 0;
    walker.speed = walker.turning = strafe = 0;
    pressing = spin = coyote = 0;
    hopWas = zipWas = true; // a key held through the switch does not fire
    view.heading = walker.yaw;
    last.x = at.x;
    last.y = at.y;
    last.z = at.z;
    walker.keep();
  }

  function step(dt, input) {
    // never hand the world a position that is not a number: its ray casts would not return
    if (!Number.isFinite(at.x + at.y + at.z + vel.x + vel.y + vel.z + walker.yaw)) {
      if (!safe.set) return;
      at.set(safe.x, safe.y, safe.z);
      walker.yaw = safe.yaw;
      last.x = NaN;
    }
    if (!(Math.hypot(at.x - last.x, at.y - last.y, at.z - last.z) < 3)) reset();
    input.hopNow = input.hop && !hopWas;
    hopWas = input.hop;
    const zipNow = (input.lift && !zipWas) || mouse.zip;
    // a zip thrown with the right button lasts as long as the button is held
    if (zipNow && mode !== "zip") zipHeld = mouse.zip;
    zipWas = input.lift;
    mouse.zip = false;
    input.webNow = mouse.left && !webWas;
    webWas = mouse.left;
    input.hold = input.hop || mouse.left;

    if (mouse.on) {
      // the mouse turns the body; on a wall the body faces the wall and only the eye turns
      walker.turning = spin = 0;
      if (mode !== "climb") walker.yaw = view.heading;
    } else if (mode !== "climb") {
      walker.turning += (input.steer * TURN - walker.turning) * ease(0.07, dt);
      let turn = walker.turning * dt;
      if (spin) {
        const s = clamp(spin, -9 * dt, 9 * dt);
        spin = Math.abs(spin - s) < 1e-3 ? 0 : spin - s;
        turn += s;
      }
      walker.yaw = wrap(walker.yaw + turn);
    }
    if (zipNow && mode !== "zip" && mode !== "broom") zip();
    const heading = mouse.on ? view.heading : walker.yaw;
    bank += (clamp(wrap(heading - headingWas) / dt, -3, 3) - bank) * ease(0.2, dt);
    headingWas = heading;

    if (mode === "ground") onGround(dt, input);
    else if (mode === "air") inAir(dt, input);
    else if (mode === "swing") swinging(dt, input);
    else if (mode === "climb") climbing(dt, input);
    else if (mode === "wing") gliding(dt, input);
    else if (mode === "broom") riding(dt, input);
    else zipping(dt);

    if (mode !== "ground") walker.speed = 0;
    last.x = at.x;
    last.y = at.y;
    last.z = at.z;

    // what the camera should add
    view.air = mode !== "ground";
    const flying = mode === "wing" || mode === "broom";
    const hs = flying ? Math.hypot(vel.x, vel.y, vel.z) : Math.hypot(vel.x, vel.z);
    want.fov = mode === "ground" ? Math.max(0, walker.speed - WALK) * 0.8 : Math.min(20, hs * 0.55);
    want.pitch = mouse.on
      ? 0
      : mode === "climb"
        ? 0.95
        : mode === "ground" || mode === "broom"
          ? 0
          : mode === "wing"
            ? keyPitch + 0.09
            : clamp(vel.y / 45, -0.3, 0.3);
    if (!mouse.on) view.heading = walker.yaw;
    // on a wall the eye leans out from it and looks up the facade
    want.x = mode === "climb" ? wall.nx * 1.1 : 0;
    want.z = mode === "climb" ? wall.nz * 1.1 : 0;
    if (mode === "swing") {
      const rx = Math.cos(walker.yaw);
      const rz = Math.sin(walker.yaw);
      const sideways = (anchor.x - at.x) * rx + (anchor.z - at.z) * rz;
      want.roll = clamp(Math.atan2(sideways, Math.max(4, anchor.y - at.y)) * 0.3, -0.22, 0.22);
    } else if (flying) want.roll = clamp(-bank * 0.22, -0.5, 0.5); // lean into the turn
    else want.roll = 0;
  }

  // ---- what is seen ------------------------------------------------------

  const hand = new Vector3();
  const position = new Attribute(new Float32Array(12), 3);
  const geometry = new Geometry();
  geometry.setAttribute("position", position);
  geometry.setIndex(new Attribute(new Uint16Array([0, 1, 2, 2, 1, 3]), 1));
  const line = new Mesh(geometry, new Material({ color: 0xf2f2ee, side: 2, fog: false }));
  line.name = "swing.web";
  line.frustumCulled = false;
  line.visible = false;
  line.renderOrder = 4;
  ctx.scene.add(line);

  // the handle of the broom, seen below the eye and running on ahead
  const stickPosition = new Attribute(new Float32Array(12), 3);
  const stickGeometry = new Geometry();
  stickGeometry.setAttribute("position", stickPosition);
  stickGeometry.setIndex(new Attribute(new Uint16Array([0, 1, 2, 2, 1, 3]), 1));
  const stick = new Mesh(stickGeometry, new Material({ color: 0x2e1c10, side: 2, fog: false }));
  stick.name = "swing.broom";
  stick.frustumCulled = false;
  stick.visible = false;
  stick.renderOrder = 4;
  ctx.scene.add(stick);
  const tip = new Vector3();
  function drawStick(cam) {
    stick.visible = mode === "broom";
    if (!stick.visible) return;
    hand.set(0, -0.62, -0.25).applyQuaternion(cam.turn).add(cam.at);
    tip.set(0, -0.5, -1.7).applyQuaternion(cam.turn).add(cam.at);
    // a flat strip, lying across the line of sight
    ahead.set(1, 0, 0).applyQuaternion(cam.turn);
    const p = stickPosition.array;
    const near = 0.035;
    const far = 0.028;
    p[0] = hand.x - ahead.x * near;
    p[1] = hand.y - ahead.y * near;
    p[2] = hand.z - ahead.z * near;
    p[3] = hand.x + ahead.x * near;
    p[4] = hand.y + ahead.y * near;
    p[5] = hand.z + ahead.z * near;
    p[6] = tip.x - ahead.x * far;
    p[7] = tip.y - ahead.y * far;
    p[8] = tip.z - ahead.z * far;
    p[9] = tip.x + ahead.x * far;
    p[10] = tip.y + ahead.y * far;
    p[11] = tip.z + ahead.z * far;
    stickPosition.needsUpdate = true;
  }

  function frame(dt, cam) {
    const k = ease(0.14, dt);
    view.pitch += (want.pitch - view.pitch) * k;
    view.roll += (want.roll - view.roll) * k;
    view.fov += (want.fov - view.fov) * k;
    view.x += (want.x - view.x) * k;
    view.z += (want.z - view.z) * k;
    if (noteTime > 0 && (noteTime -= dt) <= 0) showNote("");
    if (cross) {
      cross.classList.toggle("on", mouse.on);
      // lit when there is a building under it to throw a web at
      if (mouse.on) cross.classList.toggle("hit", sight(ZIP_REACH) < 1);
    }
    preview(dt, cam);
    drawStick(cam);
    const drawn = mode === "swing" || mode === "zip";
    line.visible = drawn;
    if (!drawn) return;
    // from the right hand, a little below and ahead of the eye
    hand.set(0.3 * -side, -0.42, -0.5).applyQuaternion(cam.turn).add(cam.at);
    const dx = anchor.x - hand.x;
    const dy = anchor.y - hand.y;
    const dz = anchor.z - hand.z;
    // across the web and across the line of sight, so the ribbon faces the eye
    const ex = hand.x - cam.at.x;
    const ey = hand.y - cam.at.y;
    const ez = hand.z - cam.at.z;
    let sx = dy * ez - dz * ey;
    let sy = dz * ex - dx * ez;
    let sz = dx * ey - dy * ex;
    const s = Math.hypot(sx, sy, sz) || 1;
    sx /= s;
    sy /= s;
    sz /= s;
    const near = 0.0028;
    const far = 0.004 + Math.hypot(dx, dy, dz) * 0.002;
    const p = position.array;
    p[0] = hand.x - sx * near;
    p[1] = hand.y - sy * near;
    p[2] = hand.z - sz * near;
    p[3] = hand.x + sx * near;
    p[4] = hand.y + sy * near;
    p[5] = hand.z + sz * near;
    p[6] = anchor.x - sx * far;
    p[7] = anchor.y - sy * far;
    p[8] = anchor.z - sz * far;
    p[9] = anchor.x + sx * far;
    p[10] = anchor.y + sy * far;
    p[11] = anchor.z + sz * far;
    position.needsUpdate = true;
  }

  // ---- web targeting --------------------------------------------------------

  // Works out, a few times a second, what a web and a zip thrown now would hit, and
  // every frame puts a marker over each on the screen. Nothing is shown for a button
  // that has nothing in reach, or while a web is already out.
  const spot = new Vector3();
  const ahead = new Vector3();
  let webMark = null;
  let zipMark = null;
  function preview(dt, cam) {
    const show = targeting && active && mode !== "swing" && mode !== "zip" && mode !== "broom";
    if (!show) {
      webAim.on = zipAim.on = false;
      aimAge = 1;
    } else if ((aimAge += dt) > 0.1) {
      aimAge = 0;
      const ax = anchor.x;
      const ay = anchor.y;
      const az = anchor.z;
      const deck = zipDeck;
      const down = zipDown;
      const far = zipFar;
      // the same choice attach() makes; from the street a web first needs room to hang
      webAim.on = (mouse.on && aimAnchor()) || findAnchor(aimYaw());
      if (webAim.on) {
        world.footing(at.x, at.z, at.y, deckUnder);
        if (Math.min(Math.hypot(anchor.x - at.x, anchor.y - at.y, anchor.z - at.z), anchor.y - deckUnder.y - 3) < 5)
          webAim.on = false;
        webAim.x = anchor.x;
        webAim.y = anchor.y;
        webAim.z = anchor.z;
      }
      zipAim.on = zipTarget();
      if (zipAim.on) {
        zipAim.x = anchor.x;
        zipAim.y = anchor.y;
        zipAim.z = anchor.z;
        zipAim.far = zipFar;
      }
      anchor.x = ax;
      anchor.y = ay;
      anchor.z = az;
      zipDeck = deck;
      zipDown = down;
      zipFar = far;
    }
    build();
    place(webMark, webAim, cam, "", true);
    place(zipMark, zipAim, cam, zipAim.on ? Math.round(zipAim.far) + " m" : "");
  }
  const deckUnder = { y: 0 };

  // Puts a marker over its target. With `arrow`, a target that is out of view gets an
  // arrow at the edge of the screen instead, pointing the way to turn to see it.
  let unturn = null;
  function place(mark, aim, cam, text, arrow) {
    if (!mark) return;
    let on = aim.on;
    let away = false;
    if (on) {
      ahead.set(0, 0, -1).applyQuaternion(cam.turn);
      spot.set(aim.x - cam.at.x, aim.y - cam.at.y, aim.z - cam.at.z);
      away = spot.dot(ahead) <= 0.5;
      if (!away) {
        spot.set(aim.x, aim.y, aim.z).project(ctx.camera);
        away = Math.abs(spot.x) > 0.96 || Math.abs(spot.y) > 0.94;
      }
      if (away && !arrow) on = false;
    }
    mark.classList.toggle("on", on);
    mark.classList.toggle("away", on && away);
    if (!on) return;
    const box = canvas.getBoundingClientRect();
    let x;
    let y;
    if (away) {
      // the target as the eye sees it: x to the right, y up, -z ahead
      unturn = (unturn ?? cam.turn.clone()).copy(cam.turn).invert();
      spot.set(aim.x - cam.at.x, aim.y - cam.at.y, aim.z - cam.at.z).applyQuaternion(unturn);
      const n = Math.hypot(spot.x, spot.y) || 1;
      const dx = spot.x / n;
      const dy = -spot.y / n;
      // out from the middle of the screen that way, to just inside its edge
      const reach = Math.min(
        (box.width / 2 - 46) / Math.max(Math.abs(dx), 1e-6),
        (box.height / 2 - 46) / Math.max(Math.abs(dy), 1e-6),
      );
      x = box.left + box.width / 2 + dx * reach;
      y = box.top + box.height / 2 + dy * reach;
      mark.children[1].style.transform = `rotate(${Math.atan2(dx, -dy)}rad)`;
    } else {
      x = box.left + ((spot.x + 1) / 2) * box.width;
      y = box.top + ((1 - spot.y) / 2) * box.height;
    }
    mark.style.transform = `translate(${x}px, ${y}px)`;
    if (mark.lastChild.textContent !== text) mark.lastChild.textContent = text;
  }

  function targets(on = !targeting) {
    targeting = on;
    try {
      localStorage.setItem("swing.targets", on ? "on" : "off");
    } catch {}
    say(on ? "Web targeting on \u00b7 T turns it off" : "Web targeting off \u00b7 T turns it on", 2.5);
  }

  // ---- words on the screen ----------------------------------------------

  const KEYS = [
    ["W  S", "walk forward, back \u00b7 on a wall: climb up, down"],
    ["A  D", "turn (with mouse look: step sideways) \u00b7 on a wall: move sideways"],
    ["Shift", "run \u00b7 climb faster \u00b7 with Space, a high jump"],
    ["Space", "jump \u00b7 in the air: hold to swing from a web, let go to fly on"],
    ["", "on a wall: jump off"],
    ["X", "web-zip to the wall ahead"],
    ["W into a wall", "climb it \u00b7 keep going over the top onto the roof"],
    ["Click the view", "mouse look: the mouse turns and aims \u00b7 Esc frees the mouse"],
    ["Left button", "throw a web at the crosshair \u00b7 hold to swing, let go to fly on"],
    ["Right button", "hold to web-zip to the point under the crosshair \u00b7 let go to fly on"],
    ["Drag", "without mouse look: look around"],
    ["F", "call the bike and ride \u00b7 while riding: get off anywhere"],
    ["R", "back to the last firm ground"],
    ["G", "in the air: wingsuit \u00b7 look (or A D, W S) to steer, dive for speed"],
    ["N", "flying broom \u00b7 W flies where you look, Shift faster, Space up, C down"],
    ["T", "web targeting on or off: marks what the left and right buttons would hit"],
    ["K", "show or hide these keys"],
  ];
  let panel = null;
  let toast = null;
  let cross = null;
  let shown = false;
  let hideAt = 0;

  function build() {
    if (panel || typeof document === "undefined") return;
    const css = document.createElement("style");
    css.textContent = `
#swing-keys, #swing-note { position: fixed; z-index: 9; pointer-events: none; color: #f2efe8;
  background: #0d0f12c8; font: 500 15px/1.45 Figtree, system-ui, sans-serif; border-radius: 14px;
  transition: opacity .35s linear; opacity: 0; }
#swing-keys { left: 50%; top: 50%; transform: translate(-50%, -50%); padding: 18px 26px 20px;
  width: max-content; max-width: min(40em, 92vw); box-sizing: border-box; }
#swing-keys h2 { margin: 0 0 10px; font: 700 20px/1.2 Figtree, system-ui, sans-serif; }
#swing-keys dl { display: grid; grid-template-columns: max-content 1fr; gap: 5px 16px; margin: 0; }
#swing-keys dt { font-weight: 700; color: #ffd27a; white-space: nowrap; }
#swing-keys dd { margin: 0; }
#swing-keys p { margin: 12px 0 0; color: #ffffffb8; font-size: 13px; }
#swing-note { left: 50%; top: 12vh; transform: translateX(-50%); padding: 8px 16px; white-space: nowrap; }
#swing-keys.on, #swing-note.on { opacity: 1; }
#swing-cross { position: fixed; z-index: 8; left: 50%; top: 50%; width: 6px; height: 6px;
  margin: -5px 0 0 -5px; border: 2px solid #ffffffb0; border-radius: 50%; pointer-events: none;
  box-shadow: 0 0 0 1px #0006; display: none; }
#swing-cross.on { display: block; }
#swing-cross.hit { border-color: #ffd27a; background: #ffd27a; }
.swing-mark { position: fixed; z-index: 8; left: 0; top: 0; pointer-events: none; display: none;
  font: 700 11px/1 Figtree, system-ui, sans-serif; color: #fff; text-shadow: 0 0 3px #000, 0 0 2px #000; }
.swing-mark.on { display: block; }
.swing-mark i { position: absolute; box-sizing: border-box; box-shadow: 0 0 0 1px #0007, inset 0 0 0 1px #0007; }
.swing-mark span { position: absolute; left: 14px; top: -5px; white-space: nowrap; }
.swing-mark em { position: absolute; display: none; left: -9px; top: -22px; width: 0; height: 0;
  border-left: 9px solid transparent; border-right: 9px solid transparent; border-bottom: 18px solid #fff;
  transform-origin: 9px 22px; filter: drop-shadow(0 0 2px #000); }
.swing-mark.away em { display: block; }
.swing-mark.away i { display: none; }
.swing-mark.away b { left: -4px !important; top: -5px !important; }
#swing-web i { width: 16px; height: 16px; left: -8px; top: -8px; border: 2px solid #fff; transform: rotate(45deg); }
#swing-zip i { width: 22px; height: 22px; left: -11px; top: -11px; border: 2px solid #ffd27a; border-radius: 50%; }
#swing-zip { color: #ffd27a; }
#swing-zip span { left: 16px; }`;
    document.head.append(css);
    panel = document.createElement("div");
    panel.id = "swing-keys";
    const h = document.createElement("h2");
    h.textContent = "On foot: run, climb and swing";
    const dl = document.createElement("dl");
    for (const [key, what] of KEYS) {
      const dt = document.createElement("dt");
      const dd = document.createElement("dd");
      dt.textContent = key;
      dd.textContent = what;
      dl.append(dt, dd);
    }
    const p = document.createElement("p");
    p.textContent = "Press K to hide. Any movement key also clears this after a moment.";
    panel.append(h, dl, p);
    toast = document.createElement("div");
    toast.id = "swing-note";
    cross = document.createElement("div");
    cross.id = "swing-cross";
    const mark = (id, tag) => {
      const m = document.createElement("div");
      m.id = id;
      m.className = "swing-mark";
      m.append(
        document.createElement("i"),
        document.createElement("em"),
        document.createElement("b"),
        document.createElement("span"),
      );
      m.children[2].textContent = tag;
      m.children[2].style.cssText = "position:absolute;left:-4px;top:-26px";
      return m;
    };
    webMark = mark("swing-web", "L");
    zipMark = mark("swing-zip", "R");
    document.body.append(panel, toast, cross, webMark, zipMark);
  }

  function showNote(text) {
    build();
    note = text;
    if (!toast) return;
    toast.textContent = text;
    toast.classList.toggle("on", text !== "");
  }

  function say(text, time = 1.6) {
    showNote(text);
    noteTime = time;
  }

  function help(on = !shown, time = 0) {
    build();
    shown = on;
    hideAt = on && time ? performance.now() + time * 1000 : 0;
    panel?.classList.toggle("on", on);
  }

  // Called when the rider comes to be on foot, however that happened.
  function entered() {
    reset();
    active = true;
    // the key panel is only shown when asked for with K
    say("On foot \u00b7 click for mouse look \u00b7 K shows the keys", 3);
  }

  function tick(input) {
    if (!shown || !hideAt) return;
    const moving = input.go > 0 || input.brake > 0.1 || input.hop || input.lift || mouse.on;
    if (moving && hideAt - performance.now() > 4000) hideAt = performance.now() + 4000;
    if (performance.now() > hideAt) help(false);
  }

  // ---- the mouse ---------------------------------------------------------

  const canvas = ctx.renderer?.domElement;
  if (canvas && typeof document !== "undefined") {
    let downX = 0;
    let downY = 0;
    canvas.addEventListener("pointerdown", (e) => {
      downX = e.clientX;
      downY = e.clientY;
    });
    // a click that was not a drag captures the mouse
    canvas.addEventListener("click", (e) => {
      if (!active || mouse.on || e.button !== 0) return;
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 4) return;
      try {
        const asked = canvas.requestPointerLock();
        asked?.catch?.(() => {});
      } catch {}
    });
    document.addEventListener("pointerlockchange", () => {
      const on = document.pointerLockElement === canvas && active;
      if (on === mouse.on) return;
      const l = look();
      if (on) {
        // carry on looking the way the view already points
        view.heading = wrap(walker.yaw + (l?.yaw ?? 0));
        mouse.pitch = clamp(-0.09 + (l?.pitch ?? 0) + view.pitch, -PITCH_MAX, PITCH_MAX);
        l?.reset();
        view.pitch = want.pitch = 0;
        say("Mouse look \u00b7 hold left: web \u00b7 hold right: zip \u00b7 Esc frees the mouse", 4);
      } else if (mode !== "climb") walker.yaw = view.heading;
      mouse.on = view.mouse = on;
      mouse.left = mouse.right = mouse.zip = false;
      strafe = 0;
      view.aim = on ? mouse.pitch + 0.09 : 0;
    });
    document.addEventListener("mousemove", (e) => {
      if (!mouse.on) return;
      view.heading = wrap(view.heading + (e.movementX || 0) * MOUSE);
      mouse.pitch = clamp(mouse.pitch - (e.movementY || 0) * MOUSE, -PITCH_MAX, PITCH_MAX);
      view.aim = mouse.pitch + 0.09; // the camera has a small downward tilt of its own
    });
    document.addEventListener("mousedown", (e) => {
      if (!mouse.on) return;
      if (e.button === 0) mouse.left = true;
      else if (e.button === 2) mouse.zip = mouse.right = true;
      e.preventDefault();
    });
    document.addEventListener("mouseup", (e) => {
      if (e.button === 0) mouse.left = false;
      else if (e.button === 2) mouse.right = false;
    });
    document.addEventListener("contextmenu", (e) => {
      if (mouse.on) e.preventDefault();
    });
    window.addEventListener("blur", () => {
      mouse.left = mouse.right = false;
    });
  }

  function rest() {
    active = false;
    if (mouse.on) document.exitPointerLock?.();
    cross?.classList.remove("on", "hit");
    webMark?.classList.remove("on", "away");
    zipMark?.classList.remove("on");
    line.visible = stick.visible = false;
    if (shown) help(false);
    if (note) showNote("");
    view.air = false;
    want.pitch = want.roll = want.fov = view.pitch = view.roll = view.fov = 0;
    want.x = want.z = view.x = view.z = 0;
  }

  return {
    step(dt, input) {
      step(dt, input);
      tick(input);
    },
    frame,
    view,
    help,
    targets,
    say,
    entered,
    recover,
    rest,
    wing,
    broom,
    // put on the broom at a point in the air, facing `yaw` (used by games.js)
    fly(x, y, z, yaw) {
      at.set(x, y, z);
      walker.yaw = yaw;
      reset();
      mouse.pitch = 0;
      mode = "broom";
    },
    // the way the eye points, as of the last tick in the air
    get forward() {
      return fwd;
    },
    get speed() {
      return mode === "ground"
        ? Math.hypot(walker.speed, strafe)
        : mode === "climb"
          ? 0
          : Math.hypot(vel.x, vel.y, vel.z);
    },
    get mode() {
      return mode;
    },
    get velocity() {
      return vel;
    },
    get anchor() {
      return anchor;
    },
    get mouse() {
      return mouse;
    },
    probe(x, z, y) {
      probe(x, z, y, y);
      return { roof: roofY, blocked };
    },
    ray,
  };
}
