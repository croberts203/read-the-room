# Read the Room

A free website and installable app for practicing everyday psychology and negotiation: job offers, raises, prices, bills, hard conversations and helping others. A CDR Studios project.

- One static page (`index.html`) with no build step. It works offline once loaded.
- Research lives in `research.js`; see `RESEARCH.md` before adding to it.
- The AI plans and live practice call the `read-room-ai` Supabase edge function, which holds the API key, the rules and a daily limit (`READROOM_DAILY_CAP`, 400 by default). It stores a daily count only, never what visitors type. Inside Claude the page uses Claude directly.
- Progress stays in the visitor's browser. So do written plans they keep (`S.kept`). Anything new saved in `S` is cleared by Erase everything in About; leave private text out of the backup in `bcopy`. The camera coach runs on the device and records nothing.
- Face tracking uses [@vladmandic/face-api](https://github.com/vladmandic/face-api) (MIT, see `fa/LICENSE.txt`).

When you change the site, raise the version in the first line of `sw.js`.

Search pages: `how-to/` and `sitemap.xml` are made by `node tools/build-pages.js` from the situations and lessons in `index.html` and from `research.js`. Run it after changing any of those; never edit `how-to/` by hand. A new situation needs an address and title in that script.

Letters: `letters/templates.js` holds the fill-in letters, `letters/letter.js` runs the tool on each page, and `tools/letters-data.js` holds the advice and sources. The page folders in `letters/` are made by `tools/build-pages.js`, so never edit them by hand. A new letter goes in both data files, and in `LTR` in `index.html` for the situations it fits. State a rule or right only with an official page linked beside it.
