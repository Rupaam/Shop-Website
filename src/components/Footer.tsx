import React from 'react';
import { Facebook, Instagram, MapPin, MessageCircle } from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import type { Language, Translations } from '../data/translations';
import { Logo } from './Logo';

interface FooterProps {
  t: Translations;
  lang: Language;
  onOpenTrackOrder: () => void;
  onOpenPrivacy: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  t,
  lang,
  onOpenTrackOrder,
  onOpenPrivacy,
}) => {
  const whatsappUrl = `https://wa.me/${STORE_CONFIG.whatsappNumber}`;
  const addressText = lang === 'bn' ? STORE_CONFIG.addressBn : STORE_CONFIG.address;

  return (
    <footer className="bg-[#091324] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start pb-10 border-b border-slate-800">
          {/* Brand & Address */}
          <div>
            <Logo light />
            <p className="mt-3 text-sm text-[#F4D06F] font-medium">
              {t.footer.tagline}
            </p>
            <p className="mt-2 inline-flex items-center gap-1.5 text-xs sm:text-sm text-slate-400">
              <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
              <span>{addressText}</span>
            </p>
          </div>

          {/* Quick Links & Social */}
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-5 text-sm font-medium">
              <button
                type="button"
                onClick={onOpenTrackOrder}
                className="text-white hover:text-[#F4D06F] transition-colors underline-offset-4 hover:underline"
              >
                {t.footer.trackOrder}
              </button>
              <button
                type="button"
                onClick={onOpenPrivacy}
                className="text-white hover:text-[#F4D06F] transition-colors underline-offset-4 hover:underline"
              >
                {t.footer.privacyPolicy}
              </button>
            </div>

            <div className="flex items-center gap-3 pt-1">
              <a
                href={STORE_CONFIG.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Treasure Hunt Facebook"
                className="w-9 h-9 rounded-lg bg-slate-800/80 text-slate-200 hover:bg-[#D4AF37] hover:text-[#0F1E36] flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={STORE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Treasure Hunt Instagram"
                className="w-9 h-9 rounded-lg bg-slate-800/80 text-slate-200 hover:bg-[#D4AF37] hover:text-[#0F1E36] flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Treasure Hunt WhatsApp"
                className="w-9 h-9 rounded-lg bg-slate-800/80 text-slate-200 hover:bg-[#D4AF37] hover:text-[#0F1E36] flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Payment Badges */}
          <div className="md:text-right">
            <p className="text-xs font-semibold text-slate-400 mb-3">
              {t.footer.paymentTitle}
            </p>
            <div className="flex flex-wrap md:justify-end items-center gap-2">
              <span className="px-3 py-1.5 rounded-md bg-[#E2136E] text-white text-xs font-bold tracking-wide">
                bKash
              </span>
              <span className="px-3 py-1.5 rounded-md bg-[#EC1C24] text-white text-xs font-bold tracking-wide">
                Nagad
              </span>
              <span className="px-3 py-1.5 rounded-md bg-[#0D3B2E] border border-[#D4AF37]/40 text-white text-xs font-bold tracking-wide">
                COD
              </span>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <p>{t.footer.copyright}</p>
          <p>{t.footer.visitUs}</p>
        </div>
      </div>
    </footer>
  );
};
