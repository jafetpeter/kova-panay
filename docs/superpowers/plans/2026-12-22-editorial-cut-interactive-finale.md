# KOVA Panay — Editorial Cut + Interactive Finale Implementation Plan

> **For agentic workers:** Execute step-by-step with verification and commits after each milestone.

**Goal:** Trim `/` from 10 sections to 6 visual/editorial beats, enrich `PanayRouteMap` with a scroll-synced elevation profile and road-surface telemetry, add native Next.js 16 `<ViewTransition>` choreography across `/` ↔ `/fleet/[slug]`, and upgrade booking confirmations into a perforated editorial Key Pass with one-tap PNG download.

**Architecture:** Pure helper modules (`src/lib/routeTelemetry.ts`, `src/lib/passFormat.ts`) encapsulate interpolation, hub stamp formatting, and serial-bar/wrapping logic tested via `node --test tests/*.test.mjs`. `DriveAndRates` replaces 5 bottom text sections in a single dark-obsidian band while `PanayRouteMap` absorbs route storytelling; native React `19.3.1` `<ViewTransition>` + Next.js `<Link transitionTypes>` handle route glides and cabin photo morphs without isolating `.studio-blend-catalog`.

**Tech Stack:** Next.js `16.5.3` (App Router, Turbopack, `cacheComponents: true`), React `19.3.1`, TypeScript, Tailwind CSS `4.3.3`, GSAP `3.15.1`, Node `26` built-in `node:test`, HTML5 Canvas 2D.

**Spec:** `docs/superpowers/specs/2026-12-22-editorial-cut-interactive-finale-design.md`

## Steps
1. **Step 1 — Panay Elevation Telemetry & Upgraded `PanayRouteMap`**
   - Extend `PanayStop` / `PANAY_STOPS` in `src/data/fleet.ts` with `elevationM`, `roadNote`, and `routeTag`.
   - Create `src/lib/routeTelemetry.ts` (`interpolateElevation`, `buildElevationSvgPath`, `getHubStamp`) and `tests/routeTelemetry.test.mjs`.
   - Add synchronized elevation sparkline + road-surface telemetry readout in `src/components/PanayRouteMap.tsx`.
2. **Step 2 — Tight 6-Section Landing Architecture & Consolidated `DriveAndRates`**
   - Create `src/components/DriveAndRates.tsx` (`#modes`, `#rates`, `#faq` collapsed by default).
   - Tighten `BrandManifesto.tsx`, update `KovaShowcase.tsx` to 6 beats, clean `ClosingBookend.tsx`, `globals.css`, and remove unused `PANAY_NOTES`.
   - Delete `CuratedDrives.tsx`, `DriveModes.tsx`, `IncludedLedger.tsx`, `RentalFaq.tsx`, `PanayNotes.tsx`.
3. **Step 3 — Native Next.js 16 `<ViewTransition>` Choreography**
   - Wrap `src/app/page.tsx` and `src/app/fleet/[slug]/page.tsx` in directional `<ViewTransition>`.
   - Anchor headers (`viewTransitionName: 'site-header'`), add `transitionTypes` on `<Link>`s, morph ONLY opaque 16:10 cabin frames (`cabin-${car.slug}`).
   - Add View Transition CSS and `prefers-reduced-motion` suppression in `src/app/globals.css`.
4. **Step 4 — Perforated Editorial Key Pass Card & Canvas PNG Export + Deploy**
   - Create `src/lib/passFormat.ts` (`buildSerialBars`, `wrapCanvasText`), `tests/passFormat.test.mjs`, `src/lib/renderPassImage.ts` (`1080×1350` Canvas PNG export), and `src/components/KeyPassCard.tsx`.
   - Integrate into `BookingSheet.tsx` and `SavedTripsDrawer.tsx`.
   - Run `node --test`, `tsc`, `eslint`, `next build`, commit, push to `origin main`, and verify live Vercel routes.
