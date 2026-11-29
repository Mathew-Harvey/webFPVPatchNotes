/*
 * Chapter 13's pictures, Ten languages: 17 to 29 November 2026.
 *
 * Every picture is a frame the simulator drew. Most are shot here, from a
 * checkout at 0bc49a3 (its main on 29 November 2026) served by
 * scripts/serve.js and held in the capture rig (tools/shoot/rig.js) with
 * the real game running. The languages are the Steam edition's, seen in
 * this checkout's own ?edition=steam preview with ?lang= naming one. Nothing
 * is painted.
 *
 * Five frames were made by the threads that built the feature, in the
 * simulator, and are copied in as they are: three of the yard cat
 * (/mnt/project-files/black-cat/, 21 November 2026) and two of the
 * languages (/mnt/project-files/i18n-work/shots/, 28 November 2026).
 *
 * No yard's map name is lettered or left on screen, because the three house
 * yards are named after FPV VIPs.
 *
 * This file is part of the WebFPV comic. Copyright 2026 Mathew Harvey
 * (andAgainFPV). Licensed under CC BY-ND 4.0, see LICENSE.
 */
const fs = require('fs');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const GUIDES = { sound: false, guidedRace: true, guidedWhoop: true, guidedFreestyle: true };
const QUIET = '.bug-chip, .osd-air, .osd-air-hint, .tune-invite, .support-prompt { display: none !important; }';
const ALWAYS = 'city:5inch,goats:whoop65,ekimae:5inch,concert:5inch,warehouse:whoop65,heads:whoop65,custom:5inch,built:5inch';
const SHOP = '/src/maps/warehouse/warehouse.js';
const THOMAS = '/src/maps/warehouse/thomas.js';

const shell = async (page) => {
  await page.addStyleTag({ content: QUIET });
  await page.waitForFunction(() => window.__shellReady === true, null, { timeout: 600000, polling: 1000 });
  await sleep(2000);
};

/* What the book never letters: Patreon, PayPal, a wishlist line, the
 * career's chapter chip, and any word that names an FPV VIP. */
const hideChips = async (page) => {
  await page.evaluate(() => {
    for (const e of document.querySelectorAll('*')) {
      if (e.children.length) continue;
      const t = (e.textContent || '').trim();
      if (/wishlist|patreon|paypal|^chapter \d+$/i.test(t)) { const h = e.closest('a, button') || e; h.style.visibility = 'hidden'; }
      else if (/nick|heads|bardwell/i.test(t)) e.style.visibility = 'hidden';
    }
  });
};

function bootMap(id) {
  return async (page) => {
    await shell(page);
    await page.waitForFunction((id) => { const m = window.__map && window.__map(); return m && m.ready && m.id === id; }, id, { timeout: 600000, polling: 1000 });
    await sleep(3000);
    await page.evaluate(() => { if (window.__ui.screen !== 'flight') window.__ui.act('fly'); });
    await page.waitForFunction(() => window.__ui.screen === 'flight', null, { timeout: 120000, polling: 500 });
    await sleep(1000);
  };
}

/* Thomas held at a moment of his own clock, the camera off him (as in
 * tools/shoot/c11.js, through the handles his drawing leaves). */
const thomas = ({ kind, nth = 0, into = 1500, dist = 2.2, bear = 0, up = 1.5, look = 1.25, ms = 2500 }) => async (page) => {
  await page.evaluate(() => { window.__ui.root.style.visibility = 'hidden'; });
  await page.evaluate(async ([shop, th, o]) => {
    const { FRAME, worldAt } = await import(shop);
    const { THOMAS_PHASES } = await import(th);
    const ph = THOMAS_PHASES.filter((p) => p.kind === o.kind)[o.nth];
    let g = null;
    window.__mapScene().traverse((x) => { if (!g && x.name === 'thomas' && x.isGroup) g = x; });
    if (!g) throw new Error('no Thomas');
    g.userData.craftAt = null;
    g.userData.holdMs = ph.t0 + o.into;
    await new Promise((r) => setTimeout(r, 600));
    let mesh = null;
    g.traverse((x) => { if (!mesh && x.isSkinnedMesh) mesh = x; });
    mesh = mesh || g.children[0];
    const px = (mesh.position.x - FRAME.OX) / FRAME.S;
    const py = (FRAME.OZ - mesh.position.z) / FRAME.S;
    const yaw = mesh.rotation.y + o.bear * Math.PI / 180;
    const fx = Math.sin(yaw);
    const fy = -Math.cos(yaw);
    const E = worldAt(px + fx * o.dist, py + fy * o.dist, o.up);
    const A = worldAt(px, py, o.look);
    window.__setCam(E[0], E[1], E[2], A[0], A[1], A[2]);
  }, [SHOP, THOMAS, { kind, nth, into, dist, bear, up, look }]);
  await sleep(ms);
};

