# Umang — 3D Developer Portfolio

A premium, responsive developer portfolio built with React, TypeScript, Vite, React Three Fiber, Drei and Framer Motion.

## Palette

- Moonlight: `#7B7B87`
- Buttercream: `#E1DBCA`
- Larkspur / dusty blue: `#CDD8E2`
- Pine Sprig: `#646E64`

## Run locally

1. Install Node.js (LTS recommended).
2. Extract this project.
3. Open the project folder in VS Code.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Personalize before publishing

Search the project for these placeholders and replace them:

- `hello@example.com` — your public contact email.
- `https://www.linkedin.com/in/umang-jangra-581176416/` — confirm your LinkedIn URL.
- Education details — add your expected graduation year if desired.
- Project links — replace placeholder repository links for BizPilot AI and the ESP32 GPS project with their exact repositories.
- Project status and descriptions — update them to reflect only features you have actually completed.

## Deploy

This is a standard Vite project. You can deploy it to Vercel, Netlify or Cloudflare Pages.

Build command: `npm run build`  
Output directory: `dist`

The 3D hero uses a live WebGL canvas. On older devices, performance may vary; the canvas uses a modest device-pixel-ratio cap to help.
