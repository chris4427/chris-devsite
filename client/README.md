# Chris Ray portfolio

Run `npm ci` and `npm run dev` in this directory. Run `npm run build` for a static build in `dist`. The host must serve index.html on client-side routes.

Without VITE_API_URL the site reads the repository's projects and article from src/api/content.json. Set VITE_API_URL to the Express origin (without a trailing slash) to load updates from the API at build-configured URLs. Set it to an empty string for same-origin requests through the local Vite proxy. The snapshot also covers transient API outages.

The forest artwork lives in public/forest.webp and public/sprig.svg. The canvas effect in src/components/Leaves.tsx responds to clicks and taps, and traces project symbols on hover and keyboard focus. Motion respects the system reduced-motion preference.
