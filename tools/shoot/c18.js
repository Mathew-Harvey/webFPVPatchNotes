/*
 * Chapter 18's pictures, Squadding Quads: 15 to 18 December 2026.
 *
 * Every picture is a frame the simulator drew, made by the threads that
 * built the maps and prepared update 1.1.0, copied in as it is from
 * /mnt/project-files/ and cut to its panel. The picker frame is cut above
 * its dock. Nothing is painted and no pilot's name shows.
 *
 * This file is part of the WebFPV comic. Copyright 2026 Mathew Harvey
 * (andAgainFPV). Licensed under CC BY-ND 4.0, see LICENSE.
 */
const fs = require('fs');

const S = '/mnt/project-files/steam-update-1.0.7/source/';
const OV = S + 'bando-overview.png';
const RU = S + 'bando-ruins.png';
const OAK = S + 'field-oak.png';
const PICK = '/mnt/project-files/map-ratings-check/desk-A-freestyle-Newest.jpg';
const PICKCLIP = [90, 0, 1260, 660];

const J = [
  ['cover-hero', 'c18-cover', 'hero', OV, [0, 0, 1920, 1080], 'Squadding Quads Bando from the air (sim 23fdf71).'],
  ['cover-w1', 'c18-cover', 'w1', OAK, [0, 100, 1400, 980], 'Squadding Quads Field, an old oak (sim 23fdf71).'],
  ['cover-w2', 'c18-cover', 'w2', PICK, [130, 210, 1180, 250], 'The map picker with stars on every card (sim 8fd868f).'],
  ['cover-w3', 'c18-cover', 'w3', RU, [0, 200, 1400, 880], 'Squadding Quads Bando, the hall and the gantry (sim d924ba6).'],
  ['p1-a', 'c18-p1', 'a', RU, [0, 0, 1920, 1080], 'Squadding Quads Bando (sim d924ba6).'],
  ['p1-b', 'c18-p1', 'b', OAK, [0, 100, 1920, 980], 'Squadding Quads Field (sim 23fdf71).'],
  ['p2-a', 'c18-p2', 'a', PICK, PICKCLIP, 'The map picker with its stars (sim 8fd868f).'],
  ['p5-a', 'c18-p5', 'a', OAK, [0, 0, 1920, 1080], 'Squadding Quads Field (sim 23fdf71).']
];

const jobs = J.map(([id, page, panel, file, clip, note, extra]) => Object.assign({ id, page, panel, file, clip, note, world: null }, extra || {}));
const missing = jobs.filter((j) => !fs.existsSync(j.file)).map((j) => j.id);
module.exports = { id: 'c18', missing, worlds: {}, shots: jobs.filter((j) => fs.existsSync(j.file)), reuse: [] };
