# Portfolio 2.0

Vite + TypeScript rebuild of christinenoh.com: left rail nav, a color slider (White → Cream → Sand → Terracotta → Charcoal → Black), a show-my-grid toggle and gesture mode.

## Run it

In Cursor's terminal:

```
cd v2
npm install        # first time only
npm run dev        # opens a local preview with live reload
```

## Edit content

All words, projects, Lab items and principles live in `src/data.ts`.
Add a project by adding one entry to the `projects` list.

## Files

- `src/data.ts`: all content
- `src/main.ts`: builds the page from the content
- `src/styles.css`: look and feel (dark and light colors are at the top)
- `src/tone.ts`: the color slider and its six color stops
- `src/controls.ts`: grid toggle and gesture mode
- `src/nav.ts`: left rail highlighting
- `src/motion.ts`: headline word fill, scroll reveals, video play/pause
- `src/clock.ts`: local time in the footer
- `public/assets`: a link to the main site's `assets` folder, so both sites share images
- `public/gestures.js`: a link to the main site's gesture mode script

## Project images

Homepage images live in `assets/stage/`. Each is a transparent "stage": the main screen plus one
detail card, with shadows built in. The page paints the panel color behind it, so one image works
in every color.

## Build

`npm run build` type-checks the code, then writes the finished site to `dist/`.
