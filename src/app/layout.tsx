import type { Metadata, Viewport } from 'next';
import { DM_Sans, Instrument_Serif, Space_Grotesk } from 'next/font/google';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: 'italic',
  variable: '--font-editorial',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : 'https://kova-panay.vercel.app'
  ),
  title: 'KOVA Panay — Modern Car Rental in Iloilo, Capiz & Aklan',
  description:
    'Editorial car rental showcase for Western Visayas. Drive the BYD Seal, Toyota Rush GR-S, Fortuner LTD, Vios G, Innova Zenix Hybrid, and Mitsubishi Xpander Cross across Iloilo Airport, Roxas City, Kalibo, and Caticlan Jetty Port with transparent PHP rates.',
  keywords: [
    'Iloilo car rental',
    'Panay Island car rental',
    'Roxas City car rental',
    'Caticlan car rental',
    'BYD Seal rental Philippines',
    'Toyota Rush Iloilo',
    'KOVA Panay',
  ],
  openGraph: {
    title: 'KOVA Panay — Drive Panay on Your Terms',
    description:
      'Self-drive and chauffeured car rental across Iloilo, Roxas City / Capiz, Kalibo, and Caticlan. Transparent PHP pricing, zero counters.',
    type: 'website',
    locale: 'en_PH',
    siteName: 'KOVA Panay',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KOVA Panay — Modern Car Rental in Western Visayas',
    description:
      'BYD Seal, Toyota Rush GR-S, Fortuner LTD, Vios G, Innova Zenix Hybrid & Mitsubishi Xpander Cross delivered across Iloilo, Capiz, and Aklan.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#EAE6DE',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${dmSans.variable} ${instrumentSerif.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link
          rel="preload"
          as="image"
          href="/images/panay-hero-coastal.webp"
          fetchPriority="high"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(sessionStorage.getItem('kova_intro_seen_v1')==='1'||window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.dataset.introSeen='1';}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="antialiased selection:bg-[#C84B24] selection:text-[#F4F1EA]">
        {children}
      </body>
    </html>
  );
}
