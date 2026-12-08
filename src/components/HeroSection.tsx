import React from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_BANNER_IMAGE } from '../data/products';
import type { Translations } from '../data/translations';

interface HeroSectionProps {
  t: Translations;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ t }) => {
  return (
    <section
      id="top"
      className="relative bg-[#0F1E36] text-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[460px] lg:min-h-[540px]">
        {/* Left Copy Column */}
        <div className="lg:col-span-6 flex flex-col justify-center px-5 sm:px-8 lg:px-10 py-12 lg:py-16 z-10">
          <p className="text-xs sm:text-sm font-medium text-[#F4D06F] tracking-wide mb-3">
            {t.hero.eyebrow}
          </p>
          <h1
            className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] text-white mb-4"
            style={{ textWrap: 'balance' }}
          >
            {t.hero.title}
          </h1>
          <p className="text-slate-200 text-base sm:text-lg leading-relaxed max-w-xl mb-8">
            {t.hero.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href="#all-products"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#D4AF37] text-[#0F1E36] font-bold text-sm sm:text-base hover:bg-[#E4C255] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>{t.hero.cta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="#winter-collection"
              className="inline-flex items-center px-5 py-3.5 rounded-lg border border-white/30 text-white font-semibold text-sm sm:text-base hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              {t.hero.secondaryCta}
            </a>
          </div>

          <p className="mt-6 text-xs sm:text-sm text-slate-300">
            {t.hero.locationNote}
          </p>
        </div>

        {/* Right Editorial Image Column */}
        <div className="lg:col-span-6 relative min-h-[280px] sm:min-h-[360px] lg:min-h-full bg-[#0D3B2E]">
          <img
            src={HERO_BANNER_IMAGE}
            alt="Treasure Hunt modern menswear collection featuring tailored navy blazer, crisp white t-shirt, and olive chinos"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[70%_20%] lg:absolute lg:inset-0"
          />
          {/* Subtle gradient blend into left navy column on desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#0F1E36] to-transparent"
          />
        </div>
      </div>
    </section>
  );
};
