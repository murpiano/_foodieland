# Foodieland

[Русский](README.md)&emsp;English

<img src="docs/screenshot.jpg" width="100%" alt="Foodieland recipe-site layout in a browser">

---

Foodieland is a recipe-site layout for the browser, built while I independently learned frontend markup from video tutorials. It is kept as a self-study project showing my practice with responsive layouts and reusable components.

[![CI](https://github.com/murpiano/_foodieland/actions/workflows/check.yml/badge.svg)](https://github.com/murpiano/_foodieland/actions/workflows/check.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-informational)](LICENSE)

[What you can do](#what-you-can-do)&emsp;[How it works](#how-it-works)&emsp;[Install](#install)&emsp;[Testing](#testing)&emsp;[Rough edges](#rough-edges)

## What you can do

- Explore the recipe hero, category cards, recipe grid, and daily-picks layouts.
- Try the carousels and the mobile navigation menu.
- Inspect the sample subscription form and its masked input.
- Browse the home page and the separate About page scaffold.

## How it works

### Learning background

I built this project independently from a video tutorial in February–March 2026 to practise markup, responsive styling, and component composition. The layout is a tutorial exercise, not an original design; its text and photographs are sample content.

The project uses Aleksander Lamkov's [friendly-frontend-starter](https://github.com/AleksanderLamkov/friendly-frontend-starter). The starter's existing MIT license and copyright notice are preserved. This repository is a learning example, not a finished recipe service.

### Static pages and reusable components

Minista turns JSX into static HTML at build time, without a client-side React application. Components and sections pair JSX with SCSS; recipe and category content comes from nearby JSON files. Small JavaScript modules handle the mobile menu, Swiper carousels, and an IMask input.

The home page, About scaffold, and a 404 page live in `src/pages/`. There is no backend, account system, recipe search, or subscription delivery.

## Install

### For users

Run the project locally using the developer instructions below, then open the address printed by the development server. The interface and sample content are in English. Forms and navigation include unfinished tutorial elements.

### For developers

Use Node.js 22 and npm.

```bash
git clone https://github.com/murpiano/_foodieland.git
cd _foodieland
npm ci
npm start
```

The default development address is `http://localhost:5173/`. To build and preview:

```bash
npm run build
npm run preview
```

The static output is `dist/`. The current configuration expects deployment at the website root.

## Testing

```bash
npm run lint:js
npm run lint:css
npm run format
npm run build
```

GitHub Actions runs the JavaScript and stylesheet linters and builds the site. There is no automated test suite. Browser checks cover loading the home page and About scaffold. The existing stylesheet linter reports warnings, and the formatting check still reports differences in the tutorial source.

## Rough edges

- Recipes, authors, photographs, and other content are tutorial placeholders.
- Recipes, Blog, and Contact navigation targets do not have implemented pages; About is a scaffold.
- Recipe filtering, subscriptions, and other service-like controls are not backed by application logic or a server.
- Formatting differences and stylesheet warnings remain in the original exercise code.

---

<a href="https://github.com/murpiano"><img src="resources/murpiano-signature.gif" alt="Authored by murpiano" height="95"></a>
