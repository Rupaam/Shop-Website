import React from 'react';
import {
  Clock,
  Facebook,
  MessageCircle,
  Phone,
  RefreshCw,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import type { Language, Translations } from '../data/translations';

interface TrustAndContactProps {
  t: Translations;
  lang: Language;
}

export const TrustAndContact: React.FC<TrustAndContactProps> = ({ t, lang }) => {
  const whatsappUrl = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    'Hello Treasure Hunt! I have a question about sizing or ordering.',
  )}`;
  const telUrl = `tel:${STORE_CONFIG.phoneDisplay.replace(/[^+\d]/g, '')}`;
  const addressText = lang === 'bn' ? STORE_CONFIG.addressBn : STORE_CONFIG.address;

  const trustItems = [
    {
      icon: ShieldCheck,
      title: t.trust.codTitle,
      sub: t.trust.codSub,
    },
    {
      icon: Truck,
      title: t.trust.deliveryTitle,
      sub: t.trust.deliverySub,
    },
    {
      icon: Clock,
      title: t.trust.supportTitle,
      sub: t.trust.supportSub,
    },
    {
      icon: RefreshCw,
      title: t.trust.exchangeTitle,
      sub: t.trust.exchangeSub,
    },
  ];

  return (
    <>
      {/* 9. Trust Strip */}
      <section className="py-12 px-4 sm:px-6 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-3.5 p-4 rounded-xl bg-slate-50 border border-slate-200/80"
              >
                <div className="w-10 h-10 rounded-lg bg-[#0D3B2E] text-[#F4D06F] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-[#0F1E36]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.sub}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 10. Have a question? Message us */}
      <section
        id="contact-us"
        className="py-12 sm:py-16 px-4 sm:px-6 bg-[#0F1E36] text-white"
      >
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-xs sm:text-sm font-medium text-[#F4D06F] mb-2">
            {addressText}
          </p>
          <h2
            className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white mb-3"
            style={{ textWrap: 'balance' }}
          >
            {t.questionBlock.title}
          </h2>
          <p className="text-slate-200 text-sm sm:text-base max-w-2xl mx-auto mb-8">
            {t.questionBlock.subtitle}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#D4AF37] text-[#0F1E36] text-sm font-bold hover:bg-[#E4C255] transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>{t.questionBlock.whatsapp}</span>
            </a>

            <a
              href={telUrl}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white text-[#0F1E36] text-sm font-bold hover:bg-slate-100 transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>{t.questionBlock.call}</span>
            </a>

            <a
              href={STORE_CONFIG.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/30 text-white text-sm font-semibold hover:bg-white/10 transition-colors whitespace-nowrap"
            >
              <Facebook className="w-4 h-4" aria-hidden="true" />
              <span>{t.questionBlock.facebook}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
