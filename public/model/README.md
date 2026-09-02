Drop your real car export here as:

    car.glb

The site will automatically pick it up (public/model/car.glb) — no code
changes needed. Until then, it renders a procedural stand-in car built
from primitives, grouped by cost category, so the whole scroll experience
already works end to end.

Tips for the real export:
- Keep it under ~15-20MB (run it through gltf-transform / Draco / meshopt
  compression if it's larger — glTF-Transform CLI: `gltf-transform optimize
  car-raw.glb car.glb`).
- Orient it so the car's length runs along the Z axis, nose toward +Z,
  roughly centered at the origin, sitting on the ground plane (y = 0).
  This matches the camera keyframes in `src/data/costData.ts`.
- If your real model's scale/position differs, adjust `cameraPos` /
  `cameraTarget` per category in `src/data/costData.ts` — those are the
  only numbers that need to change.
