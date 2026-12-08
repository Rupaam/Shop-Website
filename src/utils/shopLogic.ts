import type { StoreConfig } from '../config/store';

export type CategorySlug =
  | 'trousers'
  | 'pants'
  | 'winter-jackets'
  | 't-shirts'
  | 'drop-shoulder'
  | 'half-sleeve-t-shirts'
  | 'full-sleeve-t-shirts'
  | 'shirts'
  | 'socks'
  | 'half-pants';

export interface Product {
  id: string;
  name: string;
  category: CategorySlug;
  price: number;
  oldPrice?: number;
  sizes: string[];
  colors: { name: string; hex: string }[];
  image: string;
  /** Optional extra image URLs for Product Detail gallery */
  gallery?: string[];
  /** Optional CSS object-position & scale hint for multi-garment studio shots */
  imageFocusClass?: string;
  description: string;
  /** Optional search aliases (e.g. local spellings like "dog shoulder") */
  searchTags?: string[];
  isNew?: boolean;
}

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  image: string;
  imageFocusClass?: string;
  size: string;
  color: string;
  quantity: number;
}

export type PaymentMethod = 'cod' | 'bkash' | 'nagad';
export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest';

export interface CheckoutFormState {
  name: string;
  phone: string;
  district: string;
  address: string;
  note: string;
  paymentMethod: PaymentMethod;
  paymentReference?: string;
}

export interface OrderRecord {
  orderId: string;
  phone: string;
  customerName: string;
  status: 'Confirmed' | 'Packing in Tangail' | 'Out for Delivery' | 'Delivered';
  district: string;
  total: number;
  updatedAt: string;
}

/** Calculates integer discount percentage, or 0 if not discounted */
export function calculateDiscountPercent(price: number, oldPrice?: number): number {
  if (!oldPrice || oldPrice <= price || oldPrice <= 0) {
    return 0;
  }
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}

/** Returns delivery fee in BDT: inside Tangail vs outside Tangail */
export function calculateDeliveryCharge(
  district: string,
  config: Pick<StoreConfig, 'deliveryInsideTangail' | 'deliveryOutsideTangail'>,
): number {
  const normalized = district.trim().toLowerCase();
  if (normalized === 'tangail') {
    return config.deliveryInsideTangail;
  }
  return config.deliveryOutsideTangail;
}

/** Computes cart item count, subtotal, delivery fee, and grand total */
export function calculateCartTotals(
  items: CartItem[],
  district: string,
  config: Pick<StoreConfig, 'deliveryInsideTangail' | 'deliveryOutsideTangail'>,
): { itemCount: number; subtotal: number; delivery: number; total: number } {
  const itemCount = items.reduce((sum, item) => sum + Math.max(0, item.quantity), 0);
  const subtotal = items.reduce(
    (sum, item) => sum + Math.max(0, item.price) * Math.max(0, item.quantity),
    0,
  );
  const delivery = items.length > 0 ? calculateDeliveryCharge(district, config) : 0;
  return {
    itemCount,
    subtotal,
    delivery,
    total: subtotal + delivery,
  };
}

/** Filters and sorts products cleanly */
export function filterAndSortProducts(
  products: Product[],
  options: {
    category?: CategorySlug | 'all';
    query?: string;
    sortBy?: SortOption;
  },
): Product[] {
  const { category = 'all', query = '', sortBy = 'featured' } = options;
  const q = query.trim().toLowerCase();

  const filtered = products.filter((item) => {
    const matchesCat = category === 'all' || item.category === category;
    const matchesQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      Boolean(item.searchTags?.some((tag) => tag.toLowerCase().includes(q)));
    return matchesCat && matchesQuery;
  });

  if (sortBy === 'price-asc') {
    return [...filtered].sort((a, b) => a.price - b.price);
  }
  if (sortBy === 'price-desc') {
    return [...filtered].sort((a, b) => b.price - a.price);
  }
  if (sortBy === 'newest') {
    return [...filtered].sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
  }
  return filtered;
}

/** Validates checkout form fields; returns map of field errors */
export function validateCheckoutForm(form: CheckoutFormState): Partial<Record<keyof CheckoutFormState, string>> {
  const errors: Partial<Record<keyof CheckoutFormState, string>> = {};
  if (!form.name.trim() || form.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }
  const cleanedPhone = form.phone.replace(/[\s-]/g, '');
  if (!/^(\+?88)?01[3-9]\d{8}$/.test(cleanedPhone)) {
    errors.phone = 'Enter a valid Bangladesh mobile number (e.g. 01712345678).';
  }
  if (!form.district.trim()) {
    errors.district = 'Please select your district.';
  }
  if (!form.address.trim() || form.address.trim().length < 6) {
    errors.address = 'Please enter your full delivery address.';
  }
  return errors;
}

