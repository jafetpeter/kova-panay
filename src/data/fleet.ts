export type VehicleCategory =
  | 'Electric'
  | 'Hybrid MPV'
  | '7-Seater'
  | 'SUV'
  | 'City';

export interface HeroTheme {
  bg: string;
  ink: string;
  muted: string;
  rule: string;
  accent: string;
  isDark: boolean;
}

export interface Vehicle {
  id: number;
  slug: string;
  name: string;
  line1: string;
  line2: string;
  watermark: string;
  category: VehicleCategory;
  heroKicker: string;
  tagline: string;
  bestFor: string;
  featuredInHero?: boolean;
  rate: number;
  seats: number;
  seatsLabel: string;
  bagsLabel: string;
  gear: string;
  spec: string;
  energyPerKm: number;
  energyUnitLabel: string;
  heroImage: string;
  catalogImage: string;
  cabinImage: string;
  cabinCaption: string;
  heroTheme: HeroTheme;
}

export interface PickupHub {
  id: string;
  label: string;
  shortName: string;
  fee: number;
}

export interface PanayStop {
  id: string;
  name: string;
  shortLabel: string;
  km: number;
  pathFrac: number;
  cx: number;
  cy: number;
  labelX: number;
  labelY: number;
  textAnchor?: 'start' | 'middle' | 'end';
  pickupHubId: string;
  elevationM: number;
  roadNote: string;
  routeTag: string;
}

export interface CuratedDrive {
  num: string;
  title: string;
  routeMeta: string;
  description: string;
  vehicleId: number;
  hubId: string;
  recommendDriver?: boolean;
}

export interface SavedPass {
  code: string;
  createdAt: string;
  guestName: string;
  flightNote?: string;
  vehicleId: number;
  vehicleName: string;
  mode: 'With Local Driver' | 'Self-Drive';
  withFullCover: boolean;
  startDate: string;
  endDate: string;
  days: number;
  hubName: string;
  total: number;
  deposit: number;
  summaryText: string;
}

export const SECURITY_DEPOSIT = 3000;
export const DRIVER_RATE_PER_DAY = 1200;
export const FULL_COVER_RATE_PER_DAY = 450;

