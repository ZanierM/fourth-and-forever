# Fourth & Forever

One football career, from signing day to the Hall of Fame vote. It runs in the browser, works on a phone and saves as you go.

**Play it:** https://zanierm.github.io/fourth-and-forever/

Pick one of six positions, choose a college, sit through draft night, then play season by season: contracts, injuries, the franchise tag, getting cut, and a title game where you call the last play. There are 110 story cards, so careers come out differently.

The teams and colleges are real, as they stood for 2026: all 32 in the NFL and 135 colleges. The players, coaches, bowls and trophies are made up. None of it is connected to, or approved by, any league, club or school.

All 32 NFL and 135 college team logos are included offline. Under "Team logos" on the title screen you can override individual logos with your own files. They stay on your device. Restoring the built-in logos clears those overrides.

Team artwork belongs to the respective clubs and schools. Images are sourced from ESPN’s team directory, with individual source URLs in `src/art.js`.

## Playing without a connection

Do this once, while you're online: open the game in your phone's browser, add it to your Home Screen, and open it from there. When the title screen says there's a copy on this device, it's ready for airplane mode.

On an iPhone, the Home Screen version keeps its own save, so start your career there. A career you've started in Safari won't carry over.

## Changing it

`index.html` is the whole game in one file. It's built from `src`, so make changes there and then run:

    node build.js

| File | What's in it |
| --- | --- |
| `src/data.js` | Teams, colleges, positions, pay and names |
| `src/engine.js` | The rules: ratings, seasons, the draft, contracts, the Hall of Fame |
| `src/cards.js` | The story cards and endings |
| `src/art.js` | Everything drawn: the stadium, helmets, shirts and field |
| `src/ui.js`, `src/style.css` | The screens, and the logo loader |
| `sw.js`, `manifest.webmanifest`, `icon-*.png` | What lets it go on a Home Screen and open without a connection |

Two checks, both with plain Node and nothing to install:

- `node test/sim.js 300 sensible` plays 300 careers in each position and prints how they went. That's how the difficulty was set.
- `node test/fuzz.js 2000` plays at random, looking for anything broken.

## Fonts

Alumni Sans Collegiate One and Libre Franklin, both under the SIL Open Font License. The licences are in `src/fonts`.
