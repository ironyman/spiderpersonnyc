// Broom courier: a delivery minigame added to the expanded build. Not part of
// the original game.
//
// On shift, a phone in the corner of the screen offers jobs from a made-up
// delivery app. Y takes one and U turns it down. A taken job is a
// pick-up and then a drop-off, each a column of light over a street corner (or
// a roof), against the clock. Every kind of load has its own way to go wrong:
//   hot      the tip cools with the food
//   urgent   late is failed
//   fragile  hard starts, stops and turns spill it
//   low      must be flown near the ground
//   slow     must not be flown fast (and is fragile too)
// What is left of the load when it arrives sets the tip and the stars.
//
// Corners are the city's bike docks: they are known for the whole island before
// any of it is loaded, and each stands on a street.

const KINDS = [
  {
    id: "pizza",
    icon: "\u{1F355}",
    rule: "hot",
    pace: 15,
    pay: 1,
    tip: 7,
    loads: ["Two large pies, extra basil", "One square pie, well done", "Six garlic knots and a white pie"],
    shops: ["Nonna Rosa's Slice", "Brick Oven Benny", "Half Moon Pizza"],
    note: "Keep it hot: the tip cools with the pie.",
  },
  {
    id: "medicine",
    icon: "\u{1F48A}",
    rule: "urgent",
    pace: 21,
    pay: 2.2,
    tip: 4,
    loads: ["Insulin, needed now", "An inhaler for a boy who has lost his", "Antibiotics for the night ward"],
    shops: ["Corner Apothecary", "Greenleaf Pharmacy", "The Night Chemist"],
    people: ["St. Agnes Clinic", "the school nurse", "Dr. Amari"],
    note: "Urgent. Late is no use to anyone.",
  },
  {
    id: "ramen",
    icon: "\u{1F35C}",
    rule: "fragile",
    pace: 13,
    pay: 1.2,
    tip: 8,
    loads: ["Three bowls of ramen, lids are loose", "Hot and sour soup for four", "One very full pho"],
    shops: ["Slurp House", "Ten Bowls", "Mott Street Noodle"],
    note: "It spills. Easy on the starts, the stops and the turns.",
  },
  {
    id: "coffee",
    icon: "\u2615",
    rule: "fragile",
    pace: 13,
    pay: 1,
    tip: 6,
    loads: ["Twelve coffees for the night shift", "Four flat whites, no lids left", "A gallon of cold brew, open top"],
    shops: ["Second Cup Wind", "Bodega Bean", "The Daily Drip"],
    note: "No lids. Fly it like you mean to drink it.",
  },
  {
    id: "cake",
    icon: "\u{1F382}",
    rule: "slow",
    pace: 6.5,
    pay: 2.4,
    tip: 14,
    loads: ["A three-tier wedding cake", "A birthday cake shaped like a subway car", "A croquembouche, already leaning"],
    shops: ["Tall Order Bakery", "Sugar & Steel", "Crumb Works"],
    note: "Under 20 mph and no sudden moves, or it arrives as a trifle.",
  },
  {
    id: "cat",
    icon: "\u{1F408}",
    rule: "low",
    pace: 13,
    pay: 1.6,
    tip: 9,
    loads: ["Biscuit the cat, going home from the vet", "Mr. Whiskers, who has had a day", "A kitten in a hatbox"],
    shops: ["Paws & Claws Vet", "The Cat Doctor", "Whisker Clinic"],
    note: "Afraid of heights. Stay within 25 m of the street.",
  },
  {
    id: "icecream",
    icon: "\u{1F366}",
    rule: "hot",
    pace: 18,
    pay: 1.3,
    tip: 8,
    loads: ["An ice cream cake for a birthday", "Nine cones, already dripping", "A pint of pistachio for a bad breakup"],
    shops: ["Cold Comfort", "Scoop Dreams", "The Frozen Stoop"],
    note: "Melting from the moment you take it.",
  },
  {
    id: "flowers",
    icon: "\u{1F490}",
    rule: "hot",
    pace: 12,
    pay: 1.2,
    tip: 12,
    loads: ["Anniversary roses. He forgot again", "Sunflowers, with an apology", "A bouquet for opening night"],
    shops: ["Stem & Stoop", "Petal Pushers", "The Flower District"],
    note: "No hurry, but they are wilting, and so is the marriage.",
  },
  {
    id: "papers",
    icon: "\u{1F4C4}",
    rule: "urgent",
    pace: 19,
    pay: 2,
    tip: 5,
    loads: ["A contract to be signed by five", "A passport, flight boards in an hour", "The only copy of the script"],
    shops: ["Notary on the corner", "Fast Copy & Print", "the stage door"],
    people: ["a lawyer, pacing", "a traveller at the kerb", "the director"],
    note: "Deadline. A minute late is the same as never.",
  },
  {
    id: "lunch",
    icon: "\u{1F96A}",
    rule: "hot",
    roof: true,
    pace: 13,
    pay: 1.5,
    tip: 9,
    loads: ["Lunch for the window cleaners", "Sandwiches for the roofers", "Bagels for a rooftop film crew"],
    shops: ["Stacked Deli", "Hero's Heroes", "Everything Bagel Co."],
    people: ["the crew on the roof", "the foreman, up top", "the gaffer on the roof"],
    note: "They are on the roof. Bring it up to them.",
  },
];
const PEOPLE = ["Maya", "Mr. Okafor", "Dev", "Mrs. Liu", "Tomasz", "Imani", "Sal", "Priya", "Old Joe", "Carmen", "Yusuf", "Bea"];

