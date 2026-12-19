# Portfolio

Run it with a local server (VS Code: Live Server). It uses ES modules, so opening index.html by double-click will not work.

## Folders

- `data.js` – all of your content (name, photo, skills, projects, links…)
- `css/` – styles split by area (base, header, hero, sections, files, overlay, extras, responsive)
- `js/main.js` – entry point
- `js/config/` – the list of file tiles and navigation items
- `js/components/` – small pieces of HTML (cards, tiles, section header, virus sprite)
- `js/sections/` – one file per page section
- `js/ui/` – behaviour (modal, toast, nav, scroll effects, typing, music, background)
- `js/utils/` – helpers (DOM, clipboard)

## Editing content

Everything lives in `data.js`. Optional settings: `photo`, `bg` (background image), `dim`, `music`, `cv`. Leave a setting as `""` to turn it off.
