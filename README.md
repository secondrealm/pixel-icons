# Pixel Icons 3.1

**1,100 little icons for the World Wide Web.** Browse the collection, draw your own on a 16 × 16 grid and export exactly what you need. Everything runs in your browser, even offline.

[**Browse the gallery**](https://pixelicons.art/) · [Open the editor](https://pixelicons.art/editor) · [Use in code](https://pixelicons.art/docs) · [GitHub release](https://github.com/secondrealm/pixel-icons/releases/tag/v3.1.0)

[![Pixel Icons 3.1, a selection of color and monochrome icons](previews/showcase-8c53ab61.png)](https://pixelicons.art/)

[Release notes](RELEASE-NOTES.md) · [Full specimen sheet](specimen.svg) · [Icon index](icons.json) · [Licensing](LICENSE.md)

## Start here

[Download the current offline gallery and editor](https://pixelicons.art/pixel-icons.html) and open the HTML file in your browser. No installation, account or build step is required.

- **Designers** can [download all 1,100 icons](https://pixelicons.art/pixel-icons-assets.zip), including all 52 playing cards and two Jokers. The ZIP includes color and mono SVGs and PNGs at 16, 32 and 64 pixels.
- **Developers** can [download the JavaScript module](https://pixelicons.art/pixel-icons.mjs) or [get the complete v3.1.0 project](https://github.com/secondrealm/pixel-icons/releases/download/v3.1.0/pixel-icons-v3.1.0.zip).
- **Attribution** · Artwork by Eric Rhodes (Second Realm) under CC BY 4.0. Credit the artist and indicate changes. Code is available under MIT. [License details](LICENSE.md)

All 1,100 icons are listed in `icons.json` and `pixelNames`. See the [upgrade notes](RELEASE-NOTES.md) for changes since 3.0.

| I want to… | Start with |
| --- | --- |
| Find an icon | Search by name, keyword or emoji. Try `retro`, `queen of hearts` or 💪 |
| Draw an icon | **Create an icon** opens a blank canvas |
| Customize a design | Open an icon and choose **Edit this icon** |
| Save a set | **Select** → **Save to collection** or **Review ZIP** |
| Use icons in a project | Copy an SVG or PNG, or import [pixel-icons.mjs](pixel-icons.mjs) |

## Use with an agent

Copy this prompt into your coding agent. For a specific icon, open it in the [gallery](https://pixelicons.art/), choose a size and color mode, then select **Use with an agent**.

```text
Add Pixel Icons to my project. Use https://github.com/secondrealm/pixel-icons and check AGENTS.md there for integration guidance if available.

Check how the project handles icons. Reuse or download https://pixelicons.art/pixel-icons.mjs and render inline SVGs with pixelIcon(). Show me one example using the 32 px PC icon. Ask before replacing existing icons.

Preserve accessible names and check light and dark themes. Credit Pixel Icons by Eric Rhodes (Second Realm) at https://pixelicons.art/ under https://creativecommons.org/licenses/by/4.0/ and note any changes. Tell me where you added the credit.
```

## Gallery

![Pixel Icons gallery with search, filters, view controls and navigation icons](previews/gallery-4f4b8aeb.png)

Browse 17 categories and 81 subcategories. Choose a subcategory directly or select a category first to narrow the list. Related filters reuse one entry per icon. For example, Ghost is filed under Halloween and also appears in Fantasy.

**Color** uses the original artwork. **Mono** uses a single ink on transparency. **Invert** turns that same ink white. Custom backgrounds only affect the preview. Choose a size of 16, 24, 32, 48, 64 or 128 pixels. Download SVG or PNG, or copy SVG, PNG, a data URI or JavaScript.

Use Grid for names, Compact grid for artwork only, or List for a side-by-side view. Size changes the gallery thumbnails independently of the export size. Category restores the original sections. A–Z and Newest show a single sorted gallery. Newest uses the historical source order within release batches where individual dates are unavailable.

Random picks from the current results. In the picker, use Prev and Next or the left and right arrow keys to step through those results. Related icons can take you outside the filter. Copy link shares the icon by its ID, for example [GitHub](https://pixelicons.art/icon/github). A local or private URL requires access to the same gallery. Copy PNG uses the chosen export size and transparent background. If clipboard access is unavailable, use the PNG download.

Open Collections in the picker to save or remove an icon. Use Select → Save to collection for a batch. The main Collections button lets you view, rename or delete a list. Saved collections, favorites, light or dark theme, view, size, sort, appearance, custom ink and preview settings are local to this browser and origin. Download ZIPs to keep copies of your selected artwork.

Press / to search, use the arrow keys to browse, Enter to inspect and Escape to close. Press F on a focused icon to toggle a favorite. Favorites stay in the current browser when local storage is available. Use Select to collect icons across searches and review the selection before downloading a ZIP. Everything works offline. The 16-pixel flags simplify emblems and use hatching in monochrome. The QR code is decorative.

## Pixel Editor

![The PC icon open in the editor with tools, palette and live previews](previews/editor-4d537e95.png)

Choose **Create an icon** or **Edit this icon**. The editor starts with a transparent 16×16 canvas or a copy of the original color artwork. The first edit creates a personal design in My Icons. Changes are saved in this browser as you go. Save returns to My Icons, and Duplicate starts another copy. Personal designs and collections stay on this device and origin. Export before clearing browser storage or changing devices.

Use Pencil (P), Eraser (E), Fill (F), Eyedropper (I), Line (L), Rectangle (R), or Circle (C). Right-click to erase. Use Ctrl/Cmd+Z to undo and Ctrl/Cmd+Shift+Z to redo. Above 100% zoom, select Pan to move across the canvas. The checkerboard represents transparency.

Download SVG or PNG, copy an SVG or PNG, or copy standalone JavaScript for an element with the ID `icon`. Copy PNG requires an available clipboard. My Icons also works with collections and batch ZIPs. Personal designs use a brightness threshold for the gallery's Mono and Invert previews. Editing and color exports keep the full original colors.

## Use in code

Save [pixel-icons.mjs](pixel-icons.mjs) beside your page and serve the folder over HTTP. The module works in modern browsers and Node.js and has no runtime dependencies. It returns a complete SVG string for each name.

```html
<button><span id="icon"></span> Search</button>
<script type="module">
  import { pixelIcon } from './pixel-icons.mjs'
  document.querySelector('#icon').innerHTML = pixelIcon('search', { size: 32 })
</script>
```

```js
import { pixelIcon, pixelNames } from './pixel-icons.mjs'

pixelIcon('dice-6', { mono: true, label: 'Rolled a six' })
pixelIcon('mosaic', { size: 32, className: 'view-icon' })
pixelIcon('home', { invert: true })
pixelIcon('home', { color: '#b81237' })
console.log(pixelNames) // All 1,100 icon IDs
```

The default size is 16. Multiples of 16 preserve sharp edges. Icons are decorative by default. Give a meaningful standalone icon a label and give every icon-only control an accessible name. Use the six die names from `dice-1` through `dice-6`.

## Use individual files

Each of the 1,100 icons has its own files. Copy the files you need from `color/` or `mono/`. Both contain `svg/`, `png-16/`, `png-32/` and `png-64/`.

```html
<a href="/notes"><img src="color/svg/note.svg" width="32" height="32" alt=""> Notes</a>
```

## Build locally

Use Node.js 22 or newer. The artwork lives in [draw.mjs](source/draw.mjs), [platforms.mjs](source/platforms.mjs) and [cards.mjs](source/cards.mjs). Edit [categories.mjs](source/categories.mjs) for gallery order and [keywords.json](source/keywords.json) for search terms.

```sh
npm ci
npm run build
npm test
```

The build generates the files, icon index, standalone module, gallery and specimen. Tests verify names, exports, rendered pixels, gallery coverage and duplicate designs.

## Social & Platforms

43 platform marks and the at sign are available in color, mono and inverted views. Try `pixelIcon('youtube')`, `pixelIcon('github')` or `pixelIcon('at-sign')`. These are unofficial pixel interpretations. Brand names and marks belong to their respective owners.

## Credit

[Pixel Icons](https://github.com/secondrealm/pixel-icons) © 2026 Eric Rhodes (Second Realm) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit the creator and indicate any changes. The software is licensed under MIT and Help Menu Ink Black under SIL OFL 1.1. See [LICENSE.md](LICENSE.md) for the full breakdown, including Unicode search data and third-party marks.

## Website

Run `npm start` with Node.js 22 or later to preview the website at http://127.0.0.1:4185.
Run `npm run build:site` to generate the static site in `dist/` and the standalone `index.html`.
The website and download share gallery markup, scripts, styles, and editor controls.
Re-download the HTML after an update. Saved icons and settings stay in the browser for each location. Vercel serves `dist/` and uses the rewrites in `vercel.json` for direct links. Run `npm run build` to rebuild both the library and the site.

### Discovery and attribution

Local builds use `website/snapshot.json` offline. Run `npm run refresh` to refresh it from the public Second Realm identity and project records, then rebuild and restart the preview. To test a local pair of `identity.jsonld` and `projects.jsonld` files, run `SECONDREALM_DIR=/path/to/files npm run build:site` in a scratch checkout. A successful refresh replaces the snapshot. A failed refresh stops the build and keeps the previous file.

Vercel builds refresh before rendering. Changes on Second Realm appear on the next successful Pixel Icons rebuild. Editing Second Realm alone does not trigger a build. Set `PIXEL_OFFLINE=1` to skip the hosted fetch. Visitors never fetch the records. The generated `.generated/icons.json` supplies the shared gallery body and page heads to `api/icon.mjs`. Run `npm run test:discovery` after building. The local preview keeps its noindex response header.

Docs and About generate Markdown from the same HTML. Keep the public field guide separate from repository instructions. When publishing a GitHub release, add its tag and actual publication time to the releases list in `website/discovery.mjs`.
