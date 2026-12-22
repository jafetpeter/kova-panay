# KOVA Panay — Approach A: Editorial Cut + Interactive Finale

**Date:** 2026-12-22  
**Status:** Approved  
**Target App:** `KOVA Panay` (`d:\AI PROMPT PROJECTS\Car rental`, live at `https://kova-panay-app.vercel.app/`)

---

## 1. Intent & Why

KOVA Panay currently has strong visual pacing in its top half (`Hero` → `BrandManifesto` → `FleetCatalog` → `PanayRouteMap`), but the bottom half stacks five consecutive text-only sections (`DriveModes`, `IncludedLedger`, `RentalFaq`, `PanayNotes`, `ClosingBookend`) plus a text-heavy `CuratedDrives` grid right above the map. This creates a "wall of text" that reads like a brochure rather than a curated automotive showcase.

The goal is to satisfy **two audiences simultaneously**:
- **Normal rental customers in Western Visayas:** Keep transparent PHP rates, driver options, deposit rules, and quick FAQs immediately scannable on-page without hunting through hidden menus.
- **Designers & developers:** Cut redundant text by ~40%, shorten the landing scroll from 10 sections to 6 intentional beats, and add three high-craft interactive details (Panay elevation/road telemetry on the map, smooth `/` ↔ `/fleet/[slug]` route transitions, and a downloadable editorial Key Pass PNG).

---

## 2. Goals, Non-Goals, and Anti-Goals

### Goals
- Reduce `/` from **10 sections to 6 tight visual/editorial beats** with zero consecutive walls of prose.
- Upgrade `PanayRouteMap` so it absorbs route storytelling (elevation contour sparkline + per-stop Panay road-surface highlight) and retires the redundant `CuratedDrives` section on `/`.
- Consolidate Self-Drive vs. Local Driver, one-line Included items, Transparent PHP Rate Ledger, and collapsed-by-default FAQ into **one cohesive dark-obsidian band** (`DriveAndRates`).
- Add standards-based **View Transitions** (`/` ↔ `/fleet/[slug]`, and Prev/Next vehicle navigation) with graceful fallback and reduced-motion safety.
- Upgrade the confirmed booking output into a **perforated editorial Panay Key Pass card** with a zero-dependency **Save Pass PNG** download alongside copy-for-Viber/Messenger.

### Non-Goals
- No backend booking database, live payment gateway, or real Viber/Messenger OAuth integration (remains a static/client-persisted frontend showcase).
- No hero video shoot or WebGL shader background (preserve the 177 KB preloaded `panay-hero-coastal.webp` LCP).
- No new npm dependencies (use native browser View Transitions API, existing GSAP + SVG, and HTML5 Canvas).

### Anti-Goals (Must Never Happen)
- No frosted glass (`backdrop-blur`) bento boxes, pill badges, or SaaS testimonial grids.
- No nested interactive elements (keep strict WCAG 4.1.2 semantics).
- No horizontal page overflow (`0px` overflow on 390px mobile viewports) or scroll-jank on mobile.
- No fake dead external contact URLs.

---

## 3. Technical & Brand Constraints

- **Stack:** Next.js `16.5.3` (App Router, Turbopack, `cacheComponents: true`, `partialPrefetching: true`), React `19.3.1`, TypeScript, Tailwind CSS `4.3.3`, GSAP `3.15.1`.
- **Palette & Typography:** Warm limestone `#EAE6DE` / `#E2DDD3`, asphalt `#151513`, dark obsidian `#0F1012` / `#0B0C0E`, terracotta `#C84B24` / `#E05A2B`; `Space Grotesk` display, `DM Sans` body, `Instrument Serif` italic accents.
- **Accessibility:** Respect `prefers-reduced-motion: reduce` for View Transitions, ticket tilt, and map animations; maintain focus traps in `BookingSheet` and `SavedTripsDrawer`.
- **Compatibility Note:** Next.js `16.5.3` + React `19.3.1` ship built-in `<ViewTransition>` (`import { ViewTransition } from 'react'`) and `<Link transitionTypes={[...]}>` with zero config (`node_modules/next/dist/docs/app/guides/view-transitions.md`). We use this native API instead of manual `document.startViewTransition(() => router.push(...))`. Because `.studio-blend-catalog` requires a non-isolated stacking context for `mix-blend-mode: multiply`, we **never** isolate exterior car wrappers—instead we morph the opaque 16:10 Philippine LHD cabin photograph (`name="cabin-${car.slug}"`) alongside directional `nav-forward` / `nav-back` page slides.