/** Builds the plain-text WhatsApp order message body */
export function buildWhatsAppOrderText(params: {
  orderId: string;
  items: CartItem[];
  form: CheckoutFormState;
  subtotal: number;
  delivery: number;
  total: number;
}): string {
  const { orderId, items, form, subtotal, delivery, total } = params;
  const paymentLabel =
    form.paymentMethod === 'cod'
      ? 'Cash on Delivery'
      : form.paymentMethod === 'bkash'
        ? 'bKash'
        : 'Nagad';

  const lines: string[] = [
    `*New Order — Treasure Hunt (${orderId})*`,
    '',
    '*Items:*',
    ...items.map(
      (item, idx) =>
        `${idx + 1}. ${item.name} (${item.size}, ${item.color}) x${item.quantity} = ৳${item.price * item.quantity}`,
    ),
    '',
    `Subtotal: ৳${subtotal}`,
    `Delivery (${form.district}): ৳${delivery}`,
    `*Total Payable: ৳${total}*`,
    `Payment: ${paymentLabel}`,
  ];

  if (form.paymentMethod !== 'cod' && form.paymentReference?.trim()) {
    lines.push(`Payment Ref / TrxID: ${form.paymentReference.trim()}`);
  }

  lines.push(
    '',
    '*Customer Details:*',
    `Name: ${form.name.trim() || '—'}`,
    `Phone: ${form.phone.trim() || '—'}`,
    `Address: ${form.address.trim() || '—'}, ${form.district}`,
  );

  if (form.note.trim()) {
    lines.push(`Note: ${form.note.trim()}`);
  }

  return lines.join('\n');
}

/** Builds a clean pre-filled WhatsApp URL for checkout orders */
export function buildWhatsAppOrderUrl(params: {
  orderId: string;
  items: CartItem[];
  form: CheckoutFormState;
  subtotal: number;
  delivery: number;
  total: number;
  whatsappNumber: string;
}): string {
  const text = buildWhatsAppOrderText(params);
  const cleanNumber = params.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;
}

/** Safely parses a persisted cart array from raw JSON */
export function parseStoredCart(raw: string | null): CartItem[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is CartItem => {
      if (!item || typeof item !== 'object') return false;
      const candidate = item as Partial<CartItem>;
      return (
        typeof candidate.productId === 'string' &&
        typeof candidate.name === 'string' &&
        typeof candidate.price === 'number' &&
        candidate.price >= 0 &&
        typeof candidate.image === 'string' &&
        typeof candidate.size === 'string' &&
        typeof candidate.color === 'string' &&
        typeof candidate.quantity === 'number' &&
        candidate.quantity > 0
      );
    });
  } catch {
    return [];
  }
}

/** Safely parses persisted order records and merges with fallback samples */
export function parseStoredOrders(raw: string | null, fallback: OrderRecord[]): OrderRecord[] {
  if (!raw) return fallback;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return fallback;
    const valid = parsed.filter((r): r is OrderRecord => {
      if (!r || typeof r !== 'object') return false;
      const rec = r as Partial<OrderRecord>;
      return (
        typeof rec.orderId === 'string' &&
        typeof rec.phone === 'string' &&
        typeof rec.customerName === 'string' &&
        typeof rec.district === 'string' &&
        typeof rec.total === 'number'
      );
    });
    return valid.length > 0 ? valid : fallback;
  } catch {
    return fallback;
  }
}

/** Opens an external WhatsApp link via a synthetic anchor element (avoids window.open) */
export function launchExternalUrl(url: string): void {
  if (typeof document === 'undefined') return;
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}

/** Looks up an order by Order ID and normalized phone number */
export function lookupOrderStatus(
  orderId: string,
  phone: string,
  records: OrderRecord[],
): OrderRecord | null {
  const targetId = orderId.trim().toUpperCase();
  const targetPhone = phone.replace(/\D/g, '').slice(-11);
  if (!targetId || targetPhone.length < 10) {
    return null;
  }
  return (
    records.find(
      (r) =>
        r.orderId.toUpperCase() === targetId &&
        r.phone.replace(/\D/g, '').slice(-11) === targetPhone,
    ) ?? null
  );
}

export interface ProductGallerySlide {
  id: string;
  labelKey: 'studio' | 'detail' | 'collection';
  image: string;
  focusClass: string;
}

/** Finds a product by ID */
export function getProductById(products: Product[], id: string): Product | null {
  return products.find((p) => p.id === id) ?? null;
}

/** Returns related products in the same category, excluding the current product */
export function getRelatedProducts(
  products: Product[],
  currentProduct: Product,
  limit = 4,
): Product[] {
  return products
    .filter((p) => p.category === currentProduct.category && p.id !== currentProduct.id)
    .slice(0, limit);
}

/** Builds gallery slides for a product (uses custom gallery if supplied, otherwise curated studio angles) */
export function buildProductGallery(product: Product): ProductGallerySlide[] {
  if (product.gallery && product.gallery.length > 0) {
    return product.gallery.map((img, idx) => ({
      id: `${product.id}-g-${idx}`,
      labelKey: idx === 0 ? 'studio' : idx === 1 ? 'detail' : 'collection',
      image: img,
      focusClass: idx === 0 ? (product.imageFocusClass ?? '') : '',
    }));
  }

  const baseFocus = product.imageFocusClass ?? '';
  const detailFocus = baseFocus
    ? `${baseFocus.replace(/scale-\[[^\]]+\]/, 'scale-[2.6]')}`
    : 'origin-center scale-150';

  return [
    {
      id: `${product.id}-studio`,
      labelKey: 'studio',
      image: product.image,
      focusClass: baseFocus,
    },
    {
      id: `${product.id}-detail`,
      labelKey: 'detail',
      image: product.image,
      focusClass: detailFocus,
    },
    {
      id: `${product.id}-collection`,
      labelKey: 'collection',
      image: product.image,
      focusClass: '',
    },
  ];
}
