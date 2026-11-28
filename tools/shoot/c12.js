/*
 * Chapter 12's pictures, Update 1.0.1: 27 and 28 November 2026.
 *
 * Every picture is a frame the simulator drew, from a checkout at 8379995
 * (its main on 28 November 2026) served by scripts/serve.js and held in the
 * capture rig (tools/shoot/rig.js) with the real game running. Nothing is
 * painted.
 *
 * The rooms are real rooms: a leaderboard checkout at 1d5bb4a (its main on
 * the same day) is run beside the simulator on a scratch file store,
 * BOARD_FILE, and the page is pointed at it with ?mp=1&board=, which is how
 * the simulator's own scripts/rooms-check.js opens a room in a container.
 * Start it before shooting this chapter, with BOARD_URL naming it if it is
 * not http://127.0.0.1:8790.
 *
 * The gates are the official five inch track Chapter 11 flew, copied into
 * tools/shoot/tracks/ as the board served it on 17 November 2026, under no
 * name of its own. Its sponsor's marks show on the gates, and neither the
 * track's name nor any sponsor's is lettered.
 *
 * This file is part of the WebFPV comic. Copyright 2026 Mathew Harvey
 * (andAgainFPV). Licensed under CC BY-ND 4.0, see LICENSE.
 */
const path = require('path');
const fs = require('fs');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const BOARD = process.env.BOARD_URL || 'http://127.0.0.1:8790';

const GUIDES = { sound: false, guidedRace: true, guidedWhoop: true, guidedFreestyle: true };
const QUIET = '.bug-chip, .osd-air, .osd-air-hint, .tune-invite, .support-prompt { display: none !important; }';
const ALWAYS = 'city:5inch,goats:whoop65,ekimae:5inch,concert:5inch,warehouse:whoop65,custom:5inch,built:5inch';

/* The shell up and the title page drawn. */
const shell = async (page) => {
  await page.addStyleTag({ content: QUIET });
  await page.waitForFunction(() => window.__shellReady === true, null, { timeout: 600000, polling: 1000 });
  await sleep(2000);
};

/* Hide what the book never letters: Patreon, PayPal, a wishlist line, the
 * career's chapter chip, and any word that names an FPV VIP. The Steam
 * sticker stays: this chapter is the Steam update's. */
const hideChips = async (page) => {
  await page.evaluate(() => {
    for (const e of document.querySelectorAll('*')) {
      if (e.children.length) continue;
      const t = (e.textContent || '').trim();
      if (/wishlist|patreon|paypal|^chapter \d+$/i.test(t)) { const h = e.closest('a, button') || e; h.style.visibility = 'hidden'; }
      else if (/nick|heads|bardwell/i.test(t) && !e.closest('.wp-card')) e.style.visibility = 'hidden';
    }
    for (const c of document.querySelectorAll('.wp-card')) {
      if (/nick|heads|bardwell/i.test(c.textContent || '') || /nick|heads|bardwell/i.test(c.getAttribute('aria-label') || '')) {
        for (const n of c.querySelectorAll('.wp-nm, .wp-name')) n.style.visibility = 'hidden';
      }
    }
  });
};

/* The track off the board, as it served it, under no name of its own. */
const GATE_TRACK = (() => {
  const file = path.join(__dirname, 'tracks', 'trk-e9486d86.json');
  if (!fs.existsSync(file)) return null;
  const d = JSON.parse(fs.readFileSync(file, 'utf8'));
  d.name = 'Practice course';
  const out = path.join(require('os').tmpdir(), 'c12-practice-course.json');
  fs.writeFileSync(out, JSON.stringify(d));
  return out;
})();

/*
 * A camera at gate `i` of the race: `d` metres along the way it is flown
 * into (negative is before it), `up` high and `side` across, looking at
 * `ahead` metres along that way at `aimUp` high. The way in is from the
 * gate before to this one, so the face the camera sees from minus d is the
 * face a pilot flies toward.
 */