---

## 4. Approaches Considered

| Approach | Summary | Trade-off | Outcome |
|---|---|---|---|
| **A. Editorial Cut + Interactive Finale** | Shrink `/` from 10 → 6 sections; enrich `PanayRouteMap` with elevation/surface telemetry; unify Driver + Rates + collapsed FAQ in one dark obsidian band; add `/` ↔ `/fleet/[slug]` View Transitions and downloadable Key Pass PNG. | Retires standalone `CuratedDrives` on `/` so the map carries route storytelling; ~40% tighter scroll while keeping all customer essentials visible on-page. | **Selected** |
| **B. Ultra-Minimal Showroom** | Strip `/` to 4 sections (`Hero`, `Fleet`, `Map`, `Footer`) and move Rates, Driver, and FAQ into a slide-over drawer. | Maximum gallery minimalism for designers, but forces normal customers to hunt in a drawer to check pricing discounts or driver fees. | Rejected |
| **C. Photographic Split + Tabbed Bottom** | Keep all bottom topics on-page via a photo-split dark room plus a 3-tab switcher (`Included / Rates / FAQ`). | Longer overall scroll and relies on tab chrome rather than cutting redundant copy. | Rejected |

---

## 5. Detailed Design

### 5.1 Tightened 6-Section Flow on `/` (`src/components/KovaShowcase.tsx`)
1. **`HeroStage`** — Unchanged (`100dvh` golden-hour Panay coastal photography + `Drive Panay Unhurried.`).
2. **`BrandManifesto`** — Tighter vertical padding (`py-[clamp(48px,6.5vw,88px)]`) so the scroll reaches the Fleet faster.
3. **`FleetCatalog`** — Existing 6 alternating spreads (mobile snap-swipe rail), updated to add `transitionTypes={['nav-forward']}` on `<Link>` targets to `/fleet/[slug]`, and wrap each opaque 16:10 cabin frame in `<ViewTransition name={`cabin-${car.slug}`} share="morph" default="none">` so the cabin morphs smoothly into the dossier without touching `.studio-blend-catalog`'s non-isolated `mix-blend-mode: multiply`.
4. **`PanayRouteMap` (Upgraded with Elevation & Road Telemetry)** — Replaces both the old map and `CuratedDrives` on `/`:
   - Extend `PanayStop` in `src/data/fleet.ts` with:
     - `elevationM: number` (e.g., Iloilo City `6`, Iloilo Airport `24`, Passi `138`, Roxas City `12`, Kalibo `18`, Caticlan `44`)
     - `roadNote: string` (concise surface/driving note per stop, e.g. `"Megaworld Boulevard · Flat City Grid"`, `"Cabatuan Bypass · Smooth Concrete"`, `"Passi–Sigma Rolling Hills · Inland Highway"`, `"Baybay Coastal Flat · Roxas Seafood Run"`, `"Aklan River Valley · Wide Provincial Road"`, `"Nabas Coastal Curves → Boracay Ferry Port"`)
     - `routeTag: string` (short IATA-style hub code for ticket/map use, e.g. `ILO`, `CAB`, `PAS`, `ROX`, `KLO`, `MPH`)
   - Below the SVG Panay contour map (inside the same map frame), render a razor-thin **Panay Elevation Profile SVG sparkline** (`height ~52px`) plotting the elevation curve from Iloilo City to Caticlan, with a synchronized vertical terracotta playhead + elevation readout (`138m · Passi–Sigma Rolling Hills`) that scrubs continuously alongside the highway beacon during both scroll and pin-tap.
