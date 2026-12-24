# Pixel Icons

128 little icons for the World Wide Web.

Drawn on a 16 × 16 grid in sixteen collections across two volumes. Every icon comes in color and monochrome, with transparent backgrounds and crisp edges.

![Volume 2](pixel-icons-2.png)

[Volume 2 monochrome](pixel-icons-2-mono.png)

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

The build regenerates the artwork, icon index and standalone gallery. Tests check that each style has 128 distinct images and that every PNG matches the corresponding SVG at its export scale. The specimen sheets use the gallery views `#print`, `#print-mono`, `#print2` and `#print2-mono`.

## Credits and licensing

Originally designed for The Help Menu by Eric Rhodes (Second Realm).

| Component | License |
| --- | --- |
| Icons in all formats | [CC BY 4.0](LICENSES/CC-BY-4.0.txt) |
| Code and gallery software | [MIT](LICENSES/MIT.txt) |
| Help Menu Ink Black | [SIL OFL 1.1](fonts/HelpMenuInk-OFL.txt) |

Copy this credit for unmodified icons. If you adapt them, add a short description of your changes.

```markdown
[Pixel Icons](https://github.com/secondrealm/pixel-icons) © 2026 Eric Rhodes (Second Realm), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
```

See [licensing details](LICENSE.md) for the scope of each license.
