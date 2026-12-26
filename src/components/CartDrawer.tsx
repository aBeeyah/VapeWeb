import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [checkedOut, setCheckedOut] = useState(false);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const handleCheckout = () => {
    setCheckedOut(true);
    setTimeout(() => {
      onClearCart();
    }, 300);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-[400px] flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-[#00B8D4]" />
            <h2 className="text-[16px] font-bold text-[#111827]">
              Your Cart ({items.reduce((acc, i) => acc + i.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setCheckedOut(false);
              onClose();
            }}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-gray-500 hover:bg-gray-100 hover:text-gray-900"
            aria-label="Close cart"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {checkedOut ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E0F7FA] text-[#00B8D4]">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <h3 className="mt-4 text-[17px] font-bold text-[#111827]">Order Received</h3>
              <p className="mt-2 max-w-[260px] text-[13px] text-[#4B5563]">
                Thank you for shopping with ZVape. This prototype order has been confirmed.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCheckedOut(false);
                  onClose();
                }}
                className="mt-6 cursor-pointer rounded-[3px] bg-[#00B8D4] px-6 py-2.5 text-[13px] font-semibold text-white hover:bg-[#009FB8]"
              >
                Continue Shopping
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag className="h-12 w-12 text-gray-300" />
              <p className="mt-3 text-[15px] font-semibold text-[#374151]">Your cart is empty</p>
              <p className="mt-1 text-[13px] text-[#6B7280]">
                Browse e-liquids, salt nicotine, and disposables to get started.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="flex gap-3.5 py-4">
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded border border-gray-100 bg-white p-1.5">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div>
                      <p className="text-[10px] font-bold uppercase text-[#6B7280]">
                        {product.brand}
                      </p>
                      <p className="line-clamp-2 text-[12.5px] font-medium text-[#111827]">
                        {product.title}
                      </p>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center rounded border border-gray-200">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, -1)}
                          className="flex h-6 w-6 cursor-pointer items-center justify-center text-gray-600 hover:bg-gray-100"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-6 text-center text-[12px] font-semibold">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, 1)}
                          className="flex h-6 w-6 cursor-pointer items-center justify-center text-gray-600 hover:bg-gray-100"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <span className="text-[13.5px] font-bold text-[#00B8D4]">
                          ${(product.price * quantity).toFixed(2)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          className="cursor-pointer text-gray-400 hover:text-red-500"
                          aria-label={`Remove ${product.title}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && !checkedOut && (
          <div className="border-t border-gray-200 bg-gray-50 px-5 py-4">
            <div className="mb-3 flex items-center justify-between text-[15px]">
              <span className="font-medium text-[#374151]">Subtotal</span>
              <span className="text-[18px] font-bold text-[#111827]">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCheckout}
              className="w-full cursor-pointer rounded-[3px] bg-[#00B8D4] py-3 text-[13.5px] font-bold uppercase tracking-[0.04em] text-white transition-colors hover:bg-[#009FB8]"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