5. **`DriveAndRates` (`src/components/DriveAndRates.tsx`) — One Compact Dark Obsidian Band (`bg-[#0F1012] text-[#EAE6DE]`):**
   - Replaces `DriveModes`, `IncludedLedger`, `RentalFaq`, and `PanayNotes` on `/`.
   - **Row 1 (`id="modes"`): 2-Column Drive Mode Contrast** — Compact editorial split:
     - *01 · Self-Drive* (`Included`) — 1 short sentence (license/3-min Viber pre-check, unlimited Panay mileage) + `Reserve Self-Drive →` button.
     - *02 · With Local Panay Driver* (`+₱1,200 / day`) — 1 short sentence (local Ilonggo driver handling mountain passes, parking, and Boracay ferry timing) + `Reserve With Driver →` button.
   - **Row 2 (`id="rates"`): Transparent PHP Ledger + One-Line Included Strip**:
     - Left column: Compact 5-item **Included Standard** hairline checklist (bold short titles only: *Unlimited Panay Mileage*, *Free Flight-Delay Waiting*, *24/7 Regional Roadside Support*, *Full Tank / 90%+ EV Charge*, *Comprehensive Coverage*) + **4-item FAQ accordion (`id="faq"`)** with **all items collapsed by default (`openIndex = null`)**.
     - Right column: The 8-row **Transparent Rate Ledger (PHP)** (1–2 days, 3–6 days `-10%`, 7+ days `-18%`, 4 hub delivery rates, driver rate, `₱3,000` refundable deposit).
6. **`ClosingBookend`** — Unchanged dark editorial footer with updated anchor links (`Fleet`, `Panay Map`, `Rates`, `FAQ` — removing `#drives`).

**Retiring unused components & anchors:**
- Remove `src/components/CuratedDrives.tsx`, `src/components/DriveModes.tsx`, `src/components/IncludedLedger.tsx` (including its embedded 3-step `HOW_IT_WORKS_STEPS` / `#promise` strip, intentionally dropped to cut redundant copy), `src/components/RentalFaq.tsx`, and `src/components/PanayNotes.tsx` once replaced by `DriveAndRates.tsx`.
- Update `scroll-margin-top` in `src/app/globals.css` to replace `#promise` with `#modes` and `#rates`.
- Keep `CURATED_DRIVES` in `src/data/fleet.ts` solely for `VehicleDossier.tsx` ("Paired Panay Crossing"), and remove unused `PANAY_NOTES` export.

---

### 5.2 Choreographed Route Transitions (`<ViewTransition>` + `<Link transitionTypes>` + `src/app/globals.css`)
- Use React `19.3.1` `<ViewTransition>` and Next.js `16.5.3` `<Link transitionTypes={[...]}>` natively (zero custom wrapper needed, full Next.js prefetching & commit synchronization):
  - Tag `<Link>` navigation from `/` → `/fleet/[slug]` and `Next Vehicle →` with `transitionTypes={['nav-forward']}`.
  - Tag `<Link>` navigation from `/fleet/[slug]` → `/` (`KOVA.`, `← All 6 Vehicles`) and `← Previous Vehicle` with `transitionTypes={['nav-back']}`.
  - Wrap page content inside `src/app/page.tsx` and `src/app/fleet/[slug]/page.tsx` with `<ViewTransition enter={{ 'nav-forward': 'nav-forward', 'nav-back': 'nav-back', default: 'none' }} exit={{ 'nav-forward': 'nav-forward', 'nav-back': 'nav-back', default: 'none' }} default="none">`.
  - Anchor the fixed top `<header>` in `Navbar.tsx` and `VehicleDossier.tsx` with `style={{ viewTransitionName: 'site-header' }}` and suppress its slide animation in CSS so the header stays rock-solid while page content glides beneath it.
  - Wrap the opaque 16:10 LHD cabin image container in both `FleetCatalog.tsx` and `VehicleDossier.tsx` with `<ViewTransition name={`cabin-${car.slug}`} share="morph" default="none">` so the cabin photograph morphs across `/` ↔ `/fleet/[slug]` with zero studio-blend multiply artifacts.
