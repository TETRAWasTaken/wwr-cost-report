# ICV-19 Cost Report — Wrench Wielders Racing

A scroll-driven, 3D interactive cost report for an FSAE car. As the visitor
scrolls, a fixed 3D camera flies around the car — chassis, powertrain,
suspension, brakes, electronics, aero — while each part's costing appears
next to the exact area of the car it belongs to. Built with **React +
TypeScript + Vite + react-three-fiber**.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
```

## Add your real 3D model

Drop your car export at:

```
public/model/car.glb
```

It's picked up automatically — no code changes required. Until you add it,
the site renders a procedural stand-in car (built from primitives, grouped
by cost category) so everything works out of the box. See
`public/model/README.md` for orientation/scale/compression tips.

## Edit the costs

Everything — team name, categories, parts, unit costs, and the camera
angle used to "zoom into" each category — lives in one file:

```
src/data/costData.ts
```

Each category has a `cameraPos` / `cameraTarget` pair (in the same world
units as your GLB). Change the parts list, quantities, and unit costs and
every total, odometer, and the summary chart update automatically.

## Project structure

```
src/
  data/costData.ts          all cost + camera data
  hooks/                     scroll-timeline store + count-up animation
  components/
    Scene/                   3D: canvas, camera rig, car model, placeholder car
    HUD/                     top bar, sector nav, reticle overlay
    Sections/                Hero, per-category section, Summary
```

## Build for production

```bash
npm run build      # outputs to dist/
npm run preview    # serve the production build locally
```

## Deploy

`dist/` is a fully static site — deploy it anywhere:

- **Vercel**: `npx vercel --prod` (framework preset: Vite)
- **Netlify**: drag-and-drop the `dist/` folder onto Netlify, or
  `netlify deploy --prod --dir dist`
- **GitHub Pages**: push `dist/` to a `gh-pages` branch, or use the
  official `actions/deploy-pages` workflow
- Any static host (S3 + CloudFront, Cloudflare Pages, Render, etc.) — just
  serve the `dist/` folder

No server, database, or environment variables required.

## Tech

- React 18 + TypeScript + Vite
- react-three-fiber + drei (Three.js) for the 3D scene
- Plain CSS (no framework) for the motorsport HUD styling
- Google Fonts: Orbitron (display), Titillium Web (body), Share Tech Mono
  (telemetry/data readouts)
