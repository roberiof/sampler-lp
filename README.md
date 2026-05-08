## About

Editorial landing page about the SP-1200 sampler — the 12-bit, 10-second-of-RAM box that shaped 90s hip-hop production. Long-form scrollytelling: hero frame-sequence, exploded-view internals, regional dialect carousel, step-by-step "how a beat gets made" walkthrough, and an interactive sampler device with clickable hotspots.

## Objective

Practice project. Two goals:

- Scroll-driven animation: scroll hijack, frame-sequenced canvas playback, sticky-section parallax, horizontal-on-vertical scroll, progress-mapped transforms.
- Build a site with remarkable UX: typography-first editorial layout, spatially consistent UI hardware (sampler chassis as a recurring motif), tactile micro-interactions, deliberate pacing.

## Technologies

- **React 18** + **TypeScript** — component model
- **Vite 5** — dev server / bundler
- **Tailwind CSS v4** (`@tailwindcss/vite`) + custom global CSS layer for bespoke editorial styling
- **Framer Motion 11** — `useTransform` / `MotionValue` for scroll-progress-driven animation
- **Lenis** — smooth scroll engine, paired with a custom `useSectionHijack` hook for per-section scroll lock + progress mapping
- **Canvas 2D** — frame-sequence playback in the hero (`<canvas>` painted from a preloaded image array)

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