/* A camera off the craft on its pad: `back` behind it, `up` high, looking
 * `ahead` along its way at `aimUp`. */
const fromCraft = (back, up, ahead, aimUp) => async (page) => {
  await page.evaluate(() => { window.__ui.root.style.visibility = 'hidden'; });
  await page.evaluate(([back, up, ahead, aimUp]) => {
    let q = null;
    window.__mapScene().traverse((o) => { if (!q && o.name === 'craft') q = o; });
    const T = window.__three;
    const f = new T.Vector3(0, 0, -1).applyQuaternion(q.quaternion); f.y = 0; f.normalize();
    const p = q.position;
    window.__setCam(p.x - f.x * back, p.y + up, p.z - f.z * back, p.x + f.x * ahead, p.y + aimUp, p.z + f.z * ahead);
  }, [back, up, ahead, aimUp]);
  await sleep(3000);
};

/* A camera at the yard track's start, `up` high and `back` behind it,
 * looking at gate `g` of the track at `aimUp` (window.__yard, the harness's
 * handle on the yard race). */
const yardCam = (back, up, g, aimUp) => async (page) => {
  await page.evaluate(() => { window.__ui.root.style.visibility = 'hidden'; });
  await page.evaluate(([back, up, gi, aimUp]) => {
    const y = window.__yard();
    if (!y) throw new Error('no yard track');
    const s = y.start; const t = y.gates[gi % y.gates.length];
    const k = Number(y.scale) || 1; back *= k; up *= k; aimUp *= k;
    let dx = t.x - s.x; let dz = t.z - s.z; const n = Math.hypot(dx, dz); dx /= n; dz /= n;
    window.__setCam(s.x - dx * back, (s.y || y.y || 0) + up, s.z - dz * back, t.x, (t.y || y.y || 0) + aimUp, t.z);
  }, [back, up, g, aimUp]);
  await sleep(3000);
};

const env = (k, d) => (process.env[k] || d).split(',').map(Number);

const world = (key, extra) => [key, Object.assign({
  wait: 1500,
  airframe: '5inch',
  settings: Object.assign({ graphics: 'low', realPhysicsTold: true, quadAlways: ALWAYS }, GUIDES),
  storage: { 'webfpv.airhint.v2': '1' }
}, extra)];

const titleOf = (q) => ({ path: '/index.html' + q, wait: 6000, prep: async (page) => {
  await shell(page);
  await page.waitForFunction(() => window.__ui.screen === 'title' && window.__ui.onGate(), null, { timeout: 120000, polling: 500 });
  await hideChips(page);
  await sleep(2500);
} });

const worlds = Object.fromEntries([
  world('ja', titleOf('?edition=steam&lang=ja')),
  world('en', titleOf('')),
  world('shop', { path: '/index.html?map=warehouse&craft=whoop65&fly=1', airframe: 'whoop65', prep: bootMap('warehouse') }),
  world('yard', { path: '/index.html?map=heads&craft=whoop65&fly=1', airframe: 'whoop65', settings: Object.assign({ graphics: 'medium', realPhysicsTold: true, quadAlways: ALWAYS }, GUIDES), prep: bootMap('heads') }),
]);

const CAT = '/mnt/project-files/black-cat/heads-high/';
const LANG = '/mnt/project-files/i18n-work/shots/';

