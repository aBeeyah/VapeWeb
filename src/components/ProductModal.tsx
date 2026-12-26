import { Box, Image as ImageIcon, Minus, Plus, ShoppingCart, Star, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Product } from '../types';
import { Product3DViewer } from './Product3DViewer';

interface ProductModalProps {
  product: Product | null;
  initialViewMode?: '2d' | '3d';
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export function ProductModal({
  product,
  initialViewMode = '2d',
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [viewMode, setViewMode] = useState<'2d' | '3d'>(initialViewMode);

  useEffect(() => {
    setViewMode(initialViewMode);
    setQuantity(1);
  }, [product?.id, initialViewMode]);

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart(product, quantity);
    setQuantity(1);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative grid w-full max-w-[780px] grid-cols-1 overflow-hidden rounded-lg bg-white shadow-2xl md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-20 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-gray-100 text-gray-600 transition-colors hover:bg-gray-200"
          aria-label="Close product details"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Image / 3D Viewer panel */}
        <div className="relative flex min-h-[300px] items-center justify-center bg-white md:min-h-[390px]">
          {/* 2D / 3D Toggle */}
          <div className="absolute left-3 top-3 z-10 inline-flex overflow-hidden rounded-md border border-gray-200 bg-white shadow-sm">
            <button
              type="button"
              onClick={() => setViewMode('2d')}
              className={`flex cursor-pointer items-center gap-1 px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                viewMode === '2d'
                  ? 'bg-[#00B8D4] text-white'
                  : 'text-[#374151] hover:bg-gray-50'
              }`}
            >
              <ImageIcon className="h-3.5 w-3.5" />
              <span>Photo</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('3d')}
              className={`flex cursor-pointer items-center gap-1 px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                viewMode === '3d'
                  ? 'bg-[#00B8D4] text-white'
                  : 'text-[#374151] hover:bg-gray-50'
              }`}
            >
              <Box className="h-3.5 w-3.5" />
              <span>3D Spin</span>
            </button>
          </div>

          {viewMode === '3d' ? (
            <div className="h-[320px] w-full md:h-full">
              <Product3DViewer product={product} />
            </div>
          ) : (
            <div className="flex h-full w-full items-center justify-center p-8">
              <img
                src={product.image}
                alt={product.title}
                className="max-h-72 w-full object-contain"
              />
            </div>
          )}
        </div>

        {/* Details panel */}
        <div className="flex flex-col justify-between border-t border-gray-100 bg-gray-50/50 p-6 md:border-l md:border-t-0">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#6B7280]">
              {product.brand}
            </p>
            <h3
              id="product-modal-title"
              className="mt-1.5 text-[18px] font-bold leading-snug text-[#111827]"
            >
              {product.title}
            </h3>

            <div className="mt-3 flex items-center gap-2">
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className={`h-4 w-4 ${
                      product.rating >= s
                        ? 'fill-[#FBBF24] text-[#FBBF24]'
                        : 'text-[#D1D5DB]'
                    }`}
                  />
                ))}
              </div>
              <span className="text-[12px] text-[#4B5563]">{product.reviews} reviews</span>
            </div>

            <p className="mt-4 text-[24px] font-bold text-[#00B8D4]">
              {product.pricePrefix ? `${product.pricePrefix} ` : ''}${product.price.toFixed(2)}
            </p>

            <div className="mt-2 flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#1DB954]" />
              <span className="text-[12.5px] font-medium text-[#16A34A]">
                In stock, {product.stock} units
              </span>
            </div>

            {product.volume && (
              <p className="mt-4 text-[12.5px] text-[#374151]">
                <span className="font-semibold">Size / Spec:</span> {product.volume}
              </p>
            )}

            <p className="mt-3 text-[13px] leading-relaxed text-[#4B5563]">
              {product.description}
            </p>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <div className="flex items-center rounded border border-gray-300 bg-white">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="flex h-10 w-9 cursor-pointer items-center justify-center text-gray-600 hover:bg-gray-100"
                aria-label="Decrease quantity"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-9 text-center text-[14px] font-semibold text-[#111827]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                className="flex h-10 w-9 cursor-pointer items-center justify-center text-gray-600 hover:bg-gray-100"
                aria-label="Increase quantity"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-[3px] bg-[#00B8D4] px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#009FB8]"
            >
              <ShoppingCart className="h-4 w-4" />
              <span>Add to Cart</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