- In `src/app/globals.css`:
  - Define asymmetric directional slide/fade keyframes for `.nav-forward` (`±48px`, `150ms` exit / `210ms` delayed enter / `380ms` move), `.nav-back`, and `.morph` (`380ms` with subtle mid-flight `blur(2px)`), plus stationary `site-header` rules.
  - Disable all view-transition animations cleanly under `@media (prefers-reduced-motion: reduce)`.
  - Graceful fallback: browsers without View Transitions API support render instant standard Next.js navigation with zero errors.

---

### 5.3 Perforated Editorial Panay Key Pass + Save Pass PNG
- **Visual Upgrade inside `BookingSheet.tsx` (confirmed state) and `SavedTripsDrawer.tsx`:**
  - Replace the plain confirmation text block with a **Perforated Editorial Key Pass** card (`src/components/KeyPassCard.tsx`):
    - Dark asphalt `#151513` top stub: `KOVA.` wordmark, terracotta pass code (`KV-XXXX`), and hub stamp (`ILO · CABATUAN`, `ILO · MEGAWORLD`, `ROX · CAPIZ`, or `MPH · CATICLAN`).
    - Perforated dashed horizontal divider with matching background cutouts (`#EAE6DE` semicircles on left/right edges) creating a crisp physical ticket silhouette—zero rounded SaaS pills or glassmorphism.
    - Lower warm-limestone `#F4F1EA` body: Vehicle name, driving mode, guest name, dates & duration, **Trip Total** figure + separate **Refundable `₱3,000` deposit** line (reusing the existing `SavedPass` `total` + `deposit` schema with zero `localStorage` breaking changes—full line-by-line calculation remains visible pre-confirmation), and a crisp inline SVG barcode/serial strip (`KOVA-PANAY-${code}`).
    - Subtle desktop-only pointer tilt (`max ±2.5deg` CSS transform, disabled on touch devices and `prefers-reduced-motion`).
- **One-Tap Downloadable Pass PNG (`src/lib/renderPassImage.ts`):**
  - Pure HTML5 Canvas generator (`1080 × 1350` retina-crisp 4:5 portrait ratio, ideal for sharing in Viber/Messenger chat) drawing the exact KOVA limestone/asphalt/terracotta ticket layout using loaded document fonts (`Space Grotesk` / `DM Sans` with system fallback), route code, dates, guest name, vehicle, PHP total, deposit line, and serial bars.
  - Triggered by a primary button **`Save Pass PNG`** right alongside **`Copy for Viber / Messenger`** inside `BookingSheet` (and available per saved pass inside `SavedTripsDrawer`).
  - Downloads `KOVA-Pass-${pass.code}.png` cleanly via `canvas.toBlob` + object URL revocation.

---

## 6. Left to the Builder

- Exact SVG path coordinates and tick spacing for the Panay Elevation Profile sparkline (must align proportionally to `PANAY_STOPS[].pathFrac` and stay legible at `390px` mobile width).
- Exact Canvas typography coordinates, padding, and barcode bar widths inside `renderPassImage.ts` (must wrap long hub names cleanly without text clipping).
- Minor spacing adjustments in `DriveAndRates.tsx` so the combined dark band fits comfortably within ~1.1–1.4 desktop viewports without feeling cramped.
- Verifying `npx tsc --noEmit`, `npm run lint`, `npm run build`, and live production routes after deployment.
