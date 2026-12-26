import { ArrowLeft, Box, ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import { BrandLogosGrid } from '../components/BrandLogos';
import { ALL_PRODUCTS } from '../data/catalog';
import { Product } from '../types';

interface BrandsPageProps {
  initialBrand?: string | null;
  onGoHome: () => void;
  onSelectProduct: (product: Product, mode?: '2d' | '3d') => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export function BrandsPage({
  initialBrand = null,
  onGoHome,
  onSelectProduct,
  onAddToCart,
}: BrandsPageProps) {
  const [activeBrand, setActiveBrand] = useState<string | null>(initialBrand);

  const matchingProducts = activeBrand
    ? ALL_PRODUCTS.filter((p) => {
        const normBrand = p.brand.toLowerCase().replace(/\s+/g, '');
        const normSel = activeBrand.toLowerCase().replace(/\s+/g, '');
        return (
          normBrand.includes(normSel) ||
          normSel.includes(normBrand) ||
          p.title.toLowerCase().includes(activeBrand.toLowerCase())
        );
      })
    : ALL_PRODUCTS.slice(0, 6);

  return (
    <main className="min-h-[80vh] bg-white pb-16">
      {/* Architectural Typographic Header */}
      <section className="border-b-2 border-[#111827] bg-white">
        <div className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 lg:py-12">
          <button
            type="button"
            onClick={onGoHome}
            className="mb-6 inline-flex cursor-pointer items-center gap-1.5 border border-[#111827] px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.06em] text-[#111827] transition-colors hover:bg-[#111827] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </button>

          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#00B8D4]">
                Official Directory
              </p>
              <h1 className="mt-2 font-display text-[36px] font-extrabold uppercase leading-[1.02] tracking-tight text-[#111827] sm:text-[52px]">
                Shop By Brand
              </h1>
            </div>
            <p className="max-w-[380px] text-[13.5px] leading-relaxed text-[#4B5563]">
              Select any partner house below to inspect their signature e-liquids, salt formulations,
              and disposable hardware.
            </p>
          </div>
        </div>
      </section>

      {/* Bordered Interactive Brand Grid */}
      <section className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6">
        <div className="rounded-none border border-[#E5E7EB] bg-[#FAFAFA] px-6 py-4">
          <BrandLogosGrid
            onSelectBrand={(brand) =>
              setActiveBrand((prev) => (prev === brand ? null : brand))
            }
          />
        </div>

        {/* Active Spotlight Band */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 pb-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#6B7280]">
              {activeBrand ? 'Selected Brand' : 'Featured Across Brands'}
            </p>
            <h2 className="font-display text-[22px] font-extrabold uppercase text-[#111827]">
              {activeBrand || 'Popular Lineup'}
            </h2>
          </div>
          {activeBrand && (
            <button
              type="button"
              onClick={() => setActiveBrand(null)}
              className="cursor-pointer border border-gray-300 px-3.5 py-1.5 text-[12px] font-semibold text-[#374151] hover:border-[#111827]"
            >
              Show All Brands
            </button>
          )}
        </div>

        {matchingProducts.length === 0 ? (
          <div className="mt-8 border border-dashed border-gray-300 py-14 text-center">
            <p className="text-[15px] font-bold text-[#111827]">
              {activeBrand} restock coming soon
            </p>
            <p className="mt-1 text-[13px] text-[#6B7280]">
              Select another featured brand above or return to explore in-stock items.
            </p>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-px border border-[#E5E7EB] bg-[#E5E7EB] sm:grid-cols-2 lg:grid-cols-3">
            {matchingProducts.map((product) => (
              <article
                key={product.id}
                className="flex flex-col justify-between bg-white p-6 transition-colors hover:bg-[#F9FAFB]"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#00B8D4]">
                      {product.brand}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product, '3d')}
                      className="flex cursor-pointer items-center gap-1 text-[11px] font-semibold text-[#374151] hover:text-[#00B8D4]"
                    >
                      <Box className="h-3.5 w-3.5" />
                      <span>3D</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProduct(product, '2d')}
                    className="my-5 flex h-40 w-full cursor-pointer items-center justify-center"
                  >
                    <img
                      src={product.image}
                      alt={product.title}
                      className="max-h-40 object-contain"
                    />
                  </button>

                  <h3 className="text-[14.5px] font-bold leading-snug text-[#111827]">
                    {product.title}
                  </h3>
                </div>

                <div className="mt-5 flex items-center justify-between pt-3">
                  <span className="font-display text-[18px] font-extrabold text-[#111827]">
                    ${product.price.toFixed(2)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onAddToCart(product, 1)}
                    className="flex cursor-pointer items-center gap-1.5 bg-[#111827] px-4 py-2 text-[12px] font-bold uppercase tracking-[0.04em] text-white transition-colors hover:bg-[#00B8D4]"
                  >
                    <ShoppingCart className="h-3.5 w-3.5" />
                    <span>Add</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
