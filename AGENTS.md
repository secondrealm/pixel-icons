# Pixel Icons for coding agents

## Adding icons to another project

1. Inspect the app’s existing icon component, build system, theme and accessibility conventions. Keep the change scoped to the requested icons. Ask before replacing other artwork or migrating an icon library.
2. Reuse the project’s copy of Pixel Icons if present. Otherwise save [pixel-icons.mjs](https://pixelicons.art/pixel-icons.mjs) in the project using its normal vendor directory. The ES module has no dependencies. Keep its MIT notice. Use a matching tagged release if the project pins dependencies.
3. Import `pixelIcon` and use `pixelNames` to check IDs. The [catalog](icons.json) also lists names. Never invent a package name or import a remote script at runtime.
4. Render the returned SVG string through the project’s trusted SVG rendering path. Choose IDs and options from trusted values. Never inject arbitrary user HTML. A personal design supplied as SVG is a separate asset and has no public library ID. Check its contents before embedding it.
5. Match the requested size and variant. Use 16, 32 or 64 px when no size is specified. Keep the transparent background. Use one variant at a time.

```js
import { pixelIcon, pixelNames } from './pixel-icons.mjs'

pixelIcon('pc', { size: 32 })
pixelIcon('search', { mono: true })
pixelIcon('search', { invert: true })
pixelIcon('heart', { color: '#b81237', label: 'Favorite' })
```

Decorative icons are hidden from assistive technology by default. Give icon-only controls an accessible name on the control. Use `label` for meaningful standalone images. Check contrast on the actual light and dark backgrounds. Invert draws white pixels.

## Credit and verification

Include a visible credit in the app’s credits, about page or equivalent. For example, [Pixel Icons](https://pixelicons.art/) © 2026 Eric Rhodes (Second Realm) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Describe modifications such as recoloring or remixing. Check [LICENSE.md](LICENSE.md) for brand marks and other terms.

Run the host project’s relevant checks. Verify the requested icon renders at the intended size, remains clear on mobile and preserves keyboard behavior. Report changed files, attribution location and any unverified results.

## Working on this repository

Edit the gallery template and styles in `source/` and client behavior in `website/src/`. The general prompt comes from the Use with an agent section of README.md. Keep the online and offline gallery in sync. Run `npm run build:site` for gallery changes or `npm run build` for artwork changes, followed by `npm test`. Check both the website and standalone index.html. Do not hand-edit generated output.
