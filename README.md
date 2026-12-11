# Plural Pride Symbol

![The plural pride symbol, four overlapping purple circles, beside the words Plural Pride Symbol](og-image.png)

The plural pride symbol, originally created in October 2011 by Tracee of ouregaiya and/or Iris of Astraea. This design is copyright-free, with no registration or trademark, free and open for use by all pluralfolk.

This repo has the symbol as an SVG, a favicon SVG that turns white in dark mode, and PNGs in black and white, on transparent or solid backgrounds.

[The page](https://www.druewilding.com/plural-pride/) explains how to use it, and lets you make it in your own colour. It uses [klods-css](https://www.druewilding.com/klods/).

## Running it locally

```sh
npm install
npm run dev
```

Then open http://localhost:8076.

Before committing, check the code with:

```sh
npm run lint:check
npm run format:check
npm run package:lint
```

`npm run lint` and `npm run format` fix what they can.

## Releases

[release-please](https://github.com/googleapis/release-please) makes releases from conventional commits, and each release deploys itself to GitHub Pages. Merging to main deploys nothing until there's a release. The workflows are shared, from [druewilding/workflows](https://github.com/druewilding/workflows).
