/*
 * Chapter 16's pictures, Race your map: 6 to 8 December 2026.
 *
 * Every picture is a frame the simulator drew, made by the threads that
 * built each feature and copied in as it is from /mnt/project-files/, then
 * cut to its panel. Nothing is painted. Frames that showed the Patreon chip,
 * a track's name or the game's own wordmark are cut so they do not.
 *
 * This file is part of the WebFPV comic. Copyright 2026 Mathew Harvey
 * (andAgainFPV). Licensed under CC BY-ND 4.0, see LICENSE.
 */
const fs = require('fs');

const M = '/mnt/project-files/map-race-and-cat/';
const S = '/mnt/project-files/steam-update-1.0.4/source/';

const J = [
  ['cover-hero', 'c16-cover', 'hero', M + 'game-race-glow-cat.png', [0, 0, 1440, 900], 'A race through a pilot\'s map: the next gate glows, the flight line leads to it, and the black cat sits on the apron (sim c56f533).'],
  ['cover-w1', 'c16-cover', 'w1', M + 'builder-race-plan.png', [60, 170, 1380, 700], 'A map\'s gates put in order in the builder (sim c56f533).'],
  ['cover-w2', 'c16-cover', 'w2', M + 'builder-race-intro.png', [440, 40, 560, 820], 'The Race your map page (sim c56f533).'],
  ['cover-w3', 'c16-cover', 'w3', M + 'builder-cat-intro.png', [440, 40, 560, 820], 'The black cat page (sim c56f533).'],
  ['p1-a', 'c16-p1', 'a', M + 'builder-race-plan.png', [60, 170, 1380, 700], 'The gates in order on the plan (sim c56f533).'],
  ['p1-b', 'c16-p1', 'b', M + 'builder-race-intro.png', [440, 40, 560, 820], 'The Race your map page (sim c56f533).'],
  ['p1-c', 'c16-p1', 'c', M + 'game-race-glow-cat.png', [0, 0, 1440, 900], 'The glowing gate and the flight line in the game (sim c56f533).'],
  ['p2-a', 'c16-p2', 'a', M + 'builder-cat-intro.png', [440, 40, 560, 820], 'The black cat page (sim c56f533).'],
  ['p4-a', 'c16-p4', 'a', S + 'ribbon.png', null, 'The flight line through gates on a field (sim 5eefe7d).']
];

const jobs = J.map(([id, page, panel, file, clip, note, extra]) => Object.assign({ id, page, panel, file, clip, note, world: null }, extra || {}));
const missing = jobs.filter((j) => !fs.existsSync(j.file)).map((j) => j.id);
module.exports = { id: 'c16', missing, worlds: {}, shots: jobs.filter((j) => fs.existsSync(j.file)), reuse: [] };
