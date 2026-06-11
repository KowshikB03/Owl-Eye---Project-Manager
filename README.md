# OWL EYE — Project Command Center

A single-page React dashboard with four owl-eye semicircle tabs: Activities, Calendar (empty), Team Members, and Budget (pie chart). All data is editable in the browser and persists to localStorage. No backend, no login.

## Run locally
```bash
npm install
npm run dev
```
Open the printed URL (usually http://localhost:5173).

## Build for production
```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build
```

## Editing data
Everything is editable from the UI (add / edit / delete on every tab; drag the budget %s). Changes save to your browser's localStorage under the key `owleye_data_v1`. The **Reset data** button restores the original values.

The original seed values live in `src/data/seedData.js` — edit that file if you want to change the defaults shipped to every visitor.

## Deploy to Netlify
See the deployment steps provided with this project. `netlify.toml` and `public/_redirects` are already configured for SPA routing.
