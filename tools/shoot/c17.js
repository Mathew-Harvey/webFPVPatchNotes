/*
 * Chapter 17's pictures, Race your club: 9 to 15 December 2026.
 *
 * Every picture is a frame the simulator drew, made by the thread that
 * prepared update 1.0.6 and copied in as it is from /mnt/project-files/,
 * then cut to its panel. The laps on them are example laps on a fresh
 * profile, not anybody's. Nothing is painted. The cards frame is cut above
 * its dock and above the pilots' cards, so no button and no pilot's name
 * shows.
 *
 * This file is part of the WebFPV comic. Copyright 2026 Mathew Harvey
 * (andAgainFPV). Licensed under CC BY-ND 4.0, see LICENSE.
 */
const fs = require('fs');

const S = '/mnt/project-files/steam-update-1.0.6/source/';
const CARDS = [20, 225, 870, 520];

const J = [
  ['cover-hero', 'c17-cover', 'hero', S + 'cards.png', [30, 225, 700, 540], 'Track cards, each with the pilot\'s own best lap on it in green: You 10.07, You 13.25 and more (sim 3fc8c43).'],
  ['cover-w1', 'c17-cover', 'w1', S + 'clubs.png', [0, 0, 1020, 340], 'The Clubs page: Join a club, Start a club (sim a1b31fb).'],
  ['cover-w2', 'c17-cover', 'w2', S + 'cards.png', [40, 500, 500, 240], 'One track card, Switchback, with its best lap (sim 3fc8c43).'],
  ['cover-w3', 'c17-cover', 'w3', S + 'cards.png', [560, 500, 330, 250], 'One track card, Grand Prix, with its best lap (sim 3fc8c43).'],
  ['p1-a', 'c17-p1', 'a', S + 'cards.png', CARDS, 'The track cards with the pilot\'s own bests (sim 3fc8c43).'],
  ['p1-b', 'c17-p1', 'b', S + 'mytimes.png', [30, 100, 960, 310], 'My times: every track flown, with its best (sim 3fc8c43).'],
  ['p2-a', 'c17-p2', 'a', S + 'clubs.png', [0, 0, 1020, 340], 'The Clubs page (sim a1b31fb).'],
  ['p5-a', 'c17-p5', 'a', S + 'cards.png', [30, 225, 700, 540], 'Two more track cards with their bests (sim 3fc8c43).']
];

const jobs = J.map(([id, page, panel, file, clip, note, extra]) => Object.assign({ id, page, panel, file, clip, note, world: null }, extra || {}));
const missing = jobs.filter((j) => !fs.existsSync(j.file)).map((j) => j.id);
module.exports = { id: 'c17', missing, worlds: {}, shots: jobs.filter((j) => fs.existsSync(j.file)), reuse: [] };
