import React, { useState } from 'react';
import { CheckCircle2, MessageCircle, Minus, Plus, Trash2, X } from 'lucide-react';
import { BANGLADESH_DISTRICTS, STORE_CONFIG } from '../config/store';
import type { Translations } from '../data/translations';
import {
  buildWhatsAppOrderUrl,
  calculateCartTotals,
  launchExternalUrl,
  validateCheckoutForm,
  type CartItem,
  type CheckoutFormState,
  type OrderRecord,
  type PaymentMethod,
} from '../utils/shopLogic';

interface CartCheckoutDrawerProps {
  open: boolean;
  onClose: () => void;
  t: Translations;
  items: CartItem[];
  onUpdateQty: (index: number, delta: number) => void;
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
  onOrderCreated: (record: OrderRecord) => void;
  onProceedToCheckout: () => void;
}

const INITIAL_FORM: CheckoutFormState = {
  name: '',
  phone: '',
  district: 'Tangail',
  address: '',
  note: '',
  paymentMethod: 'cod',
  paymentReference: '',
};

export const CartCheckoutDrawer: React.FC<CartCheckoutDrawerProps> = ({
  open,
  onClose,
  t,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onOrderCreated,
  onProceedToCheckout,
}) => {
  const [form, setForm] = useState<CheckoutFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutFormState, string>>>({});
  const [submittedOrder, setSubmittedOrder] = useState<{
    orderId: string;
    whatsappUrl: string;
    total: number;
  } | null>(null);

  if (!open) {
    return null;
  }

  const totals = calculateCartTotals(items, form.district, STORE_CONFIG);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateCheckoutForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const orderId = `TH-${Math.floor(1100 + Math.random() * 8800)}`;
    const whatsappUrl = buildWhatsAppOrderUrl({
      orderId,
      items,
      form,
      subtotal: totals.subtotal,
      delivery: totals.delivery,
      total: totals.total,
      whatsappNumber: STORE_CONFIG.whatsappNumber,
    });

    onOrderCreated({
      orderId,
      phone: form.phone.trim(),
      customerName: form.name.trim(),
      status: 'Confirmed',
      district: form.district,
      total: totals.total,
      updatedAt: 'Just now',
    });

    setSubmittedOrder({ orderId, whatsappUrl, total: totals.total });
    onClearCart();
    launchExternalUrl(whatsappUrl);
  };

  const handleClose = () => {
    setSubmittedOrder(null);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-xs"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-lg bg-white h-full flex flex-col shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between bg-[#0F1E36] text-white">
          <h2 id="cart-drawer-title" className="font-display text-lg font-bold">
            {t.cart.title} ({totals.itemCount})
          </h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close shopping bag"
            className="w-9 h-9 rounded-lg hover:bg-white/10 flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {submittedOrder ? (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#0D3B2E] mx-auto" />
              <h3 className="font-display text-xl font-bold text-[#0F1E36]">
                {t.cart.orderSuccessTitle}
              </h3>
              <p className="text-sm text-slate-600">{t.cart.orderSuccessSub}</p>
              <div className="py-2 px-4 rounded-lg bg-white border border-emerald-200 inline-block">
                <span className="text-xs text-slate-500 mr-2">{t.cart.orderIdLabel}:</span>
                <span className="font-mono font-bold text-[#0F1E36]" data-testid="confirmed-order-id">
                  {submittedOrder.orderId}
                </span>
              </div>
              <div className="pt-2 flex flex-col gap-2.5">
                <a
                  href={submittedOrder.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 px-5 rounded-lg bg-[#0D3B2E] text-white text-sm font-bold hover:bg-[#124E3E] inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 text-[#F4D06F]" />
                  <span>{t.cart.reopenWhatsapp}</span>
                </a>
                <button
                  type="button"
                  onClick={handleClose}
                  className="h-10 px-4 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  {t.cart.continueShopping}
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <p className="text-slate-600">{t.cart.empty}</p>
              <button
                type="button"
                onClick={handleClose}
                className="px-5 py-2.5 rounded-lg bg-[#0F1E36] text-white text-sm font-semibold"
              >
                {t.cart.browseCta}
              </button>
            </div>
          ) : (
            <>
              {/* Line Items */}
              <ul className="divide-y divide-slate-200">
                {items.map((item, idx) => (
                  <li
                    key={`${item.productId}-${item.size}-${item.color}`}
                    className="py-3.5 flex gap-3.5"
                  >
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover ${
                          item.imageFocusClass ?? ''
                        }`}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-display text-sm font-semibold text-[#0F1E36] truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {item.size} · {item.color}
                      </p>
                      <div className="mt-2 flex items-center justify-between">
                        <div className="inline-flex items-center border border-slate-200 rounded-md">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(idx, -1)}
                            aria-label={`Decrease quantity for ${item.name}`}
                            className="w-7 h-7 flex items-center justify-center text-slate-600 hover:bg-slate-100"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-bold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(idx, 1)}
                            aria-label={`Increase quantity for ${item.name}`}
                            className="w-7 h-7 flex items-center justify-center text-slate-600 hover:bg-slate-100"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-[#0F1E36] tabular-nums">
                            ৳{(item.price * item.quantity).toLocaleString('en-US')}
                          </span>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(idx)}
                            aria-label={`Remove ${item.name}`}
                            className="p-1 text-slate-400 hover:text-red-600"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Totals Box */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>{t.cart.subtotal}</span>
                  <span className="font-semibold tabular-nums">
                    ৳{totals.subtotal.toLocaleString('en-US')}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>
                    {t.cart.deliveryFee} ({form.district})
                  </span>
                  <span className="font-semibold tabular-nums" data-testid="delivery-fee">
                    ৳{totals.delivery}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500">
                  {form.district === 'Tangail' ? t.cart.tangailRateNote : t.cart.outsideRateNote}
                </p>
                <div className="pt-2 border-t border-slate-200 flex justify-between text-base font-extrabold text-[#0F1E36]">
                  <span>{t.cart.total}</span>
                  <span className="tabular-nums" data-testid="cart-total">
                    ৳{totals.total.toLocaleString('en-US')}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={onProceedToCheckout}
                data-testid="drawer-proceed-checkout"
                className="w-full h-11 rounded-lg bg-[#0F1E36] text-white text-sm font-bold hover:bg-[#172B4D] transition-colors"
              >
                {t.cart.proceedToCheckout}
              </button>

              {/* Checkout Form */}
              <form id="checkout-form" onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-display text-base font-bold text-[#0F1E36]">
                  {t.cart.customerDetails}
                </h3>

                <div>
                  <label htmlFor="checkout-name" className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.cart.fullName}
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="e.g. Mahmudul Hasan"
                    className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0F1E36]"
                  />
                  {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="checkout-phone" className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.cart.phone}
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => {
                        setForm({ ...form, phone: e.target.value });
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="017XXXXXXXX"
                      className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0F1E36]"
                    />
                    {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label htmlFor="checkout-district" className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.cart.district}
                    </label>
                    <select
                      id="checkout-district"
                      value={form.district}
                      onChange={(e) => setForm({ ...form, district: e.target.value })}
                      className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#0F1E36]"
                    >
                      {BANGLADESH_DISTRICTS.map((dist) => (
                        <option key={dist} value={dist}>
                          {dist}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="checkout-address" className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.cart.address}
                  </label>
                  <textarea
                    id="checkout-address"
                    rows={2}
                    value={form.address}
                    onChange={(e) => {
                      setForm({ ...form, address: e.target.value });
                      if (errors.address) setErrors((prev) => ({ ...prev, address: undefined }));
                    }}
                    placeholder="House / Road / Bazar / Landmark"
                    className="w-full p-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0F1E36]"
                  />
                  {errors.address && <p className="text-xs text-red-600 mt-1">{errors.address}</p>}
                </div>

                <div>
                  <span className="block text-xs font-semibold text-slate-700 mb-2">
                    {t.cart.paymentMethod}
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {(
                      [
                        { id: 'cod', label: t.cart.cod },
                        { id: 'bkash', label: t.cart.bkash },
                        { id: 'nagad', label: t.cart.nagad },
                      ] as { id: PaymentMethod; label: string }[]
                    ).map((pm) => {
                      const active = form.paymentMethod === pm.id;
                      return (
                        <button
                          key={pm.id}
                          type="button"
                          onClick={() => setForm({ ...form, paymentMethod: pm.id })}
                          className={`h-10 px-2 rounded-lg text-xs font-bold border transition-colors ${
                            active
                              ? 'bg-[#0F1E36] text-white border-[#0F1E36]'
                              : 'bg-white text-slate-700 border-slate-300 hover:border-[#0F1E36]'
                          }`}
                        >
                          {pm.label}
                        </button>
                      );
                    })}
                  </div>
                  {form.paymentMethod !== 'cod' && (
                    <div className="mt-2 p-3 rounded-lg bg-slate-100 space-y-2">
                      <p className="text-xs text-slate-700">
                        {form.paymentMethod === 'bkash' ? 'bKash Send Money / Payment' : 'Nagad Send Money'}:{' '}
                        <strong className="tabular-nums">
                          {form.paymentMethod === 'bkash'
                            ? STORE_CONFIG.bkashNumber
                            : STORE_CONFIG.nagadNumber}
                        </strong>
                      </p>
                      <input
                        type="text"
                        value={form.paymentReference ?? ''}
                        onChange={(e) => setForm({ ...form, paymentReference: e.target.value })}
                        placeholder={t.cart.paymentRefPlaceholder}
                        aria-label={t.cart.paymentRefLabel}
                        className="w-full h-9 px-3 rounded-md border border-slate-300 bg-white text-xs focus:outline-none focus:border-[#0F1E36]"
                      />
                    </div>
                  )}
                </div>

                <div>
                  <label htmlFor="checkout-note" className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.cart.note}
                  </label>
                  <input
                    id="checkout-note"
                    type="text"
                    value={form.note}
                    onChange={(e) => setForm({ ...form, note: e.target.value })}
                    placeholder="Preferred delivery time or fit note"
                    className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0F1E36]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full h-12 rounded-lg bg-[#0D3B2E] text-white text-sm font-bold hover:bg-[#124E3E] inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#F4D06F]" />
                  <span>{t.cart.submitOrder}</span>
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
