# WebFPV, the comic

A manga about [WebFPV](https://webfpv.org/sim/), the free browser FPV simulator, in the words of andAgainFPV, the pilot who built it. Chapter 1, Fly decent, is how it started: the question, the yes, who it is for, the builder, the room that nearly stopped it, the testers, and the notes so far. Chapter 2, Open house, is 3 to 20 October: the softer feel, the whoop's own physics, crashes that bounce, the board turned magazine, the windmill and the balloon chase, and Nick Burns' house with Nick in it. Chapter 3, Three houses, is 20 to 23 October: Heads' house and Joshua Bardwell's house beside Nick's, the JB stickers, the goats in the field, Nick's voice, the Career with its fifty lessons, and weBLEEDfpv as the fourth partner. Chapter 4, Other people's tracks, is 24 to 27 October: Kwayzu's TinyLaps tracks opening in WebFPV, RaceGOW6 Track 3 timed in Heads', Nick's and Bardwell's yards, the JSL combo, the twelfth JB sticker on a goat, sound sliders, laps that keep counting when you tune, and Drone Factory's sign on three houses. Chapter 5, Rooms and mini games, is 27 and 28 October: Fly together in rooms for everybody, the pilot builder, the overview camera, 90%er goat herding, the Drift Matsuri filming game, the town of Sunnyfield and Thomas More's Shop. Chapter 7, Game night, is 28 to 30 October: Dogfight and ribbon cutting with bots, goat herding and Drift Matsuri with bots in rooms, patron goats, the Konex Drone logos, Quad Ball, Ridgeline MX, the career skill tree and the quad picker. Chapter 8, Two new worlds, is 1 to 3 November: Hanabi Sound, a dance festival at dusk, and Yumeboshi Land, a theme park with a roller coaster to fly, Quad Ball rooms with a running clock and a Rematch vote, softer sounds and a deep thock, a Thumb stick size setting for touch play, and the manga look on the new maps. Chapter 9, Track of the week, is 3 to 5 November: Thomas More's Shop laid out again from the real building, an FPV VIP's house rebuilt from two flights through it, five inch racing in race orange with a pilots' corner and six new tracks, night races with LED gates, a Track of the week card with the board's top three ghosts, a Fisheye row, your own made up handle in rooms, and 369DRONE as a supporter. Chapter 10, Infected, is 6 to 10 November: Infected, the seventh mini game, and Midori Gakuen, the school it is played in, your own name in every room but a school safe one, spiral up round a flag in the track builder, a Stick deadzone and a Gamepad throttle row, the results as a magazine page and plainer first lessons. Chapter 11, Thomas walks the shop, is 10 to 17 November: a Realistic physics switch, now the five inch's default, Thomas More's Shop rebuilt again from Thomas's photos and markup with tubes to fly through and offices to fly, Thomas himself walking his shop, your quad from the pause, Multiplayer asking what to fly first, Mini games back on the cover, an arrow to the goats' garage, a sponsor's mark on the face of a gate you fly toward, the High preset's light and fixes pilots asked for. Chapter 12, Update 1.0.1, is 27 and 28 November: a steep low dive through the bottom of a gate that counts, white gates with the mark on the face you fly into, hosting a room in four presses with Back to your room on every menu, Leave room landing on the Multiplayer page, lesson 9-2 sending its Powerloop under the footbridge, and Get it on Steam. Chapter 13, Ten languages, is 17 to 29 November: the Steam edition in ten languages, a black cat hunting your quad in the three house yards, Thomas in a red flanno who says sorry when you hit him, RaceGOW6 Track 5 in the yards, combined gates and an Isometric GIF in the builder, and a 3D mode that asks first. Chapter 14, Build it, fly theirs, is 1 to 5 December: the Builder as the front page's fourth panel, Maps and Tracks made by pilots in Fly solo and Multiplayer, lesson goals with Show me, Angle or Acro explained, RaceGOW6 Track 6 in the yards, and the small fixes pilots wrote in about. Chapter 15, The North Pole, is 6 December: a snowy Freestyle map with a toy hall at whoop size, the flight line ribbon, flags that count when rounded wide and a Santa hat on every quad. Chapter 16, Race your own map, is 6 to 8 December: gates put in order in the map builder make a race, the black cat as a piece for maps, trick names on for everyone and 10-3 in either order. Chapter 17, Race your club, is 9 to 15 December: Clubs to race on one board by code, your best lap on every track card and a My times page, native Linux on Steam, and the small fixes pilots wrote in about. Chapter 18, Squadding Quads, is 15 to 18 December: two new official maps, an overgrown colliery and a field of old oaks, stars on every map with Most flown and Newest to sort by, Copy link on every picker, and Steam update 1.1.0 with filming any time, stock tunes from the pilots' tunes, a stick wizard that checks itself and fixes pilots wrote in about. A chapter is added for each release worth a story.

Read it at https://mathew-harvey.github.io/webFPVPatchNotes/ once GitHub Pages is serving `/docs`, or open `docs/index.html` in a browser.

## How it looks

The book is drawn the way the first screen of [webfpv.org](https://webfpv.org/) is drawn. A page is paper with its panels cut out of it, at the front door's margin, gutter and border (3.5, 2.2 and 0.65 per cent of the page's short side), with leaning cuts and panels that bleed off the edge. In the panels is the simulator itself, in its own colours, shot through its own renderer. Where the quad is alone the page is the front door's studio: paper for the ground and the sky, the quad with an ink line round it, and its shadow printed as a 45 degree dot tone. Titles and sound effects are lettered in the simulator's hand, drawn over the reader's own heaviest system font, so no font ships with the book. Focus lines and speed lines are still, drawn from a seed, never animated. The palette is the simulator's: cream, sakura, amber, mint, slate, ink.

On a wide window the book opens as spreads, the cover alone, and turns a leaf at a time. On a phone it is one page at a time. A click, a drag, a swipe, the arrow keys, space, Home and End turn it. Contents jumps to any page, and Read as text gives every word in reading order. The last page has the one link out, FLY NOW, to https://webfpv.org/sim/. The top bar also has an Instagram link to https://www.instagram.com/webfpv_org/, hidden on narrow screens like Full screen and Sound, and the no script text repeats it.

## The files

| Path | What it is |
| --- | --- |
| `docs/index.html` | The reader. |
| `docs/layout.js` | Page geometry: the cut tree, gutters, borders and bleeds. |
| `docs/chapters.js` | The book, as data. Every word on every page is here, tied to its panel. The comment at its top is the schema. |
| `docs/assets/chapters/<id>/` | The pictures, `@1x` and `@2x` WebP, each with a JSON sidecar saying which world, commit, camera and crop it came from. |
| `tools/shoot/` | The capture rig. `rig.js` runs the simulator in headless Chromium and holds a camera and a pose; `<id>.js` is a chapter's shot list; `run.js` shoots it. |
| `tools/ink/panels.js` | Frames into pictures: colour panels cut to their panel, paper panels composited with their dot tone. |
| `tools/check/` | `text.js` and `read.js`, below. |
| `STORY.md` | The interview, verbatim. |
| `STORYBOARD.md` | The page plan, and the source of every lettered line. |
| `RESEARCH.md` | Dates, commits and what the repositories say. |

## Add a chapter

1. Append one object to `CHAPTERS` in `docs/chapters.js`.
2. Write `tools/shoot/<id>.js`: a world for each place, and a shot for each panel with a picture.
3. Shoot and ink it, below.
4. Give every lettered line a row in the FACTS table in `STORYBOARD.md`, and run the checks.

## Shoot and ink

Raw frames go to `captures/`, which is not served and not committed. The simulator is read only: serve a checkout of it, and the rig points a browser at it.

```
cd ../WebFPVSimulator && PORT=8765 node scripts/serve.js
SIM_DIR=../WebFPVSimulator node tools/shoot/run.js c1
node tools/ink/panels.js c1
```

`run.js c1 p3 p4-a` shoots just those, and `--scale=0.4` shoots small for a first look. The front door's shot needs the site served too (`cd ../landingpage-WebFPVSimulator- && PORT=8766 node scripts/serve.js`, or `LANDING_URL`), and the board's is the live board. For a sandbox: `PW_CHROMIUM` names a Chromium, `THREE_DIR` a local copy of three@0.160.0 for a browser that cannot reach the CDN, and `SHOOT_GL=swiftshader` renders without a GPU. The rig needs Playwright (`npm install --prefix tools/survey`) and the ink step needs sharp (`npm install --prefix tools/ink`).

## Checks

```
node tools/check/text.js
node tools/check/read.js
```

`text.js` rejects an em dash, an en dash and CJK in the book and the docs, and checks that every page lays out, every panel has an alt, every picture is on disk, every word sits in a panel, and the book ends on its one link out. `read.js` opens the book in Chromium on a desk and a phone, walks every view, and fails on a picture that did not load, a page error or a page wider than the window. It leaves a screenshot of every view for a person to look at.

## Licence

The comic is CC BY-ND 4.0, copyright Mathew Harvey (andAgainFPV). See LICENSE. The simulator, the board and the site are separate GPL-3.0 programs and are not in this repository.
