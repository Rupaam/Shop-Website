import React, { useEffect, useState } from 'react';
import { MessageCircle, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import { CATEGORIES } from '../data/products';
import type { Language, Translations } from '../data/translations';
import { calculateDiscountPercent, type Product } from '../utils/shopLogic';

interface ProductModalProps {
  product: Product | null;
  t: Translations;
  lang: Language;
  onClose: () => void;
  onAddToCart: (product: Product, size: string, color: string, quantity: number) => void;
  onBuyNow: (product: Product, size: string, color: string, quantity: number) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  t,
  lang,
  onClose,
  onAddToCart,
  onBuyNow,
}) => {
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0] ?? 'M');
      setSelectedColor(product.colors[0]?.name ?? 'Default');
      setQuantity(1);
    }
  }, [product]);

  if (!product) {
    return null;
  }

  const discount = calculateDiscountPercent(product.price, product.oldPrice);
  const catMeta = CATEGORIES.find((c) => c.slug === product.category);
  const categoryLabel =
    lang === 'bn' ? catMeta?.labelBn ?? product.category : catMeta?.labelEn ?? product.category;

  const whatsappDirect = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hello Treasure Hunt! I want to order:\nProduct: ${product.name}\nSize: ${selectedSize}\nColor: ${selectedColor}\nQuantity: ${quantity}\nPrice: ৳${product.price * quantity}`,
  )}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/90 text-slate-700 hover:bg-slate-100 flex items-center justify-center shadow-sm"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image */}
        <div className="md:col-span-6 bg-slate-100 relative min-h-[260px] md:min-h-full overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover ${product.imageFocusClass ?? ''}`}
          />
          {discount > 0 && (
            <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#D4AF37] text-[#0F1E36] text-xs font-extrabold tabular-nums">
              -{discount}%
            </span>
          )}
        </div>

        {/* Details & Variants */}
        <div className="md:col-span-6 p-6 flex flex-col">
          <p className="text-xs font-medium text-slate-500 mb-1">{categoryLabel}</p>
          <h2
            id="product-modal-title"
            className="font-display text-xl sm:text-2xl font-bold text-[#0F1E36] leading-tight"
          >
            {product.name}
          </h2>

          <div className="mt-3 flex items-baseline gap-2.5">
            <span className="text-2xl font-extrabold text-[#0F1E36] tabular-nums">
              ৳{product.price.toLocaleString('en-US')}
            </span>
            {product.oldPrice && product.oldPrice > product.price && (
              <span className="text-sm text-slate-400 line-through tabular-nums">
                ৳{product.oldPrice.toLocaleString('en-US')}
              </span>
            )}
            <span className="text-xs font-medium text-[#0D3B2E] ml-auto">
              {t.product.codAvailable}
            </span>
          </div>

          <p className="mt-4 text-sm text-slate-600 leading-relaxed">
            {product.description}
          </p>

          {/* Size Selector */}
          <div className="mt-5">
            <p className="text-xs font-semibold text-slate-700 mb-2">
              {t.product.selectSize}: <span className="text-[#0F1E36]">{selectedSize}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[2.5rem] h-9 px-3 rounded-lg text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-[#0F1E36] text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Color Selector */}
          <div className="mt-4">
            <p className="text-xs font-semibold text-slate-700 mb-2">
              {t.product.selectColor}: <span className="text-[#0F1E36]">{selectedColor}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((color) => {
                const active = selectedColor === color.name;
                return (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColor(color.name)}
                    className={`inline-flex items-center gap-2 h-9 px-3 rounded-lg border text-xs font-medium transition-colors ${
                      active
                        ? 'border-[#0F1E36] bg-slate-50 text-[#0F1E36]'
                        : 'border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-black/20 shrink-0"
                      style={{ backgroundColor: color.hex }}
                      aria-hidden="true"
                    />
                    <span>{color.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity */}
          <div className="mt-4 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-700">
              {t.product.quantity}
            </span>
            <div className="inline-flex items-center border border-slate-300 rounded-lg">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-9 h-9 flex items-center justify-center text-slate-700 hover:bg-slate-100"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-10 text-center text-sm font-bold tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="w-9 h-9 flex items-center justify-center text-slate-700 hover:bg-slate-100"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                onAddToCart(product, selectedSize, selectedColor, quantity);
                onClose();
              }}
              className="h-11 px-4 rounded-lg border border-[#0F1E36] text-[#0F1E36] text-sm font-bold hover:bg-slate-50 inline-flex items-center justify-center gap-1.5"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span>{t.product.addToCart}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onBuyNow(product, selectedSize, selectedColor, quantity);
                onClose();
              }}
              className="h-11 px-4 rounded-lg bg-[#0F1E36] text-white text-sm font-bold hover:bg-[#0D3B2E] transition-colors"
            >
              {t.product.buyNow}
            </button>
          </div>

          <a
            href={whatsappDirect}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2.5 h-10 px-4 rounded-lg bg-[#0D3B2E] text-white text-xs font-semibold hover:bg-[#124E3E] inline-flex items-center justify-center gap-2 transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-[#F4D06F]" aria-hidden="true" />
            <span>{t.product.orderWhatsapp}</span>
          </a>
        </div>
      </div>
    </div>
  );
};
