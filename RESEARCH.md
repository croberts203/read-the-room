# Adding research to Read the Room

The library is `research.js`. The page draws itself from that file, so adding a study means adding one object to the end of the list. Don't edit `index.html` to add a study.

**What belongs:** peer-reviewed research an ordinary person can use to negotiate, get a better job or price, stay calm, read people fairly, talk well or help someone. No stage magic. Nothing that teaches deceiving, manipulating or tracking people.

**Before adding a study**
1. Read at least its abstract, from PubMed, the publisher or an author's repository. Never write from memory or from a news story alone.
2. Take the DOI from that record. Check that the title, first author and year match.
3. Look for corrections, retractions, failed replications and newer meta-analyses. If a finding hasn't held up, say so and use `doubt`.
4. Check it isn't already here under another name.

**Fields**
- `strength`: `strong` (meta-analysis or major review), `good` (several studies or a sound trial), `early` (one small, indirect or survey study), `doubt` (hasn't held up).
- `claim`: the takeaway in under 90 characters. `found`: what they did and saw, in your own words, with no quotes from the paper. `use`: one thing to do. `limit`: the honest catch.
- `cite`: "Authors, year, Journal". `lessons` and `guides`: ids in `index.html` that it supports.

**Then** run `node tools/check-research.js --online`. It must pass before a push. Then run `node tools/build-pages.js` and commit the changed files in `how-to/` with it, so the search pages show the new study.

If a new study contradicts advice elsewhere on the site, correct that advice too.