const RULES = [
  "Go on shift and your phone starts offering jobs. Y takes a job, U turns it down.",
  "Fly to the amber light to pick up, then to the green light to deliver. Come in close, low and slow and it is handed over.",
  "Every load has a catch, shown on the phone: food cools, soup spills on hard starts and turns, the cat hates heights, the cake cannot be hurried, and medicine cannot be late.",
  "Pay is by distance. The tip and the stars depend on the state the load arrives in.",
];

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const pick = (a) => a[(Math.random() * a.length) | 0];
const money = (n) => "$" + n.toFixed(2);
const far = (m) => (m >= 1000 ? (m / 1000).toFixed(1) + " km" : Math.round(m / 10) * 10 + " m");

export function createCourier({ ctx, swing, walker, mark, Mesh, Geometry, Attribute, Material }) {
  const { world } = ctx;
  const at = walker.at;

  let shift = false;
  let state = "idle"; // idle | offer | pickup | drop | done
  let wait = 0; // until the next offer, or until an offer or a result goes away
  let job = null;
  let lastKind = "";
  let dwell = 0;
  let earned = 0;
  let trips = 0; // jobs taken and ended one way or another
  let made = 0; // of those, delivered
  let stars = 0;
  let result = null;
  let total = 0;
  try {
    total = Number(localStorage.getItem("games.courier")) || 0;
  } catch {}

  // ---- the phone ---------------------------------------------------------

  let phone = null;
  let screen = null;
  let dirty = true;
  function build() {
    if (phone || typeof document === "undefined") return;
    const css = document.createElement("style");
    css.textContent = `
#courier-phone { position: fixed; z-index: 9; left: calc(100vw - 254px); top: calc(100vh - 96px); width: 232px; box-sizing: border-box;
  padding: 9px 8px 12px; border-radius: 28px; background: #101216; box-shadow: 0 0 0 2px #2c3038, 0 10px 30px #0008;
  color: #f2efe8; font: 500 13px/1.35 Figtree, system-ui, sans-serif; pointer-events: none;
  transform: translateY(40%) rotate(4deg); transition: transform .45s cubic-bezier(.2, .9, .3, 1); }
#courier-phone.on { transform: translateY(-100%); }
#courier-phone.ring { animation: courier-ring .5s 3; }
@keyframes courier-ring { 25% { transform: translateY(-100%) rotate(-2.5deg); } 75% { transform: translateY(-100%) rotate(2.5deg); } }
#courier-phone .cp-bar { display: flex; justify-content: space-between; padding: 0 14px 5px; font-size: 11px; color: #ffffff90; }
#courier-phone .cp-bar i { width: 52px; height: 13px; border-radius: 8px; background: #000; }
#courier-phone .cp-glass { border-radius: 20px; background: #1b1f26; overflow: hidden; }
#courier-phone header { display: flex; justify-content: space-between; align-items: baseline; padding: 8px 12px;
  background: #7a3ff2; font-weight: 800; font-size: 15px; letter-spacing: -.01em; }
#courier-phone header small { font-weight: 500; font-size: 11px; opacity: .8; margin-left: 4px; }
#courier-phone header b { font-variant-numeric: tabular-nums; }
#courier-phone section { padding: 10px 12px 12px; min-height: 96px; }
#courier-phone h4 { margin: 0 0 4px; font-size: 14px; font-weight: 700; }
#courier-phone p { margin: 3px 0; color: #ffffffc0; }
#courier-phone .cp-big { font-size: 30px; line-height: 1; float: right; margin: 0 0 4px 8px; }
#courier-phone .cp-note { color: #ffd27a; font-size: 12px; }
#courier-phone .cp-row { display: flex; justify-content: space-between; margin-top: 6px; font-weight: 700;
  font-variant-numeric: tabular-nums; }
#courier-phone .cp-late { color: #ff8d80; }
#courier-phone .cp-meter { height: 7px; margin-top: 7px; border-radius: 4px; background: #ffffff22; overflow: hidden; }
#courier-phone .cp-meter i { display: block; height: 100%; width: 100%; background: #62d58a; transition: width .15s linear; }
#courier-phone .cp-keys { display: flex; gap: 6px; margin-top: 9px; }
#courier-phone .cp-keys span { flex: 1; text-align: center; padding: 5px 0; border-radius: 9px; font-weight: 700; font-size: 12px; }
#courier-phone .cp-keys .cp-yes { background: #62d58a; color: #0c1a11; }
#courier-phone .cp-keys .cp-no { background: #ffffff1c; }
#courier-phone .cp-stars { color: #ffd27a; font-size: 17px; letter-spacing: 2px; }
#courier-phone .cp-dim { color: #ffffff80; font-size: 12px; }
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
#courier-mark { color: #ffd27a; } #courier-mark.drop { color: #62d58a; }`;
    document.head.append(css);
    phone = document.createElement("div");
    phone.id = "courier-phone";
    phone.innerHTML = `<div class="cp-bar"><span class="cp-clock"></span><i></i><span>5G \u25AE\u25AE\u25AE</span></div><div class="cp-glass"><header><span>Sweep<small>courier</small></span><b></b></header><section></section></div>`;
    screen = phone.querySelector("section");
    target = document.createElement("div");
    target.id = "courier-mark";
    target.className = "games-mark";
    target.append(document.createElement("i"), document.createElement("em"), document.createElement("span"));
    document.body.append(phone, target);
  }
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  function draw() {
    if (!screen) return;
    dirty = false;
    phone.querySelector("header b").textContent = money(earned);
    const j = job;
    let h = "";
    if (state === "idle")
      h = `<h4>Looking for jobs\u2026</h4><p>${made} delivered this shift${trips ? `, ${(stars / trips).toFixed(1)} \u2605` : ""}</p><p class="cp-dim">All time: ${money(total)}</p>`;
    else if (state === "offer")
      h = `<span class="cp-big">${j.kind.icon}</span><h4>New job \u00b7 ${money(j.pay)}</h4><p>${esc(j.load)}</p><p class="cp-dim">${esc(j.shop)}, ${esc(j.from.name)}<br>\u2192 ${esc(j.who)}, ${esc(j.to.name)}</p><p class="cp-dim">${far(j.trip)} \u00b7 pick-up ${far(j.away)} away</p><p class="cp-note">${esc(j.kind.note)}</p><div class="cp-keys"><span class="cp-yes">Y \u00b7 take <b id="courier-wait"></b></span><span class="cp-no">U \u00b7 pass</span></div>`;
    else if (state === "pickup")
      h = `<span class="cp-big">${j.kind.icon}</span><h4>Pick up</h4><p>${esc(j.shop)}<br><span class="cp-dim">${esc(j.from.name)}</span></p><p class="cp-dim">${esc(j.load)}</p><div class="cp-row"><span id="courier-far"></span><span id="courier-time"></span></div>`;
    else if (state === "drop")
      h = `<span class="cp-big">${j.kind.icon}</span><h4>Deliver to ${esc(j.who)}</h4><p class="cp-dim">${esc(j.to.name)}${j.roof === "found" ? " \u00b7 on the roof" : ""}</p><p class="cp-note">${esc(j.kind.note)}</p><div class="cp-meter"><i id="courier-care"></i></div><div class="cp-row"><span id="courier-far"></span><span id="courier-time"></span></div>`;
    else if (state === "done" && result)
      h = `<span class="cp-big">${result.icon}</span><h4>${esc(result.title)}</h4><p>${esc(result.line)}</p>${result.stars ? `<p class="cp-stars">${"\u2605".repeat(result.stars)}<span style="opacity:.25">${"\u2605".repeat(5 - result.stars)}</span></p>` : ""}${result.pay ? `<div class="cp-row"><span>Fare ${money(result.pay)}</span><span>Tip ${money(result.tip)}</span></div>` : ""}`;
    screen.innerHTML = h;
  }
  function ring() {
    if (!phone) return;
    phone.classList.remove("ring");
    void phone.offsetWidth;
    phone.classList.add("ring");
  }

  // ---- jobs --------------------------------------------------------------

  // `want` asks for one kind of job by id; otherwise any but the last kind
  function offer(want) {
    const all = world.stations;
    if (!all?.length) return false;
    let kind = KINDS.find((k) => k.id === want) ?? pick(KINDS);
    for (let i = 0; i < 4 && !want && kind.id === lastKind; i++) kind = pick(KINDS);
    const near = all.filter((s) => {
      const d = Math.hypot(s.x - at.x, s.z - at.z);
      return d > 120 && d < 700;
    });
    const from = near.length
      ? pick(near)
      : all.reduce((a, s) => (Math.hypot(s.x - at.x, s.z - at.z) < Math.hypot(a.x - at.x, a.z - at.z) ? s : a));
    const lo = kind.rule === "slow" ? 250 : 350;
    const hi = kind.rule === "slow" ? 600 : kind.rule === "urgent" ? 1600 : 1200;
    const ends = all.filter((s) => {
      const d = Math.hypot(s.x - from.x, s.z - from.z);
      return d > lo && d < hi;
    });
    if (!ends.length) return false;
    const to = pick(ends);
    const trip = Math.hypot(to.x - from.x, to.z - from.z);
    lastKind = kind.id;
    job = {
      kind,
      from,
      to,
      trip,
      away: Math.hypot(from.x - at.x, from.z - at.z),
      load: pick(kind.loads),
      shop: pick(kind.shops),
      who: kind.people ? pick(kind.people) : pick(PEOPLE),
      pay: Math.round((3 + trip * 0.009 * kind.pay) * 4) / 4,
      time: 0,
      allowed: 0,
      care: 1,
      roof: kind.roof ? "want" : "",
      tries: 0,
      x: from.x,
      y: from.y,
      z: from.z,
    };
    state = "offer";
    wait = 14;
    dirty = true;
    ring();
    return true;
  }

  function aim(s) {
    job.x = s.x;
    job.y = s.y;
    job.z = s.z;
  }

  function accept() {
    if (state !== "offer") return;
    state = "pickup";
    aim(job.from);
    job.allowed = job.time = job.away / 15 + 30;
    dwell = 0;
    dirty = true;
    swing.say(`Pick up at ${job.shop}`, 2.5);
  }
  function decline(text) {
    if (state !== "offer") return;
    job = null;
    state = "idle";
    wait = 3 + Math.random() * 3;
    dirty = true;
    if (text) swing.say(text, 1.5);
  }

  function finish(r) {
    result = r;
    if (r.stars) {
      trips++;
      stars += r.stars;
    }
    const sum = (r.pay ?? 0) + (r.tip ?? 0);
    if (sum) {
      earned += sum;
      total += sum;
      try {
        localStorage.setItem("games.courier", String(total));
      } catch {}
    }
    job = null;
    state = "done";
    wait = 5;
    dirty = true;
    ring();
  }

  function deliver() {
    const j = job;
    made++;
    const late = j.time < 0;
    const care = clamp(j.care, 0, 1);
    const tip = late ? 0 : Math.round(j.kind.tip * care * (0.6 + 0.4 * clamp(j.time / j.allowed, 0, 1)) * 4) / 4;
    const pay = late ? Math.round(j.pay * 2) / 4 : j.pay;
    const n = late ? 2 : clamp(Math.round(2.4 + 2.6 * care), 3, 5);
    finish({
      icon: j.kind.icon,
      title: late ? "Delivered late" : "Delivered",
      line: late
        ? `${j.who} had given up on it. Half fare.`
        : care > 0.85
          ? `${j.who} is delighted.`
          : care > 0.5
            ? `${j.who} has seen worse.`
            : `${j.who} took it without a word.`,
      stars: n,
      pay,
      tip,
    });
    swing.say(`Delivered \u00b7 ${money(pay + tip)}`, 2.5);
  }
  function fail(title, line) {
    finish({ icon: "\u2716\uFE0F", title, line, stars: 1, pay: 0, tip: 0 });
    swing.say(title, 2.5);
  }

  // A roof near the drop-off, once the buildings there are loaded.
  function roof() {
    const j = job;
    if (Math.hypot(j.to.x - at.x, j.to.z - at.z) > 160) return;
    for (let i = 0; i < 6 && j.roof === "want"; i++) {
      if (++j.tries > 240) {
        j.roof = ""; // nothing tall enough about: it goes to the door instead
        return;
      }
      const a = Math.random() * 2 * Math.PI;
      const r = 12 + Math.random() * 60;
      const x = j.to.x + Math.cos(a) * r;
      const z = j.to.z + Math.sin(a) * r;
      const top = swing.probe(x, z, 4000).roof;
      if (!(top > j.to.y + 9 && top < j.to.y + 140)) continue;
      // well in from the edge
      let flat = true;
      for (const [dx, dz] of [[3, 0], [-3, 0], [0, 3], [0, -3]])
        if (Math.abs(swing.probe(x + dx, z + dz, 4000).roof - top) > 0.5) flat = false;
      if (!flat) continue;
      j.x = x;
      j.y = top;
      j.z = z;
      j.roof = "found";
      dirty = true;
      swing.say("They are on the roof", 2);
    }
  }

  // ---- each tick ---------------------------------------------------------

  const was = { x: NaN, y: 0, z: 0 };
  const vel = { x: 0, y: 0, z: 0 };
  let speed = 0;
  let jolt = 0;
  let warned = 0;

  function step(dt) {
    if (!shift) return;
    // speed and jolt from how the body actually moved, whatever it is doing
    let vx = (at.x - was.x) / dt;
    let vy = (at.y - was.y) / dt;
    let vz = (at.z - was.z) / dt;
    if (!(Math.hypot(vx, vy, vz) < 200)) vx = vy = vz = 0; // carried somewhere else
    const a = Math.hypot(vx - vel.x, vy - vel.y, vz - vel.z) / dt;
    jolt += (Math.min(a, 200) - jolt) * (1 - Math.exp(-dt / 0.12));
    vel.x = vx;
    vel.y = vy;
    vel.z = vz;
    speed = Math.hypot(vx, vy, vz);
    was.x = at.x;
    was.y = at.y;
    was.z = at.z;
    warned -= dt;

    if (state === "idle") {
      if ((wait -= dt) <= 0 && !offer()) wait = 2;
    } else if (state === "offer") {
      if ((wait -= dt) <= 0) decline("Job passed to another courier");
    } else if (state === "done") {
      if ((wait -= dt) <= 0) {
        state = "idle";
        wait = 2 + Math.random() * 3;
        dirty = true;
      }
    } else {
      const j = job;
      j.time -= dt;
      if (state === "pickup") {
        if (j.time < -45) return fail("Order cancelled", `${j.shop} gave it to someone else.`);
      } else {
        const rule = j.kind.rule;
        let harm = 0;
        let why = "";
        if (rule === "hot") j.care = clamp(0.25 + 0.75 * (j.time / j.allowed), 0.1, 1);
        if (rule === "urgent" && j.time < 0) return fail("Too late", `${j.who} could not wait.`);
        if ((rule === "fragile" || rule === "slow") && jolt > 25) {
          harm += (jolt - 25) * 0.007;
          why = rule === "slow" ? "Gently! The cake is sliding" : "Spilling!";
        }
        if (rule === "slow" && speed > 9) {
          harm += 0.05 + (speed - 9) * 0.012;
          why = "Too fast for the cake";
        }
        if (rule === "low" && at.y - world.groundY(at.x, at.z) > 25) {
          harm += 0.07;
          why = "Too high! The cat is yowling";
        }
        if (harm) {
          j.care -= harm * dt;
          if (warned <= 0) {
            warned = 2.5;
            swing.say(why, 1.5);
          }
          if (j.care <= 0)
            return fail(
              "Order ruined",
              rule === "low" ? "The cat will never forgive you." : `Nothing left of it for ${j.who}.`,
            );
        }
        if (j.time < -j.allowed) return fail("Order cancelled", `${j.who} ordered from somewhere else.`);
        if (j.roof === "want") roof();
      }
      // handed over: close, about level with it, and nearly stopped
      const d = Math.hypot(j.x - at.x, j.z - at.z);
      if (d < 7 && at.y - j.y > -3 && at.y - j.y < 7 && speed < 9) {
        if ((dwell += dt) > 0.7) {
          dwell = 0;
          if (state === "pickup") {
            state = "drop";
            aim(j.to);
            j.allowed = j.time = j.trip / j.kind.pace + 22;
            j.care = 1;
            dirty = true;
            ring();
            swing.say(`Got it \u00b7 deliver to ${j.who}`, 2.5);
          } else deliver();
        }
      } else dwell = 0;
    }
  }

  // ---- what is seen ------------------------------------------------------

  let target = null;
  const glow = new Material({ color: 0xffc04a, transparent: true, opacity: 0.32, side: 2, fog: false, depthWrite: false });
  const N = 20;
  const p = new Float32Array((N + 1) * 6);
  const idx = [];
  for (let i = 0; i <= N; i++) {
    const a = (2 * Math.PI * i) / N;
    p.set([Math.cos(a), 0, Math.sin(a), Math.cos(a), 1, Math.sin(a)], i * 6);
    if (i < N) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 2, i * 2 + 1, i * 2 + 3);
  }
  const g = new Geometry();
  g.setAttribute("position", new Attribute(p, 3));
  g.setIndex(new Attribute(new Uint16Array(idx), 1));
  const column = new Mesh(g, glow);
  column.name = "courier.light";
  column.frustumCulled = false;
  column.visible = false;
  column.renderOrder = 3;
  ctx.scene.add(column);

  let tick = 0;
  let pulse = 0;
  const w = { x: 0, y: 0, z: 0 };
  function frame(dt, cam) {
    if (!shift && !phone) return;
    build();
    phone.classList.toggle("on", shift);
    const going = shift && (state === "pickup" || state === "drop");
    column.visible = going;
    if (!shift) {
      target.classList.remove("on", "away");
      return;
    }
    if (dirty) draw();
    pulse += dt;
    if (going) {
      const j = job;
      const r = 3 + Math.sin(pulse * 4) * 0.4;
      column.position.set(j.x, j.y, j.z);
      column.scale.set(r, 160, r);
      glow.color.setHex(state === "pickup" ? 0xffc04a : 0x4be08a);
      w.x = j.x;
      w.y = j.y + 2;
      w.z = j.z;
      target.classList.toggle("drop", state === "drop");
      mark(target, true, w, cam, (state === "pickup" ? "pick up \u00b7 " : "deliver \u00b7 ") + far(Math.hypot(j.x - at.x, j.z - at.z)), true);
    } else target.classList.remove("on", "away");
    if ((tick -= dt) > 0) return;
    tick = 0.12;
    const hour = ctx.sky?.hour ?? 12;
    phone.querySelector(".cp-clock").textContent = `${Math.floor(hour)}:${String(Math.floor((hour % 1) * 60)).padStart(2, "0")}`;
    const set = (id, text, late) => {
      const e = document.getElementById(id);
      if (!e) return;
      if (e.textContent !== text) e.textContent = text;
      e.classList.toggle("cp-late", !!late);
    };
    if (state === "offer") set("courier-wait", String(Math.ceil(wait)));
    if (going) {
      const j = job;
      const t = Math.ceil(Math.abs(j.time));
      set("courier-far", far(Math.hypot(j.x - at.x, j.z - at.z)));
      set("courier-time", (j.time < 0 ? "late " : "") + `${(t / 60) | 0}:${String(t % 60).padStart(2, "0")}`, j.time < 15);
      const bar = document.getElementById("courier-care");
      if (bar) {
        bar.style.width = clamp(j.care, 0, 1) * 100 + "%";
        bar.style.background = j.care > 0.6 ? "#62d58a" : j.care > 0.3 ? "#ffd27a" : "#ff8d80";
      }
    }
  }

  // ---- on and off --------------------------------------------------------

  function start() {
    if (shift) return;
    shift = true;
    state = "idle";
    wait = 2.5;
    earned = trips = made = stars = 0;
    job = result = null;
    was.x = NaN;
    dirty = true;
    build();
    if (swing.mode === "ground") swing.broom();
    swing.say("On shift \u00b7 jobs come in on your phone", 3);
  }
  function stop() {
    if (!shift) return;
    shift = false;
    job = null;
    column.visible = false;
    swing.say(`Shift over \u00b7 ${made} delivered, ${money(earned)} earned`, 5);
  }

  if (typeof window !== "undefined")
    window.addEventListener("keydown", (e) => {
      if (!shift || state !== "offer" || e.repeat) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLButtonElement) return;
      if (document.querySelector(".pause.open")) return;
      if (e.code === "KeyY") accept();
      else if (e.code === "KeyU") decline("Passed");
      else return;
      e.preventDefault();
    });

  return {
    step,
    frame,
    start,
    stop,
    accept,
    decline,
    offer,
    rules: RULES,
    get shift() {
      return shift;
    },
    get offering() {
      return shift && state === "offer";
    },
    get state() {
      return { shift, state, job, earned, trips, stars, result, speed, jolt, wait };
    },
  };
}
