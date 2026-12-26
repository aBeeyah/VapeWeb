import { ArrowLeft, BatteryCharging, Box, Flame, ShoppingCart, Sparkles, Star } from 'lucide-react';
import { useMemo, useState } from 'react';
import { DISPOSABLES, MEDIA } from '../data/catalog';
import { Product } from '../types';

interface DisposablesPageProps {
  onGoHome: () => void;
  onSelectProduct: (product: Product, mode?: '2d' | '3d') => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

const PUFF_FILTERS = ['All Puffs', 'Under 6K', '6K – 10K', '15K+'];

function extractPuffs(volume?: string): number {
  if (!volume) return 5000;
  const match = volume.replace(/,/g, '').match(/(\d+)\s*puffs/i);
  return match ? Number(match[1]) : 5000;
}

export function DisposablesPage({
  onGoHome,
  onSelectProduct,
  onAddToCart,
}: DisposablesPageProps) {
  const [puffFilter, setPuffFilter] = useState('All Puffs');

  const filtered = useMemo(() => {
    return DISPOSABLES.filter((p) => {
      const puffs = extractPuffs(p.volume);
      if (puffFilter === 'Under 6K') return puffs < 6000;
      if (puffFilter === '6K – 10K') return puffs >= 6000 && puffs <= 10000;
      if (puffFilter === '15K+') return puffs >= 15000;
      return true;
    });
  }, [puffFilter]);

  return (
    <main className="min-h-[80vh] bg-[#F4F5F8] pb-16">
      {/* Bento Hero Section */}
      <section className="mx-auto max-w-[1320px] px-4 pt-8 sm:px-6">
        <button
          type="button"
          onClick={onGoHome}
          className="mb-5 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-gray-300 bg-white px-3.5 py-1.5 text-[12px] font-semibold text-[#374151] transition-colors hover:border-[#00B8D4] hover:bg-[#E0F7FA] hover:text-[#009FB8]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Home</span>
        </button>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.6fr_1fr]">
          {/* Primary cosmic hero bento card */}
          <div className="relative flex min-h-[260px] flex-col justify-end overflow-hidden rounded-2xl bg-[#120726] p-7 text-white shadow-lg sm:min-h-[300px]">
            <img
              src={MEDIA.bannerGeekBarPulse}
              alt="Geek Bar Pulse cosmic display"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090314]/90 via-[#090314]/35 to-transparent" />
            <div className="relative z-10 max-w-[460px]">
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.1em] text-white">
                <Sparkles className="h-3 w-3 text-[#EC4899]" />
                All-In-One Devices
              </span>
              <h1 className="mt-3 font-display text-[30px] font-extrabold leading-tight sm:text-[38px]">
                Disposable Devices
              </h1>
              <p className="mt-2 text-[13.5px] text-gray-200">
                Pre-filled, draw-activated, and ready out of the box—from sleek 4,000-puff minis
                to full-screen 15,000-puff dual-mesh flagships.
              </p>
            </div>
          </div>

          {/* Right stacked Bento feature tiles */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-1">
            <div className="flex flex-col justify-between rounded-2xl bg-[#111827] p-6 text-white">
              <BatteryCharging className="h-6 w-6 text-[#00B8D4]" />
              <div className="mt-4">
                <p className="font-display text-[26px] font-extrabold leading-none">USB-C</p>
                <p className="mt-1.5 text-[12.5px] text-gray-300">
                  Rechargeable coils built to finish every drop.
                </p>
              </div>
            </div>
            <div className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#00B8D4] to-[#0284C7] p-6 text-white">
              <Flame className="h-6 w-6 text-white" />
              <div className="mt-4">
                <p className="font-display text-[26px] font-extrabold leading-none">15,000+</p>
                <p className="mt-1.5 text-[12.5px] text-white/90">
                  Peak puff rating on Geek Bar Pulse editions.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Puff count filter pills */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {PUFF_FILTERS.map((label) => (
              <button
                key={label}
                type="button"
                onClick={() => setPuffFilter(label)}
                className={`cursor-pointer rounded-full px-4 py-2 text-[12.5px] font-semibold transition-colors ${
                  puffFilter === label
                    ? 'bg-[#111827] text-white'
                    : 'bg-white text-[#374151] ring-1 ring-gray-200 hover:ring-[#00B8D4]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <span className="text-[13px] text-[#6B7280]">
            {filtered.length} device{filtered.length === 1 ? '' : 's'}
          </span>
        </div>

        {/* Rounded Bento Card Grid */}
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <article
              key={product.id}
              className="group flex flex-col overflow-hidden rounded-2xl bg-white p-4 shadow-xs ring-1 ring-gray-100 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative flex h-56 items-center justify-center rounded-xl bg-[#F8FAFC] p-5">
                <span className="absolute left-3 top-3 rounded-full bg-[#111827] px-2.5 py-1 text-[10.5px] font-bold text-white">
                  {product.volume}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectProduct(product, '3d')}
                  className="absolute right-3 top-3 flex cursor-pointer items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[10.5px] font-semibold text-[#111827] shadow-sm transition-colors hover:bg-[#00B8D4] hover:text-white"
                >
                  <Box className="h-3 w-3" />
                  <span>3D</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectProduct(product, '2d')}
                  className="cursor-pointer"
                >
                  <img
                    src={product.image}
                    alt={product.title}
                    className="h-44 w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </button>
              </div>

              <div className="mt-4 flex flex-1 flex-col justify-between px-1">
                <div>
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#6B7280]">
                    {product.brand}
                  </p>
                  <h2 className="mt-1 text-[15px] font-bold leading-snug text-[#111827]">
                    {product.title}
                  </h2>
                  <div className="mt-2 flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`h-3.5 w-3.5 ${
                          product.rating >= s
                            ? 'fill-[#FBBF24] text-[#FBBF24]'
                            : 'text-[#D1D5DB]'
                        }`}
                      />
                    ))}
                    <span className="ml-1 text-[11px] text-[#6B7280]">
                      ({product.reviews} reviews)
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-3.5">
                  <div>
                    <span className="text-[11px] font-medium text-[#6B7280]">Starting at</span>
                    <p className="font-display text-[20px] font-extrabold leading-tight text-[#00B8D4]">
                      ${product.price.toFixed(2)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onAddToCart(product, 1)}
                    className="flex cursor-pointer items-center gap-1.5 rounded-full bg-[#111827] px-4 py-2.5 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#00B8D4]"
                  >
                    <ShoppingCart className="h-3.5 w-3.5" />
                    <span>Add</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
