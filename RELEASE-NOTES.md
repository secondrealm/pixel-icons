# Pixel Icons v3.0.0

Pixel Icons now includes **1,100 designs**, a searchable offline gallery and a 16 × 16 editor. Start with a blank canvas or open a copy of any icon. Your original library stays intact.

## What’s new since Volume 2

- Browse 17 categories and 81 subcategories. Search by name, keyword or emoji, then switch between grid, compact grid and list views.
- Save favorites and named collections, share links to individual icons and export a selection as a ZIP.
- Draw with seven tools, undo and redo, rotate, flip and check your work at actual size. My Icons autosaves personal designs in your browser.
- Choose Color, Mono or Invert. Export SVG or PNG at six sizes, or render SVG directly with the standalone JavaScript module.
- Explore the full deck of playing cards, the new Social & Platforms section and six web browsers. The total counts 1,047 primary icons, the heart suit and 52 cards once each.

## Upgrading from 128 icons

- **Removed artwork.** The baseball bat and its `baseball-bat` files were retired. Keep the old files if you still need that design.
- **Renamed artwork.** Norm is now PC. Use `pc` for new code. Existing `norm` paths, gallery links and module calls still resolve to PC. A few familiar designs, including Home, Globe and the baseball glove, have been redrawn.
- **Transparent monochrome.** White fills are now transparent. If you relied on an opaque white interior, check your backgrounds before replacing files. Invert renders the same pixels in white.
- **Organization.** The former volume previews have been replaced by a single specimen sheet and new gallery and editor previews. Update links to the old four preview PNGs. Use `category` and `section` for gallery grouping. Index all designs with both `icons.json` and `cards.json`, or combine `pixelNames` and `pixelVariants` in JavaScript.

## Choose a download

| File | Contents |
| --- | --- |
| `pixel-icons-v3.0.0.zip` | Complete project including gallery, editor, module, assets, source, documentation and licenses |
| `pixel-icons-assets-v3.0.0.zip` | All 1,100 designs in color and mono as SVG and PNG at 16, 32 and 64 pixels, including individual cards |
| `pixel-icons-v3.0.0.html` | Self-contained gallery and editor. Download and open in a browser |
| `pixel-icons.mjs` | Standalone browser and Node.js module with no runtime dependencies |
| `SHA256SUMS.txt` | Checksums for the four downloads |

If you use GitHub’s automatic source archive, open `index.html`. The gallery and module include the full deck. For pre-rendered card files choose the assets ZIP.

Collections and personal icons are stored in the browser for the current origin. Export your designs before clearing site storage or moving to another device. Clipboard features depend on browser support and permissions.

Artwork by Eric Rhodes (Second Realm), CC BY 4.0. Code under MIT. Help Menu Ink Black under SIL OFL 1.1. Unicode search data under the Unicode License v3. Brand marks are unofficial and remain the property of their owners. See the [licensing details](https://github.com/secondrealm/pixel-icons/blob/v3.0.0/LICENSE.md).