export const FLEET: Vehicle[] = [
  {
    id: 0,
    slug: 'byd-seal',
    name: 'BYD Seal',
    line1: 'BYD',
    line2: 'SEAL',
    watermark: 'BYD SEAL',
    category: 'Electric',
    heroKicker: 'Electric Sedan · 570 km Range',
    tagline:
      'Whisper-quiet electric performance delivered across Iloilo Business Park, Coastal Road, and Roxas City.',
    bestFor: 'Silent highway cruising & lowest energy cost across Iloilo–Capiz',
    featuredInHero: true,
    rate: 4500,
    seats: 5,
    seatsLabel: '5 Seats',
    bagsLabel: '3 Bags',
    gear: 'Automatic',
    spec: '570 km range',
    energyPerKm: 2.2,
    energyUnitLabel: 'Est. EV charge',
    heroImage: '/images/byd-seal-white.webp',
    catalogImage: '/images/byd-seal-white.webp',
    cabinImage: '/images/byd-seal-interior.webp',
    cabinCaption: 'Panoramic Glass Roof · Slate LHD Cabin',
    heroTheme: {
      bg: '#E5E7EA',
      ink: '#141618',
      muted: 'rgba(20, 22, 24, 0.58)',
      rule: 'rgba(20, 22, 24, 0.14)',
      accent: '#C84B24',
      isDark: false,
    },
  },
  {
    id: 1,
    slug: 'toyota-rush-grs',
    name: 'Toyota Rush GR-S',
    line1: 'RUSH',
    line2: 'GR-S',
    watermark: 'RUSH GR-S',
    category: '7-Seater',
    heroKicker: 'Compact 7-Seater · Family Favorite',
    tagline:
      'Generous ground clearance and seating for seven—built for provincial highways and family weekends across Panay.',
    bestFor: 'Family weekends, coastal stops & higher provincial road clearance',
    featuredInHero: true,
    rate: 2900,
    seats: 7,
    seatsLabel: '7 Seats',
    bagsLabel: '4 Bags',
    gear: 'Automatic',
    spec: '1.5L Dual VVT-i',
    energyPerKm: 5.4,
    energyUnitLabel: 'Est. fuel',
    heroImage: '/images/toyota-rush-red.webp',
    catalogImage: '/images/toyota-rush-red.webp',
    cabinImage: '/images/toyota-rush-interior.webp',
    cabinCaption: '7-Seat Cabin · Crimson Contrast Stitch',
    heroTheme: {
      bg: '#EAE7E1',
      ink: '#191816',
      muted: 'rgba(25, 24, 22, 0.58)',
      rule: 'rgba(25, 24, 22, 0.14)',
      accent: '#B81D38',
      isDark: false,
    },
  },
  {
    id: 2,
    slug: 'toyota-fortuner-ltd',
    name: 'Toyota Fortuner LTD',
    line1: 'FORTUNER',
    line2: 'LTD',
    watermark: 'FORTUNER',
    category: 'SUV',
    heroKicker: 'Flagship 7-Seat SUV · 2.8L Turbo Diesel',
    tagline:
      'Commanding turbo-diesel torque built for effortless cross-island drives from Cabatuan Airport straight to Caticlan.',
    bestFor: 'Full-luggage Boracay/Caticlan transfers & VIP provincial drives',
    featuredInHero: true,
    rate: 4800,
    seats: 7,
    seatsLabel: '7 Seats',
    bagsLabel: '5 Bags',
    gear: 'Automatic',
    spec: '2.8L Turbo Diesel',
    energyPerKm: 6.1,
    energyUnitLabel: 'Est. diesel',
    heroImage: '/images/toyota-fortuner-black.webp',
    catalogImage: '/images/toyota-fortuner-light.webp',
    cabinImage: '/images/toyota-fortuner-interior.webp',
    cabinCaption: 'Perforated Leather · Golden-Hour Cabin',
    heroTheme: {
      bg: '#0B0C0E',
      ink: '#F4F2EC',
      muted: 'rgba(244, 242, 236, 0.6)',
      rule: 'rgba(244, 242, 236, 0.16)',
      accent: '#E05A2B',
      isDark: true,
    },
  },
  {
    id: 3,
    slug: 'toyota-vios-g',
    name: 'Toyota Vios G',
    line1: 'VIOS',
    line2: 'G SEDAN',
    watermark: 'VIOS G',
    category: 'City',
    heroKicker: 'City Sedan · Best Daily Value',
    tagline:
      'Dependable, nimble, and remarkably economical for everyday errands in Mandurriao, Jaro, and quick airport runs.',
    bestFor: 'Business meetings, solo/duo stays & quick Cabatuan airport hops',
    featuredInHero: true,
    rate: 1950,
    seats: 5,
    seatsLabel: '5 Seats',
    bagsLabel: '2 Bags',
    gear: 'CVT',
    spec: '1.5L Fuel Saver',
    energyPerKm: 4.3,
    energyUnitLabel: 'Est. fuel',
    heroImage: '/images/toyota-vios-silver.webp',
    catalogImage: '/images/toyota-vios-silver.webp',
    cabinImage: '/images/toyota-vios-interior.webp',
    cabinCaption: 'Clean Everyday Philippine LHD Cabin',
    heroTheme: {
      bg: '#E6E6E6',
      ink: '#171717',
      muted: 'rgba(23, 23, 23, 0.58)',
      rule: 'rgba(23, 23, 23, 0.14)',
      accent: '#C84B24',
      isDark: false,
    },
  },
  {
    id: 4,
    slug: 'toyota-innova-zenix-hybrid',
    name: 'Toyota Innova Zenix Hybrid',
    line1: 'INNOVA',
    line2: 'ZENIX',
    watermark: 'ZENIX',
    category: 'Hybrid MPV',
    heroKicker: 'Hybrid MPV · Executive Comfort',
    tagline:
      'Captain-chair comfort paired with self-charging hybrid efficiency—the calmest family ride between Iloilo, Capiz, and Aklan.',
    bestFor: 'Executive family runs, airport pickups & effortless Iloilo–Kalibo comfort',
    rate: 3800,
    seats: 7,
    seatsLabel: '7 Seats',
    bagsLabel: '5 Bags',
    gear: 'e-CVT',
    spec: '2.0L Hybrid',
    energyPerKm: 3.4,
    energyUnitLabel: 'Est. hybrid fuel',
    heroImage: '/images/toyota-innova-zenix.webp',
    catalogImage: '/images/toyota-innova-zenix.webp',
    cabinImage: '/images/toyota-innova-zenix-interior.webp',
    cabinCaption: 'Captain-Chair LHD Hybrid Cabin',
    heroTheme: {
      bg: '#EAE6DE',
      ink: '#151513',
      muted: 'rgba(21, 21, 19, 0.58)',
      rule: 'rgba(21, 21, 19, 0.14)',
      accent: '#C84B24',
      isDark: false,
    },
  },
  {
    id: 5,
    slug: 'mitsubishi-xpander-cross',
    name: 'Mitsubishi Xpander Cross',
    line1: 'XPANDER',
    line2: 'CROSS',
    watermark: 'XPANDER',
    category: '7-Seater',
    heroKicker: 'Crossover MPV · Provincial Ready',
    tagline:
      '225mm ground clearance, flexible third-row space, and smooth suspension tuned for south-Iloilo coastal towns and weekend luggage.',
    bestFor: 'Coastal south-Iloilo trips, provincial highways & group luggage',
    rate: 2750,
    seats: 7,
    seatsLabel: '7 Seats',
    bagsLabel: '4 Bags',
    gear: 'Automatic',
    spec: '1.5L · 225mm clearance',
    energyPerKm: 5.2,
    energyUnitLabel: 'Est. fuel',
    heroImage: '/images/mitsubishi-xpander-cross.webp',
    catalogImage: '/images/mitsubishi-xpander-cross.webp',
    cabinImage: '/images/mitsubishi-xpander-cross-interior.webp',
    cabinCaption: '7-Seat Charcoal & Navy LHD Cabin',
    heroTheme: {
      bg: '#EAE6DE',
      ink: '#151513',
      muted: 'rgba(21, 21, 19, 0.58)',
      rule: 'rgba(21, 21, 19, 0.14)',
      accent: '#C84B24',
      isDark: false,
    },
  },
];

