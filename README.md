<p align="center">
  <img src="./.github/readme-assets/playground.gif" alt="Animated playground / experience visual for car-drift" width="100%" />
</p>

<h1 align="center">car-drift</h1>

<p align="center"><strong>Front-end React + Three.js 3D car driving/drifting simulator (Vite + TypeScript + Tailwind).</strong></p>

<p align="center"><code>REPO//SIGNAL</code> · <code>PLAYGROUND / EXPERIENCE</code> · <code>LOOPING README EXPERIENCE</code></p>

## Live signal

| Lens | Readout |
| --- | --- |
| Portfolio lane | **PLAYGROUND / EXPERIENCE** |
| Code surface | **19** tracked files observed |
| Primary materials | **React TSX, JSON, TypeScript, Markdown** |
| Verification | **0** test-related files observed |

> A kinetic frame for interaction, play, and visual craft. The animated frame above is a lightweight visual signature; the sections below remain the source of truth for implementation details.

## Motion map

`DISCOVER` → `INTERACT` → `ITERATE`

Start with the experience surface, follow the main interaction loop, then iterate on feedback, accessibility, and performance. The README is designed as a quick visual entry point before the deeper project dossier.

<details open>
<summary><strong>Open the full project dossier</strong></summary>

## Overview
car-drift is a single-page client application that renders a 3D driving/drifting simulator in the browser. The app composes a Three.js scene, a physics loop, a HUD and control panels, and a Web Audio-based engine synthesizer. The repository contains a Vite-based frontend project written in TypeScript and React.

## What it does
- Renders a procedural 3D track and obstacles in Three.js.
- Maintains a vehicle state model (gearbox, RPM, speed, damage).
- Runs a high-performance physics loop separate from React render cycles.
- Provides multiple camera views, weather modes (affecting handling), and manual/automatic clutch options.
- Synthesizes engine and tire audio in real time with the Web Audio API.
- Exposes a HUD and control overlays for player input and tutorials.

(The original README references viewing the app in AI Studio:
https://ai.studio/apps/66f9a02e-800c-46cd-95a8-10e280410932)

## Key capabilities
- Procedural TRACK_POINTS and obstacle generation for deterministic levels.
- Modular separation: audio, physics, rendering, and UI are split into dedicated modules.
- Performance-aware architecture using mutable refs for physics to avoid React state churn.
- Weather modes (SUNNY / RAINY / FOGGY) that modify handling and vehicle physics.
- Keyboard controls with reset and mappings exposed in the UI.

## Technology
- React (v19) + TypeScript
- Vite (dev/build)
- Three.js (0.185.x) for 3D rendering
- TailwindCSS (via @tailwindcss/vite)
- Web Audio API (custom synthesis)
- Lucide-react (icons)
- motion (animation lib)

## Repository structure
Top-level highlights (files present in the repository):
- .env.example
- README.md (this file)
- index.html
- metadata.json
- package.json
- package-lock.json
- vite.config.ts
- tsconfig.json
- src/ (React, TypeScript, and component source)

Notable source files referenced in the codebase:
- src/main.tsx (app entry)
- src/App.tsx
- src/components/GameCanvas.tsx
- src/audio.ts
- src/physics.ts
- src/components/DashboardHUD.tsx
- src/components/ControlPanel.tsx

Important note: several of the above source files in the supplied dossier are truncated and some helper modules referenced in code appear incomplete or missing. Inspect the files under src/ to confirm complete implementations.

## Getting started
The repository includes a Vite-based frontend. The package.json scripts show standard dev/build/preview commands.

Quick steps (as documented in repository manifests):
1. Install dependencies:
   npm install
2. Run the dev server:
   npm run dev

Prerequisite: Node.js (the original README states Node.js is required).

If you encounter missing files or truncated sources, open the files under src/ and the top-level manifests (package.json, vite.config.ts, metadata.json) to determine what’s incomplete before running.

## Configuration
- package.json scripts (evidence in repo):
  - dev: vite --port=3000 --host=0.0.0.0
  - build, preview, clean, lint (tsc --noEmit)
- Environment variables: the existing README excerpt instructs setting GEMINI_API_KEY in .env.local. A .env.example file is present at the repository root.

Important security note: this repository, as supplied, contains only client-side code and no server-side proxy. Do not place secret API keys (for example GEMINI_API_KEY) directly into client-side environment variables that will be bundled into the browser. See the Safety section below.

To inspect configuration files:
- package.json (scripts, dependencies)
- vite.config.ts (dev/build configuration)
- metadata.json (references to API usage)
- src/ (application code, entry point at src/main.tsx)

## Development and quality notes
- Type checking script exists: npm run lint runs tsc --noEmit.
- There are no tests, test framework configuration, or CI workflows present in the supplied repository.
- Some dependencies appear duplicated between dependencies and devDependencies (vite appears in both).
- Multiple source files in src/ are truncated in the provided dossier; several modules referenced by GameCanvas and other components may be incomplete or missing (for example: getCheckpoints, PHYSICS, getWeatherModifier).
- package.json contains frontend scripts only; no server-side build or runtime scripts are present.

For contributors: verify that truncated files are completed and imports resolve before attempting to run or build the app. Add unit tests and CI in follow-up work to improve reliability.

## Safety and responsible use
- The repository’s README and metadata mention GEMINI_API_KEY. The supplied codebase contains only a client application and no server-side proxy. Storing or shipping a secret API key in client-side environment variables risks public exposure when the app is built for the browser.
- Do not add secrets directly to client bundles. If integration with a third-party API that requires a secret is needed, provide a server-side proxy or backend that keeps secrets out of browser-distributed code.
- There is no .env.local provided in the supplied files. If you add environment files for local development, ensure they are excluded from version control (e.g., .gitignore) and document which variables are server-only.

## Contributing
- To propose fixes or improvements: open an issue or submit a pull request against this repository.
- Useful first contributions:
  - Complete truncated/unfinished source files in src/ (GameCanvas, audio, physics, HUD, ControlPanel).
  - Add a minimal server-side proxy for any secret-backed API usage and document its configuration (do not embed secrets in the client).
  - Add a .env.example that clearly separates client-visible vars from server-only vars.
  - Add basic unit tests (Vitest/Jest) and a CI workflow to run type checks and tests on PRs.
- Follow existing project conventions (TypeScript, Vite, Tailwind) and run:
  - npm run lint (type-check)
  - npm run dev (local development server)

</details>

---

<p align="center"><sub>README motion system · visual layer by RepoSignal · implementation details remain project-specific</sub></p>
