# IgnitionSync React Website

A Vite + React conversion of the supplied IgnitionSync landing page. The complete visual design, embedded engine/schematic assets, canvas effects, waitlist UI, diagnostic modal, and scroll animations are preserved.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Structure

- `src/App.jsx` — React application shell and runtime bootstrapping
- `src/landingMarkup.js` — preserved landing-page markup
- `src/legacyRuntime.js` — original animation and interaction runtime, mounted after React
- `src/App.css` — complete responsive styling
- `public/assets/` — 17 extracted high-resolution embedded assets
- `docs/original-ignitionsync-landing.html` — untouched source file

## Recommended next refactor

The app is fully runnable now. For long-term development, progressively move each section into its own React component while keeping visual regression screenshots. Start with `Navigation`, `Hero`, `VehicleExplorer`, `SystemSchematic`, `DiagnosticDemo`, `Benefits`, and `Waitlist`.
