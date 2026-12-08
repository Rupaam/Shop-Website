import React, { useState } from 'react';
import { PackageCheck, Shield, X } from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import type { Translations } from '../data/translations';
import { lookupOrderStatus, type OrderRecord } from '../utils/shopLogic';

interface TrackOrderModalProps {
  open: boolean;
  onClose: () => void;
  t: Translations;
  orders: OrderRecord[];
}

export const TrackOrderModal: React.FC<TrackOrderModalProps> = ({
  open,
  onClose,
  t,
  orders,
}) => {
  const [orderId, setOrderId] = useState('');
  const [phone, setPhone] = useState('');
  const [searched, setSearched] = useState(false);
  const [result, setResult] = useState<OrderRecord | null>(null);

  if (!open) {
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearched(true);
    setResult(lookupOrderStatus(orderId, phone, orders));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="track-order-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close track order modal"
          className="absolute top-3 right-3 w-9 h-9 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-600"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2.5 mb-2">
          <PackageCheck className="w-5 h-5 text-[#0D3B2E]" />
          <h2 id="track-order-title" className="font-display text-xl font-bold text-[#0F1E36]">
            {t.trackModal.title}
          </h2>
        </div>
        <p className="text-sm text-slate-600 mb-5">{t.trackModal.subtitle}</p>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label htmlFor="track-order-id" className="block text-xs font-semibold text-slate-700 mb-1">
              {t.trackModal.orderId}
            </label>
            <input
              id="track-order-id"
              type="text"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              placeholder="TH-1042"
              className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0F1E36]"
            />
          </div>
          <div>
            <label htmlFor="track-order-phone" className="block text-xs font-semibold text-slate-700 mb-1">
              {t.trackModal.phone}
            </label>
            <input
              id="track-order-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="01712000000"
              className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0F1E36]"
            />
          </div>
          <p className="text-xs text-slate-500">{t.trackModal.sampleHint}</p>
          <button
            type="submit"
            className="w-full h-10 rounded-lg bg-[#0F1E36] text-white text-sm font-bold hover:bg-[#0D3B2E] transition-colors"
          >
            {t.trackModal.checkBtn}
          </button>
        </form>

        {searched && (
          <div className="mt-5 p-4 rounded-xl border bg-slate-50 border-slate-200">
            {result ? (
              <div className="space-y-1 text-sm">
                <p className="font-bold text-[#0D3B2E]">
                  {result.orderId} — {result.status}
                </p>
                <p className="text-slate-700">
                  {result.customerName} · {result.district}
                </p>
                <p className="text-slate-600 tabular-nums">
                  Total: ৳{result.total.toLocaleString('en-US')} · Updated {result.updatedAt}
                </p>
              </div>
            ) : (
              <p className="text-sm text-slate-600">
                No matching order found. Please check your Order ID and phone number or message us on WhatsApp ({STORE_CONFIG.phoneDisplay}).
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

interface PrivacyModalProps {
  open: boolean;
  onClose: () => void;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({ open, onClose }) => {
  if (!open) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white rounded-2xl shadow-2xl p-6 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close privacy policy"
          className="absolute top-3 right-3 w-9 h-9 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-600"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2.5 mb-3">
          <Shield className="w-5 h-5 text-[#0D3B2E]" />
          <h2 id="privacy-modal-title" className="font-display text-xl font-bold text-[#0F1E36]">
            Privacy Policy — Treasure Hunt
          </h2>
        </div>

        <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
          <p>
            Treasure Hunt ({STORE_CONFIG.address}) collects only the name, phone number,
            and delivery address you provide when placing an order or contacting us on
            WhatsApp.
          </p>
          <p>
            Your contact information is used strictly to confirm sizing, dispatch
            parcels via local courier services across Bangladesh, and handle 7-day
            exchanges. We never sell or share customer details with third-party marketers.
          </p>
          <p>
            For any questions or order updates, call {STORE_CONFIG.phoneDisplay} between{' '}
            {STORE_CONFIG.supportHours}.
          </p>
        </div>
      </div>
    </div>
  );
};
