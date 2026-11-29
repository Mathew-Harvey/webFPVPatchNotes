# Release notes, 17 November to 29 November 2026

Written from what reached `main` of the simulator after Chapter 11's notes ended at d2a2855 that Update 1.0.1's notes (`RELEASE-NOTES-1.0.1.md`) did not hold, read on 30 November 2026 up to 0bc49a3. Times are Perth time (AWST). The simulator is `Mathew-Harvey/WebFPVSimulator`.

The book's version of these notes is chapter 13, Ten languages, in `docs/chapters.js`. Every bullet ends with where it came from.

## Languages

- **Ten languages in the Steam edition (28 and 29 November).** English, Simplified Chinese, Japanese, Korean, Hindi, Spanish, Brazilian Portuguese, German, French and Russian. Every line is translated, the lessons and the flight's own words too. It starts in your Steam language, and Settings has a Language row. The browser game stays in English. Simulator commits 124d8358, a56b3001, 3532495d, 8ac8df1a and ec1717b3.

## The yards and the shop

- **The yard cat (21 November).** A black cat in the three house yards hunts your quad wherever the track goes: it stalks, ducks under you, bats, pounces and leaps with its paws up, never touches you, and bolts when chased. Simulator commits 975f9bf7 to 6ca047b8.
- **RaceGOW6 Track 5 (21 November).** The track in the three house yards, in place of Track 4, with stacks of its own. Simulator commit 9e3b3a3e.
- **Thomas (17 and 18 November).** He wears a red flanno, and he is solid: fly into him and he says sorry, every time. Simulator commits a0dd4e82 and 4039292d.

## The track builder

- **Combine into one gate (22 November).** Two selected gates become one gate that scores both openings, once a lap; Split apart undoes it. Simulator commit b3de778c.
- **Isometric GIF (21 November).** The GIF export has an Isometric view. Simulator commit fcb981b4.

## Fixes and the rest

- **3D mode asks first (25 November).** A press on 3D mode while it is off asks Turn on 3D mode?, with Keep it off lit. Simulator commit cb65da23.
- **Three new songs (20 November).** Piano Hook, Piano Hook in the Rain and Shave and a Haircut Hoedown. Simulator commit dd7d6f2e.
- **The start block's pitch (20 November).** A landing off the start block no longer draws the quad nose down on flat ground. Simulator commit f7f040b1.
- **Throttle as yaw (23 November).** The radio check says throttle and yaw are swapped only when both sticks show it. Simulator commit 83bcb5f5.
- **Wall bounces (24 November).** Pressed against a wall, the bounce count goes up by one. Simulator commit 3a9ff290.
- **Flight feel reports (29 November).** A Flight feel report from the bug form carries your tune. Simulator commit 597ee7d6.
