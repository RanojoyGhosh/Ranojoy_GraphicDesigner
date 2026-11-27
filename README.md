# Ranojoy Ghosh — Graphic Designer Portfolio

Live: https://ranojoyghosh.github.io/Ranojoy_GraphicDesigner/

Same code and style as the video editing portfolio (https://ranojoyghosh.github.io/Ranojoy_VideoEditor/),
with graphic design content. React + framer-motion + GSAP, deployed to GitHub Pages by GitHub Actions.

## Run locally

```bash
yarn install
yarn start        # http://localhost:3000
yarn build        # production build in /build
```

## Change text

All copy is listed in `content.md`. Most of it lives in `src/lib/data.js` (projects, services, audiences,
process, FAQ, testimonials); headings live in the matching component in `src/components/`.

## Add or replace a design

1. Put the full design in `public/assets/designs/work-0X.jpg` (long side about 1800 px).
2. Put the card image in `public/assets/posters/work-0X.jpg` and `.webp` (720×1280, the phone-frame card).
3. Add or edit the matching entry in `PROJECTS` in `src/lib/data.js`.

## Change the WhatsApp number

Edit `WA_NUMBER` in `src/lib/data.js`.

## Deploy

Push to `main`. The workflow in `.github/workflows/deploy.yml` builds and publishes to GitHub Pages
(repo Settings → Pages → Source: GitHub Actions, one time).
