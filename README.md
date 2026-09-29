![Foodieland](docs/screenshot.jpg)

# Foodieland

A recipe site layout: a hero banner, recipe cards with filters, a daily picks slider and a
subscribe form. Built with JSX without React, on the
[friendly-frontend-starter](https://github.com/AleksanderLamkov/friendly-frontend-starter)
toolkit, and Minista as the static site generator.

This is a markup training project, built from a video tutorial in February–March 2026 to
practice layout and componentization, not an original design. The text and photos are the
tutorial's placeholder content.

## What you can do

Open the home page for the hero recipe, a row of categories, a filterable recipe grid and a
slider of daily picks pulled from Instagram-style cards. The burger menu collapses the header
navigation on narrow screens. "About us" has its own page.

## How it works

### JSX without React

Minista renders `.jsx` files to static HTML at build time; there is no client-side React runtime.
Each UI piece is a folder under `src/components/` or `src/sections/` with its own `.jsx` and
`.scss`, exported through an `index.js`, so a page just imports and composes them.

### Data as JSON

The category list, the recipe grid and the daily picks each read from a `data.json` file next to
their component (`src/sections/*/data.json`), rather than being written into the markup, so
swapping the content means editing JSON, not JSX.

### Interactive bits

A handful of small vanilla JS modules in `src/modules/` run in the browser after the static HTML
loads: `OverlayMenu.js` drives the burger menu, `Slider.js` wraps Swiper for the daily-picks
carousel, and `InputMaskCollection.js` formats the subscribe form's input with imask.

## Run locally

```bash
git clone https://github.com/murpiano/foodieland.git
cd foodieland
npm install

npm start          # Minista dev server
npm run lint:js    # ESLint
npm run lint:css   # Stylelint
npm run format     # Prettier check
npm run build      # static build into dist/
```

There are no tests and no CI.

## Where things live

```text
src/
├── components/   small reusable pieces: button, card, field, logo, slider
├── layouts/      header, footer, page content wrapper
├── sections/     page sections, each with its own data.json where it has one
├── pages/        the routes Minista turns into HTML
├── modules/      vanilla JS run in the browser: menu, slider, input mask
└── styles/       SCSS variables, mixins and globals
```

## Rough edges

- `npm run build` fails: Minista's image step errors on one image with a reported width of 0.
  `npm start` is unaffected, since it serves images without the build-time resize.
- `npm run format` reports 43 files not matching Prettier; the project was built without running
  it along the way.
- All recipe and author content is the tutorial's placeholder text and stock photos.

---

<sub>[Bogdan Trotsenko](https://github.com/murpiano) · [murpiano](https://github.com/murpiano) · [Telegram](https://t.me/murpiano)</sub>
