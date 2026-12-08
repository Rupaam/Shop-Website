import React from 'react';
import { ArrowRight } from 'lucide-react';
import { WINTER_BANNER_IMAGE } from '../data/products';
import type { Translations } from '../data/translations';

interface WinterBannerProps {
  t: Translations;
  onExploreWinter: () => void;
}

export const WinterBanner: React.FC<WinterBannerProps> = ({
  t,
  onExploreWinter,
}) => {
  return (
    <section id="winter-collection" className="py-10 sm:py-14 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto rounded-2xl overflow-hidden bg-[#0D3B2E] text-white grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
          <p className="text-xs sm:text-sm font-semibold text-[#F4D06F] tracking-wide mb-2">
            {t.winterBanner.eyebrow}
          </p>
          <h2
            className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-white mb-3"
            style={{ textWrap: 'balance' }}
          >
            {t.winterBanner.title}
          </h2>
          <p className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-lg mb-6">
            {t.winterBanner.subtitle}
          </p>
          <div>
            <button
              type="button"
              onClick={onExploreWinter}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#D4AF37] text-[#0F1E36] text-sm font-bold hover:bg-[#E4C255] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>{t.winterBanner.cta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 relative min-h-[240px] sm:min-h-[300px]">
          <img
            src={WINTER_BANNER_IMAGE}
            alt="Treasure Hunt Winter Collection 2026 featuring forest green puffer jacket"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top lg:absolute lg:inset-0"
          />
        </div>
      </div>
    </section>
  );
};
