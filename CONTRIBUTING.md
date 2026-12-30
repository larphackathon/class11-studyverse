# Contributing

Thank you for helping students learn. The most useful thing you can send is a correction.

## Found a mistake?

Open an issue with the **Content mistake** form. Say which subject and topic, what is wrong, and what your textbook says. You don't need to know any code.

## Want to change something?

1. Make a copy of the project and open `index.html`.
2. Make your change. [docs/ADDING-CONTENT.md](docs/ADDING-CONTENT.md) explains the lesson format.
3. Run `node tests/make-sw.js`. This updates the offline copy, and it is needed after any change to the site.
4. Run `npm test`. Everything must pass.
5. Open a pull request and say what changed and why.

## Rules for content

- Stay inside the CDC Grade 11 curriculum.
- Use your own words. Don't copy from textbooks, booklets, past papers or other sites.
- Use short sentences and simple English.
- Give a reason for every wrong option in a quiz.
- Check every number twice, by two different methods if you can.

## Rules for code

- Plain JavaScript, no runtime packages.
- It must work on a 320-pixel-wide phone, with a keyboard, in light and dark colours, and offline.
