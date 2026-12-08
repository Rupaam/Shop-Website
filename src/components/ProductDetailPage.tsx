import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Minus,
  Plus,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import { CATEGORIES, PRODUCTS } from '../data/products';
import type { Language, Translations } from '../data/translations';
import {
  buildProductGallery,
  calculateDiscountPercent,
  getRelatedProducts,
  type CategorySlug,
  type Product,
} from '../utils/shopLogic';
import { ProductCard } from './ProductCard';

interface ProductDetailPageProps {
  product: Product;
  t: Translations;
  lang: Language;
  onBackHome: (scrollToCategory?: CategorySlug) => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, size: string, color: string, quantity: number) => void;
  onBuyNow: (product: Product, size: string, color: string, quantity: number) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  t,
  lang,
  onBackHome,
  onSelectProduct,
  onAddToCart,
  onBuyNow,
}) => {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] ?? 'M');
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name ?? 'Default');
  const [quantity, setQuantity] = useState(1);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setSelectedSize(product.sizes[0] ?? 'M');
    setSelectedColor(product.colors[0]?.name ?? 'Default');
    setQuantity(1);
    setActiveSlideIdx(0);
    setImgError(false);
  }, [product]);

  const slides = buildProductGallery(product);
  const activeSlide = slides[activeSlideIdx] ?? slides[0];
  const discount = calculateDiscountPercent(product.price, product.oldPrice);
  const savings =
    product.oldPrice && product.oldPrice > product.price
      ? product.oldPrice - product.price
      : 0;

  const catMeta = CATEGORIES.find((c) => c.slug === product.category);
  const categoryLabel =
    lang === 'bn' ? catMeta?.labelBn ?? product.category : catMeta?.labelEn ?? product.category;

  const relatedProducts = getRelatedProducts(PRODUCTS, product, 4);
  const isWaistSized = product.category === 'trousers' || product.category === 'pants';

  const whatsappOrderUrl = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hello Treasure Hunt! I want to order:\nProduct: ${product.name}\nSize: ${selectedSize}\nColor: ${selectedColor}\nQuantity: ${quantity}\nTotal: ৳${product.price * quantity}`,
  )}`;

  const slideLabel = (key: 'studio' | 'detail' | 'collection') => {
    if (key === 'studio') return t.productDetail.studioView;
    if (key === 'detail') return t.productDetail.detailView;
    return t.productDetail.collectionView;
  };

  return (
    <div className="bg-white pb-20 md:pb-14">
      {/* Breadcrumb & Back Bar */}
      <div className="border-b border-slate-200 bg-slate-50/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm text-slate-600">
            <button
              type="button"
              onClick={() => onBackHome()}
              className="hover:text-[#0F1E36] hover:underline underline-offset-4 font-medium"
            >
              {t.productDetail.home}
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => onBackHome(product.category)}
              className="hover:text-[#0F1E36] hover:underline underline-offset-4 font-medium"
            >
              {categoryLabel}
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#0F1E36] font-semibold truncate max-w-[180px] sm:max-w-xs">
              {product.name}
            </span>
          </nav>

          <button
            type="button"
            onClick={() => onBackHome()}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0F1E36] hover:text-[#0D3B2E] transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{t.productDetail.backToShop}</span>
          </button>
        </div>
      </div>

      {/* Main Contiguous Purchase Module */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Sticky Image Gallery */}
          <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-3.5">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
              {!imgError ? (
                <img
                  src={activeSlide.image}
                  alt={`${product.name} — ${slideLabel(activeSlide.labelKey)}`}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className={`w-full h-full object-cover transition-transform duration-300 ${activeSlide.focusClass}`}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-6 text-center">
                  <span className="font-display text-lg font-bold text-[#0F1E36]">
                    {product.name}
                  </span>
                  <span className="text-sm text-slate-500 mt-1">{categoryLabel}</span>
                </div>
              )}

              {product.isNew && (
                <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded bg-[#0D3B2E] text-white text-xs font-semibold">
                  {t.product.newTag}
                </span>
              )}
              {discount > 0 && (
                <span className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded bg-[#D4AF37] text-[#0F1E36] text-xs font-extrabold tabular-nums">
                  -{discount}%
                </span>
              )}

              {/* Gallery Prev / Next Arrows */}
              {slides.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveSlideIdx((prev) => (prev - 1 + slides.length) % slides.length)
                    }
                    aria-label="Previous product image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 text-[#0F1E36] shadow-sm hover:bg-white flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveSlideIdx((prev) => (prev + 1) % slides.length)
                    }
                    aria-label="Next product image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 text-[#0F1E36] shadow-sm hover:bg-white flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Strip */}
            <div className="grid grid-cols-3 gap-3" role="tablist" aria-label="Product gallery views">
              {slides.map((slide, idx) => {
                const active = idx === activeSlideIdx;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveSlideIdx(idx)}
                    className={`group text-left rounded-xl overflow-hidden border-2 transition-all ${
                      active
                        ? 'border-[#0F1E36] shadow-sm'
                        : 'border-slate-200 hover:border-slate-300 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                      <img
                        src={slide.image}
                        alt={slideLabel(slide.labelKey)}
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover ${slide.focusClass}`}
                      />
                    </div>
                    <p className="px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 bg-white truncate">
                      {slideLabel(slide.labelKey)}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Purchase Controls & Details */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <span>{categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#0D3B2E] font-semibold">{t.productDetail.inStock}</span>
            </div>

            <h1
              className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0F1E36] tracking-tight leading-tight"
              style={{ textWrap: 'balance' }}
            >
              {product.name}
            </h1>

            {/* Price Block */}
            <div className="mt-4 flex items-baseline gap-3 flex-wrap">
              <span
                data-testid="pdp-price"
                className="text-3xl font-extrabold text-[#0F1E36] tabular-nums"
              >
                ৳{product.price.toLocaleString('en-US')}
              </span>
              {product.oldPrice && product.oldPrice > product.price && (
                <>
                  <span className="text-lg text-slate-400 line-through tabular-nums">
                    ৳{product.oldPrice.toLocaleString('en-US')}
                  </span>
                  <span className="text-xs font-bold text-[#0D3B2E] bg-emerald-50 px-2 py-0.5 rounded">
                    {t.productDetail.savePrefix} ৳{savings.toLocaleString('en-US')}
                  </span>
                </>
              )}
            </div>

            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              {product.description}
            </p>

            <hr className="my-6 border-slate-200" />

            {/* Size Selector */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="text-xs sm:text-sm font-bold text-[#0F1E36]">
                  {t.product.selectSize}:{' '}
                  <span className="text-[#0D3B2E]">{selectedSize}</span>
                </span>
                <span className="text-xs text-slate-500">
                  {isWaistSized
                    ? t.productDetail.waistHint
                    : product.category === 'socks'
                      ? ''
                      : t.productDetail.apparelHint}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      aria-pressed={active}
                      className={`min-w-[3rem] h-10 px-3.5 rounded-lg text-sm font-semibold border transition-colors ${
                        active
                          ? 'bg-[#0F1E36] text-white border-[#0F1E36]'
                          : 'bg-white text-slate-700 border-slate-300 hover:border-[#0F1E36]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Color Options */}
            <div className="mt-5">
              <p className="text-xs sm:text-sm font-bold text-[#0F1E36] mb-2.5">
                {t.product.selectColor}:{' '}
                <span className="font-semibold text-slate-700">{selectedColor}</span>
              </p>
              <div className="flex flex-wrap gap-2.5">
                {product.colors.map((color) => {
                  const active = selectedColor === color.name;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColor(color.name)}
                      aria-pressed={active}
                      className={`inline-flex items-center gap-2 h-10 px-3.5 rounded-lg border text-sm font-medium transition-colors ${
                        active
                          ? 'border-[#0F1E36] bg-slate-50 text-[#0F1E36] ring-1 ring-[#0F1E36]'
                          : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-black/20 shrink-0"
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
            <div className="mt-5 flex items-center justify-between max-w-xs">
              <span className="text-xs sm:text-sm font-bold text-[#0F1E36]">
                {t.product.quantity}
              </span>
              <div className="inline-flex items-center border border-slate-300 rounded-lg bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-10 h-10 flex items-center justify-center text-slate-700 hover:bg-slate-100 rounded-l-lg"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span
                  data-testid="pdp-quantity"
                  className="w-12 text-center text-sm font-bold tabular-nums"
                >
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-10 h-10 flex items-center justify-center text-slate-700 hover:bg-slate-100 rounded-r-lg"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Purchase Buttons */}
            <div className="mt-7 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => onBuyNow(product, selectedSize, selectedColor, quantity)}
                  className="h-12 px-6 rounded-lg bg-[#0F1E36] text-white text-sm font-bold hover:bg-[#0D3B2E] transition-colors whitespace-nowrap"
                >
                  {t.product.buyNow}
                </button>
                <button
                  type="button"
                  onClick={() => onAddToCart(product, selectedSize, selectedColor, quantity)}
                  className="h-12 px-6 rounded-lg border-2 border-[#0F1E36] text-[#0F1E36] text-sm font-bold hover:bg-slate-50 inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                >
                  <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                  <span>{t.product.addToCart}</span>
                </button>
              </div>

              <a
                href={whatsappOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-11 px-5 rounded-lg bg-[#0D3B2E] text-white text-sm font-bold hover:bg-[#124E3E] inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#F4D06F]" aria-hidden="true" />
                <span>{t.product.orderWhatsapp}</span>
              </a>
            </div>

            {/* Delivery & Exchange Info */}
            <div className="mt-7 p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3 text-xs sm:text-sm text-slate-700">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#0D3B2E] mt-0.5 shrink-0" aria-hidden="true" />
                <span>{t.product.codAvailable} — {t.trust.codSub}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Truck className="w-4 h-4 text-[#0D3B2E] mt-0.5 shrink-0" aria-hidden="true" />
                <span>{t.productDetail.deliveryInfo}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <RefreshCw className="w-4 h-4 text-[#0D3B2E] mt-0.5 shrink-0" aria-hidden="true" />
                <span>{t.productDetail.exchangeInfo}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-8 border-t border-slate-200">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0F1E36] mb-6">
            {t.productDetail.relatedTitle}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {relatedProducts.map((rel) => (
              <ProductCard
                key={rel.id}
                product={rel}
                t={t}
                lang={lang}
                onSelectProduct={onSelectProduct}
                onBuyNow={(p) =>
                  onBuyNow(p, p.sizes[0] ?? 'M', p.colors[0]?.name ?? 'Default', 1)
                }
              />
            ))}
          </div>
        </section>
      )}

      {/* Mobile Sticky Bottom Buy Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-slate-200 px-4 py-2.5 flex items-center justify-between gap-3 shadow-lg">
        <div className="min-w-0">
          <p className="text-base font-extrabold text-[#0F1E36] tabular-nums">
            ৳{(product.price * quantity).toLocaleString('en-US')}
          </p>
          <p className="text-[11px] text-slate-500 truncate">
            {selectedSize} · {selectedColor}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onAddToCart(product, selectedSize, selectedColor, quantity)}
            className="h-10 px-3.5 rounded-lg border border-[#0F1E36] text-[#0F1E36] text-xs font-bold whitespace-nowrap"
          >
            {t.product.addToCart}
          </button>
          <button
            type="button"
            onClick={() => onBuyNow(product, selectedSize, selectedColor, quantity)}
            className="h-10 px-4 rounded-lg bg-[#0F1E36] text-white text-xs font-bold whitespace-nowrap"
          >
            {t.product.buyNow}
          </button>
        </div>
      </div>
    </div>
  );
};
