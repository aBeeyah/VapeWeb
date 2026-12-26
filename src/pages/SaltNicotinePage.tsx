import { ArrowLeft, Box, Droplets, ShoppingCart, Snowflake, Star } from 'lucide-react';
import { useState } from 'react';
import { SALT_NICOTINE } from '../data/catalog';
import { Product } from '../types';

interface SaltNicotinePageProps {
  onGoHome: () => void;
  onSelectProduct: (product: Product, mode?: '2d' | '3d') => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

const STRENGTH_GUIDE = [
  {
    mg: '20mg',
    label: 'Smooth Entry',
    detail: 'Balanced throat hit designed for all-day low-wattage pod systems (10W–15W).',
    cooling: 'Medium Ice',
  },
  {
    mg: '35mg',
    label: 'Classic Balance',
    detail: 'Our most popular nicotine salt strength offering crisp flavor and quick satisfaction.',
    cooling: 'Crisp Mint',
  },
  {
    mg: '50mg',
    label: 'Maximum Chill',
    detail: 'High-concentration salt formula ideal for compact MTL draw-activated devices.',
    cooling: 'Arctic Frost',
  },
];

export function SaltNicotinePage({
  onGoHome,
  onSelectProduct,
  onAddToCart,
}: SaltNicotinePageProps) {
  const [selectedStrength, setSelectedStrength] = useState(1);

  return (
    <main className="min-h-[80vh] bg-[#0B1117] pb-16 text-white">
      {/* Dark Studio Hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#070B0F] via-[#0D1B26] to-[#08121A]">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-25 blur-3xl"
          style={{ background: '#00B8D4' }}
        />
        <div className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 lg:py-14">
          <button
            type="button"
            onClick={onGoHome}
            className="mb-6 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 text-[12px] font-semibold text-gray-200 transition-colors hover:border-[#00B8D4] hover:bg-[#00B8D4]/15 hover:text-[#38BDF8]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </button>

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#00B8D4]/40 bg-[#00B8D4]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#38BDF8]">
                <Snowflake className="h-3.5 w-3.5" />
                <span>Ice &amp; Mint Vault</span>
              </div>
              <h1 className="mt-4 font-display text-[32px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-[46px]">
                Salt Nicotine Studio
              </h1>
              <p className="mt-3 max-w-[540px] text-[14.5px] leading-relaxed text-[#94A3B8]">
                Smooth, crisp peppermint, spearmint, and wintergreen nicotine salts engineered for
                compact pod kits. Choose your strength below to explore the right pairing.
              </p>
            </div>

            {/* Interactive Strength Switcher */}
            <div className="w-full max-w-[420px] rounded-xl border border-white/10 bg-white/5 p-4">
              <div className="grid grid-cols-3 gap-2">
                {STRENGTH_GUIDE.map((item, idx) => (
                  <button
                    key={item.mg}
                    type="button"
                    onClick={() => setSelectedStrength(idx)}
                    className={`cursor-pointer rounded-lg py-2.5 text-center transition-colors ${
                      selectedStrength === idx
                        ? 'bg-[#00B8D4] text-white'
                        : 'bg-white/5 text-gray-300 hover:bg-white/10'
                    }`}
                  >
                    <p className="font-display text-[17px] font-extrabold">{item.mg}</p>
                    <p className="text-[10px] font-medium opacity-85">{item.label}</p>
                  </button>
                ))}
              </div>
              <p className="mt-3 text-[12.5px] leading-relaxed text-[#CBD5E1]">
                {STRENGTH_GUIDE[selectedStrength].detail}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Horizontal Spotlight Product Cards */}
      <section className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-display text-[18px] font-bold uppercase tracking-[0.06em] text-white">
            Featured Salt Formulations
          </h2>
          <span className="flex items-center gap-1.5 text-[12px] font-medium text-[#38BDF8]">
            <Droplets className="h-3.5 w-3.5" />
            Selected Strength: {STRENGTH_GUIDE[selectedStrength].mg}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {SALT_NICOTINE.map((product) => (
            <article
              key={product.id}
              className="group grid grid-cols-1 overflow-hidden rounded-xl border border-white/10 bg-[#121A23] transition-all duration-200 hover:border-[#00B8D4]/60 sm:grid-cols-[200px_1fr]"
            >
              <div className="relative flex items-center justify-center bg-white p-5">
                <button
                  type="button"
                  onClick={() => onSelectProduct(product, '2d')}
                  className="cursor-pointer"
                >
                  <img
                    src={product.image}
                    alt={product.title}
                    className="h-40 w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </button>
              </div>

              <div className="flex flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#38BDF8]">
                      {product.brand}
                    </span>
                    <span className="rounded border border-white/15 px-2 py-0.5 text-[10.5px] font-semibold text-gray-300">
                      {product.volume}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-[16px] font-bold leading-snug text-white">
                    {product.title}
                  </h3>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-[#94A3B8]">
                    {product.description}
                  </p>
                  <div className="mt-3 flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`h-3.5 w-3.5 ${
                          product.rating >= s
                            ? 'fill-[#FBBF24] text-[#FBBF24]'
                            : 'text-gray-600'
                        }`}
                      />
                    ))}
                    <span className="ml-1.5 text-[11px] text-gray-400">
                      {product.reviews} reviews • {product.stock} in stock
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3.5">
                  <p className="font-display text-[20px] font-extrabold text-[#38BDF8]">
                    ${product.price.toFixed(2)}
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product, '3d')}
                      className="flex cursor-pointer items-center gap-1 rounded-md border border-white/20 px-3 py-2 text-[12px] font-semibold text-white transition-colors hover:border-[#00B8D4] hover:text-[#38BDF8]"
                    >
                      <Box className="h-3.5 w-3.5" />
                      <span>3D</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onAddToCart(product, 1)}
                      className="flex cursor-pointer items-center gap-1.5 rounded-md bg-[#00B8D4] px-4 py-2 text-[12px] font-semibold text-white transition-colors hover:bg-[#009FB8]"
                    >
                      <ShoppingCart className="h-3.5 w-3.5" />
                      <span>Add to Cart</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="mt-12 overflow-hidden rounded-xl border border-white/10 bg-[#121A23]">
          <div className="border-b border-white/10 px-6 py-4">
            <h3 className="font-display text-[15px] font-bold uppercase tracking-[0.06em] text-white">
              Quick Spec Comparison
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-[13px]">
              <thead className="bg-white/5 text-[11px] uppercase tracking-[0.08em] text-[#94A3B8]">
                <tr>
                  <th className="px-6 py-3">Product</th>
                  <th className="px-6 py-3">Brand</th>
                  <th className="px-6 py-3">Bottle Size</th>
                  <th className="px-6 py-3">Cooling Tier</th>
                  <th className="px-6 py-3 text-right">Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-gray-200">
                {SALT_NICOTINE.map((p, idx) => (
                  <tr key={p.id} className="hover:bg-white/5">
                    <td className="px-6 py-3.5 font-medium text-white">{p.title}</td>
                    <td className="px-6 py-3.5 text-[#38BDF8]">{p.brand}</td>
                    <td className="px-6 py-3.5">{p.volume}</td>
                    <td className="px-6 py-3.5">{idx % 2 === 0 ? 'High Chill' : 'Crisp Mint'}</td>
                    <td className="px-6 py-3.5 text-right font-bold text-[#38BDF8]">
                      ${p.price.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}
