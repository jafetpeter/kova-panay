import { ViewTransition } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { FLEET, formatPeso } from '@/data/fleet';
import VehicleDossier from '@/components/VehicleDossier';

export function generateStaticParams() {
  return FLEET.map((car) => ({ slug: car.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const car = FLEET.find((v) => v.slug === slug);

  if (!car) {
    return {
      title: 'Vehicle Not Found — KOVA Panay',
    };
  }

  return {
    title: `${car.name} (${formatPeso(car.rate)}/day) — KOVA Panay`,
    description: `${car.heroKicker}. ${car.tagline}`,
    openGraph: {
      title: `${car.name} — Rent across Iloilo, Capiz & Aklan`,
      description: `${car.seatsLabel} · ${car.bagsLabel} · ${car.spec}. Delivered to Cabatuan Airport, Megaworld, Roxas City & Caticlan.`,
      type: 'website',
      locale: 'en_PH',
    },
  };
}

export default async function FleetVehiclePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const car = FLEET.find((v) => v.slug === slug);

  if (!car) {
    notFound();
  }

  return (
    <ViewTransition
      enter={{
        'nav-forward': 'nav-forward',
        'nav-back': 'nav-back',
        default: 'none',
      }}
      exit={{
        'nav-forward': 'nav-forward',
        'nav-back': 'nav-back',
        default: 'none',
      }}
      default="none"
    >
      <VehicleDossier vehicleId={car.id} />
    </ViewTransition>
  );
}