const jobs = [
  /* Ten languages. */
  ['cover-hero', 'c13-cover', 'hero', 'ja', async (page) => { await hideChips(page); await sleep(500); }, 'The front page of the Steam edition in Japanese, in this checkout\'s Steam preview, cut below the game\'s own wordmark so the cover\'s lettering is the only one (sim a56b3001).', { viewport: [1100, 1200], clip: [0, 190, 1100, 1010] }],
  ['p1-b', 'c13-p1', 'b', 'ja', async (page) => {
    await page.evaluate(() => { const u = window.__ui; u.show('pilot'); });
    await sleep(2000);
    await page.evaluate(() => {
      const u = window.__ui;
      const i = u.items().findIndex((x) => x && x.label === 'Language');
      if (i < 0) throw new Error('no Language row');
      u.setCursor(i);
    });
    await sleep(1500);
    await hideChips(page);
    await sleep(800);
  }, 'Settings in Japanese, the cursor on the Language row (sim 124d8358).', { viewport: [1280, 720] }],
  ['p1-a', 'c13-p1', 'a', null, LANG + 'ja-career-1.png', 'A career lesson\'s briefing in Japanese, from the thread that built the languages (sim a56b3001).'],
  ['p1-c', 'c13-p1', 'c', null, LANG + 'ru-race.png', 'A race in Russian, the flight\'s own words translated, from the thread that built the languages (sim a56b3001).'],
  /* The yard cat. */
  ['p2-a', 'c13-p2', 'a', null, CAT + '01-stalk.jpg', 'The yard cat stalking, low on the lawn, on the High preset, from the thread that built it (sim 07395e29).'],
  ['cover-w1', 'c13-cover', 'w1', null, CAT + '01-stalk.jpg', 'The yard cat, cut for the cover (sim 07395e29).'],
  ['p2-b', 'c13-p2', 'b', null, CAT + '03-pounce.jpg', 'The yard cat pouncing (sim 7334be9e).'],
  ['p2-c', 'c13-p2', 'c', null, CAT + '05-leap.jpg', 'The yard cat leaping straight up, its paws up, at a quad over it (sim 07395e29).'],
  /* Thomas. */
  ['p3-a', 'c13-p3', 'a', 'shop', thomas({ kind: 'stand', nth: 1, into: 3000, dist: 2.3, bear: -25, up: 1.35, look: 1.4 }), 'Thomas in his red flanno at one of his stops (sim a0dd4e82).'],
  ['cover-w2', 'c13-cover', 'w2', 'shop', thomas({ kind: 'stand', nth: 0, into: 2500, dist: 2.0, bear: -10, up: 1.5, look: 1.45 }), 'Thomas in his red flanno, cut for the cover (sim a0dd4e82).'],
  /* Track 5 in a house yard. */
  ['p4-a', 'c13-p4', 'a', 'yard', yardCam(...env('YARD_CAM', '0.6,0.5,2,0.15')), 'RaceGOW6 Track 5 in one of the three house yards, from over its start toward a gate, the cat on the lawn (sim 9e3b3a3e, 07395e29).'],
  ['cover-w3', 'c13-cover', 'w3', 'yard', yardCam(...env('YARD_W3', '0.3,0.3,1,0.15')), 'Track 5 in a house yard, cut for the cover (sim 9e3b3a3e).'],
  /* 3D mode asks first. */
  ['p5-a', 'c13-p5', 'a', 'en', async (page) => {
    await page.evaluate(() => { const u = window.__ui; u.show('pilot'); });
    await sleep(1500);
    await page.evaluate(() => window.__ui.ask3d());
    await page.waitForFunction(() => /Turn on 3D mode\?/.test(document.body.innerText), null, { timeout: 20000, polling: 300 });
    await hideChips(page);
    await sleep(1500);
  }, 'The question a press on 3D mode asks while it is off, Keep it off lit, cut to the question (sim cb65da23).', { viewport: [900, 640], focus: [0, 0.5], clip: (page) => page.evaluate(() => {
    const e = [...document.querySelectorAll('.name-dialog-box')].find((x) => /Turn on 3D mode/.test(x.textContent)); const r = e.getBoundingClientRect(); const p = 36;
    return [Math.max(0, r.x - p), Math.max(0, r.y - p), Math.min(innerWidth, r.width + 2 * p), Math.min(innerHeight, r.height + 2 * p)];
  }) }],
  ['p6-a', 'c13-p6', 'a', 'ja', async (page) => {
    await page.evaluate(() => { const u = window.__ui; u.show('title'); u.turnGate('cover'); u.act('gate-solo'); });
    await sleep(2500);
    await hideChips(page);
    await sleep(800);
  }, 'Fly solo\'s page in Japanese, in the Steam preview (sim a56b3001).', { viewport: [1280, 720] }],
].map(([id, page, panel, w, how, note, extra]) => Object.assign({ id, page, panel, note }, typeof how === 'string' ? { file: how, world: null } : { world: w, act: how }, extra || {}));

const missing = jobs.filter((j) => j.file && !fs.existsSync(j.file)).map((j) => j.id);
module.exports = { id: 'c13', missing, worlds, shots: jobs.filter((j) => !j.file || fs.existsSync(j.file)), reuse: [] };
