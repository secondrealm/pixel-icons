# pixelicons.art

Private website preview based on the Pixel Icons v3.0.0 gallery. Run `npm start` with Node.js 22 or newer and open http://127.0.0.1:4185. Set PORT to use another loopback port. No package installation or cloud services are needed.

The preview and Vercel build use the same renderer. Run `npm run build:site` from the repository root to regenerate the website and standalone HTML. The local server generates downloads in memory at startup. Restart it after source changes.

- / opens the gallery. /icon/github opens a picker directly.
- /editor creates a blank design. /editor/pc opens a copy of PC.
- /my-icons and /collections use the current browser's local storage.
- /docs and /about cover usage, downloads and attribution.

Keep the same hostname and port to retain local designs. Export personal icons before changing origin. Public deployment, DNS and GitHub releases are separate steps.

Artwork © 2026 Eric Rhodes (Second Realm). See public/LICENSE.md for credits and terms.
