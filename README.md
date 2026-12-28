# Fourth & Forever

One football career, from signing day to the Hall of Fame vote. It runs in the browser, works on a phone and saves as you go.

**Play it:** https://zanierm.github.io/fourth-and-forever/

Pick one of six positions, choose a college, sit through draft night, then play season by season: contracts, injuries, the franchise tag, getting cut, and a title game where you call the last play. There are 111 story cards, so careers come out differently.

Every team, college, coach and trophy is made up. It isn't connected to any real league.

## Changing it

`index.html` is the whole game in one file. It's built from `src`, so make changes there and then run:

    node build.js

| File | What's in it |
| --- | --- |
| `src/data.js` | Teams, colleges, positions, pay and names |
| `src/engine.js` | The rules: ratings, seasons, the draft, contracts, the Hall of Fame |
| `src/cards.js` | The story cards and endings |
| `src/art.js` | Everything drawn: the stadium, helmets, shirts and field |
| `src/ui.js`, `src/style.css` | The screens |

Two checks, both with plain Node and nothing to install:

- `node test/sim.js 300 sensible` plays 300 careers in each position and prints how they went. That's how the difficulty was set.
- `node test/fuzz.js 2000` plays at random, looking for anything broken.

## Fonts

Alumni Sans Collegiate One and Libre Franklin, both under the SIL Open Font License. The licences are in `src/fonts`.
