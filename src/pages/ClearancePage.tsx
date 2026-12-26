import { ArrowLeft, Box, Percent, ShoppingCart, Tag } from 'lucide-react';
import { DISPOSABLES, E_LIQUIDS, SALT_NICOTINE } from '../data/catalog';
import { Product } from '../types';

interface ClearancePageProps {
  onGoHome: () => void;
  onSelectProduct: (product: Product, mode?: '2d' | '3d') => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

const DEALS = [
  { product: E_LIQUIDS[1], discountPct: 30, originalPrice: 15.0 },
  { product: E_LIQUIDS[4], discountPct: 25, originalPrice: 16.0 },
  { product: SALT_NICOTINE[3], discountPct: 35, originalPrice: 26.0 },
  { product: SALT_NICOTINE[5], discountPct: 20, originalPrice: 12.5 },
  { product: DISPOSABLES[2], discountPct: 32, originalPrice: 6.7 },
  { product: DISPOSABLES[5], discountPct: 28, originalPrice: 7.65 },
];

export function ClearancePage({
  onGoHome,
  onSelectProduct,
  onAddToCart,
}: ClearancePageProps) {
  return (
    <main className="min-h-[80vh] bg-[#F8FAFC] pb-16">
      {/* Bold High-Contrast Promo Strip */}
      <section className="bg-black text-white">
        <div className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 lg:py-12">
          <button
            type="button"
            onClick={onGoHome}
            className="mb-6 inline-flex cursor-pointer items-center gap-1.5 rounded bg-white/10 px-3.5 py-1.5 text-[12px] font-semibold text-white transition-colors hover:bg-[#00B8D4]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </button>

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded bg-[#00B8D4] px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.1em] text-white">
                <Percent className="h-3.5 w-3.5" />
                <span>Limited Inventory</span>
              </div>
              <h1 className="mt-3 font-display text-[32px] font-extrabold uppercase leading-tight sm:text-[44px]">
                Clearance &amp; Flash Deals
              </h1>
              <p className="mt-2 max-w-[540px] text-[14px] text-gray-300">
                Save up to 35% on selected e-liquids, nicotine salts, and last-chance disposable
                runs while warehouse stock lasts.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 px-6 py-4">
              <Tag className="h-8 w-8 text-[#00B8D4]" />
              <div>
                <p className="font-display text-[28px] font-extrabold leading-none text-[#00B8D4]">
                  UP TO 35% OFF
                </p>
                <p className="mt-1 text-[12px] text-gray-300">No promo code required</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2-Column Stacked Deal Cards with Stock Bars */}
      <section className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {DEALS.map(({ product, discountPct, originalPrice }) => {
            const stockPct = Math.min(100, Math.max(12, Math.round((product.stock / 300) * 100)));
            return (
              <article
                key={product.id}
                className="flex flex-col overflow-hidden rounded-xl border border-[#E6EAEE] bg-white shadow-xs transition-all hover:border-[#00B8D4] hover:shadow-md sm:flex-row"
              >
                <div className="relative flex w-full shrink-0 items-center justify-center bg-white p-6 sm:w-[210px]">
                  <span className="absolute left-3 top-3 rounded bg-[#DC2626] px-2.5 py-1 text-[11px] font-extrabold text-white">
                    -{discountPct}%
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product, '2d')}
                    className="cursor-pointer"
                  >
                    <img
                      src={product.image}
                      alt={product.title}
                      className="h-36 w-full object-contain"
                    />
                  </button>
                </div>

                <div className="flex flex-1 flex-col justify-between border-t border-gray-100 p-5 sm:border-l sm:border-t-0">
                  <div>
                    <p className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#6B7280]">
                      {product.brand}
                    </p>
                    <h2 className="mt-1 text-[15.5px] font-bold leading-snug text-[#111827]">
                      {product.title}
                    </h2>

                    <div className="mt-3 flex items-baseline gap-2.5">
                      <span className="font-display text-[22px] font-extrabold text-[#00B8D4]">
                        ${product.price.toFixed(2)}
                      </span>
                      <span className="text-[14px] text-[#9CA3AF] line-through">
                        ${originalPrice.toFixed(2)}
                      </span>
                    </div>

                    {/* Stock progress bar */}
                    <div className="mt-3">
                      <div className="mb-1 flex items-center justify-between text-[11px] font-medium">
                        <span className="text-[#16A34A]">{product.stock} units remaining</span>
                        <span className="text-[#6B7280]">{stockPct}% stock</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
                        <div
                          className="h-full rounded-full bg-[#00B8D4]"
                          style={{ width: `${stockPct}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onAddToCart(product, 1)}
                      className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded bg-[#00B8D4] py-2.5 text-[12.5px] font-bold text-white transition-colors hover:bg-[#009FB8]"
                    >
                      <ShoppingCart className="h-3.5 w-3.5" />
                      <span>Add Deal</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product, '3d')}
                      className="flex cursor-pointer items-center gap-1 rounded border border-gray-300 px-3.5 py-2.5 text-[12.5px] font-semibold text-[#374151] hover:border-[#00B8D4] hover:text-[#00B8D4]"
                    >
                      <Box className="h-3.5 w-3.5" />
                      <span>3D</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
