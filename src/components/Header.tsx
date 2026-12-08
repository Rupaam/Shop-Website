import React, { useState } from 'react';
import { MessageCircle, Search, ShoppingBag, X } from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import type { Language, Translations } from '../data/translations';
import { Logo } from './Logo';

interface HeaderProps {
  t: Translations;
  lang: Language;
  onToggleLang: () => void;
  cartCount: number;
  onOpenCart: () => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: () => void;
  onNavigateHome?: (sectionId?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  t,
  lang,
  onToggleLang,
  cartCount,
  onOpenCart,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onNavigateHome,
}) => {
  const [searchOpen, setSearchOpen] = useState(false);

  const whatsappDirectUrl = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    'Hello Treasure Hunt! I would like to ask about your clothing collection.',
  )}`;

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
    setSearchOpen(false);
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId?: string) => {
    if (onNavigateHome) {
      e.preventDefault();
      onNavigateHome(sectionId);
    }
  };

  return (
    <>
      {/* 1. Announcement Bar */}
      <div className="bg-[#0D3B2E] text-white text-[11px] sm:text-[13px] font-medium py-2 px-3 sm:px-4 text-center leading-snug tracking-wide border-b border-[#D4AF37]/30">
        <p className="max-w-7xl mx-auto">{t.announcement}</p>
      </div>

      {/* 2. Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Logo */}
          <a
            href="#top"
            onClick={(e) => handleNavClick(e, 'top')}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F1E36] rounded-md"
            aria-label="Treasure Hunt Home"
          >
            <Logo />
          </a>

          {/* Navigation Category Links */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-700"
          >
            <a
              href="#new-arrivals"
              onClick={(e) => handleNavClick(e, 'new-arrivals')}
              className="hover:text-[#0D3B2E] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.newArrivals}
            </a>
            <a
              href="#winter-collection"
              onClick={(e) => handleNavClick(e, 'winter-collection')}
              className="hover:text-[#0D3B2E] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.winter}
            </a>
            <a
              href="#categories"
              onClick={(e) => handleNavClick(e, 'categories')}
              className="hover:text-[#0D3B2E] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.categories}
            </a>
            <a
              href="#all-products"
              onClick={(e) => handleNavClick(e, 'all-products')}
              className="hover:text-[#0D3B2E] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.allProducts}
            </a>
            <a
              href="#contact-us"
              onClick={(e) => handleNavClick(e, 'contact-us')}
              className="hover:text-[#0D3B2E] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.contact}
            </a>
          </nav>

          {/* Actions: Search, Language Toggle, Cart, WhatsApp */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Toggle search bar"
              aria-expanded={searchOpen}
              className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 hover:text-[#0F1E36] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F1E36]"
            >
              {searchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
            </button>

            <button
              type="button"
              onClick={onToggleLang}
              aria-label={lang === 'en' ? 'Switch language to Bangla' : 'Switch language to English'}
              className="h-10 px-2.5 sm:px-3 rounded-lg border border-slate-200 text-xs font-semibold text-[#0F1E36] hover:border-[#0F1E36] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F1E36]"
            >
              {lang === 'en' ? 'বাংলা' : 'EN'}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping bag (${cartCount} items)`}
              className="relative h-10 px-2.5 sm:px-3 inline-flex items-center gap-1.5 rounded-lg bg-[#0F1E36] text-white hover:bg-[#172B4D] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <ShoppingBag className="w-4 h-4 text-[#F4D06F]" aria-hidden="true" />
              <span
                data-testid="cart-count"
                className="text-xs font-bold tabular-nums min-w-[1rem] text-center"
              >
                {cartCount}
              </span>
            </button>

            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="hidden sm:inline-flex h-10 px-3.5 items-center gap-1.5 rounded-lg bg-[#0D3B2E] text-white text-xs font-semibold hover:bg-[#124E3E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <MessageCircle className="w-4 h-4 text-[#F4D06F]" aria-hidden="true" />
              <span>{t.whatsappBtn}</span>
            </a>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="border-t border-slate-200 bg-slate-50 px-4 sm:px-6 py-3">
            <form
              onSubmit={handleFormSubmit}
              className="max-w-3xl mx-auto flex items-center gap-2"
            >
              <label htmlFor="header-search-input" className="sr-only">
                {t.searchPlaceholder}
              </label>
              <input
                id="header-search-input"
                type="search"
                autoFocus
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="flex-1 h-11 px-4 rounded-lg bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0F1E36] focus:ring-2 focus:ring-[#0F1E36]/20"
              />
              <button
                type="submit"
                className="h-11 px-5 rounded-lg bg-[#0F1E36] text-white text-sm font-semibold hover:bg-[#172B4D] transition-colors whitespace-nowrap shrink-0"
              >
                {t.nav.allProducts}
              </button>
            </form>
          </div>
        )}
      </header>
    </>
  );
};
