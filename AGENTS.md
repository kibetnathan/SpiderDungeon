# AGENTS.md (SpiderDungeon)

Repo: small browser game (canvas) built with Vite + TypeScript (ES modules).

## Setup / run (verified)
- Node-based project (`package.json`). Install deps: `npm install`
- Dev server (Vite): `npm run dev`
- Type-check + production build: `npm run build` (runs `tsc && vite build`)
- Preview built output: `npm run preview`
- No lint script, no test script, no format script defined in `package.json`.

## Entry points and wiring (don’t guess)
- HTML entry: `index.html` loads the app via `<script type="module" src="/src/main.ts"></script>` (canvas is `<canvas></canvas>`).
- Main runtime code is currently in `src/main.ts` (game loop, input, collision map building, sprite/map classes). `src/core/Engine.ts`, `src/entities/Sprites.ts`, `src/physics/Collider.ts` exist but are empty files (no exports/logic). Treat `src/main.ts` as the source of truth unless code is moved there.

## Assets and paths (common footgun)
- Runtime image/collision data are referenced from code as `../assets/public/...` (e.g. `../assets/public/collisions.ts`, `../assets/public/untitled.png`, `../assets/public/blue_haired_woman.png`). These live under `assets/public/` (not Vite `public/`).
- `public/` contains only `favicon.svg`, `icons.svg` (static public assets). Do not confuse with `assets/public/`.

## Build/typecheck behavior (important)
- `tsconfig.json`: `target es2023`, `module esnext`, `moduleResolution bundler`, `noEmit: true`, `verbatimModuleSyntax: true`, `allowImportingTsExtensions: true`, `types: ["vite/client"]`, `strict-ish lint flags` (`noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`, `erasableSyntaxOnly`). `include: ["src"]`.
- `npm run build` runs `tsc && vite build`; TypeScript errors will fail the build. There is no separate `typecheck` script—use `npm run build` (or run `npx tsc --noEmit`) to validate types.

## Game/collision conventions (verified in code)
- Canvas is fixed in `src/main.ts`: `1024x576`, context uses `imageSmoothingEnabled = false`.
- Collision map: `assets/public/collisions.ts` exports `collisions: number[]`. In `src/main.ts`, `MAP_WIDTH = 70`, it’s chunked into rows; tiles equal to `1024+1` (`1025`) create `Boundary` instances. Boundary size/placement uses `16 * 1.13` scaling and an `offset {x:-120,y:-80}`.
- Movement uses predicted hitboxes + `rectangularCollision`; player speed is set in `Sprite` (`speed = 3`). Input keys: `w/a/s/d` via custom `InputController` (listens on `window`).

## Docs/status
- `README.md` is a personal TODO checklist (not developer/setup docs). Prefer `package.json`, `tsconfig.json`, `index.html`, and `src/main.ts` as truth.

## Git hygiene (observed)
- `.gitignore` ignores `node_modules`, `dist`, logs, editor files, and also `Bundles/`, `priv/` (present under `assets/` in working tree). Be careful not to commit generated/build artifacts or local-only dirs if they appear.