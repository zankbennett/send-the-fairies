# Send the Fairies

A slingshot game about a week in the dust. Fling fairies, speakers and disco balls at more than ninety parties, collect odd things, and get everyone home.

**Adults only (18+).** Swearing, booze and filthy humour. No nudity. It's an affectionate parody, not affiliated with any event, camp or artist in it.

Plain HTML, canvas and JavaScript. All the art is drawn in code and all the music is played live by a small synth. Physics by [matter.js](https://brm.io/matter-js/) (MIT).

## Run it

    npm start

Then open http://localhost:4173. Nothing to install. Edit a file and reload.

## Ship it

Make a branch, open a pull request, merge it. GitHub checks every pull request, and merging to `main` puts the game live at https://send-the-fairies.web.app.

    npm run build     # the same check and build GitHub runs
    npm run deploy    # deploy by hand, if you ever need to

## Where things are

| Files | What's in them |
| --- | --- |
| `index.html` | Page, styles, and the order the scripts load in |
| `game.js` | Physics, input, drawing loop, moving between parties |
| `stages.js`, `more.js`, `extra.js`, `acts*.js`, `heart.js`, `vets.js` | The parties |
| `art.js`, `scenes.js`, `detail.js` | People, props and backgrounds |
| `order.js`, `hunt.js`, `loot.js` | The week, the map and the finds |
| `who.js`, `hats.js`, `wear.js`, `story.js`, `years.js` | Characters, camp, and what carries over to next year |
| `lines.js`, `jokes-*.js`, `vary.js` | Signs, chatter, jokes for each place, and twists |
| `weather.js` | Weather that carries across parties |
| `tunes.js`, `audio.js` | The songs, and the synth that plays them |

All scripts share one global scope, so top-level names must be unique. `npm run check` catches clashes.

## Rights

Code, art and songs © Zank Bennett. All rights reserved, except matter.js.
