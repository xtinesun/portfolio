# Portfolio 2.0

Vite + TypeScript rebuild of christinenoh.com. Dark by default, with a light mode toggle.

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
- `src/theme.ts`: dark/light toggle
- `src/nav.ts`: pill nav highlighting
- `src/motion.ts`: fade-ins and video play/pause
- `src/clock.ts`: local time in the footer
- `public/assets`: a link to the main site's `assets` folder, so both sites share images

## Build

`npm run build` type-checks the code, then writes the finished site to `dist/`.
