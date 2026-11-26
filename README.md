# SpiderDungeon

Small browser game built with Vite + TypeScript (canvas).

## Requirements

- Node.js (repo uses npm)

## Setup

```bash
npm install
```

## Run (development)

```bash
npm run dev
```

## Build / type-check

```bash
npm run build
```

Runs `tsc && vite build` (TypeScript errors fail the build). There is no separate lint/test/format script in `package.json`.

## Preview production build

```bash
npm run preview
```

## Notes

- Entry: `index.html` loads `src/main.ts` (`<canvas>`).
- Current gameplay/runtime logic lives in `src/main.ts` (see `AGENTS.md`).
- Project TODOs: see `TODO.md`.