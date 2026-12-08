import React from 'react';
import { Search, X } from 'lucide-react';
import { CATEGORIES } from '../data/products';
import type { Language, Translations } from '../data/translations';
import type { CategorySlug, Product, SortOption } from '../utils/shopLogic';
import { ProductCard } from './ProductCard';

interface AllProductsSectionProps {
  t: Translations;
  lang: Language;
  products: Product[];
  activeCategory: CategorySlug | 'all';
  onSelectCategory: (cat: CategorySlug | 'all') => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  onResetFilters: () => void;
  onSelectProduct: (product: Product) => void;
  onBuyNow: (product: Product) => void;
}

export const AllProductsSection: React.FC<AllProductsSectionProps> = ({
  t,
  lang,
  products,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  onResetFilters,
  onSelectProduct,
  onBuyNow,
}) => {
  return (
    <section
      id="all-products"
      className="py-14 sm:py-16 px-4 sm:px-6 bg-slate-50 border-t border-slate-200"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F1E36] tracking-tight">
              {t.allProducts}
            </h2>
            <p className="mt-1 text-sm sm:text-base text-slate-600">
              {t.allProductsSub}
            </p>
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <div className="relative">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="catalog-search" className="sr-only">
                {t.searchPlaceholder}
              </label>
              <input
                id="catalog-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="h-10 w-full sm:w-56 pl-9 pr-8 rounded-lg bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0F1E36]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search query"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <label
                htmlFor="catalog-sort"
                className="text-xs font-medium text-slate-600 whitespace-nowrap"
              >
                {t.sortLabel}
              </label>
              <select
                id="catalog-sort"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                className="h-10 px-3 rounded-lg bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#0F1E36]"
              >
                <option value="featured">{t.sortFeatured}</option>
                <option value="price-asc">{t.sortPriceAsc}</option>
                <option value="price-desc">{t.sortPriceDesc}</option>
                <option value="newest">{t.sortNewest}</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter products by category"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-8"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => onSelectCategory('all')}
            className={`h-10 px-4 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F1E36] ${
              activeCategory === 'all'
                ? 'bg-[#0F1E36] text-white'
                : 'bg-white text-slate-700 border border-slate-200 hover:border-[#0F1E36]'
            }`}
          >
            {t.allTab}
          </button>

          {CATEGORIES.map((cat) => {
            const label = lang === 'bn' ? cat.labelBn : cat.labelEn;
            const active = activeCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(cat.slug)}
                className={`h-10 px-4 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F1E36] ${
                  active
                    ? 'bg-[#0F1E36] text-white'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-[#0F1E36]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Product Grid or Empty State */}
        {products.length > 0 ? (
          <div
            data-testid="all-products-grid"
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6"
          >
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                t={t}
                lang={lang}
                onSelectProduct={onSelectProduct}
                onBuyNow={onBuyNow}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
            <p className="text-slate-700 text-base mb-4">{t.noResults}</p>
            <button
              type="button"
              onClick={onResetFilters}
              className="px-5 py-2.5 rounded-lg bg-[#0F1E36] text-white text-sm font-semibold hover:bg-[#0D3B2E] transition-colors"
            >
              {t.clearSearch}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
