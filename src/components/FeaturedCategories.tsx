import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { FEATURED_CATEGORIES } from '../data/catalog';

interface FeaturedCategoriesProps {
  onSelectCategory: (targetCategory: string) => void;
}

export function FeaturedCategories({ onSelectCategory }: FeaturedCategoriesProps) {
  const [activeDot, setActiveDot] = useState(0);
  const totalDots = 7;

  // Shift visible order smoothly when navigating pagination dots
  const visibleCategories = [
    ...FEATURED_CATEGORIES.slice(activeDot % FEATURED_CATEGORIES.length),
    ...FEATURED_CATEGORIES.slice(0, activeDot % FEATURED_CATEGORIES.length),
  ];

  const handlePrev = () => {
    setActiveDot((prev) => (prev - 1 + totalDots) % totalDots);
  };

  const handleNext = () => {
    setActiveDot((prev) => (prev + 1) % totalDots);
  };

  return (
    <section className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 lg:py-12">
      <h2 className="font-display text-[17px] font-bold uppercase tracking-[0.02em] text-[#111827] sm:text-[18px]">
        FEATURED PRODUCTS
      </h2>

      <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
        {visibleCategories.map((cat) => (
          <button
            key={`${cat.id}-${activeDot}`}
            type="button"
            onClick={() => onSelectCategory(cat.targetCategory)}
            className="group flex cursor-pointer flex-col items-center gap-4 focus:outline-none"
          >
            <div className="flex h-24 w-24 items-center justify-center rounded-lg bg-white transition-transform duration-200 group-hover:-translate-y-1 sm:h-28 sm:w-28">
              <img
                src={cat.image}
                alt={cat.label}
                className="h-full w-full object-contain mix-blend-multiply"
              />
            </div>
            <span className="text-[14px] font-medium text-[#1F2937] transition-colors group-hover:text-[#00B8D4]">
              {cat.label}
            </span>
          </button>
        ))}
      </div>

      {/* Pagination arrows + 7 dots */}
      <div className="mt-9 flex items-center justify-center gap-3.5">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous featured products"
          className="cursor-pointer p-1 text-[#9CA3AF] transition-colors hover:text-[#111827]"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-3">
          {Array.from({ length: totalDots }).map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setActiveDot(index)}
              aria-label={`Featured products page ${index + 1}`}
              className={`h-2.5 w-2.5 cursor-pointer rounded-full transition-all ${
                index === activeDot
                  ? 'bg-[#00B8D4] ring-1 ring-[#00B8D4]'
                  : 'border border-[#D1D5DB] bg-white hover:border-[#00B8D4]'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next featured products"
          className="cursor-pointer p-1 text-[#9CA3AF] transition-colors hover:text-[#111827]"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