export const HERO_FLEET = FLEET.filter((v) => v.featuredInHero);

export const PICKUP_HUBS: PickupHub[] = [
  {
    id: 'ilo-airport',
    label: 'Iloilo International Airport (Cabatuan) — Free',
    shortName: 'Iloilo International Airport (Cabatuan)',
    fee: 0,
  },
  {
    id: 'ibp',
    label: 'Iloilo Business Park (Megaworld) — Free',
    shortName: 'Iloilo Business Park (Megaworld)',
    fee: 0,
  },
  {
    id: 'roxas',
    label: 'Roxas City Airport / Pueblo de Panay — +₱800',
    shortName: 'Roxas City Airport / Pueblo de Panay',
    fee: 800,
  },
  {
    id: 'caticlan',
    label: 'Kalibo / Caticlan Jetty Port — +₱1,500',
    shortName: 'Kalibo / Caticlan Jetty Port',
    fee: 1500,
  },
];

export const PANAY_STOPS: PanayStop[] = [
  {
    id: 'ibp',
    name: 'Iloilo Business Park',
    shortLabel: 'Iloilo City',
    km: 0,
    pathFrac: 0.0,
    cx: 332,
    cy: 334,
    labelX: 346,
    labelY: 338,
    pickupHubId: 'ibp',
    elevationM: 6,
    roadNote: 'Megaworld Boulevard · Flat City Grid',
    routeTag: 'ILO',
  },
  {
    id: 'ilo',
    name: 'Iloilo Airport',
    shortLabel: 'Iloilo Airport',
    km: 19,
    pathFrac: 0.11,
    cx: 298,
    cy: 292,
    labelX: 312,
    labelY: 295,
    pickupHubId: 'ilo-airport',
    elevationM: 24,
    roadNote: 'Cabatuan Bypass · Smooth Concrete',
    routeTag: 'CAB',
  },
  {
    id: 'pas',
    name: 'Passi',
    shortLabel: 'Passi',
    km: 52,
    pathFrac: 0.25,
    cx: 286,
    cy: 226,
    labelX: 300,
    labelY: 230,
    pickupHubId: 'ilo-airport',
    elevationM: 138,
    roadNote: 'Passi–Sigma Rolling Hills · Inland Highway',
    routeTag: 'PAS',
  },
  {
    id: 'rox',
    name: 'Roxas City / Capiz',
    shortLabel: 'Roxas / Capiz',
    km: 116,
    pathFrac: 0.5,
    cx: 346,
    cy: 126,
    labelX: 358,
    labelY: 138,
    pickupHubId: 'roxas',
    elevationM: 12,
    roadNote: 'Baybay Coastal Flat · Roxas Seafood Run',
    routeTag: 'ROX',
  },
  {
    id: 'kal',
    name: 'Kalibo',
    shortLabel: 'Kalibo',
    km: 168,
    pathFrac: 0.74,
    cx: 238,
    cy: 112,
    labelX: 238,
    labelY: 94,
    textAnchor: 'middle',
    pickupHubId: 'caticlan',
    elevationM: 18,
    roadNote: 'Aklan River Valley · Wide Provincial Road',
    routeTag: 'KLO',
  },
  {
    id: 'cat',
    name: 'Caticlan Jetty Port',
    shortLabel: 'Caticlan',
    km: 226,
    pathFrac: 1.0,
    cx: 128,
    cy: 76,
    labelX: 142,
    labelY: 64,
    pickupHubId: 'caticlan',
    elevationM: 44,
    roadNote: 'Nabas Coastal Curves → Boracay Ferry Port',
    routeTag: 'MPH',
  },
];

