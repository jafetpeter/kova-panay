import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-[100dvh] flex-col justify-between bg-[#EAE6DE] px-[clamp(18px,4vw,52px)] py-10 text-[#151513]">
      <header className="flex items-center justify-between border-b border-[var(--rule)] pb-4">
        <Link
          href="/"
          className="font-display text-[19px] font-bold uppercase tracking-[0.14em]"
        >
          KOVA<span className="text-[#C84B24]">.</span>
        </Link>
        <span className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#5C5951]">
          Western Visayas · Panay Island
        </span>
      </header>

      <section className="mx-auto my-auto flex w-full max-w-[920px] flex-col py-16">
        <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#C84B24]">
          Error 404 · Route Off-Map
        </p>
        <h1 className="mt-3 font-display text-[clamp(48px,9vw,132px)] font-bold uppercase leading-[0.88] tracking-[-0.04em]">
          Wrong{' '}
          <span className="font-editorial text-[1.12em] text-[#C84B24]">
            Exit
          </span>{' '}
          in Panay.
        </h1>
        <p className="mt-5 max-w-[480px] text-[15.5px] leading-[1.6] text-[#5C5951]">
          This page isn&apos;t on our island highway anymore. Head back to
          inspect the six-car Panay fleet or generate a reservation pass.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-5">
          <Link
            href="/"
            className="bg-[#C84B24] px-7 py-3.5 text-[12.5px] font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#A53B1A]"
          >
            Return to KOVA Panay →
          </Link>
          <Link
            href="/#fleet"
            className="border-b-[1.5px] border-[#151513] pb-0.5 text-[12.5px] font-bold uppercase tracking-[0.08em] text-[#151513] transition-colors hover:border-[#C84B24] hover:text-[#C84B24]"
          >
            Browse 6 Vehicles
          </Link>
        </div>
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--rule)] pt-5 text-[12.5px] text-[#5C5951]">
        <span>Iloilo · Roxas City · Capiz · Kalibo · Caticlan</span>
        <span>All rates in PHP (₱)</span>
      </footer>
    </main>
  );
}
