/*
 * Chapter 15's pictures, The North Pole: 6 December 2026 (update 1.0.4).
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

const S = '/mnt/project-files/steam-update-1.0.4/source/';
const NP = '/mnt/project-files/north-pole/build/';
const FL = '/mnt/project-files/flight-line-mockups/built/';

const J = [
  ['cover-hero', 'c15-cover', 'hero', S + 'village.png', [0, 0, 1920, 1080], 'The village square and its tree on the North Pole Workshop (sim a8f50e1).'],
  ['cover-w1', 'c15-cover', 'w1', S + 'hall-door.png', null, 'The toy hall\'s bay door and the tree inside (sim a8f50e1).'],
  ['cover-w2', 'c15-cover', 'w2', S + 'ribbon.png', null, 'The flight line ribbon through a gate (sim 5eefe7d).'],
  ['cover-w3', 'c15-cover', 'w3', S + 'hat.png', [500, 330, 900, 600], 'A quad in a Santa hat (sim 0968ab7).'],
  ['p1-a', 'c15-p1', 'a', S + 'overview.png', null, 'The North Pole Workshop from above (sim a8f50e1).'],
  ['p1-b', 'c15-p1', 'b', NP + 'whoop-start-in-hall.jpg', null, 'A whoop on its start inside the toy hall (sim a8f50e1).'],
  ['p1-c', 'c15-p1', 'c', NP + 'presents-parachutes.jpg', null, 'Presents under parachutes over the village (sim a8f50e1).'],
  ['p2-a', 'c15-p2', 'a', S + 'hall-door.png', null, 'The bay door of the toy hall (sim a8f50e1).'],
  ['p3-a', 'c15-p3', 'a', S + 'ribbon.png', null, 'The ribbon from the gate just flown, through the next one, to the one after (sim 5eefe7d).'],
  ['p3-b', 'c15-p3', 'b', FL + '1-popup-on-the-start.jpg', [0, 520, 800, 380], 'The one time card that says the flight line is on (sim 5eefe7d).'],
  ['p4-a', 'c15-p4', 'a', S + 'hat-hall.png', null, 'A quad in a Santa hat in front of the toy hall (sim 0968ab7).'],
  ['p5-a', 'c15-p5', 'a', NP + 'village-notice-boards.jpg', null, 'The village from low over the snow (sim a8f50e1).']
];

const jobs = J.map(([id, page, panel, file, clip, note, extra]) => Object.assign({ id, page, panel, file, clip, note, world: null }, extra || {}));
const missing = jobs.filter((j) => !fs.existsSync(j.file)).map((j) => j.id);
module.exports = { id: 'c15', missing, worlds: {}, shots: jobs.filter((j) => fs.existsSync(j.file)), reuse: [] };
