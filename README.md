# Refactor to modern JavaScript

Class session: Week 5, Day 3 (Wednesday): ES6+ Features (Destructuring, Spread/Rest, Template Literals)

## What it does

- **`day3.js` (Parts 1–2):** destructuring drills (arrays, objects, renaming, defaults, nested values, function parameters, swapping) and spread/rest drills (merging arrays and objects, removing a property without `delete`, immutable task helpers, and `average(...nums)`).
- **Vite page (Part 3):**
  - `src/data.js` exports 6 products, `src/templates.js` exports a `productCard` template, and `src/main.js` renders the cards in a Tailwind grid.
  - A small to-do list: add, tick as done and delete tasks. Tasks are saved in localStorage through `src/storage.js`, and every update makes a new array with spread, `filter` or `map`.

## How to run

Drills (Node.js 22 or newer):

```bash
node day3.js
```

Web page:

```bash
npm install
npm run dev
```

Then open the link Vite prints (usually http://localhost:5173).

## Author

Teta Aline
