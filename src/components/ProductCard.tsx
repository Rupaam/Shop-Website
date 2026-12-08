import React, { useState } from 'react';
import { CATEGORIES } from '../data/products';
import type { Language, Translations } from '../data/translations';
import { calculateDiscountPercent, type Product } from '../utils/shopLogic';

interface ProductCardProps {
  product: Product;
  t: Translations;
  lang: Language;
  onSelectProduct: (product: Product) => void;
  onBuyNow: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  t,
  lang,
  onSelectProduct,
  onBuyNow,
}) => {
  const [imgError, setImgError] = useState(false);
  const discount = calculateDiscountPercent(product.price, product.oldPrice);
  const catMeta = CATEGORIES.find((c) => c.slug === product.category);
  const categoryLabel =
    lang === 'bn' ? catMeta?.labelBn ?? product.category : catMeta?.labelEn ?? product.category;

  return (
    <article className="group flex flex-col bg-white rounded-xl border border-slate-200 overflow-hidden hover:border-slate-300 hover:shadow-md transition-all duration-200">
      {/* Image Area */}
      <button
        type="button"
        onClick={() => onSelectProduct(product)}
        aria-label={`View details for ${product.name}`}
        className="relative aspect-[4/3] w-full bg-slate-100 overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F1E36]"
      >
        {!imgError ? (
          <div className="w-full h-full transition-transform duration-300 group-hover:scale-105">
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className={`w-full h-full object-cover ${product.imageFocusClass ?? ''}`}
            />
          </div>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-4 text-center">
            <span className="font-display text-sm font-bold text-[#0F1E36]">
              {product.name}
            </span>
            <span className="text-xs text-slate-500 mt-1">{categoryLabel}</span>
          </div>
        )}

        {/* Top-left New tag & Top-right Discount badge */}
        {product.isNew && (
          <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-[#0D3B2E] text-white text-[11px] font-semibold tracking-wide">
            {t.product.newTag}
          </span>
        )}
        {discount > 0 && (
          <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-[#D4AF37] text-[#0F1E36] text-[11px] font-extrabold tabular-nums">
            -{discount}%
          </span>
        )}
      </button>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-4">
        <p className="text-xs font-medium text-slate-500 mb-1">
          {categoryLabel}
        </p>

        <h3 className="font-display text-[15px] sm:text-base font-semibold text-[#0F1E36] leading-snug line-clamp-2 mb-2">
          <button
            type="button"
            onClick={() => onSelectProduct(product)}
            className="text-left hover:text-[#0D3B2E] transition-colors focus-visible:outline-none focus-visible:underline"
          >
            {product.name}
          </button>
        </h3>

        {/* Price Row */}
        <div className="mt-auto pt-1 flex items-baseline gap-2 flex-wrap">
          <span className="text-base sm:text-lg font-bold text-[#0F1E36] tabular-nums">
            ৳{product.price.toLocaleString('en-US')}
          </span>
          {product.oldPrice && product.oldPrice > product.price && (
            <span className="text-xs sm:text-sm text-slate-400 line-through tabular-nums">
              ৳{product.oldPrice.toLocaleString('en-US')}
            </span>
          )}
        </div>

        <p className="text-[11px] text-[#0D3B2E] font-medium mt-1 mb-3">
          {t.product.codAvailable}
        </p>

        <button
          type="button"
          onClick={() => onBuyNow(product)}
          className="w-full h-10 rounded-lg bg-[#0F1E36] text-white text-sm font-semibold hover:bg-[#0D3B2E] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
        >
          {t.product.buyNow}
        </button>
      </div>
    </article>
  );
};
