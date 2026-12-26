import { BrandLogosGrid } from './BrandLogos';

interface FeaturedBrandsProps {
  onSelectBrand: (brand: string) => void;
}

export function FeaturedBrands({ onSelectBrand }: FeaturedBrandsProps) {
  return (
    <section id="brands" className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 lg:py-12">
      <h2 className="font-display text-[17px] font-bold uppercase tracking-[0.02em] text-[#111827] sm:text-[18px]">
        FEATURED BRANDS
      </h2>
      <div className="mt-4">
        <BrandLogosGrid onSelectBrand={onSelectBrand} />
      </div>
    </section>
  );
}