export const CURATED_DRIVES: CuratedDrive[] = [
  {
    num: '01',
    title: 'Airport → Megaworld & City Loop',
    routeMeta: '19 km · 25 min',
    description:
      'Skip the taxi queue at Cabatuan and glide straight into Iloilo Business Park, Jaro Cathedral, and Esplanade dinners.',
    vehicleId: 3, // Vios G
    hubId: 'ilo-airport',
  },
  {
    num: '02',
    title: 'Iloilo → Miagao & South Coast',
    routeMeta: '48 km · 1h 15m',
    description:
      'Follow the southern coast past Guimbal and Miagao Church—high ground clearance and roomy seating for beach stops.',
    vehicleId: 5, // Xpander Cross
    hubId: 'ibp',
  },
  {
    num: '03',
    title: 'Iloilo → Roxas City Seafood Run',
    routeMeta: '116 km · 2h 20m',
    description:
      'Cross central Panay to Baybay Beach and Pueblo de Panay on a single whisper-quiet electric charge.',
    vehicleId: 0, // BYD Seal
    hubId: 'ibp',
  },
  {
    num: '04',
    title: 'Iloilo → Kalibo → Caticlan Jetty',
    routeMeta: '226 km · 4h 45m',
    description:
      'Door-to-port transfer straight to the Boracay ferries with full luggage room and optional local driver.',
    vehicleId: 2, // Fortuner LTD
    hubId: 'ilo-airport',
    recommendDriver: true,
  },
];

export const INCLUDED_BENEFITS = [
  {
    label: 'Unlimited Panay Mileage',
    detail: 'Drive freely across Iloilo, Capiz, Aklan, and Antique without per-km caps.',
  },
  {
    label: 'Free Flight-Delay Waiting',
    detail: 'We track your Cabatuan arrival live—no extra fee if your flight lands late.',
  },
  {
    label: '24/7 Regional Roadside Support',
    detail: 'Local team on Viber and phone across all four Panay provinces.',
  },
  {
    label: 'Full Tank or 90%+ EV Charge',
    detail: 'Every vehicle ships sanitized, inspected, and topped up with portable EV charger included.',
  },
  {
    label: 'Comprehensive Coverage Included',
    detail: 'LTO-registered, insured units with an optional full-coverage upgrade inside checkout.',
  },
];

export const RATE_LEDGER = [
  { label: '1–2 Days Rental', value: 'Standard daily PHP rate' },
  { label: '3–6 Days Rental', value: '10% off automatically' },
  { label: '7+ Days Rental', value: '18% off automatically' },
  { label: 'Iloilo Airport / Megaworld', value: 'Free handoff' },
  { label: 'Roxas City / Pueblo de Panay', value: '+₱800 delivery' },
  { label: 'Kalibo / Caticlan Jetty Port', value: '+₱1,500 delivery' },
  { label: 'Local Panay Driver (Optional)', value: '+₱1,200 / day' },
  { label: 'Refundable Security Deposit', value: '₱3,000 at handoff' },
];

