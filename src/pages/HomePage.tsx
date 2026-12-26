import { ArrowLeft, Home, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { FeaturedBrands } from '../components/FeaturedBrands';
import { FeaturedCategories } from '../components/FeaturedCategories';
import { HeroCarousel } from '../components/HeroCarousel';
import { ProductSection } from '../components/ProductSection';
import { GeekBarPulseBanner, JustRedsBluesBanner } from '../components/PromoBanners';
import { ALL_PRODUCTS, DISPOSABLES, E_LIQUIDS, SALT_NICOTINE } from '../data/catalog';
import { Product } from '../types';

interface HomePageProps {
  searchQuery: string;
  selectedCategory: string;
  activeBrandFilter: string | null;
  onClearFilters: () => void;
  onSelectBrand: (brand: string) => void;
  onSelectCategory: (target: string) => void;
  onSelectProduct: (product: Product, mode?: '2d' | '3d') => void;
}

export function HomePage({
  searchQuery,
  selectedCategory,
  activeBrandFilter,
  onClearFilters,
  onSelectBrand,
  onSelectCategory,
  onSelectProduct,
}: HomePageProps) {
  const [showBackHome, setShowBackHome] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackHome(window.scrollY > 450);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const hasFilter =
    searchQuery.trim().length > 0 ||
    selectedCategory !== 'All categories' ||
    Boolean(activeBrandFilter);

  const filteredProducts = hasFilter
    ? ALL_PRODUCTS.filter((p) => {
        const matchesQuery =
          !searchQuery.trim() ||
          p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.brand.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesCategory =
          selectedCategory === 'All categories' ||
          (selectedCategory === 'E-Liquids' && p.category === 'e-liquids') ||
          (selectedCategory === 'Salt Nicotine' && p.category === 'salt-nicotine') ||
          (selectedCategory === 'Disposables' && p.category === 'disposables');

        const matchesBrand =
          !activeBrandFilter ||
          p.brand.toLowerCase().replace(/\s+/g, '') ===
            activeBrandFilter.toLowerCase().replace(/\s+/g, '') ||
          p.title.toLowerCase().includes(activeBrandFilter.toLowerCase());

        return matchesQuery && matchesCategory && matchesBrand;
      })
    : [];

  return (
    <main className="bg-white">
      {hasFilter && (
        <div className="mx-auto max-w-[1320px] px-4 pt-6 sm:px-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded border border-[#E6EAEE] bg-[#F8FAFC] px-4 py-2.5 text-[13px]">
            <span className="text-[#374151]">
              Showing <strong>{filteredProducts.length}</strong> result
              {filteredProducts.length === 1 ? '' : 's'}
              {searchQuery.trim() ? ` for "${searchQuery.trim()}"` : ''}
              {selectedCategory !== 'All categories' ? ` in ${selectedCategory}` : ''}
              {activeBrandFilter ? ` • Brand: ${activeBrandFilter}` : ''}
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClearFilters}
                className="flex cursor-pointer items-center gap-1 rounded border border-[#00B8D4] px-3 py-1 text-[12px] font-semibold text-[#00B8D4] transition-colors hover:bg-[#00B8D4] hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to Home
              </button>
              <button
                type="button"
                onClick={onClearFilters}
                className="flex cursor-pointer items-center gap-1 font-semibold text-[#4B5563] hover:text-[#111827]"
              >
                <X className="h-3.5 w-3.5" />
                Clear filter
              </button>
            </div>
          </div>
          {filteredProducts.length > 0 ? (
            <ProductSection
              id="search-results"
              title="FILTERED RESULTS"
              products={filteredProducts}
              onViewAll={onClearFilters}
              onSelectProduct={onSelectProduct}
            />
          ) : (
            <div className="rounded border border-[#E6EAEE] py-12 text-center text-[14px] text-[#6B7280]">
              No matching products found. Try clearing your filter to browse all collections.
            </div>
          )}
        </div>
      )}

      <HeroCarousel />

      <FeaturedCategories onSelectCategory={onSelectCategory} />

      <ProductSection
        id="e-liquids"
        title="E-LIQUIDS"
        products={E_LIQUIDS}
        onViewAll={() => onSelectCategory('e-liquids')}
        onSelectProduct={onSelectProduct}
      />

      <JustRedsBluesBanner onClick={() => onSelectCategory('e-liquids')} />

      <ProductSection
        id="salt-nicotine"
        title="SALT NICOTINE"
        products={SALT_NICOTINE}
        onViewAll={() => onSelectCategory('salt-nicotine')}
        onSelectProduct={onSelectProduct}
      />

      <GeekBarPulseBanner onClick={() => onSelectCategory('disposables')} />

      <ProductSection
        id="disposables"
        title="DISPOSABLES"
        products={DISPOSABLES}
        onViewAll={() => onSelectCategory('disposables')}
        onSelectProduct={onSelectProduct}
      />

      <FeaturedBrands onSelectBrand={onSelectBrand} />

      {showBackHome && (
        <button
          type="button"
          onClick={() => {
            onClearFilters();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="fixed bottom-6 right-6 z-30 flex cursor-pointer items-center gap-2 rounded-full bg-[#111827] px-4 py-2.5 text-[12.5px] font-semibold text-white shadow-lg transition-all hover:bg-[#00B8D4]"
          aria-label="Return to homepage top"
        >
          <Home className="h-4 w-4" />
          <span>Back to Home</span>
        </button>
      )}
    </main>
  );
}
