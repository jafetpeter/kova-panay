# KOVA Panay — Modern Car Rental Showcase

Portfolio-grade editorial car rental frontend focused on **Western Visayas / Panay Island, Philippines** — covering Iloilo International Airport (Cabatuan), Iloilo Business Park (Megaworld), Passi, Roxas City / Capiz, Kalibo, and Caticlan Jetty Port, with transparent **PHP (`₱`)** pricing.

## Highlights

- **Fast Pre-Paint Curtain Reveal:** Once-per-session terracotta wordmark intro curtain that skips cleanly with zero refresh blip on repeat visits or `prefers-reduced-motion`.
- **Full-Bleed Golden-Hour Panay Coastal Hero:** Editorial opening brand hero (*"Drive Panay Unhurried."*) with slow cinematic settle, subtle scroll parallax, transparent-to-limestone adaptive header, and thumb-native CTAs (`Reserve a Car →` · `Explore 6 Vehicles ↓`).
- **Scroll-Lit Brand Manifesto:** Words smoothly illuminate as you scroll from the Hero into the fleet.
- **6-Car Alternating Editorial Fleet:** Zero mid-car wipes — unobstructed studio exterior + full Philippine left-hand-drive cabin on desktop with lightbox unveils, and a horizontal snap-swipe deck on phones.
- **Curated Panay Drives & Scroll-Drawn Route Map:** 4 real itineraries plus a scroll-drawn terracotta SVG highway from `Iloilo City` to `Caticlan Jetty Port` (all 6 pins remain tappable).
- **Mid-Page Dark Obsidian Room & Tightened Lower Half:** Dramatic `#0F1012` `Your Way To Drive` interlude (Self-Drive vs. Local Panay Driver `+₱1,200/d`), unified 3-step handoff inside `Included & Rates`, FAQ accordion, Panay notes, and closing bookend with Cabatuan Arrival Desk hours and rotating circular `K.` seal.
- **Optimized WebP Assets & OpenGraph Card:** All 14 photography assets served as compressed WebP + built-in `/opengraph-image` social preview card.

## Fleet (6 Verified Panay Vehicles)

- **BYD Seal** (`Electric`, 5 seats, 570 km range) — `₱4,500/day`
- **Toyota Rush GR-S** (`7-Seater`, 1.5L Dual VVT-i) — `₱2,900/day`
- **Toyota Fortuner LTD** (`SUV`, 7 seats, 2.8L Turbo Diesel) — `₱4,800/day`
- **Toyota Vios G** (`City`, 5 seats, CVT) — `₱1,950/day`
- **Toyota Innova Zenix Hybrid** (`Hybrid MPV`, 7 seats, captain chairs, 2.0L Hybrid) — `₱3,800/day`
- **Mitsubishi Xpander Cross** (`7-Seater`, 1.5L, 225mm clearance) — `₱2,750/day`

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality Checks

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Publishing Notes

Ready to deploy on **Vercel** (`next build` produces a clean static bundle with zero external backend required). Reservation passes are saved locally in the browser and structured in `src/data/fleet.ts` for easy future Supabase integration.
