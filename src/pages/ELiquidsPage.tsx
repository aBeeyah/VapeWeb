import { ArrowLeft, Box, ShoppingCart, SlidersHorizontal, Star } from 'lucide-react';
import { useMemo, useState } from 'react';
import { E_LIQUIDS, MEDIA } from '../data/catalog';
import { Product } from '../types';

interface ELiquidsPageProps {
  onGoHome: () => void;
  onSelectProduct: (product: Product, mode?: '2d' | '3d') => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

const VOLUME_FILTERS = ['All Sizes', '60ml', '100ml', '120ml'];
const FLAVOR_FILTERS = ['All Flavors', 'Candy', 'Fruit', 'Cream'];

function matchFlavor(p: Product, flavor: string): boolean {
  if (flavor === 'All Flavors') return true;
  const text = `${p.title} ${p.description}`.toLowerCase();
  if (flavor === 'Candy') return text.includes('bubblegum') || text.includes('worms') || text.includes('cotton candy');
  if (flavor === 'Fruit') return text.includes('strawberry') || text.includes('peach') || text.includes('tropical') || text.includes('pineapple') || text.includes('watermelon');
  if (flavor === 'Cream') return text.includes('milk') || text.includes('cream') || text.includes('coconut');
  return true;
}

export function ELiquidsPage({ onGoHome, onSelectProduct, onAddToCart }: ELiquidsPageProps) {
  const [selectedVolume, setSelectedVolume] = useState('All Sizes');
  const [selectedFlavor, setSelectedFlavor] = useState('All Flavors');
  const [selectedBrand, setSelectedBrand] = useState('All Brands');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'rating'>('featured');
  const [maxPrice, setMaxPrice] = useState(20);

  const brands = useMemo(() => ['All Brands', ...Array.from(new Set(E_LIQUIDS.map((p) => p.brand)))], []);

  const filtered = useMemo(() => {
    const list = E_LIQUIDS.filter((p) => {
      if (selectedVolume !== 'All Sizes' && p.volume !== selectedVolume) return false;
      if (!matchFlavor(p, selectedFlavor)) return false;
      if (selectedBrand !== 'All Brands' && p.brand !== selectedBrand) return false;
      if (p.price > maxPrice) return false;
      return true;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'rating') return [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [selectedVolume, selectedFlavor, selectedBrand, maxPrice, sortBy]);

  return (
    <main className="min-h-[80vh] bg-[#F8FAFC] pb-16">
      {/* Editorial Asymmetric Split Hero */}
      <section className="border-b border-[#E6EAEE] bg-white">
        <div className="mx-auto max-w-[1320px] px-4 py-8 sm:px-6 lg:py-10">
          <button
            type="button"
            onClick={onGoHome}
            className="mb-5 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-gray-200 px-3.5 py-1.5 text-[12px] font-semibold text-[#374151] transition-colors hover:border-[#00B8D4] hover:bg-[#E0F7FA] hover:text-[#009FB8]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </button>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#00B8D4]">
                Freebase Collection
              </p>
              <h1 className="mt-2 font-display text-[30px] font-extrabold leading-[1.1] tracking-tight text-[#111827] sm:text-[42px]">
                Crafted E-Liquids for Every Flavor Profile
              </h1>
              <p className="mt-3 max-w-[520px] text-[14.5px] leading-relaxed text-[#4B5563]">
                Explore candy classics, crisp tropical fruit blends, and velvety cream finishes in
                60ml, 100ml, and 120ml bottles. Click any bottle&apos;s 3D button to inspect it in 360°.
              </p>

              <div className="mt-6 flex flex-wrap gap-6 border-t border-gray-100 pt-5">
                <div>
                  <p className="font-display text-[22px] font-extrabold text-[#111827]">60–120ml</p>
                  <p className="text-[12px] text-[#6B7280]">Bottle Sizes</p>
                </div>
                <div>
                  <p className="font-display text-[22px] font-extrabold text-[#00B8D4]">70 / 30</p>
                  <p className="text-[12px] text-[#6B7280]">VG / PG Blend</p>
                </div>
                <div>
                  <p className="font-display text-[22px] font-extrabold text-[#111827]">5+</p>
                  <p className="text-[12px] text-[#6B7280]">Top Brands</p>
                </div>
              </div>
            </div>

            <div className="relative h-[220px] overflow-hidden rounded-xl bg-[#1e1040] shadow-lg sm:h-[260px]">
              <img
                src={MEDIA.bannerJustRedsBlues}
                alt="Featured E-Liquids showcase"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#0f172a]/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
                <div>
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#38BDF8]">
                    Spotlight Series
                  </p>
                  <p className="font-display text-[22px] font-extrabold">JUST REDS &amp; BLUES</p>
                </div>
                <span className="rounded bg-[#00B8D4] px-3 py-1 text-[11px] font-bold uppercase">
                  100mL
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sidebar + 3-Column Spacious Grid */}
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-8 px-4 pt-9 sm:px-6 lg:grid-cols-[260px_1fr]">
        {/* Filter Sidebar */}
        <aside className="h-fit rounded-xl border border-[#E6EAEE] bg-white p-5 shadow-xs">
          <div className="mb-4 flex items-center justify-between border-b border-gray-100 pb-3">
            <div className="flex items-center gap-2 text-[14px] font-bold text-[#111827]">
              <SlidersHorizontal className="h-4 w-4 text-[#00B8D4]" />
              <span>Filter E-Liquids</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setSelectedVolume('All Sizes');
                setSelectedFlavor('All Flavors');
                setSelectedBrand('All Brands');
                setMaxPrice(20);
                setSortBy('featured');
              }}
              className="cursor-pointer text-[11.5px] font-semibold text-[#00B8D4] hover:underline"
            >
              Reset
            </button>
          </div>

          <div className="space-y-5">
            {/* Flavor profile */}
            <div>
              <p className="mb-2 text-[11.5px] font-bold uppercase tracking-[0.06em] text-[#6B7280]">
                Flavor Profile
              </p>
              <div className="flex flex-wrap gap-1.5">
                {FLAVOR_FILTERS.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setSelectedFlavor(f)}
                    className={`cursor-pointer rounded-md px-2.5 py-1.5 text-[12px] font-medium transition-colors ${
                      selectedFlavor === f
                        ? 'bg-[#00B8D4] text-white'
                        : 'bg-gray-100 text-[#374151] hover:bg-gray-200'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {/* Bottle size */}
            <div>
              <p className="mb-2 text-[11.5px] font-bold uppercase tracking-[0.06em] text-[#6B7280]">
                Bottle Size
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {VOLUME_FILTERS.map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setSelectedVolume(v)}
                    className={`cursor-pointer rounded-md border px-2.5 py-1.5 text-[12px] font-medium transition-colors ${
                      selectedVolume === v
                        ? 'border-[#00B8D4] bg-[#E0F7FA] text-[#009FB8]'
                        : 'border-gray-200 text-[#374151] hover:border-gray-300'
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            {/* Brand selector */}
            <div>
              <label
                htmlFor="eliquid-brand-filter"
                className="mb-2 block text-[11.5px] font-bold uppercase tracking-[0.06em] text-[#6B7280]"
              >
                Brand
              </label>
              <select
                id="eliquid-brand-filter"
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-[13px] text-[#111827] focus:border-[#00B8D4] focus:outline-none"
              >
                {brands.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            {/* Max price slider */}
            <div>
              <div className="mb-1.5 flex items-center justify-between text-[11.5px] font-bold uppercase tracking-[0.06em] text-[#6B7280]">
                <span>Max Price</span>
                <span className="text-[#00B8D4]">${maxPrice.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={10}
                max={20}
                step={0.5}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="h-1.5 w-full cursor-pointer accent-[#00B8D4]"
              />
            </div>
          </div>
        </aside>

        {/* Results Column */}
        <section>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-[13.5px] text-[#4B5563]">
              Showing <strong className="text-[#111827]">{filtered.length}</strong> of{' '}
              {E_LIQUIDS.length} e-liquids
            </p>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'featured' | 'price-asc' | 'rating')}
              aria-label="Sort e-liquids"
              className="rounded-md border border-gray-200 bg-white px-3 py-2 text-[13px] font-medium text-[#374151] focus:border-[#00B8D4] focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-xl border border-gray-200 bg-white py-16 text-center">
              <p className="text-[15px] font-semibold text-[#111827]">No matching e-liquids</p>
              <p className="mt-1 text-[13px] text-[#6B7280]">
                Try widening your price or flavor filters.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((product) => (
                <article
                  key={product.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[#E6EAEE] bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(0,0,0,0.08)]"
                >
                  <div className="relative flex h-56 items-center justify-center bg-white p-6">
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-[#F1F5F9] px-2.5 py-0.5 text-[10.5px] font-bold text-[#334155]">
                      {product.volume}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product, '3d')}
                      className="absolute right-3.5 top-3.5 flex cursor-pointer items-center gap-1 rounded-full bg-[#111827] px-2.5 py-1 text-[10.5px] font-semibold text-white transition-colors hover:bg-[#00B8D4]"
                    >
                      <Box className="h-3 w-3" />
                      <span>3D Spin</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product, '2d')}
                      className="flex h-full w-full cursor-pointer items-center justify-center"
                    >
                      <img
                        src={product.image}
                        alt={product.title}
                        className="max-h-44 w-full object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    </button>
                  </div>

                  <div className="flex flex-1 flex-col justify-between border-t border-gray-100 bg-[#FAFCFE] p-5">
                    <div>
                      <p className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#00B8D4]">
                        {product.brand}
                      </p>
                      <h2 className="mt-1 text-[14.5px] font-bold leading-snug text-[#111827]">
                        {product.title}
                      </h2>
                      <p className="mt-1.5 line-clamp-2 text-[12.5px] text-[#6B7280]">
                        {product.description}
                      </p>
                      <div className="mt-3 flex items-center gap-1">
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
                        <span className="ml-1 text-[11px] text-[#4B5563]">
                          ({product.reviews})
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between pt-3">
                      <span className="text-[19px] font-extrabold text-[#111827]">
                        ${product.price.toFixed(2)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onAddToCart(product, 1)}
                        className="flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#00B8D4] px-4 py-2 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#009FB8]"
                      >
                        <ShoppingCart className="h-3.5 w-3.5" />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
