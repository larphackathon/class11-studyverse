<div align="center">

<img src="icons/icon-192.png" width="88" alt="">

# Class 11 Studyverse

**The whole NEB Class 11 course in one place: seven subjects, moving experiments, exam practice and a study plan.<br>Free, works offline, no login needed.**

[![Tests](https://github.com/larphackathon/class11-studyverse/actions/workflows/tests.yml/badge.svg)](https://github.com/larphackathon/class11-studyverse/actions/workflows/tests.yml)
![Dependencies](https://img.shields.io/badge/runtime_dependencies-0-2ea44f)
![Offline](https://img.shields.io/badge/works-offline-ffc233)
![Languages](https://img.shields.io/badge/English-with_Nepali_meanings-4d8dff)

[What it does](#what-it-does) • [Run it](#run-it) • [How it works](#how-it-works) • [Tests](#tests) • [Contribute](CONTRIBUTING.md)

<img src="docs/images/orbit.gif" width="640" alt="An experiment from the Gravitation chapter: raising a satellite makes it move slower and take longer to go round the Earth.">

<sub>A real experiment from the Gravitation chapter. Move the slider and the orbit, speed and period are worked out again at once.</sub>

</div>

## Why this exists

A Class 11 student in Nepal usually studies from thick books, scattered PDFs and long videos, on a phone, often with slow internet. This site puts the CDC syllabus into one small app that opens on any phone, explains in simple English with Nepali meanings one tap away, and makes you practise instead of only read.

## What is inside

| Subject | Topics | Lessons | Quiz questions | Exam questions | Experiments |
|---|--:|--:|--:|--:|--:|
| Physics | 27 | 225 | 910 | 229 | 27 |
| Chemistry | 17 | 158 | 678 | 143 | 17 |
| Biology | 18 | 156 | 628 | 174 | 18 |
| Computer Science | 18 | 129 | 585 | 168 | 18 |
| Mathematics | 25 | 157 | 693 | 217 | 25 |
| English | 44 | 501 | 817 | 187 | |
| Nepali | 26 | 182 | 631 | 131 | |
| **Total** | **175** | **1,508** | **4,942** | **1,249** | **105** |

There are also 5,035 flashcards, 1,060 answered doubts, 624 numericals, 115 balanced reactions, 79 memory tricks and links to 901 YouTube videos.

## What it does

### Learn by moving things

Every science, maths and computer topic has an experiment you can drag, with three goals to reach. The numbers on screen come from the real formulas.

| Lessons in small steps | Experiments | Mind maps |
|:--:|:--:|:--:|
| <img src="docs/images/phone-lesson.png" width="240" alt="A lesson on gravitational potential, shown one step at a time"> | <img src="docs/images/phone-lab.png" width="240" alt="The satellite experiment on a phone"> | <img src="docs/images/phone-map.png" width="240" alt="A mind map of the Gravitation chapter"> |

- **Notes** with a cover mode, so you can test yourself on each meaning
- **One page** summaries, also in a handwritten style that prints cleanly
- **Listen**: the phone reads a lesson aloud, as a teacher or as two friends talking
- **Tap for Nepali**: 554 difficult words show their Nepali meaning

### Practise the way memory works

- **Spaced review**: questions come back after 1, 3, 7, 16, 35 and 80 days
- **Mistake notebook**: each wrong answer is kept with the option you chose and the reason it is wrong
- **"I only guessed this"** button, so luck does not count as knowing
- **Code lab**: write C programs and web pages, and run them in the browser, even offline

### Get ready for the exam

| Questions by priority | Exam plan | Mock tests |
|:--:|:--:|:--:|
| <img src="docs/images/phone-priority.png" width="240" alt="Exam questions sorted by priority"> | <img src="docs/images/phone-plan.png" width="240" alt="The first step of the exam plan"> | <img src="docs/images/phone-mock.png" width="240" alt="The mock test page"> |

- **Exam plan**: answer five short steps and get a plan for every day. If you fall behind, tell it what changed and it plans again
- **Mock papers** in the NEB pattern, with marking points and written model answers
- **Questions by priority**, from the ones to do first to the extra ones

### Made for a phone

Installs like an app, works offline after the first full visit, has 10 colour themes and a focus timer, and respects reduced-motion settings.

<img src="docs/images/wide-subject.png" alt="The Physics page on a laptop, with a moving preview for every unit">

**Two-minute tour:** [watch the video guide](media/guide.mp4) (recorded before the exam plan was redesigned).

## Run it

There is nothing to install or build.

1. Download the project (**Code → Download ZIP**) or clone it:
   ```bash
   git clone https://github.com/larphackathon/class11-studyverse.git
   ```
2. Open `index.html` in a browser.

To try the installable, offline version, serve the folder instead:

```bash
npx serve .
```

You can host it anywhere that serves plain files, such as GitHub Pages, Vercel or Netlify.

## How it works

Plain HTML, CSS and JavaScript. No framework, no build step, no runtime packages.

```mermaid
flowchart LR
  D["data/<br>lessons, quizzes, answers"] --> U["js/unit.js<br>builds the topics"]
  S["js/sims*.js<br>105 experiments"] --> G["js/stage.js<br>runs an experiment"]
  U --> A["js/app.js<br>pages and progress"]
  G --> A
  P["js/plan.js<br>exam plan"] --> A
  C["js/minic.js<br>C interpreter"] --> K["js/code.js<br>code lab"] --> A
  A <--> L[("Progress saved<br>on the device")]
  A -. "optional" .-> F["js/sync.js<br>Google sign-in"]
  W["sw.js<br>offline copy"] --> A
```

A few parts worth a look:

- **[`js/minic.js`](js/minic.js)** is a small C interpreter written for this project. It runs beginner programs with arrays, strings, loops, functions, `printf` and `scanf`.
- **[`js/plan.js`](js/plan.js)** understands goals typed in ordinary words, using fixed rules. It uses no AI and sends nothing anywhere.
- **[`js/sims.js`](js/sims.js)** and its sister files draw every experiment on a canvas from real formulas.

Read more in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), or learn to add a lesson in [docs/ADDING-CONTENT.md](docs/ADDING-CONTENT.md).

## Tests

A wrong answer on a study site is worse than no answer, so the content itself is tested.

```bash
npm test                 # content, answers and the C interpreter (no installs needed)
npm install              # only for the browser tests
npm run test:pages       # opens the site in Chrome and uses it like a student
```

`npm test` makes about 727,000 small checks. For example, it solves the maths and physics drills again by a separate method, balances 626 chemical equations, and draws 16,405 different experiment settings.

## Privacy

- Progress stays on the student's own device. There are no ads and no tracking.
- Google sign-in, for using the same progress on two devices, is **switched off** in this repository. To use it, add your own Firebase project in `js/firebase-config.js` and publish `firestore.rules`.
- Personal notes and code never leave the device, even with sign-in on.
- Videos open on YouTube, which has its own privacy rules.

## Good to know

- This is an independent student project. It is not connected to NEB or CDC.
- The course follows the CDC Grade 11 curriculum. Computer Science follows the 2076 version, which uses C.
- Much of the content was written with the help of AI and then checked with the tests above. A subject teacher has not reviewed all of it, so trust your textbook and teacher first, and please [report mistakes](../../issues/new/choose).
- College homework booklets and past exam papers are not included, because their text belongs to others.

## Licence

No open-source licence has been chosen yet, so the code and lessons remain the owner's copyright. Please ask before reusing them. The fonts, Baloo 2 and Mukta, are under the [SIL Open Font License](fonts/LICENSE.txt).
