import React from 'react';
import { MessageCircle } from 'lucide-react';
import { STORE_CONFIG } from '../config/store';

interface FloatingWhatsAppProps {
  liftOnMobile?: boolean;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({
  liftOnMobile = false,
}) => {
  const whatsappUrl = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    'Hello Treasure Hunt! I need help with an order.',
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message Treasure Hunt on WhatsApp"
      className={`fixed right-5 z-40 h-12 px-4 rounded-full bg-[#0D3B2E] text-white shadow-lg border border-[#D4AF37]/60 hover:bg-[#124E3E] hover:scale-105 transition-transform inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
        liftOnMobile ? 'bottom-20 md:bottom-5' : 'bottom-5'
      }`}
    >
      <MessageCircle className="w-5 h-5 text-[#F4D06F]" aria-hidden="true" />
      <span className="text-xs font-bold tracking-wide hidden sm:inline">WhatsApp</span>
    </a>
  );
};