const atGate = (i, d, up, side, ahead, aimUp, ms = 3000) => async (page) => {
  await page.evaluate(() => { window.__ui.root.style.visibility = 'hidden'; });
  await page.evaluate(([i, d, up, side, ahead, aimUp]) => {
    const G = window.__race().gates;
    const g = G[i % G.length];
    const p = G[(i - 1 + G.length) % G.length];
    let fx = g.x - p.x; let fz = g.z - p.z; const n = Math.hypot(fx, fz); fx /= n; fz /= n;
    /* Square to the gate's face: the way the racing line runs through it,
     * read off the line where it passes closest to the gate. */
    if (window.__trackPoint) {
      let best = 0; let bd = Infinity;
      for (let t = 0; t <= 1; t += 0.001) { const q = window.__trackPoint(t); const dd = Math.hypot(q.x - g.x, q.z - g.z); if (dd < bd) { bd = dd; best = t; } }
      const a = window.__trackPoint(Math.max(0, best - 0.004)); const b = window.__trackPoint(Math.min(1, best + 0.004));
      const lx = b.x - a.x; const lz = b.z - a.z; const ln = Math.hypot(lx, lz);
      if (bd < 3 && ln > 0.01) { fx = lx / ln; fz = lz / ln; }
    }
    /* The craft, its shadow and its props out of the frame: the camera is
     * the pilot's. */
    const hide = () => window.__mapScene().traverse((o) => { if (/^(craft|antenna|prop-view.*)$/.test(o.name || '')) { o.visible = false; o.scale.set(1e-6, 1e-6, 1e-6); } });
    hide();
    /* The flight puts them back each frame, so they are taken out again. */
    if (!window.__c12Hide) window.__c12Hide = setInterval(hide, 10);
    const sx = -fz; const sz = fx;
    const gy = g.y;
    window.__setCam(g.x + fx * d + sx * side, up, g.z + fz * d + sz * side, g.x + fx * ahead, aimUp, g.z + fz * ahead);
    window.__gateAt = { g, gy };
  }, [i, d, up, side, ahead, aimUp]);
  await sleep(ms);
};

/* Front screen pages, the menu's own cursor wherever the page puts it. */
const gatePage = (to) => async (page) => {
  await page.evaluate((to) => { const u = window.__ui; u.show('title'); u.turnGate(to); }, to);
  await page.waitForFunction((to) => window.__ui.gatePageNow() === to, to, { timeout: 30000, polling: 300 });
  await hideChips(page);
  await sleep(2500);
};

const T = () => window.__together && window.__together();

/* The maps page hosting: Multiplayer, Freestyle, Host a room. */
const toHostPage = async (page) => {
  await page.evaluate(() => { const u = window.__ui; u.show('title'); u.turnGate('cover'); u.act('gate-together'); });
  await page.waitForFunction(() => window.__ui.gatePageNow() === 'mpway', null, { timeout: 20000, polling: 300 });
  await page.evaluate(() => window.__ui.act('mpway:freestyle'));
  await page.waitForFunction(() => window.__ui.gatePageNow() === 'together', null, { timeout: 20000, polling: 300 });
  await page.evaluate(() => window.__ui.act('mp-host'));
  /* The first time, the pilot is met first: keep the face it rolled. */
  await sleep(1500);
  await page.evaluate(() => { const b = document.querySelector('#tg [data-k="keep"]'); if (b) b.click(); });
  await page.waitForFunction(() => window.__ui.screen === 'freestyle' && document.querySelector('.room-picker.is-hosting') && document.querySelector('.wp-card'), null, { timeout: 60000, polling: 500 });
};

/* A double click on a map's card, as a pilot hosts it. */
const doubleClick = (name) => (page) => page.evaluate((name) => {
  const c = [...document.querySelectorAll('.wp-card')].find((b) => (b.getAttribute('aria-label') || '').includes(name));
  if (!c) throw new Error('no card ' + name);
  c.dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 1 }));
  c.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
}, name);

const press = (k) => (page) => page.evaluate((k) => { const b = document.querySelector(`#tg [data-k="${k}"]`); if (!b) throw new Error('no button ' + k); b.click(); }, k);

