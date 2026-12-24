# Pixel Icons

64 little icons for the World Wide Web.

Drawn on a 16 × 16 grid in eight collections. Every icon comes in color and monochrome, with transparent backgrounds and crisp edges.

![Pixel Icons color specimen](pixel-icons.png)

[Monochrome specimen](pixel-icons-mono.png) · [Icon index](icons.json)

## Browse and download

Download the repository ZIP, unzip it and open **index.html** in a browser. Choose Color or Mono and a format, then click an icon to save it. The gallery works offline.

## Use an icon

Copy the files you need from `color/` or `mono/`. Each folder contains `svg/`, `png-16/`, `png-32/` and `png-64/`. The filename stays the same across sizes.

```html
<a href="/notes">
  <img src="color/svg/note.svg" width="32" height="32" alt="">
  Notes
</a>
```

For the sharpest results, display icons at multiples of 16 pixels. Give icon-only controls an accessible name.

## Edit and rebuild

Use Node.js 22 or newer with npm. The drawings and palette live in [source/draw.mjs](source/draw.mjs).

```sh
npm ci
npm run build
npm test
```

The build regenerates the artwork, icon index and standalone gallery. Tests check that each style has 64 distinct images and that every PNG matches the corresponding SVG at its export scale. The two specimen sheets are snapshots of the gallery in its `#print` and `#print-mono` views.

## Credits and licensing

Originally designed for The Help Menu. The gallery uses Help Menu Ink Black under the [SIL Open Font License](fonts/HelpMenuInk-OFL.txt). That license applies to the font only. No public license has been selected for the icons.
