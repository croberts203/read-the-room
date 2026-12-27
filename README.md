# Read the Room

A free website and installable app for practicing everyday psychology and negotiation: job offers, raises, prices, bills, hard conversations and helping others. A CDR Studios project.

- One static page (`index.html`) with no build step. It works offline once loaded.
- Research lives in `research.js`; see `RESEARCH.md` before adding to it.
- Progress stays in the visitor's browser. The camera coach runs on the device and records nothing.
- Face tracking uses [@vladmandic/face-api](https://github.com/vladmandic/face-api) (MIT, see `fa/LICENSE.txt`).

When you change the site, raise the version in the first line of `sw.js`.
