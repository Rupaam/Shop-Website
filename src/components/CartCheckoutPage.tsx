import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  ChevronRight,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Truck,
} from 'lucide-react';
import { BANGLADESH_DISTRICTS, STORE_CONFIG } from '../config/store';
import type { Language, Translations } from '../data/translations';
import {
  buildWhatsAppOrderText,
  buildWhatsAppOrderUrl,
  calculateCartTotals,
  launchExternalUrl,
  validateCheckoutForm,
  type CartItem,
  type CheckoutFormState,
  type OrderRecord,
  type PaymentMethod,
} from '../utils/shopLogic';

interface CartCheckoutPageProps {
  t: Translations;
  lang: Language;
  items: CartItem[];
  onUpdateQty: (index: number, delta: number) => void;
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
  onBackToShop: () => void;
  onOrderCreated: (record: OrderRecord) => void;
  onOpenTrackOrder: () => void;
}

interface SubmittedOrderReceipt {
  orderId: string;
  whatsappUrl: string;
  messageText: string;
  items: CartItem[];
  subtotal: number;
  delivery: number;
  total: number;
  customerName: string;
  phone: string;
  district: string;
  address: string;
  paymentMethod: PaymentMethod;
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

export const CartCheckoutPage: React.FC<CartCheckoutPageProps> = ({
  t,
  lang,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onBackToShop,
  onOrderCreated,
  onOpenTrackOrder,
}) => {
  const [form, setForm] = useState<CheckoutFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutFormState, string>>>({});
  const [submittedOrder, setSubmittedOrder] = useState<SubmittedOrderReceipt | null>(null);
  const [copied, setCopied] = useState(false);

  const totals = useMemo(
    () => calculateCartTotals(items, form.district, STORE_CONFIG),
    [items, form.district],
  );

  const previewText = useMemo(
    () =>
      buildWhatsAppOrderText({
        orderId: 'TH-PREVIEW',
        items,
        form,
        subtotal: totals.subtotal,
        delivery: totals.delivery,
        total: totals.total,
      }),
    [items, form, totals],
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateCheckoutForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const orderId = `TH-${Math.floor(1100 + Math.random() * 8800)}`;
    const messageText = buildWhatsAppOrderText({
      orderId,
      items,
      form,
      subtotal: totals.subtotal,
      delivery: totals.delivery,
      total: totals.total,
    });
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

    setSubmittedOrder({
      orderId,
      whatsappUrl,
      messageText,
      items: [...items],
      subtotal: totals.subtotal,
      delivery: totals.delivery,
      total: totals.total,
      customerName: form.name.trim(),
      phone: form.phone.trim(),
      district: form.district,
      address: form.address.trim(),
      paymentMethod: form.paymentMethod,
    });

    onClearCart();
    launchExternalUrl(whatsappUrl);
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'auto' });
    });
  };

  const handleCopyMessage = async () => {
    if (!submittedOrder) return;
    try {
      await navigator.clipboard.writeText(submittedOrder.messageText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const paymentLabel = (pm: PaymentMethod) =>
    pm === 'cod' ? t.cart.cod : pm === 'bkash' ? t.cart.bkash : t.cart.nagad;

  return (
    <div className="bg-slate-50/60 min-h-[75vh]" data-testid="checkout-page">
      {/* Breadcrumb Bar */}
      <div className="bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-500 min-w-0"
          >
            <button
              type="button"
              onClick={onBackToShop}
              className="hover:text-[#0F1E36] font-medium whitespace-nowrap shrink-0"
            >
              {t.productDetail.home}
            </button>
            <ChevronRight className="w-3.5 h-3.5 shrink-0 text-slate-400" aria-hidden="true" />
            <span className="text-[#0F1E36] font-semibold truncate">{t.cart.checkoutTitle}</span>
          </nav>

          <button
            type="button"
            onClick={onBackToShop}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0D3B2E] hover:text-[#0F1E36] whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{t.cart.backToShop}</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {submittedOrder ? (
          /* Order Confirmation Receipt */
          <div
            className="max-w-2xl mx-auto bg-white border border-emerald-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6"
            data-testid="order-confirmation"
          >
            <div className="text-center space-y-3">
              <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8 text-[#0D3B2E]" />
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F1E36]">
                {t.cart.orderSuccessTitle}
              </h1>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                {t.cart.orderSuccessSub}
              </p>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-50 border border-slate-200">
                <span className="text-xs text-slate-500">{t.cart.orderIdLabel}:</span>
                <span
                  className="font-mono font-bold text-base text-[#0F1E36]"
                  data-testid="confirmed-order-id"
                >
                  {submittedOrder.orderId}
                </span>
              </div>
            </div>

            {/* Receipt Summary */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3 text-sm">
              <div className="flex flex-wrap justify-between gap-2 text-xs text-slate-600 pb-2 border-b border-slate-200">
                <span>
                  {submittedOrder.customerName} · {submittedOrder.phone}
                </span>
                <span>
                  {submittedOrder.address}, {submittedOrder.district}
                </span>
              </div>
              <ul className="space-y-1.5">
                {submittedOrder.items.map((item) => (
                  <li
                    key={`${item.productId}-${item.size}-${item.color}`}
                    className="flex justify-between gap-3 text-slate-700"
                  >
                    <span className="truncate">
                      {item.name} ({item.size}, {item.color}) × {item.quantity}
                    </span>
                    <span className="font-semibold tabular-nums shrink-0">
                      ৳{(item.price * item.quantity).toLocaleString('en-US')}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="pt-2 border-t border-slate-200 space-y-1 text-slate-600">
                <div className="flex justify-between">
                  <span>{t.cart.subtotal}</span>
                  <span className="tabular-nums">
                    ৳{submittedOrder.subtotal.toLocaleString('en-US')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>
                    {t.cart.deliveryFee} ({submittedOrder.district})
                  </span>
                  <span className="tabular-nums">৳{submittedOrder.delivery}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t.cart.paymentMethod}</span>
                  <span>{paymentLabel(submittedOrder.paymentMethod)}</span>
                </div>
                <div className="pt-1.5 border-t border-slate-200 flex justify-between text-base font-extrabold text-[#0F1E36]">
                  <span>{t.cart.total}</span>
                  <span className="tabular-nums">
                    ৳{submittedOrder.total.toLocaleString('en-US')}
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={submittedOrder.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="whatsapp-order-link"
                className="h-12 px-5 rounded-xl bg-[#0D3B2E] text-white text-sm font-bold hover:bg-[#124E3E] inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#F4D06F]" />
                <span>{t.cart.reopenWhatsapp}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyMessage}
                className="h-12 px-5 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-semibold hover:bg-slate-50 inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-emerald-600" />
                ) : (
                  <Copy className="w-4 h-4 text-slate-500" />
                )}
                <span>{copied ? t.cart.copiedMessage : t.cart.copyMessage}</span>
              </button>
            </div>

            <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={onOpenTrackOrder}
                className="text-xs sm:text-sm font-semibold text-[#0D3B2E] hover:underline"
              >
                {t.cart.trackOrderBtn}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSubmittedOrder(null);
                  onBackToShop();
                }}
                className="px-4 py-2 rounded-lg bg-[#0F1E36] text-white text-xs sm:text-sm font-semibold hover:bg-[#172B4D]"
              >
                {t.cart.continueShopping}
              </button>
            </div>
          </div>
        ) : items.length === 0 ? (
          /* Empty Cart State */
          <div className="max-w-lg mx-auto bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center mx-auto">
              <ShoppingBag className="w-7 h-7 text-slate-400" />
            </div>
            <h1 className="font-display text-2xl font-bold text-[#0F1E36]">{t.cart.title}</h1>
            <p className="text-sm text-slate-600">{t.cart.empty}</p>
            <button
              type="button"
              onClick={onBackToShop}
              className="inline-flex items-center justify-center h-11 px-6 rounded-xl bg-[#0F1E36] text-white text-sm font-bold hover:bg-[#172B4D]"
            >
              {t.cart.browseCta}
            </button>
          </div>
        ) : (
          /* Active Checkout View */
          <div className="space-y-6">
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F1E36] tracking-tight">
                {t.cart.checkoutTitle}
              </h1>
              <p className="mt-1 text-sm text-slate-600">{t.cart.checkoutSub}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              {/* Right Column on Desktop (Top on Mobile? Kept order-2 on lg so summary sits on the right) */}
              <aside className="lg:col-span-5 lg:order-2 lg:sticky lg:top-24 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5 shadow-xs">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200">
                  <h2 className="font-display text-lg font-bold text-[#0F1E36]">
                    {t.cart.orderSummaryTitle} ({totals.itemCount})
                  </h2>
                  <button
                    type="button"
                    onClick={onClearCart}
                    className="text-xs font-semibold text-slate-500 hover:text-red-600"
                  >
                    {t.cart.clearCart}
                  </button>
                </div>

                {/* Line Items */}
                <ul className="divide-y divide-slate-200 max-h-[380px] overflow-y-auto pr-1">
                  {items.map((item, idx) => (
                    <li
                      key={`${item.productId}-${item.size}-${item.color}`}
                      className="py-3.5 first:pt-0 flex gap-3.5"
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
                        <div className="mt-2 flex items-center justify-between gap-2">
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

                {/* Pricing Totals */}
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 text-sm">
                  <div className="flex justify-between text-slate-600">
                    <span>{t.cart.subtotal}</span>
                    <span className="font-semibold tabular-nums" data-testid="checkout-subtotal">
                      ৳{totals.subtotal.toLocaleString('en-US')}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>
                      {t.cart.deliveryFee} ({form.district})
                    </span>
                    <span className="font-semibold tabular-nums" data-testid="checkout-delivery-fee">
                      ৳{totals.delivery}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    {form.district === 'Tangail' ? t.cart.tangailRateNote : t.cart.outsideRateNote}
                  </p>
                  <div className="pt-2 border-t border-slate-200 flex justify-between text-base font-extrabold text-[#0F1E36]">
                    <span>{t.cart.total}</span>
                    <span className="tabular-nums" data-testid="checkout-total">
                      ৳{totals.total.toLocaleString('en-US')}
                    </span>
                  </div>
                </div>

                {/* Delivery & Exchange Reassurance */}
                <div className="space-y-2 text-xs text-slate-600 pt-1">
                  <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-[#0D3B2E] shrink-0" aria-hidden="true" />
                    <span>{t.cart.deliveryTimelineNote}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#0D3B2E] shrink-0" aria-hidden="true" />
                    <span>
                      {lang === 'bn'
                        ? 'সারা বাংলাদেশে নিরাপদ ক্যাশ অন ডেলিভারি ও বিকাশ/নগদ সুবিধা'
                        : 'Safe Cash on Delivery & verified bKash/Nagad across Bangladesh'}
                    </span>
                  </div>
                </div>
              </aside>

              {/* Left Column: Customer & WhatsApp Checkout Form */}
              <form
                onSubmit={handleSubmit}
                noValidate
                className="lg:col-span-7 lg:order-1 bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 space-y-5 shadow-xs"
              >
                <h2 className="font-display text-lg font-bold text-[#0F1E36] pb-3 border-b border-slate-200">
                  {t.cart.customerDetails}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="page-checkout-name"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      {t.cart.fullName} *
                    </label>
                    <input
                      id="page-checkout-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value });
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="e.g. Mahmudul Hasan"
                      className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0F1E36]"
                    />
                    {errors.name && (
                      <p className="text-xs text-red-600 mt-1" data-testid="error-name">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="page-checkout-phone"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      {t.cart.phone} *
                    </label>
                    <input
                      id="page-checkout-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => {
                        setForm({ ...form, phone: e.target.value });
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="017XXXXXXXX"
                      className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0F1E36]"
                    />
                    {errors.phone && (
                      <p className="text-xs text-red-600 mt-1" data-testid="error-phone">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="page-checkout-district"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      {t.cart.district} *
                    </label>
                    <select
                      id="page-checkout-district"
                      value={form.district}
                      onChange={(e) => setForm({ ...form, district: e.target.value })}
                      className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#0F1E36]"
                    >
                      {BANGLADESH_DISTRICTS.map((dist) => (
                        <option key={dist} value={dist}>
                          {dist} (৳
                          {dist === 'Tangail'
                            ? STORE_CONFIG.deliveryInsideTangail
                            : STORE_CONFIG.deliveryOutsideTangail}
                          )
                        </option>
                      ))}
                    </select>
                    {errors.district && (
                      <p className="text-xs text-red-600 mt-1">{errors.district}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="page-checkout-note"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      {t.cart.note}
                    </label>
                    <input
                      id="page-checkout-note"
                      type="text"
                      value={form.note}
                      onChange={(e) => setForm({ ...form, note: e.target.value })}
                      placeholder="Preferred delivery time or fit note"
                      className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0F1E36]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="page-checkout-address"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    {t.cart.address} *
                  </label>
                  <textarea
                    id="page-checkout-address"
                    rows={2}
                    value={form.address}
                    onChange={(e) => {
                      setForm({ ...form, address: e.target.value });
                      if (errors.address) setErrors((prev) => ({ ...prev, address: undefined }));
                    }}
                    placeholder="House / Road / Bazar / Landmark"
                    className="w-full p-3.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0F1E36]"
                  />
                  {errors.address && (
                    <p className="text-xs text-red-600 mt-1" data-testid="error-address">
                      {errors.address}
                    </p>
                  )}
                </div>

                {/* Payment Method */}
                <div className="space-y-3">
                  <span className="block text-xs font-semibold text-slate-700">
                    {t.cart.paymentMethod}
                  </span>
                  <div className="grid grid-cols-3 gap-2.5">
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
                          className={`h-11 px-3 rounded-lg text-xs sm:text-sm font-bold border transition-colors whitespace-nowrap ${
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
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                      <p className="text-xs text-slate-700">
                        {form.paymentMethod === 'bkash' ? 'bKash' : 'Nagad'} Send Money / Payment:{' '}
                        <strong className="font-mono text-[#0F1E36] tabular-nums">
                          {form.paymentMethod === 'bkash'
                            ? STORE_CONFIG.bkashNumber
                            : STORE_CONFIG.nagadNumber}
                        </strong>
                      </p>
                      <div>
                        <label
                          htmlFor="page-checkout-payment-ref"
                          className="block text-xs font-semibold text-slate-700 mb-1"
                        >
                          {t.cart.paymentRefLabel}
                        </label>
                        <input
                          id="page-checkout-payment-ref"
                          type="text"
                          value={form.paymentReference ?? ''}
                          onChange={(e) =>
                            setForm({ ...form, paymentReference: e.target.value })
                          }
                          placeholder={t.cart.paymentRefPlaceholder}
                          className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#0F1E36]"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Live WhatsApp Message Preview */}
                <details className="rounded-xl border border-slate-200 bg-slate-50/70">
                  <summary className="px-4 py-2.5 text-xs font-semibold text-slate-700 cursor-pointer select-none">
                    {t.cart.whatsappPreview}
                  </summary>
                  <pre
                    data-testid="whatsapp-preview-text"
                    className="px-4 pb-3 pt-1 text-xs text-slate-600 whitespace-pre-wrap font-mono leading-relaxed border-t border-slate-200/80"
                  >
                    {previewText}
                  </pre>
                </details>

                <button
                  type="submit"
                  className="w-full h-12 rounded-xl bg-[#0D3B2E] text-white text-sm sm:text-base font-bold hover:bg-[#124E3E] inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#F4D06F]" />
                  <span>{t.cart.submitOrder}</span>
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
