## About

Editorial landing page about the SP-1200 sampler — the 12-bit, 10-second-of-RAM box that shaped 90s hip-hop production. Long-form scrollytelling: hero frame-sequence, exploded-view internals, regional dialect carousel, step-by-step "how a beat gets made" walkthrough, and an interactive sampler device with clickable hotspots.

## Objective

Practice project. Two goals:

- Scroll-driven animation: scroll hijack, frame-sequenced canvas playback, sticky-section parallax, horizontal-on-vertical scroll, progress-mapped transforms.
- Build a site with remarkable UX: typography-first editorial layout, spatially consistent UI hardware (sampler chassis as a recurring motif), tactile micro-interactions, deliberate pacing.

## Technologies

- **React 19** + **TypeScript** — component model
- **Vite 8** — dev server / bundler
- **Tailwind CSS v4** (`@tailwindcss/vite`) + custom global CSS layer for bespoke editorial styling
- **Framer Motion 12** — `useTransform` / `MotionValue` for scroll-progress-driven animation
- **Lenis** — smooth scroll engine, paired with a custom `useSectionHijack` hook for per-section scroll lock + progress mapping

🔗 [VIDEO EXPLAINING ALL THE TECHS](https://www.loom.com/share/b7594e920a77423cb95583e25c961d4a)

## Claude Code Tooling

**Skills**
- [`caveman`](https://github.com/juliusbrussee/caveman) — compressed communication mode. Strips filler from Claude's responses while keeping technical accuracy. Cuts token usage ~75% on long sessions.
- [`frontend-design`](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) — production-grade frontend generation. Steers Claude away from generic AI-flavored layouts toward editorial-quality UI: deliberate typography, spatial rhythm, tactile micro-interactions.

**MCPs**
- [`cypress-mcp`](https://docs.cypress.io/cloud/integrations/cloud-mcp) — MCP server exposing Cypress to Claude Code. Agent authors, runs, and debugs E2E specs directly from chat: drives the page, reads failures, patches the test or component in-loop.

## Scripts

```sh
npm run dev      # vite dev server
npm run build    # production build
npm run preview  # preview built bundle
```

## Layout

```
src/
  components/      Hero, WhatIsSampler, SoundOf90s, HowBeatsMade, InsideMachine,
                   Producers, SamplerDevice (shared compound component), ...
  hooks/           useSectionHijack, useMediaQuery
  context/         LenisContext
  index.css        Tailwind + global editorial styles
```
