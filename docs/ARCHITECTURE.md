# How the site is built

The site is a single page. `index.html` loads plain scripts in a fixed order, and `js/app.js` draws a page for each address after the `#`, for example `#/physics/gravitation/gravitation/learn`.

## Folders

| Path | What is in it |
|---|---|
| `index.html` | The page frame and the list of scripts, in loading order |
| `data/` | All content: lessons, quizzes, exam questions, model answers, word meanings |
| `js/` | The program |
| `css/style.css` | All styles and the 10 colour themes |
| `fonts/`, `icons/`, `media/` | Fonts, app icons, the video guide |
| `tests/` | Checks, and the scripts that generate some data files |
| `sw.js` | The offline copy. Generated, so never edit it by hand |

Physics files are directly in `data/`. The other subjects have a folder each.

## The program

| File | Job |
|---|---|
| `unit.js` | Turns the short chapter files into full topics. Mixes quiz options in a fixed order and links Nepali meanings |
| `app.js` | Pages, search, quizzes, spaced review, mock papers, mistake notebook, saving |
| `stage.js` | Runs one experiment: animation, dragging, sliders, readings and goals |
| `sims.js`, `sims-chem.js`, `sims-bio.js`, `sims-comp.js`, `sims-math.js` | The 105 experiments |
| `graph.js` | Exact motion graphs |
| `map.js` | Mind maps |
| `play.js` | Sorting, matching, ordering and tracing activities |
| `code.js`, `minic.js` | Code lab and the C interpreter |
| `plan.js` | Exam plan |
| `study.js` | Colours, install button, focus timer and Listen |
| `sync.js`, `firebase-config.js` | Optional Google sign-in and progress sync |

## Saved progress

Progress is one JSON object in the browser's `localStorage`, under `neb11.v1`. When the site starts, damaged or old data is repaired. If it can't be read at all, it is kept aside and the last good copy is used.

Question ids are part of saved progress. **Never renumber or reorder existing questions**: add new ones at the end, or use `MORE` and `MCQ`, which give new ids.

## Offline copy

`node tests/make-sw.js` writes `sw.js` with a list of every file and a version made from their contents. A changed file gives a new version, and installed phones update on their next visit. The video guide is left out to keep the copy small.

## Optional parts

- `data/booklet/` and `data/pyq/` can hold a college booklet and past papers. They are not in this repository. The site and the tests work without them.
- Sign-in stays hidden while `apiKey` in `js/firebase-config.js` is empty. If you turn it on, publish `firestore.rules`, which lets each person read and write only their own record.
