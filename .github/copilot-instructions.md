---
name: Workspace instructions
description: |
  Use when editing or extending the JavaScript Course Urdu app in `javascript-course-in-urdu/`.
  This repository contains a single Vite + React + TypeScript app with Tailwind CSS.
  The root README is a GitHub profile placeholder; the real app code lives under `javascript-course-in-urdu/`.
applyTo:
  - "javascript-course-in-urdu/**"
  - "README.md"
---

## Project Overview

The main application is located in `javascript-course-in-urdu/`.
It is a client-side React app built with Vite and TypeScript. The app renders a JavaScript learning course in Urdu and stores progress in `localStorage`.

## Key files

- `javascript-course-in-urdu/src/App.tsx` — main UI and navigation.
- `javascript-course-in-urdu/src/courseData.ts` — course module content and metadata.
- `javascript-course-in-urdu/src/lib/utils.ts` — shared helper utilities.
- `javascript-course-in-urdu/src/main.tsx` — application bootstrapping.
- `javascript-course-in-urdu/index.html` and `javascript-course-in-urdu/src/index.css` — app shell and styles.
- `javascript-course-in-urdu/public/manifest.json` and `public/sw.js` — web app manifest and service worker.

## Build and local run commands

Use the project scripts from `javascript-course-in-urdu/package.json`:

- `npm install`
- `npm run dev` — start Vite dev server on `0.0.0.0:3000`
- `npm run build` — create a production build
- `npm run preview` — preview the production build
- `npm run lint` — run TypeScript type checking with `tsc --noEmit`

## Environment and dependencies

- The app depends on React 19, Vite 6, Tailwind CSS 4, and `@google/genai`.
- The repository also includes `express` in dependencies, but no server implementation is present in the current source tree.
- If credentials are required, use `.env.local` and set `GEMINI_API_KEY` for Gemini API access.

## Conventions and guidance

- Keep UI changes within `javascript-course-in-urdu/src/`.
- Add or update course content in `javascript-course-in-urdu/src/courseData.ts` when modifying learning modules.
- Preserve responsiveness and mobile navigation behavior for the sidebar and topic cards.
- Prefer TypeScript-safe updates and run `npm run lint` before finalizing changes.

## Notes for the agent

- This workspace has no explicit test suite configured.
- The main codebase is the single app under `javascript-course-in-urdu/`.
- The root README is not the active app README; focus on the `javascript-course-in-urdu/` folder for implementation work.