const flying = (page) => page.waitForFunction(() => {
  const t = window.__together && window.__together();
  return t && t.inRoom && t.sheet === '' && window.__mode === 'flight' && window.__ui.screen === 'flight';
}, null, { timeout: 60000, polling: 300 });

/* The two minute horn, staged, which is how a run ends in a freestyle
 * room (the simulator's main.js __scoreFinish). */
const endRun = async (page) => {
  await page.evaluate(() => window.__scoreFinish());
  await page.waitForFunction(() => window.__ui.screen === 'results', null, { timeout: 20000, polling: 300 });
};

const world = (key, extra) => [key, Object.assign({
  wait: 1500,
  airframe: '5inch',
  settings: Object.assign({ graphics: 'low', realPhysicsTold: true, quadAlways: ALWAYS }, GUIDES),
  storage: { 'webfpv.airhint.v2': '1' }
}, extra)];

const worlds = Object.fromEntries([
  world('gates', { path: '/index.html?map=custom&craft=5inch&fly=1', track: GATE_TRACK, settings: Object.assign({ graphics: 'medium', realPhysicsTold: true, quadAlways: ALWAYS }, GUIDES), prep: async (page) => {
    await shell(page);
    await page.waitForFunction(() => { const m = window.__map && window.__map(); return m && m.ready && m.gates > 0; }, null, { timeout: 600000, polling: 1000 });
    await sleep(3000);
    await page.evaluate(() => { if (window.__ui.screen !== 'flight') window.__ui.act('fly'); });
    await page.waitForFunction(() => window.__ui.screen === 'flight', null, { timeout: 120000, polling: 500 });
    await sleep(1500);
  } }),
  world('title', { path: '/index.html', wait: 6000, prep: async (page) => {
    await shell(page);
    await page.waitForFunction(() => window.__ui.screen === 'title' && window.__ui.onGate(), null, { timeout: 120000, polling: 500 });
    await hideChips(page);
    await sleep(1500);
  } }),
  world('rooms', {
    path: '/index.html?mp=1&board=' + encodeURIComponent(BOARD),
    wait: 6000,
    settings: Object.assign({ graphics: 'low', realPhysicsTold: true, quadAlways: ALWAYS, map: 'city', freestyleScoring: 'scored' }, GUIDES),
    storage: { 'webfpv.airhint.v2': '1', 'webfpv.pilot.name': 'Comic Pilot', 'webfpv.together.v1': { met: false, taught: true, watchTaught: true, watchRode: true } },
    prep: async (page) => {
      await shell(page);
      await page.waitForFunction(() => window.__ui.screen === 'title' && window.__ui.onGate(), null, { timeout: 120000, polling: 500 });
      await sleep(1500);
    }
  }),
  world('yard', {
    freestyle: 'starter', map: 'built', path: '/index.html?map=built&craft=5inch&fly=1',
    settings: Object.assign({ graphics: 'medium', realPhysicsTold: true, quadAlways: ALWAYS, map: 'built', freestyleScoring: 'off' }, GUIDES),
    prep: async (page) => {
      await shell(page);
      await page.waitForFunction(() => { const m = window.__map && window.__map(); return m && m.ready; }, null, { timeout: 600000, polling: 1000 });
      await sleep(3000);
      await page.evaluate(() => { if (window.__ui.screen !== 'flight') window.__ui.act('fly'); });
      await page.waitForFunction(() => window.__ui.screen === 'flight', null, { timeout: 120000, polling: 500 });
      await sleep(1500);
    }
  }),
]);

/* Where the gate frames stand, by gate and offsets, so a frame can be
 * moved without editing the job. */
const env = (k, d) => (process.env[k] || d).split(',').map(Number);