export const PANAY_NOTES = [
  {
    quote:
      '“Landed at Cabatuan at 6 AM and the Rush GR-S was already parked outside Arrivals. Drove the whole family to Roxas City for seafood lunch with zero hassle.”',
    author: 'Miguel Tan',
    trip: 'Iloilo → Roxas City · 4 days',
  },
  {
    quote:
      '“First time renting a BYD Seal outside Manila. Effortless along Coastal Road and Iloilo Business Park—saved us nearly ₱1,800 on fuel over the week.”',
    author: 'Clarissa Lim',
    trip: 'Mandurriao · 7 days',
  },
  {
    quote:
      '“Booked the Fortuner with a local driver straight to Caticlan Jetty Port. Clean cabin, punctual handoff, and crystal-clear PHP breakdown.”',
    author: 'Andrei Navarro',
    trip: 'Iloilo → Caticlan · 3 days',
  },
];

export const RENTAL_FAQS = [
  {
    question: 'What documents do I need for self-drive in Panay?',
    answer:
      'Just bring one valid Philippine Driver’s License (or a valid foreign license for international visitors up to 90 days) and a secondary government ID. You can share clear photos ahead via Viber or Messenger so handoff at Cabatuan Airport or your hotel takes under three minutes.',
  },
  {
    question: 'How does the ₱3,000 refundable security deposit work?',
    answer:
      'The ₱3,000 deposit is collected separately at vehicle handoff via cash, GCash, or bank transfer—never hidden inside your daily rate. It is returned in full right after our quick walk-around inspection upon return.',
  },
  {
    question: 'Is charging the BYD Seal easy around Iloilo and Capiz?',
    answer:
      'Yes. The BYD Seal delivers up to 570 km per full charge—enough for an Iloilo ↔ Roxas City round trip with plenty of margin. Every EV booking also ships charged to at least 90%, includes a portable wall charger, and comes with a pinned map of AC/DC chargers across Megaworld, SM City Iloilo, and Roxas.',
  },
  {
    question: 'Can I pick up in Iloilo and return in Roxas or Caticlan?',
    answer:
      'One-way cross-island returns are available across all four hubs. Standard delivery/collection fees apply (+₱800 for Roxas City / Pueblo de Panay, +₱1,500 for Kalibo or Caticlan Jetty Port) and are itemized upfront before you generate your reservation pass.',
  },
];

export function formatPeso(amount: number): string {
  return '₱' + Math.round(amount).toLocaleString('en-PH');
}

export function getRentalDays(startDate: string, endDate: string): number {
  if (!startDate || !endDate) return 3;
  const start = new Date(startDate + 'T00:00:00');
  const end = new Date(endDate + 'T00:00:00');
  const diff = Math.round((end.getTime() - start.getTime()) / 86_400_000);
  return Number.isFinite(diff) && diff >= 1 ? Math.min(diff, 60) : 1;
}

export function addDaysToIso(isoDate: string, daysToAdd: number): string {
  const d = new Date(isoDate + 'T00:00:00');
  d.setDate(d.getDate() + daysToAdd);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function getDefaultTripDates(): { startDate: string; endDate: string } {
  const now = new Date();
  now.setDate(now.getDate() + 1);
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const startDate = `${y}-${m}-${d}`;
  return {
    startDate,
    endDate: addDaysToIso(startDate, 3),
  };
}

export interface RentalPricingInput {
  rate: number;
  days: number;
  withDriver: boolean;
  withFullCover: boolean;
  hubFee: number;
}

export interface RentalPricing {
  days: number;
  base: number;
  discRate: number;
  discount: number;
  driverCost: number;
  coverCost: number;
  hubFee: number;
  total: number;
  deposit: number;
}

export function calculateRentalPricing({
  rate,
  days,
  withDriver,
  withFullCover,
  hubFee,
}: RentalPricingInput): RentalPricing {
  const safeDays = Math.max(1, Math.min(60, Math.round(days)));
  const base = safeDays * rate;
  const discRate = safeDays >= 7 ? 0.18 : safeDays >= 3 ? 0.1 : 0;
  const discount = Math.round(base * discRate);
  const driverCost = withDriver ? safeDays * DRIVER_RATE_PER_DAY : 0;
  const coverCost = withFullCover ? safeDays * FULL_COVER_RATE_PER_DAY : 0;
  const total = base - discount + driverCost + coverCost + hubFee;

  return {
    days: safeDays,
    base,
    discRate,
    discount,
    driverCost,
    coverCost,
    hubFee,
    total,
    deposit: SECURITY_DEPOSIT,
  };
}
