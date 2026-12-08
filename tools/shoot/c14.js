/*
 * Chapter 14's pictures, Build it, fly theirs: 1 to 5 December 2026 (update 1.0.3).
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

const S = '/mnt/project-files/steam-update-1.0.3/source/';

/* [id, page, panel, file, clip [left, top, width, height] or null, note, extra] */
const J = [
  ['cover-hero', 'c14-cover', 'hero', S + 'title.png', [1500, 380, 1700, 1420], 'The front page with the Builder as its fourth panel, cut below the game\'s own wordmark and its chips (sim 84cf8de).'],
  ['cover-w1', 'c14-cover', 'w1', S + 'builder-track.png', [830, 540, 1920, 1000], 'A track in the builder in 3D, cut to the grid (sim 84cf8de).'],
  ['cover-w2', 'c14-cover', 'w2', S + 'picker.png', [0, 0, 2100, 900], 'What are you building?, the builder\'s first picker (sim 84cf8de).'],
  ['cover-w3', 'c14-cover', 'w3', S + 'menu.png', [520, 0, 560, 615], 'The Maps and Tracks panel of Fly solo, made by pilots (sim 88163ec).'],
  ['p1-a', 'c14-p1', 'a', S + 'title.png', [1650, 440, 1500, 900], 'The Builder panel on the front page (sim 84cf8de).'],
  ['p1-b', 'c14-p1', 'b', S + 'picker.png', null, 'What are you building?: five inch racing, whoop racing or freestyle (sim 84cf8de).'],
  ['p1-c', 'c14-p1', 'c', S + 'builder-map.png', [400, 300, 2600, 1300], 'A pilot\'s map in the builder, from above (sim 84cf8de).'],
  ['p2-a', 'c14-p2', 'a', S + 'menu.png', null, 'Fly solo with Freestyle, Maps and Tracks, and Builder (sim 88163ec).'],
  ['p3-a', 'c14-p3', 'a', S + 'builder-track.png', [830, 540, 1920, 1000], 'A track in the builder, with its flight order (sim 84cf8de).'],
  ['p4-a', 'c14-p4', 'a', S + 'map-view.png', [90, 0, 2790, 900], 'A pilot\'s map from above (sim 84cf8de).'],
  ['p5-a', 'c14-p5', 'a', S + 'title.png', [100, 440, 3030, 1230], 'The front page again, for the lead in (sim 84cf8de).']
];

const jobs = J.map(([id, page, panel, file, clip, note, extra]) => Object.assign({ id, page, panel, file, clip, note, world: null }, extra || {}));
const missing = jobs.filter((j) => !fs.existsSync(j.file)).map((j) => j.id);
module.exports = { id: 'c14', missing, worlds: {}, shots: jobs.filter((j) => fs.existsSync(j.file)), reuse: [] };