const jobs = [
  /* The gates: white again, the mark on the face you fly toward. */
  ['cover-hero', 'c12-cover', 'hero', 'gates', atGate(...env('HERO_CAM', '2,-9,2.2,1.5,0,1.8')), 'A white five inch gate from the racing line, its mark on the face flown toward (sim 6ea229b8).'],
  ['p2-a', 'c12-p2', 'a', 'gates', atGate(...env('FRONT_CAM', '3,-6,1.6,0.5,0,1.6')), 'A gate\'s entry face, white vinyl with the course\'s mark (sim 6ea229b8).'],
  ['p2-b', 'c12-p2', 'b', 'gates', atGate(...env('BACK_CAM', '3,6,1.6,0.5,0,1.6')), 'The same gate from behind: the white and the chequer, no mark (sim 6ea229b8).'],
  ['p1-a', 'c12-p1', 'a', 'gates', atGate(...env('DIVE_CAM', '3,-3.2,3.0,0,1.5,0.1')), 'A pilot\'s eye diving steeply at the bottom of a gate standing on the grass (sim c3d9ee2a).'],
  ['cover-w3', 'c12-cover', 'w3', 'gates', atGate(...env('W3_CAM', '5,-5,1.7,0,0,1.7')), 'A white gate, cut for the cover (sim 6ea229b8).'],
  /* Hosting a room, the way back to it, and leaving it. */
  ['p3-a', 'c12-p3', 'a', 'rooms', async (page) => {
    await toHostPage(page);
    await page.evaluate(() => window.__ui.picker.select('map:city'));
    await hideChips(page);
    await sleep(2500);
  }, 'Host a room: the maps, hosting, with the band that says a double click hosts (sim a9a955cd).', { viewport: [1280, 720] }],
  ['p3-b', 'c12-p3', 'b', 'rooms', async (page) => {
    await doubleClick('The town')(page);
    await page.waitForFunction(() => { const t = window.__together && window.__together(); return t && t.sheet === 'host'; }, null, { timeout: 20000, polling: 300 });
    await hideChips(page);
    await sleep(1500);
  }, 'The first room\'s options, asked once, with Open room and fly (sim a9a955cd).', { viewport: [1280, 720] }],
  ['p3-c', 'c12-p3', 'c', 'rooms', async (page) => {
    await press('open')(page);
    await flying(page);
    await page.waitForFunction(() => /Room code/.test((document.querySelector('#tg .tg-banner') || {}).textContent || ''), null, { timeout: 20000, polling: 300 });
    await hideChips(page);
    await sleep(800);
  }, 'Take off in the room, under the banner with its code and Copy link (sim a9a955cd).', { viewport: [1280, 720], settle: 300 }],
  ['p4-b', 'c12-p4', 'b', 'rooms', async (page) => {
    await sleep(2500);
    await endRun(page);
    await sleep(1500);
    /* The menu's own cursor on Leave room, so the list shows the room's two. */
    await page.evaluate(() => { const i = window.__ui.items().findIndex((x) => x && x.action === 'room-leave'); if (i >= 0) window.__ui.setCursor(i); });
    await hideChips(page);
    await sleep(2000);
  }, 'The results page of a run in a room, with Leave room and Quit to title (sim a9a955cd).', { viewport: [1280, 720], focus: [0, 1] }],
  ['p4-a', 'c12-p4', 'a', 'rooms', async (page) => {
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => window.__ui.screen === 'title' && window.__ui.gatePageNow() === 'cover', null, { timeout: 20000, polling: 300 });
    await page.waitForFunction(() => { const b = document.querySelector('.frame-room'); return b && !b.hidden && b.offsetParent !== null; }, null, { timeout: 20000, polling: 300 });
    await hideChips(page);
    await sleep(2500);
  }, 'The cover with the room still open: Back to your room on the bar and on the panel where Multiplayer was (sim a9a955cd).', { viewport: [1280, 720] }],
  ['cover-w2', 'c12-cover', 'w2', 'rooms', async (page) => { await sleep(300); }, 'The cover\'s Back to your room panel, cut for the cover (sim a9a955cd).', { viewport: [1280, 720], focus: [0.5, 0.5] }],
  ['p4-c', 'c12-p4', 'c', 'rooms', async (page) => {
    await page.evaluate(() => { window.__ui.act('room-back'); });
    await flying(page);
    await sleep(1500);
    await page.evaluate(() => { const u = window.__ui; u.act('pause'); u.show('paused'); });
    await page.waitForFunction(() => window.__ui.screen === 'paused', null, { timeout: 20000, polling: 300 });
    await sleep(800);
    await page.evaluate(() => window.__ui.act('room-leave'));
    await sleep(800);
    /* The box that asks first, if it asks: its yes. */
    await page.evaluate(() => {
      const y = [...document.querySelectorAll('#tg [data-k], .name-dialog-box button')].find((b) => /^(leave|leave room|yes)/i.test((b.textContent || '').trim()) && b.offsetParent !== null);
      if (y) y.click();
    });
    await page.waitForFunction(() => { const t = window.__together && window.__together(); return window.__ui.screen === 'title' && window.__ui.gatePageNow() === 'together' && t && !t.inRoom; }, null, { timeout: 30000, polling: 300 });
    await hideChips(page);
    await sleep(2500);
  }, 'Leave room from the pause menu lands on the Multiplayer page (sim 98e76288).', { viewport: [1280, 720], focus: [0, 0.6] }],
  /* Lesson 9-2 in its own world, Hibari Yard. */
  ['p5-a', 'c12-p5', 'a', 'yard', async (page) => {
    await page.evaluate(() => { window.__ui.root.style.visibility = 'hidden'; });
    await page.evaluate(async (k) => {
      const { starterMap } = await import('/src/maps/built/starter.js');
      const { docToWorld } = await import('/src/maps/built/place.js');
      const doc = starterMap();
      const el = doc.elements.find((e) => e.type === 'bridge');
      const p = docToWorld(doc.field.width, doc.field.depth, el.position.x, el.position.y, 0, {});
      const a = (el.rotation || 0) + k[0] * Math.PI / 180;
      window.__setCam(p.x + Math.sin(a) * k[1], k[2], p.z + Math.cos(a) * k[1], p.x, k[3], p.z);
    }, env('BRIDGE_CAM', '90,9,1.2,2.4'));
    await sleep(3500);
  }, 'The footbridge on Hibari Yard\'s east lane, low, the way lesson 9-2 now says to go under it (sim c2bc011b).'],
  /* Get it on Steam. */
  /* Update 1.0.1's own cover, made by the thread that wrote the Steam
   * announcement from the Steam edition's frames, copied in as it is. */
  ['p6-a', 'c12-p6', 'a', null, '/mnt/project-files/steam-update-1.0.1/event-cover.png', 'Update 1.0.1\'s cover for the Steam announcement, 800 by 450, made on 28 November 2026 from the Steam edition\'s frames.'],
  ['p6-b', 'c12-p6', 'b', 'title', async (page) => {
    await page.evaluate(() => window.__ui.openSteamPage('title'));
    await page.waitForFunction(() => /Browser or Steam\?/i.test(document.body.innerText), null, { timeout: 30000, polling: 300 });
    /* The book makes no claim about latency, so the one panel that does is
     * taken out of the frame, and the grid closes up over it. */
    await page.evaluate(() => { for (const p of document.querySelectorAll('.steam-page-panel')) if (/latency/i.test(p.textContent)) p.style.display = 'none'; });
    await hideChips(page);
    await sleep(3000);
  }, 'Browser or Steam?, the page a press on the sticker opens; its panel on latency is taken out of the frame, because the book makes no such claim (sim 5f34c65b).', { viewport: [1280, 720] }],
  ['cover-w1', 'c12-cover', 'w1', 'gates', atGate(...env('W1_CAM', '3,-2.5,1.2,0,0,1.0')), 'Low at the bottom of a gate, cut for the cover (sim c3d9ee2a).'],
  ['p7-a', 'c12-p7', 'a', 'gates', atGate(...env('NEXT_CAM', '1,-14,4,2,8,1.5')), 'The course from over the racing line before a gate (sim 6ea229b8).'],
].map(([id, page, panel, w, how, note, extra]) => Object.assign({ id, page, panel, note }, typeof how === 'string' ? { file: how, world: null } : { world: w, act: how }, extra || {}));

const missing = jobs.filter((j) => j.file && !fs.existsSync(j.file)).map((j) => j.id);
module.exports = { id: 'c12', missing, worlds, shots: jobs.filter((j) => !j.file || fs.existsSync(j.file)), reuse: [] };
