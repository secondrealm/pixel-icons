# pixelicons.art

Private website preview based on the Pixel Icons v3.0.0 gallery. Run `npm start` with Node.js 22 or newer and open http://127.0.0.1:4185. Set PORT to use another loopback port. No package installation or cloud services are needed.

The server uses the gallery HTML and data in public/pixel-icons.html, with separate website routing, typography and scripts in src/. The offline gallery bundled here also uses system fonts. The upstream Pixel Icons release is independent. The server exposes only the listed routes and downloads and sends a noindex header during local development.

- / opens the gallery. /icon/github opens a picker directly.
- /editor creates a blank design. /editor/pc opens a copy of PC.
- /my-icons and /collections use the current browser's local storage.
- /docs and /about cover usage, downloads and attribution.

Keep the same hostname and port to retain local designs. Export personal icons before changing origin. Public deployment, DNS and GitHub releases are separate steps.

Artwork © 2026 Eric Rhodes (Second Realm). See public/LICENSE.md for credits and terms.
