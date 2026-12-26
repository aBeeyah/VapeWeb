import { Box, Star } from 'lucide-react';
import { MouseEvent, useState } from 'react';
import { Product } from '../types';

interface ProductSectionProps {
  id: string;
  title: string;
  products: Product[];
  onViewAll: () => void;
  onSelectProduct: (product: Product, mode?: '2d' | '3d') => void;
}

function StarRating({ rating, reviews }: { rating: number; reviews: number }) {
  return (
    <div className="mt-2.5 flex items-center gap-1">
      <div className="flex items-center gap-0.5" aria-label={`Rated ${rating} out of 5 stars`}>
        {[1, 2, 3, 4, 5].map((star) => {
          const isFull = rating >= star;
          const isHalf = !isFull && rating >= star - 0.5;
          return (
            <Star
              key={star}
              className={`h-3.5 w-3.5 ${
                isFull
                  ? 'fill-[#FBBF24] text-[#FBBF24]'
                  : isHalf
                    ? 'fill-[#FDE68A] text-[#FBBF24]'
                    : 'fill-transparent text-[#D1D5DB]'
              }`}
            />
          );
        })}
      </div>
      <span className="ml-1 text-[11px] text-[#4B5563]">{reviews} reviews</span>
    </div>
  );
}

interface TiltState {
  id: string;
  rx: number;
  ry: number;
}

export function ProductSection({
  id,
  title,
  products,
  onViewAll,
  onSelectProduct,
}: ProductSectionProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [tilt, setTilt] = useState<TiltState | null>(null);

  const handleCardMove = (e: MouseEvent<HTMLElement>, productId: string) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      id: productId,
      rx: -py * 6,
      ry: px * 7,
    });
  };

  return (
    <section id={id} className="mx-auto max-w-[1320px] px-4 py-7 sm:px-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-display text-[17px] font-bold uppercase tracking-[0.02em] text-[#111827] sm:text-[18px]">
          {title}
        </h2>
        <button
          type="button"
          onClick={onViewAll}
          className="cursor-pointer text-[13px] font-semibold text-[#00B8D4] transition-colors hover:text-[#009FB8] hover:underline"
        >
          View all
        </button>
      </div>

      {/* Bordered 6-column product strip matching Figma with subtle 3D tilt hover */}
      <div
        className="grid grid-cols-1 border border-[#E6EAEE] bg-white sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6"
        onMouseLeave={() => {
          setHoveredId(null);
          setTilt(null);
        }}
      >
        {products.map((product) => {
          const isHovered = hoveredId === product.id;
          const showAction =
            isHovered || (hoveredId === null && Boolean(product.defaultFeaturedAction));
          const cardTilt = tilt && tilt.id === product.id ? tilt : null;

          return (
            <article
              key={product.id}
              onMouseEnter={() => setHoveredId(product.id)}
              onMouseMove={(e) => handleCardMove(e, product.id)}
              onMouseLeave={() => setTilt(null)}
              style={
                cardTilt
                  ? {
                      transform: `perspective(850px) rotateX(${cardTilt.rx.toFixed(2)}deg) rotateY(${cardTilt.ry.toFixed(2)}deg) translateZ(6px)`,
                    }
                  : undefined
              }
              className={`group relative flex flex-col justify-between bg-white px-4 pt-5 pb-4 transition-all duration-150 will-change-transform ${
                showAction
                  ? 'z-10 -my-px shadow-[0_14px_30px_rgba(0,0,0,0.13)] ring-1 ring-[#E5E7EB]'
                  : 'border-b border-[#F1F5F9] sm:border-r lg:border-b-0 last:border-r-0'
              }`}
            >
              <div>
                {/* Subtle 3D indicator badge on hover */}
                <button
                  type="button"
                  onClick={() => onSelectProduct(product, '3d')}
                  title="Inspect in 3D"
                  aria-label={`Inspect ${product.title} in 3D`}
                  className={`absolute right-2.5 top-2.5 z-10 flex cursor-pointer items-center gap-1 rounded bg-[#111827]/85 px-1.5 py-0.5 text-[10px] font-semibold text-white transition-opacity ${
                    isHovered ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <Box className="h-3 w-3 text-[#00B8D4]" />
                  <span>3D</span>
                </button>

                {/* Product image container */}
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="mb-5 flex h-40 w-full cursor-pointer items-center justify-center overflow-hidden bg-white focus:outline-none"
                >
                  <img
                    src={product.image}
                    alt={product.title}
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </button>

                {/* Brand eyebrow */}
                <p className="text-[10px] font-bold uppercase tracking-[0.04em] text-[#4B5563]">
                  {product.brand}
                </p>

                {/* Product Title */}
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="mt-1.5 block cursor-pointer text-left text-[12.5px] font-medium leading-[1.45] text-[#1E4E79] transition-colors hover:text-[#00B8D4]"
                >
                  {product.title}
                </button>

                {/* Price */}
                <p className="mt-2.5 text-[15px] font-semibold text-[#00B8D4]">
                  {product.pricePrefix ? `${product.pricePrefix} ` : ''}${product.price.toFixed(2)}
                </p>

                {/* Ratings & reviews */}
                <StarRating rating={product.rating} reviews={product.reviews} />

                {/* Stock status */}
                <div className="mt-2.5 flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#1DB954]" aria-hidden="true" />
                  <span className="text-[11px] font-medium text-[#16A34A]">
                    In stock, {product.stock} units
                  </span>
                </div>
              </div>

              {/* View Details cyan bottom bar on active/hovered card */}
              <div
                className={`mt-4 transition-all duration-200 ${
                  showAction ? 'opacity-100' : 'pointer-events-none opacity-0'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="w-full cursor-pointer rounded-[2px] bg-[#00B8D4] py-2 text-center text-[12.5px] font-semibold text-white transition-colors hover:bg-[#009FB8]"
                >
                  View Details
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
