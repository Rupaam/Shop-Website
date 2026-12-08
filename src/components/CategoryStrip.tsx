import React from 'react';
import { CATEGORIES } from '../data/products';
import type { Language, Translations } from '../data/translations';
import type { CategorySlug } from '../utils/shopLogic';

interface CategoryStripProps {
  t: Translations;
  lang: Language;
  onSelectCategory: (slug: CategorySlug) => void;
}

export const CategoryStrip: React.FC<CategoryStripProps> = ({
  t,
  lang,
  onSelectCategory,
}) => {
  return (
    <section
      id="categories"
      className="py-12 sm:py-16 px-4 sm:px-6 bg-white border-b border-slate-100"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F1E36] tracking-tight">
            {t.shopByCategory}
          </h2>
          <p className="mt-1.5 text-sm sm:text-base text-slate-600">
            {t.shopByCategorySub}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {CATEGORIES.map((cat) => {
            const label = lang === 'bn' ? cat.labelBn : cat.labelEn;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => onSelectCategory(cat.slug)}
                className="group flex flex-col items-center text-center p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-[#0D3B2E] hover:bg-white transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F1E36] min-w-0"
              >
                <div className="w-20 h-20 sm:w-22 sm:h-22 rounded-full overflow-hidden bg-slate-200 mb-3 border-2 border-white shadow-sm group-hover:border-[#D4AF37] transition-colors shrink-0">
                  <div className="w-full h-full transition-transform duration-300 group-hover:scale-110">
                    <img
                      src={cat.image}
                      alt={label}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover ${
                        cat.imageFocusClass ?? ''
                      }`}
                    />
                  </div>
                </div>
                <span className="font-display text-xs sm:text-sm font-semibold text-[#0F1E36] group-hover:text-[#0D3B2E] leading-snug">
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
