# Adding content

Each topic is one call to `U({...})` in a file in `data/`. This shortened example shows the shape. The best guide is a finished topic, such as `heat-temperature` in [`data/heat.js`](../data/heat.js).

```js
U({
  id: 'heat-temperature',
  title: 'Heat and temperature',
  code: 'CDC outcomes 9.1 to 9.3',
  out: 'What the student can do after this topic.',
  why: 'Why it matters in the exam.',
  s: [                                        // lessons
    { id: 'meaning', h: 'Heading', d: 'One line about this part.',
      k: [['Heat', 'Energy that flows because of a temperature difference.']],
      b: [['p', 'A paragraph.'], ['check', 0]] }   // check 0 = the first quiz question
  ],
  quiz: [ /* the right option is always written first; the site mixes them */ ],
  cards: [['Unit of heat in SI?', 'Joule']],
  exam: [ /* stem, parts, and marking points with marks */ ],
  doubts: [ /* question, search words, short answer, steps, full answer */ ],
  lab: { h: 'Title of the experiment', p: 'What to predict first.',
         v: [['c', 'Temperature', -100, 120, 1, 37, '°C']] }
         // name, label, minimum, maximum, step, start, unit
});
```

## Adding to a finished topic

Use these, so that students' saved answers stay with the right question:

| Call | Adds |
|---|---|
| `MCQ('topic-id', [...])` | More quiz questions |
| `MORE('topic-id', { s, quiz, exam })` | New lesson parts, placed with `after: 'part-id'` |
| `ORDER('topic-id', [...])` | The order of the parts |

## Adding an experiment

An experiment has a `lab` entry in its topic and a drawing with the same id in a `js/sims*.js` file. The stage is 480 × 320 units. The comment at the top of `js/sims.js` lists the functions it can have. Each experiment has three goals, and none may be true at the start.

## Writing maths and chemistry

- Powers and subscripts: `10^{-6}`, `V_{B}`
- Chemical formulas go between `~` signs: `~H2SO4~`
- Program code goes between backticks

## Before you finish

```bash
node tests/make-sw.js
npm test
```

The tests name the topic and the problem, for example a missing reason, an unbalanced equation or a goal that is already true.
